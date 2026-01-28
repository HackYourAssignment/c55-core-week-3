const celsiusToFahrenheit = (celsius) => (celsius * 9) / 5 + 32;
const celsiusToKelvin = (celsius) => celsius + 273.15;
const getTemperatureStatus = (celsius) =>
  celsius < 0
    ? "Freezing"
    : celsius < 10
      ? "Cold"
      : celsius < 20
        ? "Mild"
        : celsius < 30
          ? "Warm"
          : "Hot";
const calculateWindChill = (celsius, windSpeed) =>
  13.12 +
  0.6215 * celsius -
  11.37 * Math.pow(windSpeed, 0.16) +
  0.3965 * celsius * Math.pow(windSpeed, 0.16);
const printWeatherReport = ({ cityName, tempCelsius, windSpeed }) => {
  console.log(`Weather Report for ${cityName}`);
  console.log(`Temperature: ${tempCelsius}°C`);
  console.log(`Temperature: ${celsiusToFahrenheit(tempCelsius).toFixed(2)}°F`);
  console.log(`Temperature: ${celsiusToKelvin(tempCelsius).toFixed(2)}K`);
  console.log(`Status: ${getTemperatureStatus(tempCelsius)}`);
  console.log("---");
  console.log(
    `Wind chill in ${cityName}: ${calculateWindChill(tempCelsius, windSpeed).toFixed(2)}°C\n`,
  );
};
const printallWeatherReports = ({ cityName, tempCelsius, windSpeed }) => {
  for (const city of cities) {
    printWeatherReport(city);
  }
};
const cities = [
  { cityName: "Amsterdam", tempCelsius: 22, windSpeed: 15 },
  { cityName: "Berlin", tempCelsius: 15, windSpeed: 20 },
  { cityName: "Copenhagen", tempCelsius: -5, windSpeed: 25 },
  { cityName: "Utrecht", tempCelsius: 28, windSpeed: 10 },
  { cityName: "Tehran", tempCelsius: 5, windSpeed: 8 },
];
printallWeatherReports(cities);
