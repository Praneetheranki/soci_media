// backend/Post.js
const mongoose = require("mongoose");

// Connect to MongoDB (optional if you have db.js)
mongoose.connect("mongodb://127.0.0.1:27017/socialmedia")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB connection error:", err));

// Define the Post schema
const PostSchema = new mongoose.Schema({
  sentiment: {
    type: String,
    enum: ["positive", "neutral", "negative"], // descriptive sentiment
    required: true
  },
  text: {
    type: String,
    required: true
  },
  hashtags: {
    type: [String],
    default: []
  },
  date: {
    type: Date,
    default: Date.now
  }
});

// Export the Post model
module.exports = mongoose.model("Post", PostSchema);
