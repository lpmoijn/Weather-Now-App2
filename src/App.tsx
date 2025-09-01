import React, { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // simple city → coords mapping for demo
  const cities = {
    Hyderabad: { lat: 17.385, lon: 78.4867 },
    Delhi: { lat: 28.7041, lon: 77.1025 },
    London: { lat: 51.5072, lon: -0.1276 },
    NewYork: { lat: 40.7128, lon: -74.006 },
  };

  async function fetchWeather() {
    if (!city || !cities[city]) {
      setError("Please select a valid city.");
      return;
    }
    setLoading(true);
    setError("");
    setWeather(null);

    const { lat, lon } = cities[city];
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setWeather(data.current_weather);
    } catch (e) {
      setError("Failed to load weather.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-sky-200 flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold mb-4">🌤️ Weather Now</h1>

      <div className="flex gap-2 mb-4">
        <select
          className="rounded-xl border px-3 py-2"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          <option value="">-- Select City --</option>
          {Object.keys(cities).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button
          onClick={fetchWeather}
          className="rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Get Weather
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {weather && (
        <div className="rounded-xl bg-white p-6 shadow-md text-center">
          <h2 className="text-lg font-semibold">{city}</h2>
          <p className="text-4xl font-bold mt-2">{weather.temperature}°C</p>
          <p className="text-sm text-gray-600 mt-1">
            Wind: {weather.windspeed} km/h
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Last updated: {new Date(weather.time).toLocaleString()}
          </p>
        </div>
      )}
    </div>
  );
}
