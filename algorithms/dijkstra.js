async function runDijkstra(start = 0) {

    graph.resetColors();
    const panel = document.getElementById("dijkstraPanel");
    panel.innerHTML = "<h3>Distance Table</h3>";
    let step = 1;
    document.getElementById("totalWeightBox")?.remove();

    let dist = {};
    let prev = {};
    let visited = new Set();
    let pq = new PriorityQueue();
    // Başlangıç değerleri
    graph.nodes.forEach(n => {
        dist[n.id] = Infinity;
        prev[n.id] = null;
        n.distance = "∞";
    });

    dist[start] = 0;
    graph.nodes[start].distance = 0;

    pq.enqueue(start, 0);

    while (!pq.isEmpty()) {

        let { val: current } = pq.dequeue();

        if (visited.has(current)) continue;
        visited.add(current);
        updateDijkstraTable(dist, step);
        step++;
        graph.nodes[current].color = "#ffbc36";
        drawGraph();
        await sleep();

        graph.edges
            .filter(e => e.from === current)
            .forEach(e => {

                let newDist = dist[current] + e.weight;

                e.color = "#ffbc36";
                drawGraph();

                if (newDist < dist[e.to]) {

                    dist[e.to] = newDist;
                    prev[e.to] = current;

                    graph.nodes[e.to].distance = newDist;
                    pq.enqueue(e.to, newDist);

                    e.color = "#00ff88"; // başarılı relax
                } 
                else {
                    e.color = "#ff4444"; // başarısız relax
                }

            });

        graph.nodes[current].color = "#00ff88";
        drawGraph();
        await sleep();
    }
    // FINAL SHORTEST PATH ÇİZ
    for (let node in prev) {

        let parent = prev[node];

        if (parent !== null) {

            let edge = graph.edges.find(
                e => e.from == parent && e.to == node
            );

            if (edge) {
                edge.color = "#00ff88";
            }
        }
    }

    drawGraph();
    alert("Dijkstra tamamlandı");
}