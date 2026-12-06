import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Compass, LogOut, Menu, X } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { cn } from "@/lib/utils";

const baseLinks = [
  { label: "Explore", to: "/explore" },
  { label: "India", to: "/explore", search: { region: "India" } },
  { label: "How it works", to: "/", hash: "how-it-works" },
  { label: "Collections", to: "/", hash: "collections" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { isAuthenticated, isLoadingAuth, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = isAuthenticated
    ? [...baseLinks, { label: "My trips", to: "/trips" }]
    : baseLinks;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "glass-strong border-x-0 border-t-0 py-3" : "border-transparent py-5"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-foreground/25 bg-foreground/5">
            <Compass className="h-4 w-4 text-primary transition-transform duration-700 group-hover:rotate-90" />
          </span>
          <span className="font-heading text-lg font-semibold tracking-[0.22em] text-foreground">
            ROAMIQ
          </span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              search={link.search}
              hash={link.hash}
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/70 transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {!isLoadingAuth && !isAuthenticated && (
            <Link
              to="/login"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/70 transition-colors hover:text-primary"
            >
              Sign in
            </Link>
          )}
          {!isLoadingAuth && isAuthenticated && (
            <button
              type="button"
              onClick={logout}
              className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/60 transition-colors hover:text-primary"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          )}
          <Link
            to={isAuthenticated ? "/trips" : "/explore"}
            className="rounded-full bg-primary px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
          >
            {isAuthenticated ? "My trips" : "Start planning"}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="grid h-10 w-10 place-items-center rounded-full border border-foreground/20 text-foreground md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="glass-strong mx-4 mt-3 rounded-2xl p-5 md:hidden">
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                search={link.search}
                hash={link.hash}
                onClick={() => setOpen(false)}
                className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/80"
              >
                {link.label}
              </Link>
            ))}
            {!isLoadingAuth && !isAuthenticated && (
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/80"
              >
                Sign in
              </Link>
            )}
            {!isLoadingAuth && isAuthenticated && (
              <button
                type="button"
                onClick={logout}
                className="text-left font-mono text-xs uppercase tracking-[0.18em] text-foreground/60"
              >
                Sign out
              </button>
            )}
            <Link
              to={isAuthenticated ? "/trips" : "/explore"}
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-primary px-5 py-3 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-primary-foreground"
            >
              {isAuthenticated ? "My trips" : "Start planning"}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}