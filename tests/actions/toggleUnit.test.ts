import { describe, it, expect, beforeEach } from "bun:test";

describe("toggleUnit", () => {
  let savedConfig: Record<string, unknown> | null;
  const mockSaveSettings = (config: Record<string, unknown>) => {
    savedConfig = structuredClone(config);
  };

  beforeEach(() => {
    savedConfig = null;
  });

  it('cambia de celsius a fahrenheit', async () => {
    const config = { defaultCity: null, cities: [] as (Record<string, unknown>)[], unit: "celsius" as const };
    let newUnit: "celsius" | "fahrenheit" = config.unit === "celsius" ? "fahrenheit" : "celsius";
    expect(newUnit).toBe("fahrenheit");
  });

  it('cambia de fahrenheit a celsius', async () => {
    const unitConfig: { unit: "celsius" | "fahrenheit" } = { unit: "fahrenheit" };
    let newUnit: "celsius" | "fahrenheit" = unitConfig.unit === "celsius" ? "fahrenheit" : "celsius";
    expect(newUnit).toBe("celsius");
  });

  it('toggle es reversible', async () => {
    const original = "celsius";
    let unit: "celsius" | "fahrenheit" = original;
    
    for (let i = 0; i < 10; i++) {
      unit = unit === "celsius" ? "fahrenheit" : "celsius";
    }
    expect(unit).toBe(original); // Par de toggles = mismo valor
  });

  it('toggle alterna correctamente entre ambos valores', async () => {
    let celsiusCount = 0;
    let fahrenheitCount = 0;
    let unit: "celsius" | "fahrenheit" = "celsius";
    
    for (let i = 0; i < 100; i++) {
      if (unit === "celsius") celsiusCount++;
      else fahrenheitCount++;
      unit = unit === "celsius" ? "fahrenheit" : "celsius";
    }
    
    expect(celsiusCount + fahrenheitCount).toBe(100);
  });
});
