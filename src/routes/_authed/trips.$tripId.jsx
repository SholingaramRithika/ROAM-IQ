import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, CalendarDays, Plus, Trash2, Users } from "lucide-react";
import { base44 } from "@/api/base44Client";
import DestinationPicker from "@/components/trips/DestinationPicker";
import StopRow from "@/components/trips/StopRow";
import { cn } from "@/lib/utils";

const FALLBACK =
  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=80";

const statuses = [
  { value: "planning", label: "Planning" },
  { value: "booked", label: "Booked" },
  { value: "completed", label: "Completed" },
];

export const Route = createFileRoute("/_authed/trips/$tripId")({
  head: () => ({
    meta: [
      { title: "Trip planner — ROAMIQ" },
      { name: "description", content: "Build and edit the days of your trip." },
    ],
  }),
  component: TripPage,
});

function TripPage() {
  const { tripId } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [activeIndex, setActiveIndex] = useState(0);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const { data: trip, isLoading } = useQuery({
    queryKey: ["trip", tripId],
    queryFn: () => base44.entities.Trip.get(tripId),
  });

  const stops = trip?.stops ?? [];
  const safeIndex = Math.min(activeIndex, Math.max(stops.length - 1, 0));
  const active = stops[safeIndex];
  const cover = active?.image || trip?.cover_image || FALLBACK;
  const totalDays = stops.reduce((sum, stop) => sum + (Number(stop.days) || 0), 0);

  async function save(patch) {
    await base44.entities.Trip.update(tripId, patch);
    await queryClient.invalidateQueries({ queryKey: ["trip", tripId] });
    await queryClient.invalidateQueries({ queryKey: ["trips"] });
  }

  function setStops(next) {
    save({ stops: next });
  }

  function move(index, direction) {
    const target = index + direction;
    if (target < 0 || target >= stops.length) return;
    const next = [...stops];
    [next[index], next[target]] = [next[target], next[index]];
    setActiveIndex(target);
    setStops(next);
  }

  function changeDays(index, delta) {
    const next = stops.map((stop, i) =>
      i === index ? { ...stop, days: Math.max(1, Math.min(30, (Number(stop.days) || 1) + delta)) } : stop
    );
    setStops(next);
  }

  function changeNote(index, note) {
    const next = stops.map((stop, i) => (i === index ? { ...stop, note } : stop));
    setStops(next);
  }

  function removeStop(index) {
    setActiveIndex(Math.max(0, index - 1));
    setStops(stops.filter((_, i) => i !== index));
  }

  function addStop(destination) {
    const stop = {
      slug: destination.slug,
      name: destination.name,
      country: destination.country,
      days: Math.min(destination.days, 4),
      note: "",
      image: destination.image,
    };
    setActiveIndex(stops.length);
    setStops([...stops, stop]);
    setPickerOpen(false);
  }

  async function deleteTrip() {
    await base44.entities.Trip.delete(tripId);
    await queryClient.invalidateQueries({ queryKey: ["trips"] });
    navigate({ to: "/trips" });
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pt-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="h-[46vh] animate-pulse rounded-3xl bg-card" />
          <div className="mt-6 h-64 animate-pulse rounded-3xl bg-card" />
        </div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-40 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary">Not found</p>
        <h1 className="mt-4 font-display text-3xl">This trip isn't available.</h1>
        <Link
          to="/trips"
          className="mt-8 inline-block rounded-full bg-primary px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-primary-foreground"
        >
          Back to my trips
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-background pb-24">
      <section className="relative h-[58svh] min-h-[420px] overflow-hidden">
        <img
          key={cover}
          src={cover}
          alt={active?.name ?? trip.title}
          className="absolute inset-0 h-full w-full object-cover animate-pan"
        />
        <div className="absolute inset-0 photo-scrim" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-24 sm:px-8">
          <Link
            to="/trips"
            className="mb-auto mt-28 flex w-fit items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/70 transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            My trips
          </Link>

          <input
            key={trip.id}
            defaultValue={trip.title}
            onBlur={(e) => {
              const value = e.target.value.trim();
              if (value && value !== trip.title) save({ title: value });
            }}
            aria-label="Trip name"
            className="w-full max-w-2xl border-b border-transparent bg-transparent font-display text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.02em] text-foreground outline-none transition-colors hover:border-foreground/20 focus:border-primary"
          />

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="glass flex items-center gap-2 rounded-full px-4 py-2">
              <CalendarDays className="h-3.5 w-3.5 text-primary" />
              <span className="font-mono text-[11px] tracking-wider">{totalDays} days</span>
            </span>
            <span className="glass flex items-center gap-2 rounded-full px-4 py-2">
              <Users className="h-3.5 w-3.5 text-primary" />
              <span className="font-mono text-[11px] tracking-wider">
                {trip.travelers ?? 1} travelling
              </span>
            </span>
            <span className="glass rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/80">
              {stops.length} {stops.length === 1 ? "stop" : "stops"}
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="glass -mt-16 grid gap-10 rounded-3xl p-6 sm:p-8 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                The route
              </p>
              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                className="flex items-center gap-1.5 rounded-full border border-foreground/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/80 transition-colors hover:border-primary hover:text-primary"
              >
                <Plus className="h-3.5 w-3.5" />
                Add stop
              </button>
            </div>

            {stops.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-foreground/20 px-6 py-14 text-center">
                <p className="font-heading text-lg">An empty route.</p>
                <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">
                  Add your first stop, or browse the collection and add places from there.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPickerOpen(true)}
                    className="rounded-full bg-primary px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-primary-foreground"
                  >
                    Add a stop
                  </button>
                  <Link
                    to="/explore"
                    className="rounded-full border border-foreground/25 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em]"
                  >
                    Explore
                  </Link>
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {stops.map((stop, index) => (
                  <StopRow
                    key={`${stop.slug}-${index}`}
                    stop={stop}
                    index={index}
                    total={stops.length}
                    active={index === safeIndex}
                    onSelect={() => setActiveIndex(index)}
                    onMoveUp={() => move(index, -1)}
                    onMoveDown={() => move(index, 1)}
                    onRemove={() => removeStop(index)}
                    onDays={(delta) => changeDays(index, delta)}
                    onNote={(note) => changeNote(index, note)}
                  />
                ))}
              </div>
            )}
          </div>

          <aside className="space-y-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                Status
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {statuses.map((status) => (
                  <button
                    key={status.value}
                    type="button"
                    onClick={() => save({ status: status.value })}
                    className={cn(
                      "rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors",
                      trip.status === status.value
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-foreground/20 text-foreground/70 hover:border-foreground/40"
                    )}
                  >
                    {status.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                  Start date
                </span>
                <input
                  type="date"
                  defaultValue={trip.start_date ?? ""}
                  onChange={(e) => save({ start_date: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-foreground/15 bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary"
                />
              </label>
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                  Travellers
                </span>
                <input
                  type="number"
                  min="1"
                  max="20"
                  defaultValue={trip.travelers ?? 2}
                  onBlur={(e) => save({ travelers: Number(e.target.value) || 1 })}
                  className="mt-2 w-full rounded-xl border border-foreground/15 bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary"
                />
              </label>
            </div>

            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                Notes
              </span>
              <textarea
                key={`${trip.id}-notes`}
                defaultValue={trip.notes ?? ""}
                onBlur={(e) => save({ notes: e.target.value })}
                rows={4}
                placeholder="Flight ideas, who's coming, what to book first…"
                className="mt-2 w-full resize-none rounded-xl border border-foreground/15 bg-background/60 px-3 py-2 text-sm outline-none placeholder:text-muted-foreground/60 focus:border-primary"
              />
            </label>

            <div className="hairline pt-5">
              {confirmDelete ? (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={deleteTrip}
                    className="rounded-full bg-destructive px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-destructive-foreground"
                  >
                    Delete trip
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground"
                  >
                    Keep it
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/50 transition-colors hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete this trip
                </button>
              )}
            </div>
          </aside>
        </div>
      </div>

      <DestinationPicker
        open={pickerOpen}
        onOpenChange={setPickerOpen}
        onPick={addStop}
        existingSlugs={stops.map((stop) => stop.slug)}
      />
    </div>
  );
}