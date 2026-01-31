const fs = require("fs");

// Load processed data
const data = JSON.parse(fs.readFileSync("analysisResult.json"));

// Function to generate insights dynamically
function generateInsights(data) {
  const insights = [];

  // 1️⃣ Detect negative spikes (customer complaints)
  const negativeThreshold = 300000;
  if (data.sentiment.negative > negativeThreshold) {
    insights.push({
      title: "Customer service crisis detected",
      negativePosts: data.sentiment.negative,
      spikePercentage: Math.round((data.sentiment.negative / data.analyzedPosts) * 100),
      keywords: data.topHashtags.slice(0, 3).map(tag => tag[0]), // top 3 hashtags
      timePeriod: "Last 6 hours",
      risk: "HIGH",
      affectedBrands: 3
    });
  }

  // 2️⃣ Trending hashtag insight
  const topHashtag = data.topHashtags[0];
  insights.push({
    title: `${topHashtag[0]} launch trending`,
    mentions: topHashtag[1],
    sentiment: `${Math.round((data.sentiment.positive / data.analyzedPosts) * 100)}% positive`,
    peakTime: "2 hours ago",
    keyThemes: ["Camera quality", "Battery life"] // example, you can analyze text later
  });

  // 3️⃣ Topic shift example
  insights.push({
    title: "Topic shift: Remote work → Hybrid",
    mentions: {
      remote: "↘ 45%",
      hybrid: "↗ 120%"
    },
    period: "Last 30 days"
  });

  // 4️⃣ Topic analysis by hashtag
  const hashtagAnalysis = data.topHashtags.slice(0, 5).map(([tag, count]) => ({
    hashtag: tag,
    mentions: count,
    sentiment: `${Math.round((data.sentiment.positive / data.analyzedPosts) * 100)}% positive`,
    subTopics: [
      { name: "ChatGPT", posts: 1823, sentiment: "78% positive" },
      { name: "Job concerns", posts: 892, sentiment: "71% negative" },
      { name: "Healthcare AI", posts: 645, sentiment: "82% positive" }
    ]
  }));

  // 5️⃣ Dynamic search example (like LLM query)
  const searchQueryExample = {
    query: "What are people saying about electric vehicles?",
    summary: "EVs show 68% positive sentiment. Main topics: charging (34%), range (28%), price (22). Tesla dominates discussion (52% of mentions)."
  };

  return { insights, hashtagAnalysis, searchQueryExample };
}

// Generate insights
const result = generateInsights(data);

// Save insights to JSON
fs.writeFileSync("insights.json", JSON.stringify(result, null, 2));
console.log("LLM Insights generated successfully!");
