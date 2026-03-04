async function runKruskal() {

    graph.resetColors();

    let uf = new UnionFind(graph.nodes.length);
    let edges = [...graph.edges].filter(e => e.from < e.to);

    edges.sort((a, b) => a.weight - b.weight); // küçükten büyüğe

    let resultMap = new Map();
    let count = 0;

    for (let i = 0; i < edges.length; i++) {

        updateEdgeTable(edges, i, resultMap);

        let e = edges[i];

        e.color = "#ffbc36"; // kontrol edilen
        drawGraph();
        await sleep();

        if (uf.union(e.from, e.to)) {

            if (count < graph.nodes.length - 1) {
                e.color = "#00ff88"; // MST
                resultMap.set(i, true);
                count++;
            } else {
                e.color = "#ff4444"; // MST tamam ama bu edge fazla
                resultMap.set(i, false);
            }

        } else {
            e.color = "#ff4444"; // cycle
            resultMap.set(i, false);
        }

        drawGraph();
        await sleep();
    }

    updateEdgeTable(edges, -1, resultMap);
}