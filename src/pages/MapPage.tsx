import { useMemo, useState } from "react";
import { format, parseISO } from "date-fns";
import { Clock, X, Music } from "lucide-react";
import clsx from "clsx";
import { venues, events } from "../data/festival";
import type { Venue } from "../types";

const ZONE_COLOR = "#8e44ad";

// Cross avenues along Telegraph, north (top) to south (bottom).
const AVENUES = ["63rd", "59th", "55th", "51st", "49th", "45th", "41st", "38th"];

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
        Tap a stage to see who's playing and what's cooking nearby.
      </p>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2">
          <div
            className="relative w-full rounded-2xl border border-temescal-border overflow-hidden shadow-sm"
            style={{
              aspectRatio: "4 / 3",
              backgroundColor: "#f4ead7",
            }}
          >
            {/* Cross avenues: horizontal dashed lines, 63rd (top) → 38th (bottom) */}
            {AVENUES.map((name, i) => {
              const top = 8 + (i * 84) / (AVENUES.length - 1);
              return (
                <div
                  key={name}
                  className="absolute left-0 right-0 flex items-center gap-1"
                  style={{ top: `${top}%` }}
                >
                  <span className="text-[9px] font-mono text-temescal-muted bg-temescal-bg/70 rounded px-1 ml-1">
                    {name}
                  </span>
                  <div className="flex-1 border-t border-dashed border-temescal-border" />
                </div>
              );
            })}

            {/* Telegraph Ave: solid vertical line down the middle */}
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1 bg-temescal-accent/60" />
            <span
              className="absolute left-1/2 top-2 -translate-x-1/2 text-[10px] font-mono font-bold text-temescal-accent bg-temescal-bg/80 rounded px-1.5 py-0.5"
            >
              Telegraph Ave
            </span>

            {/* Entertainment zone markers (diamond) */}
            {venues.map((v) => {
              const active = selected?.id === v.id;
              return (
                <button
                  key={v.id}
                  onClick={() => setSelected(v)}
                  style={{ left: `${v.x}%`, top: `${v.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group"
                  aria-label={`${v.performer} at ${v.name}`}
                >
                  <span
                    className={clsx(
                      "grid place-items-center w-9 h-9 rounded-full text-white shadow transition-transform",
                      active ? "scale-125" : "group-hover:scale-110"
                    )}
                    style={{ backgroundColor: ZONE_COLOR }}
                  >
                    <Music className="w-4 h-4" />
                  </span>
                  <span
                    className={clsx(
                      "mt-1 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded whitespace-nowrap transition-colors",
                      active
                        ? "text-white"
                        : "bg-temescal-surface/90 border border-temescal-border"
                    )}
                    style={
                      active
                        ? { backgroundColor: ZONE_COLOR }
                        : { color: ZONE_COLOR }
                    }
                  >
                    {v.performer}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Side panel */}
        <aside className="card p-4 h-fit">
          {selected ? (
            <>
              <div className="flex items-start justify-between gap-2 mb-1">
                <h2
                  className="font-display font-bold text-lg flex items-center gap-2"
                  style={{ color: ZONE_COLOR }}
                >
                  <Music className="w-5 h-5" />
                  {selected.performer}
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
                Live at {selected.name}
              </p>
              {venueEvents.length > 0 ? (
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
              ) : (
                <p className="text-sm text-temescal-muted">
                  Live sets all weekend — check the schedule for set times.
                </p>
              )}
            </>
          ) : (
            <div className="text-center text-temescal-muted py-8">
              <Music className="w-8 h-8 mx-auto mb-2 text-temescal-border" />
              <p className="text-sm">
                Select a stage on the map to see its lineup.
              </p>
              <p className="text-xs font-mono mt-3">
                {venues.length} stages · {events.length} events
              </p>
              <ul className="text-xs font-mono text-left mt-4 space-y-1">
                {venues.map((v) => (
                  <li key={v.id}>
                    <button
                      onClick={() => setSelected(v)}
                      className="hover:underline flex items-center gap-1"
                      style={{ color: ZONE_COLOR }}
                    >
                      <Music className="w-3 h-3" />
                      {v.performer} · {v.name} ({countByVenue.get(v.id) ?? 0})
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
