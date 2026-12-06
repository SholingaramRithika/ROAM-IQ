import { ArrowDown, ArrowUp, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StopRow({
  stop,
  index,
  total,
  active,
  onSelect,
  onMoveUp,
  onMoveDown,
  onRemove,
  onDays,
  onNote,
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-4 transition-colors",
        active ? "border-primary/60 bg-primary/5" : "border-foreground/10 bg-background/30"
      )}
    >
      <div className="flex gap-4">
        <button
          type="button"
          onClick={onSelect}
          aria-label={`Preview ${stop.name}`}
          className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-foreground/10"
        >
          {stop.image ? (
            <img src={stop.image} alt="" loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <span className="block h-full w-full bg-secondary" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                Stop {index + 1} · {stop.country}
              </p>
              <h3 className="truncate font-heading text-base font-medium">{stop.name}</h3>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <IconButton label="Move up" disabled={index === 0} onClick={onMoveUp}>
                <ArrowUp className="h-3.5 w-3.5" />
              </IconButton>
              <IconButton label="Move down" disabled={index === total - 1} onClick={onMoveDown}>
                <ArrowDown className="h-3.5 w-3.5" />
              </IconButton>
              <IconButton label={`Remove ${stop.name}`} onClick={onRemove}>
                <X className="h-3.5 w-3.5" />
              </IconButton>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded-full border border-foreground/15 px-1.5 py-1">
              <button
                type="button"
                onClick={() => onDays(-1)}
                aria-label="One day less"
                className="grid h-6 w-6 place-items-center rounded-full text-foreground/70 hover:bg-foreground/10"
              >
                −
              </button>
              <span className="min-w-[38px] text-center font-mono text-[11px] tracking-wider">
                {stop.days} d
              </span>
              <button
                type="button"
                onClick={() => onDays(1)}
                aria-label="One day more"
                className="grid h-6 w-6 place-items-center rounded-full text-foreground/70 hover:bg-foreground/10"
              >
                +
              </button>
            </div>
            <input
              defaultValue={stop.note ?? ""}
              onBlur={(e) => onNote(e.target.value)}
              placeholder="Add a note for this stop"
              className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-muted-foreground/60"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function IconButton({ children, label, onClick, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="grid h-7 w-7 place-items-center rounded-full border border-foreground/15 text-foreground/60 transition-colors hover:border-foreground/40 hover:text-foreground disabled:opacity-30"
    >
      {children}
    </button>
  );
}