// Converts a temperature from Celsius (°C) to Fahrenheit (°F).
function celsiusToFahrenheit(c) {
  return (c * 9) / 5 + 32;
}
// Converts a temperature from Celsius (°C) to Kelvin (K).
function celsiusToKelvin(c) {
  return c + 273.15;
}
// Returns a human-readable weather status string based on the Celsius temperature.
function getTemperatureStatus(c) {
  if (c < 0) return "Freezing";
  if (c >= 0 && c < 10) return "Cold";
  if (c >= 10 && c < 20) return "Mild";
  if (c >= 20 && c < 30) return "Warm";
  return "Hot";
}
// Calculates the wind chill (feels-like temperature) in Celsius using the given air temperature (tempCelsius) and wind speed (windSpeed).
function calculateWindChill(tempCelsius, windSpeed) {
  return (
    13.12 +
    0.6215 * tempCelsius -
    11.37 * Math.pow(windSpeed, 0.16) +
    0.3965 * tempCelsius * Math.pow(windSpeed, 0.16)
  );
}
// Prints a weather report for a single city:
function printWeatherReport(cityName, tempCelsius) {
  const tempF = celsiusToFahrenheit(tempCelsius);
  const tempK = celsiusToKelvin(tempCelsius);

  console.log("Weather Report for " + cityName);
  console.log("Temperature: " + tempCelsius + "°C");
  console.log("Temperature: " + tempF + "°F");
  console.log("Temperature: " + tempK + "K");
  console.log("Status: " + getTemperatureStatus(tempCelsius));
  console.log("---");
}
// Prints the wind chill for a single city.
function printWindChill(cityName, tempCelsius, windSpeed) {
  const windChill = calculateWindChill(tempCelsius, windSpeed);
  console.log(
    "Wind chill in " + cityName + ": " + windChill.toFixed(2) + "°C"
  );
}

const cities = [
  { name: "Amsterdam", tempC: 22, wind: 15 },
  { name: "Berlin", tempC: 15, wind: 20 },
  { name: "Copenhagen", tempC: -5, wind: 25 },
  { name: "Lviv", tempC: 2, wind: 10 },
  { name: "Strasbourg", tempC: 6, wind: 10 },
];

for (const c of cities) {
  printWeatherReport(c.name, c.tempC);
}

for (const c of cities) {
  printWindChill(c.name, c.tempC, c.wind);
}
