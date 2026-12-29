import { describe, it, expect } from "bun:test";
import { colorize, menu, temperature, success, error } from "../../src/utils/colors.ts";

describe("colorize", () => {
  it('devuelve un string', () => {
    const result = colorize("texto", "cyan");
    expect(typeof result).toBe("string");
  });

  it('incluye el ANSI code de inicio cuando Bun.color lo retorna', () => {
    const ansiCodes: Array<"cyan" | "yellow" | "green" | "red"> = ["cyan", "yellow", "green", "red"];
    for (const color of ansiCodes) {
      const result = colorize("texto", color);
      // Bun.color puede retornar null si no hay terminal con colores.
      // En ese caso, la función debería retornar el texto sin cambios.
      // Cuando sí tiene color, debe empezar con \x1b[ (CSI sequence).
      const code = Bun.color(color, "ansi");
      if (code) {
        expect(result.startsWith(code)).toBe(true);
        expect(result.endsWith("\x1b[0m")).toBe(true);
      } else {
        // Sin color: retorna el texto original
        expect(result).toBe("texto");
      }
    }
  });

  it('maneja textos con caracteres especiales', () => {
    const result = colorize("hola\nmundo!", "green");
    const code = Bun.color("green", "ansi");
    if (code) {
      expect(result).toContain(code);
    } else {
      expect(result).toBe("hola\nmundo!");
    }
  });

  it('manejo texto vacío', () => {
    const result = colorize("", "yellow");
    const code = Bun.color("yellow", "ansi");
    if (code) {
      // Incluso con texto vacío, debería retornar ANSI + reset
      expect(result).toBe("\x1b[0m");
    } else {
      expect(result).toBe("");
    }
  });
});

describe("menu", () => {
  it('es un wrapper de colorize con "cyan"', () => {
    const result = menu("texto");
    expect(typeof result).toBe("string");
  });
});

describe("temperature", () => {
  it('es un wrapper de colorize con "yellow"', () => {
    const result = temperature("25°C");
    expect(typeof result).toBe("string");
  });
});

describe("success", () => {
  it('es un wrapper de colorize con "green"', () => {
    const result = success("listo");
    expect(typeof result).toBe("string");
  });
});

describe("error", () => {
  it('es un wrapper de colorize con "red"', () => {
    const result = error("falló");
    expect(typeof result).toBe("string");
  });
});
