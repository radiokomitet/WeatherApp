"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
var weatherDisplay = document.getElementById('weather-display');
var cities = [{
  name: 'New York',
  lat: 40.7128,
  lon: -74.0060
}, {
  name: 'London',
  lat: 51.5074,
  lon: -0.1278
}, {
  name: 'Tokyo',
  lat: 35.6762,
  lon: 139.6503
}, {
  name: 'Sydney',
  lat: -33.8688,
  lon: 151.2093
}, {
  name: 'Cape Town',
  lat: -33.9249,
  lon: 18.4241
}];
window.addEventListener('DOMContentLoaded', loadGlobalWeather);
var backgroundSet = false;
function loadGlobalWeather() {
  return _loadGlobalWeather.apply(this, arguments);
}
function _loadGlobalWeather() {
  _loadGlobalWeather = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var weatherPromises, results, successCount;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          weatherDisplay.innerHTML = '<p class="message">Loading global weather...</p>';
          weatherPromises = cities.map(function (city) {
            return fetchWeatherData(city);
          });
          _context.n = 1;
          return Promise.all(weatherPromises);
        case 1:
          results = _context.v;
          weatherDisplay.innerHTML = '';
          successCount = 0;
          results.forEach(function (data) {
            if (data) {
              appendWeatherCard(data);
              successCount += 1;
            }
          });
          if (successCount === 0) {
            showMessage('Unable to load global weather. Please check your network connection.');
          }
        case 2:
          return _context.a(2);
      }
    }, _callee);
  }));
  return _loadGlobalWeather.apply(this, arguments);
}
function fetchWeatherData(_x) {
  return _fetchWeatherData.apply(this, arguments);
}
function _fetchWeatherData() {
  _fetchWeatherData = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(city) {
    var url, response, data, _t;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          _context2.p = 0;
          url = "https://api.open-meteo.com/v1/forecast?latitude=".concat(city.lat, "&longitude=").concat(city.lon, "&current=temperature_2m,relative_humidity_2m,weather_code,is_day");
          _context2.n = 1;
          return fetch(url);
        case 1:
          response = _context2.v;
          _context2.n = 2;
          return response.json();
        case 2:
          data = _context2.v;
          if (response.ok) {
            _context2.n = 3;
            break;
          }
          console.error("Weather fetch failed for ".concat(city.name, ":"), data);
          return _context2.a(2, null);
        case 3:
          return _context2.a(2, _objectSpread({
            name: city.name
          }, data.current));
        case 4:
          _context2.p = 4;
          _t = _context2.v;
          console.error("Error fetching weather for ".concat(city.name, ":"), _t);
          return _context2.a(2, null);
      }
    }, _callee2, null, [[0, 4]]);
  }));
  return _fetchWeatherData.apply(this, arguments);
}
function getWeatherDescription(weatherCode, isDay) {
  var weatherCodes = {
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
  var temperature = data.temperature_2m;
  var humidity = data.relative_humidity_2m;
  var weatherCode = data.weather_code;
  var isDay = data.is_day;
  var description = getWeatherDescription(weatherCode, isDay);
  var icon = getWeatherIcon(weatherCode, isDay);
  weatherDisplay.innerHTML += "\n    <div class=\"weather-card\">\n      <h2>".concat(data.name, "</h2>\n      <div class=\"weather-icon\">").concat(icon, "</div>\n      <p><strong>Temperature:</strong> ").concat(temperature, "\xB0C</p>\n      <p><strong>Humidity:</strong> ").concat(humidity, "%</p>\n      <p>").concat(description, "</p>\n    </div>\n  ");
  if (!backgroundSet) {
    changeBackground(description, weatherCode);
    backgroundSet = true;
  }
}
function changeBackground(description, weatherCode) {
  var body = document.body;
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
  weatherDisplay.innerHTML = "<div class=\"message\">".concat(message, "</div>");
}