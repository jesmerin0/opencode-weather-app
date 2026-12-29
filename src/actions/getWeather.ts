import type { AppConfig } from "../types";
import { getCurrentWeather } from "../api/weather";
import { temperature, error, success } from "../utils/colors";
import { formatCity } from "../utils/format";
import { pause } from "../presentation/input";
import { printDivider } from "../presentation/output";
import type { City } from "../types/City";

export async function showDefaultCityWeather(config: AppConfig): Promise<void> {
  if (!config.defaultCity) {
    error("\nNo hay una ciudad por defecto configurada.");
    console.log("Usa la opción 5 para establecer una ciudad por defecto.");
    pause();
    return;
  }

  await showCityWeather(config.defaultCity, config);
  pause();
}

export async function showAllCitiesWeather(config: AppConfig): Promise<void> {
  if (config.cities.length === 0) {
    error("\nNo hay ciudades guardadas.");
    console.log("Usa la opción 3 para buscar y agregar una ciudad.");
    pause();
    return;
  }

  console.log("");
  for (const city of config.cities) {
    await showCityWeather(city, config);
    printDivider();
  }

  pause();
}

async function showCityWeather(city: City, config: AppConfig): Promise<void> {
  try {
    const weather = await getCurrentWeather(city, config.unit);
    const label = formatCity(city);
    console.log(`\n📍 ${label}`);
    console.log(
      `   Temperatura actual: ${temperature(`${weather.temperature}${weather.unit}`)}`,
    );
    if (weather.time) {
      console.log(`   Hora: ${weather.time}`);
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Error desconocido.";
    error(`\nNo se pudo obtener el clima de ${formatCity(city)}.`);
    error(`   ${message}`);
  }
}
