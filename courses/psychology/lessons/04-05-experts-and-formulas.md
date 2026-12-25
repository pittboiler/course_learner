# Psychology · Lesson 4.5: Experts and formulas

> ⏱ ~15 min · Module 4: Judging and deciding · Builds on: [1.2 Measuring what you cannot see](01-02-measuring-what-you-cannot-see.md), [4.4 How sure are you?](04-04-how-sure-are-you.md) · Unlocks: [7.1 What counts as a disorder?](07-01-what-counts-as-a-disorder.md)

## Why this matters

An admissions committee reads files, talks for hours and picks the best applicants. Robyn Dawes looked at how the chosen students were doing some years later. The committee's ratings correlated with success at $0.19$. Then he did something almost rude. He took three facts from each file, the test score, the grades and the rank of the college, and simply added them up with equal weights. The sum correlated at $0.48$.

It is one of the oldest results in psychology. Paul Meehl reported the first twenty comparisons in 1954. A review in 2000 had 136, all about health and human behavior. On average the formula was about 10 percent more accurate. Clearly better than the expert it was in a third to a half of the studies, and the experts were clearly better in only 6 to 16 percent.

## The idea

Why should a person who sees *more* do worse than a sum of three numbers?

**People are noisy.** Give the same X-ray to the same doctor twice, a few weeks apart. The answers often differ. The doctor was tired, or had just seen a bad case. In one insurance company two experts who priced the same risk typically differed by more than half. A formula gives the same answer on Monday morning and on Friday night.

**People count impressive things too much.** A brilliant conversation of half an hour outweighs four years of grades. The grades rest on a hundred tests and the conversation on one.

**People find exceptions everywhere.** Meehl allowed one kind. If you know that a man has broken his leg, do not use the formula that says he goes to the cinema on Tuesdays. But such facts are rare. Experts see broken legs in every second case.

So are experts of no use? By no means. *Somebody* has to know what should go into the formula. Dawes put it well: people are good at picking out what matters and bad at adding it up.

And there are fields in which trained intuition is a marvel. A fire chief pulls the crew out of a house a moment before the floor gives way and cannot say why. Kahneman, who distrusted intuition, and Gary Klein, who admired it, spent years looking for the point where they disagreed. They ended with a joint list of two conditions. A hunch deserves trust if (1) the world in question is *regular* enough to be learned and (2) the person has had *much practice with quick, clear feedback*. Chess, fires and nursing pass. Share prices and long-term political forecasts fail the first. A judge who hears nothing more about the people released on parole fails the second.

## The formal version

Suppose that a judge follows an inner rule that would correlate with the truth at $r_{\text{rule}}$ if applied without error. But the judge applies it with noise, and two judgments of the same case correlate at $\rho$. By the attenuation rule of [1.2](01-02-measuring-what-you-cannot-see.md),

$$\boxed{\ r_{\text{judge}} = r_{\text{rule}}\,\sqrt{\rho}\ }$$

