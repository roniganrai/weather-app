import React, { useState, useEffect } from "react";

const App = () => {
  const [city, setCity] = useState("Kolkata");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dateTime, setDateTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(true);

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto-location once on load
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      const res = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
      );
      const data = await res.json();
      if (data.city) {
        setCity(data.city);
        fetchWeather(data.city);
      } else {
        fetchWeather(city);
      }
    });
  }, []);

  // Fetch weather
  const fetchWeather = async (cityName) => {
    setLoading(true);
    try {
      const res = await fetch(`https://wttr.in/${cityName}?format=j1`);
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      console.error("Weather error:", err);
      setWeather(null);
    }
    setLoading(false);
  };

  const handleThemeToggle = () => setDarkMode(!darkMode);

  return (
    <div
      className={`${
        darkMode
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700"
          : "bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300"
      } min-h-screen flex items-center justify-center transition-all duration-500`}
    >
      <div
        className={`${
          darkMode ? "bg-white/10 text-white" : "bg-white text-gray-900"
        } w-full max-w-md rounded-3xl shadow-xl p-6 backdrop-blur-md border border-white/20 transition-all duration-500`}
      >
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-3xl font-bold">🌦 Weather App</h1>
          <button
            onClick={handleThemeToggle}
            className="bg-white/20 px-3 py-1 rounded-full text-sm hover:bg-white/30 transition"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        <p className="text-sm opacity-80">
          {dateTime.toLocaleDateString()} • {dateTime.toLocaleTimeString()}
        </p>

        {/* Search Input */}
        <div className="flex gap-2 my-4">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city"
            className={`${
              darkMode
                ? "bg-white/20 text-white placeholder-white"
                : "bg-gray-100 text-black"
            } flex-1 px-4 py-2 rounded-lg focus:outline-none transition`}
          />
          <button
            onClick={() => fetchWeather(city)}
            className={`${
              darkMode
                ? "bg-white/20 hover:bg-white/30"
                : "bg-blue-400 hover:bg-blue-500"
            } px-4 py-2 rounded-lg transition`}
          >
            Search
          </button>
        </div>

        {/* Weather Info */}
        <div className="mt-4">
          {loading ? (
            <div className="text-center py-10">
              <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="mt-2 text-sm">Fetching weather...</p>
            </div>
          ) : weather ? (
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-semibold">{city}</h2>
              <img
                src="https://cdn-icons-png.flaticon.com/512/1163/1163661.png"
                alt="weather"
                className="w-20 h-20 mx-auto animate-bounce-slow"
              />
              <p className="text-5xl font-bold">
                {weather.current_condition[0].temp_C}°C
              </p>
              <p className="capitalize text-lg opacity-90">
                {weather.current_condition[0].weatherDesc[0].value}
              </p>

              <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                {[
                  ["Humidity", `${weather.current_condition[0].humidity}%`],
                  [
                    "Wind",
                    `${weather.current_condition[0].windspeedKmph} km/h`,
                  ],
                  [
                    "Feels Like",
                    `${weather.current_condition[0].FeelsLikeC}°C`,
                  ],
                  [
                    "Visibility",
                    `${weather.current_condition[0].visibility} km`,
                  ],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className={`${
                      darkMode ? "bg-white/20" : "bg-gray-200"
                    } p-3 rounded-xl hover:scale-105 transition-transform duration-300`}
                  >
                    <p className="opacity-70">{label}</p>
                    <p className="font-semibold text-lg">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-center text-red-400 mt-4">No data available</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
