import type { AppConfig } from "../types";
import { sameCity, formatCity } from "../utils/format";
import { success, error } from "../utils/colors";
import { prompt, pause } from "../presentation/input";
import { saveSettings } from "../storage/settingsStorage.ts";

export async function removeCity(config: AppConfig): Promise<void> {
  if (config.cities.length === 0) {
    error("\nNo hay ciudades guardadas para eliminar.");
    pause();
    return;
  }

  console.log("\nCiudades guardadas:");
  config.cities.forEach((city, index) => {
    const marker = config.defaultCity && sameCity(config.defaultCity, city) ? " (default)" : "";
    console.log(`  ${index + 1}. ${formatCity(city)}${marker}`);
  });

  const input = prompt("\nNúmero de la ciudad a eliminar (Enter para cancelar): ")?.trim();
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

  config.cities.splice(index, 1);

  if (config.defaultCity && sameCity(config.defaultCity, city)) {
    config.defaultCity = config.cities[0] ?? null;
    if (config.defaultCity) {
      success(
        `Se eliminó ${formatCity(city)}. Nueva ciudad default: ${formatCity(config.defaultCity)}.`,
      );
    } else {
      success(`Se eliminó ${formatCity(city)}. Ya no hay ciudad por defecto.`);
    }
  } else {
    success(`Ciudad eliminada: ${formatCity(city)}`);
  }

  await saveSettings(config);
  pause();
}
