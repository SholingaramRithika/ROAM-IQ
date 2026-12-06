import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

const collections = [
  {
    title: "India, unhurried",
    caption: "Havelis, backwaters, tea hills and tiger country",
    search: { region: "India" },
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Food & markets",
    caption: "Street corners, thali and tables worth a detour",
    search: { mood: "Food" },
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Cold escapes",
    caption: "Glaciers, black sand and air that wakes you up",
    search: { mood: "Cold" },
    image:
      "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Cities after dark",
    caption: "Lantern alleys, long dinners, late trains",
    search: { mood: "Cities" },
    image:
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Long trails",
    caption: "Ridgelines, huts and the walk that resets you",
    search: { mood: "Mountains" },
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Islands & coast",
    caption: "Shallow water, slow ferries and sand between meals",
    search: { mood: "Islands" },
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
  },
];

export default function CollectionBands() {
  return (
    <section id="collections" className="scroll-mt-24 bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-xl font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-medium leading-tight tracking-[-0.02em]">
            Collections for a certain mood
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Sometimes you don't know where. You know how you want it to feel.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {collections.map((collection) => (
            <Link
              key={collection.title}
              to="/explore"
              search={collection.search}
              className="group relative flex h-72 items-end overflow-hidden rounded-3xl lg:h-80"
            >
              <img
                src={collection.image}
                alt={collection.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]"
              />
              <div className="absolute inset-0 photo-scrim-soft" />
              <div className="relative flex w-full items-end justify-between gap-4 p-6">
                <div>
                  <h3 className="font-heading text-2xl font-medium">{collection.title}</h3>
                  <p className="mt-2 max-w-[22ch] text-sm text-foreground/70">
                    {collection.caption}
                  </p>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-foreground/30 transition-colors group-hover:border-primary group-hover:text-primary">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}