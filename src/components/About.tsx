import { Section } from "./Section";
import { services, stats } from "../data/content";

export function About() {
  return (
    <Section id="about" eyebrow="who am i?" title="designs that feel alive.">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className="text-lg leading-relaxed text-muted">
            A passionate Graphic & Web Designer with expertise in creating
            impactful visual experiences. From social media content and brand
            identities to responsive websites and marketing collaterals — I
            bring ideas to life with purpose and precision.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {services.map((service) => (
              <li
                key={service}
                className="rounded-full border border-border-subtle bg-surface px-4 py-2 text-sm text-muted"
              >
                {service}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-3 content-center gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border-subtle bg-card p-6 text-center"
            >
              <p className="font-display text-4xl font-bold text-primary">
                {stat.value}
                {stat.suffix}
              </p>
              <p className="mt-2 text-xs text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
