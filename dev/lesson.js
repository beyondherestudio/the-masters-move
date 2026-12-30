const words={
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
  const q=question(),guess=Apprentice.choose(w,q.options),demo=exam?q.answer:selected;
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
  el('title').textContent=exam?(test+1)+' / '+Capture.tests.length:(lesson+1)+' / '+Capture.lessons.length;
  const stone=q.pos.next===1?'black':'white';
  el('turn').dataset.stone=stone;
  el('turn').textContent=t(stone+'Turn');
  el('prompt').textContent=t(exam?'testHint':'prompt');
  el('targets').style.display=exam?'none':'';
  el('stones').innerHTML=q.pos.board.map((c,p)=>{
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
function switchView(view,delta=0){
  exam=view;
  if(exam) test=(test+delta+Capture.tests.length)%Capture.tests.length;
  else lesson=(lesson+delta+Capture.lessons.length)%Capture.lessons.length;
  selected=null;notice='';render();
}
function persist(){
  try{localStorage.setItem(key,Apprentice.encode(w));saveState='saved'}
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
el('exam').onclick=()=>switchView(true);
el('prev').onclick=()=>switchView(exam,-1);
el('next').onclick=()=>switchView(exam,1);
el('train').onclick=()=>{
  if(exam) return switchView(false);
  const q=question();
  if(selected===null || (selected!==q.answer && !confirm(t('warn'))))return;
  undo=w;
  w=Apprentice.train(w,q.options,selected);
  selected=null;notice='learned';persist();
};
el('undo').onclick=()=>{if(undo){w=undo;undo=null;selected=null;notice='';persist()}};
function replace(weights){
  if(!confirm(t('replace')))return;
  w=weights;undo=null;lesson=test=0;switchView(false);persist();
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
