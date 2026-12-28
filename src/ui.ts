import type { AppConfig, City, TemperatureUnit } from "./types.ts";

export function clearScreen(): void {
  console.clear();
}

export function printMenu(config: AppConfig): void {
  const unitLabel = config.unit === "celsius" ? "°C" : "°F";
  const cityCount = config.cities.length;

  console.log("════════════════════════════════════════");
  console.log("         WEATHER CLI");
  console.log("════════════════════════════════════════");
  console.log("  1. Clima de ciudad default");
  console.log(`  2. Clima de todas las ciudades (${cityCount})`);
  console.log("  3. Buscar y agregar ciudad");
  console.log("  4. Eliminar ciudad");
  console.log("  5. Establecer ciudad default");
  console.log(`  8. Ajustes (${unitLabel})`);
  console.log("  9. Salir");
  console.log("════════════════════════════════════════");
}

export function prompt(message: string): string | null {
  const value = globalThis.prompt(message);
  return value;
}

export function pause(): void {
  prompt("\nPresiona Enter para continuar...");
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
