topic('forces',{lead:'What forces do, how to add them together, and how they link to mass and acceleration.',learn:`
## what | What forces do | 1.11, 1.12, 1.16
# What forces do
A **force** is a push or a pull that one object has on another. It is measured in **newtons (N)**. A force can change three things about an object:
- its **speed**
- its **shape**
- the **direction** it is moving in.
| Force | When it acts |
| Gravitational (weight) | Pulls every mass towards the Earth |
| Electrostatic | Between objects that are electrically charged |
| Magnetic | Between magnets, or a magnet and a magnetic material |
| Friction | Between surfaces that slide, or try to slide, past each other |
| Air resistance (drag) | On anything moving through air. It is a type of friction |
| Reaction | A surface pushes back on something resting on it |
| Tension | In a stretched rope, string or spring |
| Upthrust | Upwards, on anything in a liquid or gas |
**Friction** is a force that **opposes motion**. It always acts in the opposite direction to the way the object is moving, or trying to move.

## vectors | Vectors and scalars | 1.13, 1.14
# Vectors and scalars
Some quantities only have a size. Others also have a direction, and the direction matters.
- A **scalar** has **magnitude** (size) only.
- A **vector** has **magnitude and direction**.
| Scalars | Vectors |
| Distance | Displacement |
| Speed | Velocity |
| Mass | Force, including weight |
| Energy | Acceleration |
| Time, temperature | Momentum |
**Force is a vector**, so we draw it as an arrow. The **length** of the arrow shows the size of the force, and the arrow points in the **direction** of the force.
!!! How to draw force arrows
M. Use a **ruler**, and make the arrow touch the object it acts on
M. Draw it in the exact direction: weight is **vertical**
M. Make equal forces the **same length**
M. Label it with the name of the force. Write “**weight**”, not “gravity”.
Draw one arrow only if the question asks for one force. An extra wrong arrow can lose the mark.
@src r1p25 r1pr23 r2pr25
!!!

## resultant | Resultant force | 1.15
# Resultant force
Usually several forces act on an object at once. The **resultant force** is the single force that would have the same effect as all of them together.
- Forces in the **same direction**: add them.
- Forces in **opposite directions**: subtract the smaller from the larger. The resultant acts in the direction of the larger one.
@forces Car ; left 200 friction ; right 500 thrust ; up 8000 reaction ; down 8000 weight
The horizontal resultant here is 500 − 200 = **300 N to the right**. The vertical forces are equal and opposite, so they cancel.
| Resultant force | What happens |
| Zero (balanced forces) | It stays still, or keeps moving at a **constant velocity** |
| Not zero (unbalanced forces) | It **accelerates** in the direction of the resultant force |
Balanced forces do **not** mean that the object has stopped. A car at a steady 30 m/s has balanced forces.
!!! How to answer: “Explain why the puck slows down”
M. The resultant force (friction) acts in the **opposite direction to the velocity**
M. so the speed **decreases**.
Saying only that it slows down because of friction misses the first mark. Give the **direction** of the force.
@src m1p25 r1p25
!!!

## fma | F = ma | 1.17
# Force, mass and acceleration
A larger resultant force gives a larger acceleration. A larger mass is harder to accelerate.
@eq fma
**F** is always the **resultant** force, not just one of the forces.
**Example:** the car above has a mass of 800 kg and a resultant force of 300 N. Find its acceleration.
1. F = m × a
2. 300 = 800 × a
3. a = 300 ÷ 800 = **0.375 m/s²**

## weight | Mass and weight | 1.18
# Mass and weight
These words mean different things in physics.
- **Mass** is how much matter is in an object. It is measured in **kg** and is the same everywhere.
- **Weight** is the force of **gravity** on that mass. It is measured in **N** and depends on where you are.
@eq weight
On Earth, **g** (gravitational field strength) is about **10 N/kg**. Each kilogram is pulled down with a force of about 10 N. On the Moon g is only about 1.6 N/kg, so you would weigh much less there, but your mass would be the same.
**Example:** a bag has a mass of 250 g. Its weight = 0.250 × 10 = **2.5 N**.
!!! What loses marks
- Leaving the mass in **grams**. Divide by 1000 to get kg. This is one of the most common errors in the whole paper.
- Using the mass where the equation needs a **force**. If you are given kg, multiply by g to get the weight first.
@src r1p23 r1p24 r1pr23
!!!
`,recap:`
# Forces
- Forces change [[speed, shape or direction]].
- Friction [[opposes motion]].
- Unit: [[newton (N)]].
# Vectors and scalars
- Scalar: [[magnitude only]].
- Vector: [[magnitude and direction]].
- Vectors: [[force, velocity, acceleration, momentum, displacement]].
- Arrow length shows the [[size]] of the force.
# Resultant force
- Same direction: [[add]]. Opposite directions: [[subtract]].
- Balanced forces: [[stationary or constant velocity]].
- Unbalanced forces: [[accelerates in the direction of the resultant force]].
# F = ma
- F must be the [[resultant]] force, and m must be in [[kg]].
# Mass and weight
- Mass: [[amount of matter]], in kg, the same everywhere.
- Weight: [[force of gravity]] on it, in N. W = [[m × g]].
- On Earth g is about [[10 N/kg]].
`,quiz:`
? Which of these is a vector? @1.13
= Weight
- Mass
- Speed
- Energy
> Weight is a force, so it has a direction.
? What does a vector have that a scalar does not? @1.13
= Direction
- Size
- A unit
- A value
> Both have magnitude. Only a vector has direction.
? A 500 N force acts right and a 180 N force acts left. What is the resultant? @1.15
= 320 N to the right
- 680 N to the right
- 320 N to the left
- 180 N to the left
> Subtract, and use the direction of the larger force.
? A car moves at a constant 25 m/s. What is the resultant force on it? @1.15
= Zero
- Equal to its weight
- In the direction of motion
- Opposite to its motion
> Constant velocity means that the forces are balanced.
? What resultant force gives a 1200 kg car an acceleration of 2.5 m/s²? @1.17
= 3000 N
- 480 N
- 1202.5 N
- 30 000 N
> F = 1200 × 2.5.
? What is the weight of a 400 g apple pie, if g = 10 N/kg? @1.18
= 4.0 N
- 4000 N
- 0.04 N
- 40 N
> 400 g = 0.400 kg, and 0.400 × 10 = 4.0.
? What happens to an astronaut’s mass on the Moon? @1.18
= It stays the same
- It becomes zero
- It gets smaller
- It gets larger
> Weight changes because g is smaller. Mass does not.
? In which direction does friction act on a sliding box? @1.16
= Opposite to its motion
- In the direction of its motion
- Vertically downwards
- Vertically upwards
> Friction opposes motion.
? Which force acts between a charged balloon and a wall? @1.12
= Electrostatic
- Magnetic
- Tension
- Upthrust
> It acts between charged objects.
? A tennis racket hits a ball. Which of these can the force **not** change? @1.11
= The ball’s mass
- The ball’s speed
- The ball’s shape
- The direction the ball moves in
> A force can change speed, shape or direction. The amount of matter stays the same.
`,exam:`
# Pulling a sledge @1.13, 1.14, 1.15, 1.16, 1.17
A child pulls a sledge of mass 30 kg along level snow with a horizontal force of 85 N. The friction force on the sledge is 25 N.
(q) Force is a vector quantity. State what is meant by a vector.
(a) A quantity that has both magnitude and direction.
- Magnitude (size) and direction
(q) Calculate the resultant force on the sledge.
(a) 85 − 25 = 60 N in the direction of the pull.
- 60 N
- In the direction of the pull (forwards)
(q) Calculate the acceleration of the sledge.
(a) a = F ÷ m = 60 ÷ 30 = 2.0 m/s².
- Substitutes into F = ma using the resultant force
- 2.0
- m/s²
> Using 85 N is wrong. F is the resultant force.
(q) The child lets go of the rope while the sledge is moving. Explain what happens to the sledge.
(a) The only horizontal force is now friction, which acts in the opposite direction to the velocity. The sledge slows down and stops.
- Friction is now the resultant force
- It acts opposite to the motion (velocity)
- The sledge slows down (decelerates)
# Crane @1.14, 1.15, 1.18
A crane lifts a crate of mass 650 kg at a constant speed. The gravitational field strength is 10 N/kg.
(q) Calculate the weight of the crate.
(a) W = m × g = 650 × 10 = 6500 N.
- Substitutes 650 × 10
- 6500 N
(q) State the size of the upward force from the cable. Give a reason.
(a) 6500 N, because the speed is constant, so the resultant force is zero.
- 6500 N (the same as the weight)
- Constant speed means the resultant force is zero (forces are balanced)
`});
