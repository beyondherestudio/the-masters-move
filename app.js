let size=9;
const step=50;
const coord = i => 50+i*step;
const byId = id => document.getElementById(id);
const language=byId('language');
const languageKey=document.documentElement.dataset?.languageKey || 'tmm.language';
let locale='th', warning='';
try {
  const saved=localStorage.getItem(languageKey);
  if(Object.hasOwn(messages,saved)) locale=saved;
} catch {} // Storage is optional in private browsing.
// A shared link overrides the saved preference for this visit only.
if(typeof location!=='undefined'){
  const requested=new URLSearchParams(location.search).get('lang');
  const code=requested==='zh'?'zh-Hans':requested;
  if(Object.hasOwn(messages,code)) locale=code;
}
function t(key,...args){
  if(key==="board") args=[size];
  return messages[locale][key].replace(/\{(\d+)\}/g,(_,i)=>args[i]);
}
function translate(){
  language.value=locale;
  document.documentElement.lang=locale;
  document.title="The Master's Move · "+t('practice');
  for(const node of document.querySelectorAll('[data-t]')) node.textContent=t(node.dataset.t);
  for(const node of document.querySelectorAll('[data-label]')) node.setAttribute('aria-label',t(node.dataset.label));
  byId('unit').textContent=t(mode.value==='ca'?'perBlock':'periods');
  render(true);
}
language.onchange=()=>{
  locale=language.value;
  try {
    const url=new URL(location.href);
    if(url.searchParams.has('lang')){
      url.searchParams.set('lang',locale==='zh-Hans'?'zh':locale);
      history.replaceState(history.state,'',url);
    }
  } catch {} // Local file previews may restrict history changes.
  try { localStorage.setItem(languageKey,locale); } catch {}
  translate();
};
const letters = 'ABCDEFGHJKLMNOPQRST';
let positions=[emptyPosition()], cursor=0;

let rule='jp', komi=5.5;
function settingsValid(){
  if(cursor) return true;
  const input=byId('komi');
  if(input.value!==undefined){
    if(!input.reportValidity()) return false;
    komi=Number(input.value);
  }
  return true;
}
function drawScore(position){
  const {dead,final}=position;
  byId('summary').hidden=!dead;
  byId('review').hidden=!dead || !!final;
  byId('marks').innerHTML='';
  byId('tools').hidden=!dead || !!final;
  if(!dead) return;
  const mode=!!position.sekiMode;
  byId('sekiMode').hidden=rule!=='jp';
  byId('sekiMode').ariaPressed=String(mode);
  byId('deadMode').ariaPressed=String(!mode);
  byId('sekiHint').textContent=mode
    ? t('sekiHint')
    : t('deadHint');
  const {area,owner,extra,totals,removed,diff}=score(position,rule,komi);
  const result=diff===0?t('draw'):t('win',side(diff>0?0:1),Math.abs(diff));
  byId('marks').innerHTML=owner.map((color,p)=>{
    const x=coord(p%size),y=coord(Math.floor(p/size));
    if(position.seki.has(p)) return `<circle cx="${x}" cy="${y}" r="12" stroke="#064863" stroke-width="7" fill="none"/><circle class="seki" cx="${x}" cy="${y}" r="12" stroke="#6ce8ff" stroke-width="4" fill="none"/>`;
    if(dead.has(p)) return `<path d="M${x-11} ${y-11}l22 22m0 -22l-22 22" stroke="#e94929" stroke-width="5"/>`;
    if(!color) return '';
    return `<rect x="${x-6}" y="${y-6}" width="12" height="12" fill="${color===1?'#111':'#fff'}" stroke="#58361a"/>`;
  }).join('');
  byId('method').textContent=rule==='jp'?t('prisoners'):t('live');
  byId('rows').innerHTML=[1,2].map(c=>
    `<tr><th>${side(c-1)}</th><td>${area[c]}</td><td>${extra[c]}</td><td>${c===2?komi:0}</td><td>${totals[c]}</td></tr>`
  ).join('');
  byId('breakdown').textContent=t('breakdown',area[0],removed[1],removed[2]);
  if(position.seki.size) byId('breakdown').textContent+=' · '+t('sekiCount',position.seki.size);
  byId('result').textContent=t(final?'final':'estimate')+' · '+result;
}

