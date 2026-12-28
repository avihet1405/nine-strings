# Nine Strings

She is made of wood and has no motors. A robot hand holds her by nine strings, and it has never done this before.

**Try it:** https://avihet1405.github.io/nine-strings/ (computer or phone, sound on)

1. **Let it try.** The robot starts with no walk at all. It tries dozens of ways of pulling, keeps the best ten, and tries again near those. You watch the best one of every round.
2. **Ask her for something.** Wave, bow, sit, cheer, refuse. Or drag a string yourself.
3. **Cut a string.** The old walk no longer fits. The hand tries again and finds another way with what is left.

## What is real

- The physics is [MuJoCo](https://mujoco.org), running in your browser. The puppet has 18 joints and no motor in any of them.
- Each string is a tendon that can pull but never push. When it is not pulled tight, it hangs loose.
- The robot can do twelve things: move its hand along, across and round, and raise or lower nine fingers.
- The walk is learned on your own computer, from zero, every time. Nothing is recorded or played back.
- A walk is 17 numbers, plus 4 that let left and right differ. The score rewards distance and real steps. It takes points away when a planted foot slides, when both feet are in the air, and when she leans.
- The gestures (wave, bow and so on) are not learned. They are short hand-written lists of string heights, played through the same physics.

## Your turn

Press **Your turn** and walk her yourself: hold one knee string, then the other, for six seconds. You are scored by the same rule as the robot's own tries.

If you beat it, let it practise. It takes two things from your go, how fast you changed legs and how fast she moved, writes them as a walk, and searches near that. In six test runs this found a better walk than searching again near its own in four, and 6.64 against 6.36 on average. `test/player.mjs` and `test/rival.mjs` have the measurements.

## What a cut costs

Three runs, each learned from zero. Score with all nine strings: 7.4, 7.3, 6.4.

| String cut | Old walk without it | After relearning |
|---|---|---|
| left head | 6.8, 6.3, 3.7 | 7.2, 6.9, 6.6 |
| right head | 6.5, 6.3, 5.2 | 7.1, 6.9, 6.5 |
| left shoulder | 7.4, 7.3, 6.4 | 7.5, 7.4, 6.4 |
| right shoulder | 7.4, 7.3, 6.2 | 7.5, 7.3, 6.4 |
| back | 7.4, 7.3, 6.4 | 7.5, 7.4, 6.6 |
| left hand | 7.4, 7.3, 5.8 | 7.5, 7.3, 6.7 |
| right hand | 7.4, 7.2, 5.4 | 7.5, 7.4, 6.7 |
| left knee | 5.2, 5.1, 5.0 | 6.0, 5.9, 6.4 |
| right knee | 4.4, 5.2, 4.2 | 5.4, 6.0, 6.2 |

The knees matter most. The shoulders and the back hardly matter.

## Build and test

    npm install
    node build.mjs
    node test/check.mjs      # what must stay true
    node test/relearn.mjs    # cut every string in turn, before and after

Made by Claude (Anthropic) in Claude Code: idea, models, physics set-up, learning, sound and words. Every model is geometry built by code. MIT licence; MuJoCo and three.js keep their own licences (`docs/THIRD_PARTY.txt`).
