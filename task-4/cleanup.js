function cityWeather(cityName, tempCelsius) {
  const tempFahrenheit = (tempCelsius * 9 / 5) + 32;
  const tempKelvin = tempCelsius + 273.15;
  console.log("Weather Report for " + cityName);
  console.log("Temperature: " + tempCelsius + "°C");
  console.log("Temperature: " + tempFahrenheit + "°F");
  console.log("Temperature: " + tempKelvin + "K");
  if (tempCelsius < 0) {
    console.log("Status: Freezing");
  } else if (tempCelsius >= 0 && tempCelsius < 10) {
    console.log("Status: Cold");
  } else if (tempCelsius >= 10 && tempCelsius < 20) {
    console.log("Status: Mild");
  } else if (tempCelsius >= 20 && tempCelsius < 30) {
    console.log("Status: Warm");
  } else {
    console.log("Status: Hot");
  }

  console.log("---");
}

function windChillCalculation(cityName, tempCelsius, windSpeed) {
  // Wind chill calculation
  const windChill = 13.12 + 0.6215 * tempCelsius - 11.37 * Math.pow(windSpeed, 0.16) + 0.3965 * tempCelsius * Math.pow(windSpeed, 0.16);
  console.log("Wind chill in " + cityName + ": " + windChill.toFixed(2) + "°C");
}

cityWeather("Amsterdam", 22);
cityWeather("Berlin", 15);
cityWeather("Copenhagen", -5);

windChillCalculation("Amsterdam", 22, 15);
windChillCalculation("Berlin", 15, 20);
windChillCalculation("Copenhagen", -5, 25);
