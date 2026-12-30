const words={
  lessonTitle:["บทเรียนที่ {0} จาก {1}", "Lesson {0} of {1}", "練習 {0} / {1}", "第 {0} 课，共 {1} 课", "수업 {0} / {1}"],
  testTitle:["ข้อสอบที่ {0} จาก {1}", "Test {0} of {1}", "テスト {0} / {1}", "第 {0} 题，共 {1} 题", "시험 {0} / {1}"],
  wrongOnly:["เฉพาะข้อที่ผิด", "Mistakes only", "誤答のみ", "仅看错题", "오답만"],
  lessonScore:["ตอบถูกในชุดบทเรียน", "Training puzzles correct", "練習の正解数", "练习答对", "수업 정답 수"],
  findMistakes:["ดูข้อที่ผิด ({0})", "Review mistakes ({0})", "誤答を見る（{0}）", "查看错题（{0}）", "오답 보기 ({0})"],
  perfect:["ถูกทุกข้อ · ดูผลสอบ", "All correct · Review test", "全問正解 · 結果を見る", "全部答对 · 查看结果", "모두 정답 · 결과 보기"],
  original:["ก่อนเดิน", "Before", "着手前", "落子前", "착수 전"],
  fact:["เปรียบเทียบ", "Compare", "比較", "对比", "비교"],
  number:["ข้อ", "No.", "問題", "题号", "문항"],
  verdict:["ผล", "Result", "結果", "结果", "결과"],
  adjacent:["หมากฝ่ายตรงข้ามที่ประชิดก่อนเดิน", "Adjacent opposing stones before play", "着手前に隣接する相手の石", "落子前相邻的对方棋子", "착수 전 인접한 상대 돌"],
  minimum:["ลมหายใจน้อยสุดของกลุ่มที่ประชิดก่อนเดิน", "Fewest liberties of adjacent opponents before play", "着手前の隣接する相手の連の最少のダメ数", "落子前相邻对方棋块的最少气数", "착수 전 인접한 상대 돌무리의 최소 활로 수"],
  taken:["จับกินได้ (เม็ด)", "Stones captured", "取れる石", "提子数", "잡은 돌 수"],
  tracking:["บันทึกตั้งแต่เริ่มใช้รุ่นนี้ในเครื่องนี้", "Tracking starts on this device with this version.", "この端末で今回から記録します。", "从此版本开始在本机记录。", "이 버전부터 이 기기에 기록합니다."],
  misses:["หลังสอนแต่ละครั้ง ตอบผิด {0} จาก {1} ครั้ง", "Wrong after {0} of {1} demonstrations", "指導後の誤答 {0} / {1} 回", "教学后答错 {0} 次，共 {1} 次", "지도 후 오답 {0} / {1}회"],
  recovered:["ล่าสุดที่เปลี่ยนจากผิดเป็นถูก หลังบทเรียน {0}", "Last wrong → right after lesson {0}", "直近の誤→正は練習 {0} の後", "最近一次由错变对在第 {0} 课后", "최근 오답 → 정답은 수업 {0} 후"],
  relapsed:["ล่าสุดที่เปลี่ยนจากถูกเป็นผิด หลังบทเรียน {0}", "Last right → wrong after lesson {0}", "直近の正→誤は練習 {0} の後", "最近一次由对变错在第 {0} 课后", "최근 정답 → 오답은 수업 {0} 후"],
  blackTurn:['ตาเดินของดำ','Black to play','黒番','黑先','흑 차례'],
  whiteTurn:['ตาเดินของขาว','White to play','白番','白先','백 차례'],
  back:['← กระดานฝึก','← Practice board','← 練習盤','← 练习棋盘','← 연습판'],
  teach:['สอนจับหมาก','Teach captures','石の取り方を教える','教吃子','돌 잡기 가르치기'],
  exam:['ดูผลทดสอบ','Review test','テスト結果','查看测试','시험 결과'],
  prompt:['อาจารย์ครับ ผมจะจับหมากได้ตรงไหนครับ? แตะจุดที่จะสาธิต แล้วกดสอน','Master, where can I capture? Tap a point, then teach me.','先生、どこに打てば取れますか？交点を選んで教えてください。','老师，下在哪里能吃子？请选择交叉点，再教我。','선생님, 어디에 두면 잡을 수 있나요? 교차점을 선택해 가르쳐 주세요.'],
  testHint:['เปรียบเทียบตาที่ศิษย์เลือกกับเฉลย โจทย์ชุดนี้ใช้วัดผลเท่านั้น','Compare the pupil’s choice with the solution. Test positions never enter training.','弟子の手と正解を比較します。テスト問題は学習に使いません。','比较弟子的选择和答案。测试题不用于训练。','제자의 선택과 정답을 비교하세요. 시험 문제는 훈련에 쓰지 않습니다.'],
  guess:['ศิษย์','Pupil','弟子','弟子','제자'],
  demo:['อาจารย์','Teacher','先生','老师','선생님'],
  solution:['เฉลย','Solution','正解','答案','정답'],
  train:['สอนตานี้','Teach this move','この手を教える','教这一步','이 수 가르치기'],
  retry:['กลับไปสอน','Return to lessons','授業に戻る','返回课堂','수업으로 돌아가기'],
  metric:['ทดสอบการจับกินในหนึ่งตา','One-move capture test','一手で取るテスト','一步吃子测试','한 수로 잡기 시험'],
  before:['ก่อนสอนครั้งล่าสุด','Before last lesson','直前の指導前','上次教学前','직전 수업 전'],
  after:['ตอนนี้','Now','現在','当前','현재'],
  scope:['วัดจากโจทย์แยก 12 ข้อเดิมทุกครั้ง คะแนนนี้บอกเฉพาะการจับกินในหนึ่งตา','The same 12 separate puzzles measure immediate captures only.','同じ12問で一手の取りだけを測ります。','每次用相同的 12 道独立题目，只评估一步吃子。','매번 같은 별도 문제 12개로 한 수 잡기만 평가합니다.'],
  undo:['ย้อนการสอน','Undo lesson','指導を戻す','撤销教学','수업 취소'],
  reset:['เริ่มฝึกใหม่','Reset pupil','学習をリセット','重置学习','학습 초기화'],
  storage:['เก็บและโหลดน้ำหนักโมเดล','Save and load weights','重みの保存と読込','保存和加载权重','가중치 저장 및 불러오기'],
  help:['บันทึกอัตโนมัติในเบราว์เซอร์นี้ ดาวน์โหลดไฟล์ JSON เพื่อเก็บไว้หรือย้ายเครื่อง','Saved in this browser. Download JSON for backup or transfer.','このブラウザーに自動保存。JSONでバックアップできます。','自动保存在此浏览器中。可下载 JSON 备份。','이 브라우저에 자동 저장합니다. JSON으로 백업할 수 있습니다.'],
  save:['ดาวน์โหลด','Download','ダウンロード','下载','내려받기'],
  load:['โหลดไฟล์','Load file','読み込む','加载文件','파일 불러오기'],
  correct:['จับกินได้','Capture','取れます','可以吃子','잡을 수 있음'],
  miss:['ตานี้จับกินไม่ได้','No capture','取れません','不能吃子','잡을 수 없음'],
  warn:['ตานี้จับกินไม่ได้ ต้องการให้ศิษย์เรียนตานี้จริงๆ ไหม?','This does not capture. Teach it anyway?','取れない手です。それでも教えますか？','这一步不能吃子，仍然要教吗？','잡을 수 없는 수입니다. 그래도 가르칠까요?'],
  replace:['แทนที่สิ่งที่ศิษย์เรียนไว้ไหม?','Replace current learning?','学習内容を置き換えますか？','替换当前学习记录？','학습 내용을 바꿀까요?'],
  saved:['บันทึกในเครื่องแล้ว','Saved locally','保存しました','已保存到本地','저장됨'],
  failed:['บันทึกอัตโนมัติไม่ได้ กรุณาดาวน์โหลดไฟล์เก็บไว้','Auto-save unavailable. Download a backup.','自動保存できません。ダウンロードしてください。','无法自动保存，请下载备份。','자동 저장 실패. 파일을 내려받으세요.'],
  invalid:['ไฟล์ไม่ตรงกับโมเดลนี้','Incompatible model file','非対応のファイルです','文件与模型不兼容','호환되지 않는 파일입니다'],
  learned:['สอนแล้ว · ศิษย์เลือก','Taught · Pupil chooses','指導後の手','教学后选择','수업 후 선택'],
  prev:['ข้อก่อนหน้า','Previous','前へ','上一题','이전'],
  next:['ข้อถัดไป','Next','次へ','下一题','다음']
};
const el=id=>document.getElementById(id);
const languages=['th','en','ja','zh-Hans','ko'];
let lang=new URLSearchParams(location.search).get('lang');
if(lang==='zh') lang='zh-Hans';
if(!languages.includes(lang)) lang='th';
const t=key=>words[key]?.[languages.indexOf(lang)]??messages[lang][key];
const key='tmm.dev.capture.v1';
let w=Apprentice.initial(),undo=null,lesson=0,test=0,exam=false,selected=null,notice='',saveState='';
try{
  const saved=localStorage.getItem(key);
  if(saved){w=Apprentice.decode(saved);saveState='saved'}
}catch{saveState='failed'}
const fmt=(id,...args)=>t(id).replace(/\{(\d+)\}/g,(_,i)=>args[i]);
let results=Review.assess(w),view='original',stats=[],sessions=0,undoStats=null;
const historyKey=key+'.review.1';
try{
  const stored=JSON.parse(localStorage.getItem(historyKey));
  if(stored?.weights===Apprentice.encode(w) && Number.isSafeInteger(stored.sessions) &&
     stored.stats.length===Capture.tests.length && stored.stats.every(row=>
       ['misses','recovered','relapsed'].every(k=>Number.isSafeInteger(row[k]) && row[k]>=0))){
    stats=stored.stats;sessions=stored.sessions;
  }
}catch{} // Old model files contain no observation history.
function visibleTests(){
  const all=results.map((_,i)=>i);
  return el('only').checked?all.filter(i=>!results[i].ok):all;
}
function updateReview(q,guess){
  const correct=results.filter(r=>r.ok).length;
  const wrong=results.length-correct;
  el('only').disabled=!wrong;
  if(!wrong) el('only').checked=false;
  el('findMistakes').hidden=exam;
  el('findMistakes').textContent=wrong?fmt('findMistakes',wrong):t('perfect');
  el('lessonScore').textContent=t('lessonScore')+' · '+Capture.lessons.filter(l=>Apprentice.choose(w,l.options)===l.answer).length+' / '+Capture.lessons.length;
  for(const id of ['picker','comparison','overview']) el(id).hidden=!exam;
  if(!exam)return q.pos.board;
  const list=visibleTests();
  for(const id of ['wrongOnly','original','fact','number','verdict']) el(id).textContent=t(id);
  el('summaryScore').textContent='✓ '+correct+' / '+results.length+'　× '+wrong;
  el('pupilLabel').textContent=t('guess');
  el('answerLabel').textContent=t('solution');
  const mark=i=>results[i].ok?'✓':'×';
  el('numbers').innerHTML=list.map(i=>`<button data-index="${i}" data-ok="${results[i].ok}" aria-current="${i===test}" aria-label="${fmt('testTitle',i+1,results.length)} · ${t(results[i].ok?'correct':'miss')}">${i+1} ${mark(i)}</button>`).join('');
  el('overview').querySelector('tbody').innerHTML=list.map(i=>`<tr aria-current="${i===test}"><td><button data-index="${i}">${i+1}</button></td><td>${Capture.name(results[i].p)}</td><td>${Capture.name(Capture.tests[i].answer)}</td><td data-ok="${results[i].ok}">${mark(i)}</td></tr>`).join('');
  const a=Review.inspect(q.pos,guess),b=Review.inspect(q.pos,q.answer);
  el('pupilHead').textContent=el('pupilMove').textContent=t('guess')+' '+Capture.name(guess);
  el('solutionHead').textContent=el('answerMove').textContent=t('solution')+' '+Capture.name(q.answer);
  for(const button of el('views').children) button.setAttribute('aria-pressed',String(button.id===view));
  el('facts').querySelector('tbody').innerHTML=['adjacent','minimum','taken'].map(id=>
    `<tr><th scope="row">${t(id)}</th><td>${a[id]??'—'}</td><td>${b[id]??'—'}</td></tr>`).join('');
  const h=stats[test];
  el('history').textContent=h?[fmt('misses',h.misses,sessions),h.recovered&&fmt('recovered',h.recovered),h.relapsed&&fmt('relapsed',h.relapsed)].filter(Boolean).join(' · '):t('tracking');
  return view==='original'?q.pos.board:view==='pupilMove'?a.board:b.board;
}
function openResults(){
  const list=visibleTests();
  test=list.find(i=>!results[i].ok)??0;
  switchView(true);
}
el('findMistakes').onclick=()=>{
  el('only').checked=results.some(r=>!r.ok);
  openResults();
  el('picker').scrollIntoView({block:'start'});
};
el('only').onchange=()=>{
  if(!visibleTests().includes(test))test=visibleTests()[0]??0;
  switchView(true);
};
for(const id of ['numbers','overview']) el(id).onclick=e=>{
  const button=e.target.closest('[data-index]');
  if(!button)return;
  test=Number(button.dataset.index);switchView(true);
  if(id==='overview')el('picker').scrollIntoView({block:'start'});
  else el('numbers').querySelector('[aria-current=true]').focus({preventScroll:true});
};
el('views').onclick=e=>{
  if(e.target.tagName==='BUTTON'){view=e.target.id;render()}
};

