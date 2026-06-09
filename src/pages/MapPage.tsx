import { useMemo, useState } from "react";
import { format, parseISO } from "date-fns";
import { MapPin, Clock, X } from "lucide-react";
import clsx from "clsx";
import { venues, events, categories } from "../data/festival";
import type { Venue } from "../types";

export function MapPage() {
  const [selected, setSelected] = useState<Venue | null>(null);

  const countByVenue = useMemo(() => {
    const m = new Map<number, number>();
    for (const e of events) m.set(e.venueId, (m.get(e.venueId) ?? 0) + 1);
    return m;
  }, []);

  const venueEvents = useMemo(
    () =>
      selected
        ? events
            .filter((e) => e.venueId === selected.id)
            .sort((a, b) => a.startTime.localeCompare(b.startTime))
        : [],
    [selected]
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="font-display font-extrabold text-3xl text-temescal-ink mb-2">
        Festival Map
      </h1>
      <p className="text-temescal-muted mb-6">
        Tap a stop to see what's cooking there.
      </p>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2">
          <div
            className="relative w-full rounded-2xl border border-temescal-border overflow-hidden shadow-sm"
            style={{
              aspectRatio: "4 / 3",
              backgroundColor: "#f4ead7",
              backgroundImage:
                "linear-gradient(0deg, rgba(210,105,30,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(210,105,30,0.06) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          >
            {/* Stylized "streets" */}
            <div className="absolute left-0 right-0 top-1/3 h-6 bg-temescal-border/40" />
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-6 bg-temescal-border/40" />
            <span className="absolute top-[34%] left-3 text-[10px] font-mono text-temescal-muted">
              Telegraph Ave
            </span>

            {venues.map((v) => {
              const active = selected?.id === v.id;
              return (
                <button
                  key={v.id}
                  onClick={() => setSelected(v)}
                  style={{ left: `${v.x}%`, top: `${v.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-full flex flex-col items-center group"
                  aria-label={v.name}
                >
                  <MapPin
                    className={clsx(
                      "w-7 h-7 drop-shadow transition-transform",
                      active
                        ? "text-temescal-primary scale-125"
                        : "text-temescal-accent group-hover:scale-110"
                    )}
                    fill={active ? "currentColor" : "rgba(224,138,46,0.25)"}
                  />
                  <span
                    className={clsx(
                      "text-[10px] font-mono px-1.5 py-0.5 rounded whitespace-nowrap -mt-1 transition-colors",
                      active
                        ? "bg-temescal-primary text-white"
                        : "bg-temescal-surface/90 text-temescal-ink border border-temescal-border"
                    )}
                  >
                    {v.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 mt-4">
            {categories.map((c) => (
              <span
                key={c.id}
                className="flex items-center gap-1.5 text-xs font-mono text-temescal-muted"
              >
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: c.color }}
                />
                {c.name}
              </span>
            ))}
          </div>
        </div>

        {/* Side panel */}
        <aside className="card p-4 h-fit">
          {selected ? (
            <>
              <div className="flex items-start justify-between gap-2 mb-1">
                <h2 className="font-display font-bold text-lg text-temescal-ink">
                  {selected.name}
                </h2>
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                  className="text-temescal-muted hover:text-temescal-primary"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs font-mono text-temescal-muted mb-4">
                {selected.address}
              </p>
              <div className="flex flex-col gap-3">
                {venueEvents.map((e) => (
                  <div
                    key={e.id}
                    className="border-l-2 pl-3"
                    style={{ borderColor: e.category.color }}
                  >
                    <p className="font-display font-semibold text-sm text-temescal-ink">
                      {e.title}
                    </p>
                    <p className="text-xs font-mono text-temescal-muted flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" />
                      {format(parseISO(e.startTime), "EEE HH:mm")} ·{" "}
                      {e.vendor.name}
                    </p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center text-temescal-muted py-8">
              <MapPin className="w-8 h-8 mx-auto mb-2 text-temescal-border" />
              <p className="text-sm">
                Select a stop on the map to see its lineup.
              </p>
              <p className="text-xs font-mono mt-3">
                {venues.length} stops · {events.length} events
              </p>
              <ul className="text-xs font-mono text-left mt-4 space-y-1">
                {venues.map((v) => (
                  <li key={v.id}>
                    <button
                      onClick={() => setSelected(v)}
                      className="hover:text-temescal-primary"
                    >
                      {v.name} ({countByVenue.get(v.id) ?? 0})
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
