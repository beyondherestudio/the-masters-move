// Point indices are row-major from the upper left. 0 = empty, 1 = Black, 2 = White.
// A turn produces a new position. Treat board and captures as immutable snapshots.
// The caller supplies the previous position for simple ko and an explicit color
// for SGF records that override the normal turn order.
function neighbors(p,size){
  const result=[];
  if(p%size>0) result.push(p-1);
  if(p%size<size-1) result.push(p+1);
  if(p>=size) result.push(p-size);
  if(p<size*(size-1)) result.push(p+size);
  return result;
}

function groupAt(board,start){
  const stones=new Set([start]), liberties=new Set();
  for(const p of stones){
    for(const q of neighbors(p,Math.sqrt(board.length))){
      if(!board[q]) liberties.add(q);
      else if(board[q]===board[start]) stones.add(q);
    }
  }
  return {stones,liberties};
}

function emptyPosition(width=9){
  return {board:Array(width*width).fill(0),captures:[0,0,0],last:null,next:1};
}

// Resolve enemy captures before checking the new group's liberties.
function move(current,previous,point,color=current.next){
  if(!Number.isInteger(point) || point<0 || point>=current.board.length)
    return {error:'invalidPoint'};
  if(color!==1 && color!==2) return {error:'invalidColor'};
  if(current.board[point]) return {error:'occupied'};
  const board=current.board.slice(), captures=current.captures.slice();
  board[point]=color;
  for(const q of neighbors(point,Math.sqrt(board.length))){
    if(board[q]!==3-color) continue;
    const group=groupAt(board,q);
    if(group.liberties.size===0){
      for(const p of group.stones) board[p]=0;
      captures[color]+=group.stones.size;
    }
  }
  if(!groupAt(board,point).liberties.size)
    return {error:'suicide'};
  if(previous && board.every((v,i)=>v===previous.board[i]))
    return {error:'ko'};
  return {board,captures,last:point,played:color,next:3-color};
}

// SGF may continue past consecutive passes. Only live play enters score review.
function passPosition(current,color=current.next,{review=true}={}){
  const next={board:current.board,captures:current.captures,last:null,
    played:color,next:3-color,passed:true};
  if(review && current.passed){
    next.dead=new Set();
    next.neutral=new Set();
    next.seki=new Set();
  }
  return next;
}
