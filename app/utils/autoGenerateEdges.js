/**
 * Auto-generate bidirectional edges using nearest neighbors
 * nodes: { nodeName: { x, y } }
 * k: number of neighbors per node
 */
export function generateEdges(nodes, k = 3) {
    const edges = {};
    const keys = Object.keys(nodes);
  
    for (let i = 0; i < keys.length; i++) {
      const a = keys[i];
      edges[a] = {};
  
      const distances = [];
  
      for (let j = 0; j < keys.length; j++) {
        if (i === j) continue;
  
        const b = keys[j];
        const dx = nodes[a].x - nodes[b].x;
        const dy = nodes[a].y - nodes[b].y;
  
        distances.push({
          node: b,
          distance: Math.sqrt(dx * dx + dy * dy)
        });
      }
  
      distances
        .sort((a, b) => a.distance - b.distance)
        .slice(0, k)
        .forEach(({ node, distance }) => {
          const km = distance / 50; // scale to km-like value
  
          edges[a][node] = { d: km, t: 1 };
  
          // Ensure bidirectional edge
          edges[node] ??= {};
          edges[node][a] = { d: km, t: 1 };
        });
    }
  
    return edges;
  }
  