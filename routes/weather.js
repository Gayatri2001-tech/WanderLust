const express = require("express");
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({ error: "City is required" });
    }

    console.log("Fetching weather for:", city);
    console.log("API Key:", process.env.WEATHERAPI_KEY ? "Found" : "MISSING");

    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${process.env.WEATHERAPI_KEY}&q=${encodeURIComponent(city)}&aqi=no`
    );

    const data = await response.json();

    if (data.error) {
      return res.status(404).json({ error: data.error.message });
    }

    res.json({
      city: data.location.name,
      country: data.location.country,
      temp: Math.round(data.current.temp_c),
      feels_like: Math.round(data.current.feelslike_c),
      humidity: data.current.humidity,
      description: data.current.condition.text,
      icon: "https:" + data.current.condition.icon,
      wind: data.current.wind_kph,
    });

  } catch (err) {
    console.error("Weather error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
