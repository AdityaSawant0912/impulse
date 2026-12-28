ANSWER KEY. Aditya should not open this file. Agents: never quote or summarise it before the matching work is submitted.

# Reference architecture (high and mid level)

This is one good design, not the only one. A better idea from Aditya replaces the matching part here. Function-level detail is left out on purpose.

## Shape of the system

Two separate packages: a physics library and an app. The app depends on the library, never the reverse. The library has no windowing, drawing, input or wall-clock dependency.

| Module | Owns | Responsible for | May depend on |
| --- | --- | --- | --- |
| Maths | Nothing (plain values) | Vectors, matrices, rotations, transforms, tolerances | Nothing |
| Shapes | Geometry definitions in local space | Bounds, area, mass properties for a given density, geometric queries | Maths |
| Bodies | Body state: position, orientation, linear and angular velocity, accumulated force and torque, mass and inertia, body kind | Applying forces, advancing velocity and position | Maths, Shapes |
| Collision | Broad-phase structure, current pairs and contacts | Finding possible pairs cheaply, then exact contacts: normal, depth, points | Maths, Shapes, read-only body transforms |
| Solver | Working data for the contacts and joints being solved | Changing velocities (and correcting overlap) so all constraints hold together | Maths, body state, contact data |
| World | The collections of all the above, settings, handles | Order of work in a tick, adding and removing things, the public interface | All of the above |
| App (separate package) | Window, input, camera, time accumulator, colours | Turning real time into ticks, input into commands, state into pictures | Library's public interface only |

Joints, friction, bounciness and sleeping are not a sixth module sitting on top. Friction and bounciness are material data used by the solver; joints are further constraints for the solver; sleeping is a World policy over groups of touching bodies.

## Dependency rules

- Arrows point downwards only: World, then Solver and Collision, then Bodies and Shapes, then Maths. No cycles.
- Collision reports facts and never moves a body or changes a velocity.
- The solver does not know which shapes produced a contact. It sees only contact data, so a new shape needs no solver change.
- Contact data is the boundary between collision and solver. It is the most important interface in the engine: which two bodies, normal with an agreed direction, depth, one or more points, and an identity that survives between ticks.
- Only World knows the order of the stages.

## One tick

1. The app has already applied its commands (forces, impulses, player intent) through the public interface.
2. Gravity and accumulated forces update velocities.
3. Broad phase produces candidate pairs; it may give false positives but never misses a pair.
4. Narrow phase turns candidates into contacts.
5. The solver goes over all contacts and joints repeatedly, adjusting velocities, because fixing one disturbs its neighbours.
6. The corrected velocities advance positions and orientations.
7. Remaining overlap is reduced gently, either here or folded into step 5.
8. Accumulated forces are cleared; contact results are kept for the next tick, events and the debug view.

Acceptable variations: detecting before applying forces; correcting overlap in the velocity stage or in a separate position stage; several small substeps instead of many iterations. The essentials are that velocity is updated before position, all contacts are gathered before any are resolved, and the order is fixed and explainable.

Why the old game failed: it handled one contact at a time, so the correction for one box pushed the player into the other and nothing went back to check. It also had no notion of a set of contacts to satisfy together.

## Time

- The library advances by one fixed step when asked. It never reads a clock.
- The app accumulates real time, runs zero or more steps per frame, and caps the number so that a slow frame cannot snowball.
- The app may blend the previous and current state for smooth drawing. That is presentation only and never feeds back into physics.

## How the app gets state

- World owns all bodies. The app holds small opaque handles, not references. This also suits Rust ownership, since bodies refer to one another through contacts.
- Handles to removed bodies must be detectable, not silently point to a reused slot.
- The app reads through a read-only view: transforms, shapes, and debug data (contacts, normals, bounds, sleeping state).
- Debug information is exposed as data. The library does not draw, even through a callback that mentions colours or screens.
- Changes go in through explicit commands, not by editing internals mid-tick.
- Player movement and jumping is app or game logic built on the public interface. The library offers what it needs, such as contact queries, but has no player concept.

Acceptable alternatives: a copied snapshot per frame (simple and thread-friendly, costs copying) or a debug-draw interface supplied by the app (common in real engines, fine if it speaks in world-space geometry only).

## Testing without a window

- Maths: identities and known values, compared with tolerances.
- Shapes: area, mass properties, bounds.
- Bodies: free fall against the analytic answer, within the error expected of the stepping method; no force means constant velocity.
- Collision: hand-worked pairs, including touching, separated, contained and degenerate cases; swapping the pair flips the normal.
- Solver: momentum is conserved between two free bodies; no energy gain; a resting box stays at rest.
- World scenarios: a box lands and settles; the player against two stacked boxes; five boxes rest without jitter for many ticks.
- Determinism: same build, same inputs, same result. This needs a stable iteration order.
- Package boundary: the library builds and tests with no app or renderer dependency.

