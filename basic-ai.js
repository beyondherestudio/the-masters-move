// A local practice opponent. The rules engine is the sole source of legal moves.
// Return a ready-to-record position, or null for a pass.
function basicMove(history,random=Math.random){
  const current=history.at(-1), board=current.board, n=Math.sqrt(board.length);
  const us=current.next||1, them=3-us;
  const seen=new Set(history.map(p=>p.board.join('')));
  const chains=new Map();
  for(const [p,c] of board.entries()){
    if(!c || chains.has(p)) continue;
    const group=groupAt(board,p);
    for(const q of group.stones) chains.set(q,group);
  }
  let best=null, high=0;
  for(const [p,c] of board.entries()){
    if(c) continue;
    const adj=neighbors(p,n);
    if(adj.every(q=>board[q]===us)) continue;
    const next=move(current,history.at(-2),p,us);
    if(next.error || seen.has(next.board.join(''))) continue;
    const ours=groupAt(next.board,p);
    const captured=next.captures[us]-current.captures[us];
    if(ours.liberties.size===1 && !captured) continue;
    let gain=0, saved=0, pressure=0, friends=0, enemies=0;
    const touching=new Set(adj.filter(q=>board[q]).map(q=>chains.get(q)));
    for(const g of touching){
      const q=g.stones.values().next().value;
      if(board[q]===us){
        friends++;
        if(g.liberties.size===1 && ours.liberties.size>=2) saved+=g.stones.size;
        if(g.liberties.size===2 && ours.liberties.size>=3) gain+=3;
      }else{
        enemies++;
        if(g.liberties.size===2) pressure+=Math.min(5,g.stones.size);
      }
    }
    // Discount snapbacks and other moves that lose more than they take.
    if(ours.liberties.size===1){
      const reply=move(next,current,[...ours.liberties][0],them);
      if(!reply.error && ours.stones.size>=captured) continue;
    }
    const x=p%n,y=Math.floor(p/n),edge=Math.min(x,y,n-1-x,n-1-y);
    let nearUs=0,nearThem=0;
    for(let j=Math.max(0,y-2);j<=Math.min(n-1,y+2);j++){
      for(let i=Math.max(0,x-2);i<=Math.min(n-1,x+2);i++){
        if(Math.abs(i-x)+Math.abs(j-y)>2) continue;
        const color=board[i+j*n];
        if(color===us) nearUs++;
        if(color===them) nearThem++;
      }
    }
    // Prefer open third-line points early. Stop filling settled regions later.
    const open=!nearUs && !nearThem;
    if(!saved && !captured){
      if(!nearThem && !open && !gain) continue;
      if(!nearUs && nearThem>=3 && !pressure) continue;
      if(history.length>n*n && !pressure && !(friends && enemies)) continue;
      if(history.length>2*n*n) continue;
      if(open && edge===0) continue;
    }
    gain+=captured*36+saved*32+pressure*4;
    gain+=Math.min(4,ours.liberties.size)-2;
    if(open) gain+=edge===2?11:edge>=3?8:2;
    else gain+=Math.min(2,nearThem)+Math.min(2,nearUs)+2*(friends>1)+2*(enemies>1);
    if(edge===0) gain-=2;
    if(ours.liberties.size===2) gain-=2;
    if(gain<=0) continue;
    gain+=random()*1.5;
    if(gain>high){best=next;high=gain}
  }
  return best;
}
