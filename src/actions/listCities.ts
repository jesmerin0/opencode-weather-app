import type { AppConfig } from "../types";
import type { City } from "../types/City";
import { sameCity, formatCity } from "../utils/format";
import { success, error } from "../utils/colors";

export function listCities(config: AppConfig): void {
  if (config.cities.length === 0) {
    console.log("No hay ciudades guardadas.");
    return;
  }

  console.log("\nCiudades guardadas:");
  config.cities.forEach((city, index) => {
    const marker = config.defaultCity && sameCity(config.defaultCity, city) ? " (default)" : "";
    console.log(`  ${index + 1}. ${formatCity(city)}${marker}`);
  });
}
