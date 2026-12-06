import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function AddToTripDialog({ destination, open, onOpenChange }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [mode, setMode] = useState("new");
  const [title, setTitle] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const { data: trips = [] } = useQuery({
    queryKey: ["trips", user?.id],
    queryFn: async () => {
      const page = await base44.entities.Trip.filter({}, { sort: "-created_date", limit: 50 });
      return page.items ?? [];
    },
    enabled: open && !!user,
  });

  useEffect(() => {
    if (!open) return;
    setMode("new");
    setError("");
    setTitle(`${destination.name} trip`);
  }, [open, destination.name]);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const stop = {
      slug: destination.slug,
      name: destination.name,
      country: destination.country,
      days: Math.min(destination.days, 4),
      note: "",
      image: destination.image,
    };
    try {
      if (mode === "new") {
        const trip = await base44.entities.Trip.create({
          title: title.trim() || `${destination.name} trip`,
          status: "planning",
          travelers: 2,
          cover_image: destination.image,
          stops: [stop],
        });
        await queryClient.invalidateQueries({ queryKey: ["trips"] });
        onOpenChange(false);
        navigate({ to: "/trips/$tripId", params: { tripId: trip.id } });
        return;
      }

      const trip = trips.find((t) => t.id === mode);
      if (!trip) {
        setError("That trip no longer exists.");
        return;
      }
      const existing = trip.stops ?? [];
      if (existing.some((s) => s.slug === destination.slug)) {
        toast.info(`${destination.name} is already in ${trip.title}.`);
        onOpenChange(false);
        return;
      }
      await base44.entities.Trip.update(trip.id, { stops: [...existing, stop] });
      await queryClient.invalidateQueries({ queryKey: ["trips"] });
      await queryClient.invalidateQueries({ queryKey: ["trip", trip.id] });
      toast.success(`Added ${destination.name} to ${trip.title}`);
      onOpenChange(false);
      navigate({ to: "/trips/$tripId", params: { tripId: trip.id } });
    } catch (err) {
      setError(err.message || "Could not add this stop.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-foreground/15 bg-card text-foreground sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">Add {destination.name} to a trip</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Start a new itinerary or drop it into an existing one.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="mt-2 space-y-4">
          <div className="max-h-[38vh] space-y-2 overflow-y-auto pr-1">
            <OptionRow active={mode === "new"} onClick={() => setMode("new")}>
              <span className="font-heading text-sm">Start a new trip</span>
              <span className="block text-xs text-muted-foreground">Named after this destination</span>
            </OptionRow>

            {trips.map((trip) => (
              <OptionRow key={trip.id} active={mode === trip.id} onClick={() => setMode(trip.id)}>
                <span className="font-heading text-sm">{trip.title}</span>
                <span className="block text-xs text-muted-foreground">
                  {(trip.stops ?? []).length} stops
                </span>
              </OptionRow>
            ))}
          </div>

          {mode === "new" && (
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Trip name"
              aria-label="New trip name"
              className="border-foreground/20 bg-background/60"
            />
          )}

          {error && <p className="text-sm text-destructive">{error}</p>}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-full bg-primary px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-60"
          >
            {busy ? "Saving…" : mode === "new" ? "Create trip" : "Add to trip"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function OptionRow({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full rounded-2xl border px-4 py-3 text-left transition-colors",
        active
          ? "border-primary/70 bg-primary/10"
          : "border-foreground/10 bg-background/40 hover:border-foreground/30"
      )}
    >
      {children}
    </button>
  );
}