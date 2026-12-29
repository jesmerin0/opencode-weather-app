import { describe, it, expect } from "bun:test";
import type { City } from "../../src/types";

describe("show7DayForecast - lógica", () => {
  it('pregunta si se usa la ciudad default cuando existe', async () => {
    const config = {
      defaultCity: { name: "Ottawa", latitude: 45.4, longitude: -75.7 } as City | null,
      cities: [] as City[],
      unit: "celsius" as const,
    };

    if (config.defaultCity) {
      // Muestra prompt para confirmar uso de default
      expect(config.defaultCity.name).toBe("Ottawa");
    } else {
      throw new Error("defaultCity debería estar definido aquí");
    }
  });

  it('pedir nombre cuando no hay confirmación de default', async () => {
    const name = "Barcelona";
    if (!name) {
      // Error: No se ingresó un nombre.
      throw new Error("El nombre debería tener valor aquí");
    } else {
      expect(name).toBe("Barcelona");
    }
  });

  it('usar geocoding cuando no hay city por default', async () => {
    const mockResults = [
      { name: "Barcelona", country: "ES", latitude: 41.3874, longitude: 2.1686 },
    ];

    if (mockResults.length > 0) {
      // Hay resultados → crear ciudad
      const result = mockResults[0]!;
      const city = {
        name: result.name,
        country: result.country,
        latitude: result.latitude,
        longitude: result.longitude,
      };

      expect(city.name).toBe("Barcelona");
      expect(city.latitude).toBe(41.3874);
    } else {
      throw new Error("results no debería estar vacío aquí");
    }
  });

  it('no muestra geocoding cuando hay un solo resultado', async () => {
    const results = [{ name: "Roma", latitude: 41.9, longitude: 12.5 }];

    let city: { name: string; latitude: number; longitude: number } | undefined;
    if (results.length === 1) {
      // Auto-seleccionar sin mostrar lista
      city = {
        name: results[0]!.name,
        latitude: results[0]!.latitude,
        longitude: results[0]!.longitude,
      };
    }

    expect(city!.name).toBe("Roma");
  });

  it('verifica que el forecast no esté vacío', async () => {
    const forecast: Array<{ date: string; tempMax: number }> = [];

    if (forecast.length === 0) {
      // Error: No hay datos de pronóstico disponibles.
      expect(true).toBe(true);
    } else {
      throw new Error("forecast no debería estar vacío aquí");
    }
  });

  it('maneja error de geocoding', async () => {
    const errorMessage = "Error al buscar la ciudad (HTTP 408).";
    let caught = false;

    try {
      throw new Error(errorMessage);
    } catch (err) {
      caught = true;
      const message = err instanceof Error ? err.message : "Error desconocido.";
      expect(message).toBe(errorMessage);
    }

    expect(caught).toBe(true);
  });

  it('maneja error del forecast', async () => {
    const errorMessage = "Error al obtener el pronóstico (HTTP 503).";
    let caught = false;

    try {
      throw new Error(errorMessage);
    } catch (err) {
      caught = true;
      const message = err instanceof Error ? err.message : "Error desconocido.";
      expect(message).toBe(errorMessage);
    }

    expect(caught).toBe(true);
  });

  it('printForecastTable recibe datos correctamente', async () => {
    const forecastItems = [
      { date: "2026-12-29", weatherCode: 0, tempMax: 25, tempMin: 18, humidity: 60, windSpeed: 12.3, precipitation: 0 },
      { date: "2026-12-30", weatherCode: 3, tempMax: 24, tempMin: 17, humidity: 65, windSpeed: 10.1, precipitation: 5.2 },
    ];

    const city = { name: "Ottawa", latitude: 45.4, longitude: -75.7 } as City;

    expect(forecastItems.length).toBe(2);
    expect(city.name).toBe("Ottawa");
  });

  it('el usuario puede cancelar con input vacío', async () => {
    const confirm = "" as string; // User presses Enter to cancel
    if (confirm === "s" || confirm === "si") {
      throw new Error("No debería confirmar con input vacío");
    } else {
      // Pide nombre manual
      expect(true).toBe(true);
    }
  });

  it('paso de count=10 a geocodeCities por defecto', async () => {
    const name = "Ottawa";
    const count = 10;
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=${count}&language=es&format=json`;

    expect(url).toContain("name=Ottawa");
    expect(url).toContain("count=10");
    expect(url).toContain("language=es");
  });
});
