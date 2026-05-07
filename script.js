async function getWeather() {

    const city = document.getElementById("city").value;

    const url = "https://wttr.in/" + city + "?format=j1";

    try {

        const response = await fetch(url);

        const data = await response.json();

        const current = data.current_condition[0];

        document.getElementById("weatherResult").innerHTML =
            "<h2>" + city + "</h2>" +
            "<p>🌡 Temperature: " + current.temp_C + " °C</p>" +
            "<p>☁ Weather: " + current.weatherDesc[0].value + "</p>" +
            "<p>💨 Wind Speed: " + current.windspeedKmph + " km/h</p>" +
            "<p>💧 Humidity: " + current.humidity + "%</p>";

    } catch (error) {

        console.log(error);

        document.getElementById("weatherResult").innerHTML =
            "⚠ Error fetching weather data";
    }
}