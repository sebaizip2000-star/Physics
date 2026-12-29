topic('circuits',{lead:'How different components behave, and why the current changes when you change the circuit.',learn:`
## uses | Series or parallel? | 2.7, 2.12
# Choosing series or parallel
@fig series
Lights at home are connected in **parallel**. Each lamp is on its own branch, so:
- each lamp can be **switched on and off independently**
- if one lamp breaks, the **others stay on**
- each lamp gets the **full mains voltage**, so it has its normal brightness.
In **series** there is only one path. A switch controls everything, and one broken lamp turns them all off. Series is useful when you **want** that:
- a **switch** goes in series with the appliance that it controls
- a **fuse** goes in series, so that when it melts the whole circuit stops
- cells go in series, so that their voltages **add up**.
A **lamp** or an **LED** can show that there is a current in a circuit, because it lights up. An LED needs only a small current, so it is often used as an “on” light.
!!! How to answer: “Explain why the lamps are in parallel”
M. Each lamp is on a **separate branch**
M. so each one can be controlled **independently** (or the others stay on if one breaks).
“They work independently” only describes it. The words “separate branches” explain **why**.
@src r1p23 m1p23
!!!

## change | Changing the current | 2.8, 2.10
# What changes the current?
The current in a circuit depends on two things:
- **Voltage:** a larger voltage gives a **larger current**.
- **Resistance:** a larger resistance gives a **smaller current**.
| Change | Total resistance | Current |
| Add another lamp in **series** | Increases | Decreases, so the lamps get dimmer |
| Add another cell in series | Stays about the same | Increases, so the lamps get brighter |
| Use a longer connecting wire | Increases | Decreases |
| Turn up a variable resistor | Increases | Decreases |
| Add another resistor in **parallel** | **Decreases** | **Increases** in the main circuit |
The last row surprises people. An extra branch gives the charge an **extra path**. More charge can flow each second, so the total resistance goes **down**.

## ivpractical | Practical: I–V graphs | 2.9
# Practical: how current varies with voltage
@fig iv
1. Connect the component in **series** with an **ammeter**, a **variable resistor** and a power supply.
2. Connect the **voltmeter** in **parallel** with the component.
3. Read the current and the voltage.
4. Change the **variable resistor** to get a new voltage. Read both meters again.
5. Repeat until you have at least six pairs of readings.
6. Swap the connections to the power supply round, so that the current flows the other way. Repeat to get negative values.
7. Plot current (up) against voltage (across).
**Switch off between readings.** A current heats the component, and a change in temperature would change its resistance.
!!! How to answer: “Describe how to investigate…”
M. A correct circuit with a power supply and the component
M. **Ammeter in series** and **voltmeter in parallel** with the component
M. **Vary** the voltage, using a variable resistor (or a variable power supply)
M. Record current and voltage for **several** values
M. Repeat and find a **mean**, or switch off between readings so that it does not heat up.
If the question asks for a circuit diagram, draw one. Its labels can earn these marks too.
@src r1p24 r1p25 m1p25
!!!

## ivgraphs | Reading I–V graphs | 2.9
# The shapes of I–V graphs
@fig ivgraphs
| Component | Shape | Why |
| Wire or fixed resistor | **Straight line** through the origin | Resistance is **constant**, if the temperature does not change |
| Filament lamp | A **curve** that gets less steep | The filament gets **hotter**, so its resistance **increases** |
| Diode | No current one way. The other way, it rises steeply after about 0.7 V | Current only flows in **one direction** |
### Why the lamp’s line curves
A larger current makes the filament hotter. The metal ions vibrate more, so electrons collide with them more often. This increases the resistance. So each extra volt adds less extra current than the one before.
!!! How to answer: “Describe the graph for a filament lamp”
M. Current **increases** as voltage increases
M. but **not in proportion** (non-linear), because the line gets **less steep**.
If you are asked to explain it, add that the **temperature** rises, so the **resistance** increases.
@src m1p23 r1p23
!!!

## sensors | Thermistors and LDRs | 2.11
# Components that react to their surroundings
A **thermistor** is a resistor that reacts to **temperature**. An **LDR** (light-dependent resistor) reacts to **light**.
| Component | When this goes up | Its resistance |
| Thermistor | Temperature | **Decreases** |
| LDR | Light intensity (brightness) | **Decreases** |
| Filament lamp | Temperature | **Increases** |
Thermistors are used in thermostats and fire alarms. LDRs are used in lights that switch on when it gets dark.
### Sharing the voltage
Sensors are often put in series with a fixed resistor, like this:
@fig divider
Follow what happens when the thermistor gets **hotter**. Take one step at a time.
@flow Temperature rises > Thermistor’s resistance falls > Total resistance falls > Current rises > Voltage across the fixed resistor rises (V = I × R) > Voltage across the thermistor falls
!!! How to answer: “Explain what happens to the voltmeter reading”
M. The **resistance of the thermistor decreases** as it gets hotter
M. so the **total resistance** decreases and the **current increases**
M. **V = I × R**, and the fixed resistor’s R has not changed, so the voltage across the **fixed resistor increases**.
Check which component the voltmeter is connected across. Across the **thermistor**, the voltage goes **down**.
@src r2p24 r1p25
!!!
`,recap:`
# Series or parallel
- Lights at home are in [[parallel]].
- Because each lamp is on a [[separate branch]], it can be [[controlled independently]] and gets the [[full mains voltage]].
# Changing the current
- More voltage: current [[increases]].
- More resistance: current [[decreases]].
- Extra resistor in series: total resistance [[increases]].
- Extra resistor in parallel: total resistance [[decreases]], because there is [[an extra path]].
# I–V practical
- Ammeter in [[series]], voltmeter in [[parallel]].
- Change the voltage with a [[variable resistor]].
- Switch off between readings so that [[the component does not heat up]].
# I–V graphs
- Resistor or wire: [[straight line through the origin]].
- Filament lamp: [[curve that gets less steep]], because [[temperature and resistance increase]].
- Diode: current flows [[in one direction only]].
# Sensors
- Thermistor hotter: resistance [[decreases]].
- LDR brighter: resistance [[decreases]].
`,quiz:`
? Why are lights at home connected in parallel? @2.7
= Each lamp can be controlled independently
- The lamps share the voltage
- It uses only one switch
- The current is the same in every lamp
> Each lamp is on a separate branch.
? What happens to the lamps if you add another lamp in series? @2.8
= They get dimmer
- They get brighter
- They stay the same
- Only the new one lights
> The total resistance is larger, so the current is smaller.
? What happens to the total resistance when you add a resistor in parallel? @2.10
= It decreases
- It increases
- It stays the same
- It becomes zero
> The charge has an extra path.
? How should a voltmeter be connected? @2.9
= In parallel with the component
- In series with the component
- In series with the battery
- In place of the component
> It measures the voltage across the component.
? Which component gives a straight line through the origin on an I–V graph? @2.9
= A fixed resistor
- A filament lamp
- A diode
- A thermistor that is warming up
> Its resistance is constant.
? Why does a filament lamp’s I–V graph get less steep? @2.9
= The filament gets hotter, so its resistance increases
- The filament gets hotter, so its resistance decreases
- The voltage runs out
- Electrons are used up
> More resistance means less extra current for each extra volt.
? Which component lets current flow in one direction only? @2.9
= Diode
- Thermistor
- LDR
- Fuse
> Its symbol has a triangle that points the way the current can flow.
? What happens to an LDR when it gets darker? @2.11
= Its resistance increases
- Its resistance decreases
- Its resistance stays the same
- It gives out light
> Brighter light lowers the resistance, so darkness raises it.
? A thermistor in series with a lamp is cooled. What happens to the lamp? @2.11
= It gets dimmer
- It gets brighter
- It stays the same
- It flashes
> The thermistor’s resistance increases, so the current decreases.
? Why might a designer add an LED to a circuit? @2.12
= To show that there is a current
- To measure the current
- To increase the current
- To store charge
> It lights up when a current passes through it.
`,exam:`
# Investigating a lamp @2.9
A student investigates how the current in a filament lamp varies with the voltage across it.
(q) Describe how the student should do this. You may include a circuit diagram.
(a) Connect the lamp in series with an ammeter, a variable resistor and a power supply. Connect a voltmeter in parallel with the lamp. Use the variable resistor to change the voltage. Record the voltage and the current for several different settings. Repeat the readings and find a mean.
- Lamp connected to a power supply in a working circuit
- Ammeter in series with the lamp
- Voltmeter in parallel with the lamp
- Vary the voltage, with a variable resistor or variable supply
- Record current and voltage for several values (or repeat and find a mean)
(q) At 2.0 V the current is 0.80 A. At 12 V the current is 2.4 A. Show that the resistance of the lamp has doubled.
(a) At 2.0 V, R = 2.0 ÷ 0.80 = 2.5 Ω. At 12 V, R = 12 ÷ 2.4 = 5.0 Ω. This is twice as large.
- Uses R = V ÷ I
- 2.5 Ω
- 5.0 Ω, which is twice 2.5 Ω
(q) Explain why the resistance changes.
(a) The larger current makes the filament hotter. The metal ions vibrate more, so electrons collide with them more often and the resistance increases.
- The temperature of the filament increases
- Ions vibrate more, so there are more collisions with electrons
# Greenhouse alarm @2.8, 2.10, 2.11
A thermistor is connected in series with a 200 Ω resistor and a 6.0 V battery. A voltmeter is connected across the 200 Ω resistor.
(q) At 20 °C the thermistor has a resistance of 1000 Ω. Calculate the current.
(a) Total resistance = 1200 Ω. I = 6.0 ÷ 1200 = 0.0050 A.
- Total resistance = 1200 Ω
- Substitutes into V = I × R
- 0.0050 A
(q) Explain what happens to the voltmeter reading when the greenhouse gets hotter.
(a) The resistance of the thermistor decreases, so the total resistance decreases and the current increases. The fixed resistor’s resistance has not changed, so from V = I × R the voltage across it increases.
- Resistance of the thermistor decreases
- Total resistance decreases, so current increases
- V = I × R with a constant R
- The voltmeter reading increases
# Kitchen lights @2.7
Three identical lamps in a kitchen are connected to the mains in parallel.
(q) Give two advantages of parallel over series here.
(a) Each lamp can be switched on and off independently. If one lamp breaks, the others stay on.
- Each lamp can be switched independently
- The others stay on if one breaks (or each lamp gets the full voltage)
(q) One lamp is switched off. State what happens to the brightness of the other two. Give a reason.
(a) It does not change, because the voltage across each lamp is still the full mains voltage.
- No change
- The voltage across each lamp stays the same
`});
