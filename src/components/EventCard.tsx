import { format, parseISO } from "date-fns";
import { Heart, Clock, MapPin, ChefHat, Tag as TagIcon } from "lucide-react";
import clsx from "clsx";
import type { FoodEvent } from "../types";
import { venueById } from "../data/festival";
import { useBookmarks } from "../hooks/useBookmarks";

const KIND_LABEL: Record<FoodEvent["kind"], string> = {
  tasting: "Tasting",
  demo: "Chef Demo",
  popup: "Pop-up",
  market: "Market",
  music: "Live Music",
  workshop: "Workshop",
};

export function EventCard({ event }: { event: FoodEvent }) {
  const { isBookmarked, toggle } = useBookmarks();
  const bookmarked = isBookmarked(event.id);

  const start = parseISO(event.startTime);
  const end = parseISO(event.endTime);
  const venue = venueById(event.venueId);
  const color = event.category.color;

  return (
    <article className="card p-4 hover:shadow-md hover:border-temescal-primary/40 transition-all group flex flex-col gap-3 animate-fade-in">
      <div className="flex items-start gap-3">
        <div
          className="w-1.5 rounded-full shrink-0 self-stretch"
          style={{ backgroundColor: color, minHeight: "1.25rem" }}
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display font-bold text-temescal-ink group-hover:text-temescal-primary transition-colors leading-snug">
              {event.title}
            </h3>
            <button
              onClick={() => toggle(event.id)}
              aria-label={bookmarked ? "Remove from My Plate" : "Add to My Plate"}
              className={clsx(
                "shrink-0 p-1 rounded transition-colors",
                bookmarked
                  ? "text-temescal-primary"
                  : "text-temescal-muted hover:text-temescal-primary"
              )}
            >
              <Heart
                className="w-5 h-5"
                fill={bookmarked ? "currentColor" : "none"}
              />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs text-temescal-muted font-mono">
            <span
              className="tag-pill"
              style={{ borderColor: color + "55", color, backgroundColor: color + "12" }}
            >
              {KIND_LABEL[event.kind]}
            </span>
            <span className="flex items-center gap-1">
              <ChefHat className="w-3.5 h-3.5" />
              {event.vendor.name}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {format(start, "EEE HH:mm")} – {format(end, "HH:mm")}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {venue.name}
            </span>
            <span className="font-bold text-temescal-ink capitalize">{event.price}</span>
          </div>
        </div>
      </div>

      {event.description && (
        <p className="text-sm text-temescal-muted leading-relaxed pl-4">
          {event.description}
        </p>
      )}

      {event.tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pl-4">
          <TagIcon className="w-3.5 h-3.5 text-temescal-muted" />
          {event.tags.map((t) => (
            <span
              key={t.id}
              className="tag-pill"
              style={{ borderColor: t.color + "55", color: t.color, backgroundColor: t.color + "10" }}
            >
              #{t.name}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
