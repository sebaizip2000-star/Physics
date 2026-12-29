topic('induction',{lead:'How movement and magnets make a voltage. This is how nearly all our electricity is made.',learn:`
## idea | Inducing a voltage | 6.15
# Electromagnetic induction
In a motor, a current makes something **move**. This works backwards too: **movement** can make a **voltage**.
Push a magnet into a coil of wire. The coil **cuts the magnetic field lines**, and a **voltage is induced** across it. This is **electromagnetic induction**. If the coil is part of a complete circuit, the voltage makes a **current** flow.
@anim induce
You get a voltage when:
- a wire or coil **moves through** a magnetic field
- a magnet moves **into or out of** a coil
- the magnetic field through a coil **changes**.
If nothing is moving or changing, **no voltage** is induced. A strong magnet sitting still in a coil does nothing.
### Which way?
The voltage **reverses** if you:
- pull the magnet **out** when before you pushed it in
- turn the magnet round, so that the **other pole** goes in first.
!!! How to answer: “Explain why the voltmeter shows a reading”
M. The magnet **moves**, so the coil **cuts magnetic field lines** (or the field through the coil changes)
M. This **induces a voltage** in the coil.
If you are asked about current, add that the circuit is **complete**. A voltage is induced first, and it is the voltage that makes the current.
@src r1p23 r1p24 m1p23
!!!

## size | The size of the voltage | 6.15
# Making the voltage larger
| Change | Why it works |
| Move the magnet or wire **faster** | Field lines are cut **more quickly** |
| Use a **stronger magnet** | There are more field lines to cut |
| Use **more turns** on the coil | Each turn has its own voltage, and they add up |
!!! How to answer: “Explain how to increase the induced voltage”
M. Give the change: move the magnet **faster**
M. Give the reason: the field lines are cut at a **greater rate**, so a larger voltage is induced.
A “bigger” magnet does not score. Write **stronger**.
@src r1p25 r1pr24
!!!

## generator | Generators | 6.16
# Generators
A **generator** makes electricity by **rotating** something. There are two ways to do it:
- rotate a **coil** inside a **magnetic field**
- rotate a **magnet** inside a **coil** of wire.
Both keep the coil cutting field lines, so a voltage is induced all the time.
@fig generator
1. The coil turns, and its sides **cut the magnetic field lines**.
2. This **induces a voltage** in the coil.
3. After half a turn, each side of the coil moves through the field in the **opposite direction**. So the voltage **reverses**.
4. The output is an **alternating** voltage.
**Slip rings** and **brushes** connect the spinning coil to the circuit.
@plot The voltage from an a.c. generator <<
{"xl":"time","yl":"voltage","x":[0,8],"y":[-1.5,1.5],"xt":[],"yt":[0],"lines":[{"p":[[0,0],[0.5,0.71],[1,1],[1.5,0.71],[2,0],[2.5,-0.71],[3,-1],[3.5,-0.71],[4,0],[4.5,0.71],[5,1],[5.5,0.71],[6,0],[6.5,-0.71],[7,-1],[7.5,-0.71],[8,0]]}],"notes":[[4,1.25,"one full turn = one complete wave","middle"]]}
>>
If you turn the coil **faster**, the voltage is **larger** and its **frequency** is higher. On the graph, the waves are taller **and** closer together.
A **bicycle dynamo** uses the second way. The wheel spins a magnet near a coil, which lights a lamp.
!!! How to answer: “Explain how the generator makes an alternating voltage”
M. The coil **rotates** in the **magnetic field**
M. so it **cuts field lines**
M. which **induces a voltage**
M. Every half turn, each side cuts the lines in the **opposite direction**, so the voltage **reverses**.
@src r1p23 r1p25 m1p25
!!!

## compare | Motor or generator? | 6.15, 6.16
# Do not mix them up
| | Motor | Generator |
| You put in | A current | Movement |
| You get out | Movement | A voltage |
| Key phrase | Magnetic fields **interact** to give a **force** | Coil **cuts field lines**, so a **voltage** is induced |
| Joined to the circuit by | Split-ring commutator (d.c. motor) | Slip rings (a.c. generator) |
`,recap:`
# Induction
- A voltage is induced when a wire [[cuts magnetic field lines]] or the field through a coil [[changes]].
- There is a current only if the circuit is [[complete]].
- No movement or change means [[no voltage]].
# Larger voltage
- Move [[faster]], use a [[stronger magnet]], use [[more turns]].
# Reverse the voltage
- Move the magnet the [[opposite way]], or use the [[other pole]].
# Generators
- Rotate a [[coil in a magnetic field]] or a [[magnet in a coil]].
- The output alternates because each side of the coil [[cuts the lines in the opposite direction every half turn]].
- Faster rotation: voltage [[larger]], frequency [[higher]].
`,quiz:`
? What is needed to induce a voltage in a coil? @6.15
= A changing magnetic field through the coil
- A steady magnetic field through the coil
- A battery in the circuit
- A coil made of iron
> Something has to move or change.
? A magnet is held still inside a coil. What does the voltmeter read? @6.15
= Zero
- A steady voltage
- An alternating voltage
- It depends on the magnet’s strength
> No field lines are being cut.
? Which change gives a larger induced voltage? @6.15
= Moving the magnet faster
- Moving the magnet more slowly
- Using fewer turns
- Using a weaker magnet
> Field lines are cut at a greater rate.
? A magnet pushed into a coil gives +5 mV. What happens when it is pulled out at the same speed? @6.15
= −5 mV
- +5 mV
- 0 mV
- +10 mV
> The field changes the opposite way.
? What is the output of a coil that rotates in a magnetic field and is joined to slip rings? @6.16
= An alternating voltage
- A steady voltage
- No voltage
- A static charge
> It reverses every half turn.
? A generator’s coil is turned faster. What happens to the output? @6.16
= Larger voltage and higher frequency
- Larger voltage and lower frequency
- Smaller voltage and higher frequency
- Only the frequency changes
> The waves are taller and closer together.
? What does a bicycle dynamo use to light a lamp? @6.16
= A magnet that rotates near a coil
- A battery that rotates near a coil
- A coil that heats up
- A solar cell
> It is a small generator.
? Which phrase belongs in an answer about generators? @6.15
= The coil cuts the field lines
- The fields interact to give a force
- The commutator keeps the coil turning
- The cone vibrates
> The others belong to motors and loudspeakers.
`,exam:`
# Magnet and coil @6.15
A student pushes a magnet into a coil that is connected to a sensitive voltmeter. The voltmeter needle moves to the right and then goes back to zero.
(q) Explain why the needle moves.
(a) As the magnet moves, its field lines are cut by the coil. This induces a voltage in the coil.
- The coil cuts magnetic field lines (or the field through the coil changes)
- A voltage is induced
(q) Explain why the needle returns to zero when the magnet stops inside the coil.
(a) The magnet is not moving, so no field lines are being cut and no voltage is induced.
- No movement, so field lines are not being cut
- so no voltage is induced
(q) State two ways to make the needle move further to the right.
(a) Push the magnet in faster. Use a coil with more turns.
- One correct, such as move the magnet faster
- A second correct, such as a stronger magnet or more turns on the coil
(q) State one way to make the needle move to the left.
(a) Pull the magnet out of the coil.
- Pull the magnet out, or push in the opposite pole
# Wind-up torch @6.16
A wind-up torch has a handle. Turning the handle makes a magnet rotate inside a coil.
(q) Explain how turning the handle makes the lamp light.
(a) The magnet rotates, so the magnetic field through the coil changes. This induces a voltage across the coil. The circuit is complete, so there is a current in the lamp.
- The magnetic field through the coil changes (field lines are cut)
- A voltage is induced
- The circuit is complete, so there is a current in the lamp
(q) Explain why the lamp is brighter when the handle is turned faster.
(a) The field lines are cut at a greater rate, so a larger voltage is induced and the current is larger.
- Field lines are cut at a greater rate
- so the induced voltage (and the current) is larger
`});
