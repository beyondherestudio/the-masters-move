import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const src=['rules','dev/apprentice','dev/capture','dev/review'].map(f=>readFileSync(f+'.js','utf8')).join('\n');
const {Apprentice:A,Capture:C,Review,move,groupAt}=vm.runInNewContext(src+'\n({Apprentice,Capture,Review,move,groupAt})');
const puzzles=[...C.lessons,...C.tests];
assert.equal(new Set(puzzles.map(q=>q.pos.board.join(''))).size,puzzles.length);
for(const q of puzzles){
  q.pos.board.forEach((s,p)=>{if(s)assert.ok(groupAt(q.pos.board,p).liberties.size)});
  const legal=q.pos.board.flatMap((_,p)=>move(q.pos,null,p).error?[]:[p]);
  assert.deepEqual([...q.options.map(o=>o.p)],[...legal]);
  assert.deepEqual([...legal.filter(p=>move(q.pos,null,p).captures[q.pos.next]>0)],[q.answer]);
}
const start=A.initial(), first=C.lessons[0];
let w=start;
const results=[C.count(C.evaluate(start))];
for(const q of C.lessons){
  const before=A.encode(w);
  const next=A.train(w,q.options,q.answer);
  assert.equal(A.encode(w),before);
  assert.notEqual(A.encode(next),before);
  assert.deepEqual(A.decode(A.encode(next)),next);
  w=next;
  results.push(C.count(C.evaluate(w)));
}
assert.ok(results.at(-1)>results[0]);
assert.deepEqual(A.initial(),start);
const bad=A.train(start,first.options,0);
assert.notDeepEqual(C.evaluate(bad),C.evaluate(A.train(start,first.options,first.answer)));
assert.throws(()=>A.train(w,first.options,14));
for(const invalid of ['null','{}','[]',A.encode([1]),A.encode(w.map(()=>Infinity)),A.encode(w.map(()=>101))])
  assert.throws(()=>A.decode(invalid));
console.log('Separate capture test, correct out of',C.tests.length,results);
const baseline=Review.assess(start), trained=Review.assess(w);
const learned=Review.record([],baseline,trained,0);
const again=Review.record(learned,trained,baseline,1);
for(const [i,q] of C.tests.entries()){
  const snap=JSON.stringify(q.pos);
  const a=Review.inspect(q.pos,q.answer);
  assert.equal(a.minimum,1);
  assert.ok(a.taken>0);
  assert.equal(Review.inspect(q.pos,trained[i].p).taken>0,trained[i].ok);
  assert.equal(JSON.stringify(q.pos),snap);
  if(!baseline[i].ok && trained[i].ok){
    assert.equal(again[i].recovered,1);
    assert.equal(again[i].relapsed,2);
    assert.equal(learned[i].misses,0);
    assert.equal(again[i].misses,1);
  }
}
assert.equal(Review.inspect(first.pos,80).minimum,null);
