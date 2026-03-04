const canvas = document.getElementById("graphCanvas");
const ctx = canvas.getContext("2d");

canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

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

            graph.addEdge(selectedNode, node, w);
            selectedNode = null;
            drawGraph();
        }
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

        // OK ÇİZ (Directed ise)
       if (graph.isDirected) {

    let angle = Math.atan2(to.y - from.y, to.x - from.x);
    let radius = 20; // node radius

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

        // Weight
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
    }
}

function resetGraph() {
    graph.reset();
    document.querySelector("#edgeTable tbody").innerHTML = "";
    drawGraph();
}

function sleep(ms = 800) {
    return new Promise(r => setTimeout(r, ms));
}

function startAlgorithm() {

    let alg = document.getElementById("algorithmSelect").value;
    const panel = document.getElementById("kruskalPanel");

    // Önce paneli gizle
    panel.style.display = "none";

    if (alg === "kruskal") {

        graph.isDirected = false;
        document.getElementById("directedToggle").checked = false;

        panel.style.display = "block"; // SADECE KRUSKAL

        runKruskal();
    }

    if (alg === "prim") {

        graph.isDirected = false;
        document.getElementById("directedToggle").checked = false;

        runPrim(0);
    }

    if (alg === "dijkstra") {

        graph.isDirected = true;
        document.getElementById("directedToggle").checked = true;

        runDijkstra(0);
    }

if (alg === "bellman") {

    if (!graph.isDirected) {
        alert("Bellman-Ford directed graph gerektirir. Lütfen directed modda graph oluşturun.");
        return;
    }

    document.getElementById("directedToggle").checked = true;
    runBellmanFord(0);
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