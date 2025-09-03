import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const SearchBox = ({ updateInfo }) => {
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setCity(e.target.value);
    setError("");
  };

  const getCoordinates = async (cityName) => {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}`
    );
    const data = await response.json();

    if (data.results && data.results.length > 0) {
      // Exact match on city-like places
      const cityResult = data.results.find(
        (r) =>
          ["PPLC", "PPLA", "PPLA2", "PPL"].includes(r.feature_code) &&
          r.name.toLowerCase() === cityName.toLowerCase()
      );

      if (cityResult) {
        return {
          lat: cityResult.latitude,
          lon: cityResult.longitude,
        };
      } else {
        throw new Error("Please enter a valid city name");
      }
    } else {
      throw new Error("City not found");
    }
  };

  const fetchWeather = async (lat, lon) => {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
    );
    const data = await response.json();
    console.log(data);
    return data.current_weather;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError("");

    try {
      const { lat, lon } = await getCoordinates(city);
      const weather = await fetchWeather(lat, lon);

      updateInfo({
        City: city,
        Temperature: weather.temperature,
        WindSpeed: weather.windspeed,
        WeatherCode: weather.weathercode,
        Time: weather.time,
      });

      setCity("");
    } catch (err) {
      setError(err.message || "Error fetching weather");
      updateInfo(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">Check Weather</h1>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Enter City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
          disabled={loading}
        />
        <br />
        <br />
        <Button variant="contained" type="submit" disabled={loading || !city}>
          {loading ? "Searching..." : "Search"}
        </Button>
      </form>
      {error && <p style={{ color: "red", marginTop: 8 }}>{error}</p>}
    </div>
  );
};

export default SearchBox;
