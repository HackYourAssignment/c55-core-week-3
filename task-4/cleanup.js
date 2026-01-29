function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

function calculateWindChill(temp, windSpeed) {    
    return 13.12 + 0.6215 * temp - 11.37 * Math.pow(windSpeed, 0.16) + 0.3965 * temp * Math.pow(windSpeed, 0.16);
}

function generateWeatherReport(city, tempCelsius, windSpeed) {
    
    const tempFahrenheit = celsiusToFahrenheit(tempCelsius);
    const windChill = calculateWindChill(tempCelsius, windSpeed);
    
    
    console.log(`\nWeather Report for ${city}:`);
    console.log(`Temperature: ${tempCelsius}C (${tempFahrenheit.toFixed(1)}F)`);
    console.log(`Wind Speed: ${windSpeed} km/h`);
    console.log(`Wind Chill: ${windChill.toFixed(1)}C`);
}
// Example usage
generateWeatherReport("Amsterdam", 5, 20);
generateWeatherReport("London", 8, 15);
generateWeatherReport("New York", -2, 25);
generateWeatherReport("Tokyo", 12, 10);