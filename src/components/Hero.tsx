import { site } from "../data/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col-reverse items-center justify-center gap-12 px-6 pt-24 md:flex-row md:justify-between"
    >
      <div className="max-w-xl">
        <p className="mb-4 text-sm tracking-[0.25em] text-muted uppercase">
          {site.role.toLowerCase()} — {site.location.toLowerCase()}
        </p>
        <h1 className="font-display text-5xl leading-tight font-bold md:text-7xl">
          Designing
          <br />
          <span className="text-primary">Stories</span> That Speak.
        </h1>
        <p className="mt-6 text-lg text-muted">
          Crafting impactful brand experiences through thoughtful design,
          compelling visuals, and purposeful storytelling.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#work"
            className="rounded-full bg-primary px-7 py-3 font-medium text-background transition-transform hover:scale-105"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border-subtle px-7 py-3 font-medium transition-colors hover:border-primary hover:text-primary"
          >
            Contact Me
          </a>
        </div>
      </div>
      <div className="relative">
        <div className="absolute -inset-4 rounded-full bg-primary/10 blur-3xl" />
        <img
          src="/assets/shruti-profile-DBBhbhWz.jpg"
          alt={`${site.name} - ${site.role}`}
          className="relative h-64 w-64 rounded-full border-2 border-border-subtle object-cover md:h-80 md:w-80"
        />
      </div>
    </section>
  );
}
