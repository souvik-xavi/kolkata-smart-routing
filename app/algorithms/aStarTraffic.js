import { realKolkataPoints } from "../data/realKolkataPoints";
import { haversineDistance } from "../utils/coordinateConverter";

const heuristic = (a, b) => {
  const pointA = realKolkataPoints[a];
  const pointB = realKolkataPoints[b];
  return haversineDistance(pointA.lat, pointA.lon, pointB.lat, pointB.lon);
};

export function aStar(graph, start, end) {
  const open = new Set([start]);
  const g = {}, f = {}, prev = {};

  Object.keys(graph).forEach(n => {
    g[n] = Infinity;
    f[n] = Infinity;
    prev[n] = null;
  });

  g[start] = 0;
  f[start] = heuristic(start, end);

  while (open.size) {
    let cur = null;
    for (let n of open) if (!cur || f[n] < f[cur]) cur = n;
    if (cur === end) break;

    open.delete(cur);

    for (let nb in graph[cur]) {
      const road = graph[cur][nb];
      const cost = road.d * road.t;
      const temp = g[cur] + cost;

      if (temp < g[nb]) {
        prev[nb] = cur;
        g[nb] = temp;
        f[nb] = temp + heuristic(nb, end);
        open.add(nb);
      }
    }
  }

  return prev;
}
