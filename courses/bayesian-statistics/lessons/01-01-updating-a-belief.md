# Bayesian Statistics · Lesson 1.1: Updating a belief

> ⏱ ~15 min · Module 1: Learning from data · Builds on: [`prob-stat-refresher` 1.2](../../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md) · Unlocks: [1.2 Estimating a proportion](01-02-estimating-a-proportion.md), [1.4 Predicting the next one](01-04-predicting-the-next-one.md)

## Why this matters

In June 2009 an Air France jet vanished over the Atlantic. Ships listened for a month along its planned route for the pulses of its black boxes and heard nothing. Two more searches with sonar found nothing either. In 2010 a small team of analysts was asked where to look next. They did not throw the failures away. Each place that had been searched in vain became less likely, by an amount that depended on how good the search had been, and every other place became more likely. The new map put the best odds near the spot where the plane was last heard from. The next search began there and found the wreck within a week.

That is the whole of Bayesian statistics in one story. You start with odds, evidence arrives, and the odds move.

## The idea

You have several explanations and exactly one is true. Before the evidence you give each a probability. Then something happens. Ask each explanation: *how strongly did you predict this?* Those that predicted it well gain, and those that predicted it badly lose. Then rescale so that the probabilities add to 1.

Nothing else is involved. A theory is never judged alone. It gains only if it predicted the evidence better than its rivals did, and a theory that predicted poorly still wins if the others did worse.

## The formal version

