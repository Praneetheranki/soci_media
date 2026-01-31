import React, { useState } from "react";
import { fetchTopicAnalysis } from "../services/api";

const TopicAnalysis = () => {
  const [hashtag, setHashtag] = useState("");
  const [data, setData] = useState(null);

  const handleFetch = async () => {
    const res = await fetchTopicAnalysis(hashtag);
    setData(res.data);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter hashtag..."
        value={hashtag}
        onChange={(e) => setHashtag(e.target.value)}
      />
      <button onClick={handleFetch}>Analyze</button>

      {data && (
        <div>
          <p>Mentions: {data.mentions}</p>
          <p>Sentiment: {data.sentiment}% positive</p>
          <ul>
            {data.subTopics?.map((sub, idx) => (
              <li key={idx}>
                {sub.topic} ({sub.posts} posts) - {sub.sentiment}% positive
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TopicAnalysis;