function setSize(width){
  if(width===size) return;
  size=width;
  drawBoard();
}
function drawBoard(){
  const edge=coord(size-1), extent=edge+50;
  byId('goban').setAttribute?.('viewBox',`0 0 ${extent} ${extent}`);
  const mid=(size-1)/2, offset=size===9?2:3;
  const stars=size===19?[offset,mid,size-1-offset]:[offset,size-1-offset];
  let grid='', targets='';
  for(let i=0;i<size;i++){
    const x=coord(i);
    grid += `<path d="M50 ${x}H${edge} M${x} 50V${edge}" stroke="#563211" stroke-width="1.4"/>
    <g font-size="${size===9?16:size===13?20:25}" text-anchor="middle" fill="#57361b"><text x="${x}" y="27">${letters[i]}</text><text x="20" y="${x+(size===19?8:5)}">${i+1}</text></g>`;
    for(let j=0;j<size;j++){
      const y=coord(j), name=letters[i]+(j+1);
      if((stars.includes(i)&&stars.includes(j))||(i===mid&&j===mid))
        grid+=`<circle cx="${x}" cy="${y}" r="4" fill="#46260e"/>`;
      targets+=`<rect class="hit" tabindex="0" role="button" aria-label="${name}" x="${x-step/2}" y="${y-step/2}" width="${step}" height="${step}" data-point="${i+j*size}"/>`;
    }
  }
  byId('grid').innerHTML=grid;
  byId('targets').innerHTML=targets;
}
const match=byId('match');
let running=false, scheduled=null, pendingPosition=null;
function computerTurn(){
  if(!running || imported || original || browsing) return false;
  const pos=positions[cursor];
  if(pos.dead || pos.ended || pos.final) return false;
  return match.value==='watch' || Number(match.value)===(pos.next||1);
}
function updateMatch(){
  const setup=!!match.value && !running && !imported && !original;
  const auto=computerTurn();
  match.disabled=!!(running || cursor || clock || imported || original || browsing);
  byId('begin').hidden=!setup || timed();
  byId('aiHint').hidden=!match.value || !!imported || !!original;
  byId('aiHint').textContent=auto?t('thinking',side((positions[cursor].next||1)-1)):t('aiHint');
  if(setup || auto) byId('pass').disabled=byId('resign').disabled=true;
  // A language change redraws the same turn; do not restart the AI delay.
  if(scheduled!==null && (!auto || pendingPosition!==positions[cursor])){
    clearTimeout(scheduled);
    scheduled=pendingPosition=null;
  }
  if(!running || imported || original) return;
  byId('clearBoard').disabled=false;
  mode.disabled=byId('rule').disabled=byId('komi').disabled=true;
  if(!browsing){
    byId('undo').disabled=!!clock || match.value==='watch' || cursor<=(match.value==='1'?1:0);
    byId('redo').disabled=!!clock || cursor===positions.length-1 || auto;
  }
  if(auto && scheduled===null){
    pendingPosition=positions[cursor];
    scheduled=setTimeout(()=>{
      scheduled=pendingPosition=null;
      if(!computerTurn() || (clock && !refreshClock())) return;
      const next=basicMove(positions.slice(0,cursor+1));
      if(next) record(next);
      else pass();
    },match.value==='watch'?380:500);
  }
}
match.onchange=()=>{positions.length=1;render()};
byId('begin').onclick=()=>{
  if(!match.value || running || timed() || !settingsValid()) return;
  running=true;
  render();
};
function stepMatch(direction){
  if(browsing || imported){seek(cursor+direction);return}
  cursor+=direction;
  if(running){
    const pos=positions[cursor];
    if(!pos.ended && !pos.dead && Number(match.value)===(pos.next||1)
        && cursor+direction>=0 && cursor+direction<positions.length) cursor+=direction;
  }
  render();
}

