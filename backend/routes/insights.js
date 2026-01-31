// routes/insights.js
const express = require("express");
const router = express.Router();
const fs = require("fs");

// Return insights.json
router.get("/", (req, res) => {
  const insights = JSON.parse(fs.readFileSync("insights.json"));
  res.json(insights);
});

module.exports = router;
