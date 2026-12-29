topic('motion',{lead:'How to describe movement with numbers and graphs, and how to read a graph for the marks.',learn:`
## speed | Speed | 1.1, 1.4
# Average speed
**Speed** tells you how far something moves each second. A car at 20 m/s covers 20 metres every second.
@eq speed
It is called the **average** speed because the object may go faster and slower along the way. The equation uses the total distance and the total time.
**Example:** a runner covers 400 m in 50 s. Average speed = 400 ÷ 50 = **8 m/s**.
**Velocity** is speed in a stated direction. 8 m/s is a speed. 8 m/s north is a velocity.
!!! How to keep calculation marks
M. **Convert the units first.** Hours to seconds is × 3600, minutes to seconds is × 60, and km to m is × 1000.
M. **Put the numbers into the equation** before you rearrange it. The correct numbers earn a mark even if you go wrong later.
M. Give the answer with its **unit**.
If a question says “show that the speed is about 8 m/s”, write your answer to **more** figures than that, such as 8.24 m/s. This proves you worked it out.
@src r1p24 r1p25 r1pr24
!!!

## distance-time | Distance–time graphs | 1.3
# Distance–time graphs
A distance–time graph shows how far an object has travelled as time passes. The **gradient** (steepness) of the line is the **speed**.
| What the line looks like | What the object is doing |
| Flat (horizontal) | Not moving |
| Straight and sloping up | Moving at a constant speed |
| Steeper straight line | Moving at a higher constant speed |
| Curve getting steeper | Speeding up (accelerating) |
| Curve getting less steep | Slowing down (decelerating) |
@plot A walk with a rest in the middle <<
{"xl":"Time in s","yl":"Distance in m","x":[0,60],"y":[0,100],"xt":[0,10,20,30,40,50,60],"yt":[0,20,40,60,80,100],"lines":[{"p":[[0,0],[20,40],[40,40],[60,100]],"straight":1}],"notes":[[4,34,"2 m/s"],[25,46,"stopped"],[40,76,"3 m/s"]]}
>>
**To find the speed from a straight section:** choose two points far apart, then divide the change in distance by the change in time. In the last part above, speed = (100 − 40) ÷ (60 − 40) = 60 ÷ 20 = **3 m/s**.
**To find the speed at one moment on a curve:** draw a **tangent**, which is a straight line that just touches the curve at that point. Then find the gradient of the tangent.
!!! How to answer: “Explain what the curved graph shows”
M. The **gradient** of the line gives the **speed**
M. The gradient is **changing** (say whether it increases or decreases)
M. so the speed is **changing** in the same way.
Many students say the speed changes but forget to say how they know. The word “gradient” earns that mark.
@src r1pr23 r1pr25
!!!

## acceleration | Acceleration | 1.6
# Acceleration
**Acceleration** is how quickly velocity changes. An acceleration of 3 m/s² means the velocity goes up by 3 m/s every second.
@eq accel
**Example:** a car speeds up from 5 m/s to 20 m/s in 6 s.
a = (20 − 5) ÷ 6 = 15 ÷ 6 = **2.5 m/s²**
If the object slows down, the final velocity is smaller than the initial velocity, so the acceleration is **negative**. This is called **deceleration**.
@anim motion

## velocity-time | Velocity–time graphs | 1.7, 1.8, 1.9
# Velocity–time graphs
These look like distance–time graphs but mean something different, so always read the label on the vertical axis first.
| What the line looks like | What the object is doing |
| Flat, above the axis | Constant velocity |
| Straight and sloping up | Constant acceleration |
| Straight and sloping down | Constant deceleration |
| On the axis | Not moving |
Two things can be found from this graph:
- the **gradient** is the **acceleration**
- the **area under the line** is the **distance travelled**.
@plot A short car journey <<
{"xl":"Time in s","yl":"Velocity in m/s","x":[0,25],"y":[0,16],"xt":[0,5,10,15,20,25],"yt":[0,4,8,12,16],"lines":[{"p":[[0,0],[5,12],[15,12],[25,0]],"straight":1}],"notes":[[2.7,3,"A"],[9.5,5,"B"],[17,3,"C"]]}
>>
**Acceleration in part A:** gradient = (12 − 0) ÷ (5 − 0) = **2.4 m/s²**.
**Total distance:** split the area into simple shapes and add them.
1. A is a triangle: ½ × 5 × 12 = 30 m
2. B is a rectangle: 10 × 12 = 120 m
3. C is a triangle: ½ × 10 × 12 = 60 m
4. Total = 30 + 120 + 60 = **210 m**
!!! What loses marks
- Reading one velocity and one time from a **curve** and dividing them. For a curve, draw a **tangent** and find its gradient.
- Multiplying the final velocity by the time to get distance. Find the **area** instead.
- Using v² = u² + 2as when the graph is a curve. That equation only works when the acceleration is constant.
- Forgetting the ½ in the area of a triangle.
@src r1p24 r1p23
!!!

## suvat | The v² equation | 1.10
# Linking speed, acceleration and distance
Use this equation when a question gives you a **distance** but no **time**.
@eq suvat
Here **u** is the speed at the start, **v** is the speed at the end and **s** is the distance moved.
**Example:** a car travelling at 10 m/s accelerates at 1.5 m/s² for 100 m. Find its final speed.
1. v² = u² + 2as
2. v² = 10² + (2 × 1.5 × 100) = 100 + 300 = 400
3. v = √400 = **20 m/s**
!!! What loses marks
- Stopping at v² = 400. Remember to take the **square root**.
- Leaving out the squares on u and v.
- Mixing up u and v when something **stops**. The final speed v is 0, so u is not 0.
@src r1pr23 r1pr24
!!!

## practical | Practical: motion | 1.5
# Practical: investigating motion
You can use a toy car on a ramp, or a rolling tennis ball.
@fig ramp
1. Use a **metre rule** to measure 1.00 m along the track, and mark the start and finish lines.
2. Let the car go from the same place on the ramp each time, without pushing it.
3. Start a **stopwatch** when the front of the car reaches the first line. Stop it when the front reaches the second line.
4. Repeat at least three times, ignore any anomalous result and find the **mean** time.
5. Calculate speed = distance ÷ time.
6. Change **one** thing, such as the height of the ramp, and repeat.
~ Light gates connected to a data logger remove the error caused by your reaction time.
!!! How to answer: “Describe how to find the speed”
M. Measure the **distance** with a **ruler or tape measure**
M. Measure the **time** with a **stopwatch or timer**
M. Use **speed = distance ÷ time**
M. Repeat and calculate a **mean**.
The most common mistake is leaving out the names of the measuring instruments.
@src r1pr24
!!!
`,recap:`
# Speed
- average speed = [[distance moved ÷ time taken]].
- Velocity is speed in a [[stated direction]].
- Hours to seconds: [[× 3600]].
# Distance–time graphs
- Gradient = [[speed]].
- Flat line: [[not moving]].
- Curve getting steeper: [[speeding up]].
- Speed at one moment: gradient of a [[tangent]].
# Acceleration
- acceleration = [[change in velocity ÷ time taken]], in [[m/s²]].
- Negative acceleration means [[slowing down]].
# Velocity–time graphs
- Gradient = [[acceleration]].
- Area under the line = [[distance travelled]].
- Flat line: [[constant velocity]].
# The v² equation
- v² = [[u² + 2as]]. Use it when there is no [[time]] in the question.
- Do not forget the [[square root]].
# Practical
- Distance with a [[metre rule]], time with a [[stopwatch]].
- Release from the [[same place]], repeat, find the [[mean]].
`,quiz:`
? What does the gradient of a distance–time graph show? @1.3
= Speed
- Acceleration
- Distance travelled
- Force
> A steeper line means more distance in each second.
? What does the area under a velocity–time graph show? @1.9
= Distance travelled
- Acceleration
- Average speed
- Time taken
> Velocity × time = distance.
? A cyclist travels 600 m in 2 minutes. What is the average speed? @1.4
= 5 m/s
- 300 m/s
- 0.2 m/s
- 1200 m/s
> 2 minutes = 120 s, and 600 ÷ 120 = 5.
? A car goes from 4 m/s to 19 m/s in 5 s. What is its acceleration? @1.6
= 3 m/s²
- 3.8 m/s²
- 75 m/s²
- 15 m/s²
> Change in velocity is 15 m/s, and 15 ÷ 5 = 3.
? What does a flat line above the axis on a velocity–time graph mean? @1.7
= Constant velocity
- Not moving
- Constant acceleration
- Slowing down
> The velocity is not changing, so the acceleration is zero.
? How do you find the acceleration at one moment on a curved velocity–time graph? @1.8
= Find the gradient of a tangent at that point
- Divide the velocity by the time at that point
- Find the area up to that point
- Use v² = u² + 2as
> Dividing the values only works for a straight line from the origin.
? A stone is dropped from rest and falls 20 m at 10 m/s². What is its final speed? @1.10
= 20 m/s
- 400 m/s
- 200 m/s
- 14 m/s
> v² = 0 + 2 × 10 × 20 = 400, and √400 = 20.
? A distance–time graph curves and gets less steep. What is happening? @1.3
= The object is slowing down
- The object is moving backwards
- The object is speeding up
- The object is moving at a constant speed
> The gradient is the speed, and it is getting smaller.
? Which unit is used for acceleration? @1.1
= m/s²
- m/s
- N/kg s
- kg m/s
> It is metres per second, every second.
? Why do you repeat the timing in the toy car practical? @1.5
= To spot anomalous results and find a mean
- To make the car go faster
- To change the independent variable
- To remove friction
> Reaction time varies, so one reading is not reliable.
`,exam:`
# Tram journey @1.4, 1.6, 1.7, 1.8, 1.9
A tram starts from rest and accelerates steadily to 14 m/s in 8.0 s. It travels at 14 m/s for 30 s, then slows steadily to a stop in 10 s.
(q) Calculate the acceleration of the tram in the first 8.0 s.
(a) a = (14 − 0) ÷ 8.0 = 1.75 m/s², which is 1.8 m/s² to 2 significant figures.
- Substitutes (14 − 0) ÷ 8.0
- 1.75 or 1.8
- m/s²
(q) Describe how the velocity–time graph shows that the tram moves at a constant velocity for 30 s.
(a) The line is horizontal at 14 m/s, so its gradient is zero.
- Horizontal (flat) line, or gradient of zero
(q) Calculate the total distance travelled by the tram.
(a) Distance is the area under the graph. ½ × 8 × 14 = 56 m, 30 × 14 = 420 m and ½ × 10 × 14 = 70 m. The total is 546 m.
- Uses area under the graph
- Two of 56 m, 420 m and 70 m
- 546 m
> 48 × 14 = 672 m is wrong, because the tram was not at 14 m/s for the whole journey.
# Braking lorry @1.10
A lorry travelling at 18 m/s brakes and stops in a distance of 54 m.
(q) Calculate the deceleration of the lorry.
(a) v² = u² + 2as, so 0 = 18² + (2 × a × 54). a = −324 ÷ 108 = −3.0 m/s², a deceleration of 3.0 m/s².
- Substitutes v = 0 and u = 18
- Rearranges to a = −324 ÷ 108
- 3.0 m/s² (allow a minus sign)
> The final speed is 0 because the lorry stops. Do not use 18 m/s as v.
# Rolling ball @1.5
(q) Describe how a student could find the average speed of a tennis ball rolling along a corridor.
(a) Use a tape measure to mark out 5 m. Start a stopwatch as the ball crosses the first mark and stop it as the ball crosses the second. Calculate distance ÷ time. Repeat several times and find the mean.
- Measure a distance with a tape measure or ruler
- Measure the time with a stopwatch or timer
- speed = distance ÷ time
- Repeat and find a mean
`});
