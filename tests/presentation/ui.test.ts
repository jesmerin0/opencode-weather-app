import { describe, it, expect } from "bun:test";

describe("clearScreen", () => {
  it('debe ser una función que llama a console.clear', async () => {
    const { clearScreen } = await import("../../src/presentation/ui.ts");
    expect(typeof clearScreen).toBe("function");

    // spy on console.clear
    const origClear = console.clear;
    let called = false;
    console.clear = () => { called = true; };
    clearScreen();
    expect(called).toBe(true);
    console.clear = origClear;
  });
});
