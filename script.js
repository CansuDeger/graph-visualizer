const canvas = document.getElementById("graphCanvas");
const ctx = canvas.getContext("2d");

canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

let startNode = null;
let mode = "node";
let selectedNode = null;

function toggleDirected() {
    graph.isDirected = document.getElementById("directedToggle").checked;
    drawGraph();
}

function setMode(m) {
    mode = m;
    selectedNode = null;
}

canvas.addEventListener("click", (e) => {

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (mode === "node") {
        graph.addNode(x, y);
        drawGraph();
        return;
    }

    if (mode === "edge") {

        let node = getNodeAt(x, y);
        if (node === null) return;

        if (selectedNode === null) {
            selectedNode = node;
            graph.nodes[node].color = "orange";
            drawGraph();
        }
        else {

            let w = parseInt(prompt("Weight:"));

            if (isNaN(w)) {
                selectedNode = null;
                drawGraph();
                return;
            }

            // Dijkstra negatif ağırlık kontrolü
            let alg = document.getElementById("algorithmSelect").value;

            if (alg === "dijkstra" && w < 0) {
                alert("Dijkstra negatif ağırlık kabul etmez.");
                selectedNode = null;
                drawGraph();
                return;
            }

            graph.addEdge(selectedNode, node, w);
            selectedNode = null;
            drawGraph();
        }
    }

    // Başlangıç node seçimi
    if (mode === "start") {

        let node = getNodeAt(x, y);
        if (node === null) return;

        startNode = node;

        graph.nodes.forEach(n => n.color = "#2979ff");
        graph.nodes[node].color = "green";

        drawGraph();
    }
});

function getNodeAt(x, y) {
    for (let n of graph.nodes) {
        if (Math.hypot(x - n.x, y - n.y) < 25)
            return n.id;
    }
    return null;
}

function drawGraph() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let e of graph.edges) {

        let from = graph.nodes[e.from];
        let to = graph.nodes[e.to];

        ctx.strokeStyle = e.color;
        ctx.lineWidth = e.color === "#00ff88" ? 5 : 2;

        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();

        // Directed arrow
        if (graph.isDirected) {

            let angle = Math.atan2(to.y - from.y, to.x - from.x);
            let radius = 20;

            let arrowX = to.x - radius * Math.cos(angle);
            let arrowY = to.y - radius * Math.sin(angle);

            let arrowSize = 10;

            ctx.beginPath();
            ctx.moveTo(arrowX, arrowY);
            ctx.lineTo(
                arrowX - arrowSize * Math.cos(angle - Math.PI / 6),
                arrowY - arrowSize * Math.sin(angle - Math.PI / 6)
            );
            ctx.lineTo(
                arrowX - arrowSize * Math.cos(angle + Math.PI / 6),
                arrowY - arrowSize * Math.sin(angle + Math.PI / 6)
            );
            ctx.closePath();
            ctx.fillStyle = e.color;
            ctx.fill();
        }

        // weight
        let mx = (from.x + to.x) / 2;
        let my = (from.y + to.y) / 2;

        ctx.fillStyle = "black";
        ctx.fillText(e.weight, mx + 5, my - 5);
    }

    for (let n of graph.nodes) {

        ctx.fillStyle = n.color;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 20, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "white";
        ctx.fillText(n.id, n.x - 5, n.y + 2);

        if (n.distance !== undefined) {
            ctx.fillStyle = "black";
            ctx.font = "12px Arial";
            ctx.fillText(n.distance, n.x - 10, n.y + 35);
        }

        // başlangıç node çemberi
        if (n.id === startNode) {
            ctx.strokeStyle = "green";
            ctx.lineWidth = 3;
            ctx.stroke();
        }
    }
}

function resetGraph() {
    graph.reset();
    document.querySelector("#edgeTable tbody").innerHTML = "";
    startNode = null;
    drawGraph();
}

function sleep(ms = 800) {
    return new Promise(r => setTimeout(r, ms));
}

function startAlgorithm() {
   
    document.getElementById("kruskalPanel").style.display="none";
    document.getElementById("primPanel").style.display="none";
    document.getElementById("dijkstraPanel").style.display="none";
    document.getElementById("bellmanPanel").style.display="none";
    if (startNode === null) {
        alert("Lütfen başlangıç düğümü seçin.");
        return;
    }

    let alg = document.getElementById("algorithmSelect").value;
    const panel = document.getElementById("kruskalPanel");

    panel.style.display = "none";

    if (alg === "kruskal") {

        graph.isDirected = false;
        document.getElementById("directedToggle").checked = false;

        document.getElementById("kruskalPanel").style.display="block";
        runKruskal();
    }

    if (alg === "prim") {

        if (graph.isDirected) {
            alert("Prim algoritması undirected graph gerektirir.");
            return;
        }

        graph.isDirected = false;
        document.getElementById("directedToggle").checked = false;
        document.getElementById("primPanel").style.display="block";        runPrim(startNode);
    }

    if (alg === "dijkstra") {

        if (!graph.isDirected) {
            alert("Dijkstra directed graph gerektirir.");
            return;
        }

        document.getElementById("directedToggle").checked = true;

        runDijkstra(startNode);
    }

    if (alg === "bellman") {

        if (!graph.isDirected) {
            alert("Bellman-Ford directed graph gerektirir. Lütfen directed modda graph oluşturun.");
            return;
        }

        document.getElementById("directedToggle").checked = true;

        runBellmanFord(startNode);
    }
}

function updateEdgeTable(edges, currentIndex, resultMap) {

    const tbody = document.querySelector("#edgeTable tbody");
    tbody.innerHTML = "";

    edges.forEach((e, i) => {

        let row = document.createElement("tr");

        if (i === currentIndex)
            row.style.background = "orange";

        let status = "";

        if (resultMap.has(i))
            status = resultMap.get(i) ? "✅" : "❌";

        row.innerHTML = `
            <td>${e.from}</td>
            <td>${e.to}</td>
            <td>${e.weight}</td>
            <td>${status}</td>
        `;

        tbody.appendChild(row);
    });
}

function showTotalWeight(value){
    const panel = document.querySelector(".rightPanel");

    const div = document.createElement("div");
    div.style.marginTop = "15px";
    div.style.fontWeight = "bold";
    div.innerText = "Prim MST Toplam Ağırlık: " + value;

    panel.appendChild(div);
}