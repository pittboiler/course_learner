# Psychology · Lesson 2.1: Just noticeable

> ⏱ ~15 min · Module 2: Sensing and noticing · Builds on: [1.2 Measuring what you cannot see](01-02-measuring-what-you-cannot-see.md) · Unlocks: [2.2 Signal or noise?](02-02-signal-or-noise.md), [4.2 Losses loom larger](04-02-losses-loom-larger.md)

## Why this matters

One candle in a dark room changes everything. The same candle at noon in the garden changes nothing that you can see. It gives off exactly the same light both times.

So your senses do not report *amounts*. What do they report? The answer was found in the 1830s with small weights and patient volunteers. It was the first law of psychology, and it still tells you why a bar of chocolate can shrink without anyone complaining, and why you will drive across town to save 10 dollars on a lamp but not on a sofa.

## The idea

Put a weight of 100 grams in someone's hand and then a slightly heavier one. How much heavier must it be before they can tell? About 2 grams. Now start with 1,000 grams. Two grams more are lost. You need about 20.

Ernst Weber saw the pattern: what counts is not the difference but the *proportion*. The smallest noticeable change is a fixed percentage of what is already there. For lifted weights that is about 2 percent, for the loudness of a sound nearer 10. It holds over a wide middle range and breaks down at the faint end, where the noise in your own nerves gets in the way.

Why would anyone build an eye like that? Because the world is a matter of proportions. Between starlight and noon the light changes by a factor of a billion. A page has white paper and black print in both. The *ratio* of white to black stays the same while everything else changes, so a sense that measures ratios sees the same page all day.

A second question is harder. It is not "can you tell the difference?" but "how strong does it feel?" In the 1950s Stanley Stevens simply asked people to give numbers. If this light is 10, what is that one? The answers were surprisingly orderly. Doubling the light makes it look only about a quarter brighter. Doubling an electric shock makes it feel eleven times worse. The senses that must cope with huge ranges squeeze them. Pain, which is there to make you let go, stretches them.

## The formal version

Let $I$ be the strength of a stimulus and $\Delta I$ the smallest change noticed half of the time. **Weber's law**:

$$\boxed{\ \frac{\Delta I}{I} = k\ }$$

