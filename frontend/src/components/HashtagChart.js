import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const HashtagChart = ({ topHashtags }) => {
  const labels = topHashtags.map((tag) => tag[0]);
  const counts = topHashtags.map((tag) => tag[1]);

  const data = {
    labels,
    datasets: [
      {
        label: "Mentions",
        data: counts,
        backgroundColor: "#2196f3",
      },
    ],
  };

  return <Bar data={data} />;
};

export default HashtagChart;
