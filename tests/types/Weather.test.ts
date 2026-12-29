import { describe, it, expect } from "bun:test";
import type {
  TemperatureUnit,
  AppConfig,
  GeocodingResult,
  GeocodingResponse,
  CurrentWeatherResponse,
  DailyForecastItem,
  DailyForecastResponse,
} from "../../src/types/Weather.ts";

describe("TemperatureUnit", () => {
  it('solo permite "celsius" o "fahrenheit"', () => {
    const unit1: TemperatureUnit = "celsius";
    const unit2: TemperatureUnit = "fahrenheit";
    expect(unit1).toBe("celsius");
    expect(unit2).toBe("fahrenheit");
  });
});

describe("AppConfig", () => {
  it('tiene las propiedades correctas', () => {
    const config: AppConfig = { defaultCity: null, cities: [], unit: "celsius" };
    expect(config.defaultCity).toBeNull();
    expect(Array.isArray(config.cities)).toBe(true);
    expect(config.unit).toBe("celsius");
  });

  it('soporta defaultCity como City', () => {
    const city = { name: "Ottawa", latitude: 45.4, longitude: -75.7 };
    const config: AppConfig = { defaultCity: city as never as AppConfig["defaultCity"], cities: [], unit: "fahrenheit" };
    expect(config.defaultCity).not.toBeNull();
    if (config.defaultCity) {
      expect(config.defaultCity.name).toBe("Ottawa");
    }
  });
});

describe("GeocodingResult", () => {
  it('requiere name, latitude y longitude', () => {
    const result: GeocodingResult = { name: "Barcelona", latitude: 41.3874, longitude: 2.1686 };
    expect(result.name).toBe("Barcelona");
    expect(result.latitude).toBe(41.3874);
    expect(result.longitude).toBe(2.1686);
  });

  it('country y admin1 son opcionales', () => {
    const result: GeocodingResult = { name: "Test", latitude: 0, longitude: 0 };
    expect(result.country).toBeUndefined();
    expect(result.admin1).toBeUndefined();
  });

  it('soporta country y admin1 opcionales', () => {
    const result: GeocodingResult = { name: "Barcelona", country: "ES", admin1: "Catalonia", latitude: 41.3874, longitude: 2.1686 };
    expect(result.name).toBe("Barcelona");
    expect(result.country).toBe("ES");
    expect(result.admin1).toBe("Catalonia");
  });
});

describe("GeocodingResponse", () => {
  it('results es opcional', () => {
    const response: GeocodingResponse = {};
    expect(response.results).toBeUndefined();
  });

  it('puede tener results vacío', () => {
    const response: GeocodingResponse = { results: [] };
    expect(Array.isArray(response.results)).toBe(true);
    expect(response.results!.length).toBe(0);
  });

  it('pode tener un array de resultados', () => {
    const response: GeocodingResponse = {
      results: [{ name: "Test", latitude: 1, longitude: 2 }],
    };
    expect(response.results!.length).toBe(1);
  });
});

describe("CurrentWeatherResponse", () => {
  it('current es opcional', () => {
    const response: CurrentWeatherResponse = {};
    expect(response.current).toBeUndefined();
  });

  it('current puede tener time y temperature_2m', () => {
    const response: CurrentWeatherResponse = {
      current: { time: "2026-12-29T10:00", temperature_2m: 22.5 },
    };
    expect(response.current!.time).toBe("2026-12-29T10:00");
    expect(response.current!.temperature_2m).toBe(22.5);
  });

  it('current_units es opcional', () => {
    const response: CurrentWeatherResponse = { current: { time: "t", temperature_2m: 0 } };
    expect(response.current_units).toBeUndefined();
  });
});

describe("DailyForecastItem", () => {
  it('tiene todas las propiedades esperadas', () => {
    const item: DailyForecastItem = {
      date: "2026-12-29",
      weatherCode: 0,
      tempMax: 25,
      tempMin: 18,
      humidity: 60,
      windSpeed: 12.3,
      precipitation: 0,
    };
    expect(item.date).toBe("2026-12-29");
    expect(item.weatherCode).toBe(0);
    expect(item.tempMax).toBe(25);
    expect(item.tempMin).toBe(18);
    expect(item.humidity).toBe(60);
    expect(item.windSpeed).toBe(12.3);
    expect(item.precipitation).toBe(0);
  });

  it('puede tener valores cero', () => {
    const item: DailyForecastItem = {
      date: "2026-12-29", weatherCode: 0, tempMax: 0, tempMin: 0,
      humidity: 0, windSpeed: 0, precipitation: 0,
    };
    expect(item.tempMax).toBe(0);
    expect(item.tempMin).toBe(0);
  });
});

describe("DailyForecastResponse", () => {
  it('daily es opcional', () => {
    const response: DailyForecastResponse = {};
    expect(response.daily).toBeUndefined();
  });

  it('pode tener daily con arrays de datos', () => {
    const response: DailyForecastResponse = {
      daily: {
        time: ["2026-12-29"],
        temperature_2m_max: [25],
        temperature_2m_min: [18],
        relative_humidity_2m_mean: [60],
        wind_speed_10m_mean: [12.3],
        precipitation_sum: [0],
        weathercode: [0],
      },
    };
    expect(response.daily!.time!.length).toBe(1);
    expect(response.daily!.temperature_2m_max!.length).toBe(1);
  });

  it('daily_units es opcional', () => {
    const response: DailyForecastResponse = {
      daily: {
        time: [], temperature_2m_max: [], temperature_2m_min: [],
        relative_humidity_2m_mean: [], wind_speed_10m_mean: [],
        precipitation_sum: [], weathercode: [],
      },
    };
    expect(response.daily_units).toBeUndefined();
  });
});
