import { describe, it, expect, beforeEach, afterEach } from "bun:test";

describe("printMenu", () => {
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

  it('imprime el título WEATHER CLI', async () => {
    const { printMenu } = await import("../../src/presentation/menu.ts");
    const config = { defaultCity: null, cities: [], unit: "celsius" as const };
    printMenu(config);
    expect(logs.some((l) => l.includes("WEATHER CLI"))).toBe(true);
  });

  it('imprime la opción 1 de clima', async () => {
    const { printMenu } = await import("../../src/presentation/menu.ts");
    const config = { defaultCity: null, cities: [], unit: "celsius" as const };
    printMenu(config);
    expect(logs.some((l) => l.includes("Clima de ciudad default"))).toBe(true);
  });

  it('imprime la opción 2 con conteo de ciudades', async () => {
    const { printMenu } = await import("../../src/presentation/menu.ts");
    const config = {
      defaultCity: null,
      cities: [{ name: "A", latitude: 1, longitude: 2 }, { name: "B", latitude: 3, longitude: 4 }],
      unit: "celsius" as const,
    };
    printMenu(config);
    expect(logs.some((l) => l.includes("Clima de todas las ciudades (2)"))).toBe(true);
  });

  it('imprime la opción con conteo 0 cuando no hay ciudades', async () => {
    const { printMenu } = await import("../../src/presentation/menu.ts");
    const config = { defaultCity: null, cities: [], unit: "celsius" as const };
    printMenu(config);
    expect(logs.some((l) => l.includes("Clima de todas las ciudades (0)"))).toBe(true);
  });

  it('imprime la opción 3 buscar y agregar', async () => {
    const { printMenu } = await import("../../src/presentation/menu.ts");
    const config = { defaultCity: null, cities: [], unit: "celsius" as const };
    printMenu(config);
    expect(logs.some((l) => l.includes("Buscar y agregar ciudad"))).toBe(true);
  });

  it('imprime la opción 8 con unidad actual', async () => {
    const { printMenu } = await import("../../src/presentation/menu.ts");
    const config = { defaultCity: null, cities: [], unit: "celsius" as const };
    printMenu(config);
    expect(logs.some((l) => l.includes("Ajustes (°C)"))).toBe(true);
  });

  it('imprime la opción 8 con °F cuando unit es fahrenheit', async () => {
    const { printMenu } = await import("../../src/presentation/menu.ts");
    const config = { defaultCity: null, cities: [], unit: "fahrenheit" as const };
    printMenu(config);
    expect(logs.some((l) => l.includes("Ajustes (°F)"))).toBe(true);
  });

  it('imprime al menos 8 líneas de menú + bordes', async () => {
    const { printMenu } = await import("../../src/presentation/menu.ts");
    const config = { defaultCity: null, cities: [], unit: "celsius" as const };
    printMenu(config);
    // border top, título, border, 7 opciones, border = al menos 10 líneas
    expect(logs.length).toBeGreaterThanOrEqual(10);
  });
});

describe("selectFromList (menu)", () => {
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

  it('imprime la lista de items', async () => {
    let calledMsg = "";
    const origPrompt = globalThis.prompt;
    globalThis.prompt = ((msg: string) => {
      calledMsg = msg;
      return null; // cancel
    }) as any;

    const { selectFromList } = await import("../../src/presentation/menu.ts");
    const items = ["Opción A", "Opción B", "Opción C"];
    selectFromList(items, "\nSelecciona:");

    expect(logs.some((l) => l.includes("Opción A"))).toBe(true);
    expect(logs.some((l) => l.includes("Opción B"))).toBe(true);
    expect(logs.some((l) => l.includes("Opción C"))).toBe(true);

    globalThis.prompt = origPrompt;
  });

  it('devuelve índice 0 cuando input es "1"', async () => {
    let calledMsg = "";
    const origPrompt = globalThis.prompt;
    globalThis.prompt = ((msg: string) => {
      calledMsg = msg;
      return "1"; // seleccionar primera opción
    }) as any;

    const { selectFromList } = await import("../../src/presentation/menu.ts");
    const items = ["A", "B"];
    const result = selectFromList(items, "Selección:");

    expect(result).toBe(0);

    globalThis.prompt = origPrompt;
  });

  it('devuelve índice 1 cuando input es "2"', async () => {
    let calledMsg = "";
    const origPrompt = globalThis.prompt;
    globalThis.prompt = ((msg: string) => {
      calledMsg = msg;
      return "2"; // seleccionar segunda opción
    }) as any;

    const { selectFromList } = await import("../../src/presentation/menu.ts");
    const items = ["A", "B"];
    const result = selectFromList(items, "Selección:");

    expect(result).toBe(1);

    globalThis.prompt = origPrompt;
  });

  it('devuelve null cuando input está vacío', async () => {
    const origPrompt = globalThis.prompt;
    globalThis.prompt = (() => "") as any;

    const { selectFromList } = await import("../../src/presentation/menu.ts");
    const items = ["A", "B"];
    const result = selectFromList(items, "Selección:");

    expect(result).toBeNull();

    globalThis.prompt = origPrompt;
  });

  it('devuelve null cuando items está vacío', async () => {
    const origPrompt = globalThis.prompt;
    globalThis.prompt = ((msg: string) => "1") as any; // mock pero no se usa por items vacíos

    const { selectFromList } = await import("../../src/presentation/menu.ts");
    const result = selectFromList([], "Selección:");

    expect(result).toBeNull();

    globalThis.prompt = origPrompt;
  });

  it('devuelve null cuando index está fuera de rango', async () => {
    let calledMsg = "";
    const origPrompt = globalThis.prompt;
    globalThis.prompt = ((msg: string) => {
      calledMsg = msg;
      return "5"; // índice inválido
    }) as any;

    const { selectFromList } = await import("../../src/presentation/menu.ts");
    const items = ["A", "B"];
    const result = selectFromList(items, "Selección:");

    expect(result).toBeNull();

    globalThis.prompt = origPrompt;
  });
});
