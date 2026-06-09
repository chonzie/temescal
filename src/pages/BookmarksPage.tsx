import { Link } from "react-router-dom";
import { Heart, ArrowRight } from "lucide-react";
import { events } from "../data/festival";
import { useBookmarks } from "../hooks/useBookmarks";
import { EventCard } from "../components/EventCard";

export function BookmarksPage() {
  const { ids } = useBookmarks();

  const saved = events
    .filter((e) => ids.includes(e.id))
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="font-display font-extrabold text-3xl text-temescal-ink mb-2 flex items-center gap-2">
        <Heart className="w-7 h-7 text-temescal-primary" fill="currentColor" />
        My Plate
      </h1>
      <p className="text-temescal-muted mb-6">
        Your saved tastings, demos, and pop-ups.
      </p>

      {saved.length === 0 ? (
        <div className="card p-10 text-center">
          <Heart className="w-10 h-10 mx-auto text-temescal-border mb-3" />
          <p className="text-temescal-muted mb-4">
            You haven't saved anything yet.
          </p>
          <Link to="/schedule" className="btn-primary inline-flex items-center gap-2">
            Browse the schedule <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {saved.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      )}
    </div>
  );
}
