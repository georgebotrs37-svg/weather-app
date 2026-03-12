// ===== CONFIG =====
const API_KEY = "YOUR_API_KEY_HERE"; // ضع مفتاح OpenWeatherMap هنا
const API_URL = "https://api.openweathermap.org/data/2.5";

// ===== DOM ELEMENTS =====
const input = document.querySelector(".input-part input");
const detectBtn = document.querySelector(".input-part button");
const infoTxt = document.querySelector(".info-txt");
const weatherPart = document.querySelector(".weather-part");
const forecastSection = document.querySelector(".forecast");
const forecastDetails = document.querySelector(".forecast-details");
const backIcon = document.getElementById("backIcon");
const darkModeBtn = document.querySelector(".dark-mode-btn");
const themeColors = document.querySelectorAll(".theme-color");

let weatherChart = null;

// ===== FETCH WEATHER BY CITY =====
async function getWeatherByCity(city) {
  showLoading("Fetching weather data...");
  try {
    const res = await fetch(`${API_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`);
    const data = await res.json();
    if (data.cod !== 200) throw new Error(data.message);
    displayWeather(data);
    getForecast(city);
  } catch (err) {
    showError(err.message);
  }
}

// ===== FETCH WEATHER BY COORDS =====
async function getWeatherByCoords(lat, lon) {
  showLoading("Getting your location weather...");
  try {
    const res = await fetch(`${API_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
    const data = await res.json();
    if (data.cod !== 200) throw new Error(data.message);
    displayWeather(data);
    getForecastByCoords(lat, lon);
  } catch (err) {
    showError(err.message);
  }
}

// ===== FETCH 7-DAY FORECAST =====
async function getForecast(city) {
  try {
    const res = await fetch(`${API_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`);
    const data = await res.json();
    displayForecast(data);
  } catch (err) {
    console.error("Forecast error:", err);
  }
}

async function getForecastByCoords(lat, lon) {
  try {
    const res = await fetch(`${API_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
    const data = await res.json();
    displayForecast(data);
  } catch (err) {
    console.error("Forecast error:", err);
  }
}

// ===== DISPLAY WEATHER =====
function displayWeather(data) {
  infoTxt.textContent = "";
  weatherPart.classList.add("active");

  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  weatherPart.querySelector("img").src = iconUrl;
  weatherPart.querySelector(".numb").textContent = Math.round(data.main.temp);
  weatherPart.querySelector(".weather").textContent = data.weather[0].description;
  weatherPart.querySelector(".location span").textContent = `${data.name}, ${data.sys.country}`;
  weatherPart.querySelector(".numb-2").textContent = Math.round(data.main.feels_like);
  weatherPart.querySelector(".humidity span").textContent = `${data.main.humidity}%`;
  weatherPart.querySelector(".wind span").textContent = `${data.wind.speed} m/s`;

  // Date & Time
  const now = new Date();
  weatherPart.querySelector(".date-time span").textContent =
    now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// ===== DISPLAY FORECAST =====
function displayForecast(data) {
  forecastSection.removeAttribute("hidden");
  forecastDetails.innerHTML = "";

  // Get one entry per day (every 8th = ~24hr)
  const daily = data.list.filter((_, i) => i % 8 === 0).slice(0, 7);

  const labels = [];
  const temps = [];

  daily.forEach((day) => {
    const date = new Date(day.dt * 1000);
    const dayName = date.toLocaleDateString("en", { weekday: "short" });
    const temp = Math.round(day.main.temp);

    labels.push(dayName);
    temps.push(temp);

    const el = document.createElement("div");
    el.className = "forecast-day";
    el.innerHTML = `
      <div class="day-name">${dayName}</div>
      <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png" width="30" />
      <div class="day-temp">${temp}°</div>
    `;
    forecastDetails.appendChild(el);
  });

  drawChart(labels, temps);
}

// ===== DRAW CHART =====
function drawChart(labels, temps) {
  const ctx = document.getElementById("weatherChart").getContext("2d");
  if (weatherChart) weatherChart.destroy();

  weatherChart = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Temperature (°C)",
        data: temps,
        borderColor: "#6c63ff",
        backgroundColor: "rgba(108,99,255,0.1)",
        borderWidth: 2,
        pointBackgroundColor: "#ff6584",
        pointRadius: 5,
        tension: 0.4,
        fill: true,
      }],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { labels: { color: "#e8e8f0", font: { family: "DM Sans" } } },
      },
      scales: {
        x: { ticks: { color: "#888899" }, grid: { color: "rgba(255,255,255,0.05)" } },
        y: { ticks: { color: "#888899" }, grid: { color: "rgba(255,255,255,0.05)" } },
      },
    },
  });
}

// ===== HELPERS =====
function showLoading(msg) {
  infoTxt.textContent = msg;
  infoTxt.className = "info-txt";
}

function showError(msg) {
  infoTxt.textContent = `⚠ ${msg}`;
  infoTxt.className = "info-txt error";
}

// ===== EVENTS =====

// Search on Enter
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && input.value.trim()) {
    getWeatherByCity(input.value.trim());
  }
});

// Auto-detect location
detectBtn.addEventListener("click", () => {
  if (!navigator.geolocation) return showError("Geolocation not supported");
  navigator.geolocation.getCurrentPosition(
    (pos) => getWeatherByCoords(pos.coords.latitude, pos.coords.longitude),
    () => showError("Location access denied")
  );
});

// Back icon - reload
if (backIcon) {
  backIcon.addEventListener("click", () => location.reload());
}

// Dark mode toggle
darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  darkModeBtn.querySelector("i").className = document.body.classList.contains("light")
    ? "bx bx-sun"
    : "bx bx-moon";
});

// Theme colors
const colorMap = ["#6c63ff","#ff6584","#43e97b","#f7971e","#4facfe","#f953c6","#b91d73","#11998e","#ee0979"];
themeColors.forEach((el, i) => {
  el.addEventListener("click", () => {
    document.documentElement.style.setProperty("--accent", colorMap[i]);
  });
});