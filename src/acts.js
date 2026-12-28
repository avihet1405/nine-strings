// Gestures: each act is a list of [time, {string: how far it is raised in metres, x, y, yaw}]. The robot blends between them.
import { STRINGS } from './puppet.js';
const I = { x: 0, y: 1, yaw: 2, ...Object.fromEntries(STRINGS.map((n, i) => [n, i + 3])) };
export const REST = { headL: -.058, headR: -.058, shL: -.045, shR: -.045, seat: -.04, handL: -.06, handR: -.06, kneeL: -.06, kneeR: -.06, x: 0, y: 0, yaw: 0 };
export const ACTS = {
  wave: [[0, {}], [.5, { handR: .34 }], [.8, { handR: .22 }], [1.1, { handR: .36, x: 0 }], [1.4, { handR: .22 }], [1.7, { handR: .36, x: 0 }], [2.0, { handR: .22 }], [2.6, {}]],
  bow: [[0, {}], [.9, { headL: -.24, headR: -.24, shL: -.17, shR: -.17, seat: .0 }], [1.7, { headL: -.25, headR: -.25, shL: -.17, shR: -.17, seat: .0 }], [2.7, {}]],
  sit: [[0, {}], [1.0, { headL: -.26, headR: -.26, shL: -.25, shR: -.25, seat: -.27, kneeL: -.02, kneeR: -.02 }], [3.0, { headL: -.26, headR: -.26, shL: -.25, shR: -.25, seat: -.27, kneeL: -.02, kneeR: -.02 }], [4.2, {}]],
  cheer: [[0, {}], [.4, { handL: .34, handR: .34 }], [.6, { handL: .34, handR: .34, headL: .02, headR: .02, shL: .03, shR: .03, seat: .04, kneeL: .04, kneeR: .04 }], [.85, { handL: .28, handR: .28 }], [1.1, { handL: .34, handR: .34, headL: .02, headR: .02, shL: .03, shR: .03, seat: .04, kneeL: .04, kneeR: .04 }], [1.35, { handL: .28, handR: .28 }], [2.0, {}]],
  no: [[0, {}], [.3, { headL: -.03, headR: -.09, yaw: .25 }], [.7, { headL: -.09, headR: -.03, yaw: -.25 }], [1.1, { headL: -.03, headR: -.09, yaw: .25 }], [1.5, { headL: -.09, headR: -.03, yaw: -.25 }], [2, {}]],
  lookup: [[0, {}], [1.2, { headL: -.02, headR: -.02, shL: -.09, shR: -.09, seat: -.02, handL: .16, handR: .16 }], [3.2, { headL: -.02, headR: -.02, shL: -.09, shR: -.09, seat: -.02, handL: .2, handR: .2 }], [4.2, {}]],
};
export function actU(keys, t) {
  let a = keys[0], b = keys[keys.length - 1]; for (let i = 0; i + 1 < keys.length; i++) if (t >= keys[i][0] && t < keys[i + 1][0]) { a = keys[i]; b = keys[i + 1]; } if (t >= b[0]) a = b;
  const k = b === a ? 1 : (t - a[0]) / (b[0] - a[0]), e = k * k * (3 - 2 * k), A = { ...REST, ...a[1] }, B = { ...REST, ...b[1] }, u = new Array(12); for (const n in I) u[I[n]] = A[n] + (B[n] - A[n]) * e; return u;
}
export const actEnd = k => k[k.length - 1][0];
