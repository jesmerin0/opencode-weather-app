import type { City } from "../types/City";
import { homedir } from "node:os";
import { join } from "node:path";
import { mkdir } from "node:fs/promises";

const CONFIG_DIR = join(homedir(), ".config", "weather-cli");
const CONFIG_FILE = join(CONFIG_DIR, "config.json");

const DEFAULT_CONFIG: AppConfig = {
  defaultCity: null,
  cities: [],
  unit: "celsius",
};

export function getConfigPath(): string {
  return CONFIG_FILE;
}

/** Carga toda la configuración (ciudades + settings) en un AppConfig. */
export async function loadConfig(): Promise<AppConfig> {
  const file = Bun.file(CONFIG_FILE);

  if (!(await file.exists())) {
    await saveConfig(DEFAULT_CONFIG);
    return structuredClone(DEFAULT_CONFIG);
  }

  try {
    const data = (await file.json()) as Partial<AppConfig>;
    return {
      defaultCity: data.defaultCity ?? null,
      cities: Array.isArray(data.cities) ? data.cities : [],
      unit: data.unit === "fahrenheit" ? "fahrenheit" : "celsius",
    };
  } catch {
    await saveConfig(DEFAULT_CONFIG);
    return structuredClone(DEFAULT_CONFIG);
  }
}

export async function saveConfig(config: AppConfig): Promise<void> {
  await mkdir(CONFIG_DIR, { recursive: true });
  await Bun.write(CONFIG_FILE, JSON.stringify(config, null, 2) + "\n");
}

interface AppConfig {
  defaultCity: City | null;
  cities: City[];
  unit: "celsius" | "fahrenheit";
}
