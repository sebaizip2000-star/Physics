topic('gases',{lead:'How moving molecules cause pressure, and what happens when you squash or heat a gas.',learn:`
## pressure | Gas pressure | 5.15
# Why a gas has pressure
The molecules of a gas move **quickly** and at **random**. This means that they go in every direction, at many different speeds.
@flow Molecules move randomly > They collide with the walls > Each collision puts a force on the wall > Pressure = force ÷ area
Each collision is tiny, but there are billions every second. Together they make a steady pressure on the walls.
@anim gas
!!! How to answer: “Explain how the gas causes a pressure”
M. Molecules move **randomly**
M. They **collide with the walls** of the container
M. This puts a **force** on the walls
M. **Pressure is force per unit area**.
It must be collisions with the **walls**. Collisions between molecules do not score.
@src r1p23 r1p25 m1p23
!!!

## kelvin | Absolute zero and kelvin | 5.16, 5.17
# Absolute zero and the Kelvin scale
When you cool a gas, its molecules move **more slowly**. They hit the walls less hard and less often, so the pressure falls.
Keep cooling, and in the end the molecules have the **least possible kinetic energy**. The pressure would be zero. This happens at **−273 °C**. Nothing can be colder, so it is called **absolute zero**.
@plot Pressure of a gas at constant volume <<
{"xl":"temperature in °C","yl":"pressure","x":[-300,200],"y":[0,10],"xt":[-273,-100,0,100,200],"yt":[],"lines":[{"p":[[-100,3.66],[200,10]],"straight":1},{"p":[[-273,0],[-100,3.66]],"straight":1,"dash":1}],"notes":[[-222,0.6,"absolute zero","start"]]}
>>
The **Kelvin scale** starts at absolute zero, so it has no negative values. One kelvin is the same size as one degree Celsius.
- **°C to K: add 273.** So 27 °C = 300 K.
- **K to °C: subtract 273.** So 200 K = −73 °C.
Write **K**, not °K.

## speed | Temperature and speed | 5.18, 5.19
# What temperature really measures
Raising the temperature of a gas raises the **average speed** of its molecules. Some are always faster than others, which is why we say average.
The **Kelvin temperature** is **directly proportional** to the **average kinetic energy** of the molecules. So if the Kelvin temperature **doubles**, the average kinetic energy **doubles**.
This only works in **kelvin**. Going from 20 °C to 40 °C does **not** double the kinetic energy, because it is only going from 293 K to 313 K.
!!! What loses marks
- Saying that the average **speed** doubles when the Kelvin temperature doubles. The average **kinetic energy** doubles.
- Leaving out the word **average**.
@src r1p24 r1pr23
!!!

## volume | Heating at constant volume | 5.20, 5.21
# Heating a gas in a sealed container
A gas is in a container with a **fixed volume**, such as a metal can. When you heat it, the pressure **increases**.
@flow Temperature rises > Molecules move faster > They hit the walls more often and harder > The force on the walls is larger > Pressure increases
@eq gaspt
The temperatures **must** be in **kelvin**.
**Example:** a sealed can of air has a pressure of 100 kPa at 27 °C. It is heated to 327 °C. Find the new pressure.
1. Convert: T_1 = 27 + 273 = 300 K, and T_2 = 327 + 273 = 600 K
2. 100 ÷ 300 = p_2 ÷ 600
3. p_2 = 100 × 600 ÷ 300 = **200 kPa**
The Kelvin temperature doubled, so the pressure doubled.
!!! How to answer: “Explain why the pressure increases when it is heated”
M. Molecules move **faster** (have more kinetic energy)
M. They collide with the walls **more frequently**
M. and with **more force**
M. so the **pressure increases**, because the area is the same.
“More collisions” is not enough. Write **more frequent**, or more collisions **each second**.
@src r1p24 r1p25 m1p24
!!!

## boyle | Squashing at constant temperature | 5.20, 5.22
# Squashing a gas
A gas is in a syringe at a **constant temperature**. When you push the plunger in, the volume gets smaller and the pressure **increases**.
The molecules move at the **same average speed** as before. But they have less space, so they hit the walls **more often**.
@eq gaspv
If the volume **halves**, the pressure **doubles**.
**Example:** a gas has a volume of 60 cm³ and a pressure of 100 kPa. It is squashed to 20 cm³. Find the new pressure.
1. p_1V_1 = p_2V_2
2. 100 × 60 = p_2 × 20
3. p_2 = 6000 ÷ 20 = **300 kPa**
You do not need to convert the units of pressure or volume here, as long as both sides use the **same** ones.
@plot Pressure and volume at constant temperature <<
{"xl":"volume in cm³","yl":"pressure in kPa","x":[0,100],"y":[0,400],"xt":[0,20,40,60,80,100],"yt":[0,100,200,300,400],"lines":[{"p":[[15,400],[20,300],[30,200],[40,150],[60,100],[80,75],[100,60]]}]}
>>
!!! Showing that p × V is constant
M. Multiply **p × V** for **several pairs** of readings
M. Compare the answers. If they are **about the same**, then p × V is constant
M. Small differences come from **experimental error**.
The graph is a **smooth curve**. It never touches either axis.
@src r1p25 r1pr24
!!!
`,recap:`
# Gas pressure
- Molecules move [[randomly]] and [[collide with the walls]].
- This gives a [[force]], and pressure is [[force per unit area]].
# Kelvin
- Absolute zero is [[−273 °C]], or [[0 K]].
- °C to K: [[add 273]].
- Kelvin temperature is proportional to the [[average kinetic energy]] of the molecules.
# Constant volume
- Hotter gas: molecules move [[faster]] and hit the walls [[more frequently and harder]].
- [[p₁ ÷ T₁ = p₂ ÷ T₂]], with T in [[kelvin]].
# Constant temperature
- Smaller volume: same speed, but [[more frequent]] collisions.
- [[p₁V₁ = p₂V₂]]. Half the volume gives [[twice the pressure]].
`,quiz:`
? What causes the pressure of a gas on its container? @5.15
= Molecules colliding with the walls
- Molecules colliding with each other
- Molecules expanding
- The weight of the container
> Each collision puts a force on the wall.
? What is 57 °C in kelvin? @5.17
= 330 K
- −216 K
- 57 K
- 273 K
> 57 + 273.
? What is absolute zero? @5.16
= −273 °C
- 0 °C
- −100 °C
- 273 °C
> The molecules have the least possible kinetic energy.
? What happens to gas molecules when the temperature rises? @5.18
= Their average speed increases
- They get larger
- They get heavier
- They all move at the same speed
> They have more kinetic energy.
? A gas is heated from 200 K to 400 K. What happens to the average kinetic energy of its molecules? @5.19
= It doubles
- It becomes four times as large
- It stays the same
- It halves
> It is proportional to Kelvin temperature.
? A sealed can is heated from 300 K to 450 K. Its pressure was 120 kPa. What is it now? @5.21
= 180 kPa
- 80 kPa
- 270 kPa
- 120 kPa
> 120 × 450 ÷ 300.
? A gas at 90 kPa is squashed from 40 cm³ to 10 cm³ at constant temperature. What is its new pressure? @5.22
= 360 kPa
- 22.5 kPa
- 120 kPa
- 900 kPa
> 90 × 40 ÷ 10.
? Why does the pressure rise when a gas is squashed at constant temperature? @5.20
= Molecules hit the walls more often
- Molecules move faster
- Molecules get bigger
- There are more molecules
> The average speed stays the same.
? Which temperature unit must you use in p₁ ÷ T₁ = p₂ ÷ T₂? @5.21
= Kelvin
- Degrees Celsius
- Either one
- Joules
> Add 273 to the Celsius temperature.
`,exam:`
# Aerosol can @5.15, 5.17, 5.18, 5.20, 5.21
A sealed metal can contains gas at a pressure of 300 kPa and a temperature of 17 °C.
(q) Explain how the gas molecules cause a pressure on the can.
(a) The molecules move randomly and collide with the walls of the can. Each collision puts a force on the wall. Pressure is force per unit area.
- Molecules move randomly
- They collide with the walls
- This gives a force on the walls, and pressure = force ÷ area
(q) The can is left in the sun and warms up to 46 °C. Calculate the new pressure.
(a) T_1 = 290 K and T_2 = 319 K. p_2 = 300 × 319 ÷ 290 = 330 kPa.
- Converts both temperatures to kelvin (290 K and 319 K)
- Substitutes into p₁ ÷ T₁ = p₂ ÷ T₂
- 330 kPa
> If you use °C, the answer comes out as 812 kPa, which is wrong.
(q) Explain, in terms of molecules, why the pressure increases.
(a) At a higher temperature the molecules have a higher average speed. They collide with the walls more frequently and with more force.
- Average speed (or kinetic energy) increases
- Collisions with the walls are more frequent
- Each collision has more force
# Bicycle pump @5.20, 5.22
The air in a bicycle pump has a volume of 150 cm³ and a pressure of 100 kPa. A finger blocks the end. The handle is pushed in slowly until the volume is 60 cm³. The temperature does not change.
(q) Calculate the new pressure.
(a) 100 × 150 = p_2 × 60. p_2 = 15 000 ÷ 60 = 250 kPa.
- Substitutes into p₁V₁ = p₂V₂
- 250 kPa
(q) Explain, in terms of molecules, why the pressure changes.
(a) The molecules have less space, so they collide with the walls more frequently. Their average speed has not changed.
- Molecules are in a smaller volume
- so they collide with the walls more frequently
# Absolute zero @5.16, 5.19
(q) Describe what happens to the molecules of a gas as it is cooled towards absolute zero.
(a) They move more slowly. Their average kinetic energy decreases in proportion to the Kelvin temperature. At absolute zero it has its least possible value.
- Their average speed (or kinetic energy) decreases
- At absolute zero, kinetic energy has its lowest possible value
`});
