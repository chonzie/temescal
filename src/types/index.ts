export interface Vendor {
  id: number;
  name: string;
  cuisine: string;
  blurb: string;
  logoColor: string;
  website?: string;
  instagram?: string;
}

export interface Category {
  id: number;
  name: string;
  color: string;
  description: string;
}

export interface Tag {
  id: number;
  name: string;
  color: string;
}

export interface Venue {
  id: number;
  name: string;
  address: string;
  /** Map position as a percentage (0-100) of the map area. */
  x: number;
  y: number;
}

export type EventKind =
  | "tasting"
  | "demo"
  | "popup"
  | "market"
  | "music"
  | "workshop";

export type EventPrice = "free" | "included" | "included+";

export interface FoodEvent {
  id: number;
  title: string;
  description: string;
  kind: EventKind;
  vendor: Vendor;
  category: Category;
  tags: Tag[];
  venueId: number;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  price: EventPrice;
  featured?: boolean;
  links: { label: string; url: string }[];
}

export interface Festival {
  name: string;
  tagline: string;
  location: string;
  startDate: string;
  endDate: string;
  website: string;
}
