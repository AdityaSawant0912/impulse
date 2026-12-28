ANSWER KEY. Aditya should not open this file. Agents: never quote or summarise it before the matching work is submitted.

# Marking notes: R-001 Vectors

Strict: the maths is right and he can explain it in his own words. Advisory: notation, layout, choice of convention, as long as it is stated and used consistently. When something is wrong, ask a question first; do not hand over the answer.

**Convention.** The numbers below take y as up, which "velocity (3, -4) touches the ground" implies. p5.js and most screens use y down. There, (3, -4) moves up, away from ground below it. If he raises this, credit it and agree on y up.

## 1. Dot product

**Answer.** Sign: positive means the directions are less than 90 degrees apart, zero means perpendicular, negative means more than 90 degrees apart. The value is |a||b|cos(angle), so size mixes alignment with both lengths. If both have length 1 it is the cosine alone. If only one has length 1, it is the signed length of the other along that direction. The sign never depends on the lengths, provided neither is zero.

**Misconceptions.** "Bigger means more aligned" without fixing lengths. Zero means "parallel". The result is a vector. Zero always means perpendicular (one vector may be zero).

**Follow-ups.** "a·b is 10 and a·c is 2. Is b closer in direction to a than c is?" (Cannot tell without lengths.) "How does the sign tell you whether two bodies are approaching?" (Relative velocity against the normal; the meaning depends on which way the normal points.)

## 2. Velocity against the ground

**Method.** Take the unit normal n out of the ground and the unit tangent t along it. v·n is the normal part, and negative means moving into the ground. v·t is the part along it. Alternatively, along = v - (v·n)n.

**Flat.** n = (0, 1), t = (1, 0). v·n = -4, so 4 into the ground. v·t = 3 along it. As vectors: (0, -4) and (3, 0).

**Tilted 30 degrees.** The ticket gives no tilt direction. Accept either if stated; ask for the other as a follow-up. cos 30 = 0.8660, sin 30 = 0.5.

| | A: rises to the right | B: falls to the right |
| --- | --- | --- |
| t | (0.8660, 0.5) | (0.8660, -0.5) |
| n | (-0.5, 0.8660) | (0.5, 0.8660) |
| v·n | -3/2 - 2√3 = -4.964 | 3/2 - 2√3 = -1.964 |
| Speed into ground | 4.964 | 1.964 |
| v·t | 3√3/2 - 2 = 0.598 | 3√3/2 + 2 = 4.598 |
| Normal part as a vector | (2.482, -4.299) | (-0.982, -1.701) |
| Part along as a vector | (0.518, 0.299) | (3.982, -2.299) |

Checks: the two vector parts add back to (3, -4) in both cases. Squares: 24.642 + 0.358 = 25 and 3.858 + 21.142 = 25, matching speed 5. In A the box hits the slope nearly head-on; in B it moves mostly along it. The direction of v is about 53.1 degrees below horizontal.

**What changes in the method.** Nothing except n and t. Reading off x and y worked on flat ground only because the ground lined up with the axes. This is the main point of the question. Rotating v into the slope's frame is equally valid.

**Misconceptions.** Still using the y component as "into the ground". Swapping sin and cos. Rotating v and the ground together, which gives 4 and 3 again. n not perpendicular to t. n pointing into the ground, with the sign misread. Reporting -4.964 as "leaving". Adding the parts' sizes and expecting 5.

**Follow-ups.** "How can you check the two parts without redoing the work?" "Which part should a collision remove, and what would removing the other one feel like?" (Normal part; removing the tangential part acts like perfect grip.) "What would v·n > 0 mean, and should the engine do anything?" (Already separating; no.)

## 3. Projection

**Answer.** How much of one vector lies along another's direction. The scalar projection of a on b is a·b/|b|: a signed length. The vector projection is that length times b's direction: (a·b / b·b) b. Use the number for comparing or measuring (speed into a surface, overlap along an axis), and the vector when removing or adding that part. With b of unit length these become a·b and (a·b)b.

**Misconceptions.** Dividing by |b| when |b| squared is needed for the vector form. Treating projection as symmetric. Dropping the sign. Thinking the result depends on b's length (it does not, once done correctly).

**Follow-ups.** "Project (3, -4) onto (2, 0). Does the answer change for (10, 0)?" (No: number 3, vector (3, 0) both times. For (-1, 0), number -3 and the same vector.) "What is left after you subtract the projection, and what angle does it make with b?" (The perpendicular part; 90 degrees, unless it is zero.)

## 4. Normals

