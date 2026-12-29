import type { AppConfig } from "../types";
import type { City } from "../types/City";
import type { GeocodingResult } from "../types/Weather";
import { geocodeCities } from "../api/geocoding";
import { get7DayForecast } from "../api/weather";
import { formatCity, sameCity } from "../utils/format";
import { error, success } from "../utils/colors";
import { prompt, pause, selectFromList } from "../presentation/input";
import { printForecastTable } from "../presentation/output";

export async function show7DayForecast(config: AppConfig): Promise<void> {
  let city: City | null = null;

  if (config.defaultCity) {
    const confirm = prompt(
      `\n¿Ver pronóstico de la ciudad default (${formatCity(config.defaultCity)})? (s/n): `,
    )?.trim()?.toLowerCase();

    if (confirm === "s" || confirm === "si") {
      city = config.defaultCity;
    }
  }

  if (!city) {
    const name = prompt("\nNombre de la ciudad: ")?.trim();
    if (!name) {
      error("No se ingresó un nombre de ciudad.");
      pause();
      return;
    }

    try {
      const results = await geocodeCities(name);
      if (results.length === 0) {
        error(`No se encontró la ciudad "${name}".`);
        pause();
        return;
      }

      let result: GeocodingResult;
      if (results.length === 1) {
        result = results[0]!;
      } else {
        const labels = results.map((r) => formatCity(r));
        const selectedIndex = selectFromList(labels, "\nResultados encontrados:");
        if (selectedIndex === null) {
          console.log("Operación cancelada.");
          pause();
          return;
        }
        result = results[selectedIndex]!;
      }

      city = {
        name: result.name,
        country: result.country,
        admin1: result.admin1,
        latitude: result.latitude,
        longitude: result.longitude,
      };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error desconocido.";
      error("\nNo se pudo buscar la ciudad.");
      error(`   ${message}`);
      pause();
    }
  }

  try {
    const forecast = await get7DayForecast(city!);
    if (forecast.length === 0) {
      error("No hay datos de pronóstico disponibles.");
      pause();
      return;
    }
    printForecastTable(forecast, city!, config.unit);
    pause();
  } catch (err) {
    const message = err instanceof Error ? err.message : "Error desconocido.";
    error("\nNo se pudo obtener el pronóstico.");
    error(`   ${message}`);
    pause();
  }
}
