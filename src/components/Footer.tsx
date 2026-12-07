import { site } from "../data/content";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border-subtle py-8">
      <p className="text-center text-sm text-muted">
        © {new Date().getFullYear()} {site.name} — Designed with purpose.
      </p>
    </footer>
  );
}
