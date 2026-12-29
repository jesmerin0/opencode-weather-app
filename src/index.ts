import { showDefaultCityWeather, showAllCitiesWeather } from "./actions/getWeather.ts";
import { searchAndAddCity } from "./actions/addCity.ts";
import { removeCity } from "./actions/removeCity.ts";
import { setDefaultCity } from "./actions/setDefaultCity.ts";
import { toggleUnit } from "./actions/toggleUnit.ts";
import { show7DayForecast } from "./actions/show7DayForecast.ts";
import { loadConfig } from "./storage/citiesStorage.ts";
import { printMenu } from "./presentation/menu.ts";
import { clearScreen } from "./presentation/ui.ts";
import { printError, printSuccess, prompt, pause } from "./presentation/index.ts";

async function main(): Promise<void> {
  const config = await loadConfig();

  while (true) {
    clearScreen();
    printMenu(config);

    const option = prompt("  Selecciona una opción: ")?.trim();

    switch (option) {
      case "1":
        await showDefaultCityWeather(config);
        break;
      case "2":
        await showAllCitiesWeather(config);
        break;
      case "3":
        await searchAndAddCity(config);
        break;
      case "4":
        await removeCity(config);
        break;
      case "5":
        await setDefaultCity(config);
        break;
      case "7":
        await show7DayForecast(config);
        break;
      case "8":
        await toggleUnit(config);
        break;
      case "9":
        printSuccess("\n¡Hasta luego!");
        return;
      default:
        printError("\nOpción no válida. Intenta de nuevo.");
        pause();
        break;
    }
  }
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : "Error desconocido.";
  console.error(`\nError inesperado: ${message}`);
  process.exit(1);
});
