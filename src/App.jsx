import React, { useState } from "react";
import SearchBox from "./components/SearchBox";
import InfoBox from "./components/InfoBox";

const App = () => {
  const [weatherInfo, setWeatherInfo] = useState(null);

  return (
    <div className="p-4">
      <SearchBox updateInfo={setWeatherInfo} />
      <InfoBox info={weatherInfo} />
    </div>
  );
};

export default App;
