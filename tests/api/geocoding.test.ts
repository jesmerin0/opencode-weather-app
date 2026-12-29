import { describe, it, expect } from "bun:test";

type FetchMock = (url: string | URL, init?: RequestInit) => Promise<Response>;

function setMockFetch(response: { ok: boolean; status?: number; json: () => Promise<unknown> }): void {
  const fn = ((url: string | URL, _init?: RequestInit) =>
    Promise.resolve(response as unknown as Response)) as FetchMock & { preconnect?: () => void };
  (fn as any).preconnect = () => {};
  (globalThis as any).fetch = fn;
}

describe("geocodeCities", () => {
  it('llama a la URL correcta con el nombre codificado', async () => {
    let capturedUrl: string | undefined;
    const fn = ((url: RequestInfo | URL) => {
      capturedUrl = url.toString();
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ results: [] }),
      } as unknown as Response);
    }) as FetchMock & { preconnect?: () => void };
    (fn as any).preconnect = () => {};
    (globalThis as any).fetch = fn;

    const { geocodeCities } = await import("../../src/api/geocoding.ts");
    await geocodeCities("Ottawa", 10);

    expect(capturedUrl).toBeDefined();
    if (capturedUrl) {
      expect(capturedUrl).toContain("name=Ottawa");
      expect(capturedUrl).toContain("count=10");
    }
  });

  it('devuelve array mapeado con las propiedades correctas', async () => {
    const mockResults = [
      { name: "Barcelona", country: "ES", admin1: "Catalonia", latitude: 41.3874, longitude: 2.1686 },
      { name: "Barcelona", country: "VE", admin1: null, latitude: 10.1333, longitude: -67.05 },
    ];
    setMockFetch({
      ok: true,
      json: () => Promise.resolve({ results: mockResults }),
    });

    const { geocodeCities } = await import("../../src/api/geocoding.ts");
    const result = await geocodeCities("Barcelona", 2);

    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBe(2);
    expect(result[0]!.name).toBe("Barcelona");
    expect(result[0]!.country).toBe("ES");
    expect(result[0]!.latitude).toBe(41.3874);
  });

  it('devuelve array vacío cuando no hay resultados', async () => {
    setMockFetch({
      ok: true,
      json: () => Promise.resolve({ results: [] }),
    });

    const { geocodeCities } = await import("../../src/api/geocoding.ts");
    const result = await geocodeCities("NoExiste12345");
    expect(result).toEqual([]);
  });

  it('lanza error cuando la respuesta HTTP no es OK', async () => {
    setMockFetch({
      ok: false,
      status: 404,
      json: () => Promise.resolve({}),
    });

    const { geocodeCities } = await import("../../src/api/geocoding.ts");
    await expect(geocodeCities("NoExiste12345")).rejects.toThrow("Error al buscar la ciudad (HTTP 404)");
  });

  it('maneja results undefined como array vacío', async () => {
    setMockFetch({
      ok: true,
      json: () => Promise.resolve({}),
    });

    const { geocodeCities } = await import("../../src/api/geocoding.ts");
    const result = await geocodeCities("test");
    expect(result).toEqual([]);
  });

  it('pasa count=5 correctamente en la URL', async () => {
    let capturedUrl: string | undefined;
    const fn = ((url: RequestInfo | URL) => {
      capturedUrl = url.toString();
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ results: [] }),
      } as unknown as Response);
    }) as FetchMock & { preconnect?: () => void };
    (fn as any).preconnect = () => {};
    (globalThis as any).fetch = fn;

    const { geocodeCities } = await import("../../src/api/geocoding.ts");
    await geocodeCities("test", 5);
    expect(capturedUrl).toContain("count=5");
  });
});

describe("geocodeCity", () => {
  it('devuelve el primer resultado cuando hay resultados', async () => {
    setMockFetch({
      ok: true,
      json: () => Promise.resolve({
        results: [{ name: "Roma", country: "IT", latitude: 41.9, longitude: 12.5 }],
      }),
    });

    const { geocodeCity } = await import("../../src/api/geocoding.ts");
    const result = await geocodeCity("Roma");

    expect(result).not.toBeNull();
    if (result) {
      expect(result.name).toBe("Roma");
    }
  });

  it('devuelve null cuando no hay resultados', async () => {
    setMockFetch({
      ok: true,
      json: () => Promise.resolve({ results: [] }),
    });

    const { geocodeCity } = await import("../../src/api/geocoding.ts");
    const result = await geocodeCity("NoExiste12345");
    expect(result).toBeNull();
  });

  it('usa count=1 al hacer la llamada', async () => {
    let capturedUrl: string | undefined;
    const fn = ((url: RequestInfo | URL) => {
      capturedUrl = url.toString();
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ results: [] }),
      } as unknown as Response);
    }) as FetchMock & { preconnect?: () => void };
    (fn as any).preconnect = () => {};
    (globalThis as any).fetch = fn;

    const { geocodeCity } = await import("../../src/api/geocoding.ts");
    await geocodeCity("test");
    expect(capturedUrl).toContain("count=1");
  });
});
