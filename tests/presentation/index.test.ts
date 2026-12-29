import { describe, it, expect } from "bun:test";

describe("presentation barrel exports", () => {
  it('exporta printMenu como función', async () => {
    const mod = await import("../../src/presentation/index.ts");
    expect(typeof mod.printMenu).toBe("function");
  });

  it('exporta selectFromList como función', async () => {
    const mod = await import("../../src/presentation/index.ts");
    expect(typeof mod.selectFromList).toBe("function");
  });

  it('exporta printDivider como función', async () => {
    const mod = await import("../../src/presentation/index.ts");
    expect(typeof mod.printDivider).toBe("function");
  });

  it('exporta printForecastTable como función', async () => {
    const mod = await import("../../src/presentation/index.ts");
    expect(typeof mod.printForecastTable).toBe("function");
  });

  it('exporta printSuccess como función', async () => {
    const mod = await import("../../src/presentation/index.ts");
    expect(typeof mod.printSuccess).toBe("function");
  });

  it('exporta printError como función', async () => {
    const mod = await import("../../src/presentation/index.ts");
    expect(typeof mod.printError).toBe("function");
  });

  it('exporta prompt como función', async () => {
    const mod = await import("../../src/presentation/index.ts");
    expect(typeof mod.prompt).toBe("function");
  });

  it('exporta pause como función', async () => {
    const mod = await import("../../src/presentation/index.ts");
    expect(typeof mod.pause).toBe("function");
  });
});
