const mongoose = require("mongoose");

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/socialmedia")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB connection error:", err));

// Define Post Schema
const PostSchema = new mongoose.Schema({
  sentiment: {
    type: String,
    enum: ["positive", "neutral", "negative"], // use descriptive strings
    required: true
  },
  text: { type: String, required: true },
  hashtags: [String],
  date: { type: Date, default: Date.now } // auto timestamp if missing
});

// Export Post model
module.exports = mongoose.model("Post", PostSchema);
