import type { City, CurrentWeatherResponse, DailyForecastItem, DailyForecastResponse, TemperatureUnit } from "../types";
import { FORECAST_URL } from "../utils/constants";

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
