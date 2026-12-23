import type { Branch } from "./types.ts";

export interface Point {
  lat: number;
  lng: number;
}

/** Reads "9.0123, 38.7456", the format Google Maps copies. */
export function parseCoordinates(text: string): Point | null {
  const match = /^\s*(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)\s*$/.exec(text);
  if (!match) return null;
  const [lat, lng] = [Number(match[1]), Number(match[2])];
  return Math.abs(lat) <= 90 && Math.abs(lng) <= 180 ? { lat, lng } : null;
}

/** Straight-line distance (haversine). */
export function distanceKm(a: Point, b: Point) {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lng - a.lng) * rad) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

export const formatDistance = (km: number) =>
  km < 1 ? `About ${Math.max(50, Math.round((km * 1000) / 50) * 50)} m away` : `About ${km.toFixed(km < 10 ? 1 : 0)} km away`;

export function directionsUrl({ location, name, address, city }: Branch) {
  const target = location ? `${location.lat},${location.lng}` : ["Rahma Car Decor", name, address, city].filter(Boolean).join(", ");
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(target)}`;
}
