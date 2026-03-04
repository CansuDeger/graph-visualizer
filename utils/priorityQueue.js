class PriorityQueue{
    constructor(){
        this.values=[];
    }

    enqueue(val,priority){
        this.values.push({val,priority});
        this.values.sort((a,b)=>a.priority-b.priority);
    }

    dequeue(){
        return this.values.shift();
    }

    isEmpty(){
        return this.values.length===0;
    }
}