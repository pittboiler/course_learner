# Bayesian Statistics · Lesson 3.4: Rankings and small groups

> ⏱ ~15 min · Module 3: Many groups at once · Builds on: [3.2 Partial pooling](03-02-partial-pooling.md), [3.3 How much to pool](03-03-how-much-to-pool.md) · Unlocks: [5.4 From an odd sample to a population](05-04-from-an-odd-sample-to-a-population.md)

## Why this matters

Radon is a radioactive gas that seeps from the ground into houses. It is the second largest cause of lung cancer in the United States, after smoking. Suppose you must decide which of Minnesota's counties to warn first, using a survey of 919 homes. You rank the 85 counties by their average. At the top is Lac qui Parle, with a level more than three times the state's average. Nine of your top ten counties had five homes or fewer in the survey. So did six of the bottom ten. The list that was meant to find the dangerous counties has found the *small* ones.

## The idea

An average of two homes jumps around. An average of a hundred stays put. So when you sort many averages, the ones at both ends will tend to come from small samples. They were not measured well enough to be ordinary.

This happens in every league table: hospitals, schools, cities, sales teams. The best small school and the worst small school are both mostly noise.

There are two repairs. Shrink each group by the right amount. And do not report a rank without saying how uncertain it is, because ranks are far shakier than averages.

## The formal version

**The small-sample effect.** If each home varies by $\sigma$ around its county's level, the average of $n$ homes varies by

$$\frac{\sigma}{\sqrt n}.$$

