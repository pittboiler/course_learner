# Psychology · Lesson 2.2: Signal or noise?

> ⏱ ~15 min · Module 2: Sensing and noticing · Builds on: [1.1 How big is a difference?](01-01-how-big-is-a-difference.md), [2.1 Just noticeable](02-01-just-noticeable.md) · Unlocks: [3.6 Memories that never happened](03-06-memories-that-never-happened.md), [7.1 What counts as a disorder?](07-01-what-counts-as-a-disorder.md)

## Why this matters

Two doctors read the same X-rays. One finds 98 of every 100 tumors. The other finds only 84. Whom do you want?

You cannot say yet. The first may simply shout "tumor" at every second picture. Then all those extra finds were bought with healthy people sent for needless operations. To compare the two you have to know how often each cries wolf. There is a neat way of doing this. It was developed for radar operators and is now used for witnesses, lie detectors, spam filters and tests for diseases.

## The idea

Imagine that every picture produces in the doctor's mind a feeling of suspicion of some strength. Healthy pictures give a low suspicion on average and sick ones a higher one. But both vary, so the two bell curves overlap. Some healthy shadows look nasty and some tumors look harmless.

The doctor must draw a line somewhere: above this much suspicion I say yes. Now two quite different things matter.

*How far apart are the two curves?* That is **sensitivity**, the sharpness of the senses. Better film, a better eye or more training moves the curves apart.

*Where is the line?* That is the **criterion**, a decision. If you move it to the left you catch more tumors *and* raise more false alarms. If you move it to the right you do the reverse. Nothing about the eyes has changed.

People mix the two up all the time. "She has a nose for trouble" may mean that she sees more. It may also mean that she suspects everyone.

Where *should* the line be? That depends on two things. If tumors are rare, most suspicious shadows are harmless, and you should want more before saying yes. If missing a tumor is much worse than a needless second look, you should want less.

## The formal version

A **hit** is saying yes when there is something, with rate $H$. A **false alarm** is saying yes when there is nothing, with rate $F$. Let $z(p)$ be the point on a standard normal curve with a share $p$ below it. Then

