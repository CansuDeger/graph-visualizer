async function runPrim(start = 0) {

    graph.resetColors();

    let visited = new Set();
    let pq = new PriorityQueue();

    let totalWeight = 0;

    visited.add(start);

    // başlangıç node'dan çıkan edge'leri kuyruğa koy
    graph.edges
        .filter(e => e.from === start)
        .forEach(e => pq.enqueue(e, e.weight));

    while (!pq.isEmpty()) {

        let { val: e } = pq.dequeue();

        // Eğer hedef node zaten ziyaret edildiyse atla
        if (visited.has(e.to)) continue;

        // MST'ye ekle
        e.color = "#00ff88";
        totalWeight += e.weight;

        visited.add(e.to);

        drawGraph();
        await sleep();

        // Yeni node'dan çıkan edge'leri kuyruğa ekle
        graph.edges
            .filter(edge => edge.from === e.to)
            .forEach(edge => {
                if (!visited.has(edge.to))
                    pq.enqueue(edge, edge.weight);
            });
    }

    alert("Prim MST Toplam Ağırlık: " + totalWeight);
}