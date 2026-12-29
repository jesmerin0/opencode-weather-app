import type { AppConfig } from "../types";
import { formatUnit } from "../utils/format";
import { success } from "../utils/colors";
import { getConfigPath } from "../storage/settingsStorage.ts";
import { saveSettings } from "../storage/settingsStorage.ts";
import { prompt, pause } from "../presentation/input";

export async function toggleUnit(config: AppConfig): Promise<void> {
  config.unit = config.unit === "celsius" ? "fahrenheit" : "celsius";
  await saveSettings(config);
  success(`\nUnidad cambiada a ${formatUnit(config.unit)}.`);
  console.log(`Configuración guardada en: ${getConfigPath()}`);
  pause();
}
