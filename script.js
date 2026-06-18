const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const city = document.getElementById("city");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {
    const cityName = cityInput.value.trim();

    if (cityName === "") {
        alert("Please enter a city name");
        return;
    }

    const apiKey = "f211ded84e1e42b54b02204a88543e5d";

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        city.textContent = data.name;
        temp.textContent = data.main.temp + " °C";
        humidity.textContent = data.main.humidity + " %";
        wind.textContent = data.wind.speed + " m/s";

    } catch (error) {
        alert(error.message);
    }
}