$$\boxed{\ d' = z(H) - z(F)\ }$$

*In words:* [the distance between the two curves, in standard deviations](../reference.md#sensitivity-d-prime). It is Cohen's $d$ from [1.1](01-01-how-big-is-a-difference.md), inside one head. Guessing gives $d' = 0$, whatever you say.

Measure suspicion from the middle of the "nothing there" curve, so that the other curve is centered on $d'$. Let $p$ be the share of cases with something there, $C_M$ the cost of a miss and $C_F$ the cost of a false alarm. The [best place for the line](../reference.md#best-criterion) is

$$x^* = \frac{d'}{2} + \frac{1}{d'}\ln\!\left(\frac{1-p}{p}\cdot\frac{C_F}{C_M}\right).$$

*In words:* start halfway between the curves. Move right if the thing is rare, and left if missing it is terrible.

Values used below: $z(0.98) = 2.05$, $z(0.93) = 1.48$, $z(0.84) = 0.99$, $z(0.69) = 0.50$, $z(0.50) = 0$. For the mirror images change the sign: $z(0.16) = -0.99$, $z(0.31) = -0.50$, and so on.

## Picture

![Two overlapping bell curves of suspicion, two standard deviations apart: nothing there on the left, something there on the right. A vertical line halfway separates no from yes. The part of the right curve above the line is hits, 84 percent; the part of the left curve above it is false alarms, 16 percent.](assets/02-02-fig1.svg)

## Worked examples

**Example 1: the two doctors.** Doctor A finds 84 percent of tumors and wrongly suspects 16 percent of healthy pictures. Doctor B finds 98 percent and suspects 50 percent.

- A: $d' = 0.99 - (-0.99) = 1.98$.
- B: $d' = 2.05 - 0 = 2.05$.

Their eyes are equally good. B is not the better doctor but the more nervous one. If you want A to find more tumors, you need not send A on a course. Ask for a lower line, and accept the price.

**Example 2 (why you'd care): the rare weapon.** Volunteers searched pictures made to look like X-rayed luggage for a hidden tool. When half of the bags contained one, they missed 7 percent. When one bag in a hundred did, they missed 30 percent. The pictures were the same.

Had their eyes grown tired? The model says something else. Take $d' = 3$ and equal costs.

- At one in two: $x^* = 3/2 + 0 = 1.5$. The share of weapons below the line is $\Phi(1.5 - 3) = \Phi(-1.5) = 7$ percent.
- At one in a hundred: $x^* = 1.5 + \ln(99)/3 = 1.5 + 1.53 = 3.03$, and $\Phi(3.03 - 3) = 51$ percent would be missed.

So moving the line to the right is what a sensible machine would do as well, if a miss cost no more than a false alarm. People moved it less far. The trouble is that in real luggage a miss costs *far* more. The habit of expecting nothing is reasonable for the eye and wrong for the airport. Telling screeners to "try harder" aims at the wrong part. What can help is to change what they expect, for example by slipping in pictures of weapons from time to time and telling them at once when they missed one.

## Watch out

- **You might think** a high hit rate is proof of skill. A stuck alarm bell that never stops ringing has a hit rate of 100 percent.
- **You might think** "percent correct" solves the problem. If one bag in a hundred has a weapon, a screener who sleeps all day is right 99 percent of the time.
- **You might think** a cautious witness and a poor witness are the same. One has a high line, and the other has curves that overlap.
- **You might think** a good detector makes most alarms true. With $d' = 2$, the line at 1 and one sick person in a hundred, only 5 percent of the alarms are real: 84 true ones against 1,584 false ones in every 10,000.

## One-liner

> Ask not only how often someone is right to say yes, but how easily they say it.

## Problems

**P1 (🟢)** A smoke detector goes off in 93 percent of fires and on 7 percent of days without one. A cheaper one goes off in 69 percent of fires and on 7 percent of other days. (a) Find $d'$ for both. (b) Could the cheap one reach 93 percent of fires by a change of its setting? At what price, if its $d'$ stays the same?

**P2 (🟡)** After being sued, a doctor goes from 84 percent hits and 16 percent false alarms to 98 and 50. One patient in a hundred is ill. (a) Did the lawsuit sharpen the doctor's eyes? (b) For 1,000 patients, how many more sick people are found, and how many more healthy ones are alarmed? (c) What must you know to say whether that is an improvement?

**P3 (🔴, optional)** Let $d' = 2$. (a) Where is the best line if half of the cases are real and costs are equal, and which share of real cases is missed? (b) Now 2 percent are real. Where is the line, and what is missed? ($\ln 49 = 3.89$, $\Phi(0.95) = 0.83$) (c) How much worse than a false alarm must a miss be to bring the line back to where it was in (a)?

<details>
<summary>Solutions</summary>

**P1.** (a) First: $1.48 + 1.48 = 2.96$. Second: $0.50 + 1.48 = 1.98$. (b) Yes, by going off more easily. It needs $1.48 - z(F) = 1.98$, so $z(F) = -0.50$ and $F = 31$ percent. That is a false alarm almost every third day, and soon somebody will take out the battery.

**P2.** (a) No. $d'$ goes from $1.98$ to $2.05$. (b) Of the 10 sick, $9.8$ and not $8.4$ are found: about $1.4$ more. Of the 990 healthy, 495 and not 158 are alarmed: 337 more. (c) How bad a missed case is compared with a needless alarm. If a miss is more than about $337/1.4 = 240$ times as bad, the change was right.

**P3.** (a) $x^* = 2/2 + 0 = 1$. Missed: $\Phi(1 - 2) = 16$ percent. (b) $x^* = 1 + 3.89/2 = 2.95$. Missed: $\Phi(0.95) = 83$ percent. (c) The logarithm must become zero, so $49 \cdot C_F/C_M = 1$: a miss must be 49 times as costly.

</details>

## Flashback

**From [2.1](02-01-just-noticeable.md):** For lifted weights $k = 0.02$. (a) Which change is just noticeable at 750 grams? (b) A lamp gives four times as much light. How much brighter does it look, with $n = 0.33$? ($4^{0.33} = 1.6$)

<details>
<summary>Solution</summary>

(a) $0.02 \times 750 = 15$ grams. (b) About $1.6$ times.

</details>

## Connections

- **Backward:** $d'$ is Cohen's $d$ ([1.1](01-01-how-big-is-a-difference.md)) with a decision added.
- **Forward:** Police lineups are a detection problem with a life at stake: [3.6](03-06-memories-that-never-happened.md). The 5 percent of true alarms is the puzzle that doctors failed in [4.1](04-01-rules-of-thumb.md).
- **Sideways:** Engineers plot $H$ against $F$ for every possible line and call it the ROC curve: [`machine-learning` 4.2](../../machine-learning/lessons/04-02-classification-metrics.md). The best line is a small exercise in expected loss: [`bayesian-statistics` 6.3](../../bayesian-statistics/lessons/06-03-from-beliefs-to-decisions.md).
