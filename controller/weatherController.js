import axios from "axios";

export const getWeather = async (req, res) => {
  try {
    const city = req.query.city || "Kolkata";

    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          q: city,
          appid: process.env.WEATHER_API_KEY,
          units: "metric"
        },
      }
    );

    res.json(response.data);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Weather fetch failed" });
  }
};