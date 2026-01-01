const movieRoutes = require("./routes/movieRoutes");
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();


app.use("/api", movieRoutes);

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/review", require("./routes/reviewRoutes"));
app.use("/api/user", require("./routes/userRoutes"));
app.use("/api/recommend", require("./routes/recommendRoutes"));

app.listen(5000, () => console.log("Backend running on port 5000"));