Let $H_1, \dots, H_k$ be explanations, exactly one of which is true, and let $D$ be the data. [Bayes' rule](../../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md) says

$$\boxed{\ P(H_i \mid D) = \frac{P(H_i)\,P(D \mid H_i)}{\sum_j P(H_j)\,P(D \mid H_j)}\ }$$

*In words:* new belief is old belief times how well it predicted the data, rescaled to add to 1.

The three parts have names. $P(H_i)$ is the [**prior**](../reference.md#prior). $P(D \mid H_i)$, read as a function of $i$ with the data held fixed, is the [**likelihood**](../reference.md#likelihood). $P(H_i \mid D)$ is the [**posterior**](../reference.md#posterior). The bottom line is the same for every $i$, so it only rescales, and people write

$$\text{posterior} \;\propto\; \text{prior} \times \text{likelihood}.$$

**[Odds form](../reference.md#odds-form).** For two explanations, divide one line by the other and the denominator cancels:

$$\frac{P(H_1 \mid D)}{P(H_2 \mid D)} = \frac{P(H_1)}{P(H_2)} \times \frac{P(D \mid H_1)}{P(D \mid H_2)}.$$

*In words:* new odds are old odds times the *likelihood ratio*, which says how many times better the first explanation predicted the data.

**In sequence.** Suppose the data come in two pieces that are independent once you know which $H_i$ is true. Then $P(D_1, D_2 \mid H_i) = P(D_1 \mid H_i)P(D_2 \mid H_i)$, and today's posterior is tomorrow's prior. Updating twice gives the same answer as updating once with everything, in either order.

## Picture

![Three pairs of bars for zones A, B and C. Zone A falls from 0.50 before the search to 0.09 after it. Zone B rises from 0.30 to 0.55 and zone C from 0.20 to 0.36.](assets/01-01-fig1.svg)

## Worked examples

**Example 1.** A box holds a 4-sided, a 6-sided and a 12-sided die. You take one without looking, and a friend rolls it and reads out a 3.

| Die | Prior | Likelihood of a 3 | Product | Posterior |
|---|---|---|---|---|
| 4-sided | 1/3 | 1/4 | 1/12 | 1/2 |
| 6-sided | 1/3 | 1/6 | 1/18 | 1/3 |
| 12-sided | 1/3 | 1/12 | 1/36 | 1/6 |

All three could have produced a 3, but the small die was most likely to. Now the same die shows a 5. The 4-sided die cannot do that, so it is out. The others are left with $\frac13\cdot\frac16$ and $\frac16\cdot\frac1{12}$, which is 4 to 1. The 6-sided die now has probability $0.8$.

**Example 2 (why you'd care): where to search next.** A wreck is in zone A, B or C with probabilities 0.5, 0.3 and 0.2. A ship searches zone A and would find the wreck there with probability 0.9. It finds nothing. "Found nothing" has probability 0.1 if the wreck is in A and 1 if it is not:

$$0.5\times0.1 = 0.05, \qquad 0.3\times1 = 0.3, \qquad 0.2\times1 = 0.2, \qquad \text{sum } 0.55.$$

So A drops to $0.05/0.55 = 0.09$, B rises to $0.55$ and C to $0.36$. Nobody looked in B, and it became almost twice as likely.

The analysts of the real crash did this with thousands of cells instead of three. They gave the listening ships a probability of 0.77 of hearing at least one beacon within range, not 1, because a beacon can be destroyed in a crash. That caution mattered. The wreck lay in water the ships had already covered, and it appears that neither beacon had ever worked.

## Watch out

- **You might think** the likelihoods should add to 1. The *posteriors* do. The likelihoods in Example 1 add to $\frac12$. They are answers to three different questions, one per die, and only their ratios matter.
- **You might think** a probability of zero is a strong opinion that evidence can wear down. It cannot. Zero times anything is zero. If an explanation is merely far-fetched, give it one in a million and let the data speak.
- **You might think** two confirmations are twice as good as one. Only if they are independent. Two newspapers that both copied one agency report are one piece of evidence. Multiplying the ratio in twice is the most common way to become certain of something false.

## One-liner

> New odds are old odds times how much better one explanation predicted what happened.

## Problems

**P1 (🟢)** Machine A makes 70 percent of a factory's bolts, and 2 percent of them are bad. Machine B makes the rest, and 5 percent are bad. (a) A bolt is bad. Use the odds form to find the probability that B made it. (b) A second bolt from the same box, made by the same machine, is also bad. Update again.

**P2 (🟡)** A wreck is in zone A, B or C with probabilities 0.6, 0.3 and 0.1. Ships listen in zone A, would hear a beacon there with probability 0.77, and hear nothing. (a) Update. (b) The next search can cover one zone. Listening again in A has a 0.77 chance of success if the wreck is there, and sonar in B or C has a 0.9 chance. Which zone gives the best chance of finding it? (c) New tests show that the beacons had probably failed, so the first search would have heard one in A with probability only 0.2. Redo (a). What does this say about failed searches?

**P3 (🔴, optional)** A claim starts at odds of 1 to 1,000. Independent pieces of evidence arrive, each three times as likely if the claim is true. (a) How many are needed before the claim is more likely than not? (b) Take logarithms of the odds form. What does each piece of evidence do to the log odds? (c) It turns out that six of the pieces were copies of the first. What are the odds now?

<details>
<summary>Solutions</summary>

**P1.** (a) Prior odds for B are 3 to 7. The likelihood ratio is $0.05/0.02 = 2.5$. Posterior odds $\frac37\times2.5 = 1.07$, a probability of $1.07/2.07 = 0.52$. (b) $1.07\times2.5 = 2.68$, a probability of $0.73$.

**P2.** (a) Products: $0.6\times0.23 = 0.138$, $0.3$, $0.1$, with sum $0.538$. Posterior: A $0.26$, B $0.56$, C $0.19$. (b) A: $0.26\times0.77 = 0.20$. B: $0.56\times0.9 = 0.50$. C: $0.17$. Search B. (c) $0.6\times0.8 = 0.48$, $0.3$, $0.1$, with sum $0.88$: A $0.55$, B $0.34$, C $0.11$. Zone A leads again. A failed search counts against a place only as far as the search would have succeeded there.

**P3.** (a) $3^6 = 729$ and $3^7 = 2{,}187$: seven pieces, for odds of $2.2$ to 1. (b) $\log(\text{odds})$ rises by $\log 3$ each time. On that scale evidence simply adds up, which is why it is natural to speak of its weight. (c) One piece only: 3 to 1,000, or $0.003$.

</details>

## Connections

- **Backward:** The rule itself, and why a positive test for a rare disease usually misleads, are in [`prob-stat-refresher` 1.2](../../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md).
- **Forward:** Here there were three possibilities. In [1.2](01-02-estimating-a-proportion.md) there are infinitely many, and the same multiplication gives a curve.
- **Sideways:** Why beliefs *should* follow this rule is argued in [`epistemology` 5.4](../../epistemology/lessons/05-04-the-problem-of-priors.md) and the lessons before it. [`robotics` 4.5](../../robotics/lessons/04-05-localization.md) runs it many times a second to tell a robot where it is. What people do in place of this rule is [`psychology` 4.1](../../psychology/lessons/04-01-rules-of-thumb.md).
