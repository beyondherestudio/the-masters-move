import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html=readFileSync('index.html','utf8');
const rules=html.slice(html.indexOf('function neighbors'),html.indexOf('let positions='));
const {basicMove,emptyPosition,move}=vm.runInNewContext(rules+readFileSync('basic-ai.js','utf8')+'\n({basicMove,emptyPosition,move})');
const board=()=>emptyPosition(9);
function choice(black,white,next=1){
  const pos=board();
  for(const p of black) pos.board[p]=1;
  for(const p of white) pos.board[p]=2;
  pos.next=next;
  return basicMove([pos],()=>0);
}
assert.equal(choice([9],[0]).last,1);
assert.equal(choice([0],[9]).last,1);
assert.equal(choice([14],[5,13,23],2).last,15); // White G2 captures F2
assert.equal(choice([2,10,18],[1,9]).captures[1],2);
assert.equal(choice(Array.from({length:81},(_,i)=>i).filter(i=>i!==40&&i!==60),[]),null);
let seed=42, max=0;
const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
for(let game=0;game<30;game++){
  const history=[board()];
  for(let turn=0;turn<300;turn++){
    const cur=history.at(-1),color=cur.next||1;
    const next=basicMove(history,random);
    if(!next && cur.passed) break;
    if(next) assert.deepEqual(next,move(cur,history.at(-2),next.last,color));
    history.push({...next||{...cur,passed:true},next:3-color});
  }
  assert.ok(history.length<=300,'failed to reach two passes');
  max=Math.max(max,history.length);
}
console.log('Tactics and 30 automated practice games passed. Longest game:',max);
