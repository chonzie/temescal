import { Link, useLocation } from "react-router-dom";
import { UtensilsCrossed, CalendarDays, Map, Heart } from "lucide-react";
import clsx from "clsx";
import { useBookmarks } from "../hooks/useBookmarks";

const NAV = [
  { to: "/", label: "Home", icon: UtensilsCrossed },
  { to: "/schedule", label: "Schedule", icon: CalendarDays },
  { to: "/map", label: "Map", icon: Map },
  { to: "/bookmarks", label: "My Plate", icon: Heart },
];

export function Navbar() {
  const { pathname } = useLocation();
  const { ids } = useBookmarks();

  return (
    <header className="sticky top-0 z-50 bg-temescal-bg/90 backdrop-blur border-b border-temescal-border">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-6">
        <Link
          to="/"
          className="flex items-center gap-2 font-display font-extrabold text-temescal-primary shrink-0 text-lg"
        >
          <span aria-hidden>🍴</span>
          <span className="hidden sm:inline">
            Taste of <span className="text-temescal-ink">Temescal</span>
          </span>
        </Link>

        <div className="flex-1" />

        <nav className="flex items-center gap-1">
          {NAV.map(({ to, label, icon: Icon }) => {
            const active =
              pathname === to || (to !== "/" && pathname.startsWith(to));
            const count = to === "/bookmarks" ? ids.length : 0;
            return (
              <Link
                key={to}
                to={to}
                className={clsx(
                  "relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-display text-sm transition-colors",
                  active
                    ? "bg-temescal-surface text-temescal-primary border border-temescal-border"
                    : "text-temescal-muted hover:text-temescal-primary"
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
                {count > 0 && (
                  <span className="ml-0.5 text-xs font-mono bg-temescal-primary text-white rounded-full px-1.5 py-0.5 leading-none">
                    {count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
