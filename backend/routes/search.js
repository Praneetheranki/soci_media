// routes/search.js
const express = require("express");
const router = express.Router();
const Post = require("../models/post"); // <- correct relative path

// Example: search posts by query
router.get("/", async (req, res) => {
  const query = req.query.q;
  try {
    const results = await Post.find({ text: { $regex: query, $options: "i" } }).limit(100);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
