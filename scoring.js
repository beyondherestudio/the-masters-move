// Count on a copy so that review and undo preserve the original position.
function score(position,rule,komi){
  const {dead,neutral,captures,seki}=position;
  const board=position.board.slice(), live=[0,0,0], removed=[0,0,0];
  for(const p of dead){
    removed[board[p]]++;
    board[p]=0;
  }
  const area=[0,0,0], owner=Array(board.length).fill(0), regions=[];
  for(const [p,color] of board.entries()){
    if(color){ live[color]++; continue; }
    if(regions[p]) continue;
    const region=new Set([p]), borders=new Set();
    let touchesSeki=false;
    for(const q of region){
      for(const n of neighbors(q,Math.sqrt(board.length))){
        if(board[n]){
          borders.add(board[n]);
          if(rule==='jp' && seki.has(n)) touchesSeki=true;
        }
        else region.add(n);
      }
    }
    const side=!touchesSeki && borders.size===1 && !neutral.has(p) ? [...borders][0] : 0;
    area[side]+=region.size;
    for(const n of region){regions[n]=region;owner[n]=side;}
  }
  const prisoners=[0,captures[1]+removed[2],captures[2]+removed[1]];
  const extra=rule==='jp'?prisoners:live;
  const totals=[0,area[1]+extra[1],area[2]+extra[2]+komi];
  const diff=totals[1]-totals[2];
  return {area,owner,regions,extra,totals,removed,diff};
}

function toggleMark(position,p,rule,komi){
  const {board,dead,neutral,seki}=position;
  if(board[p]){
    const target=position.sekiMode ? seki : dead;
    const restore=target.has(p);
    const boundaryChanged=target===dead || dead.has(p);
    for(const q of groupAt(board,p).stones){
      dead.delete(q);
      seki.delete(q);
      if(!restore) target.add(q);
    }
    if(boundaryChanged) neutral.clear();
  }else{
    const region=score(position,rule,komi).regions[p];
    const restore=neutral.has(p);
    for(const q of region){
      if(restore) neutral.delete(q); else neutral.add(q);
    }
  }
}
