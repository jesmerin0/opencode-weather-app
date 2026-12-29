import type { City } from "../types/City";

export function formatCity(city: City): string {
  const parts = [city.name, city.admin1, city.country].filter(Boolean);
  return parts.join(", ");
}

export function formatUnit(unit: "celsius" | "fahrenheit"): string {
  return unit === "celsius" ? "°C" : "°F";
}

export function padLeft(text: string, width: number): string {
  const padding = Math.max(0, width - text.length);
  return " ".repeat(padding) + text;
}

/** Compara dos ciudades por coordenadas. */
export function sameCity(a: City, b: City): boolean {
  return a.latitude === b.latitude && a.longitude === b.longitude;
}
