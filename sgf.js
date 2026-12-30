// SGF FF[4]. Parse the entire tree for syntax, replay only its first line.
function readSGF(text){
  let i=0, branches=false, count=0;
  const line=[];
  const fail=()=>{throw Error('badFile')};
  function peek(){while(i<text.length && /\s/.test(text[i])) i++;return text[i]}
  function tree(main,depth){
    if(depth>128 || peek()!=='(') fail();
    i++;
    if(peek()!==';') fail();
    while(peek()===';'){
      i++;
      if(++count>10000) fail();
      const node=Object.create(null);
      while(/[A-Z]/.test(peek()||'')){
        const start=i;
        while(/[A-Z]/.test(text[i]||'')) i++;
        const key=text.slice(start,i);
        if(node[key] || peek()!=='[') fail();
        node[key]=[];
        while(peek()==='['){
          let v='';
          i++;
          while(i<text.length && text[i]!==']'){
            if(text[i]==='\\'){
              i++;
              if(text[i]==='\n'){i++;continue}
            }
            v+=text[i++];
          }
          if(text[i++]!==']') fail();
          node[key].push(v);
        }
      }
      if(main) line.push(node);
    }
    let first=true;
    while(peek()==='('){
      if(!first) branches=true;
      tree(main && first,depth+1);
      first=false;
    }
    if(peek()!==')') fail();
    i++;
  }
  tree(true,0);
  if(peek()) fail();
  const root=line[0];
  // Reject ambiguous single-valued settings before replacing the current game.
  for(const key of ['GM','SZ','KM','PL','HA','RU','RE']){
    if(root[key] && root[key].length!==1) fail();
  }
  if(root.PL && !['B','W'].includes(root.PL[0])) fail();
  if(root.KM && !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(root.KM[0].trim())) fail();
  if(root.SZ && !/^\d+$/.test(root.SZ[0].trim())) fail();
  if(root.GM && root.GM[0]!=='1') fail();
  // FF[4] defaults to 19 when SZ is absent. Validate before replacing the live game.
  const width=Number(root.SZ?.[0]??19);
  if(![9,13,19].includes(width)) throw Error('badSize');
  const rules=root.RU?.[0]||'Japanese';
  const rule=/chinese|china|中国|中國/i.test(rules)?'cn':'jp';
  const komi=Number(root.KM?.[0]??0);
  if(!Number.isFinite(komi) || Math.abs(komi)>1000) fail();
  function point(s){
    if(!/^[a-s]{2}$/.test(s) || s.charCodeAt(0)-97>=width || s.charCodeAt(1)-97>=width) fail();
    return s.charCodeAt(0)-97+width*(s.charCodeAt(1)-97);
  }
  const initial=emptyPosition(width), list=[initial];
  for(const key of ['AB','AW','AE']){
    for(const s of root[key]||[]){
      const parts=s.split(':');
      if(parts.length>2) fail();
      const a=point(parts[0]),b=point(parts[1]??parts[0]);
      if(a>b || a%width>b%width) fail();
      for(let r=a;r<=b;r+=width) for(let p=r;p<=r+b%width-a%width;p++){
        if(initial.board[p]) fail();
        initial.board[p]=key==='AB'?1:key==='AW'?2:0;
      }
    }
  }
  initial.next=root.PL?.[0]==='W'||(!root.PL && Number(root.HA?.[0])>=2)?2:1;
  for(const node of line){
    if(node!==root && (node.AB||node.AW||node.AE||node.PL||node.SZ||node.GM)) fail();
    if(node.W && node.B) fail();
    const value=node.B||node.W;
    if(value){
      if(value.length!==1 || list.length>3000) fail();
      const color=node.B?1:2, cur=list.at(-1), s=value[0];
      const next=s===''||s==='tt'?passPosition(cur,color,{review:false})
        :move(cur,list.at(-2),point(s),color);
      if(next.error) throw Error('badMove '+list.length);
      list.push(next);
    }
    if(node.C) list.at(-1).comment=[list.at(-1).comment,node.C[0]].filter(Boolean).join('\n');
  }
  return {list,rule,komi,branches,result:root.RE?.[0]||'',rules};
}

function writeSGF(list,rule,komi){
  const width=Math.sqrt(list[0].board.length);
  const xy=p=>String.fromCharCode(97+p%width,97+Math.floor(p/width));
  const first=list[0], end=list.at(-1);
  let out='(;GM[1]FF[4]CA[UTF-8]SZ['+width+']RU['+(rule==='cn'?'Chinese':'Japanese')+']KM['+komi+']';
  for(const color of [1,2]){
    const setup=first.board.map((c,p)=>c===color?'['+xy(p)+']':'').join('');
    if(setup) out+=(color===1?'AB':'AW')+setup;
  }
  if(first.next===2) out+='PL[W]';
  if(end.ended) out+='RE['+(end.ended.loser?'B':'W')+'+'+(end.ended.reason==='timeout'?'T':'R')+']';
  else if(end.final){
    const {diff:margin}=score(end,rule,komi);
    out+='RE['+(margin===0?'0':(margin>0?'B+':'W+')+Math.abs(margin))+']';
  }
  for(const [i,pos] of list.entries()){
    if(pos.ended?.reason==='resigned') break;
    if(i) out+=';'+(pos.played===2?'W':'B')+'['+(pos.passed?'':xy(pos.last))+']';
    if(pos.comment) out+='C['+pos.comment.replace(/[\\\]]/g,'\\$&')+']';
  }
  return out+')';
}
