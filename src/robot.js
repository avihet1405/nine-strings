// The robot's side: it can move its hands (bar x, y, yaw) and wind nine strings. It never touches the puppet's joints.
import { xml, STRINGS, LEN } from './puppet.js';
export const DT = .004, SUB = 5;
export class Stage {
  constructor(mj) { this.mj = mj; this.m = mj.MjModel.from_xml_string(xml()); this.d = new mj.MjData(this.m); const b = n => mj.mj_name2id(this.m, mj.mjtObj.mjOBJ_BODY.value, n); this.b = Object.fromEntries(['bar', 'hips', 'chest', 'head', 'armL', 'armR', 'foreL', 'foreR', 'legL', 'legR', 'shinL', 'shinR'].map(n => [n, b(n)])); this.reset(); }
  // A cut string gets so long that it never pulls. A mended one is wound back in slowly, or it would fling her into the air.
  cut(names) { const was = this.gone || []; this.gone = names; this.slack ||= {}; STRINGS.forEach((n, i) => { const back = was.includes(n) && !names.includes(n); if (back) this.slack[n] = Math.max(0, this.d.ten_length[i] - LEN[n]) + .02; this.m.tendon_range[i * 2 + 1] = names.includes(n) ? 50 : LEN[n] + (back ? this.slack[n] : 0); }); }
  wind() { for (const n in this.slack) { const i = STRINGS.indexOf(n), s = this.slack[n] = this.slack[n] - .35 * DT; if (this.gone.includes(n)) delete this.slack[n]; else { this.m.tendon_range[i * 2 + 1] = LEN[n] + Math.max(0, s); if (s <= 0) delete this.slack[n]; } } }
  reset() { this.mj.mj_resetData(this.m, this.d); this.t = 0; this.mj.mj_forward(this.m, this.d); }
  // u: bar x, y, yaw, then how far each winch is raised, in metres
  step(u) { const c = this.d.ctrl; for (let i = 0; i < 12; i++) c[i] = u[i]; for (let i = 0; i < SUB; i++) { if (this.slack) this.wind(); this.mj.mj_step(this.m, this.d); } this.t += DT * SUB; }
  tick(u) { const c = this.d.ctrl; for (let i = 0; i < 12; i++) c[i] = u[i]; if (this.slack) this.wind(); this.mj.mj_step(this.m, this.d); this.t += DT; }
  pos(n) { const i = this.b[n] * 3; return [this.d.xpos[i], this.d.xpos[i + 1], this.d.xpos[i + 2]]; }
  up(n) { return this.d.xmat[this.b[n] * 9 + 8]; }
  fwd(n) { const i = this.b[n] * 9; return [this.d.xmat[i], this.d.xmat[i + 3], this.d.xmat[i + 6]]; }
  free() { this.d.delete?.(); this.m.delete?.(); }
}
// A walk is 17 numbers. Left and right do the same thing half a step apart.
export const WALK0 = [-.052, -.035, 0, .07, .5, .0, .07, .5, .02, 0, .015, 0, 1.0, .18, 0, 0, 0, 0, 0, 0, 0];
export const WSIG = [.02, .02, .02, .03, .6, .02, .04, .8, .015, .6, .012, .6, .2, .04, .02, .02, .5, .002, .002, .002, .002];
export const HURT = [.03, .03, .03, .04, .6, .03, .04, .8, .025, .6, .02, .8, .2, .05, .02, .03, .6, .05, .05, .04, .04];
const wave = (p, sharp) => { const s = Math.sin(p); return sharp ? Math.max(0, s) : s; };
export function walkU(w, t, speed = 1) {
  const f = Math.min(2.2, Math.max(.5, w[12])), p = 2 * Math.PI * f * t, k = Math.min(1, t / .6), v = w[13] * speed, u = new Array(12).fill(0), ph = [0, Math.PI];
  u[0] = v * Math.max(0, t - .3) + k * w[14] * Math.sin(2 * p + w[16]); u[1] = k * w[8] * Math.sin(p + w[9]);
  u[3] = u[4] = w[0] + k * w[10] * Math.sin(2 * p + w[11]); u[5] = w[0] + w[1] * .5; u[6] = u[5]; u[7] = w[0] + w[2] + .0;
  for (const i of [0, 1]) { u[10 + i] = w[0] + w[5] + k * w[3] * wave(p + ph[i] + w[4], true); u[8 + i] = w[0] + w[15] + k * w[6] * (.5 + .5 * Math.sin(p + ph[1 - i] + w[7])); }
  const [a = 0, b = 0, c = 0, d = 0] = w.slice(17); u[3] += c; u[4] -= c; u[5] += a; u[6] -= a; u[7] += d; u[10] += b; u[11] -= b;
  return u;
}
// How good is a walk? The feet must really carry it: planted feet that slide lose points, and so does hanging in the air.
// The judge is the same for the robot and for a person who plays.
export class Judge {
  constructor(st, x0 = 0) { Object.assign(this, { st, x0, t: 0, slip: 0, air: 0, steps: 0, up: 0, lag: 0, hz: 0, n: 0, on: [1, 1], prev: null }); }
  see(dt) {
    const { st } = this; this.t += dt; if (this.t < 1.2) return; this.n++;
    const L = foot(st, 'shinL'), R = foot(st, 'shinR'), h = st.pos('hips'); this.up += st.up('chest') * st.up('head'); this.hz += h[2];
    const gl = L[2] < .012, gr = R[2] < .012; if (!gl && !gr) this.air++;
    if (this.prev) { const [l, r] = this.prev; if (gl) this.slip += Math.hypot(L[0] - l[0], L[1] - l[1]); if (gr) this.slip += Math.hypot(R[0] - r[0], R[1] - r[1]); }
    if (gl && !this.on[0] && L[0] > R[0] + .015) this.steps++; if (gr && !this.on[1] && R[0] > L[0] + .015) this.steps++; this.on = [gl, gr]; this.prev = [L, R];
    this.lag += Math.abs(h[0] - st.pos('bar')[0]);
  }
  result() {
    const n = Math.max(1, this.n), S = { dist: this.st.pos('hips')[0] - this.x0, slip: this.slip, air: this.air / n, steps: this.steps, up: this.up / n, lag: this.lag / n, hips: this.hz / n };
    if (!isFinite(S.dist)) return { score: -99, ...S };
    S.score = 4 * Math.min(S.dist, 1.1) - 2.2 * S.slip - 2.5 * S.air + .16 * Math.min(S.steps, 14) + 1.5 * S.up - 2 * S.lag - 8 * Math.max(0, .275 - S.hips); return S;
  }
}
export const TIME = 6;
export function scoreWalk(st, w, T = TIME) { st.reset(); const J = new Judge(st); while (st.t < T) { st.step(walkU(w, st.t)); J.see(DT * SUB); } return J.result(); }
// A person holds two keys, one for each knee string. The hand moves on only while a knee is up.
export class Player {
  constructor(o = {}) { Object.assign(this, { x: 0, v: 0, kl: 0, kr: 0, lift: .096, speed: .25, rise: 16, base: -.07, arm: .05, ...o }); }
  u(l, r, dt) {
    const k = Math.min(1, dt * this.rise), b = this.base; this.kl += ((l ? 1 : 0) - this.kl) * k; this.kr += ((r ? 1 : 0) - this.kr) * k;
    const go = l !== r && (l || r) ? this.speed : 0; this.v += (go - this.v) * Math.min(1, dt * 7); this.x += this.v * dt;
    return [this.x, 0, 0, b, b, b, b, b, b + this.arm * this.kr, b + this.arm * this.kl, b + this.lift * this.kl, b + this.lift * this.kr];
  }
}
export function foot(st, n) { const i = st.b[n] * 3, a = st.b[n] * 9, X = st.d.xpos, M = st.d.xmat, p = [.018, 0, -.134]; return [0, 1, 2].map(k => X[i + k] + M[a + 3 * k] * p[0] + M[a + 3 * k + 1] * p[1] + M[a + 3 * k + 2] * p[2]); }
// Try many, keep the best few, try again near those (the cross-entropy method).
export class Learner {
  constructor(w0, sig0, { pop = 48, keep = 10, rnd = Math.random, also = [] } = {}) { Object.assign(this, { also, mu: [...w0], sig: [...sig0], sig0, pop, keep, rnd, g: 0, best: { score: -1e9 } }); }
  n() { return Math.sqrt(-2 * Math.log(1 - this.rnd())) * Math.cos(6.28318 * this.rnd()); }
  ask() { return Array.from({ length: this.pop }, (_, i) => i === 0 && this.best.w ? this.best.w : i === 1 ? [...this.mu] : this.g === 0 && this.also[i - 2] ? [...this.also[i - 2]] : this.mu.map((m, j) => m + this.sig[j] * this.n())); }
  tell(all) { const { keep, sig0 } = this, e = [...all].sort((a, b) => b.score - a.score).slice(0, keep); this.mu = this.mu.map((_, j) => e.reduce((a, r) => a + r.w[j], 0) / keep); this.sig = this.sig.map((s, j) => Math.max(sig0[j] * .06, .75 * Math.sqrt(e.reduce((a, r) => a + (r.w[j] - this.mu[j]) ** 2, 0) / keep) + .23 * s)); if (e[0].score > this.best.score) this.best = e[0]; this.g++; return this.best; }
}
export function* learn(st, w0, sig0, score, { gens = 60, ...o } = {}) { const L = new Learner(w0, sig0, o); while (L.g < gens) { L.tell(L.ask().map(w => ({ ...score(st, w), w }))); yield { g: L.g - 1, best: L.best }; } }
// Knowing nothing: hold the puppet still, and try things around that.
export const ZERO = [-.055, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, .9, .03, 0, 0, 0, 0, 0, 0, 0];
export const ZSIG = [.02, .02, .02, .06, 1.6, .03, .05, 1.6, .025, 1.6, .015, 1.6, .35, .12, .02, .02, 1.6, .002, .002, .002, .002];
// What the robot can see of a person's go: how fast they changed legs and how fast she moved. Written as a walk of its own.
export function copyWalk({ pace, speed }) { const w = [...ZERO]; w[0] = -.07; w[3] = .1; w[6] = .05; w[7] = Math.PI / 2; w[12] = Math.min(2.2, Math.max(.5, pace)); w[13] = speed; return w; }
