function degreesOfSeparation(familyData, personA, personB) {
  const graph = new Map();

  function addEdge(a, b) {
    if (!graph.has(a)) graph.set(a, new Set());
    if (!graph.has(b)) graph.set(b, new Set());
    graph.get(a).add(b);
    graph.get(b).add(a);
  }

  // Step 1: Parent-child edges
  for (const [parent, children] of Object.entries(familyData)) {
    for (const child of children) {
      addEdge(parent, child);
    }
    // Step 2: Connect siblings
    for (let i = 0; i < children.length; i++) {
      for (let j = i + 1; j < children.length; j++) {
        addEdge(children[i], children[j]);
      }
    }
  }

  // Step 3: BFS
  if (!graph.has(personA) || !graph.has(personB)) return -1;

  const queue = [[personA, 0]];
  const visited = new Set([personA]);

  while (queue.length > 0) {
    const [current, distance] = queue.shift();
    if (current === personB) return distance;

    for (const neighbor of graph.get(current)) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push([neighbor, distance + 1]);
      }
    }
  }

  return -1; // no connection
}
export { degreesOfSeparation };