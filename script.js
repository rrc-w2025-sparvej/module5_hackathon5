
const API_KEY = "2a4cfdc287efcf194e8e991a115c04e1"; //  OpenWeatherMap API key
const weatherDisplay = document.getElementById("temperature")
// fetch weather data asynchronously
async function fetchWeatherData(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found. Please check spelling or try another city.");
    }
    return response.json()
} catch (error) {
  console.error("Failed to fetch weather.")
}}

document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.getElementById("cityInput")
  const searchbutton = document.getElementById("searchBtn")
  const tempDisplay = document.getElementById("temp")
  const typeDisplay = document.getElementById("type")

  searchbutton.addEventListener("click", async(e) => {
    e.preventDefault()
    const city = cityInput.value
    if(!city) {
      console.log("Please enter a city name.")
    }

    try {
      const weatherData = await fetchWeatherData(city)
      tempDisplay.textContent = `The temperature is currently ${weatherData.main.temp} Celsius.`
      typeDisplay.textContent = `Weather type: ${weatherData.weather[0].main}`
      console.log(weatherData)
    } catch {
      tempDisplay.textContent = "Error fetching weather data."
      typeDisplay.textContent = ""
    }
  })
})

async function displayWeather(city) {
  const weather = await fetchWeatherData()
  console.log(weather)
  weatherDisplay.textContent = (weather)
}

