// server.js
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const insightsRoutes = require("./routes/insights");
const overviewRoutes = require("./routes/overview");
const searchRoutes = require("./routes/search");
const topicRoutes = require("./routes/topic");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/socialmedia")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Routes
app.use("/api/insights", insightsRoutes);
app.use("/api/overview", overviewRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/topic", topicRoutes);

app.listen(3000, () => console.log("Backend running on http://localhost:3000"));
