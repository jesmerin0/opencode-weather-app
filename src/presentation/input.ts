import { colorize } from "../utils/colors";

export function prompt(message: string): string | null {
  const value = globalThis.prompt(message);
  return value;
}

export function pause(): void {
  prompt("\nPresiona Enter para continuar...");
}

/** Muestra una lista de opciones y devuelve el índice seleccionado (0-based), o null si se cancela. */
export function selectFromList(options: string[], question: string): number | null {
  console.log(question);
  options.forEach((opt, i) => {
    console.log(`  ${i + 1}. ${colorize(opt, "cyan")}`);
  });

  const input = globalThis.prompt("\nNúmero de la opción (Enter para cancelar): ")?.trim();
  if (!input) return null;

  const index = Number(input) - 1;
  if (index >= 0 && index < options.length) return index;

  console.log(colorize("Selección inválida.", "red"));
  return null;
}
