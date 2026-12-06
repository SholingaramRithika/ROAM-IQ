import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CalendarRange, Coins, MapPin, Star, Timer } from "lucide-react";
import DestinationCard from "@/components/destinations/DestinationCard";
import EatAndDrink from "@/components/destinations/EatAndDrink";
import WhereToStay from "@/components/destinations/WhereToStay";
import AddToTripButton from "@/components/trips/AddToTripButton";
import { destinations, getDestination } from "@/data/destinations";

export const Route = createFileRoute("/_site/destinations/$slug")({
  head: ({ params }) => {
    const destination = getDestination(params.slug);
    const title = destination ? `${destination.name}, ${destination.country} — ROAMIQ` : "Destination — ROAMIQ";
    return {
      meta: [
        { title },
        { name: "description", content: destination?.tagline ?? "A curated ROAMIQ destination." },
      ],
    };
  },
  component: DestinationPage,
});

function DestinationPage() {
  const { slug } = Route.useParams();
  const destination = getDestination(slug);

  if (!destination) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-40 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary">Not found</p>
        <h1 className="mt-4 font-display text-3xl">That place isn't in the collection yet.</h1>
        <Link
          to="/explore"
          className="mt-8 inline-block rounded-full bg-primary px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-primary-foreground"
        >
          Back to explore
        </Link>
      </div>
    );
  }

  const others = destinations.filter((d) => d.slug !== destination.slug);
  const neighbours = others.filter((d) => d.region === destination.region);
  const related = [
    ...neighbours,
    ...others.filter(
      (d) => !neighbours.includes(d) && d.moods.some((m) => destination.moods.includes(m))
    ),
  ].slice(0, 3);

  const facts = [
    { icon: CalendarRange, label: "Best season", value: destination.season },
    { icon: Timer, label: "Suggested stay", value: `${destination.days} days` },
    { icon: Coins, label: "Budget", value: destination.budget },
    { icon: MapPin, label: "Coordinates", value: destination.coords },
  ];

  return (
    <div className="bg-background">
      <section className="relative h-[72svh] min-h-[520px] overflow-hidden">
        <img
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          className="absolute inset-0 h-full w-full object-cover animate-pan"
        />
        <div className="absolute inset-0 photo-scrim" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-28 sm:px-8">
          <Link
            to="/explore"
            className="mb-auto mt-28 flex w-fit items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/70 transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All destinations
          </Link>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary">
                {destination.region} · {destination.country}
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.02em]">
                {destination.name}
              </h1>
              <p className="mt-4 max-w-xl text-base text-foreground/80 sm:text-lg">
                {destination.tagline}
              </p>
            </div>
            <div className="glass flex items-center gap-2 rounded-full px-4 py-2">
              <Star className="h-3.5 w-3.5 fill-primary text-primary" />
              <span className="font-mono text-xs tracking-widest">{destination.rating}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="glass -mt-16 grid gap-10 rounded-3xl p-7 sm:p-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              Why go
            </p>
            <p className="mt-4 text-base leading-relaxed text-foreground/85">
              {destination.description}
            </p>

            <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              Don't miss
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {destination.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 rounded-2xl border border-foreground/10 bg-background/30 px-4 py-3 text-sm text-foreground/80"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-foreground/10 bg-background/40 p-6">
            <div className="grid gap-4">
              {facts.map((fact) => (
                <div key={fact.label} className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-foreground/15">
                    <fact.icon className="h-4 w-4 text-primary" />
                  </span>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                      {fact.label}
                    </p>
                    <p className="text-sm text-foreground/90">{fact.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {destination.moods.map((m) => (
                <Link
                  key={m}
                  to="/explore"
                  search={{ mood: m }}
                  className="rounded-full border border-foreground/20 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-foreground/70 hover:border-primary hover:text-primary"
                >
                  {m}
                </Link>
              ))}
            </div>

            <AddToTripButton destination={destination} />
            <Link
              to="/explore"
              className="mt-3 block text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-primary"
            >
              Explore more places
            </Link>
          </div>
        </div>

        <div className="mt-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
            In pictures
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3 sm:grid-rows-2">
            {destination.gallery.map((src, index) => (
              <div
                key={src}
                className={
                  index === 0
                    ? "h-64 overflow-hidden rounded-2xl bg-secondary sm:col-span-2 sm:row-span-2 sm:h-[420px]"
                    : "h-52 overflow-hidden rounded-2xl bg-secondary sm:h-[202px]"
                }
              >
                <img
                  src={src}
                  alt={`${destination.name} view ${index + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>

        <EatAndDrink destination={destination} />
        <WhereToStay destination={destination} />

        {related.length > 0 && (
          <div className="mt-20 pb-24">
            <h2 className="font-display text-2xl font-medium tracking-[-0.01em]">
              If you like {destination.name}
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {related.map((d) => (
                <DestinationCard key={d.slug} destination={d} className="h-[320px]" />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}