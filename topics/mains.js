topic('mains',{lead:'How electricity is used safely at home, and the equations for power and energy.',learn:`
## acdc | A.c. and d.c. | 2.6
# A.c. and d.c.
There are two kinds of current.
| | Direct current (d.c.) | Alternating current (a.c.) |
| What it does | Flows in **one direction** only | **Continuously changes direction** |
| Supplied by | Cells and batteries | The mains |
On an oscilloscope, d.c. from a battery is a **horizontal line**. A.c. is a **wave** that goes above and below zero.
Mains electricity in the UK is a.c., at about **230 V** and **50 Hz**. The 50 Hz means that it goes through 50 complete cycles each second.
!!! How to answer: “State the difference between a.c. and d.c.”
M. **A.c. continuously changes direction**
M. **D.c. flows in one direction only**.
Write about both. Saying only that a.c. “changes” is not clear enough. Say that its **direction** changes.
@src r1p23 m1p23
!!!

## heating | The heating effect | 2.3
# The heating effect of a current
When there is a current in a resistor, the resistor gets **hot**. This is because the moving **electrons collide with the vibrating ions** of the metal. Energy is transferred electrically to the resistor’s thermal store, so its **temperature increases**.
Some appliances use this heating on purpose:
- kettles
- toasters
- electric heaters and ovens
- irons and hairdryers.
In other places, the heating is a problem. A cable that carries too much current can get hot enough to start a **fire**.

## power | Power and energy | 2.4, 2.5
# Power and energy
**Power** is the energy transferred each second. It is measured in **watts (W)**, and 1 W is 1 J per second.
@eq piv eivt
**Example:** a 2.8 kW kettle is used on the 230 V mains for 3 minutes. Find the current and the energy transferred.
1. Convert the units: 2.8 kW = 2800 W, and 3 minutes = 180 s
2. I = P ÷ V = 2800 ÷ 230 = **12 A**
3. E = I × V × t. As I × V is the power, E = 2800 × 180 = **504 000 J**
### Choosing a fuse
A fuse is sold with a **rating**, such as 3 A, 5 A or 13 A. Choose the rating that is **just above** the normal working current.
The kettle above takes 12 A, so it needs a **13 A** fuse. A 5 A fuse would melt every time you used the kettle.
!!! How to answer: “Explain which fuse to use”
M. Calculate the **current** with I = P ÷ V
M. Choose the fuse with a rating **just above** this current
M. If the rating is **too low**, the fuse melts in normal use
M. If the rating is **too high**, the current can get too large **without melting the fuse**, so the cable may overheat and cause a fire.
@src r1p25 m1p25
!!!

## fuses | Fuses and circuit breakers | 2.2
# Fuses and circuit breakers
Both of these switch off a circuit if the **current gets too large**.
### Fuse
A fuse is a thin wire inside a small tube. It is connected in the **live** wire.
@flow Current goes above the fuse’s rating > The fuse wire gets hot and melts > The circuit is broken > The current stops
### Circuit breaker
A circuit breaker is a switch that **opens automatically** when the current gets too large. It has two advantages over a fuse:
- it works **faster**
- you can **reset** it, so it does not need replacing.
!!! How to answer: “Explain how a fuse protects…”
M. The current **exceeds the fuse’s rating** (it becomes larger than 13 A, for example)
M. so the fuse wire **melts**
M. which **breaks the circuit**, so no current flows.
“Too much electricity” does not score. Write **current**. The fuse **melts**. It does not “explode” or “trip”.
@src m1p24 r1p24 r1pr24
!!!

## earthing | Earthing and insulation | 2.2
# Earthing and insulation
A mains cable has three wires inside. Each one has a job.
| Wire | Job |
| Live | Carries current to the appliance, at a high voltage |
| Neutral | Completes the circuit |
| Earth | A **safety** wire. It normally carries no current |
### Earthing
If an appliance has a **metal case**, the case is joined to the earth wire. Suppose the live wire comes loose and touches the case. Without an earth wire, the case would become live, and anyone touching it would get an electric shock.
@fig earthing
@flow Live wire touches the metal case > A large current flows through the low-resistance earth wire > The fuse melts > The circuit is broken, so the case is no longer live
The earth wire and the fuse work **together**.
### Insulation
Cables are covered in plastic. Plastic is an **insulator**, so current cannot flow through it to you.
**Double insulation** means that all the electrical parts are insulated **and** the case is made of plastic. If a wire comes loose, the case cannot become live. A double-insulated appliance does **not need an earth wire**.
!!! How to answer: “Explain how the earth wire protects the user”
M. The live wire touches the **metal case**
M. The earth wire has a **low resistance**, so there is a **large current** in it
M. The **fuse melts**, which breaks the circuit
M. The case is no longer live, so the user does not get an **electric shock**.
@src r1p24 r1pr23 m1p24
!!!
`,recap:`
# A.c. and d.c.
- D.c.: [[flows in one direction only]]. From [[cells and batteries]].
- A.c.: [[continuously changes direction]]. From [[the mains]].
# Heating effect
- Electrons [[collide with ions]] in the resistor, so its [[temperature increases]].
- Used in [[kettles, toasters, heaters]].
# Power and energy
- P = [[I × V]]. E = [[I × V × t]].
- Choose a fuse with a rating [[just above the working current]].
# Fuse
- Current [[exceeds the rating]], fuse [[melts]], circuit is [[broken]].
- A circuit breaker is [[faster]] and can be [[reset]].
# Earthing
- Live wire touches the [[metal case]].
- [[Large current]] flows through the [[low-resistance earth wire]].
- Fuse [[melts]], so the case is [[no longer live]].
# Double insulation
- Wires are insulated and the case is [[plastic]], so it [[cannot become live]] and needs [[no earth wire]].
`,quiz:`
? What is alternating current? @2.6
= Current that continuously changes direction
- Current that flows in one direction
- Current that is always increasing
- Current that switches on and off
> The mains supplies a.c.
? What does a battery supply? @2.6
= Direct current
- Alternating current
- Both a.c. and d.c.
- Static charge
> It flows in one direction only.
? What happens when the current goes above a fuse’s rating? @2.2
= The fuse wire melts and breaks the circuit
- The fuse lowers the voltage
- The fuse sends the current to earth
- The fuse switches off and resets itself
> A circuit breaker can be reset. A fuse has to be replaced.
? A 920 W microwave oven runs from a 230 V supply. Which fuse should it have? @2.4
= 5 A
- 3 A
- 13 A
- 1 A
> I = 920 ÷ 230 = 4 A, and 5 A is just above this.
? Why is a 13 A fuse dangerous in a lamp that takes 0.1 A? @2.4
= A much larger current than normal could flow without melting it
- It would melt straight away
- It would increase the voltage
- It would stop the lamp working
> The cable could overheat and cause a fire.
? Why does a double-insulated drill not need an earth wire? @2.2
= Its plastic case cannot become live
- It uses direct current
- It has no fuse
- It uses a low voltage
> Plastic is an insulator.
? What does the earth wire do if the live wire touches the metal case? @2.2
= It carries a large current, so the fuse melts
- It increases the resistance of the case
- It heats up the case
- It stores the extra charge
> It gives a low-resistance path to earth.
? Why does a resistor get hot when it carries a current? @2.3
= Electrons collide with ions in the metal
- Electrons are used up
- Protons move through the wire
- The voltage becomes zero
> The ions vibrate more, so the temperature rises.
? A 12 V heater takes 5.0 A for 10 minutes. How much energy is transferred? @2.5
= 36 000 J
- 600 J
- 60 J
- 25 J
> 5.0 × 12 × 600.
? What is the main advantage of a circuit breaker over a fuse? @2.2
= It can be reset
- It is cheaper to make
- It needs no current
- It increases the power
> It also works faster.
`,exam:`
# Electric heater @2.3, 2.4, 2.5
An electric heater has a power of 1.8 kW. It is connected to the 230 V mains supply.
(q) Calculate the current in the heater.
(a) P = 1800 W. I = P ÷ V = 1800 ÷ 230 = 7.8 A.
- Converts 1.8 kW to 1800 W
- Substitutes into P = I × V
- 7.8 A
(q) Fuses are available with ratings of 3 A, 5 A and 13 A. Explain which fuse should be used.
(a) 13 A, because it is just above the normal current of 7.8 A. The 3 A and 5 A fuses would melt in normal use.
- 13 A
- It is above the normal current, and the smaller fuses would melt in normal use
(q) Calculate the energy transferred when the heater is used for 20 minutes.
(a) t = 1200 s. E = P × t = 1800 × 1200 = 2 160 000 J.
- Converts 20 minutes to 1200 s
- Multiplies power (or I × V) by time
- 2 160 000 J (allow 2.2 × 10⁶ J)
(q) Explain why the heating element gets hot.
(a) There is a current in the element. The electrons collide with the vibrating ions in the metal, which transfers energy to them, so the temperature increases.
- Electrons collide with ions (particles) in the metal
- Energy is transferred to the ions, so the temperature increases
# Metal toaster @2.2
A toaster has a metal case, an earth wire and a fuse. The live wire comes loose and touches the case.
(q) Explain how the earth wire and the fuse protect the user.
(a) The earth wire has a low resistance, so a large current flows from the live wire through the case to earth. This current is larger than the fuse’s rating, so the fuse melts. The circuit is broken, so the case is no longer live and the user does not get a shock.
- Large current flows through the earth wire
- because the earth wire has a low resistance
- Current exceeds the fuse’s rating, so the fuse melts
- The circuit is broken, so the user does not get a shock
(q) Another toaster has a plastic case and no earth wire. Explain why it is safe.
(a) It is double insulated. Plastic is an insulator, so the case cannot become live.
- Double insulated (or plastic is an insulator)
- The case cannot become live
# Two supplies @2.6
A student has a battery and an a.c. power supply.
(q) Describe the difference between the currents they supply.
(a) The battery supplies direct current, which flows in one direction only. The a.c. supply gives a current that continuously changes direction.
- Battery: d.c., in one direction only
- A.c. supply: continuously changes direction
`});
