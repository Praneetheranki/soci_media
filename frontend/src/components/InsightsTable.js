import React from "react";

const InsightTable = ({ insights }) => {
  return (
    <table border="1" cellPadding="5" style={{ marginTop: "20px", width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>Title</th>
          <th>Details / Keywords</th>
          <th>Risk / Sentiment</th>
        </tr>
      </thead>
      <tbody>
        {insights.map((insight, idx) => (
          <tr key={idx}>
            <td>{insight.title}</td>
            <td>{insight.details || (insight.keywords ? insight.keywords.join(", ") : "-")}</td>
            <td>{insight.risk || insight.sentiment || "-"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default InsightTable;
