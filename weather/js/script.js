const apiKey = "YOUR_API_KEY_HERE";

async function getWeatherByCity() {
    const city = document.getElementById("cityInput").value;
    if (!city) return alert("Please enter a city name!");

    fetchWeather(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
}

function getUserLocationWeather() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(pos => {
            let lat = pos.coords.latitude;
            let lon = pos.coords.longitude;

            fetchWeather(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`);
        });
    } else {
        alert("Geolocation not supported in your browser.");
    }
}

async function fetchWeather(url) {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
        alert("City not found!");
        return;
    }

    displayWeather(data);
}

function displayWeather(data) {
    document.getElementById("locationName").innerText = `${data.name}, ${data.sys.country}`;
    document.getElementById("temperature").innerText = `${data.main.temp} °C`;
    document.getElementById("weatherDescription").innerText = data.weather[0].description;

    document.getElementById("feelsLike").innerText = `${data.main.feels_like} °C`;
    document.getElementById("humidity").innerText = `${data.main.humidity}%`;
    document.getElementById("windSpeed").innerText = `${data.wind.speed} m/s`;

    const iconCode = data.weather[0].icon;
    document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}
