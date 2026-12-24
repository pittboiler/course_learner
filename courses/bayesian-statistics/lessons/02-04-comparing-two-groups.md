# Bayesian Statistics · Lesson 2.4: Comparing two groups

> ⏱ ~15 min · Module 2: The standard models · Builds on: [1.2 Estimating a proportion](01-02-estimating-a-proportion.md), [2.1 Averages and precision](02-01-averages-and-precision.md), [`prob-stat-refresher` 4.3](../../prob-stat-refresher/lessons/04-03-hypothesis-testing.md) · Unlocks: [3.1 The case for shrinking](03-01-the-case-for-shrinking.md), [6.3 From beliefs to decisions](06-03-from-beliefs-to-decisions.md), [6.4 Trials that learn](06-04-trials-that-learn.md)

## Why this matters

In 1947 British doctors gave streptomycin to 55 patients with severe tuberculosis and bed rest alone to 52. After six months 4 of the first group had died and 14 of the second. It was one of the first properly randomized trials in medicine. The question it had to answer is the most common one in applied statistics: *is B better than A, and by how much?* A shop testing two web pages asks the same thing. Usually the answer comes as a p-value, which addresses a different question. Here we answer the one that was asked.

## The idea

Learn each group's rate separately. You now have two curves. Draw a value from each and see which is larger. Do it a thousand times. The share of times that B wins is the probability that B is better.

The *difference* in each draw matters more. Those thousand differences are the posterior for the size of the gain. From them you can read off the chance that the gain is positive, that it is big enough to pay for, or that it is so small that nobody should care.

## The formal version

With posteriors for $\theta_A$ and $\theta_B$ from separate data, let $\delta = \theta_B - \theta_A$. If each group has more than a handful of successes and failures, both posteriors are close to normal, and so is their difference:

$$\delta \;\approx\; N\!\left(m_B - m_A,\; s_A^2 + s_B^2\right), \qquad P(\theta_B > \theta_A) \approx \Phi\!\left(\frac{m_B - m_A}{\sqrt{s_A^2 + s_B^2}}\right).$$

