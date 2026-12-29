import type { AppConfig } from "../types";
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

/** Guarda la ciudad por defecto y las preferencias del usuario. */
export async function saveSettings(config: AppConfig): Promise<void> {
  await mkdir(CONFIG_DIR, { recursive: true });
  const data = JSON.stringify({
    defaultCity: config.defaultCity,
    unit: config.unit,
  }, null, 2) + "\n";
  await Bun.write(CONFIG_FILE, data);
}

/** Carga la ciudad por defecto y las preferencias del usuario. */
export async function loadSettings(): Promise<{ defaultCity: City | null; unit: "celsius" | "fahrenheit" }> {
  const file = Bun.file(CONFIG_FILE);

  if (!(await file.exists())) {
    return structuredClone(DEFAULT_CONFIG) as { defaultCity: City | null; unit: "celsius" | "fahrenheit" };
  }

  try {
    const data = (await file.json()) as Partial<AppConfig>;
    return {
      defaultCity: data.defaultCity ?? null,
      unit: data.unit === "fahrenheit" ? "fahrenheit" : "celsius",
    };
  } catch {
    return structuredClone(DEFAULT_CONFIG) as { defaultCity: City | null; unit: "celsius" | "fahrenheit" };
  }
}
