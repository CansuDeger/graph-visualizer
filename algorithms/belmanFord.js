async function runBellmanFord(start = 0) {

    graph.resetColors();
    const panel = document.getElementById("bellmanPanel");
    panel.innerHTML = "<h3>Relaxation Table</h3>";
    let iteration = 1;
    let dist = {};
    let prev = {};

    // Başlangıç
    graph.nodes.forEach(n => {
        dist[n.id] = Infinity;
        prev[n.id] = null;
        n.distance = "∞";
    });

    dist[start] = 0;
    graph.nodes[start].distance = 0;

    drawGraph();
    await sleep();

    // V - 1 kez relax
    for (let i = 0; i < graph.nodes.length - 1; i++) {

        let updated = false;

        for (let e of graph.edges) {

            e.color = "#ffbc36";   // kontrol edilen
            drawGraph();
            await sleep();

            if (
                dist[e.from] !== Infinity &&
                dist[e.from] + e.weight < dist[e.to]
            ) {

                dist[e.to] = dist[e.from] + e.weight;
                prev[e.to] = e.from;

                graph.nodes[e.to].distance = dist[e.to];

                e.color = "#00ff88";   // başarılı relax
                updated = true;
                updateBellmanTable(dist);
                iteration++;
            } else {
                e.color = "#888";      // değişmedi
            }

            drawGraph();
            await sleep();
        }

        // Eğer bu turda hiçbir güncelleme olmadıysa erken bitir
        if (!updated) break;
    }

    // NEGATİF CYCLE KONTROLÜ
    for (let e of graph.edges) {

        if (
            dist[e.from] !== Infinity &&
            dist[e.from] + e.weight < dist[e.to]
            
        ) {

            e.color = "red";
            drawGraph();
            alert("Negatif cycle tespit edildi!");
            return;
        }
    }
    // FINAL PATH ÇİZ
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
    alert("Bellman-Ford tamamlandı");
}