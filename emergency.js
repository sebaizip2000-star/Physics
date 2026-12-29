// The emergency course: a short route through the points most often lost in the examiner reports, in an order that builds up.
// Each stop: id (saved progress uses it, so keep it), name, why it goes wrong, need = what it relies on, lose = notes text,
// from = [topic id, [section ids]] to show from the full notes. Its quick check uses that topic's quiz questions on the same spec points.
const EMERGENCY=[
{id:'calculations',name:'Forces and calculations',why:'Easy marks are lost on units, and by using the wrong force in F = ma.',
 need:`- The equations are given to you, so practise **choosing** and **using** them. Open the **Equations** button at the top at any time.
- Convert first: g to kg (÷ 1000), cm to m (÷ 100), minutes to s (× 60), kW to W (× 1000).
- Write the numbers into the equation **before** you rearrange it.
- Full version: [Forces, mass and weight](#forces-learn).`,
 lose:`- **Mass** is in kg and **weight** is in N. If an equation needs a force, multiply the mass by g first.
- In F = ma, F is the **resultant** force.
- “Show that” questions need your answer to **one more significant figure** than the value given.`,
 from:[['forces',['resultant','fma','weight']]]},
{id:'terminal',name:'Terminal velocity',why:'This 5-mark explanation comes back often, and answers miss out the steps in the middle.',
 need:`- **Weight** is constant. **Air resistance** increases with speed.
- If the forces are balanced, the velocity is **constant**. It does not mean that the object has stopped.`,
 lose:`- Compare the **sizes** of the two forces at every stage.
- Say that the **resultant force** gets smaller, so the **acceleration** gets smaller.
- At the end, say that the forces are **equal**.`,
 from:[['stopping',['falling']]]},
{id:'practicals',name:'Describing a practical',why:'Method questions are worth 4 to 6 marks each, and vague answers lose most of them.',
 need:`- Every method needs the same five things: what you **change**, what you **measure**, the **instrument** you measure it with, what you **keep the same**, and that you **repeat and find a mean**.
- For a list of instruments, see [Measuring instruments](#facts-equipment-measuring-instruments-learn).`,
 lose:`- Name the instrument: a **balance** for mass, a **ruler** for length, a **protractor** for angles.
- “Make it a fair test” does not score. Say exactly **what** you keep the same.
- “Avoid parallax” does not score. Say “read at **eye level**”.
- Draw a **smooth curve** or a **straight line of best fit**. Never join the points dot to dot.`,
 from:[['springs',['hooke','practical']],['pressure',['practical']]]},
{id:'energy',name:'Energy, efficiency and work',why:'Answers name the stores but forget which object they belong to. Kinetic energy sums go wrong at the square.',
 need:`- Energy is never used up. It is **transferred**, usually to the thermal store of the surroundings.
- **Work done = energy transferred.** This is not on the equation sheet.`,
 lose:`- Say which **object** each store belongs to: “the kinetic store of the **car**”.
- In KE = ½mv², square **only** the speed. To find v, finish with a **square root**.
- For a falling object, start with **GPE lost = KE gained**.`,
 from:[['stores',['stores','efficiency']],['work',['ke','link']]]},
{id:'heat',name:'Explaining heat transfer',why:'Everyday words such as “heat rises” and “keeps the heat in” do not earn marks.',
 need:`- **Conduction** is mostly in solids. **Convection** is in liquids and gases. **Radiation** needs no particles.`,
 lose:`- Convection: the air **expands**, becomes **less dense**, then **rises**. Give all three.
- Black surfaces **absorb** and **emit** infrared well. They do not “conduct” better.
- Say **trapped air** is a poor conductor. A vacuum has **no particles**.`,
 from:[['heat',['convection','radiation','reduce']]]},
{id:'gases',name:'Gases and particles',why:'Many answers forget to mention the walls, or leave the temperature in °C.',
 need:`- **Pressure = force ÷ area.**
- To change °C to K, **add 273**.`,
 lose:`- The molecules must collide with the **walls**, not with each other.
- Hotter gas: collisions are **more frequent** and **harder**. “More collisions” is not enough.
- Always use **kelvin** in p₁ ÷ T₁ = p₂ ÷ T₂.`,
 from:[['gases',['pressure','volume','boyle']]]},
{id:'circuits',name:'Circuits and voltage',why:'The definition of voltage is one of the most missed marks. Series circuit sums often use the wrong voltage.',
 need:`- **Current** goes **through** a component. **Voltage** is **across** it.
- To change mA to A, divide by 1000.`,
 lose:`- Voltage is the **energy transferred per unit charge**.
- Supply voltage goes with **total** resistance. One resistor’s voltage goes with **its own** resistance.
- For a thermistor, go one step at a time: resistance, then current, then voltage.`,
 from:[['current',['voltage','series']],['circuits',['ivgraphs','sensors']]]},
{id:'mains',name:'Fuses and earthing',why:'Answers mix up what the fuse does and what the earth wire does.',
 need:`- The **fuse** is in the **live** wire. The **earth wire** is joined to the **metal case**.
- P = I × V gives the normal working current.`,
 lose:`- The current **exceeds the rating**, the fuse **melts**, and the **circuit is broken**. Give all three.
- The earth wire has a **low resistance**, so a **large current** flows, which melts the fuse.
- Choose the fuse **just above** the normal current.`,
 from:[['mains',['power','fuses','earthing']]]},
{id:'waves',name:'Waves and the Doppler effect',why:'Definitions leave out “energy transfer”, and Doppler answers say that the wave speeds up.',
 need:`- v = f × λ. If the speed stays the same, a **shorter** wavelength means a **higher** frequency.`,
 lose:`- Compare the vibrations with the direction of **energy transfer**.
- In the Doppler effect, the wave speed is **constant**.
- When a wave enters a slower material, its **frequency** stays the same.`,
 from:[['waves',['types','doppler','behave']]]},
{id:'light',name:'Refraction and total internal reflection',why:'Students leave out sin, or do not compare the angle with the critical angle.',
 need:`- Measure every angle from the **normal**.
- Light **slows down** in glass and bends **towards** the normal.`,
 lose:`- n = **sin** i ÷ **sin** r. Dividing the angles scores nothing.
- Use sin⁻¹ at the end to turn sin c into an angle.
- For total internal reflection, say that the angle of incidence is **greater than the critical angle**.`,
 from:[['light',['index','practical']],['tir',['tir','calc']]]},
{id:'motors',name:'Motors and generators',why:'The 6-mark motor question is one of the hardest, because motors and generators get mixed up.',
 need:`- A current makes a **magnetic field**.
- **Motor:** current in, movement out. **Generator:** movement in, voltage out.`,
 lose:`- Motor: the two magnetic fields **interact**, which gives a **force**.
- The commutator **reverses the current every half turn**.
- Generator: the coil **cuts field lines**, so a **voltage** is induced. Do not write this about motors.`,
 from:[['motors',['force','motor']],['induction',['idea','generator']]]},
{id:'transformers',name:'Transformers and the grid',why:'Paper 2 only. Explanations miss out the changing magnetic field or the smaller current.',
 need:`- A voltage is only induced when a magnetic field **changes**.
- Power = I × V.`,
 lose:`- The primary coil makes a **changing** magnetic field in the **core**. No current flows through the core.
- Step-up: higher voltage, so **lower current**, so **less heating** of the cables.
- Write **less** energy is lost, not “no” energy.`,
 from:[['transformers',['build','grid']]]},
{id:'nuclear',name:'Radioactivity and fission',why:'One wrong word, such as “atom” for “nucleus”, can lose the mark.',
 need:`- Alpha is stopped by **paper**, beta by a few mm of **aluminium**. Gamma is only reduced by thick **lead**.
- Mass number = protons + neutrons.`,
 lose:`- Half-life: the **time** for the **activity** to **halve**.
- Fission: a **nucleus absorbs a neutron**, then **splits**.
- **Control rods absorb** neutrons. The **moderator slows** neutrons down.
- Fusion needs a high temperature because **positive nuclei repel**.`,
 from:[['half-life',['halflife','graphs']],['fission',['fission','reactor','conditions']]]},
{id:'space',name:'Orbits, stars and red-shift',why:'Comparisons cover only one side, and the steps from red-shift to expansion are left out.',
 need:`- The force that keeps objects in orbit is **gravity**.
- When a source moves away, the wavelength gets **longer**.`,
 lose:`- For orbital speed, add the **planet’s radius** to the height, and use **seconds**.
- **Mass** decides how a star ends its life, not size.
- Red-shift (Paper 2): **further** galaxies have a **greater** red-shift, so they move away **faster**, so the Universe is **expanding**.`,
 from:[['orbits',['orbits','speed']],['stars',['sun','massive']],['cosmology',['redshift']]]}
];
