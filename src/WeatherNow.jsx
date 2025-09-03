import React, { useState } from "react";
import SearchBox from "./components/SearchBox";
import InfoBox from "./components/InfoBox";

const WeatherNow = () => {
  const [weatherInfo, setWeatherInfo] = useState({
    City: "Bangalore",
    Temperature: 25,
    WindSpeed: 14,
    WeatherCode: 34,
    Time: "2025-09-02T10:00",
  });

  const updateInfo = (result) => {
    setWeatherInfo(result);
  };

  return (
    <div>
      <SearchBox updateInfo={updateInfo} />
      <InfoBox info={weatherInfo} />
    </div>
  );
};

export default WeatherNow;

