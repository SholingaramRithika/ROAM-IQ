import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export default function DestinationCard({ destination, className, sizes }) {
  // Grids get a card-sized crop of the same photo; the full-width hero keeps the large file.
  const cardImage = destination.image.replace(/w=\d+/, "w=1000");

  return (
    <Link
      to="/destinations/$slug"
      params={{ slug: destination.slug }}
      className={cn(
        "group relative block overflow-hidden rounded-3xl bg-secondary",
        className
      )}
    >
      <img
        src={cardImage}
        alt={`${destination.name}, ${destination.country}`}
        loading="lazy"
        sizes={sizes}
        className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 photo-scrim-soft" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">
            {destination.region}
          </p>
          <h3 className="mt-1.5 font-heading text-xl font-medium leading-tight text-foreground">
            {destination.name}
          </h3>
          <p className="mt-1 text-sm text-foreground/70">
            {destination.country} · {destination.days} days
          </p>
        </div>
        <span className="shrink-0 rounded-full border border-foreground/25 px-2.5 py-1 font-mono text-[10px] tracking-widest text-foreground/85">
          {destination.rating}
        </span>
      </div>
    </Link>
  );
}