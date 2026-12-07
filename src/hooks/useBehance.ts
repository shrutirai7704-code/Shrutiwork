import { useEffect, useState } from "react";

export interface BehanceProject {
  title: string;
  link: string;
  image: string;
  pubDate: string;
}

const CACHE_KEY = "behance-feed-v1";
const CACHE_TTL = 60 * 60 * 1000; // 1 hour

const FEED_URL = (username: string) =>
  `https://www.behance.net/feeds/user?username=${username}`;

// Behance has no free API anymore, but its RSS feed is public. Browsers block
// cross-origin RSS fetches, so we read it through rss2json (free, CORS-enabled),
// with raw CORS proxies as fallbacks.
const extractImage = (html: string) =>
  /src=['"]([^'"]+)['"]/.exec(html)?.[1] ?? "";

async function fromRss2Json(username: string): Promise<BehanceProject[]> {
  const res = await fetch(
    `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(FEED_URL(username))}`,
  );
  if (!res.ok) throw new Error(`rss2json ${res.status}`);
  const data = await res.json();
  if (data.status !== "ok") throw new Error("rss2json feed error");
  interface Rss2JsonItem {
    title?: string;
    link?: string;
    thumbnail?: string;
    description?: string;
    pubDate?: string;
  }
  return (data.items as Rss2JsonItem[]).map((item) => ({
    title: item.title?.trim() || "Untitled",
    link: item.link ?? "",
    image: item.thumbnail || extractImage(item.description ?? ""),
    pubDate: item.pubDate ?? "",
  }));
}

async function fromCorsProxy(username: string): Promise<BehanceProject[]> {
  const res = await fetch(
    `https://api.allorigins.win/raw?url=${encodeURIComponent(FEED_URL(username))}`,
  );
  if (!res.ok) throw new Error(`proxy ${res.status}`);
  const doc = new DOMParser().parseFromString(await res.text(), "text/xml");
  return Array.from(doc.querySelectorAll("item")).map((item) => ({
    title: item.querySelector("title")?.textContent?.trim() || "Untitled",
    link: item.querySelector("link")?.textContent?.trim() ?? "",
    image: extractImage(item.querySelector("description")?.textContent ?? ""),
    pubDate: item.querySelector("pubDate")?.textContent?.trim() ?? "",
  }));
}

export function useBehance(username: string) {
  const [projects, setProjects] = useState<BehanceProject[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let cancelled = false;

    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      try {
        const { time, data } = JSON.parse(cached);
        if (Date.now() - time < CACHE_TTL && Array.isArray(data) && data.length) {
          setProjects(data);
          setStatus("ready");
          return;
        }
      } catch {
        /* stale cache, refetch */
      }
    }

    (async () => {
      for (const source of [fromRss2Json, fromCorsProxy]) {
        try {
          const items = await source(username);
          if (!items.length) continue;
          if (!cancelled) {
            setProjects(items);
            setStatus("ready");
            localStorage.setItem(
              CACHE_KEY,
              JSON.stringify({ time: Date.now(), data: items }),
            );
          }
          return;
        } catch {
          /* try next source */
        }
      }
      if (!cancelled) setStatus("error");
    })();

    return () => {
      cancelled = true;
    };
  }, [username]);

  return { projects, status };
}
