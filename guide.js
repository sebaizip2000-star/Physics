// The "Exam guide" page: how each type of question works. Checked against the specification, the examiner reports for Paper 1P (June 2024, June 2025)
// and Paper 2P (June 2025), the June 2025 mark scheme for Paper 1P, and the reports and mark schemes for 2023 to 2025 already used in the notes.
const GUIDE=`
## papers | The two papers
# The two exams
| | Paper 1 (1P) | Paper 2 (2P) |
| **Time** | 2 hours | 1 hour 15 minutes |
| **Marks** | 110 | 70 |
| **Share of your grade** | 61.1% | 38.9% |
| **What it covers** | Everything except the points marked **P** | **Everything**, including the P points |
Both papers mix multiple choice, short answers, calculations and longer written answers. You get just over **one minute for each mark**, so a 5-mark answer needs five or six minutes.
### What the marks are for
| Skill | Share of the marks |
| Knowing and understanding the physics | About 40% |
| Using it in new situations | About 40% |
| **Practical skills and results** | About 20% |
So about one mark in five is about experiments. It is worth learning every practical properly.
You need a **calculator** in both papers. Pearson gives you an **equation sheet** in the 2025 to 2027 exams, but a few rules are not on it. The **Equations** button at the top of every page shows which. Points marked P are labelled “Paper 2 only” on the [Specification page](#checklist).

## words | What the question asks
# What the first word tells you
| Word | What to do |
| **State, give, name** | A short fact. No reason needed |
| **Describe** | Say what happens, or what you would do, step by step. No reasons needed |
| **Explain** | Say what happens **and why**. Use “because” or “so” |
| **Compare** | Write about **both** things in the same sentence, using words like “longer” or “both” |
| **Calculate, determine** | Get a number, and show your working |
| **Show that** | You are given the answer. Work it out and give **one more figure** than the question does |
| **Suggest** | Use what you know in a situation you have not met before |
| **Discuss, evaluate** | Cover the different sides, using the information given. For “evaluate”, finish with a judgement |
| **Sketch** | Draw the shape and label the axes. It does not need a scale |
!!! Use the marks as your guide
- The number of marks tells you roughly how many **separate points** to make.
- Many answers lose marks because they **describe** when the question says **explain**.
- Do not repeat the question back. It scores nothing.
@src r1p25 r1p24 r2p25
!!!

## calculations | Calculations
# Calculations
!!! A layout that earns marks at every step
M. Write the **equation**
M. **Put the numbers in** before you rearrange
M. **Rearrange**
M. Give the answer with its **unit**.
If you rearrange first and get it wrong, you can lose every mark. If you put the numbers in first, you have already scored.
@src r1p24 r1p25
!!!
**Example:** a toy car travels at 2.5 m/s for 4.0 s. How far does it go?
1. v = s ÷ t
2. 2.5 = s ÷ 4.0
3. s = 2.5 × 4.0 = **10 m**
### Change the units first
| From | To | Do this |
| cm | m | ÷ 100 |
| g | kg | ÷ 1000 |
| mA | A | ÷ 1000 |
| kJ, kW, kPa | J, W, Pa | × 1000 |
| minutes | seconds | × 60 |
| hours | seconds | × 3600 |
| °C | K (gas questions) | + 273 |
Forgetting to convert is one of the most common ways to lose a mark. If a density question gives you **g and cm³** and does not ask for other units, leave them as they are.
### “Show that” questions
If the question says “show that the energy is about 3000 J”, write your full answer, such as **3055 J**. Copying 3000 J loses the mark.
### Later parts
If you got part (a) wrong, carry on and use your answer. You can still earn full marks for the next part.
@src r1p24 r1p25 r2p25 m1p25
**Practise:** [Units](#facts-units-learn) and [rules that are not on the sheet](#facts-rules-learn).

## explain | “Explain” questions
# “Explain” questions
Build a **chain**. Each step should lead to the next, and the last step should answer the question.
@flow What changes > What that does > The result
| Topic | Chain |
| **Terminal velocity** | Speed increases → **drag increases** → drag equals weight → **no resultant force** → constant speed |
| **Gas heated in a sealed can** | Molecules move faster → hit the walls **harder and more often** → more force on the walls → **pressure increases** |
| **Thermistor circuit** | Hotter → its **resistance falls** → current rises → voltage across the **fixed resistor rises** |
| **Convection** | Air is heated → it expands → **less dense** → rises → cooler air sinks to replace it |
| **Fuse and earth wire** | Live wire touches the case → **large current** through the earth wire → **fuse melts** → the circuit is broken |
!!! Say it in physics words
- Use an equation as your reason: “V = I × R and R has not changed, so V increases”.
- Name the thing. Write “the **resistance** of the thermistor”, not “it”.
- Charging by friction is only about **electrons** moving. Any mention of positive charges moving scores **zero**.
- “Dangerous”, “harmful” and “safer” need a reason after them.
@src r1p25 r2p25 m1p25
!!!

## compare | Describe and compare
# “Describe” and “Compare”
**Describe a graph:** say what happens to one quantity as the other increases, then give the detail: a straight line, a curve, or a point where it changes.
**Directly proportional** means a **straight line through the origin**. “They both go up” does not score.
**Compare two things:** give one difference for each mark, and mention **both** each time.
| Weak | Strong |
| “They have different wavelengths.” | “Infrared has a **longer** wavelength **than** ultraviolet.” |
| “White dwarfs are white and red giants are red.” | “A white dwarf is **smaller and hotter** than a red giant.” |
**Define a term:** learn the exact words. For voltage, that is “energy transferred **per unit charge**”.
@src r1p24 r1p25
**Practise:** [Definitions](#facts-definitions-learn).

## practical | Describing a practical
# “Describe a method…”
Write it as steps that somebody else could follow. A **labelled diagram** can earn marks too.
!!! A method that works for most investigations
M. Name the **equipment** and what each piece **measures**: “measure the length with a **ruler**”
M. Say what you **change**, and give several values
M. Say what you **measure** each time
M. Say what you **keep the same**, by name: “the same volume of water”
M. **Repeat** and find a **mean**
M. Say what you do with the results: the **graph** you plot or the **equation** you use.
!!!
### Small details that score
- Read a scale **at eye level**.
- **Zero** the balance before you use it.
- Use a **set square** to check that a ruler is upright.
- Switch off between readings, so that a wire does not **heat up**.
!!! What loses marks
- “Keep everything the same”, or trivial ones such as “the same ruler”. Name something that **affects the result**.
- Listing equipment without saying **what it is for**.
- Leaving out how you get the answer from your readings. This is the step that candidates forgot in 2025.
- “Repeat and average” when the question is about something else, such as how to use a balance.
@src r1p24 r1p25 r2p25
!!!
**Practise:** [Measuring instruments](#facts-equipment-measuring-instruments-learn) and the practicals in [Motion](#motion-learn), [Springs](#springs-learn), [Circuits](#circuits-learn) and [Light](#light-learn).

## graphs | Graphs and data
# Graphs
1. Plot each point within **half a small square**, with a small sharp cross.
2. Draw **one** line of best fit: a ruler if it is straight, one smooth line if it is a curve. **Never join the dots**.
3. For a **gradient**, draw a large triangle on the line and show the numbers you read off.
4. On a curve, draw a **tangent** and find the gradient of that.
5. For distance on a velocity–time graph, find the **area under the line**.
# “Is the student’s conclusion right?”
These questions give you data and ask you to judge it. You must **use the numbers**.
!!! How to answer
M. Say what the data **shows**, and quote values
M. Test it. For “inversely proportional”, **multiply** each pair. For “directly proportional”, **divide** each pair. See if the answers are about the same
M. Point out anything weak: **too few points**, a **small range**, a result that does not fit
M. Say what to do next: **more values** between or beyond the ones given.
An answer with no numbers from the data can score **zero**.
@src r1p25 r2p25 m1p25
!!!

## diagrams | Diagrams
# Drawing diagrams
- **Forces:** use a **ruler**, start the arrow on the object, and label it with the force: **weight**, not “gravity”.
- **Rays:** use a ruler, add an **arrow** to each ray, and draw the **normal** as a dashed line at 90°.
- **Circuits:** ammeter in **series**, voltmeter in **parallel**, no gaps in the wires.
- **Magnetic fields:** arrows go from **north to south**, and lines never cross.
Rub out mistakes **completely**, and do not use an erasable pen. Papers are **scanned**, so faint old marks can still show.
If the question gives you a diagram and says you **may add to it**, do. Labels can score marks that your writing missed.
@src r1p25 r1p24 r2p25
**Practise:** [Circuit symbols](#facts-symbols-learn).

## long | 5 and 6 mark questions
# The longest questions
These have 5 or 6 marks. They usually ask you to explain how something works, such as a motor, or to describe a method.
1. **Underline** what you must cover.
2. **Jot down** one key word for each mark, in the order things happen.
3. Write **short sentences**, one idea in each.
4. Check that you have a **reason** wherever the question says “explain”.
!!! The motor question, June 2025 (6 marks)
Any six of these scored:
- The current makes the coil an **electromagnet**
- Its field **interacts** with the field of the magnets
- This puts a **force** on the coil
- The **brushes** keep contact with the turning coil
- The **split ring** **reverses** the current
- This happens every **half turn**
- so the force on each side also reverses, and it **keeps turning the same way**.
Answers that scored 2 had a few of these ideas but no overall explanation. “The current **changes**” was not enough. It has to **reverse**.
@src m1p25 r1p25
!!!
See every longer question on this site, with answers, on the [Long answers](#long) page.

## check | Before you finish
# The last five minutes
- Is there an answer for **every** part? A guess can score. A gap cannot.
- Does each calculation show the **numbers put into the equation**, and a **unit**?
- Is the size sensible? A person cannot run at 300 m/s. If your answer looks odd, check the **units**.
- Have you written “it”? Swap it for the **name** of the thing.
`;
