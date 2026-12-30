// Read-only diagnostics. Never feed the test answers into the pupil.
const Review=(()=>{
  function inspect(pos,p){
    const next=move(pos,null,p);
    if(next.error) throw Error(next.error);
    const adjacent=neighbors(p,9).filter(q=>pos.board[q]===3-pos.next);
    const liberties=adjacent.map(q=>groupAt(pos.board,q).liberties.size);
    return {
      adjacent:adjacent.length,
      minimum:liberties.length?Math.min(...liberties):null,
      taken:next.captures[pos.next]-pos.captures[pos.next],
      board:next.board
    };
  }
  function assess(weights){
    return Capture.evaluate(weights).map((p,i)=>({p,ok:p===Capture.tests[i].answer}));
  }
  // One observation per teaching action, independent of views and clicks.
  function record(stats,before,after,lesson){
    return after.map(({ok},i)=>{
      const old=stats[i]||{misses:0,recovered:0,relapsed:0};
      return {
        misses:old.misses+Number(!ok),
        recovered:ok&&!before[i].ok?lesson+1:old.recovered,
        relapsed:!ok&&before[i].ok?lesson+1:old.relapsed
      };
    });
  }
  return {inspect,assess,record};
})();