let clock=null, timer=null;
const mode=byId('mode');
const timed=()=>mode.value && mode.value!=='none';
function configure(){
  const ca=mode.value==='ca', overtime=ca || mode.value==='jp';
  byId('setup').hidden=!timed();
  byId('minutes').min=overtime?'0':'1';
  if(!overtime && Number(byId('minutes').value)===0) byId('minutes').value='5';
  byId('periodLabel').hidden=byId('period').disabled=!overtime;
  byId('quotaLabel').hidden=byId('quota').disabled=!overtime;
  byId('incLabel').hidden=byId('increment').disabled=mode.value!=='fischer';
  byId('unit').textContent=ca?t('perBlock'):t('periods');
  byId('period').value=ca?'300':'30';
  byId('quota').value=ca?'25':'5';
  positions.length=1;
  render();
}
function showClocks(){
  byId('clocks').hidden=!clock;
  if(!clock) return;
  const c=clock.config;
  clock.players.forEach((player,i)=>{
    const overtime=!player.main && (c.mode==='jp'||c.mode==='ca');
    const ms=overtime?player.remaining:player.main;
    const seconds=Math.ceil(ms/1000);
    const face=byId('clock'+i);
    const active=clock.active===i && !clock.paused && clock.expired===null;
    face.className=active?(seconds<=10?'running urgent':'running'):'';
    byId('time'+i).textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
    let phase=c.mode==='fischer'?t('bonus',c.increment/1000):t('totalTime');
    if(c.mode==='jp'||c.mode==='ca'){
      const units=t(c.mode==='jp'?'periodUnits':'moveUnits',player.left);
      phase=overtime?t('remaining',units):t('mainTime',units,c.period/1000);
    }
    byId('phase'+i).textContent=clock.expired===i?t('expired'):phase;
  });
}
function stopTimer(){
  if(timer!==null) clearInterval(timer);
  timer=null;
}
function refreshClock(){
  if(!clock) return true;
  if(clock.tick(performance.now())){
    showClocks();
    return true;
  }
  stopTimer();
  const loser=clock.expired;
  positions[cursor]={...positions[cursor],ended:{reason:'timeout',loser}};
  render();
  return false;
}
mode.onchange=configure;
byId('setup').onsubmit=e=>{
  e.preventDefault();
  if(clock || cursor || !timed() || !settingsValid()) return;
  running=!!match.value;
  const sec=id=>Number(byId(id).value)*1000;
  clock=new MatchClock({mode:mode.value,main:sec('minutes')*60,period:sec('period'),
    quota:Number(byId('quota').value),increment:sec('increment')},performance.now());
  positions.length=1;
  byId('setup').hidden=true;
  timer=setInterval(refreshClock,100);
  render();
};

// A resignation is a terminal event, not a move. A pass counts as one move.
let browsing=false;
// Keep the source line untouched while working on a separate branch.
let imported=null, original=null, loading=false;
function showRecord(){
  const locked=!canReview(), readOnly=!!imported;
  byId('openFile').disabled=locked || loading || computerTurn();
  byId('saveFile').disabled=!imported && positions.length===1 && !original && !positions[0].ended;
  byId('fork').hidden=!!original;
  byId('fork').disabled=locked || (!imported && positions.length===1 && !positions[0].ended);
  byId('restore').hidden=!original;
  byId('saveFile').textContent=t(readOnly?'saveSource':original?'saveCopy':'saveFile');
  byId('fileInfo').textContent=readOnly?[t('source'),imported.rules,imported.result,imported.branches?t('mainLine'):''].filter(Boolean).join(' · ')
    :original?t('copyInfo',original.at):'';
  byId('comment').textContent=positions[cursor].comment||'';
  if(readOnly || original){
    mode.disabled=byId('rule').disabled=byId('komi').disabled=true;
    byId('clearBoard').disabled=false;
  }
  if(readOnly){
    byId('pass').disabled=byId('resign').disabled=true;
    byId('turn').textContent=t('viewing',cursor,lastMove());
  }
}
function loadLine(list,at,source,r,k){
  setSize(Math.sqrt(list[0].board.length));
  stopTimer();
  clock=null;
  mode.value='none';
  byId('setup').hidden=true;
  rule=byId('rule').value=r;
  komi=k;
  byId('komi').value=String(k);
  imported=source;
  positions=list;
  seek(at);
}
byId('openFile').onclick=()=>byId('file').click();
byId('file').onchange=async e=>{
  const file=e.target.files[0];
  e.target.value='';
  if(!file || loading || !canReview()) return;
  loading=true;
  byId("openFile").disabled=true;
  byId('fileError').textContent='';
  try{
    if(file.size>2*1024*1024) throw Error('large');
    const data=readSGF((await file.text()).replace(/\r\n?/g,'\n'));
    if(!canReview() || ((positions.length>1 || imported || original || clock) && !confirm(t('replace')))) return;
    original=null;
    running=false;
    match.value='';
    loadLine(data.list,data.list.length-1,{...data,file},data.rule,data.komi);
  }catch(err){
    const [key,n]=err.message.split(' ');
    byId('fileError').textContent=t(['large','badMove','badSize'].includes(key)?key:'badFile',n);
  }finally{loading=false;showRecord()}
};
byId('saveFile').onclick=()=>{
  const file=imported?.file || new Blob([writeSGF(browsing?positions:positions.slice(0,cursor+1),rule,komi)],{type:'application/x-go-sgf'});
  const link=document.createElement('a');
  link.href=URL.createObjectURL(file);
  link.download='masters-move-'+(original?'copy-':imported?'original-':'')+Date.now()+'.sgf';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),60000);
};
byId('fork').onclick=()=>{
  if(!canReview() || original) return;
  const at=Math.min(cursor,lastMove());
  original={positions,cursor,browsing,imported,at,rule,komi,clock,mode:mode.value,match:match.value,running};
  running=false;
  match.value='';
  const copy=structuredClone(positions.slice(0,at+1));
  const end=copy.at(-1);
  for(const key of ['ended','dead','neutral','seki','sekiMode','final']) delete end[key];
  loadLine(copy,at,null,rule,komi);
};
byId('restore').onclick=()=>{
  if(!original || !confirm(t('discard'))) return;
  const src=original;
  original=null;
  loadLine(src.positions,src.cursor,src.imported,src.rule,src.komi);
  // Undo and read-only review may point at the same move.
  browsing=src.browsing;
  running=src.running;
  match.value=src.match;
  clock=src.clock;
  mode.value=src.mode;
  render();
};

