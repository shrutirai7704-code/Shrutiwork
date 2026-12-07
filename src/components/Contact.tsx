import { Section } from "./Section";
import { site } from "../data/content";

const socials = [
  { label: "Behance", href: site.socials.behance },
  { label: "LinkedIn", href: site.socials.linkedin },
  { label: "Instagram", href: site.socials.instagram },
];

export function Contact() {
  return (
    <Section id="contact" eyebrow="reach out" title="let's create something together.">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <a
            href={`mailto:${site.email}?subject=I'd%20love%20to%20hire%20you!`}
            className="inline-block rounded-full bg-primary px-8 py-4 font-medium text-background transition-transform hover:scale-105"
          >
            Hire Me
          </a>
          <div className="mt-8 space-y-3 text-muted">
            <p>
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-primary">
                {site.email}
              </a>
            </p>
            <p>
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="transition-colors hover:text-primary"
              >
                {site.phone}
              </a>
            </p>
            <p>{site.address}</p>
          </div>
        </div>
        <div className="flex flex-col items-start justify-center gap-4">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 font-display text-2xl font-semibold transition-colors hover:text-primary"
            >
              {social.label}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}
