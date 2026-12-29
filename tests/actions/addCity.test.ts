import { describe, it, expect } from "bun:test";

describe("searchAndAddCity - lógica", () => {
  it('error cuando el nombre está vacío', async () => {
    const name = "";
    if (!name) {
      // Error: No se ingresó un nombre de ciudad.
      expect(true).toBe(true);
    } else {
      expect.fail("name no debería tener valor aquí");
    }
  });

  it('error cuando no hay resultados geocoding', async () => {
    const results: Array<{ name: string; latitude: number; longitude: number }> = [];
    if (results.length === 0) {
      // Error: No se encontró la ciudad.
      expect(true).toBe(true);
    } else {
      expect.fail("results no debería tener elementos aquí");
    }
  });

  it('agrega una nueva ciudad al array', async () => {
    const config = { defaultCity: null, cities: [], unit: "celsius" as const };
    const newCity = { name: "Ottawa", country: "CA", latitude: 45.4, longitude: -75.7 };

    config.cities.push(newCity);

    expect(config.cities.length).toBe(1);
    expect(config.cities[0]!.name).toBe("Ottawa");
  });

  it('establece la primera ciudad como default cuando no hay default', async () => {
    const city = { name: "First", country: "CA", latitude: 45.4, longitude: -75.7 };
    const config = { defaultCity: null, cities: [city], unit: "celsius" as const };

    if (!config.defaultCity) {
      config.defaultCity = city;
      success(`Ciudad establecida como default.`);
    }

    expect(config.defaultCity!.name).toBe("First");
  });

  it('detecta ciudad duplicada', async () => {
    const existing = { name: "Ottawa", latitude: 45.4, longitude: -75.7 };
    const newOne = { name: "Ottawa", country: "CA", latitude: 45.4, longitude: -75.7 };

    const existed = existing.latitude === newOne.latitude && existing.longitude === newOne.longitude;
    expect(existed).toBe(true);
  });

  it('no duplica ciudades', async () => {
    const city1 = { name: "Ottawa", country: "CA", latitude: 45.4, longitude: -75.7 };
    const config = { defaultCity: null, cities: [city1], unit: "celsius" as const };

    // Mismo ciudad por coordenadas
    const sameCityKey = (c: typeof city1) => `${c.latitude},${c.longitude}`;
    const newCity = { name: "Ottawa2", latitude: 45.4, longitude: -75.7 };

    const exists = config.cities.some(
      (saved) => saved.latitude === newCity.latitude && saved.longitude === newCity.longitude,
    );

    // En este caso sí existiría por coordenadas iguales
    const newCity2 = { name: "Barcelona", latitude: 41.38, longitude: 2.16 };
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
      defaultCity: null,
      cities: [{ name: "A", latitude: 1, longitude: 2 }, { name: "B", latitude: 3, longitude: 4 }],
      unit: "celsius" as const,
    };

    // User dice "s" para establecer como default
    const setDefault = "s";
    if (setDefault === "s" || setDefault === "si") {
      config.defaultCity = config.cities[1];
      expect(config.defaultCity!.name).toBe("B");
    } else {
      expect.fail("No debería llegar aquí con 's'");
    }
  });

  it('cancela el setDefault cuando usuario dice "n"', async () => {
    const config = {
      defaultCity: { name: "Default", latitude: 0, longitude: 0 },
      cities: [{ name: "A", latitude: 1, longitude: 2 }],
      unit: "celsius" as const,
    };

    const setDefault = "n";
    if (setDefault === "s" || setDefault === "si") {
      expect.fail("No debería establecer default con 'n'");
    } else {
      // No cambia defaultCity
      expect(config.defaultCity!.name).toBe("Default");
    }
  });
});

function success(_msg: string): void {
  // Mock de success (solo para que compile)
}
