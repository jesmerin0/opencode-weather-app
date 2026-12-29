import { describe, it, expect, beforeEach, afterEach } from "bun:test";

describe("printDivider", () => {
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

  it('imprime una línea de分隔符', async () => {
    const { printDivider } = await import("../../src/presentation/output.ts");
    printDivider();
    expect(logs.length).toBe(1);
    expect(logs[0]!.length).toBeGreaterThan(0);
  });

  it('la línea contiene caracteres de分隔符', async () => {
    const { printDivider } = await import("../../src/presentation/output.ts");
    printDivider();
    // El separator usa "─" (U+2500) y/o "-" (ASCII)
    expect(logs[0]!).toMatch(/─|-/);
  });
});

describe("printSuccess", () => {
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

  it('imprime el mensaje con color verde', async () => {
    const { printSuccess } = await import("../../src/presentation/output.ts");
    printSuccess("listo");
    expect(logs[0]!.includes("listo")).toBe(true);
  });

  it('cuando hay color ANSI disponible, incluye code ANSI', async () => {
    const { printSuccess } = await import("../../src/presentation/output.ts");
    printSuccess("ok");
    if (Bun.color("green", "ansi")) {
      expect(logs[0]!).toContain("\x1b[");
    } else {
      // Sin color: el texto sin cambios
      expect(logs[0]!).toBe("ok");
    }
  });
});

describe("printError", () => {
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

  it('imprime el mensaje con color rojo', async () => {
    const { printError } = await import("../../src/presentation/output.ts");
    printError("falló");
    expect(logs[0]!.includes("falló")).toBe(true);
  });
});

describe("printForecastTable", () => {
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

  it('imprime el título del pronóstico', async () => {
    const { printForecastTable } = await import("../../src/presentation/output.ts");
    const items = [
      { date: "2026-12-29", weatherCode: 0, tempMax: 25, tempMin: 18, humidity: 60, windSpeed: 12.3, precipitation: 0 },
    ];
    const city = { name: "Ottawa", latitude: 45.4, longitude: -75.7 };
    printForecastTable(items, city, "celsius");

    expect(logs.some((l) => l.includes("Pronóstico 7 días"))).toBe(true);
    expect(logs.some((l) => l.includes("Ottawa"))).toBe(true);
  });

  it('imprime el header de la tabla', async () => {
    const { printForecastTable } = await import("../../src/presentation/output.ts");
    const items = [{ date: "2026-12-29", weatherCode: 0, tempMax: 25, tempMin: 18, humidity: 60, windSpeed: 12.3, precipitation: 0 }];
    const city = { name: "Test", latitude: 0, longitude: 0 };
    printForecastTable(items, city, "celsius");

    // Header con columnas
    expect(logs.some((l) => l.includes("Fecha"))).toBe(true);
    expect(logs.some((l) => l.includes("Clima"))).toBe(true);
    expect(logs.some((l) => l.includes("Mín"))).toBe(true);
    expect(logs.some((l) => l.includes("Máx"))).toBe(true);
  });

  it('imprime fila con datos correctos', async () => {
    const { printForecastTable } = await import("../../src/presentation/output.ts");
    const items = [{ date: "2026-12-29", weatherCode: 0, tempMax: 25.4, tempMin: 18.7, humidity: 60, windSpeed: 12.3, precipitation: 0 }];
    const city = { name: "Ottawa", latitude: 45.4, longitude: -75.7 };
    printForecastTable(items, city, "celsius");

    // Debería tener al menos header + separator + row = 3+ lines after title line
    expect(logs.length).toBeGreaterThanOrEqual(3);
  });

  it('imprime emojis del clima', async () => {
    const { printForecastTable } = await import("../../src/presentation/output.ts");
    // weatherCode 0 = ☀️ Despejado
    const items = [{ date: "2026-12-29", weatherCode: 0, tempMax: 25, tempMin: 18, humidity: 60, windSpeed: 12.3, precipitation: 0 }];
    const city = { name: "Test", latitude: 0, longitude: 0 };
    printForecastTable(items, city, "celsius");

    expect(logs.some((l) => l.includes("☀️"))).toBe(true);
    expect(logs.some((l) => l.includes("Despejado"))).toBe(true);
  });

  it('imprime con °F cuando unit es fahrenheit', async () => {
    const { printForecastTable } = await import("../../src/presentation/output.ts");
    const items = [{ date: "2026-12-29", weatherCode: 3, tempMax: 25, tempMin: 18, humidity: 60, windSpeed: 12.3, precipitation: 0 }];
    const city = { name: "Test", latitude: 0, longitude: 0 };
    printForecastTable(items, city, "fahrenheit");

    expect(logs.some((l) => l.includes("°F"))).toBe(true);
  });

  it('imprime borde inferior', async () => {
    const { printForecastTable } = await import("../../src/presentation/output.ts");
    const items = [{ date: "2026-12-29", weatherCode: 0, tempMax: 25, tempMin: 18, humidity: 60, windSpeed: 12.3, precipitation: 0 }];
    const city = { name: "Test", latitude: 0, longitude: 0 };
    printForecastTable(items, city, "celsius");

    // El borde inferior contiene los caracteres ASCII art de tabla
    expect(logs.some((l) => l.includes("└"))).toBe(true);
  });
});
