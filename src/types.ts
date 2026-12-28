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
