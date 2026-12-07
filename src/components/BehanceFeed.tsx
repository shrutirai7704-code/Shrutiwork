import { Section } from "./Section";
import { useBehance } from "../hooks/useBehance";
import { site } from "../data/content";

function formatDate(pubDate: string) {
  const date = new Date(pubDate);
  return isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
}

export function BehanceFeed() {
  const { projects, status } = useBehance(site.behanceUsername);

  return (
    <Section id="behance" eyebrow="live from behance" title="fresh off the canvas.">
      <p className="-mt-8 mb-10 text-sm text-muted">
        Synced automatically with my latest Behance uploads.
      </p>
      {status === "loading" && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[4/3] animate-pulse rounded-2xl bg-card"
            />
          ))}
        </div>
      )}
      {status === "error" && (
        <a
          href={site.socials.behance}
          target="_blank"
          rel="noreferrer"
          className="inline-block rounded-full border border-border-subtle px-7 py-3 text-muted transition-colors hover:border-primary hover:text-primary"
        >
          View my latest work on Behance →
        </a>
      )}
      {status === "ready" && (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {projects.slice(0, 8).map((project) => (
              <a
                key={project.link}
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="group overflow-hidden rounded-2xl border border-border-subtle bg-card transition-all hover:-translate-y-1 hover:border-primary/50"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="truncate font-display text-sm font-semibold">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    {formatDate(project.pubDate)}
                  </p>
                </div>
              </a>
            ))}
          </div>
          <a
            href={site.socials.behance}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-block rounded-full border border-border-subtle px-7 py-3 text-sm text-muted transition-colors hover:border-primary hover:text-primary"
          >
            See everything on Behance →
          </a>
        </>
      )}
    </Section>
  );
}
