// The "Learn by heart" pages: short facts that simply have to be memorised, each with a self-test.
// fact() makes one group of pages, such as Units. Inside it, every "# Title" starts a page of its own, so each page holds one list.
//   "# + Title" adds a second list to the page above instead. Use it only when both lists are about the same thing.
// "# Title | heading 1 | heading 2 ..." then one fact per line, with columns split by " | ". The first column is the question and the rest is hidden when testing.
//   "# Title | order" makes a numbered list to learn in order. Its lines are "Name", or "- Name | note" for something that marks a place but is not numbered.
//   "> text" is a sentence under the title. "* " in front of a fact marks it as Paper 2 only, as does "*" before a title. "@name" draws a circuit symbol. "= first | last" labels the two ends of an ordered list.
// Saved scores use the group id, the page title and the first column. After renaming a page write "# New title ~ Old title", so cards marked as missed are kept.
const FACTS=[], FPAGES=[];
const fact=(id,name,why,lead,src,o={})=>{
 const x={id,name,why,lead,groups:[],pages:[],...o};
 for(const part of src.trim().split(/^# /m).filter(p=>p.trim())){ const L=part.trim().split('\n').map(l=>l.trim()).filter(Boolean); let [t,...heads]=L[0].split(' | '); const add=t.startsWith('+ '); if(add) t=t.slice(2); const p2=t[0]==='*'; if(p2) t=t.slice(1).trim(); const [title,was]=t.split(' ~ '), lines=L.slice(1).filter(l=>l[0]!=='>'&&l.slice(0,2)!=='= '), ends=(L.find(l=>l.startsWith('= '))||'').slice(2).split(' | ');
  const g={t:title,was:was||title,p2,heads,say:L.filter(l=>l[0]==='>').map(l=>l.slice(2))};
  if(heads[0]==='order'){ g.ends=ends; g.order=lines.map(l=>{ const [n,note]=l.replace(/^- /,'').split(' | '); return {n,note,mark:l.startsWith('- ')}; }); g.heads=['What comes next after this?','Answer']; const o=g.order; g.rows=o.slice(1).map((y,i)=>({two:p2,c:[o[i].n,y.n]})); }
  else g.rows=lines.map(l=>{ const two=l.startsWith('* '), c=(two?l.slice(2):l).split(' | '); if(c.length!==heads.length) throw Error(id+': '+l); return {two:two||p2,c}; });
  x.groups.push(g); if(add) x.pages.at(-1).groups.push(g); else { const y={id:id+'-'+title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),name:title,set:x,groups:[g],flip:o.flip}; x.pages.push(y); FPAGES.push(y); } }
 FACTS.push(x); };

fact('rules','Rules not on the sheet','What the exam will not give you','Pearson prints the equations with the paper, but not these rules.',`
# Motion graphs | To find | Do this
> Always check whether the vertical axis is distance or velocity first.
Speed, from a distance–time graph | Find the **gradient**
Acceleration, from a velocity–time graph | Find the **gradient**
Distance, from a velocity–time graph | Find the **area under the line**
A value at one moment on a curve | Draw a **tangent** and find its gradient
# Forces | Rule | In full
Stopping distance | thinking distance **+** braking distance
Extension | new length **−** original length
Resultant force at constant velocity | **zero**
* Conservation of momentum | total momentum before **=** total momentum after
* Principle of moments | total clockwise moment **=** total anticlockwise moment
* Two supports holding up a beam | the two upward forces add up to the **total weight**
# Series and parallel circuits | Circuit | Rule
Current in series | **the same** everywhere
Voltage in series | **shared**: the voltages add up to the supply voltage
Resistance in series | **add** the resistances
Voltage in parallel | **the same** across each branch
Current in parallel | **splits**: the branch currents add up to the total
Adding another branch in parallel | total resistance **decreases**, total current **increases**
# Waves and light | Rule | In full
Law of reflection | angle of incidence **=** angle of reflection
Where to measure angles from | the **normal**, not the surface
Light going into glass | slows down and bends **towards** the normal
Light coming out of glass | speeds up and bends **away from** the normal
When a wave slows down | wavelength **decreases**, frequency **stays the same**
Echo | sound travels **twice** the distance to the wall
# Energy | Rule | In full
Work done | **equal** to energy transferred
Total energy | useful energy **+** wasted energy
Falling with no air resistance | GPE lost **=** KE gained
# Pressure and gases | Rule | In full
°C to K | **add** 273
K to °C | **subtract** 273
Total pressure under a liquid | atmospheric pressure **+** hρg
Absolute zero | **−273 °C**, or 0 K
# Radioactivity and space | Rule | In full
Corrected count rate | measured count rate **−** background count rate
Neutrons in a nucleus | mass number **−** atomic number
After 1, 2 and 3 half-lives | ½, ¼ and ⅛ of the activity is left
`,{flip:false});

