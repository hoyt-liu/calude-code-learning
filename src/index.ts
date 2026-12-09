import { getOttawaWeather } from "./weather.js";

const today: Date = new Date();

let weather: string;
try {
  weather = await getOttawaWeather();
} catch {
  weather = "(Ottawa weather is unavailable right now.)";
}

console.log(
  `Hello, Claude Code course! Today's date is ${today.toISOString().slice(0, 10)}. ${weather}`,
);
