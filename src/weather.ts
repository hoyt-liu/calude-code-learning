// Ottawa, Ontario, Canada
const OTTAWA = { latitude: 45.4215, longitude: -75.6972 };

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

export async function getOttawaWeather(): Promise<string> {
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${OTTAWA.latitude}&longitude=${OTTAWA.longitude}` +
    `&current=weather_code,temperature_2m&timezone=America%2FToronto`;

  const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`Weather API returned ${res.status}`);

  const data = (await res.json()) as {
    current: { weather_code: number; temperature_2m: number };
  };
  const { weather_code, temperature_2m } = data.current;
  return `It's ${describeWeatherCode(weather_code)} today in Ottawa (${Math.round(temperature_2m)}°C).`;
}