fact('units','Units','Each quantity and its unit','A correct unit can be worth a mark, and a wrong conversion loses one.',`
# Forces and motion units | Quantity | Unit
Speed and velocity | m/s
Acceleration | m/s²
Force and weight | N (newton)
Mass | kg (kilogram)
Gravitational field strength | N/kg
* Momentum | kg m/s
* Moment | N m (newton metre)
# Electricity units | Quantity | Unit
Current | A (ampere)
Charge | C (coulomb)
Voltage | V (volt)
Resistance | Ω (ohm)
Power | W (watt)
Energy | J (joule)
# Waves units | Quantity | Unit
Frequency | Hz (hertz)
Wavelength | m (metre)
Time period | s (second)
Refractive index | none
# Solids, liquids and gases units | Quantity | Unit
Density | kg/m³ (or g/cm³)
Pressure | Pa (pascal), the same as N/m²
Kelvin temperature | K (kelvin)
* Specific heat capacity | J/(kg °C)
# Radioactivity units | Quantity | Unit
Activity | Bq (becquerel)
Count rate | counts per second or counts per minute
Half-life | any unit of time
# Prefixes | Prefix | Means
> Convert before you put a number into an equation.
giga (G) | × 1 000 000 000, or 10⁹
mega (M) | × 1 000 000, or 10⁶
kilo (k) | × 1000
centi (c) | ÷ 100
milli (m) | ÷ 1000
micro (μ) | ÷ 1 000 000, or 10⁻⁶
nano (n) | ÷ 1 000 000 000, or 10⁻⁹
# Converting | From | To
Minutes to seconds | × 60
Hours to seconds | × 3600
Grams to kilograms | ÷ 1000
Centimetres to metres | ÷ 100
cm² to m² | ÷ 10 000
cm³ to m³ | ÷ 1 000 000
g/cm³ to kg/m³ | × 1000
`,{flip:true});

fact('symbols','Circuit symbols','Draw them and recognise them','You may have to draw a circuit from memory. Use a ruler and leave no gaps in the wires.',`
# Power and switches | Symbol | Name
@cell | Cell
@battery | Battery
@dc | d.c. power supply
@ac | a.c. power supply
@open | Switch (open)
@closed | Switch (closed)
@fuse | Fuse
@earth | Earth
# Resistors and sensors | Symbol | Name
@resistor | Fixed resistor
@variable | Variable resistor
@thermistor | Thermistor
@ldr | Light-dependent resistor (LDR)
@heater | Heater
# Meters and diodes | Symbol | Name
@ammeter | Ammeter
@voltmeter | Voltmeter
@diode | Diode
@led | Light-emitting diode (LED)
@lamp | Lamp
# Machines and sound | Symbol | Name
@motor | Motor
@generator | Generator
@transformer | Transformer
@speaker | Loudspeaker
@mic | Microphone
`,{flip:true});

