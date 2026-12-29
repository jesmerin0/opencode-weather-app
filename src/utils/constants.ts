import type { City } from "../types/City";

export const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
export const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export const CONFIG_DIR = "weather-cli";

const WEATHER_MAP: Record<number, [string, string]> = {
  0: ["☀️", "Despejado"],
  1: ["🌤️", "Mayormente despejado"],
  2: ["⛅", "Parcialmente nublado"],
  3: ["☁️", "Nublado"],
  45: ["🌫️", "Niebla"],
  48: ["🌫️", "Niebla con escarcha"],
  51: ["🌦️", "Llovizna ligera"],
  53: ["🌦️", "Llovizna moderada"],
  55: ["🌦️", "Llovizna densa"],
  61: ["🌧️", "Lluvia ligera"],
  63: ["🌧️", "Lluvia moderada"],
  65: ["🌧️", "Lluvia fuerte"],
  71: ["❄️", "Nieve ligera"],
  73: ["❄️", "Nieve moderada"],
  75: ["❄️", "Nieve intensa"],
  80: ["🌦️", "Chubascos ligeros"],
  81: ["🌧️", "Chubascos moderados"],
  82: ["⛈️", "Chubascos violentos"],
  95: ["⛈️", "Tormenta eléctrica"],
  96: ["⛈️", "Tormenta con granizo ligero"],
  99: ["⛈️", "Tormenta con granizo fuerte"],
};

/** Convierte un código de clima WMO en [emoji, descripción]. */
export function weatherCodeToEmoji(code: number): [string, string] {
  return WEATHER_MAP[code] ?? ["🌡️", "Desconocido"];
}
