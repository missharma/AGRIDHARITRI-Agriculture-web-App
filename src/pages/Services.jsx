import React, { useState } from 'react';
import axios from 'axios';

const Services = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchType, setSearchType] = useState("crop");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const backendURL = window.location.hostname.includes("localhost")
    ? "http://localhost:5000"
    : "https://agridharitri-production.up.railway.app";

  const performSearch = async () => {
    if (!searchQuery.trim()) {
      alert("Please enter a search term.");
      return;
    }

    setHasSearched(true);
    setError("");
    setIsLoading(true);

    try {
      const response = await axios.post(`${backendURL}/api/search`, {
        query: searchQuery,
        type: searchType
      });

      console.log("API Response:", response.data);

      // ✅ MAIN FIX
      setResults(response.data.data || []);

    } catch (err) {
      console.error("❌ Error fetching search results:", err);
      setError("Error fetching search results. Please try again later.");
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <section className="services-heading">
        <h1>Crop Cultivation Data</h1>
      </section>

      <section id="search-section">
        <input
          type="text"
          id="search-input"
          placeholder="Search for a crop or fertilizer..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <select
          id="search-type"
          value={searchType}
          onChange={(e) => setSearchType(e.target.value)}
        >
          <option value="crop">Crop</option>
          <option value="fertilizer">Fertilizer</option>
        </select>

        <button onClick={performSearch}>Search</button>
      </section>

      <section id="crop-details">
        {isLoading && <p>Loading data...</p>}

        {error && <p style={{ color: "red" }}>{error}</p>}

        {hasSearched && !isLoading && results.length === 0 && !error && (
          <p>No results found.</p>
        )}

        {!isLoading &&
          Array.isArray(results) &&
          results.map((crop, index) => (
            <div key={index} className="crop-card">
              {searchType === "crop" ? (
                <>
                  <h2>{crop.name}</h2>
                  <p><strong>Season:</strong> {crop.season}</p>
                  <p><strong>Temperature:</strong> {crop.temperature}</p>
                  <p><strong>Soil:</strong> {crop.soil}</p>
                  <p><strong>Land Preparation:</strong> {crop.land_preparation}</p>
                  <p><strong>Sowing:</strong> {crop.sowing}</p>
                  <p><strong>Seed Rate:</strong> {crop.seed_rate}</p>
                  <p><strong>Fertilizer:</strong> {crop.fertilizer}</p>
                  <p><strong>Irrigation:</strong> {crop.irrigation}</p>
                  <p><strong>Weed Control:</strong> {crop.weed_control}</p>
                  <p><strong>Pests & Diseases:</strong> {crop.pests_diseases}</p>
                  <p><strong>Harvesting:</strong> {crop.harvesting}</p>
                </>
              ) : (
                <>
                  <h2>Fertilizer Info</h2>
                  <p><strong>Crop:</strong> {crop.name}</p>
                  <p><strong>Fertilizer Used:</strong> {crop.fertilizer}</p>
                </>
              )}
            </div>
          ))}
      </section>
    </>
  );
};

export default Services;