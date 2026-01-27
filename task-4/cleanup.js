function convertCelsiusToFahrenheit (degreeCelsius) {
  return (degreeCelsius * 9 / 5) + 32 + "°F";
}  

function convertCelsiusToKelvin(degreeCelsius) {
  return degreeCelsius + 273.15 + "K"; 
}

function showWeatherStatus(degreeCelsius) {
  if (degreeCelsius < 0) {
    console.log("Status: Freezing");
  } else if (degreeCelsius >= 0 && degreeCelsius < 10) {
    console.log("Status: Cold");
  } else if (degreeCelsius >= 10 && degreeCelsius < 20) {
    console.log("Status: Mild");
  } else if (degreeCelsius >= 20 && degreeCelsius < 30) {
    console.log("Status: Warm");
  } else {
    console.log("Status: Hot");
  }
}


function calculateWindChil(cityName, degreeCelsius, windSpeed) {
  let windChill = 13.12 + 0.6215 * degreeCelsius - 11.37 * Math.pow(windSpeed, 0.16) + 0.3965 * degreeCelsius * Math.pow(windSpeed, 0.16);
  console.log("Wind chill in " + cityName + ": " + windChill.toFixed(2) + "°C");
}

function showWeatherReport(cityName, degreeCelsius) {
  console.log("Weather Report for " + cityName);
  console.log("Temperature: " + degreeCelsius);
  console.log("Temperature: " + convertCelsiusToFahrenheit(degreeCelsius));
  console.log("Temperature: " + convertCelsiusToKelvin(degreeCelsius));
  showWeatherStatus(degreeCelsius);
  console.log("---");
}






showWeatherReport("Amsterdam", 22);
showWeatherReport("Berlin", 15);
showWeatherReport("Copenhagen", -5);
showWeatherReport("Den Haag", 25);



calculateWindChil("Amsterdam", 22, 15)
calculateWindChil("Berlin", 15, 20)
calculateWindChil("Copenhagen", -5, 25)
calculateWindChil("Den Haag", 25, 15)


