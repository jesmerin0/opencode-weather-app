import type { GeocodingResponse, GeocodingResult } from "../types";
import { GEOCODING_URL } from "../utils/constants";

/** Busca ciudades por nombre y devuelve hasta `count` coincidencias. */
export async function geocodeCities(
  name: string,
  count: number = 10,
): Promise<GeocodingResult[]> {
  const url = `${GEOCODING_URL}?name=${encodeURIComponent(name)}&count=${count}&language=es&format=json`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Error al buscar la ciudad (HTTP ${response.status}).`);
  }

  const data = (await response.json()) as GeocodingResponse;
  return (data.results ?? []).map((r) => ({
    name: r.name,
    country: r.country,
    admin1: r.admin1,
    latitude: r.latitude,
    longitude: r.longitude,
  }));
}

/** Busca la primera ciudad por nombre. */
export async function geocodeCity(name: string): Promise<GeocodingResult | null> {
  const results = await geocodeCities(name, 1);
  return results[0] ?? null;
}
