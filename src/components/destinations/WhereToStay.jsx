import { Image } from "@/components/ui/image";

export default function WhereToStay({ destination }) {
  const stays = destination.stays || [];
  if (!stays.length) return null;

  return (
    <section className="mt-20">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
            Where to stay
          </p>
          <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.01em] sm:text-3xl">
            Homestays, havelis and small hotels
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Family-run and close to the places above, so the bed is part of the trip
            rather than a commute from it.
          </p>

          <ul className="mt-7 divide-y divide-foreground/10 border-y border-foreground/10">
            {stays.map((stay) => (
              <li
                key={stay.name}
                className="grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-6"
              >
                <div>
                  <p className="font-heading text-base font-medium text-foreground">
                    {stay.name}
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-primary">
                    {stay.cuisine}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {stay.note}
                  </p>
                </div>
                <span className="w-fit rounded-full border border-foreground/15 px-3 py-1 font-mono text-[10px] tracking-[0.15em] text-foreground/70">
                  {stay.price}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative h-64 overflow-hidden rounded-3xl bg-secondary sm:h-80 lg:order-last lg:h-full lg:min-h-[420px]">
          <Image
            src={destination.stayImage}
            alt={`A place to stay in ${destination.name}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 photo-scrim-soft" />
          <div className="absolute inset-x-0 bottom-0 p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary">
              Beds with a view
            </p>
            <p className="mt-2 max-w-[15rem] font-heading text-lg leading-snug text-foreground/90">
              Small stays within reach of {destination.name}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}