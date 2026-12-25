# Psychology · Lesson 3.1: Learning from surprise

> ⏱ ~15 min · Module 3: Learning and memory · Builds on: [1.3 Cause or company?](01-03-cause-or-company.md) · Unlocks: [3.2 Rewards and habits](03-02-rewards-and-habits.md), [7.2 Fear that feeds itself](07-02-fear-that-feeds-itself.md), [7.5 When wanting takes over](07-05-when-wanting-takes-over.md)

## Why this matters

You eat oysters, and that night you are violently ill. For years the smell alone will turn your stomach, even if you learn that it was a virus and not the oysters. One pairing was enough, and argument does not help.

Yet you have also seen thousands of cars and thousands of clouds together, and no one has come to believe that cars bring clouds. So learning is not simply "two things that come together get linked". What *is* the rule? It turned out to be a small formula. It was written for rats in 1972 and was later found in the firing of brain cells and in a program that taught itself backgammon.

## The idea

Ivan Pavlov's dogs drooled at food. If a metronome ticked before each meal, they soon drooled at the ticking. The sound had become a **signal**. Taking the sound without the food again and again made the drooling fade, which is called **extinction**.

For half a century people thought that pairing did it. Then Leon Kamin ran a simple test. Rats first learned that a noise means a shock. Next, noise *and* light together were followed by the same shock, many times. Finally he tried the light alone. The rats were hardly afraid of it. The light had been paired with the shock just as often as in other rats that feared it well. But for these rats it had told them nothing new, because the noise had already announced the shock. This is called **blocking**.

So the rule must be: *you learn when you are surprised*. As long as an outcome is not what you expected, you adjust. When everything comes as predicted, there is nothing to learn. It is a sparing way to run a brain. It puts the effort where the map is wrong.

## The formal version

Let $V$ be how strongly an animal now expects the outcome, on a scale from 0 to 100. If the outcome comes, set $\lambda = 100$, and if it does not, $\lambda = 0$. After each trial every signal that was present changes by

$$\boxed{\ \Delta V = \alpha\,(\lambda - V_{\text{total}})\ }$$

