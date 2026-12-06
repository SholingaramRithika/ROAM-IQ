import { useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import AddToTripDialog from "@/components/trips/AddToTripDialog";

export default function AddToTripButton({ destination }) {
  const { isAuthenticated, isLoadingAuth, navigateToLogin } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        disabled={isLoadingAuth}
        onClick={() => (isAuthenticated ? setOpen(true) : navigateToLogin())}
        className="mt-7 w-full rounded-full bg-primary px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-60"
      >
        {isAuthenticated ? "Add to a trip" : "Sign in to plan"}
      </button>
      {isAuthenticated && (
        <AddToTripDialog destination={destination} open={open} onOpenChange={setOpen} />
      )}
    </>
  );
}