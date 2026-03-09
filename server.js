
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import noteRoutes from "./routes/route.js";
import weatherRoutes from "./routes/weatherRoute.js";

dotenv.config();
const app = express();

connectDB();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Running...");
});

app.use("/api/notes", noteRoutes);

app.use("/api/weather", weatherRoutes);

app.listen(8000, () => {
  console.log("Server running on port 8000");
});