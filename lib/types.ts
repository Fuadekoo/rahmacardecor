export type Status = "draft" | "published";

export type Availability = "ask" | "in_stock" | "made_to_order" | "out_of_stock";

/** A "Label: value" line, used for specifications, opening hours and similar lists. */
export interface Pair {
  label: string;
  value: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  status: Status;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  summary: string;
  description: string;
  images: string[];
  specs: Pair[];
  /** null means the price has not been supplied: the site shows "Ask for price". */
  price: number | null;
  availability: Availability;
  featured: boolean;
  status: Status;
  createdAt: string;
  /** null when uncategorised or when the category itself is not public. */
  category: Pick<Category, "slug" | "name"> | null;
}

export interface Service {
  id: string;
  slug: string;
  name: string;
  summary: string;
  description: string;
  benefits: string[];
  image: string;
  featured: boolean;
  status: Status;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: string;
  /** "project" is the shop's own work. "inspiration" is reference photography. */
  kind: "project" | "inspiration";
  image: string;
  beforeImage: string;
  status: Status;
}

export interface Testimonial {
  id: string;
  author: string;
  vehicle: string;
  quote: string;
  status: Status;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  landmark: string;
  city: string;
  phone: string;
  /** Blank means orders go to the main WhatsApp number. */
  whatsapp: string;
  hours: Pair[];
  /** null until a map pin has been added. */
  location: { lat: number; lng: number } | null;
  status: Status;
}

export interface BusinessSettings {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  country: string;
  mapQuery: string;
  hours: Pair[];
  currency: string;
  facebook: string;
  instagram: string;
  tiktok: string;
  telegram: string;
  youtube: string;
}

export interface HomeSettings {
  heroTitle: string;
  heroText: string;
  heroImage: string;
  whyTitle: string;
  why: Pair[];
  introTitle: string;
  introText: string;
  introImage: string;
  ctaTitle: string;
  ctaText: string;
}

export interface AboutSettings {
  title: string;
  overview: string;
  story: string;
  mission: string;
  vision: string;
  values: Pair[];
  quality: string;
  image: string;
}

export interface Settings {
  business: BusinessSettings;
  home: HomeSettings;
  about: AboutSettings;
}

export type SettingsGroup = keyof Settings;
