---
name: weather-check
description: Run the greeting app for a given city and confirm the weather line prints correctly. Use after changing src/weather.ts or src/index.ts.
---

1. Run `npm run typecheck` and report any errors.
2. Run `npm start -- <city>` (default `ottawa`; supported: ottawa, toronto, vancouver).
3. Confirm the output has a date and a weather phrase like "It's <condition> today in <city> (<temp>°C)."
4. Also run with an unknown city and confirm a friendly error and a non-zero exit code.
