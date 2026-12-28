// Can a person play it? Simple stand-in players, scored by the same judge as the robot.
import load from '@mujoco/mujoco'; import { Stage, Judge, Player, DT, SUB, TIME } from '../src/robot.js';
const mj = await load(), st = new Stage(mj), Z = new Player().u(0, 0, 0);
export function play(keys, o) { st.reset(); for (let i = 0; i < 250; i++) st.tick(Z); const p = new Player(o), J = new Judge(st, st.pos('hips')[0]); let t = 0; while (t < TIME) { const [l, r] = keys(t); for (let i = 0; i < SUB; i++) st.tick(p.u(l, r, DT)); t += DT * SUB; J.see(DT * SUB); } return J.result(); }
const alt = (per, duty) => t => { const a = (t / per) % 1; return [a < duty / 2, a >= .5 && a < .5 + duty / 2]; };
const row = (n, s) => console.log(n.padEnd(26), 'score', s.score.toFixed(1), ' steps', s.steps, ' dist', s.dist.toFixed(2), ' slip', s.slip.toFixed(2), ' air', s.air.toFixed(2), ' up', s.up.toFixed(2), ' lag', s.lag.toFixed(3));
row('nothing', play(() => [0, 0])); row('one key held', play(() => [1, 0])); row('both held', play(() => [1, 1])); row('one key tapped', play(t => [(t / .5) % 1 < .5, 0]));
if (process.argv[2] === 'search') {
  let q = 5; const r = (a, b) => a + (b - a) * ((q = (q * 16807) % 2147483647) / 2147483647), out = [];
  for (let i = 0; i < 260; i++) {
    const o = { lift: r(.03, .1), speed: r(.17, .3), rise: r(6, 22), base: r(-.075, -.045), arm: r(0, .09) }; const g = [];
    for (const per of [.55, .75, 1, 1.35]) for (const d of [.55, .8, 1]) g.push([play(alt(per, d), o).score, per, d]); g.sort((a, b) => b[0] - a[0]);
    const mean = g.reduce((a, x) => a + x[0], 0) / g.length; out.push({ best: g[0], mean, hold: play(() => [1, 0], o).score, tap: play(t => [(t / .5) % 1 < .5, 0], o).score, o });
  }
  out.sort((a, b) => b.best[0] - a.best[0]); for (const x of out.slice(0, 14)) console.log(x.best.map(v => v.toFixed(2)).join(' / '), ' mean', x.mean.toFixed(1), ' hold', x.hold.toFixed(1), ' tap', x.tap.toFixed(1), JSON.stringify(x.o, (k, v) => typeof v === 'number' ? +v.toFixed(3) : v));
}
if (process.argv[2] !== 'search') { console.log('\nthe settings in the page, with shaky hands (random timing errors):'); let q = 9; const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
  for (const per of [.55, .75, 1]) for (const j of [0, .04, .08]) { const a = []; for (let k = 0; k < 8; k++) { const T = []; let t = 0, i = 0; while (t < 7) { const e = t + per / 2 + (r() - .5) * 2 * j; T.push([t, e, i++ % 2]); t = e; } const o = play(t => { const x = T.find(x => t >= x[0] && t < x[1]); return [x?.[2] === 0, x?.[2] === 1]; }); a.push(o.score); } console.log(`a step every ${(per / 2).toFixed(2)} s, off by up to ${j * 1000} ms:`, a.map(x => x.toFixed(1)).join(' ')); } }
