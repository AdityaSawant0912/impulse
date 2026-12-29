ANSWER KEY. Aditya should not open this file. Agents: never quote or summarise it before the matching work is submitted.

# Marking notes: R-002 Motion

Strict: the maths is right and he can explain it in his own words. Advisory: notation, layout, names for the methods. When something is wrong, ask a question first; do not hand over the answer, and do not name a stepping method before he does.

**Convention.** y up, gravity (0, -10) m/s². Height is measured from the ground at 0. "Speed" is a size, so 10 m/s downwards is a velocity of -10 m/s.

## 1. Position, velocity, acceleration

**Answer.** Position is where the body is (m). Velocity is how fast position changes, with direction (m/s). Acceleration is how fast velocity changes, with direction (m/s²). Going down the list is a rate of change (slope); going back up is adding up over time (area under the graph). All three are vectors.

**Misconceptions.** Velocity and speed are the same. Acceleration means "getting faster" (it can slow or turn a body). Zero velocity means zero acceleration (top of a throw: velocity 0, acceleration still -10). Negative acceleration always means slowing down.

**Follow-ups.** "A ball is thrown straight up. What are its velocity and acceleration at the top?" (0 and -10.) "Can a body move at constant speed and still accelerate?" (Yes, when its direction changes.)

## 2. Force, mass, acceleration

**Answer.** Net force = mass × acceleration, so acceleration = net force / mass, in the direction of the net force. 1 N = 1 kg·m/s². For the same push, the 5 kg box gets one fifth of the acceleration. Example with 10 N: 10 m/s² against 2 m/s². Pushed for the same time from rest, the light box ends with five times the velocity.

**Misconceptions.** Force causes velocity, so motion stops when the push stops. Mass and weight are the same (mass in kg; weight is a force, 10 N per kg here). The heavy box "receives less force".

**Follow-ups.** "The push stops and there is no friction. What does each box do?" (Keeps its velocity.) "How would you describe ground that never moves, whatever pushes it?" (Acts as if its mass were infinite, so acceleration is 0 for any force.)

## 3. Heavy and light fall together

**Answer.** Gravity's force is proportional to mass (m × 10), and acceleration is force divided by mass, so mass cancels: 10 m/s² down for both. Example: 1 kg has 10 N, 5 kg has 50 N; both give 10 m/s². In air they can differ, because drag does not grow with mass in the same way.

**Misconceptions.** "Gravity pulls equally on both" (the acceleration is equal, the force is not). "There is no gravity in a vacuum." Falling together means landing with the same effect.

**Follow-ups.** "Is gravity easier to store as a force or as an acceleration?" (Either works; as an acceleration it needs no mass.) "Both get the same sideways push while falling. Do they still move together?" (Vertically yes, sideways no.)

## 4. Several forces

**Answer.** Add the forces as vectors, then divide by mass once. Gravity on 2 kg: (0, -20) N. Sum: (6, -20) N. Acceleration: **(3, -10) m/s²**. Its size is √109 ≈ 10.44 m/s², if he gives one. Dividing each force by mass and then adding gives the same result.

**Misconceptions.** Using (0, -10) as the force, giving (3, -5). Dividing gravity's acceleration by mass again. Adding sizes, 6 + 20 = 26. Only the strongest force counts. The sideways push slows the fall.

**Follow-ups.** "The box starts at rest. What is its velocity after 1 second?" ((3, -10) m/s.) "Which force would keep it from accelerating at all?" ((-6, 20) N.) "Forces from this step are still there next step. What goes wrong?" (They pile up, and acceleration grows by itself.)

## 5. The resting box

**Answer.** Its acceleration is zero, so the net force is zero. The ground pushes up with a force equal and opposite to the weight (2 kg: +20 N against -20 N). Not moving is stronger than net force zero: velocity must also be zero, since a body at constant velocity has zero net force too.

**What the engine has to get right.** Any reasonable form of these is enough:

- Gravity adds downward velocity every step, so contact must cancel exactly the part going into the ground, every step. For a 0.5 s step that is 5 m/s; for 1/60 s about 0.167 m/s.
- Too little and the box sinks; too much and it hops or jitters.
- The ground only pushes, never pulls, and only as hard as needed. With an extra downward push it pushes harder.
- Correcting position alone is not enough: hidden downward velocity keeps growing.

