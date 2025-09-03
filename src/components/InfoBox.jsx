import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

const weatherImages = {
  0: "/images/sunny.jpg",
  3: "/images/cloudy.jpg",
  48: "/images/fog.jpg",
  71: "/images/snow.jpg",
  80: "/images/rain.jpg",
  99: "/images/thunderstorm.jpg",
};

const InfoBox = ({ info }) => {
  if (!info) {
    return (
      <Card sx={{ maxWidth: 345, margin: "20px auto" }}>
        <CardContent>
          <Typography variant="h6" align="center">
            No Data Available
          </Typography>
        </CardContent>
      </Card>
    );
  }

  const imageUrl = weatherImages[info.WeatherCode] || "/images/default.jpg";

  return (
    <Card sx={{ maxWidth: 345, margin: "20px auto" }}>
      <CardMedia sx={{ height: 140 }} image={imageUrl} title="Weather" />
      <CardContent>
        <Typography gutterBottom variant="h5">
          {info.City}
        </Typography>
        <Typography variant="body2" color="text.secondary" component="div">
          <p>
            <strong>Temperature:</strong> {info.Temperature} °C
          </p>
          <p>
            <strong>Wind Speed:</strong> {info.WindSpeed} km/h
          </p>
          <p>
            <strong>Weather Code:</strong> {info.WeatherCode}
          </p>
          <p>
            <strong>Time:</strong> {info.Time}
          </p>
        </Typography>
      </CardContent>
    </Card>
  );
};

export default InfoBox;
