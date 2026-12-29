import type { AppConfig, TemperatureUnit } from "../types";
import { menu } from "../utils/colors";
import { formatCity } from "../utils/format";
import { prompt } from "./input";

export function printMenu(config: AppConfig): void {
  const unitLabel = config.unit === "celsius" ? "°C" : "°F";
  const cityCount = config.cities.length;
  const border = menu("════════════════════════════════════════");

  console.log(border);
  console.log(menu("         WEATHER CLI"));
  console.log(border);
  console.log(menu("  1. Clima de ciudad default"));
  console.log(menu(`  2. Clima de todas las ciudades (${cityCount})`));
  console.log(menu("  3. Buscar y agregar ciudad"));
  console.log(menu("  4. Eliminar ciudad"));
  console.log(menu("  5. Establecer ciudad default"));
  console.log(menu("  7. Pronóstico 7 días"));
  console.log(menu(`  8. Ajustes (${unitLabel})`));
  console.log(menu("  9. Salir"));
  console.log(border);
}

/** Muestra una lista numerada y devuelve el índice seleccionado (1-based, o `null` si cancela). */
export function selectFromList(items: string[], message: string): number | null {
  if (items.length === 0) return null;

  console.log(message);
  for (let i = 0; i < items.length; i++) {
    console.log(`  ${i + 1}. ${menu(items[i]!)}`);
  }

  const input = prompt("Seleccione una opción (Enter para cancelar): ")?.trim();
  if (!input) return null;

  const index = Number(input) - 1;
  if (index < 0 || index >= items.length) {
    printError("Selección inválida.");
    return null;
  }

  return index;
}

function printError(msg: string): void {
  console.log(msg);
}
