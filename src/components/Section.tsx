import type { ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, eyebrow, title, children }: SectionProps) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id={id} className="relative z-10 mx-auto max-w-6xl px-6 py-24">
      <div ref={ref}>
        <p className="mb-3 font-display text-sm tracking-[0.3em] text-primary uppercase">
          [ {eyebrow} ]
        </p>
        <h2 className="mb-12 font-display text-4xl font-semibold lowercase md:text-5xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
