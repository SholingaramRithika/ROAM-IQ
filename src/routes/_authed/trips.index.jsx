import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Compass, Plus } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import TripCard from "@/components/trips/TripCard";
import NewTripDialog from "@/components/trips/NewTripDialog";

export const Route = createFileRoute("/_authed/trips/")({
  head: () => ({
    meta: [
      { title: "My trips — ROAMIQ" },
      { name: "description", content: "Your saved itineraries and travel plans." },
    ],
  }),
  component: TripsPage,
});

function TripsPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const { data: trips = [], isLoading } = useQuery({
    queryKey: ["trips", user?.id],
    queryFn: async () => {
      const page = await base44.entities.Trip.filter({}, { sort: "-created_date", limit: 50 });
      return page.items ?? [];
    },
    enabled: !!user,
  });

  async function removeTrip(id) {
    await base44.entities.Trip.delete(id);
    queryClient.invalidateQueries({ queryKey: ["trips", user?.id] });
  }

  return (
    <div className="min-h-screen bg-background pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
              {user?.full_name ? `Welcome back, ${user.full_name.split(" ")[0]}` : "Your plans"}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.02em]">
              My trips
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              Every itinerary you've started, in one place. Add stops, reorder the route, set the
              days.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
          >
            <Plus className="h-4 w-4" />
            New trip
          </button>
        </div>

        {isLoading ? (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-72 animate-pulse rounded-3xl bg-card" />
            ))}
          </div>
        ) : trips.length === 0 ? (
          <div className="glass mt-12 rounded-3xl px-8 py-20 text-center">
            <Compass className="mx-auto h-8 w-8 text-primary" />
            <p className="mt-6 font-heading text-xl">No trips yet.</p>
            <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground">
              Start with a place you can't stop thinking about, or create an empty trip and fill it
              in later.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/explore"
                className="rounded-full bg-primary px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-primary-foreground"
              >
                Explore destinations
              </Link>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="rounded-full border border-foreground/25 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground"
              >
                New trip
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {trips.map((trip) => (
              <TripCard key={trip.id} trip={trip} onDelete={removeTrip} />
            ))}
          </div>
        )}
      </div>

      <NewTripDialog open={open} onOpenChange={setOpen} />
    </div>
  );
}