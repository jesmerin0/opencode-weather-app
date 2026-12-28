import { error, menu, success } from "./colors.ts";
import type { AppConfig, City, TemperatureUnit } from "./types.ts";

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

export function printDivider(): void {
  console.log("────────────────────────────────────────");
}
