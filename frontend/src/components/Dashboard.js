import React, { useEffect, useState } from "react";
import { fetchOverview, fetchInsights } from "../services/api";
import SentimentChart from "./sentimentChart";
import HashtagChart from "./HashtagChart";
import InsightTable from "./InsightsTable"; // <-- make sure the file name matches exactly

const Dashboard = () => {
  const [overview, setOverview] = useState(null);
  const [insights, setInsights] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const resOverview = await fetchOverview();
      setOverview(resOverview.data);

      const resInsights = await fetchInsights();
      setInsights(resInsights.data);
    };
    fetchData();
  }, []);

  if (!overview) return <div>Loading...</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Social Media Dashboard</h1>
      <p>Total Posts: {overview.analyzedPosts}</p>
      <SentimentChart sentiment={overview.sentiment} />
      <HashtagChart topHashtags={overview.topHashtags} />
      <InsightTable insights={insights} />
    </div>
  );
};

export default Dashboard;