function lastMove(){
  const last=positions.length-1;
  return last-(positions[last].ended?.reason==='resigned'?1:0);
}
function canReview(){
  const end=positions[positions.length-1];
  return !clock || !!end.ended || !!end.final;
}
function seek(index){
  if(!canReview()) return;
  cursor=index;
  browsing=cursor<positions.length-1;
  render();
}
byId('moveNumber').onfocus=e=>e.target.select();
byId('jump').onsubmit=e=>{
  e.preventDefault();
  if(!canReview()) return;
  const raw=byId('moveNumber').value.trim();
  if(!/^[0-9]+$/.test(raw) || Number(raw)>lastMove()){
    byId('jumpError').textContent=t('range',lastMove());
    return;
  }
  seek(Number(raw));
};
byId('latest').onclick=()=>seek(positions.length-1);
function renderJump(){
  const locked=!canReview(), max=lastMove(), n=Math.min(cursor,max);
  byId('jumpError').textContent='';
  byId('moveNumber').value=String(n);
  byId('moveNumber').disabled=byId('jumpOK').disabled=locked || positions.length===1;
  byId('latest').disabled=locked || cursor===positions.length-1;
  byId('jumpHint').textContent=locked ? t('afterGame') : t('viewing',n,max)+' · 0 = '+t('initial');
  if(browsing){
    byId('turn').textContent=n?t('viewing',n,max):t('initial');
    byId('clocks').hidden=true;
    byId('pass').disabled=byId('resign').disabled=true;
    byId('clearBoard').disabled=false;
    byId('undo').disabled=!cursor;
    byId('redo').disabled=false;
    mode.disabled=byId('rule').disabled=byId('komi').disabled=true;
  }
}
function render(keepWarning=false){
  if(!keepWarning) warning='';
  const current=positions[cursor];
  const {board,captures,last,passed,ended,dead,final}=current;
  const waiting=(timed() && !clock) || (match.value && !running);
  mode.disabled=byId('rule').disabled=byId('komi').disabled=cursor>0 || !!clock;
  showClocks();
  drawScore(current);
  byId('pass').disabled=byId('resign').disabled=Boolean(ended || dead || waiting);
  byId('notice').textContent=ended ? t(ended.reason,side(ended.loser),side(1-ended.loser))
    : warning ? t(warning) : passed && !dead ? t('passed',side((current.played||1)-1)) : '';
  byId('captures').textContent=t('captures',captures[1],captures[2]);
  byId('stones').innerHTML=board.map((stone,point)=>{
    if(!stone) return '';
    const x=coord(point%size), y=coord(Math.floor(point/size));
    const color=stone===2?'white':'black';
    return `<g transform="translate(${x} ${y})"><circle cy="2" r="23" fill="#3215"/><circle r="23" fill="url(#${color})"/>${point===last?'<circle r="9" stroke="#dc633d" stroke-width="4" fill="none"/>':''}</g>`;
  }).join('');
  byId('turn').textContent=waiting ? (timed()?t('waiting'):t('begin')) : dead && !final ? t('review') : ended || final ? t('end') : t('turn',cursor+1,side((positions[cursor].next||1)-1));
  byId('undo').disabled=!!clock || !cursor;
  byId('clearBoard').disabled=!cursor && !clock;
  byId('redo').disabled=!!clock || cursor===positions.length-1;
  renderJump();
  byId("boardName").textContent=t("board");
  showRecord();
  updateMatch();
}
function side(turn){
  return t(turn%2?'white':'black');
}
function record(next){
  if(clock){
    const now=performance.now();
    if(next.ended) clock.pause(now);
    else clock.finishTurn(now);
    if(clock.expired!==null){ refreshClock(); return; }
    if(next.dead || next.ended){
      clock.pause(now);
      stopTimer();
    }
  }
  positions.length=cursor+1;
  positions.push(next);
  cursor++;
  render();
}
function pass(){
  if(browsing || imported) return;
  const current=positions[cursor];
  if(current.ended || current.dead || !settingsValid()) return;
  record(passPosition(current));
}
function resign(){
  if(browsing || imported) return;
  const current=positions[cursor];
  if(current.ended || current.dead || !settingsValid() || !confirm(t('resignAsk',side((positions[cursor].next||1)-1)))) return;
  record({...current,ended:{reason:'resigned',loser:(current.next||1)-1}});
}
function play(event){
  if(computerTurn() || (match.value && !running)) return;
  if(browsing || imported) return;
  if(timed() && !clock){warning='startHint';byId('notice').textContent=t(warning);return}
  if(clock && !clock.paused && !refreshClock()) return;
  const current=positions[cursor];
  if(current.ended || current.final || !settingsValid()) return;
  const point=Number(event.target.dataset.point);
  if(!Number.isInteger(point)||point<0||point>=size*size) return;
  if(current.dead){
    toggleMark(current,point,rule,komi);
    render();
    return;
  }
  const next=move(current,positions[cursor-1],point);
  if(next.error){
    warning=next.error;
    byId('notice').textContent=t(warning);
    return;
  }
  record(next);
}
drawBoard();
byId('rule').onchange=()=>{
  rule=byId('rule').value;
  komi=rule==='jp'?5.5:7.5;
  byId('komi').value=String(komi);
  positions.length=1;
  render();
};
byId('komi').oninput=()=>{positions.length=1;render()};
byId('deadMode').onclick=()=>{positions[cursor].sekiMode=false;render()};
byId('sekiMode').onclick=()=>{positions[cursor].sekiMode=rule==='jp';render()};
byId('finish').onclick=()=>{
  positions[cursor].final=true;
  render();
};
byId('resume').onclick=()=>{
  if(clock){
    clock.resume(performance.now());
    timer=setInterval(refreshClock,100);
  }
  cursor-=2;
  positions.length=cursor+1;
  render();
};
byId('pass').onclick=pass;
byId('resign').onclick=resign;
byId('targets').onclick=play;
byId('targets').onkeydown=e=>{
  if(['Enter',' '].includes(e.key)){e.preventDefault();play(e)}
};
byId('undo').onclick=()=>stepMatch(-1);
byId('redo').onclick=()=>stepMatch(1);
byId('clearBoard').onclick=()=>{
  if(confirm(t(original?'discardAll':'resetAsk'))){stopTimer();
    running=false;
    original=imported=null;
    byId('fileError').textContent='';
    browsing=false;
    clock=null;
    setSize(9);
    positions=[emptyPosition()];
    cursor=0;
    byId('setup').hidden=!timed();
    render()}
};
translate();
