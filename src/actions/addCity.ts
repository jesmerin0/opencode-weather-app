import type { AppConfig, GeocodingResult } from "../types";
import type { City } from "../types/City";
import { geocodeCities } from "../api/geocoding";
import { success, error } from "../utils/colors";
import { formatCity, sameCity } from "../utils/format";
import { prompt, pause, selectFromList } from "../presentation/input";
import { saveSettings } from "../storage/settingsStorage.ts";

export async function searchAndAddCity(config: AppConfig): Promise<void> {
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

    const city: City = {
      name: result.name,
      country: result.country,
      admin1: result.admin1,
      latitude: result.latitude,
      longitude: result.longitude,
    };

    const exists = config.cities.some((saved) => sameCity(saved, city));

    if (exists) {
      error(`\nLa ciudad ${formatCity(city)} ya está guardada.`);
      if (!config.defaultCity) {
        const setDefault = prompt("No hay ciudad por defecto. ¿Establecer como default? (s/n): ")
          ?.trim()
          .toLowerCase();
        if (setDefault === "s" || setDefault === "si") {
          config.defaultCity = city;
          await saveSettings(config);
          success("Ciudad establecida como default.");
        }
      }
      pause();
      return;
    }

    config.cities.push(city);
    success(`\nCiudad agregada: ${formatCity(city)}`);

    if (!config.defaultCity) {
      config.defaultCity = city;
      success("Se estableció como ciudad por defecto (era la primera).");
    } else {
      const setDefault = prompt("¿Establecer como ciudad por defecto? (s/n): ")
        ?.trim()
        .toLowerCase();
      if (setDefault === "s" || setDefault === "si") {
        config.defaultCity = city;
        success("Ciudad establecida como default.");
      }
    }

    await saveSettings(config);
    pause();
  } catch (err) {
    const message = err instanceof Error ? err.message : "Error desconocido.";
    error("\nNo se pudo buscar la ciudad.");
    error(`   ${message}`);
    pause();
  }
}