const question=()=>exam?Capture.tests[test]:Capture.lessons[lesson];
const xy=p=>[50+50*(p%9),50+50*Math.floor(p/9)];
for(let i=0;i<9;i++){
  const x=50+i*50;
  el('grid').innerHTML+=`<path d="M50 ${x}H450 M${x} 50V450" stroke="#563211" stroke-width="1.4"/>
    <g font-size="16" text-anchor="middle" fill="#57361b"><text x="${x}" y="27">${Capture.name(i)[0]}</text><text x="20" y="${x+5}">${i+1}</text></g>`;
}
for(const p of [20,24,40,56,60]){
  const [x,y]=xy(p);
  el('grid').innerHTML+=`<circle cx="${x}" cy="${y}" r="4" fill="#46260e"/>`;
}
el('targets').innerHTML=Array.from({length:81},(_,p)=>{
  const [x,y]=xy(p);
  return `<rect class="hit" tabindex="0" role="button" aria-label="${Capture.name(p)}" x="${x-25}" y="${y-25}" width="50" height="50" data-point="${p}"/>`;
}).join('');
function render(){
  const q=question(),guess=exam?results[test].p:Apprentice.choose(w,q.options),demo=exam?q.answer:selected;
  document.documentElement.lang=lang;
  document.title='The Master’s Move · '+t('teach');
  el('language').value=lang;
  el('language').setAttribute('aria-label',t('language'));
  el('back').href='index.html?lang='+lang;
  document.querySelector('[data-t="preview"]').textContent=t('preview');
  el('goban').setAttribute('aria-label',t('boardLabel'));
  for(const id of ['teach','exam','metric','scope','undo','reset','storage','help','save','load','back']) el(id).textContent=t(id);
  for(const id of ['prev','next']) el(id).setAttribute('aria-label',t(id));
  el('teach').setAttribute('aria-pressed',String(!exam));
  el('exam').setAttribute('aria-pressed',String(exam));
  el('title').textContent=exam?fmt('testTitle',test+1,Capture.tests.length):fmt('lessonTitle',lesson+1,Capture.lessons.length);
  const stone=q.pos.next===1?'black':'white';
  el('turn').dataset.stone=stone;
  el('turn').textContent=t(stone+'Turn');
  el('prompt').textContent=t(exam?'testHint':'prompt');
  el('targets').style.display=exam?'none':'';
  el('stones').innerHTML=updateReview(q,guess).map((c,p)=>{
    if(!c)return '';
    const [x,y]=xy(p);
    return `<circle cx="${x}" cy="${y}" r="23" fill="url(#${c===1?'black':'white'})"/>`;
  }).join('');
  const [x,y]=xy(guess);
  let marks=`<circle cx="${x}" cy="${y}" r="11" fill="#fff6" stroke="#af3815" stroke-width="4"/>`;
  if(demo!==null){
    const [u,v]=xy(demo);
    marks+=`<rect x="${u-19}" y="${v-19}" width="38" height="38" rx="5" stroke="#006c68" stroke-width="4" fill="none"/>`;
  }
  if(exam && view!=='original'){
    const [u,v]=xy(view==='pupilMove'?guess:q.answer);
    marks=`<circle cx="${u}" cy="${v}" r="10" fill="none" stroke="#ed6831" stroke-width="4"/>`;
  }
  el('marks').innerHTML=marks;
  el('guess').textContent='○ '+t('guess')+' '+Capture.name(guess);
  el('demo').textContent='□ '+t(exam?'solution':'demo')+' '+(demo===null?'—':Capture.name(demo));
  el('status').textContent=notice?t(notice)+(notice==='learned'?' '+Capture.name(guess):''):
    exam?t(guess===q.answer?'correct':'miss'):selected===null?'':t(selected===q.answer?'correct':'miss');
  el('train').textContent=t(exam?'retry':'train');
  el('train').disabled=!exam && selected===null;
  el('undo').disabled=!undo;
  for(const id of ['before','after']){
    const weights=id==='before'?undo:w;
    const value=weights?Capture.count(Capture.evaluate(weights))+' / '+Capture.tests.length:'—';
    el(id).innerHTML=t(id)+'<b>'+value+'</b>';
  }
  el('saved').textContent=saveState?t(saveState):'';
}
function switchView(showExam,delta=0){
  exam=showExam;
  view='original';
  if(exam){
    const list=visibleTests();
    test=list.length?list[(Math.max(0,list.indexOf(test))+delta+list.length)%list.length]:0;
  }
  else lesson=(lesson+delta+Capture.lessons.length)%Capture.lessons.length;
  selected=null;notice='';render();
}
function persist(){
  try{
    const weights=Apprentice.encode(w);
    localStorage.setItem(key,weights);
    localStorage.setItem(historyKey,JSON.stringify({weights,sessions,stats}));
    saveState='saved';
  }
  catch{saveState='failed'}
  render();
}
function select(e){
  const p=Number(e.target.dataset.point);
  if(exam || !Number.isInteger(p)) return;
  notice=move(question().pos,null,p).error||'';
  selected=notice?null:p;
  render();
}
el('targets').onclick=select;
el('targets').onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();select(e)}};
el('language').onchange=e=>{lang=e.target.value;render()};
el('teach').onclick=()=>switchView(false);
el('exam').onclick=openResults;
el('prev').onclick=()=>switchView(exam,-1);
el('next').onclick=()=>switchView(exam,1);
el('train').onclick=()=>{
  if(exam) return switchView(false);
  const q=question();
  if(selected===null || (selected!==q.answer && !confirm(t('warn'))))return;
  undo=w;undoStats=stats;
  w=Apprentice.train(w,q.options,selected);
  const after=Review.assess(w);
  stats=Review.record(stats,results,after,lesson);
  sessions++;
  results=after;
  selected=null;notice='learned';persist();
};
el('undo').onclick=()=>{
  if(!undo)return;
  w=undo;undo=null;stats=undoStats;undoStats=null;sessions--;
  results=Review.assess(w);
  if(exam && !visibleTests().includes(test))test=visibleTests()[0]??0;
  view='original';selected=null;notice='';persist();
};
function replace(weights){
  if(!confirm(t('replace')))return;
  w=weights;undo=null;lesson=test=0;
  stats=[];sessions=0;undoStats=null;results=Review.assess(w);
  el('only').checked=false;switchView(false);persist();
}
el('reset').onclick=()=>replace(Apprentice.initial());
el('save').onclick=()=>{
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([Apprentice.encode(w)],{type:'application/json'}));
  a.download='apprentice-'+Date.now()+'.json';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
};
el('load').onclick=()=>el('file').click();
el('file').onchange=async e=>{
  const file=e.target.files[0];e.target.value='';
  if(!file)return;
  try{
    if(file.size>65536)throw Error();
    replace(Apprentice.decode(await file.text()));
  }catch{saveState='invalid';render()}
};
render();
