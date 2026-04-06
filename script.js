const canvas = document.getElementById("graphCanvas");
const ctx = canvas.getContext("2d");

canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;
let draggingNode = null;
let isDragging = false;
let startNode = null;
let mode = "node";
let selectedNode = null;

canvas.addEventListener("mousedown", (e) => {

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    let node = getNodeAt(x, y);

    if (node !== null) {
        draggingNode = node;
        isDragging = true;
    }
});canvas.addEventListener("mousemove", (e) => {

    if (!isDragging) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    let node = graph.nodes[draggingNode];

    node.x = x;
    node.y = y;

    drawGraph();
});
canvas.addEventListener("mouseup", () => {
    isDragging = false;
    draggingNode = null;
});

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
    if (mode === "delete") {

        let node = getNodeAt(x, y);

        // NODE SİL
        if (node !== null) {

            graph.nodes.splice(node,1);

            graph.edges = graph.edges.filter(e =>
                e.from !== node && e.to !== node
            );

            // idleri yeniden düzenle
            graph.nodes.forEach((n,i)=> n.id=i);

            graph.edges.forEach(e=>{
                if(e.from>node) e.from--;
                if(e.to>node) e.to--;
            });

            drawGraph();
            return;
    }

    // EDGE SİL
    graph.edges = graph.edges.filter(e => {

        let from = graph.nodes[e.from];
        let to = graph.nodes[e.to];

        let d = distancePointToSegment(x,y,from.x,from.y,to.x,to.y);

        return d > 10;
    });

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

    // 🧹 PANELLERİ TEMİZLE
    document.getElementById("primPanel").innerHTML = "";
    document.getElementById("dijkstraPanel").innerHTML = "";
    document.getElementById("bellmanPanel").innerHTML = "";
    document.querySelector("#edgeTable tbody").innerHTML = "";

    // ⭐ PRIM TOTAL WEIGHT TEMİZLE
    document.querySelectorAll(".totalWeightBox").forEach(e => e.remove());

    // PANELLERİ GİZLE
    document.getElementById("kruskalPanel").style.display="none";
    document.getElementById("primPanel").style.display="none";
    document.getElementById("dijkstraPanel").style.display="none";
    document.getElementById("bellmanPanel").style.display="none";
    
    let alg = document.getElementById("algorithmSelect").value;

    if (alg !== "kruskal" && startNode === null) {
        alert("Lütfen başlangıç düğümü seçin.");
        return;
    }

    const panel = document.getElementById("kruskalPanel");
    panel.style.display = "none";

    if (alg === "kruskal") {

        if (graph.isDirected) {
            alert("Kruskal directed graph üzerinde çalışmaz.");
            return;
        }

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

        document.getElementById("primPanel").style.display="block";
        runPrim(startNode);
    }

    if (alg === "dijkstra") {
        document.getElementById("dijkstraPanel").style.display = "block";
        runDijkstra(startNode);
    }

    if (alg === "bellman") {
        document.getElementById("bellmanPanel").style.display = "block";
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

    div.classList.add("totalWeightBox"); // ⭐ EKLENDİ
    div.style.marginTop = "15px";
    div.style.fontWeight = "bold";
    div.innerText = "Prim MST Toplam Ağırlık: " + value;

    panel.appendChild(div);
}
function distancePointToSegment(px,py,x1,y1,x2,y2){

    let A = px - x1;
    let B = py - y1;
    let C = x2 - x1;
    let D = y2 - y1;

    let dot = A * C + B * D;
    let len_sq = C * C + D * D;
    let param = dot / len_sq;

    let xx,yy;

    if(param < 0){
        xx = x1;
        yy = y1;
    }
    else if(param > 1){
        xx = x2;
        yy = y2;
    }
    else{
        xx = x1 + param * C;
        yy = y1 + param * D;
    }

    let dx = px - xx;
    let dy = py - yy;

    return Math.sqrt(dx*dx + dy*dy);
}
function updateDijkstraTable(dist, step){

    const panel = document.getElementById("dijkstraPanel");

    let html = `<h4>Step ${step}</h4>`;

    html += "<table><tr><th>Node</th><th>Distance</th></tr>";

    for(let n in dist){
        html += `<tr><td>${n}</td><td>${dist[n]}</td></tr>`;
    }

    html += "</table>";

    panel.innerHTML += html;
}
function updateBellmanTable(dist, iteration){

    const panel = document.getElementById("bellmanPanel");

    let html = `<h4>Iteration ${iteration}</h4>`;

    html += "<table><tr><th>Node</th><th>Distance</th></tr>";

    for(let n in dist){
        html += `<tr><td>${n}</td><td>${dist[n]}</td></tr>`;
    }

    html += "</table>";

    panel.innerHTML += html;
}
window.addEventListener("resize", () => {

    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width;
    canvas.height = rect.height;

    drawGraph();   // yeniden çiz
});