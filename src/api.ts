import type {
  City,
  CurrentWeatherResponse,
  GeocodingResponse,
  GeocodingResult,
  TemperatureUnit,
} from "./types.ts";

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export async function geocodeCity(name: string): Promise<GeocodingResult | null> {
  const url = `${GEOCODING_URL}?name=${encodeURIComponent(name)}&count=1&language=es&format=json`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Error al buscar la ciudad (HTTP ${response.status}).`);
  }

  const data = (await response.json()) as GeocodingResponse;
  const result = data.results?.[0];

  if (!result) {
    return null;
  }

  return {
    name: result.name,
    country: result.country,
    admin1: result.admin1,
    latitude: result.latitude,
    longitude: result.longitude,
  };
}

export async function getCurrentWeather(
  city: City,
  unit: TemperatureUnit,
): Promise<{ temperature: number; unit: string; time: string }> {
  const url =
    `${FORECAST_URL}?latitude=${city.latitude}&longitude=${city.longitude}` +
    `&current=temperature_2m&temperature_unit=${unit}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Error al obtener el clima (HTTP ${response.status}).`);
  }

  const data = (await response.json()) as CurrentWeatherResponse;
  const temperature = data.current?.temperature_2m;
  const temperatureUnit = data.current_units?.temperature_2m ?? (unit === "celsius" ? "°C" : "°F");
  const time = data.current?.time ?? "";

  if (typeof temperature !== "number") {
    throw new Error("La respuesta del clima no contiene la temperatura actual.");
  }

  return { temperature, unit: temperatureUnit, time };
}