## Surviving the order of growth

| Stage | What should change | What should not |
| --- | --- | --- |
| 1. Demo | Boxes only, simple all-pairs check, simple response | The full module structure exists already |
| 2. Stacking | Solver internals, contact persistence | Collision's role, app, public interface |
| 3. Rotation and shapes | Orientation and inertia come into use, new shape pairs, several contact points | Solver's ignorance of shapes |
| 4. Friction, bounce, joints | Material data, new constraint kinds | Tick order, app |
| 5. Performance | Broad-phase internals, storage layout, parallel islands | Public interface, test scenarios |
| 6. 3D | Maths, shapes, narrow phase, inertia, contact points | Layering, tick order, contact boundary, handles, app contract |

Moving to 3D is not a type swap: orientation goes from an angle to a full rotation, inertia from a number to a matrix that turns with the body, angular velocity and torque from numbers to vectors, and contact areas from at most two points to a patch. Good preparation is to keep "transform", "orientation" and "inertia" as named concepts and not scatter raw angles. Making everything generic over dimension from day one is not expected and usually slows learning. A separate 3D version sharing the structure is acceptable.

## Trade-offs

| Choice | Reference | Acceptable alternative and its cost |
| --- | --- | --- |
| Packaging | Library and app packages in one workspace | One package with library and binary: works, but dependencies leak more easily |
| Shapes | Closed set of known kinds | Open, trait-based: user-extensible, but pairwise dispatch is harder |
| Body and shape | Separate concepts, one shape per body at first | One body with many colliders: more general, more bookkeeping |
| Storage | World-owned collections with handles | ECS-style: fast and flexible, distracts early |
| Stacking | Iterate over all contacts, reusing last tick's result | Substeps: simpler, costs more collision or update work |
| Precision | 32-bit floats | 64-bit: safer far from the origin, larger |
| Maths | Own small module, for learning | Established crate: less work, but loses part of the point |
| Fast objects | Accept tunnelling at first, documented | Continuous detection from the start: too much for the first milestone |

## Marking the Phase 2 design review

**Strict**
- Library has no knowledge of rendering, windowing, input or clock; swapping the renderer touches only the app.
- Fixed step, with a clear answer on who owns the accumulator.
- Every module has a stated owner of its data, and there are no dependency cycles.
- Detection and response are separate, and all contacts are gathered before solving.
- Contact data is defined well enough for the solver to work without shape knowledge.
- The app cannot corrupt state, and it has a safe answer for removed bodies.
- Physics is testable without a window, with concrete scenarios.
- The first milestone uses the real structure, with no throwaway path.
- He can explain why, not only what.

**Advisory**
- Names, file layout, number of modules, signatures, snapshot versus view, shape dispatch style, storage style, whether World is one type or several.
- Merging Shapes into Collision or Bodies is fine if boundaries stay clear.

**Weak spots and probes** (ask; do not supply the answer)

| Weak spot | Probe |
| --- | --- |
| Bodies resolve their own collisions | "Three boxes touch. Who decides the order, and does the result depend on it?" |
| Collision moves bodies apart as it finds them | "The second pair is checked after the first has moved. Which positions is it looking at?" |
| One contact per pair, assumed for ever | "A box lies flat on the ground. Where does it touch? What if it may rotate?" |
| Solver branches on shape type | "You add a triangle. List every module you must edit." |
| Drawing leaks into the library | "Replace macroquad. Which library files change?" |
| Frame time passed into the step | "The game drops to 10 frames a second. Is the jump the same height?" |
| No cap on catch-up steps | "A step takes longer than the time it simulates. What happens next frame?" |
| References to bodies held by the app or contacts | "The app removes a body while something still points to it. What happens?" |
| Static ground is a special case everywhere | "How would the solver treat something that never moves, without asking whether it is the ground?" |
| Normal direction not agreed | "Whose side does the normal point to? What breaks if two modules disagree?" |
| No room for contact persistence | "What does this tick know about the last one? Would it help a stack?" |
| Player built into the engine | "Would another game using this library want your player?" |
| 3D by "adding a z" | "Which of your numbers stop being numbers in 3D?" |
| Over-generalised from day one | "Which part of the first milestone needs this?" |
| Vague test plan | "What is the first test that would have caught the old p5.js bug?" |