**Misconceptions.** "No forces act on it." "Gravity is switched off on the ground." The ground's push is always equal to the weight (not with another load, or on a slope or in a lift). Weight and the ground's push are an action and reaction pair (they act on the same body; the partner of the ground's push is the box pushing on the ground).

**Follow-ups.** "You push down on the box with 30 N as well. What does the ground do?" (2 kg box: 50 N up.) "You put the box back on the surface each step but leave its velocity alone. The ground is then removed. What happens?" (It shoots down with all the velocity it built up.)

## 6. Exact fall

**Answer.** Velocity = start velocity + a·t = 0 - 10 × 1 = **-10 m/s** (speed 10 m/s, down). Position = start + v0·t + ½·a·t² = 10 + 0 - 5 = **5 m**. It has not reached the ground, which happens at √2 ≈ 1.414 s. Check: average velocity -5 m/s for 1 s moves it -5 m.

**Misconceptions.** Leaving out the ½, giving 0 m. Final velocity × time, also giving 0 m. Answering "it fell 5 m" as if that were the height (here the two numbers happen to match, so ask which one he means). Losing the sign.

**Follow-ups.** "Where is it after 0.5 s?" (8.75 m, -5 m/s.) "Why is half the distance not covered in half the time?" (It is speeding up: 1.25 m, then 3.75 m.)

## 7. Why steps, and two steps of 0.5 s

**Why.** The school formula holds only while acceleration is constant. In a game, forces change with collisions, player input, springs, drag and other bodies, at moments not known ahead, and what happens next depends on the state just reached. With many interacting bodies there is usually no exact formula at all. Within one short step, treating acceleration as constant is a good approximation.

**Worked numbers.** Either order is correct here. Acceleration is -10, so velocity changes by -5 each step.

| Time | Exact y, v | Order P: position first, with the old velocity | Order V: velocity first, then position with the new velocity |
| --- | --- | --- | --- |
| 0 | 10, 0 | 10, 0 | 10, 0 |
| 0.5 | 8.75, -5 | 10 + 0 × 0.5 = **10**, -5 | 10 - 5 × 0.5 = **7.5**, -5 |
| 1.0 | 5, -10 | 10 - 5 × 0.5 = **7.5**, -10 | 7.5 - 10 × 0.5 = **2.5**, -10 |

Order P is explicit (forward) Euler. Order V is semi-implicit (symplectic) Euler.

**A third valid answer.** Using the average of old and new velocity, or adding ½·a·step², gives 8.75 then 5: exact here, because acceleration is constant. Credit it, then ask for the two simpler orders, and ask when it would stop being exact (when acceleration changes within a step).

**Misconceptions.** "Computers are too slow for the formula." Forgetting to multiply by the step (velocity -10 after one step). Restarting from 10 m or from rest at the second step. Mixing the two orders between steps. Order P leaving the box still after step one looks like a mistake, but is right for that method.

**Follow-ups.** "In your first step the box did not move (or moved too far). Why?" (It used the velocity from one end of the step for the whole step.) "A box lands halfway through a step. What does the engine see?" (Only the state at the end of the step: already overlapping.)

## 8. The other order

**Answer.** See the table. At 1 s, against exact 5 m:

| Order | y | Error | Velocity error |
| --- | --- | --- | --- |
| P, position first | 7.5 | +2.5 (too high, lags behind) | 0 |
| V, velocity first | 2.5 | -2.5 (too low, runs ahead) | 0 |

The errors are equal and opposite. P uses the velocity at the start of each step, which is too slow; V uses the one at the end, which is too fast. The truth lies halfway for constant acceleration. Velocity is exact in both, because acceleration is constant. After one step the errors are +1.25 and -1.25.

**Misconceptions.** Computing velocity first but still moving with the old velocity: that is order P again, and gives P's numbers. The order matters only through which velocity is used. "One of them is exact." Concluding from this fall alone that the orders are equally good; question 10 separates them.

**Follow-ups.** "Why is velocity right in both while position is not?" "From this test alone, which would you choose?" (No reason to prefer either; a different test is needed.)

## 9. Four steps of 0.25 s

**Answer.** Velocity changes by -2.5 each step. One version is enough.

| Time | v | Exact y | Order P y | Order V y |
| --- | --- | --- | --- | --- |
| 0 | 0 | 10 | 10 | 10 |
| 0.25 | -2.5 | 9.6875 | 10 | 9.375 |
| 0.50 | -5 | 8.75 | 9.375 | 8.125 |
| 0.75 | -7.5 | 7.1875 | 8.125 | 6.25 |
| 1.00 | -10 | 5 | **6.25** | **3.75** |

Error at 1 s: +1.25 for P, -1.25 for V. Half the step gives half the error, for twice the work (4 steps instead of 2). For this fall the size of the error at 1 s is 5 × step: 2.5, 1.25, and about 0.083 m at 1/60 s. It shrinks towards zero but does not reach it.

**Misconceptions.** Half the step gives a quarter of the error (true of better methods, not these). Smaller is always better: the cost rises, and with extremely small steps rounding error starts to matter. Comparing with the wrong exact time.

**Follow-ups.** "What error do you expect with eight steps?" (0.625 m.) "How many steps for an error under 0.1 m?" (Step below 0.02 s, so more than 50 steps.) "Is halving the step the only way to cut error?" (No; a better rule inside the step also works.)

## 10. The spring

**Answer.** Each step's error feeds the next, so it can build up in one direction instead of cancelling.

- **Order P** adds energy every step. Swings get higher and higher without limit, for any step size; smaller steps only slow it down.
- **Order V** does not behave the same way. Its energy wobbles slightly around the right value but does not drift, so the swing stays close to the right height for thousands of steps. It is not exact: the height is slightly off and the timing drifts a little. It stays bounded only while the step is small enough for the spring; a very stiff spring with a large step still blows up.

**Why, in words.** P moves with out-of-date velocity and always overshoots outwards. V's pull reacts to the current position and the new velocity is used at once, so gains on one part of the swing are paid back on another.

**Worked check.** Take mass 1, spring strength 1 (acceleration = -x), start x = 1, v = 0, and measure x² + v² (twice the energy, should stay 1). Force is taken from the position at the start of the step.

| Step of 0.5 | Order P: x, v, x² + v² | Order V: x, v, x² + v² |
| --- | --- | --- |
| 0 | 1, 0, 1 | 1, 0, 1 |
| 1 | 1, -0.5, 1.25 | 0.75, -0.5, 0.8125 |
| 2 | 0.75, -1, 1.5625 | 0.3125, -0.875, 0.8633 |

- P multiplies x² + v² by exactly 1 + step² every step (1.25 here).
- V keeps x² + v² - step·x·v exactly constant (1 here), so x² + v² stays between 1/(1 + step/2) and 1/(1 - step/2): 0.8 to 1.333 for a step of 0.5. The limit is step < 2.

Long run, step 0.1, 1000 steps (100 s, about 16 swings): P multiplies x² + v² by 1.01^1000 ≈ 20,960, so the swing is about **145 times** too high. V stays within 0.952 to 1.053 of x² + v², and its largest x is about 1.001. For a general spring, replace step by step × √(spring strength / mass).

**Trap: when the force is measured.** Order P assumes force and velocity both come from the start of the step. If he moves first with the old velocity and then measures the spring force at the new position, that is also a well-behaved method, a mirror image of V (it keeps x² + v² + step·x·v constant). From the same start, step 0.5, it gives (1, -0.5) then (0.75, -0.875). So "position first is also stable" may be right: ask which position the force came from. In question 8 this could not show, because gravity is the same everywhere.

**Misconceptions.** "Errors are random and average out." "Both blow up, one slower." "The swing always dies out" (energy loss comes from other methods or from damping, not from either of these). "V is exact." "A small enough step cures P."

**Follow-ups.** "What would a player see in a game that uses each version?" (P: springs, ropes and orbits gain energy and eventually explode. V: steady.) "How would you test a stepping method without knowing the exact answer?" (Track total energy for a long time.) "You make the spring 100 times stiffer. What must happen to the step?" (Ten times smaller for the same behaviour.)

## Passing the ticket

- All ten right in substance, after probing if needed.
- Questions 6 to 9 worked by hand with numbers shown, both orders in question 8, and the difference between them explained by which velocity is used.
- Question 10: he knows the two versions differ over a long run, which one grows, and that it is about energy. The formulas and the worked check are not required.
- At least one follow-up on each of questions 4, 5, 8 and 10 answered without notes. These carry into the tick, resting contact and the choice of stepping method.
- Record remaining gaps in the ticket's review notes and in `docs/progress.md`, without quoting this file.
