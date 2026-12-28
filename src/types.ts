export type TemperatureUnit = "celsius" | "fahrenheit";

export interface City {
  name: string;
  country?: string;
  admin1?: string;
  latitude: number;
  longitude: number;
}

export interface AppConfig {
  defaultCity: City | null;
  cities: City[];
  unit: TemperatureUnit;
}

export interface GeocodingResult {
  name: string;
  country?: string;
  admin1?: string;
  latitude: number;
  longitude: number;
}

export interface GeocodingResponse {
  results?: GeocodingResult[];
}

export interface CurrentWeatherResponse {
  current?: {
    time: string;
    temperature_2m: number;
  };
  current_units?: {
    temperature_2m?: string;
  };
}

export interface DailyForecastItem {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
}

export interface DailyForecastResponse {
  daily?: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    relative_humidity_2m_mean: number[];
    wind_speed_10m_mean: number[];
    precipitation_sum: number[];
    weathercode: number[];
  };
  daily_units?: {
    time?: string;
    temperature_2m_max?: string;
    temperature_2m_min?: string;
    relative_humidity_2m_mean?: string;
    wind_speed_10m_mean?: string;
    precipitation_sum?: string;
    weathercode?: string;
  };
}
