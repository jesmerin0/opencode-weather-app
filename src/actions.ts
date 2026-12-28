import { geocodeCity, getCurrentWeather } from "./api.ts";
import { getConfigPath, saveConfig } from "./storage.ts";
import { formatCity, formatUnit, pause, printDivider, prompt } from "./ui.ts";
import type { AppConfig, City } from "./types.ts";

function sameCity(a: City, b: City): boolean {
  return a.latitude === b.latitude && a.longitude === b.longitude;
}

export async function showDefaultCityWeather(config: AppConfig): Promise<void> {
  if (!config.defaultCity) {
    console.log("\nNo hay una ciudad por defecto configurada.");
    console.log("Usa la opción 5 para establecer una ciudad por defecto.");
    pause();
    return;
  }

  await showCityWeather(config.defaultCity, config);
  pause();
}

export async function showAllCitiesWeather(config: AppConfig): Promise<void> {
  if (config.cities.length === 0) {
    console.log("\nNo hay ciudades guardadas.");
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
    console.log(`   Temperatura actual: ${weather.temperature}${weather.unit}`);
    if (weather.time) {
      console.log(`   Hora: ${weather.time}`);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error desconocido.";
    console.log(`\nNo se pudo obtener el clima de ${formatCity(city)}.`);
    console.log(`   ${message}`);
  }
}

export async function searchAndAddCity(config: AppConfig): Promise<void> {
  const name = prompt("\nNombre de la ciudad: ")?.trim();

  if (!name) {
    console.log("No se ingresó un nombre de ciudad.");
    pause();
    return;
  }

  try {
    const result = await geocodeCity(name);

    if (!result) {
      console.log(`No se encontró la ciudad "${name}".`);
      pause();
      return;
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
      console.log(`\nLa ciudad ${formatCity(city)} ya está guardada.`);
      if (!config.defaultCity) {
        const setDefault = prompt("No hay ciudad por defecto. ¿Establecer como default? (s/n): ")
          ?.trim()
          .toLowerCase();
        if (setDefault === "s" || setDefault === "si") {
          config.defaultCity = city;
          await saveConfig(config);
          console.log("Ciudad establecida como default.");
        }
      }
      pause();
      return;
    }

    config.cities.push(city);
    console.log(`\nCiudad agregada: ${formatCity(city)}`);

    if (!config.defaultCity) {
      config.defaultCity = city;
      console.log("Se estableció como ciudad por defecto (era la primera).");
    } else {
      const setDefault = prompt("¿Establecer como ciudad por defecto? (s/n): ")
        ?.trim()
        .toLowerCase();
      if (setDefault === "s" || setDefault === "si") {
        config.defaultCity = city;
        console.log("Ciudad establecida como default.");
      }
    }

    await saveConfig(config);
    pause();
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error desconocido.";
    console.log(`\nNo se pudo buscar la ciudad.`);
    console.log(`   ${message}`);
    pause();
  }
}

export async function removeCity(config: AppConfig): Promise<void> {
  if (config.cities.length === 0) {
    console.log("\nNo hay ciudades guardadas para eliminar.");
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
    console.log("Selección inválida.");
    pause();
    return;
  }

  config.cities.splice(index, 1);

  if (config.defaultCity && sameCity(config.defaultCity, city)) {
    config.defaultCity = config.cities[0] ?? null;
    if (config.defaultCity) {
      console.log(`Se eliminó ${formatCity(city)}. Nueva ciudad default: ${formatCity(config.defaultCity)}.`);
    } else {
      console.log(`Se eliminó ${formatCity(city)}. Ya no hay ciudad por defecto.`);
    }
  } else {
    console.log(`Ciudad eliminada: ${formatCity(city)}`);
  }

  await saveConfig(config);
  pause();
}

export async function setDefaultCity(config: AppConfig): Promise<void> {
  if (config.cities.length === 0) {
    console.log("\nNo hay ciudades guardadas.");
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
    console.log("Selección inválida.");
    pause();
    return;
  }

  config.defaultCity = city;
  await saveConfig(config);
  console.log(`Ciudad por defecto establecida: ${formatCity(city)}`);
  pause();
}

export async function toggleUnit(config: AppConfig): Promise<void> {
  config.unit = config.unit === "celsius" ? "fahrenheit" : "celsius";
  await saveConfig(config);
  console.log(`\nUnidad cambiada a ${formatUnit(config.unit)}.`);
  console.log(`Configuración guardada en: ${getConfigPath()}`);
  pause();
}
