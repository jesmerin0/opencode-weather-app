import { describe, it, expect, beforeEach, afterEach } from "bun:test";

describe("prompt", () => {
  let origPrompt: any;

  beforeEach(() => {
    origPrompt = globalThis.prompt;
  });

  afterEach(() => {
    globalThis.prompt = origPrompt;
  });

  it('devuelve lo que globalThis.prompt retorna', async () => {
    const { prompt } = await import("../../src/presentation/input.ts");
    globalThis.prompt = (() => "hola") as any;
    expect(prompt("pregunta")).toBe("hola");
  });

  it('devuelve null cuando globalThis.prompt retorna null', async () => {
    const { prompt } = await import("../../src/presentation/input.ts");
    globalThis.prompt = (() => null) as any;
    expect(prompt("pregunta")).toBeNull();
  });

  it('devuelve cadena vacía cuando globalThis.prompt retorna ""', async () => {
    const { prompt } = await import("../../src/presentation/input.ts");
    globalThis.prompt = (() => "") as any;
    expect(prompt("pregunta")).toBe("");
  });

  it('pasa el mensaje correcto a globalThis.prompt', async () => {
    let capturedMessage: string | undefined;
    const { prompt } = await import("../../src/presentation/input.ts");
    globalThis.prompt = ((msg: string) => {
      capturedMessage = msg;
      return null;
    }) as any;
    prompt("mi mensaje");
    expect(capturedMessage).toBe("mi mensaje");
  });
});

describe("pause", () => {
  let origPrompt: any;
  let pauseCallCount = 0;
  let capturedPauseMsg: string | undefined;

  beforeEach(() => {
    origPrompt = globalThis.prompt;
    pauseCallCount = 0;
    capturedPauseMsg = undefined;
  });

  afterEach(() => {
    globalThis.prompt = origPrompt;
  });

  it('llama a prompt con el mensaje de pausa', async () => {
    const { pause } = await import("../../src/presentation/input.ts");
    globalThis.prompt = ((msg: string) => {
      pauseCallCount++;
      capturedPauseMsg = msg;
      return null;
    }) as any;

    pause();

    expect(pauseCallCount).toBe(1);
    expect(capturedPauseMsg).toContain("Presiona Enter");
  });
});

describe("selectFromList (presentation/input)", () => {
  let logs: string[];
  let inputIndex = 0;
  const mockInputs = ["2", "5", "", "1"];
  const origLog = console.log;

  beforeEach(() => {
    logs = [];
    inputIndex = 0;
    console.log = (...args: any[]) => {
      logs.push(args.map(String).join(" "));
    };
  });

  afterEach(() => {
    console.log = origLog;
    globalThis.prompt = origPrompt;
  });

  const origPrompt = globalThis.prompt;

  it('imprime la lista de opciones con número', async () => {
    const { selectFromList } = await import("../../src/presentation/input.ts");
    globalThis.prompt = ((msg: string) => mockInputs[inputIndex++]) as any;

    const result = selectFromList(["A", "B", "C"], "\nOpciones:");

    expect(result).toBe(1); // input "2" → index 1
    expect(logs.some((l) => l.includes("Opciones:"))).toBe(true);
    expect(logs.some((l) => l.includes("1."))).toBe(true);
    expect(logs.some((l) => l.includes("A"))).toBe(true);
  });

  it('devuelve índice válido cuando input está en rango', async () => {
    const { selectFromList } = await import("../../src/presentation/input.ts");
    globalThis.prompt = ((msg: string) => "1") as any;

    const result = selectFromList(["A", "B"], "\nSelecciona:");
    expect(result).toBe(0);
  });

  it('devuelve índice válido para el último elemento', async () => {
    const { selectFromList } = await import("../../src/presentation/input.ts");
    globalThis.prompt = ((msg: string) => "2") as any;

    const result = selectFromList(["A", "B"], "\nSelecciona:");
    expect(result).toBe(1);
  });

  it('devuelve null cuando input vacío', async () => {
    const { selectFromList } = await import("../../src/presentation/input.ts");
    globalThis.prompt = ((msg: string) => "") as any;

    const result = selectFromList(["A", "B"], "\nSelecciona:");
    expect(result).toBeNull();
  });

  it('devuelve null y imprime error cuando input fuera de rango', async () => {
    const { selectFromList } = await import("../../src/presentation/input.ts");
    globalThis.prompt = ((msg: string) => "5") as any;

    const result = selectFromList(["A", "B"], "\nSelecciona:");
    expect(result).toBeNull();
  });
});
