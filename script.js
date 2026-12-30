
async function getWeather() {

    let city = document.getElementById("city").value.trim();

    let message = document.getElementById("message");

    if (city === "") {
        message.innerText = "Please enter city name!";
        return;
    }

    message.innerText = "Loading...";

    try {

        // Get city coordinates

        let geoURL =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

        let geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to search city");
        }

        let geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found!");
        }

        let latitude = geoData.results[0].latitude;

        let longitude = geoData.results[0].longitude;

        let cityName = geoData.results[0].name;

        let country = geoData.results[0].country || "";

        // Get weather information

        let weatherURL =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`;

        let weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather");
        }

        let weatherData = await weatherResponse.json();

        let current = weatherData.current;

        // Display information

        document.getElementById("location").innerText =
            cityName + ", " + country;

        document.getElementById("temp").innerText =
            current.temperature_2m + "°C";

        document.getElementById("humidity").innerText =
            current.relative_humidity_2m + "%";

        document.getElementById("wind").innerText =
            current.wind_speed_10m + " km/h";

        document.getElementById("feels").innerText =
            current.apparent_temperature + "°C";

        // Weather conditions

        let code = current.weather_code;

        let condition = "Unknown";
        let icon = "🌤️";

        if (code === 0) {
            condition = "Clear Sky";
            icon = "☀️";
        }

        else if (code <= 3) {
            condition = "Cloudy";
            icon = "⛅";
        }

        else if (code <= 48) {
            condition = "Foggy";
            icon = "🌫️";
        }

        else if (code <= 67) {
            condition = "Rainy";
            icon = "🌧️";
        }

        else if (code <= 77) {
            condition = "Snowy";
            icon = "❄️";
        }

        else if (code <= 82) {
            condition = "Rain Showers";
            icon = "🌦️";
        }

        else {
            condition = "Thunderstorm";
            icon = "⛈️";
        }

        document.getElementById("condition").innerText = condition;

        document.getElementById("icon").innerText = icon;

        message.innerText = "";

    }

    catch (error) {

        message.innerText = error.message;

    }
}

// Search city when Enter is pressed

document.getElementById("city").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        getWeather();
    }

});
