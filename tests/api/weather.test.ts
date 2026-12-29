import { describe, it, expect } from "bun:test";

type FetchMock = (url: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

function setMockFetch(response: { ok: boolean; status?: number; json: () => Promise<unknown> }): void {
  const fn = ((url: RequestInfo | URL, _init?: RequestInit) =>
    Promise.resolve(response as unknown as Response)) as FetchMock & { preconnect?: () => void };
  (fn as any).preconnect = () => {};
  (globalThis as any).fetch = fn;
}

describe("getCurrentWeather", () => {
  it('llama a la URL con latitude y longitude correctas', async () => {
    let capturedUrl: string | undefined;
    const fn = ((url: RequestInfo | URL) => {
      capturedUrl = url.toString();
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({
          current: { time: "2026-12-29T10:00", temperature_2m: 22.5 },
          current_units: { temperature_2m: "°C" },
        }),
      } as unknown as Response);
    }) as FetchMock & { preconnect?: () => void };
    (fn as any).preconnect = () => {};
    (globalThis as any).fetch = fn;

    const { getCurrentWeather } = await import("../../src/api/weather.ts");
    const city = { name: "Test", latitude: 45.4, longitude: -75.7 };
    await getCurrentWeather(city, "celsius");

    expect(capturedUrl).toContain("latitude=45.4");
    expect(capturedUrl).toContain("longitude=-75.7");
    expect(capturedUrl).toContain("current=temperature_2m");
  });

  it('devuelve temperatura con unit y time', async () => {
    setMockFetch({
      ok: true,
      json: () => Promise.resolve({
        current: { time: "2026-12-29T10:00", temperature_2m: 22.5 },
        current_units: { temperature_2m: "°C" },
      }),
    });

    const { getCurrentWeather } = await import("../../src/api/weather.ts");
    const city = { name: "Test", latitude: 45.4, longitude: -75.7 };
    const result = await getCurrentWeather(city, "celsius");

    expect(result.temperature).toBe(22.5);
    expect(result.unit).toBe("°C");
    expect(result.time).toBe("2026-12-29T10:00");
  });

  it('usa temperature_unit=celsius en la URL', async () => {
    let capturedUrl: string | undefined;
    const fn = ((url: RequestInfo | URL) => {
      capturedUrl = url.toString();
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ current: { time: "t", temperature_2m: 0 }, current_units: {} }),
      } as unknown as Response);
    }) as FetchMock & { preconnect?: () => void };
    (fn as any).preconnect = () => {};
    (globalThis as any).fetch = fn;

    const { getCurrentWeather } = await import("../../src/api/weather.ts");
    const city = { name: "Test", latitude: 45.4, longitude: -75.7 };
    await getCurrentWeather(city, "celsius");

    expect(capturedUrl).toContain("temperature_unit=celsius");
  });

  it('usa temperature_unit=fahrenheit en la URL cuando unit es fahrenheit', async () => {
    let capturedUrl: string | undefined;
    const fn = ((url: RequestInfo | URL) => {
      capturedUrl = url.toString();
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ current: { time: "t", temperature_2m: 72.5 }, current_units: {} }),
      } as unknown as Response);
    }) as FetchMock & { preconnect?: () => void };
    (fn as any).preconnect = () => {};
    (globalThis as any).fetch = fn;

    const { getCurrentWeather } = await import("../../src/api/weather.ts");
    const city = { name: "Test", latitude: 45.4, longitude: -75.7 };
    await getCurrentWeather(city, "fahrenheit");

    expect(capturedUrl).toContain("temperature_unit=fahrenheit");
  });

  it('lanza error cuando temperature_2m no es number', async () => {
    setMockFetch({
      ok: true,
      json: () => Promise.resolve({
        current: { time: "2026-12-29T10:00", temperature_2m: null as unknown as number },
      }),
    });

    const { getCurrentWeather } = await import("../../src/api/weather.ts");
    const city = { name: "Test", latitude: 45.4, longitude: -75.7 };
    await expect(getCurrentWeather(city, "celsius")).rejects.toThrow("La respuesta del clima no contiene la temperatura actual.");
  });

  it('lanza error cuando HTTP response no es OK', async () => {
    setMockFetch({
      ok: false,
      status: 500,
      json: () => Promise.resolve({}),
    });

    const { getCurrentWeather } = await import("../../src/api/weather.ts");
    const city = { name: "Test", latitude: 45.4, longitude: -75.7 };
    await expect(getCurrentWeather(city, "celsius")).rejects.toThrow("Error al obtener el clima (HTTP 500)");
  });

  it('usa fallback de unit cuando current_units está ausente', async () => {
    setMockFetch({
      ok: true,
      json: () => Promise.resolve({
        current: { time: "t", temperature_2m: 0 },
      }),
    });

    const { getCurrentWeather } = await import("../../src/api/weather.ts");
    const city = { name: "Test", latitude: 45.4, longitude: -75.7 };
    const result = await getCurrentWeather(city, "celsius");
    expect(result.unit).toBe("°C");

    const result2 = await getCurrentWeather({ ...city }, "fahrenheit");
    expect(result2.unit).toBe("°F");
  });

  it('usa time vacío cuando current.time está ausente', async () => {
    setMockFetch({
      ok: true,
      json: () => Promise.resolve({
        current: { temperature_2m: 10 },
      }),
    });

    const { getCurrentWeather } = await import("../../src/api/weather.ts");
    const city = { name: "Test", latitude: 45.4, longitude: -75.7 };
    const result = await getCurrentWeather(city, "celsius");
    expect(result.time).toBe("");
  });
});

