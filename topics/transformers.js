topic('transformers',{paper:'Paper 2 only',lead:'How we change the size of a voltage, and why the National Grid needs to.',learn:`
## build | How a transformer works | 6.17P
# What a transformer is
A **transformer** changes the size of an **alternating voltage**. It has no moving parts.
@fig transformer
It has three parts:
- the **primary coil**, connected to the input voltage
- a **soft iron core**
- the **secondary coil**, which gives the output voltage.
The two coils are **not** joined together electrically. Only the **magnetic field** links them.
@flow Alternating current in the primary coil > Changing magnetic field in the iron core > The changing field passes through the secondary coil > An alternating voltage is induced
### Why d.c. does not work
A direct current makes a **constant** magnetic field. A voltage is only induced when the field **changes**. So a transformer gives no output with d.c.
!!! How to answer: “Explain how a transformer works”
M. An **alternating current** in the primary coil makes a **changing magnetic field**
M. in the **iron core**
M. The changing field passes through the **secondary coil**
M. and **induces an alternating voltage** in it.
The current does **not** flow through the core. The core carries the magnetic field.
@src r2p23 r2p24 m2p23
!!!

## turns | Step-up and step-down | 6.17P, 6.19P
# The number of turns
| Type | Turns | Voltage |
| **Step-up** | **More** turns on the secondary | Output voltage is **larger** |
| **Step-down** | **Fewer** turns on the secondary | Output voltage is **smaller** |
The ratio of the voltages is the same as the ratio of the turns.
@eq turns
**Example:** a phone charger changes 230 V to 5.0 V. The primary coil has 1840 turns. Find the number of turns on the secondary.
1. V_{p} ÷ V_{s} = n_{p} ÷ n_{s}
2. 230 ÷ 5.0 = 1840 ÷ n_{s}
3. 46 = 1840 ÷ n_{s}
4. n_{s} = 1840 ÷ 46 = **40 turns**
Check that it makes sense. This is a step-down transformer, so the secondary should have fewer turns.

## power | Power in a transformer | 6.20P
# Input power = output power
If a transformer is **100% efficient**, no energy is wasted. So the power in is equal to the power out.
@eq trpower
This means that if the voltage goes **up**, the current goes **down** by the same factor. You do not get something for nothing.
**Example:** a transformer steps 230 V down to 12 V. The output current is 5.0 A. Find the input current, if the transformer is 100% efficient.
1. V_{p} × I_{p} = V_{s} × I_{s}
2. 230 × I_{p} = 12 × 5.0 = 60
3. I_{p} = 60 ÷ 230 = **0.26 A**
!!! What loses marks
- Mixing up **primary** (input) and **secondary** (output). Write down which is which before you start.
- If you are asked for **efficiency**: output power ÷ input power **× 100%**. Leaving out × 100 is a common slip.
@src r2p24 r2pr24
!!!

## grid | The National Grid | 6.18P
# Transformers and the National Grid
Electricity travels a long way from power stations to homes. The cables have **resistance**, so a current **heats** them. This wastes energy.
The trick is to send it at a **very high voltage**, up to 400 000 V.
@fig grid
1. A **step-up** transformer at the power station **raises the voltage**. The power is the same, so the **current gets smaller**.
2. A smaller current **heats the cables less**, so **less energy is wasted**.
3. Near homes, **step-down** transformers **lower the voltage** to a **safer** value, such as 230 V.
!!! How to answer: “Explain why step-up transformers are used”
M. They **increase the voltage**
M. which **decreases the current** (for the same power)
M. so **less energy** is lost by **heating** the cables.
“So that no energy is lost” is wrong. Some always is. Write **less**. For step-down transformers, the reason is **safety**.
@src r2p23 r2p25 r2pr24
!!!
`,recap:`
# How it works
- A transformer changes an [[alternating voltage]].
- Alternating current makes a [[changing magnetic field]] in the [[iron core]], which [[induces a voltage]] in the [[secondary coil]].
- D.c. does not work, because its magnetic field is [[constant]].
# Turns
- Step-up: [[more]] turns on the secondary. Step-down: [[fewer]].
- V_{p} ÷ V_{s} = [[n_{p} ÷ n_{s}]].
# Power
- At 100% efficiency: [[V_{p} × I_{p} = V_{s} × I_{s}]].
- Higher voltage means [[lower current]].
# National Grid
- Step-up: raises voltage, lowers [[current]], so less energy is wasted [[heating the cables]].
- Step-down near homes: for [[safety]].
`,quiz:`
? What is the core of a transformer made from? @6.17P
= Soft iron
- Copper
- Steel
- Plastic
> It is easily magnetised and demagnetised.
? Why does a transformer not work with d.c.? @6.17P
= The magnetic field does not change
- There is no current in the primary coil
- The core gets too hot
- The coils are not joined together
> No change means no induced voltage.
? A transformer has 200 turns on the primary and 1000 on the secondary. The input is 12 V. What is the output? @6.19P
= 60 V
- 2.4 V
- 12 V
- 200 V
> There are 5 times as many turns, so 5 times the voltage.
? What does a step-down transformer have? @6.17P
= Fewer turns on the secondary coil
- More turns on the secondary coil
- The same number of turns on both
- Only one coil
> The output voltage is smaller.
? Why is electricity sent through the National Grid at high voltage? @6.18P
= The current is smaller, so the cables heat up less
- The current is larger, so it arrives sooner
- High voltage is safer
- The resistance of the cables becomes zero
> Less energy is wasted.
? Where are step-down transformers used? @6.18P
= Between the power lines and homes
- Inside the turbine at a power station
- Between the generator and the power lines
- Nowhere in the National Grid
> They lower the voltage to a safer value.
? A 100% efficient transformer has an input of 240 V and 0.50 A. The output is 20 V. What is the output current? @6.20P
= 6.0 A
- 0.042 A
- 0.50 A
- 120 A
> 240 × 0.50 = 120 W, and 120 ÷ 20 = 6.0.
? How does energy get from the primary coil to the secondary coil? @6.17P
= Through a changing magnetic field in the core
- By current flowing through the core
- Through a wire that joins the coils
- By convection
> The coils are not connected electrically.
`,exam:`
# Power lines @6.18P, 6.19P, 6.20P
A generator in a power station has an output voltage of 25 000 V. A transformer raises this to 400 000 V for the National Grid. The primary coil has 500 turns.
(q) Calculate the number of turns on the secondary coil.
(a) 25 000 ÷ 400 000 = 500 ÷ n_{s}. n_{s} = 500 × 400 000 ÷ 25 000 = 8000 turns.
- Substitutes into the turns equation
- Rearranges correctly
- 8000 turns
(q) The current in the primary coil is 1600 A. Calculate the current in the secondary coil. Assume that the transformer is 100% efficient.
(a) 25 000 × 1600 = 400 000 × I_{s}. I_{s} = 40 000 000 ÷ 400 000 = 100 A.
- Substitutes into input power = output power
- 100 A
(q) Explain why the voltage is increased before the electricity is sent along the power lines.
(a) Increasing the voltage decreases the current for the same power. A smaller current heats the cables less, so less energy is wasted.
- A higher voltage means a lower current
- so there is less heating of the cables
- and less energy is wasted
(q) Explain why the voltage is decreased again before it reaches homes.
(a) A very high voltage would be dangerous, so it is lowered to reduce the risk of electric shock.
- It is safer (less risk of electric shock)
# Inside a charger @6.17P
A phone charger contains a step-down transformer.
(q) Describe the structure of a step-down transformer.
(a) It has a primary coil and a secondary coil wound on a soft iron core. The secondary coil has fewer turns than the primary coil.
- Primary and secondary coils
- on an iron core
- Fewer turns on the secondary
(q) Explain how a voltage is produced in the secondary coil.
(a) The alternating current in the primary coil makes a changing magnetic field in the core. This field passes through the secondary coil and induces a voltage in it.
- Alternating current in the primary makes a changing magnetic field
- The core carries this field to the secondary coil
- A voltage is induced in the secondary coil
`});
