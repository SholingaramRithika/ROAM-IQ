import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import DestinationCard from "@/components/destinations/DestinationCard";
import { moods, regions, searchDestinations } from "@/data/destinations";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_site/explore")({
  validateSearch: (search) => ({
    q: typeof search.q === "string" ? search.q : undefined,
    mood: typeof search.mood === "string" ? search.mood : undefined,
    region: typeof search.region === "string" ? search.region : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Explore destinations — ROAMIQ" },
      {
        name: "description",
        content:
          "Browse curated travel destinations by mood and region: mountains, cities, islands, cold escapes and wild places.",
      },
    ],
  }),
  component: ExplorePage,
});

function ExplorePage() {
  const { q, mood, region } = Route.useSearch();
  const navigate = useNavigate({ from: "/explore" });
  const results = searchDestinations({ q, mood, region });
  const active = Boolean(q || mood || region);

  const setFilter = (patch) =>
    navigate({ search: (prev) => ({ ...prev, ...patch }), replace: true });

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="relative overflow-hidden border-b border-foreground/10 pb-12 pt-32">
        <img
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=2400&q=85"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
            The collection
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.02em]">
            Every place worth the flight
          </h1>

          <div className="glass mt-8 flex items-center gap-2 rounded-full p-2 pl-5 sm:max-w-xl">
            <Search className="h-4 w-4 shrink-0 text-foreground/60" />
            <input
              value={q ?? ""}
              onChange={(e) => setFilter({ q: e.target.value || undefined })}
              placeholder="Search by name, country or feeling"
              aria-label="Search destinations"
              className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-foreground/45"
            />
            {q && (
              <button
                type="button"
                onClick={() => setFilter({ q: undefined })}
                aria-label="Clear search"
                className="grid h-8 w-8 place-items-center rounded-full text-foreground/60 hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {moods.map((m) => (
              <FilterChip
                key={m}
                label={m}
                active={mood === m}
                onClick={() => setFilter({ mood: mood === m ? undefined : m })}
              />
            ))}
            <span className="mx-1 hidden h-8 w-px bg-foreground/15 sm:block" />
            {regions.map((r) => (
              <FilterChip
                key={r}
                label={r}
                active={region === r}
                onClick={() => setFilter({ region: region === r ? undefined : r })}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 py-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            {results.length} {results.length === 1 ? "place" : "places"}
            {active ? " matching" : " in the collection"}
          </p>
          {active && (
            <button
              type="button"
              onClick={() => navigate({ search: {}, replace: true })}
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {results.length === 0 ? (
          <div className="glass rounded-3xl px-8 py-20 text-center">
            <p className="font-heading text-xl">Nothing here yet.</p>
            <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground">
              No destination matches that combination. Try a broader feeling or clear the filters.
            </p>
            <button
              type="button"
              onClick={() => navigate({ search: {}, replace: true })}
              className="mt-7 rounded-full bg-primary px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-primary-foreground"
            >
              Reset
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((destination, index) => (
              <DestinationCard
                key={destination.slug}
                destination={destination}
                className={cn(
                  "h-[380px]",
                  index === 0 && "sm:col-span-2 sm:h-[440px]"
                )}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FilterChip({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-foreground/20 text-foreground/70 hover:border-foreground/50 hover:text-foreground"
      )}
    >
      {label}
    </button>
  );
}