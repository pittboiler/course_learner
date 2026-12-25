# Psychology · Lesson 2.4: What you miss

> ⏱ ~15 min · Module 2: Sensing and noticing · Builds on: [2.2 Signal or noise?](02-02-signal-or-noise.md), [2.3 Seeing is guessing](02-03-seeing-is-guessing.md) · Unlocks: [3.3 The short shelf](03-03-the-short-shelf.md)

## Why this matters

Watch six people pass basketballs and count the passes of the white team. After half a minute someone asks: "Did you see the gorilla?" A person in a gorilla suit has walked into the middle, beaten its chest and left. About half of those who are counting never see it.

It is not a trick for beginners. In 2013 twenty-four radiologists searched scans of the lung for small nodules. In the last scan a gorilla had been drawn in, 48 times the size of a nodule. Twenty of the 24 missed it. Cameras that followed their eyes showed that most of them had looked straight at it.

People are sure that they would have noticed. That confidence is what makes this lesson useful, above all for drivers.

## The idea

Your eyes take in a great deal. Only a little of it gets through to the part of the mind that recognizes, decides and remembers. What gets through is chosen by **attention**, and attention is narrow.

Some things need no search. A red dot among green ones jumps out, whether there are five green dots or fifty. One feature is enough, and the whole field is checked for it at once. But look for a red *vertical* bar among red horizontal and green vertical ones. Now no single feature gives it away. You have to bind color and direction together, and you do that for a few things at a time. The more there are, the longer it takes.

And there is a second narrow place, further in. Two decisions cannot be made at the same moment. If a second signal arrives while you are still deciding about the first, it has to wait. You may *walk* and *talk* together, because walking makes no demands. You cannot choose words and choose a lane together. What feels like doing two things at once is switching back and forth, and each switch costs something.

So failing to see the gorilla is not carelessness. It is the price of doing the counting well.

## The formal version

Suppose that you check things one after another, at $b$ milliseconds each, and need $a$ for everything else. If the target is there, you will find it on average halfway through the $n$ things. If it is not, you must check them all:

$$\boxed{\ T_{\text{there}} = a + b\,\frac{n+1}{2}, \qquad T_{\text{not there}} = a + b\,n\ }$$