*In words:* subtract the means, add the variances, and find how much of the curve lies above zero. ($\Phi(z)$ is the area under the standard normal curve to the left of $z$.) This is the [**probability of superiority**](../reference.md#probability-of-superiority). For small counts, use random draws instead.

**Three regions.** Decide *before the data* on a margin $\epsilon$ below which a difference has no practical importance. Then report

$$P(\delta > \epsilon), \qquad P(-\epsilon < \delta < \epsilon), \qquad P(\delta < -\epsilon).$$

The middle one is the probability of [**practical equivalence**](../reference.md#practical-equivalence). *In words:* better, same for all purposes, or worse. The usual test of "no difference" has no way to say "same". It can only fail to say "different".

**Compared with a test.** With flat priors and plenty of data, $1 - P(\theta_B > \theta_A)$ is nearly the one-sided [p-value](../../prob-stat-refresher/lessons/04-03-hypothesis-testing.md). The numbers match and the meanings do not. And with a prior that expects small effects, which is usually the sensible one, the probability is less extreme.

## Picture

![The posterior for the change in death rate with streptomycin, a bell curve centered at -19 percentage points. The 95 percent interval runs from -33 to -5 points. A thin sliver, 0.3 percent of the area, lies to the right of zero.](assets/02-04-fig1.svg)

## Worked examples

**Example 1.** Page A sold to 100 of 2,000 visitors and page B to 125 of 2,000. With flat priors: means $0.0505$ and $0.0629$, standard deviations $0.0049$ and $0.0054$. The difference is $0.0125$ with standard deviation $0.0073$, so

$$P(\theta_B > \theta_A) = \Phi(1.71) = 0.96.$$

The interval for the gain runs from $-0.2$ to $+2.7$ percentage points. The one-sided p-value is $0.04$. Now add what the shop knows. B costs money to maintain and pays only if it lifts sales by at least half a point. That has probability $0.85$. Whether 0.85 is enough depends on the costs, which is the subject of [6.3](06-03-from-beliefs-to-decisions.md).

**Example 2 (why you'd care): streptomycin.** With flat priors the death rates have posteriors $\text{Beta}(5, 52)$ and $\text{Beta}(15, 39)$, means $0.09$ and $0.28$. By a million random draws:

- the drug lowers the death rate with probability $0.997$;
- the reduction is 19 percentage points, with interval 5 to 33;
- the death rate is less than half as high with probability $0.86$.

A skeptic who thinks of both groups as 15 patients seen earlier with 3 deaths, $\text{Beta}(3, 12)$ each, gets $0.992$ and an interval of 3 to 28. The conclusion stands and the likely size shrinks a little.

Later the picture darkened. Many patients' bacteria became resistant, and the gap in deaths narrowed over the following years. The posterior was right about the first six months. It was never a statement about five years.

## Watch out

- **You might think** a probability of $0.96$ that B is better means that B is *much* better. It says nothing about size. With a million visitors a page can be better with probability $0.9999$ by an amount that pays for nothing.
- **You might think** overlapping intervals mean no difference. The two intervals can overlap while the interval for the *difference* excludes zero, because standard deviations add as squares. Look at the difference itself.
- **You might think** you can test twenty pages against A and trust the best one's 95 percent. If all twenty are really the same as A, the luckiest will look better than A with probability over $0.95$ about a third of the time. Separate flat priors do not know that the pages are alike. The cure is in [3.1](03-01-the-case-for-shrinking.md) and [3.4](03-04-rankings-and-small-groups.md).

## One-liner

> Ask for the posterior of the difference: how likely it is to be positive, and how likely it is to be big enough to matter.

## Problems

**P1 (🟢)** Method A cured 15 of 20 patients and method B 18 of 20. With flat priors the posteriors have means $0.727$ and $0.864$ and standard deviations $0.093$ and $0.072$. Estimate the probability that B is better ($\Phi(1.16) = 0.88$). Would you switch?

**P2 (🟡)** For a cheaper drug you have $\delta = $ new minus old success rate, with posterior $N(-0.5, 1.0^2)$ in percentage points. Experts agreed beforehand that 2 points either way does not matter. (a) Find the probability of practical equivalence. ($\Phi(2.5) = 0.994$, $\Phi(-1.5) = 0.067$.) (b) A colleague reports "no significant difference, so they are the same". Another study had posterior $N(-0.5, 6^2)$ and also "no significant difference". Explain the difference between the two findings. (c) Why must the margin be chosen before the data?

**P3 (🔴, optional)** (a) Show that two estimates with equal standard deviation $s$ have 95 percent intervals that just touch when they are $3.92s$ apart, while the interval for the difference excludes zero from $2.77s$ on. (b) In Example 1, use a prior $N(0, 0.005^2)$ for the difference and combine it with $0.0125 \pm 0.0073$ by the rule of [2.1](02-01-averages-and-precision.md). Find the new probability that B is better. ($\Phi(0.97) = 0.83$.) (c) What does that prior say in words, and where would you get such a number?

<details>
<summary>Solutions</summary>

**P1.** $(0.864 - 0.727)/\sqrt{0.093^2 + 0.072^2} = 0.137/0.118 = 1.16$, so $0.88$. It depends on cost and side effects. If B is no worse in other ways, 0.88 is a good bet; it is not proof.

**P2.** (a) From $-2$ to $2$: $z$ runs from $-1.5$ to $2.5$, so $0.994 - 0.067 = 0.93$. (b) The first study shows that the two are the same for practical purposes. The second shows nothing: the difference could be 10 points either way. "Not significant" covers both. (c) After seeing the data you could always widen it until the answer is the one you want.

**P3.** (a) Each interval reaches $1.96s$, so they touch at $2\times1.96s = 3.92s$. The difference has standard deviation $\sqrt2 s$, and $1.96\sqrt2 s = 2.77s$. (b) Precisions $40{,}000$ and $18{,}800$: mean $18{,}800\times0.0125/58{,}800 = 0.0040$, standard deviation $0.0041$. $z = 0.97$, so $0.83$. (c) "Changes to a page usually move sales by less than one percentage point." The shop's own past tests are the best source.

</details>

## Flashback

**From [2.3](02-03-counts-and-rates.md):** Your prior for a rate is Gamma(3, 2). You see 5 events in 6 units of exposure. Find the posterior, its mean and the variance of the next count in one unit.

<details>
<summary>Solution</summary>

Gamma(8, 8), mean $1$. Variance $1\times(1 + \frac18) = 1.125$.

</details>

## Connections

- **Backward:** Each curve comes from [1.2](01-02-estimating-a-proportion.md), and P3 mixes in a prior by [2.1](02-01-averages-and-precision.md).
- **Forward:** Watching such a trial as it runs, and stopping early, is [6.4](06-04-trials-that-learn.md).
- **Sideways:** [`econometrics` 2.7](../../econometrics/lessons/02-07-multiple-testing-specification-search.md) treats the twenty-pages problem with corrections to p-values. [`reinforcement-learning` 4.4](../../reinforcement-learning/lessons/04-04-bandits-and-principled-exploration.md) sends more visitors to the page that seems better while the test is still running.
