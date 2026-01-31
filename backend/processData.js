// processData.js
const fs = require("fs");
const csv = require("csv-parser");
const Post = require("./Post"); // your model

let count = 0;
const MAX_POSTS = 500000; // you can test with 1000 first

fs.createReadStream("training.1600000.processed.noemoticon.csv")
  .pipe(csv({ headers: false }))
  .on("data", async (row) => {
    if (count >= MAX_POSTS) return;

    const sentimentCode = row[0]; // 0, 2, 4
    let sentiment = "neutral";
    if (sentimentCode === "4") sentiment = "positive";
    else if (sentimentCode === "2") sentiment = "neutral";
    else if (sentimentCode === "0") sentiment = "negative";

    const text = row[5] || "";
    const hashtags = text.match(/#\w+/g) || [];

    // Save to MongoDB
    try {
      await Post.create({ sentiment, text, hashtags });
      count++;
      if (count % 1000 === 0) console.log(`${count} posts inserted...`);
    } catch (err) {
      console.error("Error inserting post:", err);
    }
  })
  .on("end", () => {
    console.log(`Finished inserting ${count} posts into MongoDB`);
  });