*In words:* [search time grows with the number of things, twice as fast when there is nothing to find](../reference.md#visual-search). For a target that jumps out, $b$ is close to zero.

The second narrow place works like a counter with one clerk. Let the first decision keep the clerk busy for $t_1$, and let the second signal arrive after a gap $g$. The second response is then late by

$$\text{wait} = \max(0,\; t_1 - g).$$

*In words:* the [bottleneck](../reference.md#attentional-bottleneck). The closer the two signals, the longer the wait.

## Picture

![Search time in milliseconds against the number of things on the screen. For a target that jumps out the line is flat at about 550. For a target that needs two features the line climbs to 1,000 with 19 things if it is there, and to 1,450 if it is not.](assets/02-04-fig1.svg)

Lines like these have been measured in thousands of experiments. For searches with two features, typical slopes are 20 to 30 milliseconds per thing when the target is there and 40 to 60 when it is not.

## Worked examples

**Example 1: searching a screen.** Let $a = 500$ and $b = 50$ milliseconds.

- With 9 things: $500 + 50 \times 5 = 750$ if the target is there, and $500 + 50 \times 9 = 950$ if not.
- With 19 things: $1{,}000$ and $1{,}450$.
- Slope with the target there: $250/10 = 25$ milliseconds per thing. Without it: 50.

The lesson for anyone who designs a control panel: make the one thing that matters different in a *single* feature from everything else. If five warning lights are red, red no longer jumps out.

**Example 2 (why you'd care): the phone in the car.** Reviews of driving experiments find that talking on a phone makes drivers react about a quarter of a second later. At 100 kilometers per hour a car covers $27.8$ meters per second.

- Delay of $0.25$ seconds: $27.8 \times 0.25 = 7$ meters more before the brakes come on. That is the length of a crossing.
- A glance of 2 seconds at a text message: 56 meters driven blind.

Does a hands-free set solve the problem? In these reviews it is about as bad as a phone held in the hand. That surprises people who think that the trouble is in the hands. The trouble is the clerk. A study of 699 drivers who had an accident compared their phone bills just before the crash with the same hour on the day before. The risk was about four times as high during a call, with either kind of phone.

Is a passenger any better than a caller? One would think so, since a passenger sees the road too and can stop talking when it gets difficult. But in the experiments, talking with a passenger cost about as much. Studies with cameras in real cars agree that dialing and typing are dangerous, because the eyes leave the road. For *talking* alone they found no extra risk. So the danger of a call is still disputed, and that of a text message is not.

## Watch out

- **You might think** that looking is seeing. The radiologists' eyes rested on the gorilla. What did not arrive was the thought "gorilla".
- **You might think** experts are immune. They are better at finding what they search for. That very focus makes them miss the rest.
- **You might think** you are good at doing two things at once. In one study those who did it most often were among the worst at it, and most people rated themselves above average.
- **You might think** practice removes the bottleneck. It shrinks the first decision until it hardly needs the clerk, as when a driver stops thinking about the gears. Reading a message never gets to that point.

## One-liner

> You see what you are looking for, and you are sure that you saw everything.

## Problems

**P1 (🟢)** In a search $a = 400$ and $b = 40$ milliseconds. (a) How long does it take with 11 things if the target is there? (b) If it is not? (c) The designer makes the target the only yellow thing on the screen. What happens to both times?

**P2 (🟡)** A driver in town goes at 50 kilometers per hour. (a) How many meters are lost by a delay of $0.25$ seconds? (b) How many are driven during a glance of 2 seconds? (c) A company forbids phones in the hand and gives its drivers hands-free sets. What effect on accidents do you expect, and why?

**P3 (🔴, optional)** Deciding about a first signal keeps the clerk busy for 250 milliseconds. A second signal normally gets its answer in 400. (a) How long does the second answer take when it follows after 50, 150 and 400 milliseconds? (b) Draw the three points and describe the line. (c) A pilot's cockpit sounds an alarm at the very moment when a warning light comes on. What would you change?

<details>
<summary>Solutions</summary>

**P1.** (a) $400 + 40 \times 6 = 640$ milliseconds. (b) $400 + 440 = 840$. (c) It now jumps out. Both times fall to about 400 and no longer depend on the number of things.

**P2.** (a) 50 kilometers per hour is $13.9$ meters per second, so $3.5$ meters. (b) $27.8$ meters. (c) Little or none for calls, since the delay is about the same with both. (There may be some gain because fewer drivers look at the phone, and looking away is the one danger on which all studies agree. And there could be a loss if drivers who feel safe now call more.)

**P3.** (a) The waits are $200$, $100$ and $0$, so 600, 500 and 400 milliseconds. (b) It falls by one millisecond for each millisecond of gap and then becomes flat at 400. (We ignored that some of the seeing can go on during the wait.) (c) Do not let two signals ask for a decision together. Put the more urgent one first, hold the other back, or join them into one message.

</details>

## Flashback

**From [2.3](02-03-seeing-is-guessing.md):** Your eyes say that a gap is 30 centimeters wide, with an error of 1. Your hands say 35, with an error of 3. What is the best estimate, and what is its error?

<details>
<summary>Solution</summary>

Precisions $1$ and $1/9$. The weight of the eyes is $1/(10/9) = 0.9$. The estimate is $0.9 \times 30 + 0.1 \times 35 = 30.5$ centimeters, with an error of $\sqrt{0.9} = 0.95$.

</details>

## Connections

- **Backward:** The rare weapon of [2.2](02-02-signal-or-noise.md) is missed for a second reason: search stops early when it hardly ever finds anything.
- **Forward:** What gets through the narrow place has to be held somewhere: [3.3](03-03-the-short-shelf.md).
- **Sideways:** What the brain does when it attends is [`neuroscience` 4.3](../../neuroscience/lessons/04-03-attention-decision-making.md). The clerk with one counter is the simplest queue of [`operations-research` 4.2](../../operations-research/lessons/04-02-the-mm1-queue.md).
