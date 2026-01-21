/**
 * Converts latitude/longitude coordinates to SVG x/y coordinates
 * for visualization on a fixed-size SVG canvas
 */

import { realKolkataPoints } from "../data/realKolkataPoints";

// SVG canvas dimensions
const SVG_WIDTH = 720;
const SVG_HEIGHT = 520;
const PADDING = 40;

// Calculate bounds of all points
const lats = Object.values(realKolkataPoints).map(p => p.lat);
const lons = Object.values(realKolkataPoints).map(p => p.lon);

const minLat = Math.min(...lats);
const maxLat = Math.max(...lats);
const minLon = Math.min(...lons);
const maxLon = Math.max(...lons);

/**
 * Convert lat/lon to SVG coordinates
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {{x: number, y: number}} SVG coordinates
 */
export function latLonToSVG(lat, lon) {
  // Normalize to 0-1 range
  const normalizedX = (lon - minLon) / (maxLon - minLon);
  const normalizedY = (lat - minLat) / (maxLat - minLat);

  // Convert to SVG coordinates (note: SVG y-axis is inverted)
  const x = PADDING + normalizedX * (SVG_WIDTH - 2 * PADDING);
  const y = SVG_HEIGHT - (PADDING + normalizedY * (SVG_HEIGHT - 2 * PADDING));

  return { x, y };
}

/**
 * Pre-computed SVG coordinates for all Kolkata points
 */
export const nodesWithSVGCoords = Object.entries(realKolkataPoints).reduce((acc, [name, coords]) => {
  acc[name] = {
    ...coords,
    ...latLonToSVG(coords.lat, coords.lon)
  };
  return acc;
}, {});

/**
 * Haversine distance formula for calculating distance between two lat/lon points
 * @param {number} lat1 - First point latitude
 * @param {number} lon1 - First point longitude
 * @param {number} lat2 - Second point latitude
 * @param {number} lon2 - Second point longitude
 * @returns {number} Distance in kilometers
 */
export function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in km

  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}
