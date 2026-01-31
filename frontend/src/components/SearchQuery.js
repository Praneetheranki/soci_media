import React, { useState } from "react";
import { fetchSearchResults } from "../services/api";

const SearchQuery = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    const res = await fetchSearchResults(query);
    setResults(res.data);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search query..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      {results.length > 0 && (
        <ul>
          {results.map((r, idx) => (
            <li key={idx}>{r.text}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchQuery;
