// Run without DOM, timers, AI, or language tables.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const src=['rules.js','scoring.js','sgf.js'].map(f=>readFileSync(f,'utf8')).join('\n');
const {move,emptyPosition,passPosition,score,readSGF,writeSGF}=vm.runInNewContext(
  src+'\n({move,emptyPosition,passPosition,score,readSGF,writeSGF})');
for(const n of [9,13,19]){
  const start=emptyPosition(n);
  Object.freeze(start.board);
  Object.freeze(start.captures);
  for(const p of [-1,1.25,NaN,n*n]) assert.equal(move(start,null,p).error,'invalidPoint');
  assert.equal(move(start,null,0,3).error,'invalidColor');
  const one=move(start,null,1);
  const two=move(one,start,0);
  const three=move(two,one,n);
  assert.equal(two.board[0],2);
  assert.equal(three.board[0],0);
  assert.equal(three.captures[1],1);
  assert.equal(three.next,2);
  const pass=passPosition(three);
  const end=passPosition(pass);
  assert.equal(end.dead.size,0);
  assert.equal(pass.dead,undefined);
  assert.equal(end.next,three.next);
  assert.equal(score(end,'jp',5.5).diff,n*n-2+1-5.5);
  assert.equal(score(end,'cn',5.5).diff,n*n-5.5);
  end.final=true;
  const sgf=writeSGF([start,one,two,three,pass,end],'jp',5.5);
  const replay=readSGF(sgf);
  assert.deepEqual(replay.list.at(-1).board,end.board);
  assert.equal(replay.list.at(-1).dead,undefined);
  assert.equal(replay.result,'B+'+score(end,'jp',5.5).diff);
}
const continuation=readSGF('(;SZ[9]PL[W];W[];B[];W[cc])').list;
assert.equal(continuation.at(-1).played,2);
assert.equal(continuation.at(-1).next,1);
console.log('Headless rules, scoring and SGF replay passed');
