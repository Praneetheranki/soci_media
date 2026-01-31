import React from "react";
import Dashboard from "./components/Dashboard";
import SearchQuery from "./components/SearchQuery";
import TopicAnalysis from "./components/TopicAnalysis";
import "./App.css";

function App() {
  return (
    <div>
      <Dashboard />
      <hr />
      <h2>Search Posts</h2>
      <SearchQuery />
      <hr />
      <h2>Topic Analysis</h2>
      <TopicAnalysis />
    </div>
  );
}

export default App;
