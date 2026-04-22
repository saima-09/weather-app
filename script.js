const apiKey = "207356eda2ee65aeb81a1dbea556322f";

const btn = document.getElementById("btn");
const cityInput = document.getElementById("city");

btn.addEventListener("click", getWeather);
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") getWeather();
});

async function getWeather() {
  const city = cityInput.value.trim();

  const loading = document.getElementById("loading");
  const error = document.getElementById("error");
  const result = document.getElementById("result");

  // Reset UI
  error.classList.add("hidden");
  result.classList.add("hidden");

  if (!city) {
    showError("Please enter a city name");
    return;
  }

  loading.classList.remove("hidden");

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    document.getElementById("temp").innerText = `🌡 ${data.main.temp}°C`;
    document.getElementById("desc").innerText = `🌥 ${data.weather[0].description}`;
    document.getElementById("hum").innerText = `💧 Humidity: ${data.main.humidity}%`;
    document.getElementById("wind").innerText = `🌬 Wind: ${data.wind.speed} km/h`;

    result.classList.remove("hidden");

  } catch (err) {
    showError(err.message);
  } finally {
    loading.classList.add("hidden");
  }
}

function showError(msg) {
    const toast = document.getElementById("toast");
    const toastMsg = document.getElementById("toastMsg");
  
    toastMsg.innerText = msg;
    toast.classList.remove("hidden");
  
    // Auto hide after 3 sec
    setTimeout(() => {
      toast.classList.add("hidden");
    }, 2000);
  }
  
  function closeToast() {
    document.getElementById("toast").classList.add("hidden");
  }