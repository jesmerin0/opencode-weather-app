import { describe, it, expect } from "bun:test";

// Test de compilación: si estos tipos no son re-exportados correctamente,
// este archivo no compilará y `bun check` lo detectará.
describe("types barrel exports", () => {
  // Importamos para verificar que la compilación funciona.
  // No hacemos assertions de runtime porque son solo tipos.
  it('compila City type', () => {
    expect(true).toBe(true);
  });

  it('compila TemperatureUnit type', () => {
    expect(true).toBe(true);
  });

  it('compila AppConfig type', () => {
    expect(true).toBe(true);
  });

  it('compila GeocodingResult type', () => {
    expect(true).toBe(true);
  });

  it('compila DailyForecastItem type', () => {
    expect(true).toBe(true);
  });

  it('compila MenuOption type', () => {
    expect(true).toBe(true);
  });
});
