import { Image } from "@/components/ui/image";

export default function EatAndDrink({ destination }) {
  const food = destination.food || [];
  if (!food.length) return null;

  return (
    <section className="mt-20">
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
        <div className="relative h-64 overflow-hidden rounded-3xl bg-secondary sm:h-80 lg:h-full lg:min-h-[420px]">
          <Image
            src={destination.foodImage}
            alt={`Eating in ${destination.name}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 photo-scrim-soft" />
          <div className="absolute inset-x-0 bottom-0 p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary">
              At the table
            </p>
            <p className="mt-2 max-w-[15rem] font-heading text-lg leading-snug text-foreground/90">
              Where {destination.name} actually eats
            </p>
          </div>
        </div>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
            Eat &amp; drink
          </p>
          <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.01em] sm:text-3xl">
            Restaurants, markets and food streets
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Three tables worth planning a day around, from the local institution to the
            place we would send a friend.
          </p>

          <ul className="mt-7 divide-y divide-foreground/10 border-y border-foreground/10">
            {food.map((place) => (
              <li
                key={place.name}
                className="grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-6"
              >
                <div>
                  <p className="font-heading text-base font-medium text-foreground">
                    {place.name}
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-primary">
                    {place.cuisine}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {place.note}
                  </p>
                </div>
                <span className="w-fit rounded-full border border-foreground/15 px-3 py-1 font-mono text-[10px] tracking-[0.15em] text-foreground/70">
                  {place.price}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}