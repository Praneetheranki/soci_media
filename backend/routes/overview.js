// routes/overview.js
const express = require("express");
const router = express.Router();
const fs = require("fs");

// Return analysisResult.json
router.get("/", (req, res) => {
  const overview = JSON.parse(fs.readFileSync("analysisResult.json"));
  res.json(overview);
});

module.exports = router;
