const apiKey = "552b023f070f95ed4d99f059dc32f48f"; 
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherIcon = document.querySelector(".weather-icon");

searchBtn.addEventListener("click", getWeather);

// also allow Enter key
cityInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    getWeather();
  }
});

async function getWeather() {
  const cityName = cityInput.value.trim();
  if (cityName === "") return;

  try {
    const response = await fetch(apiUrl + encodeURIComponent(cityName) + `&appid=${apiKey}`);
    
    if (response.status == 404) {
      document.querySelector(".error").style.display = "block";
      document.querySelector(".weather").style.display = "none";
      return;
    }

    const data = await response.json();

    // replace values in card
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =
      Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    // Update weather icon from OpenWeatherMap endpoint
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";

    // clear input box
    cityInput.value = "";
  } catch (error) {
    alert("Error fetching weather data");
    console.log(error);
  }
}
