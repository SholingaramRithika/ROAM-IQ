import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search, ArrowRight } from "lucide-react";
import { destinations, regions } from "@/data/destinations";

const heroBackdrops = [
  {
    label: "The open road",
    alt: "Open road through a mountain valley at golden hour",
    src: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2400&q=85",
  },
  {
    label: "Jaipur, Rajasthan",
    alt: "The pink facade of Jaipur in warm afternoon light",
    src: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=2400&q=85",
  },
  {
    label: "Kerala backwaters",
    alt: "Houseboats on the palm-lined backwaters of Kerala",
    src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=2400&q=85",
  },
  {
    label: "Above the treeline",
    alt: "Snow-covered alpine peaks under a clear sky",
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2400&q=85",
  },
];

const quickMoods = ["Mountains", "Cities", "Islands", "Cold", "Food"];

const stats = [
  { value: String(destinations.length), label: "Curated places" },
  { value: String(regions.length), label: "Regions" },
  { value: "7", label: "Days average" },
  { value: "1", label: "Tap to plan" },
];

export default function Hero() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % heroBackdrops.length);
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  const go = (search) => navigate({ to: "/explore", search });

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
      {heroBackdrops.map((backdrop, index) => (
        <img
          key={backdrop.src}
          src={backdrop.src}
          alt={backdrop.alt}
          loading={index === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1800ms] ease-out ${
            index === active ? "animate-pan opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 photo-scrim" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-36 sm:px-8">
        <p className="animate-rise flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/70">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Interactive travel discovery
        </p>

        <h1 className="animate-rise mt-6 max-w-3xl font-display text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.02em] text-foreground">
          Find the places
          <br />
          that stay with you.
        </h1>

        <p className="animate-rise-slow mt-6 max-w-xl text-base leading-relaxed text-foreground/75 sm:text-lg">
          ROAMIQ turns a scroll into a route. Explore hand-picked destinations, then build the
          days around them, one stop at a time.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            go({ q: query.trim() || undefined });
          }}
          className="glass animate-rise-slow mt-10 flex items-center gap-2 rounded-full p-2 pl-5 sm:max-w-2xl"
        >
          <Search className="h-4 w-4 shrink-0 text-foreground/60" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Where to next? Try “mountains”, “Kyoto”, “cold”"
            className="min-w-0 flex-1 bg-transparent py-2 text-sm text-foreground outline-none placeholder:text-foreground/45 sm:text-base"
            aria-label="Search destinations"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-primary px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 sm:px-7"
          >
            Explore
          </button>
        </form>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {quickMoods.map((mood) => (
            <button
              key={mood}
              type="button"
              onClick={() => go({ mood })}
              className="group flex items-center gap-1.5 rounded-full border border-foreground/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/75 transition-colors hover:border-primary hover:text-primary"
            >
              {mood}
              <ArrowRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => go({ region: "India" })}
            className="group flex items-center gap-1.5 rounded-full border border-primary/60 bg-primary/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            India
            <ArrowRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            {heroBackdrops.map((backdrop, index) => (
              <button
                key={backdrop.label}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show ${backdrop.label} background`}
                aria-pressed={index === active}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index === active
                    ? "w-9 bg-primary"
                    : "w-3 bg-foreground/30 hover:bg-foreground/60"
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-foreground/45">
            {heroBackdrops[active].label}
          </span>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-y-6 border-t border-foreground/15 pt-7 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-heading text-2xl font-medium text-foreground">{stat.value}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/55">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}