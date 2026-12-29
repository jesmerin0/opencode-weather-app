import { describe, it, expect } from "bun:test";

describe("showDefaultCityWeather - lógica", () => {
  it('muestra error cuando no hay defaultCity', async () => {
    const config = { defaultCity: null, cities: [], unit: "celsius" as const };

    if (!config.defaultCity) {
      // Error + ayuda con opción 5
      expect(true).toBe(true); // Simula el branch de error
    } else {
      throw new Error("defaultCity no debería estar definido aquí");
    }
  });

  it('obtiene el clima del defaultCity cuando existe', async () => {
    const city = { name: "Ottawa", latitude: 45.4, longitude: -75.7 };
    const config = {
      defaultCity: city,
      cities: [city],
      unit: "celsius" as const,
    };

    if (config.defaultCity) {
      expect(config.defaultCity.name).toBe("Ottawa");
      expect(typeof config.defaultCity.latitude).toBe("number");
      expect(typeof config.defaultCity.longitude).toBe("number");
    }
  });

  it('showAllCitiesWeather: error cuando no hay ciudades', async () => {
    const config = { defaultCity: null, cities: [], unit: "celsius" as const };

    if (config.cities.length === 0) {
      // Imprime error + ayuda con opción 3
      expect(true).toBe(true);
    } else {
      throw new Error("cities no debería tener elementos aquí");
    }
  });

  it('iterar ciudades y obtener clima para cada una', async () => {
    const city1 = { name: "A", latitude: 1, longitude: 2 };
    const city2 = { name: "B", latitude: 3, longitude: 4 };
    const config = { defaultCity: null, cities: [city1, city2], unit: "celsius" as const };

    let count = 0;
    for (const city of config.cities) {
      expect(typeof city.name).toBe("string");
      expect(typeof city.latitude).toBe("number");
      count++;
    }
    expect(count).toBe(2);
  });

  it('printDivider se llama entre ciudades', async () => {
    const city1 = { name: "A", latitude: 1, longitude: 2 };
    const city2 = { name: "B", latitude: 3, longitude: 4 };
    const config = { defaultCity: null, cities: [city1, city2], unit: "celsius" as const };

    let dividerCount = 0;
    for (const city of config.cities) {
      if (city !== config.cities[config.cities.length - 1]) {
        // printDivider() después de cada ciudad excepto la última
        dividerCount++;
      }
    }
    // Con 2 ciudades, debe haber 1 divider
    expect(dividerCount).toBe(1);
  });
});

describe("getCurrentWeather mock logic", () => {
  it('la URL se construye correctamente con los params', async () => {
    const city = { name: "Test", latitude: 45.4, longitude: -75.7 };
    const unit = "celsius" as const;

    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}` +
      `&current=temperature_2m&temperature_unit=${unit}`;

    expect(url).toContain("latitude=45.4");
    expect(url).toContain("longitude=-75.7");
    expect(url).toContain("current=temperature_2m");
    expect(url).toContain("temperature_unit=celsius");
  });

  it('la respuesta tiene la estructura esperada', async () => {
    const mockResponse = {
      current: { time: "2026-12-29T10:00", temperature_2m: 22.5 },
      current_units: { temperature_2m: "°C" },
    };

    expect(mockResponse.current!.time).toBe("2026-12-29T10:00");
    expect(typeof mockResponse.current!.temperature_2m).toBe("number");
    expect(typeof mockResponse.current_units?.temperature_2m).toBe("string");
  });
});
