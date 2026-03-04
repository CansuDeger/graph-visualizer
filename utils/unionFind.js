class UnionFind{
    constructor(size){
        this.parent=Array(size).fill(0).map((_,i)=>i);
        this.rank=Array(size).fill(0);
    }

    find(x){
        if(this.parent[x]!==x)
            this.parent[x]=this.find(this.parent[x]);
        return this.parent[x];
    }

    union(x,y){
        let rx=this.find(x);
        let ry=this.find(y);
        if(rx===ry) return false;

        if(this.rank[rx]<this.rank[ry])
            this.parent[rx]=ry;
        else if(this.rank[rx]>this.rank[ry])
            this.parent[ry]=rx;
        else{
            this.parent[ry]=rx;
            this.rank[rx]++;
        }
        return true;
    }
}