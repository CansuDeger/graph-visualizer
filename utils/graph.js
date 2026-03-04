class Node {
    constructor(id,x,y){
        this.id=id;
        this.x=x;
        this.y=y;
        this.color="#2979ff";
        this.distance="∞";
    }
}

class Edge {
    constructor(from,to,weight){
        this.from=from;
        this.to=to;
        this.weight=weight;
        this.color="#888";
    }
}

class Graph{
    constructor(){
        this.nodes=[];
        this.edges=[];
        this.isDirected=true;
    }

    addNode(x,y){
        this.nodes.push(new Node(this.nodes.length,x,y));
    }

    addEdge(from,to,weight){
        this.edges.push(new Edge(from,to,weight));
        if(!this.isDirected){
            this.edges.push(new Edge(to,from,weight));
        }
    }

    reset(){
        this.nodes=[];
        this.edges=[];
    }

    resetColors(){
        this.nodes.forEach(n=>{
            n.color="#2979ff";
            n.distance="∞";
        });
        this.edges.forEach(e=>e.color="#888");
    }
}

const graph=new Graph();