describe("get7DayForecast", () => {
  it('llama a la URL con latitude y longitude correctas', async () => {
    let capturedUrl: string | undefined;
    const fn = ((url: RequestInfo | URL) => {
      capturedUrl = url.toString();
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({
          daily: {
            time: ["2026-12-29"],
            temperature_2m_max: [25],
            temperature_2m_min: [18],
            relative_humidity_2m_mean: [60],
            wind_speed_10m_mean: [12.3],
            precipitation_sum: [0],
            weathercode: [0],
          },
        }),
      } as unknown as Response);
    }) as FetchMock & { preconnect?: () => void };
    (fn as any).preconnect = () => {};
    (globalThis as any).fetch = fn;

    const { get7DayForecast } = await import("../../src/api/weather.ts");
    const city = { name: "Test", latitude: 45.4, longitude: -75.7 };
    await get7DayForecast(city);

    expect(capturedUrl).toContain("latitude=45.4");
    expect(capturedUrl).toContain("longitude=-75.7");
    expect(capturedUrl).toContain("daily=");
  });

  it('devuelve array mapeado con los campos correctos', async () => {
    const mockDaily = {
      time: ["2026-12-29", "2026-12-30"],
      temperature_2m_max: [25, 24],
      temperature_2m_min: [18, 17],
      relative_humidity_2m_mean: [60, 65],
      wind_speed_10m_mean: [12.3, 10.1],
      precipitation_sum: [0, 5.2],
      weathercode: [0, 3],
    };
    setMockFetch({
      ok: true,
      json: () => Promise.resolve({ daily: mockDaily }),
    });

    const { get7DayForecast } = await import("../../src/api/weather.ts");
    const city = { name: "Test", latitude: 45.4, longitude: -75.7 };
    const result = await get7DayForecast(city);

    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBe(2);
    expect(result[0]!.date).toBe("2026-12-29");
    expect(result[0]!.weatherCode).toBe(0);
    expect(result[0]!.tempMax).toBe(25);
    expect(result[0]!.tempMin).toBe(18);
    expect(result[0]!.humidity).toBe(60);
    expect(result[0]!.windSpeed).toBe(12.3);
    expect(result[0]!.precipitation).toBe(0);
  });

  it('lanza error cuando daily.time está vacío', async () => {
    setMockFetch({
      ok: true,
      json: () => Promise.resolve({
        daily: {
          time: [],
          temperature_2m_max: [],
          temperature_2m_min: [],
          relative_humidity_2m_mean: [],
          wind_speed_10m_mean: [],
          precipitation_sum: [],
          weathercode: [],
        },
      }),
    });

    const { get7DayForecast } = await import("../../src/api/weather.ts");
    const city = { name: "Test", latitude: 45.4, longitude: -75.7 };
    await expect(get7DayForecast(city)).rejects.toThrow("La respuesta del pronóstico no contiene datos diarios.");
  });

  it('lanza error cuando HTTP response no es OK', async () => {
    setMockFetch({
      ok: false,
      status: 429,
      json: () => Promise.resolve({}),
    });

    const { get7DayForecast } = await import("../../src/api/weather.ts");
    const city = { name: "Test", latitude: 45.4, longitude: -75.7 };
    await expect(get7DayForecast(city)).rejects.toThrow("Error al obtener el pronóstico (HTTP 429)");
  });

  it('lanza error cuando daily está ausente', async () => {
    setMockFetch({
      ok: true,
      json: () => Promise.resolve({}),
    });

    const { get7DayForecast } = await import("../../src/api/weather.ts");
    const city = { name: "Test", latitude: 45.4, longitude: -75.7 };
    await expect(get7DayForecast(city)).rejects.toThrow("La respuesta del pronóstico no contiene datos diarios.");
  });

  it('maneja valores undefined en el daily con fallback a 0', async () => {
    setMockFetch({
      ok: true,
      json: () => Promise.resolve({
        daily: {
          time: ["2026-12-29"],
          temperature_2m_max: [null] as unknown as number[],
          temperature_2m_min: [null] as unknown as number[],
          relative_humidity_2m_mean: [null] as unknown as number[],
          wind_speed_10m_mean: [null] as unknown as number[],
          precipitation_sum: [null] as unknown as number[],
          weathercode: [null] as unknown as number[],
        },
      }),
    });

    const { get7DayForecast } = await import("../../src/api/weather.ts");
    const city = { name: "Test", latitude: 45.4, longitude: -75.7 };
    const result = await get7DayForecast(city);

    // El código usa ?? 0 para cada valor
    expect(result[0]!.tempMax).toBe(0);
    expect(result[0]!.humidity).toBe(0);
  });
});
