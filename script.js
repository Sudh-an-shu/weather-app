async function getWeather() {

    const city = document.getElementById("city").value;

    const apiKey = "ee2997f3eade916cc9d7a10e21e86da9";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        if (data.cod == "404") {
            document.getElementById("weatherResult").innerHTML =
            "❌ City not found";
            return;
        }

        document.getElementById("weatherResult").innerHTML = `
            <h2>${data.name}</h2>
            <p>🌡 Temperature: ${data.main.temp} °C</p>
            <p>☁ Weather: ${data.weather[0].description}</p>
            <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
            <p>💧 Humidity: ${data.main.humidity}%</p>
        `;

    } catch (error) {

        document.getElementById("weatherResult").innerHTML =
        "⚠ Error fetching weather data";

    }
}