fact('lists','Key lists','Orders, uses, dangers, stages','Short lists that questions ask for again and again.',`
# Electromagnetic spectrum | order
= Longest wavelength, lowest frequency | Shortest wavelength, highest frequency
> **R**abbits **M**ate **I**n **V**ery **U**nusual e**X**pensive **G**ardens.
Radio waves
Microwaves
Infrared
Visible light
Ultraviolet
X-rays
Gamma rays
# Colours of light | order
= Longest wavelength | Shortest wavelength
> **R**ichard **O**f **Y**ork **G**ave **B**attle **I**n **V**ain.
Red
Orange
Yellow
Green
Blue
Indigo
Violet
# Uses of EM waves | Wave | Uses
Radio waves | Broadcasting and communications
Microwaves | Cooking and satellite transmissions
Infrared | Heaters and night vision equipment
Visible light | Optical fibres and photography
Ultraviolet | Fluorescent lamps
X-rays | Seeing inside objects and people
Gamma rays | Sterilising food and medical equipment
# Dangers of EM waves | Wave | Harm
Microwaves | Internal heating of body tissue
Infrared | Skin burns
Ultraviolet | Damage to surface cells and blindness
X-rays | Cell damage or mutation, which can cause cancer
Gamma rays | Cancer and cell mutation
# Stopping distance | What changes | Which distance it affects
Speed | **Both** thinking and braking
Tiredness, alcohol, drugs, a phone | **Thinking** distance
Wet or icy road | **Braking** distance
Worn tyres or brakes | **Braking** distance
Larger mass | **Braking** distance
# Vectors and scalars | Quantity | Which is it?
Force | Vector
Velocity | Vector
Acceleration | Vector
Momentum | Vector
Speed | Scalar
Distance | Scalar
Mass | Scalar
Energy | Scalar
# Energy stores | Store | Example
Chemical | Food, fuel and batteries
Kinetic | Anything moving
Gravitational | Anything lifted up
Elastic | A stretched spring
Thermal | Anything warm
Magnetic | Two magnets held apart
Electrostatic | Two charges held apart
Nuclear | Uranium, or hydrogen in the Sun
# Energy transfers | Way of transferring energy | Example
Mechanically | A force moves something
Electrically | A current flows
By heating | A hot object warms a cooler one
By radiation | Light, infrared or sound carries energy away
# Alpha, beta and gamma | Radiation | What it is | Stopped by
Alpha (α) | Helium nucleus: 2 protons and 2 neutrons | Paper, skin or a few cm of air
Beta (β) | Fast electron from the nucleus | A few mm of aluminium
Gamma (γ) | Electromagnetic wave | Reduced by thick lead or concrete
# What decay does | Decay | Change to the nucleus
Alpha | Mass number **−4**, atomic number **−2**
Beta | Mass number **stays the same**, atomic number **+1**
Gamma | **No change** to either
Neutron | Mass number **−1**, atomic number **stays the same**
# Reactor parts | Part | What it does
Control rods | **Absorb neutrons**, to control the rate of fission
Moderator | **Slows neutrons down**, so they are more easily absorbed
Shielding | **Absorbs radiation**, so less escapes to harm people
# Background radiation | Source | Where it comes from
Radon gas | Rocks in the ground
Rocks and buildings | The Earth
Food and drink | The Earth
Cosmic rays | Space
Medical uses, such as X-rays | People
# Star colours | order
= Coolest surface | Hottest surface
Red
Orange
Yellow
White
Blue
# Life of a star like the Sun | order
= First | Last
Nebula
Main sequence star
Red giant
White dwarf
# Life of a massive star | order
= First | Last
Nebula
Main sequence star
Red supergiant
Supernova
Neutron star or black hole
# Series or parallel at home | Feature | Why parallel is used for lights
Separate switches | Each lamp can be controlled **independently**
One lamp breaks | The others **stay on**
Brightness | Each lamp gets the **full mains voltage**
`);

