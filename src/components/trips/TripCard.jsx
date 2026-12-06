import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";

const FALLBACK =
  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80";

const statusLabels = { planning: "Planning", booked: "Booked", completed: "Completed" };

export default function TripCard({ trip, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  const stops = trip.stops ?? [];
  const totalDays = stops.reduce((sum, stop) => sum + (Number(stop.days) || 0), 0);
  const cover = trip.cover_image || stops[0]?.image || FALLBACK;
  const date = trip.start_date
    ? new Date(trip.start_date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      })
    : null;

  return (
    <div className="group overflow-hidden rounded-3xl border border-foreground/10 bg-card">
      <Link to="/trips/$tripId" params={{ tripId: trip.id }} className="block">
        <div className="relative h-48 overflow-hidden">
          <img
            src={cover}
            alt={trip.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 photo-scrim-soft" />
          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">
              {statusLabels[trip.status] ?? "Planning"}
            </p>
            <h3 className="mt-1 font-heading text-xl font-medium leading-tight">{trip.title}</h3>
          </div>
        </div>
      </Link>

      <div className="flex items-center justify-between gap-3 p-5">
        <div className="min-w-0 text-xs text-muted-foreground">
          <p className="truncate">
            {stops.length} {stops.length === 1 ? "stop" : "stops"} · {totalDays}{" "}
            {totalDays === 1 ? "day" : "days"}
          </p>
          {date && <p className="mt-1 font-mono text-[10px] tracking-[0.12em]">{date}</p>}
        </div>

        {confirming ? (
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => onDelete(trip.id)}
              className="rounded-full bg-destructive px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-destructive-foreground"
            >
              Delete
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground hover:text-foreground"
            >
              Keep
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            aria-label={`Delete ${trip.title}`}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-foreground/15 text-foreground/50 transition-colors hover:border-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}