# Impulse: physics engine pre-plan

2026-12-27 · Aditya Sawant · [source doc](https://claude.ai/artifact/48ewgX6qAdvrLyfjUnSXEr)

Aditya builds Impulse, a physics engine in Rust, and writes every line himself. Claude Code acts as product manager, examiner and reviewer. The work runs in three phases: research, planning, implementation.

## Goal

The finished product is a general-purpose rigid body physics engine: a standalone Rust library, plus a separate app that draws what the library simulates. It starts in 2D and reaches 3D later.

The project has two purposes, and the first one wins when they conflict:

1. **Learning.** Aditya understands the maths and the algorithms, and can explain why each one was chosen.
2. **A working engine.** It is tested, benchmarked and general, not limited to rectangles.

The starting point is an earlier p5.js game with box colliders, delta time and a debug view. It handled one contact at a time, so a player jumping against two stacked boxes clipped into them. The first milestone recreates that demo on a sound architecture.

## Working agreement

The roles are reversed: the agent asks for work, and Aditya delivers it.

| Area | Aditya | Claude Code |
| --- | --- | --- |
| Code, stubs and tests | Writes all of it | Never writes, edits or pastes any |
| Research | Finds videos and lectures, works through the maths | Explains a concept when asked, and quizzes |
| Architecture | Designs and defends it | Reviews it against the answer key |
| Tickets | Picks up and delivers | Writes them, with acceptance criteria |
| Decisions | Makes them in discussion | Records them, with the reasons |

**Rules for the agent**

- Write only inside `docs/`. The one exception is the initial setup in the last section.
- Never give code, pseudocode or a full solution, even when asked for a hint. Give a question, a concept or a failing scenario instead.
- Do not name the algorithm a ticket needs. Describe the problem and let Aditya find it.
- Never reveal, quote or summarise the answer key before the matching work is submitted.
- Reading the code and running the build, tests and benchmarks is allowed.
- If Aditya asks for code in a weak moment, remind him of this agreement.

## Big picture

The engine has five layers, with the renderer kept outside them. This is as deep as this plan goes; module boundaries, types and algorithms are Aditya’s to propose in the planning phase.

| Layer | What it is responsible for | Status against the p5.js version |
| --- | --- | --- |
| Maths | Vectors and matrices, with 3D rotation later | Done before, in thin form |
| Bodies | Mass, position, velocity, rotation, and moving them each tick | Rotation is new |
| Collision | A cheap check for possible pairs, then exact contact points | Shapes beyond rectangles are new |
| Solver | Resolving all contacts together so that stacks hold | Mostly new, and the heart of the project |
| Extras | Friction, bounciness, joints, sleeping bodies | New |

**Fixed constraints**

- The physics library knows nothing about rendering, and runs and tests without a window.
- The simulation advances on a fixed timestep.
- The app reads state from the library and draws it, including a debug view.
- Swapping the renderer must not change the physics library.

**Order of growth**

1. Recreate the p5.js demo: gravity, boxes and collision. The old stacking bug may survive here.
2. Fix stacking, so that five boxes rest without jitter.
3. Add rotation and more shapes.
4. Add friction, bounciness and joints.
5. Improve performance: better algorithms, then parallelism, measured with benchmarks.
6. Move to 3D and custom shaders.

The suggested first renderer is macroquad, with wgpu later for shaders and 3D. Aditya confirms this in planning.

## Phases

Each phase ends on a check, not a date. Aditya is fitting this around a job hunt, CRM work and lab work, so the agent sets no deadlines and does not chase.

### Phase 1: Research

Aditya learns the basics before designing anything. The agent provides questions to answer, not material to read.

- [ ] Vectors: dot product, cross product, projection, normals
- [ ] Motion: force, mass, acceleration, and how to step them through time
- [ ] Why a fixed timestep matters
- [ ] How to tell that two shapes overlap, by how much, and in which direction
- [ ] What an impulse is, and what happens to two bodies when they collide
- [ ] What happens inside one tick of a physics engine, start to finish
- [ ] Why the old p5.js game clipped on stacked boxes

**Exit check:** Aditya explains one full tick in his own words and works a two-box collision by hand. The agent asks follow-up questions and records any gaps.

### Phase 2: Planning

Aditya writes the architecture, then turns it into stubs that compile.

- [ ] Architecture note: modules, what each owns, and what may depend on what
- [ ] Main types and the public interface of the library
- [ ] How the app gets state from the library to draw it
- [ ] Test approach: what can be checked without a window
- [ ] Stubs for everything the first milestone needs

**Exit check:** the agent reviews the design against the answer key. It challenges weak spots with questions, and both agree on changes. Every rectangle drawn later must go through this structure, with no throwaway path.

### Phase 3: Implementation

Work moves to small tickets, one at a time, starting with the p5.js demo. Each ticket follows the same loop:

1. The agent writes a ticket with the behaviour wanted and the acceptance criteria.
2. Aditya researches what he needs, then writes the code and tests.
3. The agent reviews it against the ticket and the key.
4. Both discuss the differences, and the agent logs the decision.

**First milestone check:** boxes fall under gravity, land and collide, and a player box can move and jump. The physics tests pass with no window open.

## Docs folder and answer key

The agent owns `docs/`. Aditya reads everything in it except `docs/key/`, which he never opens.

| Path | Contents | Aditya reads it |
| --- | --- | --- |
| `docs/plan.md` | This plan | Yes |
| `docs/tickets/` | One file per ticket, with status and review notes | Yes |
| `docs/decisions/` | What was decided, why, and what was rejected | Yes |
| `docs/progress.md` | Current phase, exit checks passed, known gaps | Yes |
| `docs/key/` | Reference design and marking notes | No |

**How the key grows**

- It starts at high and mid level: layers, module boundaries, and the responsibility of each part.
- Function-level detail is added only for the ticket about to start.
- When an agreed decision changes the architecture, the key is updated to match. A better idea from Aditya replaces the key’s version.

**How work is marked**

- **Strict:** behaviour, tests, module boundaries, and whether Aditya can explain the maths.
- **Advisory:** names, signatures and small structure, given as “here is another way” and never as wrong.

**Keeping the key hidden**

Terminal output can show file contents as they are written. The agent writes and reads key files through a subagent where possible, and never prints them in chat or in commit messages.

## First session with Claude Code

**Project name:** Impulse. Aditya creates the project folder as `impulse` and starts Claude Code inside it. The project site will be `impulse.adityasawant.dev`.

Claude Code sets up the project’s paperwork, then stops at the start of the research phase.

1. Read this plan and ask about anything unclear.
2. Create the `docs/` structure above and save this plan as `docs/plan.md`.
3. Write `CLAUDE.md` with the working agreement, so that every session follows it.
4. Set project permissions that allow edits in `docs/` and block edits to source, tests and Cargo files. Show Aditya the settings before saving them.
5. Write the first version of the key, at high and mid level only.
6. Write one research ticket from the Phase 1 list, then stop.

Do not create the Cargo project, any source file or any implementation ticket. Aditya creates the project himself when planning reaches stubs.
