import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import load from '@mujoco/mujoco';
import { Stage, Learner, walkU, scoreWalk, ZERO, ZSIG, HURT, DT } from './robot.js';
import { ACTS, actU, actEnd, REST } from './acts.js';
import { STRINGS, LEN, TIE, TOP } from './puppet.js';
import { materials, puppet, robot, scenery, floorTexture, SCALE as S } from './models.js';
import { Sound } from './audio.js';
const $ = q => document.querySelector(q), low = matchMedia('(pointer:coarse)').matches, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const R = new T.WebGLRenderer({ canvas: $('#gl'), antialias: true, powerPreference: 'high-performance' }); R.setPixelRatio(Math.min(devicePixelRatio, low ? 1.6 : 2)); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.02;
const W = new T.Scene(); W.background = new T.Color('#1a2145'); W.fog = new T.Fog('#1a2145', 27, 62); W.environment = new T.PMREMGenerator(R).fromScene(new RoomEnvironment(), .04).texture; W.environmentIntensity = .34;
const cam = new T.PerspectiveCamera(32, 1, .1, 120); cam.up.set(0, 0, 1);
const M = materials(), P = puppet(M), tops = Object.fromEntries(STRINGS.map(n => [n, [TIE[n][0], TIE[n][1] * 1.5]])), bot = robot(M, tops, TOP), sc = scenery(M); for (const g of Object.values(P)) W.add(g); W.add(bot.g, sc.g);
// light: one warm spot from the front, a cool fill, moon behind
const spot = new T.SpotLight('#ffe0ae', 620, 40, .34, .55, 1.7); spot.castShadow = true; spot.shadow.mapSize.set(low ? 1024 : 2048, low ? 1024 : 2048); spot.shadow.bias = -.0004; spot.shadow.normalBias = .02; spot.shadow.radius = 5; W.add(spot, spot.target); const cool = new T.DirectionalLight('#8fb0ff', .9); W.add(cool, cool.target); const rim = new T.SpotLight('#9fc0ff', 260, 30, .5, .8, 1.7); W.add(rim, rim.target); const lamps = sc.cards.filter(c => c.userData.lamp).map(c => { const l = new T.PointLight('#ffb765', 9, 7, 1.8); l.position.set(0, -1.7, 6); c.add(l); return c; });
const ft = floorTexture(); ft.wrapS = ft.wrapT = T.RepeatWrapping; const floor = new T.Mesh(new T.PlaneGeometry(80, 26), new T.MeshStandardMaterial({ map: ft, roughness: .5 })); ft.repeat.set(80 / 8, 26 / 8); floor.receiveShadow = true; W.add(floor);
const sky = new T.Group(); const moon = new T.Mesh(new T.CylinderGeometry(1.5, 1.5, .08, 64), new T.MeshStandardMaterial({ color: '#fff0c9', emissive: '#ffe2a0', emissiveIntensity: .95 })); moon.position.set(6.4, 17, 13.4); sky.add(moon); sky.add(...[0, 1].map(i => { const l = new T.Mesh(new T.CylinderGeometry(.012, .012, 14), M.steel); l.rotation.x = Math.PI / 2; l.position.set(6.4 + (i ? .7 : -.7), 17, 21.6); return l; })); { const g = new T.BufferGeometry(), a = []; let q = 3; const r = () => (q = (q * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 230; i++) a.push((r() - .5) * 44, 18.5, 5 + r() * 17); g.setAttribute('position', new T.Float32BufferAttribute(a, 3)); sky.add(new T.Points(g, new T.PointsMaterial({ color: '#ffeec4', size: .075, fog: false }))); } W.add(sky);
const rail = new T.Group(); for (const y of [-.055, .055]) { const r = new T.Mesh(new T.CylinderGeometry(.1, .1, 80, 16), M.iron); r.rotation.z = Math.PI / 2; r.position.set(0, y * S, (TOP + .32) * S); r.castShadow = true; rail.add(r); } W.add(rail);
// strings: short thin pieces, so that a slack string can hang in a curve
const SEG = 10, NS = STRINGS.length, inst = new T.InstancedMesh(new T.CylinderGeometry(.0085, .0085, 1, 5), new T.MeshStandardMaterial({ color: '#fff6e0', roughness: .6, emissive: '#fff0cc', emissiveIntensity: .28 }), NS * SEG * 2); inst.castShadow = true; inst.frustumCulled = false; W.add(inst); const col = new T.Color(); for (let i = 0; i < NS * SEG * 2; i++) inst.setColorAt(i, col.set('#fff'));

const D = window.__s = { mode: 'title', gone: [], w: null, tries: 0, t: 0, hist: [], shot: null, cam, P, W };
let st, A, mj, ids; const u = new Array(12).fill(0), goal = new Array(12).fill(0), pull = {}; let x0 = 0, phase = 0, act = null, blend = 0, from = new Array(12).fill(0), learn = null, view = 0, hold = null, tool = false, hot = null;
const say = (a, b = '', h = 0) => { const e = $('#say'); e.replaceChildren(a, ...(b ? [Object.assign(document.createElement('small'), { textContent: b })] : [])); e.classList.toggle('v', !!a); clearTimeout(say.t); if (h) say.t = setTimeout(() => e.classList.remove('v'), h * 1000); };
const workers = [], want = Math.max(2, Math.min(low ? 3 : 7, (navigator.hardwareConcurrency || 4) - 1)); let jid = 0; const jobs = {};
for (let i = 0; i < want; i++) { const w = new Worker('worker.js', { type: 'module' }); w.onmessage = e => { jobs[e.data.id]?.(e.data.out); delete jobs[e.data.id]; }; workers.push(w); }
const evalAll = ws => Promise.all(workers.map((k, i) => { const part = ws.filter((_, j) => j % workers.length === i), id = ++jid; return part.length ? new Promise(r => { jobs[id] = r; k.postMessage({ id, ws: part, gone: D.gone }); }) : []; })).then(a => a.flat());
const change = m => { from = [...u]; blend = 0; phase = 0; x0 = u[0]; D.mode = m; };
const names = { headL: 'left head string', headR: 'right head string', shL: 'left shoulder string', shR: 'right shoulder string', seat: 'back string', handL: 'left hand string', handR: 'right hand string', kneeL: 'left knee string', kneeR: 'right knee string' };

async function rehearse(first) {
  const me = learn = {}; act = null; const L = new Learner(first ? ZERO : D.w, first ? ZSIG : HURT, { pop: low ? 36 : 48 }), rounds = first ? 26 : 22; D.hist = []; let n = 0; $('#chart').classList.add('v'); $('#walk').disabled = true; let before = null;
  if (!first) { const had = D.best?.score, [r] = await evalAll([D.w]); if (learn !== me) return; before = r; say(had - r.score > .25 ? 'The old walk no longer fits.' : 'She hardly needed that one.', had - r.score > .25 ? 'The hand starts trying again, from the walk it knows.' : 'The hand looks for a better walk anyway.'); }
  while (L.g < rounds && learn === me) {
    const t0 = performance.now(), ws = L.ask(), out = await evalAll(ws); if (learn !== me) return; const old = L.best.score, b = L.tell(out); n += ws.length; D.tries = n; D.hist.push(b.score); D.w = b.w; if (b.score > old + .02 || D.mode !== 'walk') change('walk');
    $('#n').textContent = n; $('#st').textContent = `score ${b.score.toFixed(1)}: ${b.steps} steps, ${b.dist.toFixed(1)} m`; const lo = Math.min(first ? 3 : before.score, ...D.hist) - .2, hi = Math.max(...D.hist) + .3, h = first ? D.hist : [before.score, ...D.hist]; $('#chart path').setAttribute('d', h.map((s, i) => `${i ? 'L' : 'M'}${(i / (rounds - (first ? 1 : 0)) * 300).toFixed(1)} ${(82 - (s - lo) / (hi - lo) * 76).toFixed(1)}`).join(''));
    if (first) { if (L.g === 1) say('It knows nothing yet.', `It tries ${L.pop} ways of pulling, keeps the best ten, and tries again near those.`); if (L.g === 10) say('Now it pulls one knee, then the other.', 'It gets points for real steps. It loses points when her feet slide or she hangs in the air.'); }
    const pace = still ? 0 : (first ? 1050 : 850) - (performance.now() - t0); if (pace > 0) await new Promise(r => setTimeout(r, pace));
  }
  if (learn !== me) return; learn = null; D.best = L.best; $('#walk').disabled = false; $('#walk').setAttribute('aria-pressed', 'true');
  if (first) { D.whole = D.w; D.wholeScore = L.best.score; say(`${n.toLocaleString('en')} tries later, she walks.`, 'Ask her for something. Or cut a string, and see what the hand does.', 12); } else say(`It found another way with ${left(9 - D.gone.length)}.`, `Its score was ${before.score.toFixed(1)} after the cut and is ${L.best.score.toFixed(1)} now. Whole, she had ${D.wholeScore.toFixed(1)}.`, 12); setTimeout(() => learn || $('#chart').classList.remove('v'), 12000);
}
const left = n => ['no strings', 'one string', 'two strings', 'three strings', 'four strings', 'five strings', 'six strings', 'seven strings', 'eight strings', 'nine strings'][n];
const key = () => !D.gone.includes('headL') || !D.gone.includes('headR');
function cut(n) {
  if (D.gone.includes(n)) return; D.gone.push(n); st.cut(D.gone); A?.snip(); navigator.vibrate?.(40); arm(false); $('#mend').hidden = false; pull[n] = 0; snipT[n] = performance.now() / 1000; learn = null;
  if (['headL', 'headR', 'shL', 'shR'].every(k => D.gone.includes(k)) || D.gone.length > 6) { change('rest'); $('#walk').disabled = true; $('#walk').setAttribute('aria-pressed', 'false'); $('#chart').classList.remove('v'); say('There is too little left to hold her.', 'The hand waits. You can mend the strings.'); return; }
  say(`You cut the ${names[n]}.`, 'Can the old walk still work without it?'); setTimeout(() => { if (D.gone.includes(n) && !learn) rehearse(false); }, 1900);
}
const FACE = 1.1; // she turns to the audience when she is not walking
const snipT = {}, arm = v => { tool = v; $('#scissors').setAttribute('aria-pressed', v); document.body.style.cursor = v ? 'crosshair' : ''; if (v) say('Which one?', 'Tap a string to cut it.'); };
$('#start').onclick = async () => { if (!st) return; document.body.classList.add('on'); A ||= new Sound(); A.C.resume(); D.start = performance.now(); rehearse(true); };
$('#walk').onclick = () => { if (D.mode === 'walk') { change('rest'); $('#walk').setAttribute('aria-pressed', 'false'); } else { change('walk'); $('#walk').setAttribute('aria-pressed', 'true'); } };
for (const b of document.querySelectorAll('[data-act]')) b.onclick = () => { if (learn) { say('It is still rehearsing.', '', 3); return; } act = ACTS[b.dataset.act]; change('act'); $('#walk').setAttribute('aria-pressed', 'false'); $('#say').classList.remove('v'); };
$('#scissors').onclick = () => { if (tool) { arm(false); $('#say').classList.remove('v'); } else arm(true); };
$('#mend').onclick = () => { learn = null; D.gone = []; st.cut([]); D.w = D.whole || D.w; if (D.best) D.best = { ...D.best, score: D.wholeScore }; change('walk'); $('#walk').disabled = false; $('#walk').setAttribute('aria-pressed', 'true'); $('#mend').hidden = true; $('#chart').classList.remove('v'); say('Nine strings again.', 'It still remembers the first walk.', 6); for (const k in snipT) delete snipT[k]; };

// picking and pulling strings: nearest string on the screen
const seg = new Array(NS).fill(0).map(() => [new T.Vector3(), new T.Vector3()]), v = new T.Vector3(), v2 = new T.Vector3();
function near(e) { const px = e.clientX, py = e.clientY; let best = null, bd = low ? 34 : 20; STRINGS.forEach((n, i) => { if (D.gone.includes(n)) return; const p = q => { v.copy(q).project(cam); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; }, [ax, ay] = p(seg[i][0]), [bx, by] = p(seg[i][1]), dx = bx - ax, dy = by - ay, k = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy))), d = Math.hypot(ax + dx * k - px, ay + dy * k - py); if (d < bd) { bd = d; best = n; } }); return best; }
let drag = null; const cv = R.domElement; let orbit = -.02, tilt = 0;
cv.onpointerdown = e => { if (!st || D.mode === 'title') return; const n = near(e); if (tool && n) return cut(n); drag = { n: tool ? null : n, x: e.clientX, y: e.clientY, o: orbit, t: tilt }; cv.setPointerCapture(e.pointerId); if (n && !tool) { A?.hit(300, .2); } };
cv.onpointermove = e => { if (drag?.n) pull[drag.n] = Math.max(-.25, Math.min(.3, (drag.y - e.clientY) / innerHeight * .9)); else if (drag) { orbit = Math.max(-.95, Math.min(.95, drag.o - (e.clientX - drag.x) / innerWidth * 2.2)); tilt = Math.max(-.1, Math.min(.5, drag.t + (e.clientY - drag.y) / innerHeight)); } else { hot = near(e); cv.style.cursor = tool ? 'crosshair' : hot ? 'ns-resize' : 'grab'; } };
cv.onpointerup = cv.onpointercancel = () => { if (drag?.n) pull[drag.n] = 0; drag = null; };

