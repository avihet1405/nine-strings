import load from '@mujoco/mujoco'; import { Stage, scoreWalk } from './robot.js';
let st; const ready = load({ locateFile: f => new URL(f, self.location.href).href }).then(mj => { st = new Stage(mj); });
onmessage = async e => { await ready; st.cut(e.data.gone); postMessage({ id: e.data.id, out: e.data.ws.map(w => ({ ...scoreWalk(st, w), w })) }); };
