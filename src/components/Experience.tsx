import { Section } from "./Section";
import { experience } from "../data/content";

export function Experience() {
  return (
    <Section id="experience" eyebrow="experience" title="chapters written.">
      <div className="relative space-y-12 border-l border-border-subtle pl-8">
        {experience.map((item) => (
          <div key={item.period} className="relative">
            <span className="absolute top-1.5 -left-[37px] h-3 w-3 rounded-full border-2 border-primary bg-background" />
            <p className="text-sm text-primary">{item.period}</p>
            <h3 className="mt-1 font-display text-xl font-semibold">
              {item.role}
            </h3>
            <p className="text-sm text-muted">{item.company}</p>
            <ul className="mt-3 space-y-2">
              {item.points.map((point) => (
                <li key={point} className="text-sm leading-relaxed text-muted">
                  — {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
