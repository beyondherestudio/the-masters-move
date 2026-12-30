import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const elements={};
const by=id=>elements[id]??={};
const src=['rules','scoring','sgf','locales','app'].map(f=>readFileSync(f+'.js','utf8')).join('\n');
const ctx=vm.createContext({structuredClone,confirm:()=>true,document:{getElementById:by,documentElement:{},querySelectorAll:()=>[]}});
vm.runInContext(src,ctx);
const run=code=>vm.runInContext(code,ctx);
by('komi').reportValidity=()=>true;
const tap=id=>by(id).onclick();
const play=point=>by('targets').onclick({target:{dataset:{point}}});
const cycle=()=>{
  tap('fork');
  play(40);
  tap('restore');
};
const snapshot=()=>run('JSON.stringify({cursor,browsing,komi,positions})');
const cases=[];
function check(name,fn){
  try{fn()}catch(err){cases.push(name+' — '+err.message)}
  tap('clearBoard');
}
check('Undo then edit a copy must return to an editable position',()=>{
  [9,0,1].forEach(play);
  tap('undo');
  const before=snapshot();
  cycle();
  assert.equal(snapshot(),before);
  assert.ok(!by('pass').disabled);
  play(41);
  assert.equal(run('positions.at(-1).last'),41);
  assert.ok(by('redo').disabled);
});
check('Review then edit a copy must return to read-only review',()=>{
  [9,0,1].forEach(play);
  run('seek(2)');
  const before=snapshot();
  cycle();
  assert.equal(snapshot(),before);
  assert.ok(by('pass').disabled);
  tap('latest');
  assert.equal(run('positions.at(-1).captures[1]'),1);
});
check('Ko survives undo, redo and forking at the capturing move',()=>{
  [10,11,12,19,2,21,80,29,20].forEach(play);
  tap('undo');tap('redo');tap('fork');
  play(11);
  assert.equal(run('warning'),'ko');
  assert.equal(run('cursor'),9);
  [79,71,11].forEach(play);
  assert.equal(run('positions.at(-1).captures[2]'),1);
  tap('restore');
  assert.equal(run('cursor'),9);
  play(11);
  assert.equal(run('warning'),'ko');
});
check('Resigning before move one must save the selected komi',()=>{
  by('komi').value='1.5';
  by('komi').reportValidity=()=>true;
  by('komi').oninput();
  tap('resign');
  assert.equal(run('lastMove()'),0);
  assert.match(run('writeSGF(positions,rule,komi)'),/KM\[1\.5\]RE\[W\+R\]/);
});
assert.deepEqual(cases,[]);
console.log('Copy, review, undo, ko and resignation passed');
