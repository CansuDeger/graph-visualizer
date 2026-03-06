async function runPrim(start = 0) {

    graph.resetColors();

    let visited = new Set();
    let pq = new PriorityQueue();
    let mstEdges = [];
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
        mstEdges.push(e);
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

   showTotalWeight(totalWeight);

    // MST EDGE LİSTESİ
    const panel = document.querySelector(".rightPanel");

    let list = document.createElement("div");
    list.innerHTML = "<h3>MST Edges</h3>";

    mstEdges.forEach(e => {

        let item = document.createElement("div");

        item.innerText =
            e.from + " → " + e.to + " (w:" + e.weight + ")";

        list.appendChild(item);
    });

    panel.appendChild(list);
}