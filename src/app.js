const weatherDisplay = document.getElementById('weather-display');

const cities = [
  { name: 'New York', lat: 40.7128, lon: -74.0060 },
  { name: 'London', lat: 51.5074, lon: -0.1278 },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093 },
  { name: 'Cape Town', lat: -33.9249, lon: 18.4241 }
];

window.addEventListener('DOMContentLoaded', loadGlobalWeather);

let backgroundSet = false;

async function loadGlobalWeather() {
  weatherDisplay.innerHTML = '<p class="message">Loading global weather...</p>';
  const weatherPromises = cities.map(city => fetchWeatherData(city));
  const results = await Promise.all(weatherPromises);
  weatherDisplay.innerHTML = '';

  let successCount = 0;
  results.forEach(data => {
    if (data) {
      appendWeatherCard(data);
      successCount += 1;
    }
  });

  if (successCount === 0) {
    showMessage('Unable to load global weather. Please check your network connection.');
  }
}

async function fetchWeatherData(city) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,weather_code,is_day`;
    const response = await fetch(url);
    const data = await response.json();
    if (!response.ok) {
      console.error(`Weather fetch failed for ${city.name}:`, data);
      return null;
    }
    return {
      name: city.name,
      ...data.current
    };
  } catch (error) {
    console.error(`Error fetching weather for ${city.name}:`, error);
    return null;
  }
}

function getWeatherDescription(weatherCode, isDay) {
  const weatherCodes = {
    0: isDay ? 'Clear sky' : 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    71: 'Slight snow',
    73: 'Moderate snow',
    75: 'Heavy snow',
    77: 'Snow grains',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail'
  };
  return weatherCodes[weatherCode] || 'Unknown';
}

function getWeatherIcon(weatherCode, isDay) {
  if (weatherCode === 0 || weatherCode === 1) return isDay ? '☀️' : '🌙';
  if (weatherCode === 2 || weatherCode === 3) return isDay ? '⛅' : '🌤️';
  if (weatherCode >= 45 && weatherCode <= 48) return '🌫️';
  if (weatherCode >= 51 && weatherCode <= 55) return '🌧️';
  if (weatherCode >= 61 && weatherCode <= 65) return '🌧️';
  if (weatherCode >= 71 && weatherCode <= 86) return '❄️';
  if (weatherCode >= 95 && weatherCode <= 99) return '⛈️';
  return '🌡️';
}

function appendWeatherCard(data) {
  const temperature = data.temperature_2m;
  const humidity = data.relative_humidity_2m;
  const weatherCode = data.weather_code;
  const isDay = data.is_day;
  const description = getWeatherDescription(weatherCode, isDay);
  const icon = getWeatherIcon(weatherCode, isDay);

  weatherDisplay.innerHTML += `
    <div class="weather-card">
      <h2>${data.name}</h2>
      <div class="weather-icon">${icon}</div>
      <p><strong>Temperature:</strong> ${temperature}°C</p>
      <p><strong>Humidity:</strong> ${humidity}%</p>
      <p>${description}</p>
    </div>
  `;
  if (!backgroundSet) {
    changeBackground(description, weatherCode);
    backgroundSet = true;
  }
}

function changeBackground(description, weatherCode) {
  const body = document.body;
  body.className = '';
  if (weatherCode === 0 || weatherCode === 1) {
    body.classList.add('sunny');
  } else if (weatherCode >= 61 && weatherCode <= 82) {
    body.classList.add('rainy');
  } else if (weatherCode === 2 || weatherCode === 3 || weatherCode >= 45 && weatherCode <= 48) {
    body.classList.add('cloudy');
  }
}

function showMessage(message) {
  weatherDisplay.innerHTML = `<div class="message">${message}</div>`;
}