*In words:* the [Rescorla–Wagner rule](../reference.md#rescorla-wagner-rule). Learning is a fixed share $\alpha$ of the surprise. Here $V_{\text{total}}$ is the sum over *all* signals present, and $0 < \alpha < 1$ says how quickly that signal is learned.

Everything hangs on the word *total*. Two signals share one surprise. What one of them already explains is no longer there for the other.

## Picture

![Expectation over 12 trials. In the first eight a noise is followed by a shock, and its strength climbs from 30 to 94. Then a light is added. The light stays near 3. For comparison: a light trained together with a new noise from the start reaches 49.](assets/03-01-fig1.svg)

## Worked examples

**Example 1: learning and unlearning.** Let $\alpha = 0.3$. A bell is followed by food.

- Trial 1: surprise $100 - 0$, so $V = 30$.
- Trial 2: surprise $70$, so $V = 30 + 21 = 51$.
- Trial 3: surprise $49$, so $V = 65.7$. Trial 4: $76.0$.

The first meeting teaches the most. Each trial closes 30 percent of what is still open, so the curve is steep and then flat.

Now the food stops and the bell goes on. From $V = 76$ the surprise is $0 - 76$. One trial takes away $22.8$ and leaves $53.2$, the next leaves $37.2$.

**Example 2 (why you'd care): the blocked signal.** A patient always feels sick after a certain drink, and expects it with $V = 94$. One evening the drink comes with a new dish, and the sickness follows.

- Total expectation: $94 + 0 = 94$. Surprise: 6.
- The new dish gains $0.3 \times 6 = 1.8$. After several such evenings it has not even reached 3.

A second patient has met neither before. The surprise is 100. Drink and dish each gain 30 at once, and after four evenings each has 49.

The dish was paired with sickness equally often. For the first patient it is innocent, since there was already a culprit. We do the same with people: whoever is known to have caused trouble gets the blame, and nobody looks at the newcomer.

**How well does it hold?** Blocking stood in every textbook as a certainty. In 2016 a group reported fifteen experiments with rats and mice and did not find it once. Others answered that the rule itself predicts weak blocking under those conditions, when one signal is much more striking than the other. So the effect is real but depends on the details. The bigger idea has stood up well. In the 1990s cells in the midbrains of monkeys were found that fire when a drop of juice comes *unexpectedly*, stay calm when it was announced, and fall silent when an announced drop fails to come. They seem to report $\lambda - V$.

## Watch out

- **You might think** extinction erases the memory. Wait a few weeks, or change the room, and the old fear comes back by itself. What was learned is "not here, not now", laid over the old link. The rule above misses this, and it matters a great deal for treating fears ([7.2](07-02-fear-that-feeds-itself.md)).
- **You might think** a signal must come just before the outcome. Usually it must. Poisoned food is the exception: rats and people link a taste to sickness hours later. But rats that were *shocked* did not learn to avoid the taste. Animals come prepared to learn some links and not others.
- **You might think** it is about drooling dogs. Advertising pairs a car with a sunset. Whether that works on you depends on whether you already have an opinion about the car.
- **You might think** being punished again and again teaches again and again. Once it is expected, it teaches nothing more.

## One-liner

> You do not learn from what happens: you learn from what happens that you did not expect.

## Problems

**P1 (🟢)** Let $\alpha = 0.2$. A light is followed by food. (a) Find $V$ after one, two, three and four trials. (b) Then the food stops. What is $V$ after the next trial?

**P2 (🟡)** A child has been bitten and expects danger from dogs with $V = 80$. With $\alpha = 0.3$: (a) Find $V$ after one, two and three friendly dogs. (b) The parents carry the child past every dog. What happens to $V$? (c) The child holds the parent's hand each time, and the hand is a signal of safety with $V = -80$. How large is the surprise when the dog is friendly? What does the child learn about dogs?

**P3 (🔴, optional)** A tone alone always brought one piece of food, and so did a light alone. Both now have $V = 100$. Then tone and light come *together*, again followed by just one piece. Let $\alpha = 0.3$. (a) What is the surprise? (b) Find each $V$ after one and after two such trials. (c) The animal was rewarded every single time. What is strange about the result?

<details>
<summary>Solutions</summary>

**P1.** (a) $20$, $36$, $48.8$, $59.0$. (b) $59.0 - 0.2 \times 59.0 = 47.2$.

**P2.** (a) $80 \times 0.7 = 56$, then $39.2$, then $27.4$. (b) Nothing. Where no dog is met there is no trial, so $V$ stays at 80. (c) The total is $80 - 80 = 0$, and nothing bad happens. The surprise is zero, and the child learns nothing about dogs. The hand keeps all the credit. (This is one reason why therapists ask patients to leave their safety habits at home.)

**P3.** (a) The total expectation is 200, two pieces of food. One comes, so the surprise is $100 - 200 = -100$. (b) After one trial each falls to 70. Then the total is 140 and the surprise $-40$, so each falls to 58. (c) Both signals *lose* strength although food always came. It was less than expected. This odd prediction was tested and found to be right.

</details>

## Flashback

**From [2.4](02-04-what-you-miss.md):** In a search $a = 450$ and $b = 60$ milliseconds. How long does it take with 9 things on the screen (a) if the target is there and (b) if it is not?

<details>
<summary>Solution</summary>

(a) $450 + 60 \times 5 = 750$ milliseconds. (b) $450 + 540 = 990$.

</details>

## Connections

- **Backward:** The rats that never saw the light with a new noise are the control group of [1.3](01-03-cause-or-company.md). Without them blocking could not have been found.
- **Forward:** [3.2](03-02-rewards-and-habits.md) turns from signals to deeds and their rewards. In [7.5](07-05-when-wanting-takes-over.md) a drug hijacks the surprise.
- **Sideways:** The same rule, run over many steps in time, is temporal-difference learning: [`reinforcement-learning` 2.3](../../reinforcement-learning/lessons/02-03-temporal-difference-learning-td0.md). The cells that carry the signal are in [`neuroscience` 2.2](../../neuroscience/lessons/02-02-neurotransmitters-receptors.md).
