
require("dotenv").config();
import express from ("express");
import cors from ("cors");
import connectDB from ("./config/db");

const app = express();

connectDB();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Running...");
});

app.use("/api/notes", require("./routes/route"));

app.listen(8000, () => {
  console.log("Server running on port 8000");
});