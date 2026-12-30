// Independent two-player clock. Callers supply monotonic milliseconds, including
// time spent waiting for an engine. Only a legal move or pass finishes a turn.
class MatchClock {
  constructor(config, now) {
    const {mode, main, period, quota, increment} = config;
    const positive = n => Number.isSafeInteger(n) && n > 0;
    const overtime = mode==='jp' || mode==='ca';
    if (!['none','absolute','jp','ca','fischer'].includes(mode) ||
        (mode!=='none' && !positive(main) && !(overtime && main===0)) ||
        (overtime && (!positive(period) || !positive(quota))) ||
        (mode==='fischer' && !positive(increment))) throw new RangeError('Invalid time control');
    this.config = {...config};
    this.players = [0,1].map(()=>({main, remaining:period, left:quota}));
    this.active = 0;
    this.since = now;
    this.expired = null;
    this.paused = false;
  }

  tick(now) {
    if (this.expired!==null) return false;
    if (this.paused || this.config.mode==='none') return true;
    if (!Number.isFinite(now) || now<this.since) throw new RangeError('Invalid clock time');
    const {mode,period} = this.config;
    const player = this.players[this.active];
    let elapsed = now-this.since;
    this.since = now;
    const used = Math.min(player.main,elapsed);
    player.main -= used;
    elapsed -= used;
    if (player.main>0) return true;
    if (mode==='jp' || mode==='ca') {
      player.remaining -= elapsed;
      if (mode==='jp' && player.remaining<=0) {
        const lost = Math.floor(-player.remaining/period)+1;
        player.left = Math.max(0,player.left-lost);
        if (player.left) player.remaining += lost*period;
      }
      if (player.remaining>0) return true;
      player.remaining=0;
    }
    this.expired=this.active;
    return false;
  }

  finishTurn(now) {
    if (this.paused || !this.tick(now)) return false;
    const player = this.players[this.active];
    const {mode,period,quota,increment} = this.config;
    if (mode==='fischer') player.main+=increment;
    if (!player.main && mode==='jp') player.remaining=period;
    if (!player.main && mode==='ca' && --player.left===0) {
      player.left=quota;
      player.remaining=period;
    }
    this.active=1-this.active;
    return true;
  }

  pause(now) {
    if (this.tick(now)) this.paused=true;
  }

  resume(now) {
    if (this.paused && this.expired===null) {
      this.since=now;
      this.paused=false;
    }
  }
}
