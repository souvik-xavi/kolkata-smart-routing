"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, useMap, Polyline, CircleMarker, Tooltip } from "react-leaflet";
import { realKolkataPoints, realKolkataEdges } from "../data/realKolkataPoints";
import "leaflet/dist/leaflet.css";

// Component to render roads/edges
function RoadLines({ activeEdges }) {
  return (
    <>
      {Object.entries(realKolkataEdges).map(([from, links]) =>
        Object.keys(links).map(to => {
          const isActive = activeEdges.some(
            e =>
              (e.from === from && e.to === to) ||
              (e.from === to && e.to === from)
          );

          const fromPoint = realKolkataPoints[from];
          const toPoint = realKolkataPoints[to];

          const positions = [
            [fromPoint.lat, fromPoint.lon],
            [toPoint.lat, toPoint.lon]
          ];

          return (
            <Polyline
              key={`${from}-${to}`}
              positions={positions}
              pathOptions={{
                color: isActive ? "#fbbc04" : "#94a3b8",
                weight: isActive ? 4 : 2.5,
                opacity: isActive ? 1 : 0.4,
                lineCap: "round"
              }}
            />
          );
        })
      )}
    </>
  );
}

// Component to render individual node
function NodeMarker({ id, coords, start, end, waypoints = [], routePath, onSelect }) {
  const isStart = id === start;
  const isEnd = id === end;
  const isWaypoint = waypoints.includes(id);
  const isInRoute = routePath.includes(id) && !isStart && !isEnd && !isWaypoint;
  const isSelected = isStart || isEnd || isWaypoint;

  let fillColor = "#4285f4"; // blue
  if (isStart) fillColor = "#34a853"; // green
  else if (isEnd) fillColor = "#ea4335"; // red
  else if (isWaypoint) fillColor = "#ff9800"; // orange for waypoints
  else if (isInRoute) fillColor = "#fbbc04"; // yellow

  const radius = isSelected ? 10 : (isInRoute ? 8 : 7);

  return (
    <CircleMarker
      center={[coords.lat, coords.lon]}
      radius={radius}
      pathOptions={{
        fillColor: fillColor,
        fillOpacity: 1,
        color: "white",
        weight: 2,
        className: `node-marker ${isStart ? "start" : ""} ${isEnd ? "end" : ""} ${isWaypoint ? "waypoint" : ""} ${isInRoute ? "route-node" : ""}`
      }}
      eventHandlers={{
        click: () => onSelect(id)
      }}
    >
      <Tooltip permanent direction="top" offset={[0, -10]} className="node-label">
        {id}
      </Tooltip>
    </CircleMarker>
  );
}

// Component to render all nodes
function NodesLayer({ start, end, waypoints, routePath, onSelect }) {
  return (
    <>
      {Object.entries(realKolkataPoints).map(([id, coords]) => (
        <NodeMarker
          key={id}
          id={id}
          coords={coords}
          start={start}
          end={end}
          waypoints={waypoints}
          routePath={routePath}
          onSelect={onSelect}
        />
      ))}
    </>
  );
}

// Zoom controls component
function ZoomControls() {
  const map = useMap();

  return (
    <div className="zoom-controls">
      <button className="zoom-btn" onClick={() => map.zoomIn()} title="Zoom In">
        +
      </button>
      <button className="zoom-btn" onClick={() => map.zoomOut()} title="Zoom Out">
        −
      </button>
      <button className="zoom-btn" onClick={() => map.setView([22.5726, 88.3639], 12)} title="Reset View">
        ⌂
      </button>
    </div>
  );
}

// Zoom indicator component
function ZoomIndicator() {
  const map = useMap();
  const [zoom, setZoom] = useState(map.getZoom());

  useEffect(() => {
    const handleZoom = () => setZoom(map.getZoom());
    map.on('zoom', handleZoom);
    return () => map.off('zoom', handleZoom);
  }, [map]);

  return (
    <div className="zoom-indicator">
      Zoom Level: {zoom.toFixed(1)}
    </div>
  );
}

export default function CityMap({ start, end, waypoints = [], activeEdges, routePath = [], onSelect }) {
  const [mapReady, setMapReady] = useState(false);

  return (
    <div className="map-container">
      <MapContainer
        center={[22.5726, 88.3639]}
        zoom={12}
        style={{ width: '100%', height: '100%', borderRadius: '8px' }}
        zoomControl={false}
        whenReady={() => setMapReady(true)}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {mapReady && (
          <>
            <RoadLines activeEdges={activeEdges} />
            <NodesLayer
              start={start}
              end={end}
              waypoints={waypoints}
              routePath={routePath}
              onSelect={onSelect}
            />
            <ZoomControls />
            <ZoomIndicator />
          </>
        )}
      </MapContainer>

      {/* Legend */}
      <div className="legend">
        <div className="legend-item">
          <span className="dot start"></span>
          Start
        </div>
        <div className="legend-item">
          <span className="dot waypoint"></span>
          Waypoint
        </div>
        <div className="legend-item">
          <span className="dot end"></span>
          End
        </div>
        <div className="legend-item">
          <span className="dot route"></span>
          Via
        </div>
      </div>
    </div>
  );
}
