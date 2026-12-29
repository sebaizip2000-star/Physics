topic('sound',{lead:'What sound is, how to measure its speed, and how to read it on an oscilloscope.',learn:`
## sound | What sound is | 3.23, 3.24P
# What sound is
Sound is made by something **vibrating**, such as a guitar string or your vocal cords. The vibrations pass through the air from particle to particle.
Sound waves are **longitudinal**. The particles vibrate **parallel** to the direction in which the energy travels.
@anim wave long
Sound needs **particles** to pass on the vibrations. It cannot travel through a **vacuum**.
Like all waves, sound can be:
- **reflected**, which makes an **echo**
- **refracted**, when it passes into air at a different temperature.
### Human hearing
Most people can hear frequencies from **20 Hz to 20 000 Hz**. Sound above 20 000 Hz is called **ultrasound**.
!!! How to answer: “Explain whether a person can hear this”
M. Give the range: **20 Hz to 20 000 Hz**
M. **Compare** the frequency in the question with it: 25 000 Hz is **above** 20 000 Hz, so it cannot be heard.
@src r2p24 r2pr25
!!!

## speed | Practical: speed of sound | 3.25P
# Practical: the speed of sound in air
Sound travels at about **340 m/s** in air. Use **speed = distance ÷ time**.
### Method 1: an echo
@fig echo
1. Stand at least 50 m from a large flat wall. Measure the distance with a **trundle wheel** or long tape measure.
2. Clap two blocks of wood together and listen for the echo.
3. Clap again and again, so that each clap happens at the **same moment as the echo** of the last one.
4. A partner times **20 claps** with a **stopwatch**. Divide by 20 to find the time for one echo.
5. Speed = **2 × distance** to the wall ÷ time for one echo.
The sound goes **to the wall and back**, so it travels **twice** the distance.
### Method 2: two microphones
@fig mics
1. Put two microphones a measured distance apart, such as 1.0 m. Connect both to a fast timer.
2. Make a sharp sound in line with them.
3. The first microphone starts the timer and the second one stops it.
4. Speed = distance between the microphones ÷ time.
This is more accurate, because it does not depend on a person’s **reaction time**.
**Example:** a student stands 85 m from a wall and hears an echo after 0.50 s. Speed = (2 × 85) ÷ 0.50 = **340 m/s**.
!!! What loses marks
- Forgetting to **double** the distance for an echo.
- Not naming the instruments: a **tape measure** (or trundle wheel) and a **stopwatch**.
- Using a short distance. The time would be too small to measure accurately.
- Including an **anomalous** result when finding the mean. Leave it out.
@src r2p23 r2pr24 m2p23
!!!

## scope | Oscilloscope traces | 3.26P
# Sound on an oscilloscope
A **microphone** turns a sound wave into a changing voltage. An **oscilloscope** draws a graph of that voltage against **time**.
@fig scoperig
Sound is longitudinal, but the screen shows a shape like a transverse wave. This is because it is a **graph**, not a picture of the sound.
The screen is divided into squares. Two settings tell you what each square means:
- the **time base** is the **time** for each square across
- the **gain** is the **voltage** for each square up.

## frequency | Practical: finding frequency | 3.27P
# Practical: finding the frequency of a sound
1. Connect a microphone to the oscilloscope.
2. Play a steady note near the microphone, from a tuning fork or a loudspeaker.
3. Adjust the **time base** until you can see a few complete waves.
4. Count the number of **squares** across for one complete wave. It is more accurate to count across several waves and divide.
5. **Time period** = number of squares × time base.
6. **Frequency** = 1 ÷ time period.
@scope 3 2.5 ; Each square across is 2 ms
**Example:** one wave on this screen takes 4 squares, and each square is 2 ms.
1. T = 4 × 2 = 8 ms = 0.008 s
2. f = 1 ÷ 0.008 = **125 Hz**
!!! How to answer: “Describe how to find the frequency”
M. Connect the **microphone to the oscilloscope**
M. Measure the number of squares for **one complete wave**
M. Multiply by the **time base** to find the **time period**
M. Use **f = 1 ÷ T**.
Remember to convert ms to s, by dividing by 1000.
@src r2p24 r2pr25 m2p24
!!!

## pitch | Pitch and loudness | 3.28P, 3.29P
# Pitch and loudness
@anim scope
| What you hear | What it depends on | On the screen |
| **Higher pitch** | **Higher frequency** of vibration | Waves are **closer together** |
| **Louder** | **Larger amplitude** of vibration | Waves are **taller** |
Pitch and loudness are separate. A quiet note can be high, and a loud note can be low.
!!! How to answer: “Sketch the trace for a louder sound of the same pitch”
M. Draw it **taller** (larger amplitude)
M. Keep the **same number of waves** across the screen (same frequency).
Change only what the question tells you to change.
@src r2p23 r2pr23
!!!
`,recap:`
# Sound
- Type of wave: [[longitudinal]].
- Cannot travel through a [[vacuum]], because there are [[no particles]].
- An echo is a [[reflection]].
- Human hearing: [[20 Hz to 20 000 Hz]].
# Speed of sound
- About [[340 m/s]] in air.
- For an echo, the distance is [[twice the distance to the wall]].
- Two microphones and a timer remove [[reaction time]] errors.
# Oscilloscope
- Time period = [[number of squares × time base]].
- Frequency = [[1 ÷ time period]].
# What you hear
- Pitch depends on [[frequency]]. Loudness depends on [[amplitude]].
`,quiz:`
? What kind of wave is sound? @3.23
= Longitudinal
- Transverse
- Electromagnetic
- Radio
> The particles vibrate parallel to the energy transfer.
? What is the range of human hearing? @3.24P
= 20 Hz to 20 000 Hz
- 2 Hz to 2000 Hz
- 200 Hz to 200 000 Hz
- 20 kHz to 200 kHz
> Sounds above this range are called ultrasound.
? A student claps 60 m from a wall. How far does the sound travel before the echo is heard? @3.25P
= 120 m
- 60 m
- 30 m
- 340 m
> It goes there and back.
? Sound echoes from a wall 170 m away after 1.0 s. What is the speed of sound? @3.25P
= 340 m/s
- 170 m/s
- 85 m/s
- 680 m/s
> 2 × 170 ÷ 1.0.
? What does the time base of an oscilloscope tell you? @3.26P
= The time for each square across the screen
- The voltage for each square up the screen
- The frequency of the sound
- The speed of the sound
> You use it to find the time period.
? One wave takes 5 squares. The time base is 1 ms per square. What is the frequency? @3.27P
= 200 Hz
- 5 Hz
- 0.2 Hz
- 5000 Hz
> T = 0.005 s and f = 1 ÷ 0.005.
? What makes a note higher in pitch? @3.28P
= A higher frequency
- A larger amplitude
- A longer wavelength
- A faster wave speed
> The source vibrates more times each second.
? What makes a sound louder? @3.29P
= A larger amplitude
- A higher frequency
- A shorter time period
- A faster wave speed
> The trace gets taller.
? Why can sound not travel through space? @3.23
= There are no particles to vibrate
- Space is too cold
- Space is too large
- Sound is absorbed by the Sun
> Space is almost a vacuum.
`,exam:`
# Speed of sound @3.23, 3.25P
Two students want to measure the speed of sound. They stand 100 m from a large wall. One claps, and the other times how long the echo takes.
(q) Name the instruments they need to measure the distance and the time.
(a) A tape measure and a stopwatch.
- Tape measure (or trundle wheel)
- Stopwatch (or timer)
(q) Their mean time is 0.62 s. Calculate the speed of sound.
(a) Distance = 2 × 100 = 200 m. Speed = 200 ÷ 0.62 = 320 m/s.
- Distance is 200 m
- Divides distance by time
- 320 m/s
> 160 m/s means that you forgot that the sound goes there and back.
(q) Explain one way to make the result more accurate.
(a) Time 20 claps, each made at the same moment as the last echo, and divide by 20. This makes the effect of reaction time smaller.
- A suitable change, such as timing many echoes or using a greater distance
- This reduces the effect of reaction time
# Oscilloscope trace @3.26P, 3.27P, 3.28P, 3.29P
The diagram shows the trace from a sound. Each square across represents 0.5 ms.
@scope 2 2 ; Each square across is 0.5 ms
(q) Show that the time period is 0.0025 s.
(a) Two waves cover 10 squares, so one wave covers 5 squares. T = 5 × 0.5 ms = 2.5 ms = 0.0025 s.
- One wave takes 5 squares
- 5 × 0.5 ms = 2.5 ms, which is 0.0025 s
(q) Calculate the frequency.
(a) f = 1 ÷ T = 1 ÷ 0.0025 = 400 Hz.
- Substitutes into f = 1 ÷ T
- 400 Hz
(q) Describe how the trace changes for a sound that is quieter and higher in pitch.
(a) The waves are shorter in height and closer together, so there are more waves on the screen.
- Smaller amplitude (waves are less tall)
- More waves on the screen (closer together)
# Dog whistle @3.24P
(q) A dog whistle makes a sound with a frequency of 35 kHz. Explain why its owner cannot hear it.
(a) 35 kHz is 35 000 Hz. The highest frequency that humans can hear is 20 000 Hz, and this is above it.
- Humans hear from 20 Hz to 20 000 Hz
- 35 000 Hz is above this range
`});
