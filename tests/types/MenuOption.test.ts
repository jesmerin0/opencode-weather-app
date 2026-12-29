import { describe, it, expect } from "bun:test";
import type { MenuOption } from "../../src/types/MenuOption.ts";

describe("MenuOption", () => {
  it('tiene key y label como string', () => {
    const opt: MenuOption = { key: "1", label: "Clima" };
    expect(opt.key).toBe("1");
    expect(typeof opt.key).toBe("string");
    expect(typeof opt.label).toBe("string");
  });

  it('soporta cualquier valor de key y label', () => {
    const opt: MenuOption = { key: "9", label: "Salir" };
    expect(opt.key).toBe("9");
    expect(opt.label).toBe("Salir");
  });
});
