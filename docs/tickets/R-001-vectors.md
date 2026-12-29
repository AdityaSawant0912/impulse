# R-001: Vectors

Phase: 1, Research · Status: closed 2026-12-28

## Goal

Be able to use the dot product, cross product, projection and normals to answer questions about boxes and motion, and explain each one without notes. No code is needed.

## Questions

Answer in your own words, with a sketch where it helps.

1. What does the sign of a dot product tell you about two directions? What does its size tell you, and when does that depend on the lengths?
2. A box moves with velocity (3, -4), with y pointing up, and touches flat ground. How much of that velocity points into the ground, and how much runs along it? Now tilt the ground by 30 degrees, and say which way you tilted it. What changes in your method?
3. What does projecting one vector onto another give you? When do you get a number, and when a vector?
4. What is a normal? An edge has two of them: how do you decide which one you want?
5. Why do we usually make a normal length 1? What goes wrong in question 2 if you forget?
6. In 2D, the cross product of two vectors comes out as a single number. What do its size and its sign mean?
7. You push a box at its corner, then at its centre, with the same force. Which idea above captures the difference, and how?
8. Which vector can never be made length 1? Where might a physics engine run into it?

## Answers
1. We can use the geometric form of the dot product, which is a magnitude of a multiplied by magnitude of b multiplied by cos theta, where theta is the angle between, the two vectors. If the angle is acute, the cos is positive, like so. We are good. So, like, if it is positive. So, if the sign is positive, we can say, that the direction of the two are roughly in the same thing, like, or the angle is absolute. Basically, if it is zero, if the like the magnitude is zero, then the angle is ninety degree. We don't care about the sign then. And if it is negative, then those two are pointing away from each other, like obtuse.  And it depends on the length because dot product with the zero vector will give you zero, so that's when it depends on the length.
2. A box with velocity (3, -4) Negative four is the velocity that points into the ground. But if the gravity is being calculated correctly, it will have no effect over the box. And if there is collisions, there won't be any effect of that negative four because ground will push against that velocity or that force in general. And it runs along with three units on the x-axis, towards positive x-axis. And if the ground is tilted by thirty degrees, yes, my method changes because Now we need to consider the tilt of the ground, and we need to do that, by using dot products, so for the run along magnitude, what we'll do is, we'll take a unit vector of the ground itself. So the unit vector of ground will be, cos minus thirty and sine minus thirty and we dot product with the vector r vector let's say label it as v. What we'll get is around and once we calculate it, we'll get around four point six. That will be the run along if the ground was tilted by negative thirty degree or thirty degree. Any any anyways. And. For the into magnitude, we'll need to get the normal vector, normals unit vector. So that will be cos 60 sine 60 the vector for the normal unit vector, and you will dot product it with B, and you will get minus 2, approximate. And I considered the angle of ground be negative 30. So yeah, if it was positive 30, we'll do the calculation again, but yeah.
3. Projecting one vector onto another can give you both depending so you get the magnitude by dot product of the both vectors divided by magnitude of the second vector to the power of two. That is the magnitude, and to get a vector, you just multiply this magnitude in the direction of the second vector. You get a vector back. Now there are a few caveats though. If the angle between the two vectors, original vectors, is greater than ninety, the new vector will point in the opposite direction of the second vector, and the magnitude will be negative. And if it is if the angle is equal to zero, you will get zero vector. And the scalar position like the magnitude will be zero. 
4. Normal is the perpendicular vector to the current vector, and how do you decide which one do I want? Yeah, of course we get two of them because perpendicular. If the original vector runs from left to right, we get two normals. One is pointing towards up and one is pointing towards down. Which one do we want depends on the context. Depends on the what kind of calculations we are doing. We may decide upon either one.
5. We usually make normal of length one is because we care only about the direction, like perpendicular direction to the current vector. We only care about the direction. It cannot have magnitude because there is no context for the magnitude. And in question two, if we forget to calculate the normal of the ground, we will miscalculate the into velocity will magnitude.
6. The magnitude is the area of the parallelogram formed by a and b, and the sine tells us the relative direction of b from a. Using the standard right-hand coordinates, where positive x is right and positive y is up, and zero angle zero is basically the vectors are collinear, that is parallel or anti-parallel.  
7. If a two by two box is centered at the origin, y up. In case A, wherein the push point is at top right corner one comma one, and the force is negative ten comma zero. The force is pushing directly down, and the pivot point, let's say, is the origin itself. So the box will turn clockwise. In case B, if the push point is at center zero comma zero, the box translates downwards with the force assuming it is negative ten comma zero. In case C, if the top right corner is the push point and the force is negative ten comma negative ten, so the force goes through the center itself, so the box translates. Or like, if the pivot, if it is a hinge, in case B and C, the box won't move at all.
8. Tricky, but the answer is zero vector. When it can be never made into length one. And physics engine will require normalization, and we cannot normalize a zero vector because it requires us to divide the vector by its own magnitude, and since the magnitude is zero, division by zero error.

