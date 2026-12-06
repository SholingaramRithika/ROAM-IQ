import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function NewTripDialog({ open, onOpenChange }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");
  const [startDate, setStartDate] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Give the trip a name first.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const payload = {
        title: title.trim(),
        travelers: Number(travelers) || 1,
        status: "planning",
        stops: [],
      };
      if (startDate) payload.start_date = startDate;
      const trip = await base44.entities.Trip.create(payload);
      await queryClient.invalidateQueries({ queryKey: ["trips"] });
      setTitle("");
      setStartDate("");
      setTravelers("2");
      onOpenChange(false);
      navigate({ to: "/trips/$tripId", params: { tripId: trip.id } });
    } catch (err) {
      setError(err.message || "Could not create the trip.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-foreground/15 bg-card text-foreground sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">New trip</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Name it, then start adding places.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="mt-2 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="trip-title" className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Trip name
            </Label>
            <Input
              id="trip-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Autumn in the Dolomites"
              className="border-foreground/20 bg-background/60"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="trip-date" className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Start date
              </Label>
              <Input
                id="trip-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="border-foreground/20 bg-background/60"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="trip-travelers" className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Travellers
              </Label>
              <Input
                id="trip-travelers"
                type="number"
                min="1"
                max="20"
                value={travelers}
                onChange={(e) => setTravelers(e.target.value)}
                className="border-foreground/20 bg-background/60"
              />
            </div>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-full bg-primary px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-60"
          >
            {busy ? "Creating…" : "Create trip"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}