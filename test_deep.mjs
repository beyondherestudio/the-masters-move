// Independent check: expand from empty points to mark all stones with liberties.
// This does not use the engine's neighbor enumeration or chain traversal.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const source=['rules','scoring','sgf','clock'].map(f=>readFileSync(f+'.js','utf8')).join('\n');
const {move,emptyPosition,score,toggleMark,readSGF,writeSGF,passPosition,MatchClock}=
  vm.runInNewContext(source+'\n({move,emptyPosition,score,toggleMark,readSGF,writeSGF,passPosition,MatchClock})');
const edges=[[0,1],[1,2],[3,4],[4,5],[6,7],[7,8],[0,3],[3,6],[1,4],[4,7],[2,5],[5,8]];
function living(b){
  const ok=b.map(v=>v===0);
  let changed;
  do{
    changed=false;
    for(const [p,q] of edges){
      if(ok[p]===ok[q]) continue;
      const from=ok[p]?p:q,to=ok[p]?q:p;
      if(!b[from] || b[from]===b[to]){ok[to]=true;changed=true}
    }
  }while(changed);
  return ok;
}
let boards=0,trials=0;
for(let code=0;code<3**9;code++){
  const b=Array.from({length:9},(_,p)=>Math.floor(code/3**p)%3);
  if(!living(b).every(Boolean)) continue;
  boards++;
  const pos={board:Object.freeze(b),captures:Object.freeze([0,3,2])};
  for(const color of [1,2]) for(let p=0;p<9;p++){
    trials++;
    const actual=move(pos,null,p,color);
    if(b[p]){assert.equal(actual.error,'occupied');continue}
    const expected=b.slice();
    expected[p]=color;
    const ok=living(expected);
    let taken=0;
    expected.forEach((v,q)=>{if(v===3-color && !ok[q]){expected[q]=0;taken++}});
    if(!living(expected)[p]){assert.equal(actual.error,'suicide');continue}
    assert.deepEqual([...actual.board],expected);
    assert.equal(actual.captures[color],pos.captures[color]+taken);
    assert.equal(actual.captures[3-color],pos.captures[3-color]);
  }
}
console.log({boards,trials});
// Apply all eight square symmetries and both color assignments to each fixture.
let fixtures=0;
for(const n of [9,13,19]) for(const c of [1,2]) for(let s=0;s<8;s++){
  const at=(a,b)=>{
    if(s&1) [a,b]=[b,a];
    return (s&2?n-1-a:a)+n*(s&4?n-1-b:b);
  };
  function setup(own,enemy){
    const cur=emptyPosition(n);
    cur.next=c;
    for(const [x,y] of own) cur.board[at(x,y)]=c;
    for(const [x,y] of enemy) cur.board[at(x,y)]=3-c;
    return cur;
  }
  // Snapback. Taking A1 at B1 permits immediate recapture of two stones.
  const snap=setup([[0,1],[2,0]],[[0,0],[3,0],[2,1],[1,1]]);
  const take=move(snap,null,at(1,0));
  assert.equal(take.captures[c],1);
  const back=move(take,snap,at(0,0));
  assert.equal(back.captures[3-c],2);
  assert.equal(back.board[at(0,1)],c);
  const ko=setup([[1,1],[3,1],[2,0]],[[2,1],[1,2],[3,2],[2,3]]);
  const capture=move(ko,null,at(2,2));
  assert.equal(move(capture,ko,at(2,1)).error,'ko');
  const threat=move(capture,ko,at(6,6));
  const answer=move(threat,capture,at(6,7));
  assert.equal(move(answer,threat,at(2,1)).captures[3-c],1);
  // A move surrounded on all four sides captures four separate chains.
  const cross=setup([[2,0],[0,2],[4,2],[2,4],[1,1],[1,3],[3,1],[3,3]],[[2,1],[1,2],[3,2],[2,3]]);
  assert.equal(move(cross,null,at(2,2)).captures[c],4);
  const suicide=setup([[0,0]],[[0,1],[1,1],[2,0]]);
  assert.equal(move(suicide,null,at(1,0)).error,'suicide');
  fixtures+=4;
}
console.log({fixtures});
// User's seki example. Moving a group from seki to dead and back must be reversible.
const game=emptyPosition();
game.board=[...'...WBBBW. ...WB.B.W WWW.WBBBB ..WWWWWWW WWBBBBW.. BBB.BWBWW ..BBWWBBW ..BWWW.BW ..BBW.BBW'.replaceAll(' ','')].map(c=>'.BW'.indexOf(c));
game.captures[1]=1;
const end=passPosition(passPosition(game));
const mark=p=>toggleMark(end,p,'jp',5.5);
const jp=()=>score(end,'jp',5.5),cn=()=>score(end,'cn',7.5);
const initial=cn().diff;
end.sekiMode=true;
for(const p of [4,7,17]) mark(p);
assert.equal(jp().diff,-8.5);
assert.equal(cn().diff,initial);
mark(0);
assert.equal(jp().owner[1],0);
end.sekiMode=false;
mark(4);
assert.equal(end.neutral.size,0);
assert.equal(jp().extra[2],9);
end.sekiMode=true;
mark(4);
assert.equal(jp().diff,-8.5);
assert.equal(cn().diff,initial);
assert.equal(end.dead.size,0);
assert.equal(end.board.filter(Boolean).length,58);
// Compare a large elapsed-time jump with many ticks, including exact deadlines.
for(const mode of ['none','absolute','jp','ca','fischer']){
  const config={mode,main:1000,period:500,quota:3,increment:100};
  for(const ms of [999,1000,1001,1499,1500,1501,2499,2500,2501]){
    const direct=new MatchClock(config,0), stepped=new MatchClock(config,0);
    for(let t=1;t<ms;t+=37) stepped.tick(t);
    assert.equal(direct.finishTurn(ms),stepped.finishTurn(ms));
    assert.deepEqual(direct.players,stepped.players);
    assert.equal(direct.expired,stepped.expired);
    const deadline={none:Infinity,absolute:1000,jp:2500,ca:1500,fischer:1000}[mode];
    assert.equal(direct.expired,ms>=deadline?0:null);
  }
}
const sample=String.raw`(;FF[4]SZ[19]KM[-0.5]AB[dd][pp]PL[W]C[ภาษาไทย 日本語 中文 한국어 \] \\];W[ss](;B[tt];W[];B[jj])(;B[cc]))`;
const main=readSGF(sample);
assert.ok(main.branches);
assert.equal(main.list.length,5);
const round=readSGF(writeSGF(main.list,main.rule,main.komi));
assert.deepEqual(round.list,main.list);
assert.equal(round.komi,-0.5);
for(const bad of ['PL[X]','SZ[9][19]','KM[0x10]','SZ[9];B[aa]SZ[19]','SZ[9]AB[aa]AW[aa]','SZ[9];B[aa];W[aa]']){
  assert.throws(()=>readSGF('(;'+bad+')'),undefined,bad);
}
console.log('Scoring, time boundaries and SGF checks passed');
