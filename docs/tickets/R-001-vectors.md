# R-001: Vectors

Phase: 1, Research · Status: open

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
1. The sign of the dot product tells me the direction of the vector. So, a positive sign will tell me that, for example, on x-axis, it is going towards the right. If it is negative, it is going to the left. For y, it will be positive shows up, negative shows down. Z-axis. Again, same thing. Depth-wise, the size is basically the magnitude, of that particular vector. In the physics engine terms, it will like velocity. Velocity has a direction, plus it has the magnitude, like it is going how fast and in what direction. So vector tells me both, and the size that is the length of the vector gives me the magnitude, the speed or the velocity, whatever.  
2. A box with velocity (3, -4) Negative four is the velocity that points into the ground. But if the gravity is being calculated correctly, it will have no effect over the box. And if there is collisions, there won't be any effect of that negative four because ground will push against that velocity or that force in general. And it runs along with three units on the x-axis, towards positive x-axis. And if the ground is tilted by thirty degrees, yes, my method changes because Now we need to consider the tilt of the ground, and we need to do that, by using dot products, so for the run along magnitude, what we'll do is, we'll take a unit vector of the ground itself. So the unit vector of ground will be, cos minus thirty and sine minus thirty and we dot product with the vector r vector let's say label it as v. What we'll get is around and once we calculate it, we'll get around four point six. That will be the run along if the ground was tilted by negative thirty degree or thirty degree. Any any anyways. And. For the into magnitude, we'll need to get the normal vector, normals unit vector. So that will be cos 60 sine 60 the vector for the normal unit vector, and you will dot product it with B, and you will get minus 2, approximate. And I considered the angle of ground be negative 30. So yeah, if it was positive 30, we'll do the calculation again, but yeah.
3. Projecting one vector onto another can give you both depending so you get the magnitude by dot product of the both vectors divided by magnitude of the second vector to the power of two. That is the magnitude, and to get a vector, you just multiply this magnitude in the direction of the second vector. You get a vector back. Now there are a few caveats though. If the angle between the two vectors, original vectors, is greater than ninety, the new vector will point in the opposite direction of the second vector, and the magnitude will be negative. And if it is if the angle is equal to zero, you will get zero vector. And the scalar position like the magnitude will be zero. 
4. Normal is the perpendicular vector to the current vector, and how do you decide which one do I want? Yeah, of course we get two of them because perpendicular. If the original vector runs from left to right, we get two normals. One is pointing towards up and one is pointing towards down. Which one do we want depends on the context. Depends on the what kind of calculations we are doing. We may decide upon either one.
5. We usually make normal of length one is because we care only about the direction, like perpendicular direction to the current vector. We only care about the direction. It cannot have magnitude because there is no context for the magnitude. And in question two, if we forget to calculate the normal of the ground, we will miscalculate the into velocity will magnitude.
6. The magnitude is the area of the parallelogram formed by a and b, and the sine tells us the relative direction of b from a. Using the standard right-hand coordinates, where positive x is right and positive y is up, and zero angle zero is basically the vectors are collinear, that is parallel or anti-parallel.  
7. .
8. Tricky, but the answer is zero vector. When it can be never made into length one. And physics engine will require normalization, and we cannot normalize a zero vector because it requires us to divide the vector by its own magnitude, and since the magnitude is zero, division by zero error.

## Done when

- [ ] All eight questions are answered in your own words
- [ ] Question 2 is worked by hand for both the flat and the tilted ground
- [ ] You can answer follow-up questions without notes

Bring your answers to a session, typed in chat or as a photo of your notes.

## Review notes

None yet.
