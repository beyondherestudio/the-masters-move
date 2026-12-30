// Each row gives the side to play, friendly stones, opposing stones and a verified answer.
const Capture=(()=>{
  const letters='ABCDEFGHJ';
  const name=p=>letters[p%9]+(1+Math.floor(p/9));
  const at=s=>letters.indexOf(s[0])+9*(Number(s[1])-1);
  function problem([side,own,other,answer]){
    const pos=emptyPosition(9);
    pos.next=side;
    for(const [color,stones] of [[side,own],[3-side,other]]){
      for(const coord of stones.split(' ')){
        const p=at(coord);
        if(name(p)!==coord || pos.board[p]) throw Error(coord);
        pos.board[p]=color;
      }
    }
    const options=Apprentice.candidates(pos);
    const targets=options.filter(({p})=>move(pos,null,p).captures[side]>0);
    if(targets.length!==1 || targets[0].p!==at(answer)) throw Error('Check puzzle '+answer);
    return {pos,options,answer:at(answer)};
  }
  const lessons=[
    [2,'E2 F1 F3','F2','G2'],
    [1,'B1 E5','A1 F6','A2'],
    [2,'A4 B5 F3','A5 G3','A6'],
    [1,'C4 D3 E3 F4 D5','D4 E4 H7','E5'],
    [1,'B7 C6 C8 F4','C7 G4 G5','D7'],
    [2,'G8 H7 J7 C3','H8 H9 J8 J9 D3','G9'],
    [1,'B2 C2 D2 A1 E8','B1 C1 D1 F8','E1'],
    [2,'E5 E7 F6 B8','E6 F3 C8','D6']
  ].map(problem);
  const tests=[
    [1,'D5 E4 E6 G8','E5 G7 H6 H8','F5'],
    [2,'H9 B4','J9 C4 C5 D3','J8'],
    [1,'F1 G2 B6','G1 C6 D6','H1'],
    [2,'D8 E7 F7 G8 E9 B1','E8 F8 B2','F9'],
    [1,'C5 D4 E4 F5 E6 J7','D5 E5 H7','D6'],
    [2,'C3 D2 D4 E2 E4 C7','D3 E3 E5 D7','F3'],
    [2,'A2 B3 B4 D5','A3 A4 E5','A5'],
    [1,'G2 H3 H4 G5 F4 A3','G3 G4 A4','F3'],
    [2,'E3 F2 F4 G2 G4 H2 J3 B6','F3 G3 H3 C6 D7 D5','H4'],
    [1,'B9 C8 E9 H4','C9 D9 G4','D8'],
    [2,'F6 G5 H6 C2','G6 G8 C3','G7'],
    [1,'B4 C3 D4 E5 F6 G5 F4','C4 H7 G8 F7','C5']
  ].map(problem);
  const evaluate=w=>tests.map(q=>Apprentice.choose(w,q.options));
  const count=predictions=>predictions.filter((p,i)=>p===tests[i].answer).length;
  return {name,lessons,tests,evaluate,count};
})();
