import { Link } from "@tanstack/react-router";

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=2000&q=80"
        alt="Still lake beneath a mountain range"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-background/70" />
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
            Start somewhere
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.02em]">
            The next trip starts with one place you can't stop thinking about.
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-foreground/75">
            Pick it, save it, and build the days around it. ROAMIQ keeps the plan in one place
            while you get on with the going.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/explore"
              className="rounded-full bg-primary px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
            >
              Explore destinations
            </Link>
            <Link
              to="/"
              hash="how-it-works"
              className="rounded-full border border-foreground/30 px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground transition-colors hover:border-foreground"
            >
              How it works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}