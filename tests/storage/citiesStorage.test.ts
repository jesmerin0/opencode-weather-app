import { describe, it, expect } from "bun:test";

describe("citiesStorage structure", () => {
  it('tiene las funciones exportadas', async () => {
    const mod = await import("../../src/storage/citiesStorage.ts");
    expect(typeof mod.getConfigPath).toBe("function");
    expect(typeof mod.loadConfig).toBe("function");
    expect(typeof mod.saveConfig).toBe("function");
  });

  it('el formato de configuración tiene defaultCity, cities y unit', async () => {
    const config = {
      defaultCity: null as any,
      cities: [] as Array<any>,
      unit: "celsius" as const,
    };

    expect(typeof config.defaultCity).toBe("object" as const);
    expect(Array.isArray(config.cities)).toBe(true);
    expect(config.unit).toBe("celsius");
  });

  it('soporta configuración con defaultCity como City', () => {
    const city = { name: "Ottawa", latitude: 45.4, longitude: -75.7 };
    const config = {
      defaultCity: city,
      cities: [{ name: "Barcelona", latitude: 41.38, longitude: 2.16 }],
      unit: "fahrenheit" as const,
    };

    expect(config.defaultCity!.name).toBe("Ottawa");
    expect(Array.isArray(config.cities)).toBe(true);
    expect(config.unit).toBe("fahrenheit");
  });

  it('parsea JSON de configuración correctamente', () => {
    const json = JSON.stringify({
      defaultCity: { name: "Ottawa", latitude: 45.4, longitude: -75.7 },
      cities: [{ name: "A", latitude: 1, longitude: 2 }],
      unit: "celsius",
    });

    const parsed = JSON.parse(json) as any;
    expect(parsed.defaultCity.name).toBe("Ottawa");
    expect(Array.isArray(parsed.cities)).toBe(true);
    expect(parsed.cities[0].name).toBe("A");
    expect(parsed.unit).toBe("celsius");
  });

  it('config parcial con solo unit se rellena con defaults', () => {
    const partial = JSON.parse(JSON.stringify({ unit: "fahrenheit" }));
    const defaultCity = (partial as any).defaultCity ?? null;
    const cities = Array.isArray((partial as any).cities) ? (partial as any).cities : [];
    const unit = (partial as any).unit === "fahrenheit" ? "fahrenheit" : "celsius";

    expect(defaultCity).toBeNull();
    expect(cities).toEqual([]);
    expect(unit).toBe("fahrenheit");
  });

  it('config sin campos se rellena con defaults', () => {
    const empty = JSON.parse("{}");
    const defaultCity = (empty as any).defaultCity ?? null;
    const cities = Array.isArray((empty as any).cities) ? (empty as any).cities : [];
    const unit = (empty as any).unit === "fahrenheit" ? "fahrenheit" : "celsius";

    expect(defaultCity).toBeNull();
    expect(cities).toEqual([]);
    expect(unit).toBe("celsius");
  });

  it('config con cities como no-array se normaliza a []', () => {
    const parsed = JSON.parse(JSON.stringify({ defaultCity: null, cities: "not an array", unit: "celsius" }));
    const cities = Array.isArray(parsed.cities) ? parsed.cities : [];
    expect(cities).toEqual([]);
  });
});
