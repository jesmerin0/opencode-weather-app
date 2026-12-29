import { describe, it, expect } from "bun:test";
import { weatherCodeToEmoji, GEOCODING_URL, FORECAST_URL } from "../../src/utils/constants.ts";

describe("GEOCODING_URL", () => {
  it('tiene la URL base correcta', () => {
    expect(GEOCODING_URL).toBe("https://geocoding-api.open-meteo.com/v1/search");
  });
});

describe("FORECAST_URL", () => {
  it('tiene la URL base correcta', () => {
    expect(FORECAST_URL).toBe("https://api.open-meteo.com/v1/forecast");
  });
});

describe("weatherCodeToEmoji", () => {
  // Despejado a nublado
  it('código 0 → despejado', () => {
    expect(weatherCodeToEmoji(0)).toEqual(["☀️", "Despejado"]);
  });
  it('código 1 → mayormente despejado', () => {
    expect(weatherCodeToEmoji(1)).toEqual(["🌤️", "Mayormente despejado"]);
  });
  it('código 2 → parcialmente nublado', () => {
    expect(weatherCodeToEmoji(2)).toEqual(["⛅", "Parcialmente nublado"]);
  });
  it('código 3 → nublado', () => {
    expect(weatherCodeToEmoji(3)).toEqual(["☁️", "Nublado"]);
  });

  // Niebla
  it('código 45 → niebla', () => {
    expect(weatherCodeToEmoji(45)).toEqual(["🌫️", "Niebla"]);
  });
  it('código 48 → niebla con escarcha', () => {
    expect(weatherCodeToEmoji(48)).toEqual(["🌫️", "Niebla con escarcha"]);
  });

  // Llovizna
  it('código 51 → llovizna ligera', () => {
    expect(weatherCodeToEmoji(51)).toEqual(["🌦️", "Llovizna ligera"]);
  });
  it('código 53 → llovizna moderada', () => {
    expect(weatherCodeToEmoji(53)).toEqual(["🌦️", "Llovizna moderada"]);
  });
  it('código 55 → llovizna densa', () => {
    expect(weatherCodeToEmoji(55)).toEqual(["🌦️", "Llovizna densa"]);
  });

  // Lluvia
  it('código 61 → lluvia ligera', () => {
    expect(weatherCodeToEmoji(61)).toEqual(["🌧️", "Lluvia ligera"]);
  });
  it('código 63 → lluvia moderada', () => {
    expect(weatherCodeToEmoji(63)).toEqual(["🌧️", "Lluvia moderada"]);
  });
  it('código 65 → lluvia fuerte', () => {
    expect(weatherCodeToEmoji(65)).toEqual(["🌧️", "Lluvia fuerte"]);
  });

  // Nieve
  it('código 71 → nieve ligera', () => {
    expect(weatherCodeToEmoji(71)).toEqual(["❄️", "Nieve ligera"]);
  });
  it('código 73 → nieve moderada', () => {
    expect(weatherCodeToEmoji(73)).toEqual(["❄️", "Nieve moderada"]);
  });
  it('código 75 → nieve intensa', () => {
    expect(weatherCodeToEmoji(75)).toEqual(["❄️", "Nieve intensa"]);
  });

  // Chubascos
  it('código 80 → chubascos ligeros', () => {
    expect(weatherCodeToEmoji(80)).toEqual(["🌦️", "Chubascos ligeros"]);
  });
  it('código 81 → chubascos moderados', () => {
    expect(weatherCodeToEmoji(81)).toEqual(["🌧️", "Chubascos moderados"]);
  });
  it('código 82 → chubascos violentos', () => {
    expect(weatherCodeToEmoji(82)).toEqual(["⛈️", "Chubascos violentos"]);
  });

  // Tormenta
  it('código 95 → tormenta eléctrica', () => {
    expect(weatherCodeToEmoji(95)).toEqual(["⛈️", "Tormenta eléctrica"]);
  });
  it('código 96 → tormenta con granizo ligero', () => {
    expect(weatherCodeToEmoji(96)).toEqual(["⛈️", "Tormenta con granizo ligero"]);
  });
  it('código 99 → tormenta con granizo fuerte', () => {
    expect(weatherCodeToEmoji(99)).toEqual(["⛈️", "Tormenta con granizo fuerte"]);
  });

  // Código desconocido
  it('código no mapeado → fallback genérico', () => {
    expect(weatherCodeToEmoji(999)).toEqual(["🌡️", "Desconocido"]);
  });
  it('código negativo → fallback genérico', () => {
    expect(weatherCodeToEmoji(-1)).toEqual(["🌡️", "Desconocido"]);
  });

  it('todos los resultados son un array de [string, string]', () => {
    const allCodes = [0, 1, 2, 3, 45, 48, 51, 53, 55, 61, 63, 65, 71, 73, 75, 80, 81, 82, 95, 96, 99];
    for (const code of allCodes) {
      const result = weatherCodeToEmoji(code);
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(2);
      expect(typeof result[0]).toBe("string");
      expect(typeof result[1]).toBe("string");
    }
  });
});
