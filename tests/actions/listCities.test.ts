import { describe, it, expect, beforeEach, afterEach } from "bun:test";

describe("listCities", () => {
  let logs: string[];
  const origLog = console.log;

  beforeEach(() => {
    logs = [];
    console.log = (...args: any[]) => {
      logs.push(args.map(String).join(" "));
    };
  });

  afterEach(() => {
    console.log = origLog;
  });

  it('imprime mensaje cuando no hay ciudades', async () => {
    const { listCities } = await import("../../src/actions/listCities.ts");
    const config = { defaultCity: null, cities: [], unit: "celsius" as const };
    listCities(config);
    expect(logs.some((l) => l.includes("No hay ciudades guardadas"))).toBe(true);
  });

  it('imprime título de ciudades guardadas', async () => {
    const { listCities } = await import("../../src/actions/listCities.ts");
    const config = {
      defaultCity: null,
      cities: [{ name: "Ottawa", latitude: 45.4, longitude: -75.7 }],
      unit: "celsius" as const,
    };
    listCities(config);
    expect(logs.some((l) => l.includes("Ciudades guardadas"))).toBe(true);
  });

  it('imprime las ciudades con numeración', async () => {
    const { listCities } = await import("../../src/actions/listCities.ts");
    const config = {
      defaultCity: null,
      cities: [
        { name: "Ottawa", admin1: "Ontario", country: "CA", latitude: 45.4, longitude: -75.7 },
        { name: "Barcelona", admin1: "Catalonia", country: "ES", latitude: 41.38, longitude: 2.16 },
      ],
      unit: "celsius" as const,
    };
    listCities(config);

    expect(logs.some((l) => l.includes("1."))).toBe(true);
    expect(logs.some((l) => l.includes("Ottawa"))).toBe(true);
    expect(logs.some((l) => l.includes("2."))).toBe(true);
    expect(logs.some((l) => l.includes("Barcelona"))).toBe(true);
  });

  it('marca la ciudad default con (default)', async () => {
    const { listCities } = await import("../../src/actions/listCities.ts");
    const defaultCity = { name: "Ottawa", latitude: 45.4, longitude: -75.7 };
    const config = {
      defaultCity,
      cities: [defaultCity],
      unit: "celsius" as const,
    };
    listCities(config);

    expect(logs.some((l) => l.includes("Ottawa") && l.includes("(default)"))).toBe(true);
  });

  it('marca la segunda ciudad como default', async () => {
    const { listCities } = await import("../../src/actions/listCities.ts");
    const city1 = { name: "A", latitude: 1, longitude: 2 };
    const city2 = { name: "B", latitude: 3, longitude: 4 };
    const config = {
      defaultCity: city2,
      cities: [city1, city2],
      unit: "celsius" as const,
    };
    listCities(config);

    expect(logs.some((l) => l.includes("B") && l.includes("(default)"))).toBe(true);
  });

  it('imprime las ciudades en orden numérico', async () => {
    const { listCities } = await import("../../src/actions/listCities.ts");
    const config = {
      defaultCity: null,
      cities: [
        { name: "A", latitude: 1, longitude: 2 },
        { name: "B", latitude: 3, longitude: 4 },
        { name: "C", latitude: 5, longitude: 6 },
      ],
      unit: "celsius" as const,
    };
    listCities(config);

    // Verificar que la primera línea contiene "1. A" y segunda "2. B"
    const lines = logs.filter((l) => l.includes(".") && !l.includes("guardadas"));
    expect(lines.some((l) => l.match(/1\..*A/))).toBe(true);
    expect(lines.some((l) => l.match(/2\..*B/))).toBe(true);
    expect(lines.some((l) => l.match(/3\..*C/))).toBe(true);
  });

  it('incluye admin1 y country en el nombre de la ciudad', async () => {
    const { listCities } = await import("../../src/actions/listCities.ts");
    const config = {
      defaultCity: null,
      cities: [{ name: "Ottawa", admin1: "Ontario", country: "CA", latitude: 45.4, longitude: -75.7 }],
      unit: "celsius" as const,
    };
    listCities(config);
    expect(logs.some((l) => l.includes("Ottawa"))).toBe(true);
    expect(logs.some((l) => l.includes("Ontario"))).toBe(true);
  });
});
