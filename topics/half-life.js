topic('half-life',{lead:'Why radioactive sources fade, and how to calculate how quickly.',learn:`
## activity | Activity | 7.11
# Activity
The **activity** of a source is the number of nuclei that decay **each second**. It is measured in **becquerels (Bq)**. 1 Bq means one decay per second.
Activity **falls over time**. Each time a nucleus decays, there is one fewer unstable nucleus left. With fewer left, there are fewer decays each second.

## halflife | Half-life | 7.12
# Half-life
You cannot say when one nucleus will decay. But a source has billions of them, so on average the pattern is very steady.
The **half-life** is the **time taken for the activity to halve**. It is also the time for **half of the unstable nuclei** to decay.
@anim decay
Each isotope has its **own half-life**, and it never changes.
| Isotope | Half-life |
| Uranium-238 | 4500 million years |
| Carbon-14 | About 5700 years |
| Iodine-131 | 8 days |
| Technetium-99m | 6 hours |
!!! How to answer: “What is meant by half-life?”
M. The **time** taken
M. for the **activity** (or the number of undecayed nuclei) to **halve**.
“The time for it to halve” is not enough. Say **what** halves. Never write “half of its life” or “the time for the **mass** to halve”.
@src r1p23 r1p24 m1p23
!!!

## calculate | Calculations | 7.13
# Half-life calculations
Halve once for each half-life that passes.
| Half-lives passed | Fraction left |
| 0 | 1 |
| 1 | ½ |
| 2 | ¼ |
| 3 | ⅛ |
| 4 | 1/16 |
**Example 1:** a source has an activity of 800 Bq and a half-life of 6 hours. Find its activity after 24 hours.
1. Number of half-lives = 24 ÷ 6 = 4
2. 800 → 400 → 200 → 100 → 50
3. The activity is **50 Bq**
**Example 2:** the activity of a source falls from 640 Bq to 80 Bq in 15 days. Find its half-life.
1. 640 → 320 → 160 → 80, so there are 3 half-lives
2. Half-life = 15 ÷ 3 = **5 days**
!!! What loses marks
- Counting the **numbers** in place of the **arrows**. 640 → 320 → 160 → 80 is **three** half-lives, not four.
- **Dividing** the activity by the number of half-lives. You must **halve** each time.
- Forgetting to subtract the **background** count first, if the question gives you one.
@src r1p25 r1pr24
!!!

## graphs | Using a graph | 7.13
# Finding half-life from a graph
@plot Activity of a source over time <<
{"xl":"time in minutes","yl":"activity in Bq","x":[0,20],"y":[0,800],"xt":[0,4,8,12,16,20],"yt":[0,200,400,600,800],"lines":[{"p":[[0,800],[1,673],[2,566],[4,400],[6,283],[8,200],[10,141],[12,100],[16,50],[20,25]]},{"p":[[0,400],[4,400],[4,0]],"straight":1,"dash":1},{"p":[[0,200],[8,200],[8,0]],"straight":1,"dash":1}],"notes":[[4.6,440,"halves in 4 minutes","start"],[8.6,235,"halves again after 4 more","start"]]}
>>
1. Read the activity at the start: 800 Bq.
2. Find **half** of it: 400 Bq.
3. Draw a line **across** from 400 to the curve, then **down** to the time axis.
4. Read the time: **4 minutes**. This is the half-life.
5. **Check** with another pair, such as 400 to 200. It should take 4 minutes again. Find the mean of your values.
!!! How to answer: “Use the graph to find the half-life”
M. **Show your lines** on the graph, from a value to half that value
M. Read off the **difference** in time
M. Repeat for a **second pair** and find the **mean**.
When you draw the graph yourself, plot the points and draw one **smooth curve**. Do not join them dot to dot.
@src r1p23 r1p24 m1p24
!!!
`,recap:`
# Activity
- Activity is the number of [[decays each second]], in [[becquerels (Bq)]].
- It falls because there are [[fewer unstable nuclei left]].
# Half-life
- The time taken for the [[activity]], or the number of [[undecayed nuclei]], to [[halve]].
- It is [[different for each isotope]].
# Calculations
- After 1, 2, 3 half-lives: [[½, ¼, ⅛]] is left.
- Count the [[arrows]], not the numbers.
# Graphs
- Go from a value to [[half that value]], and read the [[difference in time]].
- Draw a [[smooth curve]].
`,quiz:`
? What is half-life? @7.12
= The time for the activity to halve
- Half the time for a source to decay completely
- The time for the mass to halve
- The time for one nucleus to decay
> It is also the time for half the unstable nuclei to decay.
? A source has a half-life of 3 days. What fraction is left after 9 days? @7.13
= ⅛
- ⅓
- ¼
- 1/9
> 9 ÷ 3 = 3 half-lives, so ½ × ½ × ½.
? An activity falls from 1200 Bq to 150 Bq. How many half-lives have passed? @7.13
= 3
- 4
- 8
- 2
> 1200 → 600 → 300 → 150.
? What does 1 Bq mean? @7.11
= One decay each second
- One decay each minute
- One joule each second
- One half-life
> It is the unit of activity.
? Why does the activity of a source fall? @7.11
= There are fewer unstable nuclei left
- The nuclei get tired
- The source cools down
- The half-life gets shorter
> The half-life itself does not change.
? A source’s activity is 320 Bq. Its half-life is 2 hours. What is its activity after 8 hours? @7.13
= 20 Bq
- 80 Bq
- 40 Bq
- 0 Bq
> Four half-lives: 320, 160, 80, 40, 20.
? The activity falls from 500 Bq to 125 Bq in 20 minutes. What is the half-life? @7.13
= 10 minutes
- 20 minutes
- 5 minutes
- 6.7 minutes
> Two half-lives in 20 minutes.
? Which statement about half-life is true? @7.12
= Each isotope has its own half-life
- All isotopes have the same half-life
- Heating makes it shorter
- It gets longer as the source gets older
> It can be less than a second or billions of years.
`,exam:`
# Medical tracer @7.11, 7.12, 7.13
Technetium-99m has a half-life of 6 hours. A hospital prepares a sample with an activity of 480 MBq at 8 am.
(q) State what is meant by half-life.
(a) The time taken for the activity to halve.
- The time taken
- for the activity (or number of undecayed nuclei) to halve
(q) Calculate the activity at 2 am the next day.
(a) From 8 am to 2 am is 18 hours, which is 3 half-lives. 480 → 240 → 120 → 60 MBq.
- 18 hours is 3 half-lives
- Halves three times
- 60 MBq
(q) Explain why the activity decreases.
(a) Each decay leaves one fewer unstable nucleus, so fewer nuclei decay each second.
- There are fewer unstable nuclei left
- so fewer decay each second
# Reading a graph @7.13
@plot Count rate of a source, with background already subtracted <<
{"xl":"time in s","yl":"counts per second","x":[0,250],"y":[0,100],"xt":[0,50,100,150,200,250],"yt":[0,20,40,60,80,100],"lines":[{"p":[[0,80],[25,62.4],[50,48.8],[70,40],[105,28.3],[140,20],[175,14.1],[210,10],[250,6.7]]}]}
>>
(q) Use the graph to find the half-life of the source.
(a) The count rate falls from 80 to 40 in 70 s. It falls from 40 to 20 between 70 s and 140 s, which is also 70 s. The half-life is 70 s.
- Goes from a value to half that value on the graph
- 70 s (allow 65 s to 75 s)
(q) Explain why the background count was subtracted before the graph was drawn.
(a) Background radiation is always there and is not from the source. Without subtracting it, every count would be too high.
- Background radiation is not from the source
- so the counts would be too high
# Old wood @7.12, 7.13
Carbon-14 has a half-life of 5700 years. A piece of old wood has one quarter of the carbon-14 that fresh wood has.
(q) Calculate the age of the old wood.
(a) One quarter is left after 2 half-lives. 2 × 5700 = 11 400 years.
- 2 half-lives
- 11 400 years
`});
