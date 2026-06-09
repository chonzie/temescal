import { Search } from "lucide-react";
import type { EventKind } from "../types";
import { categories } from "../data/festival";

const KINDS: { value: EventKind; label: string }[] = [
  { value: "tasting", label: "Tasting" },
  { value: "demo", label: "Chef Demo" },
  { value: "popup", label: "Pop-up" },
  { value: "market", label: "Market" },
  { value: "music", label: "Live Music" },
  { value: "workshop", label: "Workshop" },
];

interface Props {
  search: string;
  category: string;
  kind: string;
  onSearch: (v: string) => void;
  onCategory: (v: string) => void;
  onKind: (v: string) => void;
}

export function FilterBar({
  search,
  category,
  kind,
  onSearch,
  onCategory,
  onKind,
}: Props) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-temescal-muted" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search dishes, vendors, tags…"
          className="field w-full pl-9"
        />
      </div>

      <select
        value={category}
        onChange={(e) => onCategory(e.target.value)}
        className="field"
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c.id} value={String(c.id)}>
            {c.name}
          </option>
        ))}
      </select>

      <select
        value={kind}
        onChange={(e) => onKind(e.target.value)}
        className="field"
      >
        <option value="">All types</option>
        {KINDS.map((k) => (
          <option key={k.value} value={k.value}>
            {k.label}
          </option>
        ))}
      </select>
    </div>
  );
}
