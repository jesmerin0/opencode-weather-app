import type { AppConfig } from "../types";
import { formatCity, sameCity } from "../utils/format";
import { success, error } from "../utils/colors";
import { prompt, pause } from "../presentation/input";
import { saveSettings } from "../storage/settingsStorage.ts";

export async function setDefaultCity(config: AppConfig): Promise<void> {
  if (config.cities.length === 0) {
    error("\nNo hay ciudades guardadas.");
    console.log("Usa la opción 3 para buscar y agregar una ciudad.");
    pause();
    return;
  }

  console.log("\nCiudades guardadas:");
  config.cities.forEach((city, index) => {
    const marker = config.defaultCity && sameCity(config.defaultCity, city) ? " (actual)" : "";
    console.log(`  ${index + 1}. ${formatCity(city)}${marker}`);
  });

  const input = prompt("\nNúmero de la ciudad por defecto (Enter para cancelar): ")?.trim();
  if (!input) {
    console.log("Operación cancelada.");
    pause();
    return;
  }

  const index = Number(input) - 1;
  const city = config.cities[index];

  if (!city) {
    error("Selección inválida.");
    pause();
    return;
  }

  config.defaultCity = city;
  await saveSettings(config);
  success(`Ciudad por defecto establecida: ${formatCity(city)}`);
  pause();
}
