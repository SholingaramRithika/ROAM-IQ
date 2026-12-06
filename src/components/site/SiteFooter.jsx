import { Link } from "@tanstack/react-router";
import { Instagram, Youtube, Compass } from "lucide-react";
import { destinations } from "@/data/destinations";

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-foreground/10 bg-background">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-foreground/25">
                <Compass className="h-4 w-4 text-primary" />
              </span>
              <span className="font-heading text-lg font-semibold tracking-[0.22em]">ROAMIQ</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              An interactive travel discovery and planning demo. Find a place worth the flight,
              then build the days around it.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-foreground/15 text-foreground/70 transition-colors hover:border-primary hover:text-primary"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="grid h-10 w-10 place-items-center rounded-full border border-foreground/15 text-foreground/70 transition-colors hover:border-primary hover:text-primary"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              Destinations
            </p>
            <ul className="mt-4 space-y-3 text-sm text-foreground/75">
              {destinations.slice(0, 5).map((d) => (
                <li key={d.slug}>
                  <Link
                    to="/destinations/$slug"
                    params={{ slug: d.slug }}
                    className="transition-colors hover:text-primary"
                  >
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              Plan
            </p>
            <ul className="mt-4 space-y-3 text-sm text-foreground/75">
              <li>
                <Link to="/explore" className="transition-colors hover:text-primary">
                  Explore all places
                </Link>
              </li>
              <li>
                <Link to="/" hash="how-it-works" className="transition-colors hover:text-primary">
                  How ROAMIQ works
                </Link>
              </li>
              <li>
                <Link to="/" hash="collections" className="transition-colors hover:text-primary">
                  Collections
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              Say hello
            </p>
            <ul className="mt-4 space-y-3 text-sm text-foreground/75">
              <li>
                <a href="mailto:hello@roamiq.travel" className="transition-colors hover:text-primary">
                  hello@roamiq.travel
                </a>
              </li>
              <li className="text-muted-foreground">Based wherever the road is.</li>
            </ul>
          </div>
        </div>

        <div className="hairline mt-14 flex flex-col gap-3 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ROAMIQ. A demo travel platform.</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em]">
            Photography · Unsplash
          </p>
        </div>
      </div>
    </footer>
  );
}