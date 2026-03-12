# 🌤️ Weather State App

A clean and modern weather application that shows real-time weather data and 7-day forecasts with a beautiful dark UI.

---

## ✨ Features

- 🔍 Search weather by city name
- 📍 Auto-detect location via GPS
- 🌡️ Temperature, feels like, humidity, wind speed
- 📊 7-day forecast with interactive chart
- 🌙 Dark / Light mode toggle
- 🎨 9 theme color options

---

## 🚀 Getting Started

### 1. Clone the repository
\`\`\`bash
git clone https://github.com/georgebotrs37-svg/weather-app.git
cd weather-app
\`\`\`

### 2. Get a free API Key
- Go to [OpenWeatherMap](https://openweathermap.org/api)
- Create a free account
- Copy your API key

### 3. Add your API Key
Open \`js/script.js\` and replace:
\`\`\`js
const API_KEY = "YOUR_API_KEY_HERE";
\`\`\`
with your actual key.

### 4. Run the app
Open \`index.html\` directly in your browser, or use **Live Server** in VS Code:
\`\`\`
Right click index.html → Open with Live Server
\`\`\`

---

## 🐛 Debugging in VS Code

This project includes a \`.vscode/launch.json\` with 4 debug configurations:

| Configuration | Description |
|---|---|
| Launch Chrome | Opens app directly in Chrome |
| Attach to Chrome | Attaches to running Chrome on port 9222 |
| Attach to Edge | Attaches to running Edge on port 9222 |
| Launch with Live Server | Debugs via Live Server on port 5500 |

---

## 📁 Project Structure

\`\`\`
weather-app/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── .vscode/
    └── launch.json
\`\`\`

---

## 🛠️ Built With

- HTML5 / CSS3 / JavaScript
- [OpenWeatherMap API](https://openweathermap.org/api)
- [Chart.js](https://www.chartjs.org/)
- [Boxicons](https://boxicons.com/)
- [Google Fonts - Syne & DM Sans](https://fonts.google.com/)

---

## 📄 License

MIT License © [aashuu](https://github.com/georgebotrs37-svg)
