import { error, menu, success } from "./colors.ts";
import type { AppConfig, City, TemperatureUnit, DailyForecastItem } from "./types.ts";

export function clearScreen(): void {
  console.clear();
}

export function printMenu(config: AppConfig): void {
  const unitLabel = config.unit === "celsius" ? "°C" : "°F";
  const cityCount = config.cities.length;
  const border = menu("════════════════════════════════════════");

  console.log(border);
  console.log(menu("         WEATHER CLI"));
  console.log(border);
  console.log(menu("  1. Clima de ciudad default"));
  console.log(menu(`  2. Clima de todas las ciudades (${cityCount})`));
  console.log(menu("  3. Buscar y agregar ciudad"));
  console.log(menu("  4. Eliminar ciudad"));
  console.log(menu("  5. Establecer ciudad default"));
  console.log(menu("  7. Pronóstico 7 días"));
  console.log(menu(`  8. Ajustes (${unitLabel})`));
  console.log(menu("  9. Salir"));
  console.log(border);
}

export function prompt(message: string): string | null {
  const value = globalThis.prompt(message);
  return value;
}

export function pause(): void {
  prompt("\nPresiona Enter para continuar...");
}

export function printSuccess(message: string): void {
  console.log(success(message));
}

export function printError(message: string): void {
  console.log(error(message));
}

export function formatCity(city: City): string {
  const parts = [city.name, city.admin1, city.country].filter(Boolean);
  return parts.join(", ");
}

export function formatUnit(unit: TemperatureUnit): string {
  return unit === "celsius" ? "°C" : "°F";
}

/** Muestra una lista numerada y devuelve el índice seleccionado (1-based, o `null` si cancela). */
export function selectFromList(items: string[], message: string): number | null {
  if (items.length === 0) return null;

  console.log(message);
  for (let i = 0; i < items.length; i++) {
    console.log(`  ${i + 1}. ${menu(items[i]!)}`);
  }

  const input = prompt("Seleccione una opción (Enter para cancelar): ")?.trim();
  if (!input) return null;

  const index = Number(input) - 1;
  if (index < 0 || index >= items.length) {
    printError("Selección inválida.");
    return null;
  }

  return index;
}

export function printDivider(): void {
  console.log("────────────────────────────────────────");
}

// ── Weather code helpers ─────────────────────────────────────────────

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

export function weatherCodeToEmoji(code: number): [string, string] {
  return WEATHER_MAP[code] ?? ["🌡️", "Desconocido"];
}

// ── Forecast table ───────────────────────────────────────────────────

function padLeft(text: string, width: number): string {
  const padding = Math.max(0, width - text.length);
  return " ".repeat(padding) + text;
}

function formatDateShort(dateStr: string): string {
  const parts = dateStr.split("-");
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  if (Number.isNaN(day) || Number.isNaN(month)) return dateStr;

  const months = [
    "Ene", "Feb", "Mar", "Abr", "May", "Jun",
    "Jul", "Ago", "Sep", "Oct", "Nov", "Dic",
  ];
  return `${day} ${months[month - 1]}`;
}

function printRow(cells: string[]): void {
  const cellWidths = [9, 15, 6, 7, 7, 10, 10]; // match expected widths
  let row = "│";
  cells.forEach((cell, i) => {
    const w = cellWidths[i] ?? cell.length;
    row += ` ${padLeft(cell, w)} │`;
  });
  console.log(row);
}

function printSeparator(): void {
  const cols = [9, 15, 6, 7, 7, 10, 10];
  let line = "┬";
  for (const w of cols) {
    line += "─".repeat(w + 2) + "┼";
  }
  console.log(line);
}

export function printForecastTable(
  items: DailyForecastItem[],
  city: City,
  unit: TemperatureUnit,
): void {
  const unitSymbol = unit === "celsius" ? "°C" : "°F";
  const cityLabel = formatCity(city);
  console.log(`\n📅 Pronóstico 7 días — ${cityLabel}\n`);

  // Header
  console.log("┌─────────┬───────────────┬──────┬───────┬───────┬──────────┬──────────┐");
  console.log(
    "│  Fecha   │   Clima      │  Mín │  Máx  │ Humed.│ Viento   │ Precip.  │",
  );
  printSeparator();

  for (const item of items) {
    const [emoji, desc] = weatherCodeToEmoji(item.weatherCode);
    const dateStr = formatDateShort(item.date);
    const minStr = `${Math.round(item.tempMin)}${unitSymbol}`;
    const maxStr = `${Math.round(item.tempMax)}${unitSymbol}`;
    const humStr = `${Math.round(item.humidity)}%`;
    const windStr = item.windSpeed.toFixed(1);
    const precipStr = item.precipitation.toFixed(1);

    printRow([dateStr, `${emoji} ${desc}`, minStr, maxStr, humStr, windStr, precipStr]);
  }

  console.log("└─────────┴───────────────┴──────┴───────┴───────┴──────────┴──────────┘");
}
