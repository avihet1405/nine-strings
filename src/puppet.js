// A wooden marionette, 60 cm tall, with no motors. Units: metres, kilograms, seconds.
// Each of the nine strings is a tendon that can only pull: it goes slack when short of its length.
const f = n => (+n).toFixed(4);
export const STRINGS = ['headL', 'headR', 'shL', 'shR', 'seat', 'handL', 'handR', 'kneeL', 'kneeR'];
export const TOP = 1.0; // height of the robot's gantry above the stage
const M = { // where a string is tied on, seen in the standing pose
  headL: [0, .05, .57], headR: [0, -.05, .57], shL: [0, .075, .44], shR: [0, -.075, .44], seat: [-.05, 0, .30], handL: [.02, .13, .22], handR: [.02, -.13, .22], kneeL: [.035, .04, .15], kneeR: [.035, -.04, .15] };
export const TIE = M;
export function xml() {
  const site = (n, p, o) => `<site name="${n}" pos="${f(p[0] - o[0])} ${f(p[1] - o[1])} ${f(p[2] - o[2])}" size=".004"/>`;
  const arm = (s, y) => { const o = [0, y, .43]; return `<body name="arm${s}" pos="0 ${f(y)} .15"><joint name="sh${s}y" axis="0 1 0" range="-170 60"/><joint name="sh${s}x" axis="1 0 0" range="${s === 'L' ? '-15 110' : '-110 15'}"/><geom type="capsule" fromto="0 0 0 0 ${f(Math.sign(y) * .02)} -.10" size=".013" mass=".03"/>
    <body name="fore${s}" pos="0 ${f(Math.sign(y) * .02)} -.105"><joint name="el${s}" axis="0 1 0" range="-140 0"/><geom type="capsule" fromto="0 0 0 0 0 -.085" size=".011" mass=".022"/><geom name="hand${s}" type="sphere" pos="0 0 -.105" size=".018" mass=".025"/><site name="hand${s}" pos=".015 0 -.105" size=".004"/></body></body>`; };
  const leg = (s, y) => `<body name="leg${s}" pos="0 ${f(y)} -.02"><joint name="hip${s}y" axis="0 1 0" range="-110 35"/><joint name="hip${s}x" axis="1 0 0" range="-12 12"/><geom type="capsule" fromto="0 0 -.01 0 0 -.115" size=".018" mass=".06"/><site name="knee${s}" pos=".02 0 -.11" size=".004"/>
    <body name="shin${s}" pos="0 0 -.125"><joint name="kn${s}" axis="0 1 0" range="0 125"/><geom type="capsule" fromto="0 0 -.012 0 0 -.10" size=".014" mass=".045"/><geom name="foot${s}" type="box" pos=".018 0 -.122" size=".042 .02 .012" mass=".07"/></body></body>`;
  const tops = STRINGS.map((n, i) => { const p = M[n]; return `<body name="w_${n}" pos="${f(p[0])} ${f(p[1] * 1.5)} ${TOP}"><joint name="c_${n}" type="slide" axis="0 0 1" damping="6" range="-.6 .6"/><geom type="sphere" size=".008" mass=".05" contype="0" conaffinity="0"/><site name="t_${n}" size=".004"/></body>`; }).join('');
  return `<mujoco><option timestep=".004" integrator="implicitfast" iterations="12" ls_iterations="12"/><default><joint damping=".004" armature=".00004"/><geom friction=".9 .02 .001" condim="3" contype="1" conaffinity="2" solref=".01 1"/></default><worldbody>
  <geom name="stage" type="plane" size="0 0 1" contype="2" conaffinity="1"/>
  <body name="bar" pos="0 0 0"><joint name="barx" type="slide" axis="1 0 0" damping="30"/><joint name="bary" type="slide" axis="0 1 0" damping="30"/><joint name="yaw" axis="0 0 1" damping="4"/><geom type="box" size=".05 .05 .01" pos="0 0 ${TOP + .1}" mass="1.5" contype="0" conaffinity="0"/>${tops}</body>
  <body name="hips" pos="0 0 .285"><freejoint/><geom type="ellipsoid" size=".04 .055 .035" mass=".11"/><site name="seat" pos="-.045 0 .01" size=".004"/>
    <body name="chest" pos="0 0 .03"><joint name="wy" axis="0 1 0" range="-25 60"/><joint name="wx" axis="1 0 0" range="-20 20"/><joint name="wz" axis="0 0 1" range="-30 30"/><geom type="ellipsoid" pos="0 0 .075" size=".04 .062 .075" mass=".15"/><site name="shL" pos="0 .07 .14" size=".004"/><site name="shR" pos="0 -.07 .14" size=".004"/>
      ${arm('L', .085).replace('pos="0 0.0850 .15"', 'pos="0 0.0850 .13"')}${arm('R', -.085).replace('pos="0 -0.0850 .15"', 'pos="0 -0.0850 .13"')}
      <body name="head" pos="0 0 .165"><joint name="nky" axis="0 1 0" range="-35 45"/><joint name="nkx" axis="1 0 0" range="-25 25"/><joint name="nkz" axis="0 0 1" range="-50 50"/><geom type="ellipsoid" pos=".004 0 .055" size=".045 .042 .055" mass=".09"/><site name="headL" pos="0 .045 .065" size=".004"/><site name="headR" pos="0 -.045 .065" size=".004"/></body></body>
    ${leg('L', .035)}${leg('R', -.035)}</body></worldbody>
  <tendon>${STRINGS.map(n => `<spatial name="${n}" limited="true" range="0 ${f(LEN[n])}" solreflimit=".012 1" solimplimit=".9 .98 .002"><site site="t_${n}"/><site site="${n}"/></spatial>`).join('')}</tendon>
  <actuator><position joint="barx" kp="900" dampratio="1"/><position joint="bary" kp="900" dampratio="1"/><position joint="yaw" kp="60" dampratio="1"/>${STRINGS.map(n => `<position joint="c_${n}" kp="700" dampratio="1" ctrlrange="-.6 .6" forcerange="-40 40"/>`).join('')}</actuator></mujoco>`;
}
// string lengths: straight distance in the standing pose
export const LEN = Object.fromEntries(Object.entries({ headL: .945, headR: .945, shL: 1.065, shR: 1.065, seat: 1.235, handL: 1.27, handR: 1.27, kneeL: 1.375, kneeR: 1.375 }).map(([n, l]) => [n, l - (1.55 - TOP)]));
