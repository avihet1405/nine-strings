// When a person beats the robot: is it better to retry from its own walk, or to start from the person's rhythm?
import load from '@mujoco/mujoco'; import { Stage, Learner, scoreWalk, ZERO, ZSIG, HURT, copyWalk } from '../src/robot.js';
const mj = await load(), st = new Stage(mj); let s; const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; const go = (w, g, rounds, pop, stop = 99) => { const L = new Learner(w, g, { rnd, pop }); let n = 0; while (L.g < rounds && L.best.score < stop) { L.tell(L.ask().map(w => ({ ...scoreWalk(st, w), w }))); n += pop; } return [L.best, n]; };
const half = HURT.map(x => x * .5);
for (const seed of [13, 21, 22, 23, 24, 25]) { s = seed; const [a] = go(ZERO, ZSIG, 26, 36); const out = [`seed ${seed} own ${a.score.toFixed(2)}`];
  for (const [n, w, g] of [['retry', a.w, HURT], ['retry, half as wide', a.w, half], ['copy the person', copyWalk({ pace: 1.5, speed: .23 }), HURT], ['copy, half as wide', copyWalk({ pace: 1.5, speed: .23 }), half]]) { s = seed + 100; const [b, k] = go(w, g, 22, 36, 7.2); out.push(`${n} ${scoreWalk(st, w).score.toFixed(1)}->${b.score.toFixed(2)} (${k})`); } console.log(out.join(' | ')); }
