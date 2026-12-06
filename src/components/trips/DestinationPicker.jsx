import { useState } from "react";
import { Search } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { searchDestinations } from "@/data/destinations";

export default function DestinationPicker({ open, onOpenChange, onPick, existingSlugs = [] }) {
  const [query, setQuery] = useState("");
  const results = searchDestinations({ q: query });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-foreground/15 bg-card text-foreground sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">Add a stop</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Pick the next place in your route.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 flex items-center gap-2 rounded-full border border-foreground/15 bg-background/60 px-4 py-2">
          <Search className="h-4 w-4 text-foreground/50" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search places"
            aria-label="Search places"
            className="min-w-0 flex-1 bg-transparent py-1 text-sm outline-none placeholder:text-foreground/40"
          />
        </div>

        <div className="mt-3 max-h-[46vh] space-y-2 overflow-y-auto pr-1">
          {results.length === 0 && (
            <p className="px-1 py-6 text-center text-sm text-muted-foreground">
              No place matches that search.
            </p>
          )}
          {results.map((destination) => {
            const added = existingSlugs.includes(destination.slug);
            return (
              <button
                key={destination.slug}
                type="button"
                disabled={added}
                onClick={() => onPick(destination)}
                className="flex w-full items-center gap-3 rounded-2xl border border-foreground/10 bg-background/40 p-2.5 text-left transition-colors hover:border-primary/60 disabled:opacity-45"
              >
                <img
                  src={destination.image}
                  alt=""
                  loading="lazy"
                  className="h-12 w-12 shrink-0 rounded-xl object-cover"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-heading text-sm">{destination.name}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {destination.country} · {destination.days} days
                  </span>
                </span>
                <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-primary">
                  {added ? "Added" : "Add"}
                </span>
              </button>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}