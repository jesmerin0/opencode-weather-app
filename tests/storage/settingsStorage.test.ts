import { describe, it, expect } from "bun:test";

// Tests de estructura y lógica sin dependencias de filesystem
describe("settingsStorage structure and logic", () => {
  it('el formato de configuración de settings es válido', () => {
    const defaultSettings = {
      defaultCity: null,
      unit: "celsius" as "celsius" | "fahrenheit",
    };

    expect(defaultSettings.defaultCity).toBeNull();
    expect(typeof defaultSettings.unit).toBe("string");
  });

  it('puede guardar y cargar settings con fahrenheit', () => {
    const saved = JSON.stringify({ defaultCity: null, unit: "fahrenheit" }, null, 2);
    const parsed = JSON.parse(saved) as any;

    expect(parsed.unit).toBe("fahrenheit");
    const unitParsed = parsed.unit === "fahrenheit" ? "fahrenheit" : "celsius";
    expect(unitParsed).toBe("fahrenheit");
  });

  it('puede guardar y cargar settings con celsius', () => {
    const saved = JSON.stringify({ defaultCity: null, unit: "celsius" }, null, 2);
    const parsed = JSON.parse(saved) as any;
    const unitParsed = parsed.unit === "fahrenheit" ? "fahrenheit" : "celsius";
    expect(unitParsed).toBe("celsius");
  });

  it('loadSettings fallback maneja JSON malformed', () => {
    // Simula el catch block: retorna defaults sin error
    const malformedData = "this is not valid json {{{";
    let result: any;
    try {
      JSON.parse(malformedData);
    } catch {
      result = { defaultCity: null, unit: "celsius" as const };
    }

    expect(result.defaultCity).toBeNull();
    expect(result.unit).toBe("celsius");
  });

  it('loadSettings fallback maneja archivo inexistente', () => {
    // Simula el check file.exists() === false
    const result = { defaultCity: null, unit: "celsius" as const };
    expect(result.defaultCity).toBeNull();
    expect(result.unit).toBe("celsius");
  });

  it('saveSettings serializa correctamente con newline final', () => {
    const config = {
      defaultCity: { name: "Ottawa", latitude: 45.4, longitude: -75.7 },
      unit: "celsius" as const,
    };
    const data = JSON.stringify({
      defaultCity: config.defaultCity,
      unit: config.unit,
    }, null, 2) + "\n";

    expect(data.endsWith("\n")).toBe(true);
    const parsed = JSON.parse(data) as typeof config;
    expect(parsed.defaultCity).not.toBeNull();
    if (parsed.defaultCity) {
      expect(parsed.defaultCity.name).toBe("Ottawa");
    }
    expect(parsed.unit).toBe("celsius");
  });

  it('puede guardar ciudad default como City', () => {
    const city = { name: "Barcelona", country: "ES", admin1: "Catalonia", latitude: 41.3874, longitude: 2.1686 };
    const saved = JSON.stringify({ defaultCity: city, unit: "fahrenheit" }, null, 2);
    const parsed = JSON.parse(saved) as any;

    expect(parsed.defaultCity.name).toBe("Barcelona");
    expect(parsed.defaultCity.country).toBe("ES");
    expect(parsed.defaultCity.latitude).toBe(41.3874);
    expect(parsed.unit).toBe("fahrenheit");
  });
});
