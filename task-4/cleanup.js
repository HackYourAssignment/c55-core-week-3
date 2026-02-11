function fullWeatherReport(city, celsius, speed) {
  const reportWeather = weatherReport(city, celsius);
  const reportWind = windChillCalculation(city, celsius, speed);

  return `${reportWeather}\n${reportWind}`;
}

function weatherReport(city, celsius) {
  const fahrenheit = toFahrenheit(celsius);
  const kelvin = toKelvin(celsius);
  const status = weatherStatus(celsius);

  return `Weather Report for ${city} \nTemperature: ${celsius}°C \nTemperature: ${fahrenheit}°F \nTemperature: ${kelvin}K \n${status} \n---`;
}

function toFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

function toKelvin(celsius) {
  return celsius + 273.15;
}

function weatherStatus(celsius) {
  if (celsius < 0) {
    return "Status: Freezing";
  } else if (celsius >= 0 && celsius < 10) {
    return "Status: Cold";
  } else if (celsius >= 10 && celsius < 20) {
    return "Status: Mild";
  } else if (celsius >= 20 && celsius < 30) {
    return "Status: Warm";
  } else {
    return "Status: Hot";
  }
}

function windChillCalculation(city, celsius, speed) {
  const windChill = (
    13.12 +
    0.6215 * celsius -
    11.37 * Math.pow(speed, 0.16) +
    0.3965 * celsius * Math.pow(speed, 0.16)
  ).toFixed(2);

  return `Wind chill in ${city}: ${windChill}°C`;
}

// console.log(weatherReport("Amsterdam", 22));
// console.log(windChillCalculation("Amsterdam", 22, 15));
// console.log(weatherReport("Berlin", 15));
// console.log(windChillCalculation("Berlin", 15, 20));
// console.log(weatherReport("Copenhagen", -5));
// console.log(windChillCalculation("Copenhagen", -5, 25));

// console.log(fullWeatherReport("Amsterdam", 22, 15));
// console.log(fullWeatherReport("Berlin", 15, 20));
// console.log(fullWeatherReport("Copenhagen", -5, 25));

// console.log(weatherReport("Odesa", -8));
// console.log(windChillCalculation("Odesa", -8, 13));
// console.log(weatherReport("Antwerpen", 3));
// console.log(windChillCalculation("Antwerpen", 3, 36));

// console.log(fullWeatherReport("Odesa", -8, 13));
// console.log(fullWeatherReport("Antwerpen", 3, 36));
