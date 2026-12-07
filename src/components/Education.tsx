import { Section } from "./Section";
import { education } from "../data/content";

export function Education() {
  return (
    <Section id="education" eyebrow="foundation" title="where it began.">
      <div className="grid gap-6 md:grid-cols-3">
        {education.map((item) => (
          <div
            key={item.degree}
            className="rounded-2xl border border-border-subtle bg-card p-6 transition-colors hover:border-primary/50"
          >
            <p className="text-sm text-primary">{item.period}</p>
            <h3 className="mt-2 font-display text-lg font-semibold">
              {item.degree}
            </h3>
            <p className="mt-1 text-sm text-muted">{item.school}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
