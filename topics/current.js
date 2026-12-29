topic('current',{lead:'What current, voltage and resistance mean, and the four equations that link them.',learn:`
## charge | Current and charge | 2.14, 2.15, 2.16
# Current and charge
**Charge** is a property that some particles have. It is measured in **coulombs (C)**. Electrons carry a negative charge.
**Current** is the **rate of flow of charge**. It tells you how much charge passes a point each second. It is measured in **amps (A)**, so 1 A means 1 coulomb per second.
@eq charge
**Example:** a current of 0.50 A flows for 2 minutes. Find the charge that flows.
1. Convert the time: 2 minutes = 120 s
2. Q = I × t = 0.50 × 120
3. Q = **60 C**
### What actually moves
In a solid metal, current is a flow of **negatively charged electrons**. Metals have electrons that are free to move between the atoms.
Electrons flow from the **negative** end of the cell to the **positive** end. Circuit diagrams use **conventional current**, which is drawn the other way, from positive to negative. Scientists chose that direction before anyone knew about electrons.
!!! What loses marks
- Leaving a current in **milliamps**. Divide by 1000, so 250 mA = 0.250 A.
- Leaving the time in minutes or hours. It must be in **seconds**.
@src r1p23 r1p24
!!!

## voltage | Voltage | 2.20, 2.21
# Voltage
The cell gives energy to the charge. The charge then transfers that energy to the components as it passes through them.
**Voltage** is the **energy transferred per unit charge**. This means the energy that each coulomb of charge transfers. It is measured in **volts (V)**.
**One volt is one joule per coulomb.** So a 6 V battery gives 6 J of energy to every coulomb that passes through it.
@eq eqv
**Example:** 60 C of charge passes through a lamp with a voltage of 12 V across it. The energy transferred = 60 × 12 = **720 J**.
!!! How to answer: “What is meant by voltage?”
M. **Energy transferred**
M. **per unit charge** (or per coulomb).
Many students miss this one. “The push on the electrons” or “the strength of the electricity” does not score.
@src r1p24 m1p24
!!!

## resistance | Resistance | 2.13
# Resistance
**Resistance** tells you how hard it is for current to flow through a component. It is measured in **ohms (Ω)**. With the same voltage, a **larger resistance** gives a **smaller current**.
As electrons move through a wire, they collide with the metal’s vibrating ions. These collisions cause the resistance.
@eq ohm
**Example:** a lamp has a voltage of 12 V across it and a current of 250 mA through it. Find its resistance.
1. Convert the current: 250 mA = 0.250 A
2. V = I × R, so 12 = 0.250 × R
3. R = 12 ÷ 0.250 = **48 Ω**
**Current** goes **through** a component. **Voltage** is **across** it.

## series | Series circuits | 2.17, 2.19
# Series circuits
In a **series** circuit there is only one path, so the components are joined in one loop.
@anim circuit series
| Quantity | In a series circuit |
| Current | The **same** everywhere |
| Voltage | **Shared**. The voltages across the components add up to the supply voltage |
| Resistance | **Adds up**: total = R_1 + R_2 |
The current is the same because charge is not used up. The electrons that go into a lamp all come out again. What they lose is **energy**, not charge.
**Example:** a 4 Ω resistor and an 8 Ω resistor are in series with a 6 V supply. Find the current and the voltage across each one.
1. Total resistance = 4 + 8 = 12 Ω
2. Current = 6 ÷ 12 = **0.50 A**, and it is the same in both
3. Voltage across the 4 Ω = 0.50 × 4 = **2 V**
4. Voltage across the 8 Ω = 0.50 × 8 = **4 V**
5. Check: 2 + 4 = 6 V, which is the supply voltage
The larger resistance takes the larger share of the voltage.
!!! Which voltage goes with which resistance?
Match them carefully. If you use the **supply** voltage, you must use the **total** resistance. If you use one resistor, use the voltage across **that** resistor only.
@src r1pr23 r2p24
!!!

## parallel | Parallel circuits | 2.17, 2.18
# Parallel circuits
In a **parallel** circuit there is more than one path. Each path is called a **branch**, and the place where the paths meet is a **junction**.
@anim circuit parallel
@fig junction
| Quantity | In a parallel circuit |
| Voltage | The **same** across each branch |
| Current | **Splits** at a junction. The branch currents add up to the total |
**Current is conserved at a junction.** Charge cannot be created, destroyed or stored there. So the charge arriving each second must equal the charge leaving each second.
**Example:** a current of 0.50 A reaches a junction with two branches. One branch carries 0.20 A, so the other carries 0.50 − 0.20 = **0.30 A**.

## units | Units | 2.1
# Units for electricity
| Quantity | Symbol | Unit |
| Current | I | ampere, A |
| Charge | Q | coulomb, C |
| Energy | E | joule, J |
| Resistance | R | ohm, Ω |
| Time | t | second, s |
| Voltage | V | volt, V |
| Power | P | watt, W |
`,recap:`
# Current
- Current is the [[rate of flow of charge]].
- In metals the moving particles are [[negatively charged electrons]].
- Q = [[I × t]], with t in [[seconds]].
# Voltage
- Voltage is the [[energy transferred per unit charge]].
- 1 volt = [[1 joule per coulomb]].
- E = [[Q × V]].
# Resistance
- V = [[I × R]].
- Larger resistance gives a [[smaller current]].
- 250 mA = [[0.250 A]].
# Series
- Current: [[the same everywhere]].
- Voltage: [[shared, adding up to the supply]].
- Resistance: [[add them]].
# Parallel
- Voltage: [[the same across each branch]].
- Current: [[splits, and the branches add up to the total]].
- At a junction, current is conserved because [[charge cannot be created or destroyed]].
`,quiz:`
? What is electric current? @2.14
= The rate of flow of charge
- The energy transferred per unit charge
- The total charge in a circuit
- The force that pushes electrons
> It is the charge passing a point each second.
? What does voltage measure? @2.20
= Energy transferred per unit charge
- Charge flowing per second
- Energy transferred per second
- Resistance per unit current
> Energy per second is power.
? Which of these is the same as one volt? @2.20
= One joule per coulomb
- One coulomb per second
- One joule per second
- One coulomb per joule
> Voltage = energy ÷ charge.
? A current of 0.40 A flows for 5 minutes. How much charge flows? @2.15
= 120 C
- 2 C
- 750 C
- 0.08 C
> 5 minutes = 300 s, and 0.40 × 300 = 120.
? A component has 9.0 V across it and 30 mA through it. What is its resistance? @2.13
= 300 Ω
- 0.30 Ω
- 270 Ω
- 0.0033 Ω
> 30 mA = 0.030 A, and 9.0 ÷ 0.030 = 300.
? Which particles flow in a copper wire? @2.16
= Electrons
- Protons
- Copper atoms
- Neutrons
> They are negatively charged and free to move.
? Two resistors are in series. The current in the first is 0.2 A. What is the current in the second? @2.19
= 0.2 A
- 0.1 A
- 0.4 A
- It depends on its resistance
> Current is the same everywhere in a series circuit.
? Two different resistors are in parallel with a 12 V battery. What is the voltage across each one? @2.18
= 12 V across both
- 6 V across both
- 12 V shared between them
- More across the larger one
> Components in parallel have the same voltage.
? 1.5 A flows into a junction. One branch takes 0.9 A. What does the other branch take? @2.17
= 0.6 A
- 0.9 A
- 1.5 A
- 2.4 A
> Current in = current out.
? 25 C of charge moves through a voltage of 6.0 V. How much energy is transferred? @2.21
= 150 J
- 4.2 J
- 31 J
- 0.24 J
> E = Q × V = 25 × 6.0.
? Which unit is used for charge? @2.1
= Coulomb
- Ampere
- Joule
- Watt
> Amps are for current.
`,exam:`
# Two resistors @2.13, 2.19
A 10 Ω resistor and a 20 Ω resistor are connected in series with a 9.0 V battery.
(q) Calculate the current in the 10 Ω resistor.
(a) Total resistance = 10 + 20 = 30 Ω. I = V ÷ R = 9.0 ÷ 30 = 0.30 A.
- Total resistance 30 Ω
- Substitutes into V = I × R
- 0.30 A
> The 9.0 V is across both resistors, so you must use the total resistance.
(q) State the current in the 20 Ω resistor. Give a reason.
(a) 0.30 A, because current is the same everywhere in a series circuit.
- 0.30 A
- Current is the same everywhere in a series circuit
(q) Calculate the voltage across the 20 Ω resistor.
(a) V = I × R = 0.30 × 20 = 6.0 V.
- 0.30 × 20
- 6.0 V
# Charging a phone @2.14, 2.15, 2.20, 2.21
A phone battery is charged with a current of 1.2 A for 45 minutes. The charging voltage is 5.0 V.
(q) State what is meant by voltage.
(a) Energy transferred per unit charge.
- Energy transferred
- per unit charge (or per coulomb)
(q) Calculate the charge that flows into the battery.
(a) t = 45 × 60 = 2700 s. Q = I × t = 1.2 × 2700 = 3240 C.
- Converts 45 minutes to 2700 s
- Substitutes into Q = I × t
- 3240 C (allow 3200 C)
(q) Calculate the energy transferred by this charge.
(a) E = Q × V = 3240 × 5.0 = 16 200 J.
- Substitutes into E = Q × V
- 16 200 J (allow 16 000 J)
# Junction @2.16, 2.17, 2.18
Two lamps are connected in parallel with a cell. The current from the cell is 0.70 A. The current in lamp A is 0.45 A.
(q) Calculate the current in lamp B.
(a) 0.70 − 0.45 = 0.25 A.
- 0.25 A
(q) Explain why the current is conserved at the junction.
(a) Current is a flow of charge, carried by electrons. Charge cannot be created or destroyed at the junction, so the charge arriving each second equals the charge leaving each second.
- Current is the rate of flow of charge (or electrons)
- Charge arriving each second equals charge leaving, as none is created or lost
(q) Lamp A has a voltage of 1.5 V across it. State the voltage across lamp B.
(a) 1.5 V, because they are in parallel.
- 1.5 V
`});
