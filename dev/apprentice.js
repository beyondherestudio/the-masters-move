// Shared point scorer: 12 inputs -> 12 tanh units -> one logit per legal move.
// No position IDs, capture labels, board coordinates or Basic AI scores are inputs.
const Apprentice=(()=>{
  const D=12,H=12,N=(D+2)*H;
  const id='tmm-capture-1';
  function initial(){
    let seed=2027;
    return Array.from({length:N},()=>{
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      return (seed/4294967296-.5)*.6;
    });
  }
  function candidates(position,previous=null){
    const {board,next}=position;
    const groups=new Map();
    board.forEach((color,p)=>{
      if(!color || groups.has(p)) return;
      const group=groupAt(board,p);
      for(const q of group.stones) groups.set(q,group);
    });
    const options=[];
    board.forEach((stone,p)=>{
      if(stone || move(position,previous,p).error) return;
      const x=Array(D).fill(0);
      const adj=neighbors(p,9);
      x[0]=(4-adj.length)/2;
      const seen=new Set();
      for(const q of adj){
        if(!board[q]){x[1]+=.25;continue}
        const g=groups.get(q);
        const offset=board[q]===next?2:7;
        x[offset]+=.25;
        if(seen.has(g)) continue;
        seen.add(g);
        x[offset+1]+=.5;
        x[offset+2]=Math.max(x[offset+2],Math.min(6,g.liberties.size)/6);
        x[offset+3]+=Math.min(6,g.liberties.size)/6;
        x[offset+4]+=Math.min(5,g.stones.size)/5;
      }
      options.push({p,x});
    });
    return options;
  }
  function forward(w,{p,x}){
    const h=[];
    let z=0;
    for(let j=0;j<H;j++){
      const base=j*(D+2);
      let a=w[base+D];
      for(let k=0;k<D;k++) a+=w[base+k]*x[k];
      h[j]=Math.tanh(a);
      z+=h[j]*w[base+D+1];
    }
    return {p,x,h,z};
  }
  function choose(w,options){
    let best=null;
    for(const option of options){
      const row=forward(w,option);
      if(!best || row.z>best.z) best=row;
    }
    return best?.p??null;
  }
  // Cross entropy on the teacher's chosen legal point. Only demonstrations enter here.
  function train(weights,options,target){
    if(!options.some(o=>o.p===target)) throw Error('Invalid demonstration');
    const w=weights.slice();
    for(let step=0;step<24;step++){
      const rows=options.map(o=>forward(w,o));
      const max=Math.max(...rows.map(o=>o.z));
      const sum=rows.reduce((s,o)=>s+Math.exp(o.z-max),0);
      const grad=new Float64Array(N);
      for(const {p,x,h,z} of rows){
        const error=Math.exp(z-max)/sum-Number(p===target);
        for(let j=0;j<H;j++){
          const base=j*(D+2);
          const delta=error*w[base+D+1]*(1-h[j]*h[j]);
          for(let k=0;k<D;k++) grad[base+k]+=delta*x[k];
          grad[base+D]+=delta;
          grad[base+D+1]+=error*h[j];
        }
      }
      for(let k=0;k<N;k++) w[k]-=.045*grad[k];
    }
    return w;
  }
  function decode(raw){
    const data=JSON.parse(raw);
    if(data?.id!==id || !Array.isArray(data.weights) || data.weights.length!==N ||
       !data.weights.every(v=>Number.isFinite(v)&&Math.abs(v)<100)) throw Error('Invalid weights');
    return data.weights;
  }
  const encode=weights=>JSON.stringify({id,weights});
  return {initial,candidates,choose,train,decode,encode};
})();