## Done when

- [x] All eight questions are answered in your own words
- [x] Question 2 is worked by hand for both the flat and the tilted ground
- [x] You can answer follow-up questions without notes

Bring your answers to a session, typed in chat or as a photo of your notes.

## Review notes

### Round 1, 2026-12-28

| Question | Result | To do |
| --- | --- | --- |
| 1 | Redo | Describes one vector's components. The question is about two vectors compared with each other. |
| 2 | Numbers correct for flat and for -30 degrees | Work +30 degrees too. The result is not the same. |
| 3 | Partly correct | Recheck what dividing by the squared length gives, and the angle that gives a zero vector. |
| 4 | Partly correct | "Depends on context" needs a rule for a box touching the ground. |
| 5 | Partly correct | Say how the result goes wrong, with numbers. |
| 6 | Mostly correct | Say which turn is positive and which is negative. |
| 7 | Not answered yet | Concept explained in chat. |
| 8 | Correct on the zero vector | Name a concrete moment in an engine where it appears. |

### Round 2, 2026-12-28

| Question | Result | To do |
| --- | --- | --- |
| 1 | Sign correct | Say how the size changes when the lengths change, and when length stops mattering. |
| 7 | B and C turn correctly (no turn); A does not | (-10, 0) was read as a downward push. Redraw A, then name the idea from questions 1 to 6 and calculate it for all three cases. |

Questions 2 to 6 and 8 are unchanged, so their round 1 notes still apply.

### Round 3, 2026-12-28 (oral, in chat)

| Question | Result | To do |
| --- | --- | --- |
| 1 | Partly correct | Say how much the dot product changes when one length doubles. "Same magnitude" is not the condition for depending only on the angle. |
| 2 | Method correct for +30 degrees | Work out the two numbers. Explain the difference from -30 using velocity alone, not force. |
| 3 | a·b = 6, a·b / b² = 1.5 and the 90 degree case correct | Signed length and projected vector are wrong. Say what 1.5 stands for. |
| 4 | Open | Correct that the box's side matters. The rule for finding that side is missing. |
| 5 | Correct | None |
| 6 | Sign is the wrong way round | Check it against the number for case A in question 7. |
| 7 | All three motions correct | Name the idea and calculate its number for each case. |
| 8 | Correct | None |

### Round 4, 2026-12-28 (oral, in chat): closed

All eight questions are now answered. These corrections replace the earlier written answers:

| Question | Corrected answer |
| --- | --- |
| 1 | The dot product scales in direct proportion to each length. It depends only on the angle when both vectors have length 1. |
| 2 | At +30 degrees: about 0.60 along, -4.96 into. The velocity points almost straight against the normal, so the hit is nearly head-on. |
| 3 | For a = (3, 4) and b = (2, 0): signed length 3, vector (3, 0). 1.5 is the number that scales b to give that vector. The projection is zero at 90 degrees, not at 0. |
| 4 | For the ground's edge: take the vector from the edge to the box's centre. Keep the normal whose dot product with it is positive. |
| 5 | With (0, 2) as the normal on flat ground, the speed into the ground comes out as -8 instead of -4. |
| 6 | With y up, positive is anti-clockwise and negative is clockwise. |
| 7 | Cross product of push point and force: A = +10, B = 0, C = 0. In C the force's line passes through the centre. |
| 8 | Example: normalizing the velocity of a box that is standing still. |

Watch for: a plus instead of a minus in the 2D cross product, and mixing up "normal" with "normalized". The rule in question 4 was put into words by the reviewer, after Aditya worked out the numbers and picked the right normal.
