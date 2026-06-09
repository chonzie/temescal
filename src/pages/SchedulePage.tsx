import { useMemo, useState } from "react";
import clsx from "clsx";
import { eventsByDay } from "../data/festival";
import { EventCard } from "../components/EventCard";
import { FilterBar } from "../components/FilterBar";

export function SchedulePage() {
  const [dayIdx, setDayIdx] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [kind, setKind] = useState("");

  const day = eventsByDay[dayIdx];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return day.events
      .filter((e) => {
        if (category && String(e.category.id) !== category) return false;
        if (kind && e.kind !== kind) return false;
        if (q) {
          const hay = [
            e.title,
            e.description,
            e.vendor.name,
            e.vendor.cuisine,
            e.category.name,
            ...e.tags.map((t) => t.name),
          ]
            .join(" ")
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  }, [day, search, category, kind]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="font-display font-extrabold text-3xl text-temescal-ink mb-6">
        Schedule
      </h1>

      {/* Day tabs */}
      <div className="flex gap-2 mb-5">
        {eventsByDay.map((d, i) => (
          <button
            key={d.date}
            onClick={() => setDayIdx(i)}
            className={clsx(
              "px-4 py-2 rounded-lg font-display text-sm transition-colors",
              i === dayIdx
                ? "bg-temescal-primary text-white"
                : "card text-temescal-muted hover:text-temescal-primary"
            )}
          >
            {d.label}
          </button>
        ))}
      </div>

      <div className="mb-6">
        <FilterBar
          search={search}
          category={category}
          kind={kind}
          onSearch={setSearch}
          onCategory={setCategory}
          onKind={setKind}
        />
      </div>

      <p className="text-xs font-mono text-temescal-muted mb-4">
        {filtered.length} event{filtered.length === 1 ? "" : "s"}
      </p>

      {filtered.length === 0 ? (
        <div className="card p-8 text-center text-temescal-muted font-mono text-sm">
          No events match your filters.
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      )}
    </div>
  );
}