*In words:* a quarter of the sample means twice the scatter. In a list of groups with very different $n$, both ends belong to the small ones. ([Small-sample extremes](../reference.md#small-sample-extremes).)

**The repair.** Use [3.2](03-02-partial-pooling.md) with $\sigma_j^2 = \sigma^2/n_j$:

$$\boxed{\ B_j = \frac{\sigma^2/n_j}{\sigma^2/n_j + \tau^2} = \frac{1}{1 + n_j\tau^2/\sigma^2}\ }$$

*In words:* the fewer the homes, the more a county is pulled to the state's average. The number $\sigma^2/\tau^2$ is the sample size at which a county's own data and the state average count equally.

**Ranks.** From the posterior, draw all the $\theta_j$ together, rank them, and repeat. Each group then has a *distribution* of ranks. Report its interval, and the probability of being in the top ten.

**The exaggerated winner.** Choose the largest of many raw estimates and it is too large on average. This is the [**winner's curse**](../reference.md#winners-curse-in-estimates) of estimation. The shrunken estimate has no such bias *if the prior describes the population of groups*. Having picked the winner changes nothing in its posterior.

## Picture

![County averages for radon against the number of homes measured. With one or two homes the raw averages are scattered from about 2 to over 13. With 50 or more homes they lie between about 2 and 4. The shrunken estimates form a narrow band from 2 to 6.](assets/03-04-fig1.svg)

## Worked examples

**Example 1: two counties.** Work with logs of the radon level, as the levels themselves are very skewed. Homes within a county vary by $\sigma = 0.77$, and counties by $\tau = 0.30$. So $\sigma^2/\tau^2$ is about $6.6$: with fewer than 6 or 7 homes, a county should be judged more by the state than by itself. The levels below are typical values in picocuries per liter (pCi/L), and the state's average is $3.9$.

| County | Homes | Raw | $B$ | Shrunk |
|---|---|---|---|---|
| Lac qui Parle | 2 | 13.5 | 0.76 | 5.2 |
| Murray | 1 | 12.2 | 0.87 | 4.5 |
| Blue Earth | 14 | 6.9 | 0.32 | 5.7 |
| Hennepin | 105 | 3.7 | 0.06 | 3.8 |

Blue Earth, eleventh in the raw list, is now first.

**Example 2 (why you'd care): does it predict better?** Hide one home. Guess its log level from the rest, in three ways: from its county's average, from the state average, and from the partly pooled average. For counties with at most five homes, the mean squared errors are

$$\text{county: } 0.85, \qquad \text{state: } 0.66, \qquad \text{partly pooled: } 0.65.$$

For small counties the county's own average is by far the *worst* guide of the three. Partial pooling is only a little better than the state average here, because so few homes add little. Most of the error in every column is the variation from house to house, which no method can remove.

And the ranks? The top county on the shrunken list has a 6 percent chance of being truly the highest. Its rank could be anywhere from 1 to 37 out of 85. If you publish a list of the ten worst counties, publish that too. For a homeowner the advice is simple. Houses differ far more than counties. Measure your own.

## Watch out

- **You might think** excluding groups with small samples solves it. It hides the problem below a cutoff, throws away data, and leaves rural counties without any answer. Shrinking uses every home at its proper weight.
- **You might think** the highest shrunken estimate marks the group most likely to be extreme. Not always. A group with little data has a modest estimate and a wide interval, so it may have the better chance of being very high. Rank by the thing you care about. If that is "above the action level of 4", rank by its probability.
- **You might think** shrinking protects you from everything. If the prior is wrong, for example because two kinds of counties are mixed together, the truly extreme are pulled toward an average that is not theirs. [5.3](05-03-regression-in-groups.md) brings in the uranium in the soil.

## One-liner

> The top and the bottom of a league table belong to the small groups; shrink before you rank, and give every rank its interval.

## Problems

**P1 (🟢)** Homes in a county vary by $\sigma = 0.77$ on the log scale. Find the standard deviation of a county's average for 1, 4, 25 and 100 homes. A county with 4 homes is typical in truth. By what factor could its raw level be off, 95 percent of the time? ($e^{0.75} = 2.1$)

**P2 (🟡)** (a) County X has 3 homes and a raw level of 9.0. County Y has 30 homes and a raw level of 6.0. With $\sigma^2/\tau^2 = 6.5$ and a state level of 3.9, find $B$ and the shrunken level for each. (Shrink the logs: $\ln 9 = 2.20$, $\ln 6 = 1.79$, $\ln 3.9 = 1.36$.) (b) Which one do you warn first? (c) A foundation finds that the best schools in a state are mostly small, and pays to break up large ones. What should it have looked at first?

**P3 (🔴, optional)** Twenty treatments have true effects drawn from $N(0, 1)$, each measured with error $N(0, 1)$. You pick the one with the highest measurement. (a) On average that measurement is $2.64$. What is the best estimate of the true effect, if you know the two variances? (b) Simulation gives an average true effect of $1.32$ for the winner. Compare. (c) The winner is truly the best only 35 percent of the time. Does that make picking it a mistake?

<details>
<summary>Solutions</summary>

**P1.** $0.77$, $0.385$, $0.154$, $0.077$. For 4 homes: $1.96\times0.385 = 0.75$, a factor of $2.1$ up or down.

**P2.** (a) X: $B = \frac{1}{1 + 3/6.5} = 0.68$, log level $0.68\times1.36 + 0.32\times2.20 = 1.63$, level $5.1$. Y: $B = \frac{1}{1 + 30/6.5} = 0.18$, log $1.71$, level $5.5$. (b) Y: slightly higher, and much surer. Measure more homes in X. (c) Whether the *worst* schools are mostly small as well. If so, the pattern is noise.

**P3.** (a) $B = \frac12$, so $1.32$. (b) They agree: the shrunken estimate is right even though this treatment was picked for being highest. (c) No. No other choice has a higher expected effect. It is a mistake to believe the $2.64$.

</details>

## Flashback

**From [3.3](03-03-how-much-to-pool.md):** Fifteen groups have estimates with standard deviation 5 and standard errors of 4. Estimate $\tau$, and the share of the distance from the average that is noise.

<details>
<summary>Solution</summary>

$\tau^2 = 25 - 16 = 9$, so $\tau = 3$. The noise share is $16/25 = 0.64$.

</details>

## Connections

- **Backward:** $B_j$ is [3.2](03-02-partial-pooling.md) with sample sizes put in, and the exaggerated winner is the twenty-pages warning of [2.4](02-04-comparing-two-groups.md).
- **Forward:** [5.3](05-03-regression-in-groups.md) lowers the unexplained spread between counties with a measurement of the soil.
- **Sideways:** In machine learning, the best of many validation scores is a winner of this kind, and is too good for the same reason: [`machine-learning` 4.1](../../machine-learning/lessons/04-01-model-selection-and-cross-validation.md).
