# Psychology · Lesson 2.3: Seeing is guessing

> ⏱ ~15 min · Module 2: Sensing and noticing · Builds on: [2.1 Just noticeable](02-01-just-noticeable.md), [2.2 Signal or noise?](02-02-signal-or-noise.md) · Unlocks: [2.4 What you miss](02-04-what-you-miss.md), [3.6 Memories that never happened](03-06-memories-that-never-happened.md)

## Why this matters

Go to the cinema. The hero's voice comes from the hero's lips. In fact it comes from one loudspeaker behind the screen, wherever the hero stands. You know this, and knowing does not help: the voice still comes from the lips.

Is your brain making a mistake? It has two reports about where the voice is. The eyes say *there*, very exactly. The ears say *over here somewhere*, very vaguely. To believe the more exact witness is not a mistake. It is what a good detective would do. This lesson shows that the brain weighs its witnesses almost as well as a statistician could, and that many illusions are what good detective work looks like when somebody has tampered with the evidence.

## The idea

The picture on your retina is flat, upside down and full of gaps. Endlessly many worlds could have made it. A small coin nearby and a large plate far away throw the same image. So seeing cannot be reading off. The brain has to *guess* which world is out there. Hermann von Helmholtz called this unconscious inference in the 1860s.

It uses two sources. One is the **evidence**, from several senses and several clues at once. The other is what is **usually so**: light comes from above, faces bulge outward, people do not shrink when they walk away.

Take the last one. A friend walks from 5 meters to 10. The image in your eye shrinks to half. You do not see a shrinking friend. You see a friend at a greater distance. The brain has multiplied the image by the distance. This is **size constancy**, and it is so smooth that it shows only when someone tricks it, for instance by painting rails that seem to run into the distance. Then of two equal bars the "farther" one looks longer.

So an illusion is not a sign that vision is bad. It is a rule that works nearly always, caught in the one case where it does not. The inside of a mask, lit from below, looks like an ordinary face lit from above. A hollow face is something the brain has never met.

## The formal version

