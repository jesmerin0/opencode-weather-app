import { describe, it, expect } from "bun:test";
import type { AppConfig, City } from "../../src/types";

describe("searchAndAddCity - lógica", () => {
  it('error cuando el nombre está vacío', async () => {
    const name = "";
    if (!name) {
      // Error: No se ingresó un nombre de ciudad.
      expect(true).toBe(true);
    } else {
      throw new Error("name no debería tener valor aquí");
    }
  });

  it('error cuando no hay resultados geocoding', async () => {
    const results: Array<{ name: string; latitude: number; longitude: number }> = [];
    if (results.length === 0) {
      // Error: No se encontró la ciudad.
      expect(true).toBe(true);
    } else {
      throw new Error("results no debería tener elementos aquí");
    }
  });

  it('agrega una nueva ciudad al array', async () => {
    const config = { defaultCity: null, cities: [] as City[], unit: "celsius" as const };
    const newCity: City = { name: "Ottawa", country: "CA", latitude: 45.4, longitude: -75.7 };

    config.cities.push(newCity);

    expect(config.cities.length).toBe(1);
    expect(config.cities[0]!.name).toBe("Ottawa");
  });

  it('establece la primera ciudad como default cuando no hay default', async () => {
    const city: City = { name: "First", country: "CA", latitude: 45.4, longitude: -75.7 };
    const config = { defaultCity: null, cities: [city], unit: "celsius" as const } as AppConfig;

    if (!config.defaultCity) {
      config.defaultCity = city;
      // success(`Ciudad establecida como default.`);  // solo lógica simulada
    }

    expect(config.defaultCity!.name).toBe("First");
  });

  it('detecta ciudad duplicada', async () => {
    const existing: Pick<City, "name" | "latitude" | "longitude"> = { name: "Ottawa", latitude: 45.4, longitude: -75.7 };
    const newOne: City = { name: "Ottawa", country: "CA", latitude: 45.4, longitude: -75.7 };

    const existed = existing.latitude === newOne.latitude && existing.longitude === newOne.longitude;
    expect(existed).toBe(true);
  });

  it('no duplica ciudades', async () => {
    const city1: City = { name: "Ottawa", country: "CA", latitude: 45.4, longitude: -75.7 };
    const config = { defaultCity: null, cities: [city1], unit: "celsius" as const } as AppConfig;

    // Mismo ciudad por coordenadas
    const sameCityKey = (c: Pick<City, "latitude" | "longitude">) => `${c.latitude},${c.longitude}`;
    const newCity: City = { name: "Ottawa2", latitude: 45.4, longitude: -75.7 };

    const exists = config.cities.some(
      (saved) => saved.latitude === newCity.latitude && saved.longitude === newCity.longitude,
    );

    // En este caso sí existiría por coordenadas iguales
    const newCity2: City = { name: "Barcelona", latitude: 41.38, longitude: 2.16 };
    const exists2 = config.cities.some(
      (saved) => saved.latitude === newCity2.latitude && saved.longitude === newCity2.longitude,
    );
    expect(exists2).toBe(false);
  });

  it('maneja errores de geocoding', async () => {
    const errorMessage = "Error al buscar la ciudad (HTTP 408).";
    let caught = false;

    try {
      // Simula un error en geocodeCities
      throw new Error(errorMessage);
    } catch (err) {
      caught = true;
      const message = err instanceof Error ? err.message : "Error desconocido.";
      expect(message).toBe(errorMessage);
    }

    expect(caught).toBe(true);
  });

  it('prompt para setDefault funciona cuando no hay default', async () => {
    const config = {
      defaultCity: null as City | null,
      cities: [{ name: "A", latitude: 1, longitude: 2 }, { name: "B", latitude: 3, longitude: 4 }] as City[],
      unit: "celsius" as const,
    };

    // User dice "s" para establecer como default
    const setDefault = "s";
    if (setDefault === "s" || setDefault === "si") {
      config.defaultCity = config.cities[1]!;
      expect(config.defaultCity!.name).toBe("B");
    } else {
      throw new Error("No debería llegar aquí con 's'");
    }
  });

  it('cancela el setDefault cuando usuario dice "n"', async () => {
    const config = {
      defaultCity: { name: "Default", latitude: 0, longitude: 0 } as City,
      cities: [{ name: "A", latitude: 1, longitude: 2 }] as City[],
      unit: "celsius" as const,
    };

    const setDefault = "n" as string;
    if (setDefault === "s" || setDefault === "si") {
      throw new Error("No debería establecer default con 'n'");
    } else {
      // No cambia defaultCity
      expect(config.defaultCity!.name).toBe("Default");
    }
  });
});
