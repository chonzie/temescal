import { Link } from "react-router-dom";
import { format, parseISO } from "date-fns";
import { CalendarDays, MapPin, Store, Ticket, ArrowRight } from "lucide-react";
import { festival, events, vendors } from "../data/festival";
import type { Vendor } from "../types";
import { EventCard } from "../components/EventCard";

function VendorCard({ vendor }: { vendor: Vendor }) {
  return (
    <div className="card p-4 flex flex-col gap-2 hover:shadow-md transition-all">
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full shrink-0 grid place-items-center font-display font-bold text-white"
          style={{ backgroundColor: vendor.logoColor }}
        >
          {vendor.name.charAt(0)}
        </div>
        <div className="min-w-0">
          <h3 className="font-display font-semibold text-temescal-ink truncate">
            {vendor.name}
          </h3>
          <p className="text-xs font-mono text-temescal-primary">{vendor.cuisine}</p>
        </div>
      </div>
      <p className="text-sm text-temescal-muted leading-relaxed">{vendor.blurb}</p>
    </div>
  );
}

export function HomePage() {
  const featured = events.filter((e) => e.featured).slice(0, 6);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Hero */}
      <section className="mb-12 text-center">
        <p className="font-mono text-sm text-temescal-primary mb-3">
          {format(parseISO(festival.startDate), "MMMM d")} –{" "}
          {format(parseISO(festival.endDate), "d, yyyy")}
        </p>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-temescal-ink leading-tight">
          Taste of <span className="text-temescal-primary">Temescal</span>
        </h1>
        <p className="text-temescal-muted text-lg mt-4 max-w-2xl mx-auto">
          {festival.tagline}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <Link to="/schedule" className="btn-primary inline-flex items-center gap-2">
            View Schedule <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/map" className="btn-ghost inline-flex items-center gap-2">
            <MapPin className="w-4 h-4" /> Explore Map
          </Link>
        </div>
      </section>

      {/* Highlights */}
      <section className="grid grid-cols-3 gap-4 mb-12">
        {[
          { icon: Store, value: vendors.length, label: "Vendors" },
          { icon: Ticket, value: events.length, label: "Events" },
          { icon: CalendarDays, value: 2, label: "Days" },
        ].map(({ icon: Icon, value, label }) => (
          <div key={label} className="card p-5 text-center">
            <Icon className="w-6 h-6 mx-auto text-temescal-primary mb-2" />
            <div className="font-display font-extrabold text-2xl text-temescal-ink">
              {value}
            </div>
            <div className="text-xs font-mono text-temescal-muted uppercase tracking-wide">
              {label}
            </div>
          </div>
        ))}
      </section>

      {/* Featured events */}
      <section className="mb-12">
        <div className="flex items-end justify-between mb-4">
          <h2 className="font-display font-bold text-xl text-temescal-ink">
            Don't Miss
          </h2>
          <Link
            to="/schedule"
            className="text-sm font-mono text-temescal-primary hover:underline inline-flex items-center gap-1"
          >
            All events <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {featured.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      </section>

      {/* Vendors */}
      <section>
        <h2 className="font-display font-bold text-xl text-temescal-ink mb-4">
          Meet the Vendors
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {vendors.map((v) => (
            <VendorCard key={v.id} vendor={v} />
          ))}
        </div>
      </section>
    </div>
  );
}
