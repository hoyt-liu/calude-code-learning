import { getWeather, resolveCity, UnknownCityError } from "./weather.js";

const city = resolveCityOrExit(process.argv[2] ?? "ottawa");

// Date in the city's own timezone, so it matches the "today" in the weather line.
const today = new Date().toLocaleDateString("en-CA", { timeZone: city.timezone });

let weather: string;
try {
  weather = await getWeather(city);
} catch {
  weather = `(Weather for ${city.name} is unavailable right now.)`;
}

console.log(`Hello, Claude Code course! Today's date is ${today}. ${weather}`);

function resolveCityOrExit(input: string) {
  try {
    return resolveCity(input);
  } catch (err) {
    if (err instanceof UnknownCityError) {
      console.error(err.message);
      process.exit(1);
    }
    throw err;
  }
}