fact('definitions','Definitions','Exact words that score','The words in bold are the ones mark schemes look for.',`
# Forces definitions | Word | Meaning
Vector | Has **magnitude and direction**
Scalar | Has **magnitude only**
Resultant force | The **single force** with the same effect as all the forces together
Friction | A force that **opposes motion**
Weight | The force of **gravity** on a mass
Terminal velocity | The **constant velocity** reached when air resistance **equals** weight
Hooke’s law | Extension is **directly proportional** to force
Elastic behaviour | Returns to its **original shape** when the **force is removed**
* Newton’s third law | Two objects push on each other with forces that are **equal in size** and **opposite in direction**
* Centre of gravity | The point where the **whole weight** of an object acts
# Electricity definitions | Word | Meaning
Current | The **rate of flow of charge**
Voltage | The **energy transferred per unit charge**
Volt | One **joule per coulomb**
Direct current (d.c.) | Flows in **one direction** only
Alternating current (a.c.) | **Continuously changes direction**
* Conductor | Lets charge flow, because it has electrons that are **free to move**
* Insulator | Does not let charge flow, because its electrons are **not free to move**
# Waves definitions | Word | Meaning
Transverse wave | Vibrations are **perpendicular** to the direction of energy transfer
Longitudinal wave | Vibrations are **parallel** to the direction of energy transfer
Amplitude | **Maximum** distance of a point on the wave **from its rest position**
Wavelength | Distance between **two neighbouring crests**, or the same point on the next wave
Frequency | Number of waves passing a point **each second**
Time period | Time for **one complete wave** to pass
Wavefront | A line joining points at the **same position** on a wave, such as along a crest
Critical angle | The angle of incidence that gives an **angle of refraction of 90°**
Total internal reflection | **All** the light reflects inside, because the angle of incidence is **greater than the critical angle**
# Energy definitions | Word | Meaning
Conservation of energy | Energy **cannot be created or destroyed**, only transferred
Conduction | Energy passed on by **vibrating particles** and **free electrons**
Convection | Hot liquid or gas **expands**, becomes **less dense** and **rises**
Radiation | Energy carried by **infrared waves**, which need no particles
Power | The **rate** of transferring energy or doing work
# Matter definitions | Word | Meaning
Density | **Mass per unit volume**
Pressure | **Force per unit area**
Absolute zero | The temperature at which particles have the **least possible kinetic energy**
* Specific heat capacity | Energy needed to raise the temperature of **1 kg** by **1 °C**
* Evaporation | Liquid to gas at **any temperature**, only at the **surface**
* Boiling | Liquid to gas at **one temperature**, **throughout** the liquid
# Magnetism definitions | Word | Meaning
Magnetic field line | Shows the **direction of the force** on a **north pole**
Magnetically soft | **Easily magnetised** and **loses** its magnetism easily, like iron
Magnetically hard | **Hard to magnetise** but **keeps** its magnetism, like steel
Electromagnetic induction | A **voltage** is induced when a conductor **cuts** magnetic field lines
# Radioactivity definitions | Word | Meaning
Isotopes | Atoms with the **same number of protons** but **different numbers of neutrons**
Ionisation | An atom **loses or gains electrons** and becomes charged
Half-life | The time for the **activity to halve**
Irradiation | Being **exposed** to radiation from a source outside
Contamination | Radioactive material gets **onto or into** an object
Fission | A large nucleus **splits** into two smaller nuclei
Fusion | Small nuclei **join** to make a larger nucleus
Chain reaction | Neutrons from one fission go on to cause **more fissions**
# Space definitions | Word | Meaning
Galaxy | A collection of **billions of stars**
Universe | A large collection of **billions of galaxies**
Solar system | The Sun and everything that **orbits** it
* Absolute magnitude | The brightness a star would have at a **standard distance**
* Red-shift | The **wavelength increases** because the source is **moving away**
* CMBR | **Microwave radiation** left over from the Big Bang, coming from **all directions**
`,{flip:true});

fact('equipment','Equipment','What measures what','A method that does not name the measuring instrument usually loses a mark.',`
# Measuring instruments | To measure | Use
Mass | A **balance** (never “scales”)
Weight or force | A **newtonmeter**
Length | A **ruler** or tape measure
Time | A **stopwatch** or timer
Volume of a liquid | A **measuring cylinder**
Volume of an awkward shape | A **eureka can** and a measuring cylinder
Temperature | A **thermometer**
An angle | A **protractor**
Current | An **ammeter**, in series
Voltage | A **voltmeter**, in parallel
Radiation | A **Geiger–Müller (GM) tube** and counter
* Frequency of a sound | An **oscilloscope** and a microphone
# Making it more accurate | Problem | What to do
Reading a scale from an angle | Read at **eye level**
Ruler not upright | Check it with a **set square**
Balance not at zero | **Zero** it first
Results that vary | **Repeat** and find a **mean**
A result that does not fit | **Ignore** it when finding the mean, or repeat it
A thin object, such as paper | Measure **many together** and divide
A wire getting hot | **Switch off** between readings
Background radiation | Measure it first, then **subtract** it
# Safety | Danger | What to do
Stretching wires or bands | Wear **eye protection**
Falling masses | Keep your **feet** clear
Hot water | Use a **heatproof mat** and stand up
Ray boxes and lamps | They get **hot**, so let them cool
Radioactive sources | Use **tongs**, keep your **distance**, limit the **time**
`,{flip:true});

// Drawings used as questions: the circuit symbols.
const KIT=Object.fromEntries(Object.entries(SYM).map(([k,x])=>[k,`<g transform="translate(60 55)">${x[1]}</g>`]));
