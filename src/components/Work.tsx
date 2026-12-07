import { useState } from "react";
import { Section } from "./Section";
import { categories, projects, site, type Category } from "../data/content";

export function Work() {
  const [active, setActive] = useState<Category>("All");
  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <Section id="work" eyebrow="selected work" title="pixels with purpose.">
      <div className="mb-10 flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActive(category)}
            className={`rounded-full px-5 py-2 text-sm transition-colors ${
              active === category
                ? "bg-primary font-medium text-background"
                : "border border-border-subtle text-muted hover:border-primary hover:text-primary"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <a
            key={project.title}
            href={project.link ?? site.socials.behance}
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
            <div className="p-6">
              <p className="mb-2 text-xs tracking-wide text-primary uppercase">
                {project.category}
              </p>
              <h3 className="font-display text-lg font-semibold">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
