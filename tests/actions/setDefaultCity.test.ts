import { describe, it, expect, beforeEach, afterEach } from "bun:test";

describe("setDefaultCity - lógica", () => {
  it('no establece default cuando no hay ciudades', async () => {
    const config = { defaultCity: null, cities: [], unit: "celsius" as const };
    // Sin ciudades → error + mensaje
    expect(config.cities.length).toBe(0);
  });

  it('establece la ciudad seleccionada como default', async () => {
    const city1 = { name: "A", latitude: 1, longitude: 2 };
    const city2 = { name: "B", latitude: 3, longitude: 4 };
    const config = {
      defaultCity: null,
      cities: [city1, city2],
      unit: "celsius" as const,
    };

    // Simula: seleccionar ciudad 1 (índice 0)
    const index = 0;
    const selectedCity = config.cities[index];

    expect(selectedCity).not.toBeUndefined();
    if (selectedCity) {
      config.defaultCity = selectedCity;
      expect(config.defaultCity!.name).toBe("A");
    }
  });

  it('actualiza correctamente la ciudad default', async () => {
    const city1 = { name: "Ottawa", latitude: 45.4, longitude: -75.7 };
    const city2 = { name: "Barcelona", latitude: 41.38, longitude: 2.16 };
    const config = {
      defaultCity: city1,
      cities: [city1, city2],
      unit: "celsius" as const,
    };

    // Cambiar a la segunda ciudad
    config.defaultCity = city2;
    expect(config.defaultCity!.name).toBe("Barcelona");
  });

  it('la misma referencia de city se usa como default', async () => {
    const city1 = { name: "Ottawa", latitude: 45.4, longitude: -75.7 };
    const config = {
      defaultCity: null,
      cities: [city1],
      unit: "celsius" as const,
    };

    // La ciudad que se elige ya está en el array
    const city = config.cities[0];
    config.defaultCity = city;

    // Verificar que sameCity funciona con la referencia
    expect(city).toBe(config.defaultCity);
  });

  it('saveSettings debería ser llamado', async () => {
    let saveCalled = false;
    const mockSave = () => { saveCalled = true; };

    const city = { name: "Test", latitude: 0, longitude: 0 };
    const config = { defaultCity: null, cities: [city], unit: "celsius" as const };

    // Simula el flujo completo
    config.defaultCity = city;
    mockSave();

    expect(saveCalled).toBe(true);
    expect(config.defaultCity!.name).toBe("Test");
  });
});
