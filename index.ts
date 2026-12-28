import {
  removeCity,
  searchAndAddCity,
  setDefaultCity,
  show7DayForecast,
  showAllCitiesWeather,
  showDefaultCityWeather,
  toggleUnit,
} from "./src/actions.ts";
import { loadConfig } from "./src/storage.ts";
import { clearScreen, printError, printMenu, printSuccess, prompt } from "./src/ui.ts";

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
        prompt("Presiona Enter para continuar...");
        break;
    }
  }
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : "Error desconocido.";
  console.error(`\nError inesperado: ${message}`);
  process.exit(1);
});
