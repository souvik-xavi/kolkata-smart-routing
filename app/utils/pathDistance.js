export function calculatePathDistance(path, graph) {
    let total = 0;
    for (let i = 0; i < path.length - 1; i++) {
      const road = graph[path[i]][path[i + 1]];
      total += road.d * road.t;
    }
    return total;
  }
  