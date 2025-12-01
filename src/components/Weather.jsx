import { useState } from "react";

export default function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = "196340c28c5fd134d5063b7d70e38350";

  const fetchWeather = async () => {
    if (!city) {
      setError("Please enter a city!");
      return;
    }

    setLoading(true);
    setError(null);
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      const data = await res.json();

      console.log("API Response:", data); // 🔥 Browser console me check

      if (data.cod === "404") {
        setError("City not found!");
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Something went wrong!");
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">Weather App</h1>

      {/* Input + Button */}
      <div className="flex gap-3 mb-4">
        <input
          type="text"
          placeholder="Enter city..."
          className="px-4 py-2 border rounded-lg outline-none w-64"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button
          onClick={fetchWeather}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {loading && <p className="mt-6 text-gray-600">Loading...</p>}
      {error && <p className="mt-6 text-red-600">{error}</p>}

      {weather?.weather?.[0] && weather?.main && (
        <div className="bg-white shadow-lg w-80 rounded-2xl p-6 mt-8 text-center">
          <h2 className="text-2xl font-bold">{weather.name}</h2>
          {weather.weather[0]?.icon && (
            <img
              className="mx-auto"
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt={weather.weather[0]?.description}
            />
          )}
          <p className="text-xl mt-2 font-semibold">{weather.main.temp}°C</p>
          <p className="text-gray-600 text-md capitalize">
            {weather.weather[0]?.description}
          </p>
          <div className="mt-4 flex justify-between text-gray-700">
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind: {weather.wind.speed} m/s</p>
          </div>
        </div>
      )}
    </div>
  );
}
