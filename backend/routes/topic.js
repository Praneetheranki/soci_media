// routes/topic.js
const express = require("express");
const router = express.Router();
const Post = require("../models/post"); // <- correct relative path

// Example: get posts for a hashtag
router.get("/", async (req, res) => {
  const hashtag = req.query.hashtag;
  try {
    const results = await Post.find({ hashtags: hashtag }).limit(100);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
