import { describe, it, expect } from "bun:test";
import { formatCity, formatUnit, padLeft, sameCity } from "../../src/utils/format.ts";

describe("formatCity", () => {
  it('devuelve solo el nombre cuando no hay admin1 ni country', () => {
    const city = { name: "Ottawa", latitude: 45.4, longitude: -75.7 };
    expect(formatCity(city)).toBe("Ottawa");
  });

  it('devuelve nombre + admin1 cuando hay admin1', () => {
    const city = { name: "Barcelona", admin1: "Catalonia", latitude: 41.38, longitude: 2.16 };
    expect(formatCity(city)).toBe("Barcelona, Catalonia");
  });

  it('devuelve nombre + admin1 + country cuando todos están presentes', () => {
    const city = { name: "Ottawa", admin1: "Ontario", country: "CA", latitude: 45.4, longitude: -75.7 };
    expect(formatCity(city)).toBe("Ottawa, Ontario, CA");
  });

  it('omite partes vacías o undefined', () => {
    const city = { name: "Test", country: "", latitude: 0, longitude: 0 };
    expect(formatCity(city)).toBe("Test");
  });

  it('maneja admin1 vacío y country presente', () => {
    const city = { name: "Lima", admin1: "", country: "PE", latitude: -12.0, longitude: -77.0 };
    expect(formatCity(city)).toBe("Lima, PE");
  });
});

describe("formatUnit", () => {
  it('devuelve "°C" para celsius', () => {
    expect(formatUnit("celsius")).toBe("°C");
  });

  it('devuelve "°F" para fahrenheit', () => {
    expect(formatUnit("fahrenheit")).toBe("°F");
  });
});

describe("padLeft", () => {
  it('agrega espacios a la izquierda cuando el texto es más corto que width', () => {
    expect(padLeft("abc", 5)).toBe("  abc");
  });

  it('no agrega espacios cuando el texto ya es igual o más largo', () => {
    expect(padLeft("abcd", 4)).toBe("abcd");
    expect(padLeft("abcd", 3)).toBe("abcd");
    expect(padLeft("abcde", 3)).toBe("abcde");
  });

  it('maneja texto vacío con width positivo', () => {
    expect(padLeft("", 5)).toBe("     ");
  });

  it('no agrega padding cuando width es 0', () => {
    expect(padLeft("hello", 0)).toBe("hello");
  });
});

describe("sameCity", () => {
  it('devuelve true cuando latitude y longitude son iguales', () => {
    const a = { name: "A", latitude: 45.4, longitude: -75.7 };
    const b = { name: "B", latitude: 45.4, longitude: -75.7 };
    expect(sameCity(a, b)).toBe(true);
  });

  it('devuelve false cuando la latitude es diferente', () => {
    const a = { name: "A", latitude: 45.4, longitude: -75.7 };
    const b = { name: "B", latitude: 46.0, longitude: -75.7 };
    expect(sameCity(a, b)).toBe(false);
  });

  it('devuelve false cuando la longitude es diferente', () => {
    const a = { name: "A", latitude: 45.4, longitude: -75.7 };
    const b = { name: "B", latitude: 45.4, longitude: -76.0 };
    expect(sameCity(a, b)).toBe(false);
  });

  it('devuelve false cuando ambas coordenadas son diferentes', () => {
    const a = { name: "A", latitude: 45.4, longitude: -75.7 };
    const b = { name: "B", latitude: 46.0, longitude: -76.0 };
    expect(sameCity(a, b)).toBe(false);
  });

  it('trata coordenadas con diferentes valores numéricos como distintas', () => {
    const a = { name: "A", latitude: 45.4001, longitude: -75.7 };
    const b = { name: "B", latitude: 45.4, longitude: -75.7 };
    expect(sameCity(a, b)).toBe(false);
  });

  it('devuelve true para coordenadas cero iguales', () => {
    const a = { name: "Origin A", latitude: 0, longitude: 0 };
    const b = { name: "Origin B", latitude: 0, longitude: 0 };
    expect(sameCity(a, b)).toBe(true);
  });

  it('trata valores negativos correctamente', () => {
    const a = { name: "Santiago", latitude: -33.45, longitude: -70.67 };
    const b = { name: "Buenos Aires", latitude: -34.6, longitude: -58.38 };
    expect(sameCity(a, b)).toBe(false);
  });
});