const Q = new T.Quaternion(), Y = new T.Vector3(0, 1, 0), m4 = new T.Matrix4(), sc1 = new T.Vector3(), aPos = new T.Vector3(), bPos = new T.Vector3(), prevFoot = { shinL: 1, shinR: 1 };
function control(dt) {
  phase += dt; blend = Math.min(1, blend + dt / .55); const e = blend * blend * (3 - 2 * blend); let g;
  if (D.mode === 'walk' && D.w) { g = walkU(D.w, phase); g[0] += x0; } else if (D.mode === 'act' && act) { g = actU(act, phase); g[0] += x0; if (phase > actEnd(act) + .2) { change('rest'); act = null; } } else { g = actU([[0, {}]], 0); g[0] = x0; if (D.mode === 'title' && !still) { const b = Math.sin(phase * .9); g[2] = .12 * Math.sin(phase * .45); g[9] += .02 + .02 * b; } }
  if (D.mode !== 'walk') g[2] -= FACE; for (let i = 0; i < 12; i++) { let q = from[i] + (g[i] - from[i]) * e; if (i > 2) { q += pull[STRINGS[i - 3]] || 0; q = Math.max(-.5, Math.min(.5, q)); } u[i] += (q - u[i]) * Math.min(1, dt * 60); }
}
function piece(k, a, b) { const L = v.copy(b).sub(a).length() || 1e-4; m4.compose(v2.copy(a).lerp(b, .5), Q.setFromUnitVectors(Y, v.divideScalar(L)), sc1.set(1, L, 1)); inst.setMatrixAt(k, m4); }
const site = (body, p, out) => { const i = ids[body], x = st.d.xpos, q = st.d.xmat; return out.set(...[0, 1, 2].map(k => (x[i * 3 + k] + q[i * 9 + 3 * k] * p[0] + q[i * 9 + 3 * k + 1] * p[1] + q[i * 9 + 3 * k + 2] * p[2]) * S)); };
const AT = { headL: ['head', [0, .045, .068]], headR: ['head', [0, -.045, .068]], shL: ['chest', [0, .07, .143]], shR: ['chest', [0, -.07, .143]], seat: ['hips', [-.045, 0, .015]], handL: ['foreL', [.015, 0, -.1]], handR: ['foreR', [.015, 0, -.1]], kneeL: ['legL', [.02, 0, -.108]], kneeR: ['legR', [.02, 0, -.108]] };
function pose(now) {
  const q = st.d.xquat, x = st.d.xpos; for (const n in P) { const i = ids[n]; P[n].position.set(x[i * 3] * S, x[i * 3 + 1] * S, x[i * 3 + 2] * S); P[n].quaternion.set(q[i * 4 + 1], q[i * 4 + 2], q[i * 4 + 3], q[i * 4]); } const b = ids.bar; bot.car.position.set(x[b * 3] * S, x[b * 3 + 1] * S, 0); bot.car.quaternion.set(q[b * 4 + 1], q[b * 4 + 2], q[b * 4 + 3], q[b * 4]);
  STRINGS.forEach((n, i) => { const w = ids['w_' + n], [bo, p] = AT[n]; aPos.set(x[w * 3] * S, x[w * 3 + 1] * S, x[w * 3 + 2] * S); bot.fingers[n].position.z = x[w * 3 + 2] * S; site(bo, p, bPos); seg[i][0].copy(aPos); seg[i][1].copy(bPos); const base = i * SEG * 2, cutT = D.gone.includes(n) ? now - snipT[n] : -1; const c = n === hot || n === drag?.n ? (tool ? '#ff5a4a' : '#7fe3ff') : tool ? '#ffb3a8' : '#ffffff'; for (let k = 0; k < SEG * 2; k++) inst.setColorAt(base + k, col.set(c));
    const pa = new T.Vector3(), pb = new T.Vector3();
    if (cutT < 0) { const gap = Math.max(0, LEN[n] * S - aPos.distanceTo(bPos)), sag = Math.sqrt(gap * aPos.distanceTo(bPos) * .16), dir = Math.sign(p[1] || -1) * .5; for (let k = 0; k < SEG * 2; k++) { const f = z => { const o = z ? pb : pa, t = (k + z) / (SEG * 2), s = 4 * t * (1 - t) * sag; o.copy(aPos).lerp(bPos, t); o.y += s * dir; o.x -= s * .55; return o; }; piece(base + k, f(0), f(1)); } }
    else { const curl = Math.exp(-cutT * 1.5) * 1.1, sw = Math.sin(cutT * 7) * curl; for (let k = 0; k < SEG; k++) { const f = z => { const o = z ? pb : pa, t = (k + z) / SEG; return o.set(aPos.x + sw * t * t * .9 + Math.sin(t * 9) * .05 * t, aPos.y + Math.cos(t * 7) * .06 * t, aPos.z - t * 4.2 * (1 - curl * .35)); }; piece(base + k, f(0), f(1)); } const out = p[1] ? Math.sign(p[1]) : 0; for (let k = 0; k < SEG; k++) { const f = z => { const o = z ? pb : pa, t = (k + z) / SEG, fall = Math.min(1, cutT * 2.2); return o.set(bPos.x - .5 * t * (out ? .3 : 1) + Math.sin(t * 8) * .05, bPos.y + out * (.55 * Math.sin(Math.min(1, t * 2.2) * 1.57)), Math.max(.03, bPos.z + (1 - fall) * t * 3 + fall * (.18 * Math.sin(Math.min(1, t * 3) * 3.14) - t * 1.9))); }; piece(base + SEG + k, f(0), f(1)); } } }); inst.instanceMatrix.needsUpdate = inst.instanceColor.needsUpdate = true;
}
let last = 0, acc = 0, cx = 0, dist = 24; const look = new T.Vector3();
function frame(ms) {
  requestAnimationFrame(frame); const now = ms / 1000, dt = Math.min(.05, now - last || .016); last = now; const w = innerWidth, h = innerHeight; if (cv.width !== Math.floor(w * R.getPixelRatio()) || cv.height !== Math.floor(h * R.getPixelRatio())) R.setSize(w, h, false); cam.aspect = w / h;
  if (!st) return; acc += D.freeze ? 0 : dt; let n = 0; while (acc >= DT && n++ < 14) { control(DT); st.tick(u); acc -= DT; } if (n >= 14) acc = 0;
  for (const f of ['shinL', 'shinR']) { const z = st.d.xpos[ids[f] * 3 + 2]; const q = st.d.xmat, i = ids[f] * 9, fz = z + q[i + 6] * .018 - q[i + 8] * .134; if (fz < .008 && prevFoot[f] > .014) A?.foot(Math.min(.8, prevFoot[f + 'h'] * 9 || .3)); prevFoot[f + 'h'] = fz < .008 ? 0 : Math.max(prevFoot[f + 'h'] || 0, fz); prevFoot[f] = fz < .008 ? 0 : Math.max(prevFoot[f], fz); }
  pose(now); A?.music(D.mode === 'walk' && !learn, D.gone.length); const hx = st.d.xpos[ids.hips * 3] * S; cx += (hx - cx) * Math.min(1, dt * 3);
  for (const c of sc.cards) c.position.x = c.userData.x + Math.round((cx - c.userData.x) / sc.loop) * sc.loop; floor.position.x = Math.round(cx / 8) * 8; rail.position.x = cx; sky.position.x = cx; for (const q of bot.car.children) if (q.userData.wheel) q.rotation.y = -bot.car.position.x / .3;
  spot.position.set(cx - 5, -13, 19); spot.target.position.set(cx, 0, 2.2); cool.position.set(cx + 6, -8, 12); cool.target.position.set(cx, 0, 2); rim.position.set(cx + 5, 9, 15); rim.target.position.set(cx, 0, 3.5);
  M.eye.emissiveIntensity = learn ? 3.2 + 1.8 * Math.sin(now * 9) : 4;
  const ti = D.mode === 'title', por = cam.aspect < .8; view += ((ti ? 1 : 0) - view) * Math.min(1, dt * 1.6); const zoom = por ? 1.5 : 1, th = orbit + (ti ? .16 * Math.sin(now * .22) : 0); dist = 20.5 * zoom * (1 - view * .15); const H = por ? 6.2 : 6.25, ox = por ? 0 : -view * 3.4;
  look.set(cx + ox, 0, por ? H + .1 - view * 1.1 : H - .3 - view * 1.2); cam.position.set(cx + ox + Math.sin(th) * dist * .98, -Math.cos(th) * dist, H - 1.2 + tilt * dist * .6 - view * 1.2); cam.fov = 40; if (D.shot) { cam.position.set(cx + D.shot.p[0], D.shot.p[1], D.shot.p[2]); look.set(cx + D.shot.l[0], D.shot.l[1], D.shot.l[2]); cam.fov = D.shot.fov || 32; } cam.lookAt(look); cam.updateProjectionMatrix(); R.render(W, cam);
}
load({ locateFile: f => f }).then(m => { mj = m; st = new Stage(mj); D.st = st; ids = { ...st.b }; for (const n of STRINGS) ids['w_' + n] = mj.mj_name2id(st.m, mj.mjtObj.mjOBJ_BODY.value, 'w_' + n); const g = actU([[0, {}]], 0); u.splice(0, 12, ...g); from = [...g]; for (let i = 0; i < 500; i++) st.tick(u); D.ready = true; D.cut = cut; D.rehearse = rehearse; D.change = change; D.u = u; requestAnimationFrame(frame); });
