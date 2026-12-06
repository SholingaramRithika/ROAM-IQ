import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import DestinationCard from "@/components/destinations/DestinationCard";

export default function TrendingGrid({ items }) {
  return (
    <section className="relative bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
              Trending this season
            </p>
            <h2 className="mt-4 max-w-xl font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-medium leading-tight tracking-[-0.02em]">
              Where people are going right now
            </h2>
          </div>
          <Link
            to="/explore"
            className="group flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/70 transition-colors hover:text-primary"
          >
            All destinations
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((destination, index) => (
            <DestinationCard
              key={destination.slug}
              destination={destination}
              className={index === 1 ? "h-[420px] md:h-[560px]" : "h-[420px] md:h-[480px]"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}