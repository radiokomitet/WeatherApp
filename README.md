# SkyCast

> SkyCast is a lightweight weather dashboard built with plain JavaScript, HTML5, CSS3, and Babel. It delivers live weather information with a clean glassmorphism interface.


## Link to check out live:
https://radiokomitet.github.io/WeatherApp/

## Features

- Display weather for a curated global city list without manual search
- Display current temperature, humidity, weather icon, and description
- Dynamic background changes based on weather conditions
- Responsive glassmorphism UI with CSS variables
 - Display weather for a curated global city list without manual search
 - Display current temperature, humidity, weather icon, and description
 - Dynamic background changes based on weather conditions
 - Responsive glassmorphism UI with CSS variables

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. No API key needed! The app uses the free Open-Meteo API.
3. Build the project:
   ```bash
   npm run build
   ```
4. Start the development server:
   ```bash
   npm start
   ```
5. Open your browser at `http://localhost:3000`

You can also run both build and server together:

```bash
npm run dev
```

## Project Structure

- `src/`
  - `index.html` — application markup
  - `app.js` — weather logic and UI update code
  - `style.css` — glassmorphism design and responsive styling
- `dist/` — transpiled production files
- `.babelrc` — Babel preset configuration
- `package.json` — npm metadata and scripts

## How It Works

SkyCast uses the free Open-Meteo API to automatically display weather cards for five global cities. The API provides real-time weather data with no authentication required, and data is returned in metric units.

When the page loads, SkyCast fetches weather data for New York, London, Tokyo, Sydney, and Cape Town, then renders weather cards and updates the page background based on the primary weather type.

## Scripts

- `npm run build` — transpile `src/` to `dist/`
- `npm start` — launch `browser-sync` and serve `dist/`
- `npm run dev` — build then start the development server

## Notes

- No API key required—the app uses Open-Meteo, which is free and open.
- The app displays weather for five preset global cities on page load.
- Weather updates automatically when you refresh the page.