*In words:* [the just noticeable change is a constant share of what is there](../reference.md#webers-law).

Gustav Fechner went further. If each step multiplies the strength by $1 + k$, the number of noticeable steps between $I_0$ and $I$ is

$$N = \frac{\ln(I/I_0)}{\ln(1+k)}.$$

*In words:* the count of steps grows with the *logarithm* of the strength. Each doubling adds the same number of steps.

Stevens' numbers for how strong something *feels* fit instead a **power law**,

$$S = c\,I^{\,n},$$

where $S$ is the strength of the feeling and $c$ only sets the units.

*In words:* [multiply the stimulus by some factor and the feeling is multiplied by that factor to the power $n$](../reference.md#stevens-power-law). An exponent below 1 squeezes, and one above 1 stretches.

| sense | $n$ | twice the stimulus feels | feels twice as strong at |
|---|---|---|---|
| brightness (a patch in the dark) | $0.33$ | $1.26$ times | $8.2$ times the light |
| loudness (sound pressure) | $0.67$ | $1.6$ times | $2.8$ times the pressure |
| length of a line | $1.0$ | $2$ times | $2$ times the length |
| electric shock | $3.5$ | $11$ times | $1.2$ times the current |

## Picture

![Strength of the feeling against strength of the stimulus. For brightness the curve bends down, for length it is a straight line, and for electric shock it shoots up.](assets/02-01-fig1.svg)

## Worked examples

**Example 1: counting steps.** For lifted weights take $k = 0.02$.

- From 1 kilogram the next noticeable weight is $1.02$. From 10 kilograms it is $10.2$.
- How many steps lie between 1 and 2 kilograms? $\ln 2/\ln 1.02 = 0.693/0.0198 = 35$.
- And between 10 and 20 kilograms? Also 35. Every doubling has the same number, though the second adds ten times as much weight.

**Example 2 (why you'd care): light and noise.** A town replaces its street lamps by ones that give half as much light. By the power law the lit street looks $0.5^{0.33} = 0.80$ times as bright. Half of the electricity costs a fifth of the brightness.

Now noise. An engineer cuts the sound pressure of a motorway to a third. It is heard as $(1/3)^{0.67} = 0.48$ times as loud, which is about half. That is where the engineers' rule comes from that ten decibels less, a factor of $3.2$ in pressure, sound half as loud. An honest "we have halved the pressure" would be only a third quieter to the neighbors.

**And money?** Something like Weber's law turns up there too. In a well-known question people would drive 20 minutes to save 5 dollars on a calculator of 15 dollars, but not on a jacket of 125. The five dollars buy the same lunch either way. We come back to this in [4.2](04-02-losses-loom-larger.md).

## Watch out

- **You might think** Fechner and Stevens contradict each other, so that one of them must be wrong. They answer different questions. One counts how many changes you can *tell apart*. The other records the numbers people *say*. Whether those numbers measure a feeling or a habit of using numbers is still argued about.
- **You might think** the percentages are constants of nature. They depend on the person, the training and the method. Weights are judged better when you may lift them than when they lie on your hand.
- **You might think** the law means that big things are measured badly. In percent they are measured equally well.
- **You might think** you notice slow change if it is large enough in the end. Senses compare with *a moment ago*. A room can grow dark around a reader who never looks up.

## One-liner

> The senses count in percent, not in amounts.

## Problems

**P1 (🟢)** For lifted weights $k = 0.02$. (a) What is the smallest change noticed at 500 grams? (b) At 5 kilograms? (c) How many noticeable steps are there between 5 and 10 kilograms?

**P2 (🟡)** A hall is lit by one lamp in the dark, and brightness follows $n = 0.33$. (a) How many times as bright does it look with ten lamps? ($10^{0.33} = 2.1$) (b) From ten lamps to twenty? (c) The owner wants it to look twice as bright as with ten. How many lamps are needed?

**P3 (🔴, optional)** Suppose shoppers notice a change of 5 percent in the size of a chocolate bar they remember from last time. (a) A maker shrinks a 100 gram bar by 4 percent every year. What does it weigh after five years? (b) Did any shopper notice? (c) How could a newspaper make the change visible, and why does that work?

<details>
<summary>Solutions</summary>

**P1.** (a) $0.02 \times 500 = 10$ grams. (b) 100 grams. (c) It is one doubling, so 35 steps.

**P2.** (a) $2.1$ times. (b) $2^{0.33} = 1.26$ times. Adding ten lamps to ten does no more than adding one lamp to one. (c) $2 = x^{0.33}$ gives $x = 2^{1/0.33} = 8.2$, so about 82 lamps.

**P3.** (a) $100 \times 0.96^5 = 81.5$ grams. (b) Not if each year's bar is compared with last year's. Every step is below 5 percent. (c) Print the old bar and the new one side by side. Then the comparison is not with last year but with five years ago, and a change of $18.5$ percent is far above the threshold.

</details>

## Flashback

**From [1.4](01-04-why-famous-findings-failed.md):** A true effect is $d = 0.5$ and a study has 20 people in each group. Use $\sqrt{2/20} = 0.316$ and $\Phi(-0.38) = 0.35$. (a) What is the power? (b) What is the smallest $d$ that can come out significant?

<details>
<summary>Solution</summary>

(a) $\Phi(0.5/0.316 - 1.96) = \Phi(-0.38) = 35$ percent. (b) $1.96 \times 0.316 = 0.62$, which is more than the true effect. If the study succeeds, it must exaggerate.

</details>

## Connections

- **Backward:** "Noticed half of the time" is a statement about noise, as in [1.2](01-02-measuring-what-you-cannot-see.md).
- **Forward:** [2.2](02-02-signal-or-noise.md) looks inside that half: how much is the ear, and how much is the willingness to say yes? The logarithm returns for income in [6.2](06-02-does-money-buy-happiness.md).
- **Sideways:** How nerve cells turn strength into a rate of firing is [`neuroscience` 3.1](../../neuroscience/lessons/03-01-transduction-neural-coding.md). A camera's gamma curve imitates the brightness exponent.
