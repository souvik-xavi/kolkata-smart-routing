export function dijkstraTraffic(graph, start, end) {
    const dist = {}, prev = {}, visited = new Set();
  
    Object.keys(graph).forEach(n => {
      dist[n] = Infinity;
      prev[n] = null;
    });
  
    dist[start] = 0;
  
    while (true) {
      let cur = null;
      for (let n in dist) {
        if (!visited.has(n) && (cur === null || dist[n] < dist[cur])) cur = n;
      }
  
      if (!cur || cur === end) break;
      visited.add(cur);
  
      for (let nb in graph[cur]) {
        const road = graph[cur][nb];
        const cost = road.d * road.t;
        const nd = dist[cur] + cost;
        if (nd < dist[nb]) {
          dist[nb] = nd;
          prev[nb] = cur;
        }
      }
    }
  
    return prev;
  }
  