Two clues give estimates $x_1$ and $x_2$ of the same thing, with random errors of size $\sigma_1$ and $\sigma_2$. The best combination weighs each by its [precision](../reference.md#cue-weighting), $1/\sigma^2$:

$$\boxed{\ \hat x = \frac{x_1/\sigma_1^2 + x_2/\sigma_2^2}{1/\sigma_1^2 + 1/\sigma_2^2}\ },\qquad \frac1{\hat\sigma^2} = \frac1{\sigma_1^2} + \frac1{\sigma_2^2}.$$

*In words:* believe each witness in proportion to how exact they are. And two witnesses together are more exact than the better one alone.

What is usually so enters in the same way. Treat it as one more clue, with its own center and its own spread. When the evidence is sharp it wins. In fog, the expectation does.

For size: an object of height $S$ at distance $D$ fills an angle $\theta \approx S/D$. So

$$S \approx \theta\, D.$$

*In words:* [the seen size is the image times the *supposed* distance](../reference.md#size-and-distance). If the brain gets the distance wrong, it will get the size wrong too.

## Picture

![Three bell curves over the height of a block in millimeters. Touch says 60, with a wide curve. Sight says 55, with a narrow one. The combined estimate is 56 and is narrower than either.](assets/02-03-fig1.svg)

## Worked examples

**Example 1: a block, seen and felt.** You look at a block and feel it between two fingers. The eyes say 55 millimeters with an error of 1. The fingers say 60 with an error of 2.

- Precisions: $1/1 = 1$ and $1/4 = 0.25$. Weights: $1/1.25 = 0.8$ and $0.2$.
- Estimate: $0.8 \times 55 + 0.2 \times 60 = 56$.
- Error: $\sqrt{1/1.25} = 0.89$, less than the 1 of the eyes.

Marc Ernst and Martin Banks did this in 2002 with a device that could make a block look one size and feel another. They measured each sense alone first and then *predicted* the mixture. The predictions fitted closely. When they blurred the picture, people leaned more on their fingers, by about as much as the formula says.

**Example 2 (why you'd care): the ventriloquist.** A dummy sits straight ahead and moves its lips. The voice comes from the ventriloquist, 20 degrees to the side. The eyes locate things to within about 1 degree here, and the ears to within 4.

- Weight of the eyes: $1/(1 + 1/16) = 0.94$. The voice is heard at $0.06 \times 20 = 1.2$ degrees. The dummy speaks.
- Now blur the scene badly, so that the eyes are good to 8 degrees only. Their weight falls to $\frac{1/64}{1/64 + 1/16} = 0.2$. The estimate is $0.8 \times 20 = 16$ degrees. Now the *ears* pull the *picture* toward them.

This too was tried, with blurred flashes and clicks, and it came out as predicted. So "sight rules over hearing" is not a law of the mind. Sight usually wins in matters of *place* because it is usually sharper. In matters of *time* the ear is sharper, and there it wins: a single flash accompanied by two beeps is often seen as two flashes.

## Watch out

- **You might think** knowing about an illusion should make it go away. The guess is made before you get to see the result, and it does not take advice.
- **You might think** the brain always mixes its clues. If they are too far apart, it decides that there are two things. The ventriloquist must not stand on the other side of the stage.
- **You might think** "the brain expects it" explains any illusion. It is a cheap explanation unless the expectation was measured beforehand, as Ernst and Banks measured their errors. For some illusions, such as why the Moon looks large at the horizon, there is still no agreed account.
- **You might think** a guess means that we never see the real world. A guess that has been tested against falling down the stairs for half a billion years is worth something.

## One-liner

> You do not see the picture in your eye: you see the best explanation of it.

## Problems

**P1 (🟢)** Two witnesses estimate the length of a car. One says 4.0 meters with an error of $0.3$, the other $4.4$ with the same error. (a) What is the best estimate? (b) What is its error? (c) The second witness was much nearer, with an error of $0.1$. What now?

**P2 (🟡)** The full Moon fills an angle of $0.009$ (in radians). (a) If your eye supposes that the sky is 200 meters away, how large does the Moon look? (b) And if it supposes 500 meters at the horizon? (c) The real Moon has a diameter of 3,475 kilometers. How far away is it?

**P3 (🔴, optional)** You judge the speed of an animal in the dusk. Your eyes say 6 meters per second with an error of 2. From experience animals of this kind do 2, give or take 1. (a) What is your best guess? (b) In daylight the error of your eyes is $0.5$. What now? (c) A colleague says: "So expectations distort perception and we should ignore them." Reply.

<details>
<summary>Solutions</summary>

**P1.** (a) Equal weights: $4.2$ meters. (b) $0.3/\sqrt2 = 0.21$. (c) Precisions $1/0.09 = 11.1$ and $1/0.01 = 100$. The weight of the second is $100/111.1 = 0.9$, so $0.1 \times 4.0 + 0.9 \times 4.4 = 4.36$ meters.

**P2.** (a) $0.009 \times 200 = 1.8$ meters. (b) $4.5$ meters. A supposed distance that is larger makes the same image look larger. (This is one of the rival accounts of the Moon illusion, not the settled one.) (c) $D = S/\theta = 3{,}475/0.009 = 386{,}000$ kilometers.

**P3.** (a) Precisions $1/4$ and $1$. Estimate $(6 \times 0.25 + 2 \times 1)/1.25 = 2.8$ meters per second. (b) Precisions $4$ and $1$: $(24 + 2)/5 = 5.2$. (c) In the dusk the raw reading of 6 is often wrong, and mixing in experience is right more often than not. The mixture is worse only for the rare fast animal. And as the light improves, the expectation loses its weight by itself.

</details>

## Flashback

**From [2.2](02-02-signal-or-noise.md):** A spam filter stops 98 percent of the spam and 31 percent of the good mail. Another stops 93 percent of the spam and 16 percent of the good mail. Which is better at telling them apart? ($z$: $2.05$, $1.48$, $-0.50$, $-0.99$)

<details>
<summary>Solution</summary>

The first has $d' = 2.05 + 0.50 = 2.55$, the second $1.48 + 0.99 = 2.47$. They are about equally good. The first one simply says "spam" more easily.

</details>

## Connections

- **Backward:** Errors of known size are the bell curves of [2.2](02-02-signal-or-noise.md).
- **Forward:** Memory too fills its gaps with what is usually so: [3.6](03-06-memories-that-never-happened.md).
- **Sideways:** The boxed rule is the average of two measurements by precision in [`bayesian-statistics` 2.1](../../bayesian-statistics/lessons/02-01-averages-and-precision.md), with experience as the prior. It is also one step of the Kalman filter that keeps track of a moving thing, [`time-series` 4.2](../../time-series/lessons/04-02-the-kalman-filter.md). What it means for the philosophy of perception is [`philosophy-of-mind` 4.4](../../philosophy-of-mind/lessons/04-04-the-problem-of-perception.md).
