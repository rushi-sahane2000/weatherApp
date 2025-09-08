document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.getElementById("city-input");
  const weatherInfoButton = document.getElementById("get-weather-btn");
  const weatherInfo = document.getElementById("weather-info");
  const cityNameDisplay = document.getElementById("city-name");
  const temperatureDisplay = document.getElementById("temperature");
  const descriptionDisplay = document.getElementById("description");
  const errorMassage = document.getElementById("error-message");

  const API_KEY ="3f3fe3adae28b6b616defd4e81b080eb";
  weatherInfoButton.addEventListener("click", async () => {
      const city=cityInput.value.trim();
      if(!city) return;

      try {
        const weatherData=await featchWeatherData(city)
        displayWeatherData(weatherData)
      } catch (error) {
        showError();
      }
  });

  async function featchWeatherData(city) {
    const Url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`

    const response=await fetch(Url);
    if(!response.ok)
    {
      throw new console.error("City name is not found");
    }
    let data=await response.json();
    return data;
  }

  function displayWeatherData(data) {
    const { name, main, weather } = data;

    cityNameDisplay.textContent=name;
    temperatureDisplay.textContent=`temperature:${main.temp}`;
    descriptionDisplay.textContent = `Weather : ${weather[0].description}`;

    weatherInfo.classList.remove('hidden');
    errorMassage.classList.add('hidden');
  }
  function showError() {
    weatherInfo.classList.remove('hidden');
    errorMassage.classList.add('hidden');
  }
});
