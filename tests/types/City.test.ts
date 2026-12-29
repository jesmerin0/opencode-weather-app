import { describe, it, expect } from "bun:test";
import type { City } from "../../src/types/City.ts";

describe("City", () => {
  it('requiere name, latitude y longitude', () => {
    const city: City = { name: "Ottawa", latitude: 45.4112, longitude: -75.6982 };
    expect(city.name).toBe("Ottawa");
    expect(city.latitude).toBe(45.4112);
    expect(city.longitude).toBe(-75.6982);
  });

  it('country es opcional', () => {
    const city: City = { name: "Test", latitude: 0, longitude: 0 };
    expect(city.country).toBeUndefined();
  });

  it('admin1 es opcional', () => {
    const city: City = { name: "Test", latitude: 0, longitude: 0 };
    expect(city.admin1).toBeUndefined();
  });

  it('soporta todas las propiedades', () => {
    const city: City = { name: "Barcelona", country: "ES", admin1: "Catalonia", latitude: 41.3874, longitude: 2.1686 };
    expect(city.name).toBe("Barcelona");
    expect(city.country).toBe("ES");
    expect(city.admin1).toBe("Catalonia");
    expect(city.latitude).toBe(41.3874);
    expect(city.longitude).toBe(2.1686);
  });

  it('coordenadas pueden ser valores decimales negativos', () => {
    const city: City = { name: "Buenos Aires", country: "AR", latitude: -34.6037, longitude: -58.3816 };
    expect(city.latitude).toBe(-34.6037);
    expect(city.longitude).toBe(-58.3816);
  });
});
