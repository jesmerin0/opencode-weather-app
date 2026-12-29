import type { City, DailyForecastItem, TemperatureUnit } from "../types";
import { colorize, success, error } from "../utils/colors";
import { formatCity, padLeft } from "../utils/format";
import { weatherCodeToEmoji } from "../utils/constants";

export function printDivider(): void {
  console.log("────────────────────────────────────────");
}

export function printSuccess(message: string): void {
  console.log(colorize(message, "green"));
}

export function printError(message: string): void {
  console.log(colorize(message, "red"));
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