*In words:* [noise costs a judge accuracy](../reference.md#noise-in-judgment), even if the rule is good.

Two cures follow. *Write the rule down*: a formula has $\rho = 1$. Or *average $k$ judges* who judge separately and share the same inner rule. Then $\rho$ rises to $\rho_k = \frac{k\rho}{1 + (k-1)\rho}$, as for longer tests.

An **equal-weights formula** turns every fact into standard deviations from the average ($z$-scores), with the sign such that more is better, and adds them.

*In words:* [equal weights](../reference.md#equal-weights). They do nearly as well as the best weights and often better, since "best" weights are computed from few cases and fit their accidents too.

## Picture

![Two bars: correlation with later success. The committee's rating 0.19, and the sum of three facts 0.48.](assets/04-05-fig1.svg)

(A fair warning about this picture: the $0.48$ comes from only 23 students, for whom all the figures were available. The pattern, though, is that of 136 studies.)

## Worked examples

**Example 1: what noise costs.** A radiologist's inner rule is worth $r = 0.60$. Shown the same pictures again, they agree with themselves at $\rho = 0.5$.

- Alone: $0.60 \times \sqrt{0.5} = 0.42$.
- Four radiologists, averaged: $\rho_4 = \frac{4 \times 0.5}{1 + 3 \times 0.5} = 0.8$, so $0.60 \times \sqrt{0.8} = 0.54$.
- Their own rule written down and applied by a clerk: $0.60$.

A copy of the expert beats the expert. This has been found again and again. The copy has the knowledge but not the bad days.

**Example 2 (why you'd care): hire someone.** You have three facts about each candidate, already as $z$-scores.

| | work sample | structured interview | experience | sum |
|---|---|---|---|---|
| Kim | $+1.2$ | $+0.3$ | $-0.5$ | $+1.0$ |
| Lou | $-0.4$ | $+1.5$ | $+0.2$ | $+1.3$ |
| Max | $+0.8$ | $+0.6$ | $+0.4$ | $+1.8$ |

Lou shone in the interview, and everyone wants Lou. The sum says Max, who was good at everything and dazzled nobody.

How should you use your judgment, then? *First* decide what counts and how it will be scored, the same for everyone. Let each interviewer give their marks before they talk with each other. Add up. Only then may someone say "I have a feeling about Lou", and they must say what the broken leg is.

## Watch out

- **You might think** a formula is objective. It repeats whatever is in its data. If past bosses promoted their friends, a formula trained on promotions will look for friends. Against noise it helps, against shared prejudice it does not. But a formula can be opened and inspected, which a committee cannot.
- **You might think** the correlation of $0.48$ shows that the formula knows who will succeed. It leaves 77 percent of the variation open. The formula is poor. The committee was poorer.
- **You might think** experience makes a judge better. In fields without feedback it mostly makes them more confident.
- **You might think** people will be glad to have a better method. They forgive a human mistake and drop a formula after its first one. They accept it more readily if they may adjust it a little.

## One-liner

> Let people say what counts, and let a sum do the counting.

## Problems

**P1 (🟢)** Three flats, with $z$-scores for light, quiet and distance to work (nearer is better): A $(+1.5, -1.0, +0.2)$, B $(+0.3, +0.6, +0.5)$, C $(-0.2, +1.4, -0.9)$. (a) Which one wins with equal weights? (b) You fall in love with A on a sunny morning. What has happened?

**P2 (🟡)** A judge of essays has an inner rule worth $r = 0.7$ and agrees with their own earlier marks at $\rho = 0.36$. (a) How well do the marks predict quality? (b) And the average of three such judges who mark separately? ($\rho_3 = 0.63$) (c) Why must they mark separately?

**P3 (🔴, optional)** For each of these, say whether a hunch by someone with twenty years of experience deserves trust, using the two conditions: (a) a midwife who feels that "something is wrong", (b) a fund manager who senses that a share will rise, (c) a psychiatrist who predicts whether a prisoner will be violent within ten years.

<details>
<summary>Solutions</summary>

**P1.** (a) A: $0.7$. B: $1.4$. C: $0.3$. B wins. (b) One vivid fact, the light, outshone the noise from the street. If light really is worth more to you than quiet, say so *before* the visit and give it a larger weight.

**P2.** (a) $0.7 \times 0.6 = 0.42$. (b) $\rho_3 = 3(0.36)/(1 + 2(0.36)) = 0.63$, and $0.7 \times \sqrt{0.63} = 0.56$. (c) Averaging removes only errors that are independent. If they talk first, one judge's accident becomes everyone's.

**P3.** (a) Yes. Births follow patterns, and she sees within hours how each one ended, hundreds of times. (b) No. Prices are hardly regular, since whatever was easy to see is already in them, and a rise proves little about the reason. (c) No. The feedback comes years later or never, and such acts are rare. Here a short list of facts (age, earlier offenses) does better.

</details>

## Flashback

**From [4.4](04-04-how-sure-are-you.md):** Two forecasts of a storm: Dina says 95 percent and Eli 65. The storm does not come. (a) Find each one's squared miss. (b) How often may a 95 percent forecast fail before you should doubt Dina?

<details>
<summary>Solution</summary>

(a) $0.95^2 = 0.90$ and $0.65^2 = 0.42$. (b) One time in twenty is what 95 percent means. Several failures in twenty would be a reason for doubt.

</details>

## Connections

- **Backward:** Noise and its cure by averaging are the reliability of [1.2](01-02-measuring-what-you-cannot-see.md).
- **Forward:** Two clinicians with one patient, and how often they agree, is [7.1](07-01-what-counts-as-a-disorder.md). The structured interview comes back in [5.4](05-04-what-does-an-iq-test-measure.md).
- **Sideways:** That simple weights can beat fitted ones on new cases is the trade-off of bias and variance: [`statistical-learning` 1.2](../../statistical-learning/lessons/01-02-the-bias-variance-decomposition.md). That share prices are hard to beat is [`accounting-and-finance` 4.4](../../accounting-and-finance/lessons/04-04-do-prices-know.md).
