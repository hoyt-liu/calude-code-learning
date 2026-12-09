export interface City {
  name: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export const CITIES: Record<string, City> = {
  ottawa: { name: "Ottawa", latitude: 45.4215, longitude: -75.6972, timezone: "America/Toronto" },
  toronto: { name: "Toronto", latitude: 43.6532, longitude: -79.3832, timezone: "America/Toronto" },
  vancouver: {
    name: "Vancouver",
    latitude: 49.2827,
    longitude: -123.1207,
    timezone: "America/Vancouver",
  },
};

export class UnknownCityError extends Error {}

export function resolveCity(input: string): City {
  const key = input.trim().toLowerCase();
  if (!Object.hasOwn(CITIES, key)) {
    throw new UnknownCityError(
      `Unknown city "${input.trim()}". Try: ${Object.keys(CITIES).join(", ")}`,
    );
  }
  return CITIES[key];
}

// WMO weather interpretation codes -> plain-English phrases
function describeWeatherCode(code: number): string {
  if (code === 0) return "sunny";
  if (code === 1) return "mostly sunny";
  if (code === 2) return "partly cloudy";
  if (code === 3) return "overcast";
  if (code === 45 || code === 48) return "foggy";
  if (code >= 51 && code <= 57) return "drizzly";
  if (code >= 61 && code <= 67) return "rainy";
  if (code >= 71 && code <= 77) return "snowy";
  if (code >= 80 && code <= 82) return "showery";
  if (code === 85 || code === 86) return "snowy";
  if (code >= 95) return "stormy";
  return "unsettled";
}

export async function getWeather(city: City): Promise<string> {
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${city.latitude}&longitude=${city.longitude}` +
    `&current=weather_code,temperature_2m&timezone=${encodeURIComponent(city.timezone)}`;

  const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`Weather API returned ${res.status}`);

  const data = (await res.json()) as {
    current: { weather_code: number; temperature_2m: number };
  };
  const { weather_code, temperature_2m } = data.current;
  return `It's ${describeWeatherCode(weather_code)} today in ${city.name} (${Math.round(temperature_2m)}°C).`;
}
