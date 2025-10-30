
const API_KEY = "2a4cfdc287efcf194e8e991a115c04e1"; //  OpenWeatherMap API key

// fetch weather data asynchronously
async function fetchWeatherData(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found. Please check spelling or try another city.");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw error; 
  }
}