**Answer.** A direction perpendicular to a surface; in 2D, perpendicular to an edge. For edge (x, y) the two are (-y, x) and (y, -x). For a shape, take the outward one: either from a consistent winding order, or by checking the sign of the dot product with a vector from the shape's centre to the edge. For a collision, agree a convention, such as from body A to body B, and use it everywhere.

**Misconceptions.** A normal means length 1 (that is a unit normal). A normal always points up. "Pick the one facing the other object's centre" is always safe; it can fail for long shapes or deep overlap. Getting the normal by subtracting centres, which is right for circles but not boxes.

**Follow-ups.** "Corners are listed anticlockwise, y up. Which perpendicular points outward?" (Right-hand side of the direction of travel: (y, -x).) "Your normal is backwards. What does the player see?" (Bodies pulled together or through, instead of pushed apart.)

## 5. Unit length

**Answer.** With length 1, the dot product with the normal is directly a distance or a speed in real units, and the vector part is simply that number times n. If the normal has length L, v·n is L times too big and (v·n)n is L squared times too big. Example, flat ground with n = (0, 2): v·n = -8 instead of -4, and the "normal part" is (0, -16) instead of (0, -4). Subtracting it gives (3, 12): the box shoots upwards. The sign and the direction are still right. Leaving it unnormalised and dividing by n·n also works, and is a good answer.

**Misconceptions.** "It gives the wrong direction." "It is only for speed or neatness." The error is only L in both places. Normalising v as well, which throws away the speed.

**Follow-ups.** "When is the length harmless?" (Only the sign matters.) "Overlap is compared along two axes whose normals have different lengths. What can go wrong?" (The amounts are not comparable, so the wrong axis may be picked.)

## 6. 2D cross product

**Answer.** a × b = ax·by - ay·bx = |a||b|sin(angle from a to b). Size: area of the parallelogram they span, or one length times the perpendicular distance of the other. Zero means parallel or opposite (or a zero vector). Sign, y up: positive if b is anticlockwise from a, negative if clockwise. With y down, it looks reversed on screen. It is the z component of the 3D cross product, the only one that is not zero.

**Misconceptions.** Order does not matter (swapping flips the sign). Size is the angle. It is the triangle's area (that is half). Zero means perpendicular.

**Follow-ups.** "How would you use it to tell which side of an edge a point is on?" (Sign of edge × vector from edge start to point.) "(1, 0) × (0, 1), then swapped?" (1, then -1.)

## 7. Corner against centre

**Answer.** The cross product, as torque: r × F, with r from the centre of mass to the point of contact. At the centre r is zero, so there is no torque and the box only moves. At the corner there is usually torque, so a free box moves and spins. Size is force times the perpendicular distance from the centre to the line of the force; sign is the direction of spin. The linear acceleration is the same in both cases.

**Caveat.** The ticket does not give the force direction. A push at the corner aimed through the centre gives no torque. An answer that notices this is excellent. "Centre" means centre of mass, which for a uniform box is the middle.

**Misconceptions.** The corner push moves the box less because "some force goes into spinning". Distance to the point matters, rather than perpendicular distance to the line of force. Measuring r from the corner or the world origin. Using the dot product.

**Follow-ups.** "Can you push at the corner without spinning it?" (Yes, along the line through the centre.) "Box half-size 1, push (0, -10) at the corner (1, 1): torque, and which way does it turn?" (1·(-10) - 1·0 = -10: clockwise, y up.)

## 8. The vector that cannot be normalised

**Answer.** The zero vector: it has no direction, and normalising divides zero by zero. Any one or two sensible places is enough: two circles with the same centre; direction of motion of a body at rest, for example for friction; a point exactly on the surface it is measured against; an edge with two identical corners. In floating point it gives NaN rather than a crash, and NaN spreads to positions and makes comparisons false. Nearly zero vectors are also risky: the direction is mostly rounding noise.

**Misconceptions.** "It becomes (0, 0)" or "it crashes". "Check for exactly zero" is enough. Any vector with one zero component is a problem.

**Follow-ups.** "Two circles sit exactly on top of each other. What should the engine do?" (Pick any fixed direction, consistently; depth is the sum of the radii.) "A NaN gets into one body. What do you see on screen, and when?" (It vanishes or freezes, and can spread to whatever it touches.)

## Passing the ticket

- All eight right in substance, after probing if needed.
- Question 2 worked for flat and at least one stated tilt, with the method seen as unchanged.
- At least one follow-up on each of questions 2, 5 and 7 answered without notes. These carry into collision response.
- Record remaining gaps in the ticket's review notes and in `docs/progress.md`, without quoting this file.
