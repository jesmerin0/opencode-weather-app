import type {
  City,
  DailyForecastItem,
  DailyForecastResponse,
  CurrentWeatherResponse,
  GeocodingResponse,
  GeocodingResult,
  TemperatureUnit,
} from "./types.ts";

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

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

/** Busca la primera ciudad por nombre (compatibilidad con la API anterior). */
export async function geocodeCity(name: string): Promise<GeocodingResult | null> {
  const results = await geocodeCities(name, 1);
  return results[0] ?? null;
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

export async function get7DayForecast(city: City): Promise<DailyForecastItem[]> {
  const url =
    `${FORECAST_URL}?latitude=${city.latitude}&longitude=${city.longitude}` +
    `&daily=temperature_2m_max,temperature_2m_min,relative_humidity_2m_mean,wind_speed_10m_mean,precipitation_sum,weathercode` +
    `&forecast_days=7&temperature_unit=celsius`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Error al obtener el pronóstico (HTTP ${response.status}).`);
  }

  const data = (await response.json()) as DailyForecastResponse;
  const daily = data.daily;

  if (!daily?.time || daily.time.length === 0) {
    throw new Error("La respuesta del pronóstico no contiene datos diarios.");
  }

  const items: DailyForecastItem[] = daily.time.map((date, i) => ({
    date,
    weatherCode: daily.weathercode[i] ?? 0,
    tempMax: daily.temperature_2m_max[i] ?? 0,
    tempMin: daily.temperature_2m_min[i] ?? 0,
    humidity: daily.relative_humidity_2m_mean[i] ?? 0,
    windSpeed: daily.wind_speed_10m_mean[i] ?? 0,
    precipitation: daily.precipitation_sum[i] ?? 0,
  }));

  return items;
}
