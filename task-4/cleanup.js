const celsiusToFahrenheit = (celsius) => (celsius * 9 / 5) + 32;
const celsiusToKelvin = (celsius) => celsius + 273.15;

const getWeatherStatus = (celsius) => {
  if (celsius < 0) return "Freezing";
  if (celsius < 10) return "Cold";
  if (celsius < 20) return "Mild";
  if (celsius < 30) return "Warm";
  return "Hot";
};

const calculateWindChill = (tempCelsius, windSpeed) =>
  13.12 
  + 0.6215 * tempCelsius 
  - 11.37 * Math.pow(windSpeed, 0.16) 
  + 0.3965 * tempCelsius * Math.pow(windSpeed, 0.16);

const generateWeatherReport = (cityName, tempCelsius, windSpeed) => ({
  city: cityName,
  tempCelsius: tempCelsius,
  tempFahrenheit: celsiusToFahrenheit(tempCelsius),
  tempKelvin: celsiusToKelvin(tempCelsius),
  status: getWeatherStatus(tempCelsius),
  windChill: calculateWindChill(tempCelsius, windSpeed)
});

const displayWeatherReport = (report) => {
  console.log("Weather Report for " + report.city);
  console.log("Temperature: " + report.tempCelsius + "°C");
  console.log("Temperature: " + report.tempFahrenheit.toFixed(2) + "°F");
  console.log("Temperature: " + report.tempKelvin.toFixed(2) + "K");
  console.log("Status: " + report.status);
  console.log("Wind chill in " + report.city + ": " + report.windChill.toFixed(2) + "°C");
  console.log("---");
};

const displayWeather = (cityName, tempCelsius, windSpeed) => {
  const report = generateWeatherReport(cityName, tempCelsius, windSpeed);
  displayWeatherReport(report);
};

displayWeather("Amsterdam", 22, 15);
displayWeather("Berlin", 15, 20);
displayWeather("Copenhagen", -5, 25);
displayWeather("Madrid", 30, 10);
displayWeather("Oslo", 5, 18);