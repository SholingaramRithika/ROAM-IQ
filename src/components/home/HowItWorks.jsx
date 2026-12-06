const steps = [
  {
    number: "01",
    title: "Discover",
    body: "Browse a short, opinionated list of places worth the flight. Filter by the kind of trip you actually want: mountains, cities, cold, wild.",
  },
  {
    number: "02",
    title: "Collect",
    body: "Open a destination for the detail that matters: best months, how many days it needs, what to do before the crowds arrive.",
  },
  {
    number: "03",
    title: "Plan",
    body: "Add places to a trip, order the stops, set the days. ROAMIQ keeps the itinerary in one place so you can stop juggling tabs.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-24 overflow-hidden bg-card py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.4fr]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
              How ROAMIQ works
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-medium leading-tight tracking-[-0.02em]">
              Three steps from
              <br />
              daydream to departure.
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              No twenty-tab research spiral. Pick a place, read what matters, and put it in a trip
              you can actually follow.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/10 sm:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="bg-card p-7">
                <p className="font-mono text-xs tracking-[0.2em] text-primary">{step.number}</p>
                <h3 className="mt-6 font-heading text-xl font-medium">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}