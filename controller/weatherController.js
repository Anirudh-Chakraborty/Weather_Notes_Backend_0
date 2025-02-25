import axios from "axios";

export const getWeather = async (req, res) => {
  try {
    const city = req.query.city || "Kolkata";
    const response = await axios.get(
      "http://api.weatherapi.com/v1/current.json",
      {
        params: {
          key: process.env.WEATHER_API_KEY,
          q: city,
        },
      }
    );
    res.json(response.data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Weather fetch failed" });
  }
};