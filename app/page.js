"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { realKolkataEdges, realKolkataPoints } from "./data/realKolkataPoints";

const CityMap = dynamic(() => import("./components/CityMap"), {
  ssr: false,
  loading: () => <div style={{
    width: '100%',
    maxWidth: '900px',
    height: '600px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f5f5f5',
    borderRadius: '8px'
  }}>Loading map...</div>
});
import { dijkstraTraffic } from "./algorithms/dijkstraTraffic";
import { aStar } from "./algorithms/aStarTraffic";
import { calculatePathDistance } from "./utils/pathDistance";
import { calculateTime } from "./utils/timeCalculator";

export default function Page() {
  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);
  const [waypoints, setWaypoints] = useState([]); // Intermediate stops
  const [algorithm, setAlgorithm] = useState("dijkstra");
  const [activeEdges, setActiveEdges] = useState([]);
  const [stats, setStats] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [searchMode, setSearchMode] = useState(null); // 'start', 'end', or 'waypoint'
  const [routePath, setRoutePath] = useState([]); // Track nodes in the route

  const locations = Object.keys(realKolkataPoints).sort();

  function handleNodeSelect(node) {
    if (!start) {
      setStart(node);
    } else if (start && node !== start && !end) {
      setEnd(node);
    } else if (start && end) {
      // If both start and end are set, add as waypoint (only via search box, not map click)
      // Map clicks are disabled when start and end are already set
    }
  }

  useEffect(()=>{
    if (end) {
      findRoute()
    }
  },[end, waypoints, algorithm])

  async function findRoute() {
    if (!start || !end) return;

    setActiveEdges([]);
    setStats(null);
    setRoutePath([]);

    // Build the complete journey: start -> waypoint1 -> waypoint2 -> ... -> end
    const stops = [start, ...waypoints, end];
    const completePath = [];
    let totalDistance = 0;

    // Find route between each consecutive pair of stops
    for (let i = 0; i < stops.length - 1; i++) {
      const from = stops[i];
      const to = stops[i + 1];

      const previous =
        algorithm === "astar"
          ? aStar(realKolkataEdges, from, to)
          : dijkstraTraffic(realKolkataEdges, from, to);

      // Reconstruct path segment
      const segmentPath = [];
      let current = to;

      while (current && current !== from) {
        segmentPath.unshift(current);
        current = previous[current];
      }

      if (current !== from) {
        alert(`No valid route found between ${from} and ${to}`);
        return;
      }

      // Add segment to complete path (avoid duplicating waypoint nodes)
      if (i === 0) {
        segmentPath.unshift(from);
      }

      completePath.push(...segmentPath);
    }

    // Set the complete route path for highlighting
    setRoutePath(completePath);

    // Animate full route
    for (let i = 0; i < completePath.length - 1; i++) {
      await new Promise(r => setTimeout(r, 300));
      setActiveEdges(prev => [
        ...prev,
        { from: completePath[i], to: completePath[i + 1] }
      ]);
    }

    // Distance & time
    const distance = calculatePathDistance(completePath, realKolkataEdges);
    const time = calculateTime(distance);

    setStats({
      distance,
      walking: time.walking,
      car: time.car
    });
  }

  function reset() {
    setStart(null);
    setEnd(null);
    setWaypoints([]);
    setActiveEdges([]);
    setStats(null);
    setRoutePath([]);
  }

  function removeWaypoint(index) {
    setWaypoints(waypoints.filter((_, i) => i !== index));
  }

  const filteredLocations = searchQuery
    ? locations.filter(loc =>
        loc.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleSearchSelect = (location) => {
    if (searchMode === 'start') {
      setStart(location);
    } else if (searchMode === 'end') {
      setEnd(location);
    } else if (searchMode === 'waypoint') {
      if (location !== start && location !== end && !waypoints.includes(location)) {
        setWaypoints([...waypoints, location]);
      }
    }
    setSearchQuery("");
    setShowResults(false);
    setSearchMode(null);
  };

  return (
    <main className="layout">
      <header className="header">
        <div>
          <h1>Kolkata Smart Route Planner</h1>
          <p>Traffic-aware navigation using A* and Dijkstra algorithms</p>
        </div>
      </header>

      <div className="layout-row">
        <section className="map-section">
          <CityMap
            start={start}
            end={end}
            waypoints={waypoints}
            activeEdges={activeEdges}
            routePath={routePath}
            onSelect={handleNodeSelect}
          />
        </section>

        <section className="panel">
          {/* Location Selection */}
          <div className="control-group">
            <label className="control-label">Select Locations</label>

            <div className="search-box">
              <span className="search-icon">📍</span>
              <input
                type="text"
                className="search-input"
                placeholder={start || "Choose starting point..."}
                value={searchMode === 'start' ? searchQuery : ""}
                onFocus={() => {
                  setSearchMode('start');
                  setShowResults(true);
                }}
                onChange={(e) => setSearchQuery(e.target.value)}
                onBlur={() => setTimeout(() => setShowResults(false), 200)}
              />
              {showResults && searchMode === 'start' && (
                <div className="search-results">
                  {filteredLocations.length > 0 ? (
                    filteredLocations.map(loc => (
                      <div
                        key={loc}
                        className="search-result-item"
                        onClick={() => handleSearchSelect(loc)}
                      >
                        📍 {loc}
                      </div>
                    ))
                  ) : (
                    <div className="search-result-item">No results found</div>
                  )}
                </div>
              )}
            </div>

            <div className="search-box">
              <span className="search-icon">🎯</span>
              <input
                type="text"
                className="search-input"
                placeholder={end || "Choose destination..."}
                value={searchMode === 'end' ? searchQuery : ""}
                onFocus={() => {
                  setSearchMode('end');
                  setShowResults(true);
                }}
                onChange={(e) => setSearchQuery(e.target.value)}
                onBlur={() => setTimeout(() => setShowResults(false), 200)}
              />
              {showResults && searchMode === 'end' && (
                <div className="search-results">
                  {filteredLocations.length > 0 ? (
                    filteredLocations.map(loc => (
                      <div
                        key={loc}
                        className="search-result-item"
                        onClick={() => handleSearchSelect(loc)}
                      >
                        🎯 {loc}
                      </div>
                    ))
                  ) : (
                    <div className="search-result-item">No results found</div>
                  )}
                </div>
              )}
            </div>

            {/* Waypoints Section */}
            {waypoints.length > 0 && (
              <div style={{ marginTop: '12px' }}>
                <label className="control-label" style={{ marginBottom: '8px', display: 'block' }}>
                  Waypoints ({waypoints.length})
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {waypoints.map((waypoint, index) => (
                    <div
                      key={index}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '8px 12px',
                        background: '#fff3e0',
                        border: '1px solid #ffb74d',
                        borderRadius: '6px',
                        fontSize: '14px'
                      }}
                    >
                      <span>🔸 {waypoint}</span>
                      <button
                        onClick={() => removeWaypoint(index)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '4px 8px',
                          fontSize: '16px',
                          color: '#ff6b6b'
                        }}
                        title="Remove waypoint"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add Waypoint Button */}
            {start && end && (
              <div className="search-box" style={{ marginTop: '12px' }}>
                <span className="search-icon">🔸</span>
                <input
                  type="text"
                  className="search-input"
                  placeholder="Add waypoint (optional)..."
                  value={searchMode === 'waypoint' ? searchQuery : ""}
                  onFocus={() => {
                    setSearchMode('waypoint');
                    setShowResults(true);
                  }}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onBlur={() => setTimeout(() => setShowResults(false), 200)}
                />
                {showResults && searchMode === 'waypoint' && (
                  <div className="search-results">
                    {filteredLocations.length > 0 ? (
                      filteredLocations
                        .filter(loc => loc !== start && loc !== end && !waypoints.includes(loc))
                        .map(loc => (
                          <div
                            key={loc}
                            className="search-result-item"
                            onClick={() => handleSearchSelect(loc)}
                          >
                            🔸 {loc}
                          </div>
                        ))
                    ) : (
                      <div className="search-result-item">No results found</div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Algorithm Selection */}
          <div className="control-group">
            <label className="control-label">Algorithm</label>
            <select
              value={algorithm}
              onChange={e => setAlgorithm(e.target.value)}
            >
              <option value="dijkstra">Dijkstra Algorithm</option>
              <option value="astar">A* Algorithm</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="controls">
            <button className="primary" onClick={findRoute} disabled={!start || !end}>
              🚀 Find Best Route
            </button>
            <button className="secondary" onClick={reset}>
              🔄 Reset
            </button>
          </div>

          {/* Route Stats */}
          {stats && (
            <div>
              <label className="control-label">Route Information</label>
              <div className="stats-grid">
                <div className="card">
                  <h4>📏 Distance</h4>
                  <p>{stats.distance.toFixed(2)} km</p>
                </div>

                <div className="card">
                  <h4>🚶 Walking</h4>
                  <p>{stats.walking} min</p>
                </div>

                <div className="card">
                  <h4>🚗 By Car</h4>
                  <p>{stats.car} min</p>
                </div>
              </div>
            </div>
          )}

          {/* Instructions */}
          {!start && !end && (
            <div className="route-info">
              <h3>How to use</h3>
              <p style={{margin: 0, fontSize: '14px', lineHeight: '1.6', color: '#5f6368'}}>
                1. Search or click on the map to select start point<br/>
                2. Search or click on the map to select end point<br/>
                3. (Optional) Add waypoints to visit in order<br/>
                4. Choose your preferred algorithm<br/>
                5. Click "Find Best Route" to see the optimal path
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
