topic('light',{lead:'How light bounces and bends, how to draw it, and how to measure refractive index.',learn:`
## reflect | Reflection | 3.14, 3.15, 3.16
# Reflection
Light waves are **transverse**. They can be **reflected** and **refracted**, like all waves.
**The law of reflection: angle of incidence = angle of reflection.**
@fig reflect
The **normal** is a line drawn at **90° to the surface**, where the ray hits. Draw it as a dashed line. **Always measure angles from the normal**, never from the surface.
- The **angle of incidence, i** is between the incoming ray and the normal.
- The **angle of reflection, r** is between the reflected ray and the normal.
!!! How to draw a ray diagram
M. Use a **ruler** for every ray
M. Put an **arrow** on each ray to show the direction of the light
M. Draw the **normal** at 90° to the surface
M. Measure both angles **from the normal** with a protractor, and make them **equal**.
@src r1p23 r1p24
!!!

## refract | Refraction | 3.14, 3.16
# Refraction
Light travels more slowly in glass than in air. When it crosses the boundary at an angle, the change of speed makes it change **direction**. This is **refraction**.
@anim refract
| Light goes… | Speed | Bends… | Angles |
| from air **into** glass | Slows down | **towards** the normal | r is smaller than i |
| from glass **into** air | Speeds up | **away from** the normal | r is larger than i |
| straight along the normal | Changes | It does **not** bend | Both are 0° |
@fig refract
In a rectangular block, the ray bends towards the normal going in and away from the normal coming out. It leaves **parallel** to the way it came in.
!!! How to answer: “Explain why the ray changes direction”
M. The light **slows down** as it enters the glass (glass is denser than air)
M. so it bends **towards the normal**.
If the question asks about wavelength, add that the **frequency stays the same**, so the **wavelength decreases**.
@src r1p24 r1pr24
!!!

## prism | Prisms and colours | 3.17
# Prisms and colours
In a triangular prism, the light bends the **same way** at both surfaces. So the ray leaves in a different direction from the one it came in.
@fig prism
White light splits into colours. Each colour slows down by a different amount, so each one bends by a different amount. **Red bends the least** and **violet bends the most**.

## index | Refractive index | 3.18
# Refractive index
The **refractive index, n** tells you how much a material bends light. A larger n means that light travels more slowly in it and bends more. It has **no unit**.
@eq snell
**i** is the angle in **air**, and **r** is the angle in the **material**.
**Example:** a ray hits glass at 45°. The angle of refraction is 28°. Find n.
1. n = sin i ÷ sin r = sin 45 ÷ sin 28
2. n = 0.707 ÷ 0.469 = **1.5**
**Example:** a ray enters water (n = 1.33) at an angle of incidence of 60°. Find r.
1. 1.33 = sin 60 ÷ sin r
2. sin r = 0.866 ÷ 1.33 = 0.651
3. r = sin⁻¹(0.651) = **41°**
!!! What loses marks
- Dividing the **angles** and leaving out **sin**. You need sin i ÷ sin r, not i ÷ r.
- Forgetting the last step. If you have found sin r, use **sin⁻¹** to get the angle.
- Using an angle measured from the **surface**. Subtract it from 90° first.
Make sure that your calculator is set to **degrees**. Check that sin 30 gives 0.5.
@src r1p23 r1p25 m1p23
!!!

## practical | Practical: refractive index | 3.17, 3.19
# Practical: refractive index of glass
@fig blockrig
1. Put a rectangular glass block on plain paper and draw round it.
2. Draw a **normal** at 90° to one long side.
3. Use a **ray box** to shine a thin ray at the point where the normal meets the block.
4. Mark the ray going in and the ray coming out with small **crosses**, two on each.
5. Take the block away. Join the crosses with a ruler, then join the two points where the ray entered and left the block.
6. Measure **i** and **r** from the normal with a **protractor**.
7. Repeat for several different angles of incidence.
8. Plot a graph of **sin i** (up) against **sin r** (across). It is a straight line through the origin, and its **gradient is the refractive index**.
### Other shapes
- **Semi-circular block:** aim the ray at the centre of the flat side. It leaves through the curved side along a normal, so it does not bend there. This leaves only one bend to measure.
- **Triangular prism:** mark the rays in the same way. The light bends towards its thicker end.
!!! How to answer: “Describe how to find the refractive index”
M. Mark the path of the ray, and draw the **normal**
M. Measure the angles of **incidence and refraction** with a **protractor**
M. **Repeat** for different angles
M. Use n = sin i ÷ sin r and find a mean, **or** plot sin i against sin r and find the **gradient**.
Name the protractor. To be more accurate, use a **thin ray** and a **sharp pencil**.
@src r1p23 m1p23 r1pr25
!!!
`,recap:`
# Reflection
- Law: [[angle of incidence = angle of reflection]].
- Measure angles from the [[normal]], which is at [[90°]] to the surface.
# Refraction
- Into glass: light [[slows down]] and bends [[towards]] the normal.
- Out of glass: light [[speeds up]] and bends [[away from]] the normal.
- Along the normal: it [[does not bend]].
# Refractive index
- n = [[sin i ÷ sin r]]. It has [[no unit]].
- Last step to find an angle: use [[sin⁻¹]].
# Practical
- Mark the ray with [[crosses]], draw the [[normal]], measure i and r with a [[protractor]].
- Plot [[sin i against sin r]]. The gradient is [[n]].
# Prism
- Bends least: [[red]]. Bends most: [[violet]].
`,quiz:`
? A ray hits a mirror at 35° to the normal. What is the angle of reflection? @3.15
= 35°
- 55°
- 70°
- 145°
> The two angles are equal.
? A ray makes an angle of 25° with the surface of a mirror. What is the angle of incidence? @3.15
= 65°
- 25°
- 50°
- 115°
> Measure from the normal: 90 − 25.
? What happens to light when it goes from air into glass at an angle? @3.14
= It slows down and bends towards the normal
- It speeds up and bends towards the normal
- It slows down and bends away from the normal
- It speeds up and bends away from the normal
> Leaving the glass, the opposite happens.
? A ray enters a glass block along the normal. What happens? @3.16
= It slows down but does not bend
- It bends towards the normal
- It bends away from the normal
- It is stopped
> The angle of incidence is 0°.
? Which equation gives refractive index? @3.18
= sin i ÷ sin r
- i ÷ r
- sin r ÷ sin i
- sin i × sin r
> i is in air and r is in the material.
? i = 50° and r = 30°. What is n? @3.18
= 1.5
- 1.7
- 0.65
- 20
> 0.766 ÷ 0.5 = 1.53.
? On a graph of sin i against sin r, what is the refractive index? @3.19
= The gradient
- The area under the line
- The intercept
- The largest value of sin i
> n = sin i ÷ sin r.
? What should you use to measure the angles in the refraction practical? @3.17
= A protractor
- A ruler
- A set square only
- A balance
> Measure from the normal.
? Which colour bends most in a prism? @3.17
= Violet
- Red
- Yellow
- They all bend equally
> Violet slows down the most.
? Why is a semi-circular block useful? @3.17
= The ray crosses the curved side along a normal, so it does not bend there
- It makes the light brighter
- It stops the light refracting at the flat side
- It has no refractive index
> Any ray through the centre meets the curve at 90°.
`,exam:`
# Refraction practical @3.16, 3.17, 3.18, 3.19
A student wants to find the refractive index of a glass block.
(q) Describe a method the student could use.
(a) Place the block on paper and draw round it. Shine a ray into the block and mark the path of the ray with crosses. Remove the block, join the crosses and draw the normal. Measure the angle of incidence and the angle of refraction with a protractor. Repeat for different angles of incidence. Plot sin i against sin r. The gradient is the refractive index.
- Shine a ray into the block and mark its path
- Draw the normal
- Measure i and r with a protractor
- Repeat for different angles of incidence
- Use n = sin i ÷ sin r, or find the gradient of sin i against sin r
(q) For one ray the angle of incidence is 40° and the angle of refraction is 25°. Calculate the refractive index.
(a) n = sin 40 ÷ sin 25 = 0.643 ÷ 0.423 = 1.5.
- Substitutes into n = sin i ÷ sin r
- 1.5
> 40 ÷ 25 = 1.6 scores nothing. You must use sin.
(q) Give one way to make the angle measurements more accurate.
(a) Use a thinner ray of light.
- Thin ray, sharp pencil, or crosses placed far apart
# Into the pool @3.14, 3.18
A ray of light travels from air into water. The angle of incidence is 50° and the refractive index of water is 1.33.
(q) Calculate the angle of refraction.
(a) 1.33 = sin 50 ÷ sin r. sin r = 0.766 ÷ 1.33 = 0.576. r = 35°.
- Substitutes into n = sin i ÷ sin r
- sin r = 0.576
- 35°
(q) Explain why the ray changes direction.
(a) Light travels more slowly in water than in air, so it bends towards the normal.
- The light slows down
- so it bends towards the normal
# Mirror @3.15, 3.16
(q) A ray of light hits a flat mirror. The angle between the ray and the mirror is 30°. Determine the angle of reflection.
(a) Angle of incidence = 90 − 30 = 60°. The angle of reflection is equal to this, so it is 60°.
- Angle of incidence = 60°
- Angle of reflection = 60°
`});
