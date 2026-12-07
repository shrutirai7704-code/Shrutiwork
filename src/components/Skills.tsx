import { Section } from "./Section";
import { skills, software } from "../data/content";

export function Skills() {
  return (
    <Section id="skills" eyebrow="toolkit" title="the arsenal.">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="mb-6 font-display text-xl font-semibold">Skills</h3>
          <ul className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-border-subtle bg-surface px-4 py-2 text-sm text-muted transition-colors hover:border-primary hover:text-primary"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-6 font-display text-xl font-semibold">Software</h3>
          <div className="grid grid-cols-3 gap-4">
            {software.map((tool) => (
              <div
                key={tool.name}
                className="flex flex-col items-center gap-3 rounded-2xl border border-border-subtle bg-card p-5 transition-colors hover:border-primary/50"
              >
                <img src={tool.icon} alt={tool.name} className="h-10 w-10 object-contain" />
                <p className="text-center text-xs text-muted">{tool.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
