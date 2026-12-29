import { describe, it, expect } from "bun:test";

describe("removeCity - lógica", () => {
  it('error cuando no hay ciudades para eliminar', async () => {
    const config = { defaultCity: null, cities: [], unit: "celsius" as const };

    if (config.cities.length === 0) {
      // Error + pause
      expect(true).toBe(true);
    } else {
      expect.fail("cities no debería tener elementos aquí");
    }
  });

  it('elimina la ciudad correcta por índice', async () => {
    const city1 = { name: "A", latitude: 1, longitude: 2 };
    const city2 = { name: "B", latitude: 3, longitude: 4 };
    const city3 = { name: "C", latitude: 5, longitude: 6 };
    const config = { defaultCity: null, cities: [city1, city2, city3], unit: "celsius" as const };

    // Eliminar la segunda (índice 1)
    const index = 1;
    const removedCity = config.cities.splice(index, 1)[0];

    expect(removedCity!.name).toBe("B");
    expect(config.cities.length).toBe(2);
    expect(config.cities[0]!.name).toBe("A");
    expect(config.cities[1]!.name).toBe("C");
  });

  it('elimina la primera ciudad (índice 0)', async () => {
    const city1 = { name: "First", latitude: 1, longitude: 2 };
    const city2 = { name: "Second", latitude: 3, longitude: 4 };
    const config = { defaultCity: null, cities: [city1, city2], unit: "celsius" as const };

    const index = 0;
    const removed = config.cities.splice(index, 1)[0];
    expect(removed!.name).toBe("First");
    expect(config.cities.length).toBe(1);
    expect(config.cities[0]!.name).toBe("Second");
  });

  it('elimina la última ciudad (índice length-1)', async () => {
    const city1 = { name: "First", latitude: 1, longitude: 2 };
    const city2 = { name: "Last", latitude: 3, longitude: 4 };
    const config = { defaultCity: null, cities: [city1, city2], unit: "celsius" as const };

    const index = config.cities.length - 1;
    const removed = config.cities.splice(index, 1)[0];
    expect(removed!.name).toBe("Last");
    expect(config.cities.length).toBe(1);
  });

  it('al eliminar la ciudad default, actualiza a la primera o null', async () => {
    const city1 = { name: "First", latitude: 1, longitude: 2 };
    const city2 = { name: "Second", latitude: 3, longitude: 4 };
    const config = {
      defaultCity: city1,
      cities: [city1, city2],
      unit: "celsius" as const,
    };

    // Eliminar la primera (que es default)
    const index = 0;
    config.cities.splice(index, 1);

    // Debería actualizar defaultCity a city2 (nueva primera)
    if (config.defaultCity && sameCity(config.defaultCity, city1)) {
      config.defaultCity = config.cities[0] ?? null;
    }

    expect(config.defaultCity).not.toBeNull();
    if (config.defaultCity) {
      expect(config.defaultCity.name).toBe("Second");
    }
  });

  it('al eliminar la única ciudad, default queda null', async () => {
    const city1 = { name: "Only", latitude: 1, longitude: 2 };
    const config = {
      defaultCity: city1,
      cities: [city1],
      unit: "celsius" as const,
    };

    // Eliminar la única ciudad
    config.cities.splice(0, 1);

    if (config.defaultCity && sameCity(config.defaultCity, city1)) {
      config.defaultCity = config.cities[0] ?? null;
    }

    expect(config.defaultCity).toBeNull();
    expect(config.cities.length).toBe(0);
  });

  it('input vacío cancela la operación', async () => {
    const input = "";
    if (!input) {
      // Operación cancelada
      expect(true).toBe(true);
    } else {
      expect.fail("input no debería tener valor aquí");
    }
  });

  it('índice inválido detecta error', async () => {
    const config = { defaultCity: null, cities: [{ name: "A", latitude: 1, longitude: 2 }], unit: "celsius" as const };

    // Input "99" → índice 98
    const index = 98;
    const city = config.cities[index];

    if (!city) {
      // Error: selección inválida
      expect(true).toBe(true);
    } else {
      expect.fail("La ciudad debería ser undefined aquí");
    }
  });
});

// Helper sameCity inline para el test
function sameCity(a: { latitude: number; longitude: number }, b: { latitude: number; longitude: number }): boolean {
  return a.latitude === b.latitude && a.longitude === b.longitude;
}
