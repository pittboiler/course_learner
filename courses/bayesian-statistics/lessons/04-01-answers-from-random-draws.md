# Bayesian Statistics · Lesson 4.1: Answers from random draws

> ⏱ ~15 min · Module 4: Computing a posterior · Builds on: [1.4 Predicting the next one](01-04-predicting-the-next-one.md), [2.4 Comparing two groups](02-04-comparing-two-groups.md) · Unlocks: [4.2 The Metropolis algorithm](04-02-the-metropolis-algorithm.md)

## Why this matters

So far the answers came from formulas, or from a grid with one or two unknowns. Real models have hundreds. The eight schools have ten, and a grid with only 20 values for each would need ten trillion points. For two centuries this was where Bayesian statistics stopped. It had a theory for everything and could compute almost nothing. The way out came from a simple observation, first used for weapons physics at Los Alamos in the 1940s: you do not need the whole surface. You need a pile of fair samples from it.

## The idea

Suppose somebody hands you 1,000 values drawn from the posterior. You have never seen its formula. What can you find out?

Everything. The average of the draws is the posterior mean. Sort them, and the 25th and 975th mark a 95 percent interval. To find the probability that the drug halves the death rate, count the draws in which it does. For a prediction, simulate one new patient from each draw. No integral is needed for any of it. You count.

This is [**Monte Carlo**](../reference.md#monte-carlo). Its error does not care how many unknowns there are. It depends only on how many draws you have.

## The formal version

Let $\theta^{(1)}, \ldots, \theta^{(M)}$ be independent draws from $p(\theta \mid y)$. For any function $g$,

$$\boxed{\ E[g(\theta) \mid y] \;\approx\; \frac1M\sum_{m=1}^M g\big(\theta^{(m)}\big), \qquad \text{with error about } \frac{\text{sd}(g)}{\sqrt M}\ }$$

*In words:* average over the draws. The error shrinks with the square root of their number, and the dimension of $\theta$ does not appear.

For a probability, $g$ is 1 or 0, and the [**Monte Carlo error**](../reference.md#monte-carlo-error) is $\sqrt{p(1-p)/M}$. This is the error of the *computation*. It has nothing to do with the uncertainty about $\theta$, which is the spread of the draws and does not shrink.

**Drawing from the wrong curve.** Suppose that you can draw from $q$ but want $p$. Give each draw the weight $w_m = p(\theta^{(m)})/q(\theta^{(m)})$ and use the weighted average. This is [**importance sampling**](../reference.md#importance-sampling), and constants in $p$ and $q$ cancel when you divide by $\sum w_m$. The number of draws it is worth is about

$$M_{\text{eff}} = \frac{\left(\sum w_m\right)^2}{\sum w_m^2}.$$

*In words:* if a few draws carry most of the weight, you have only those few.

## Picture

![The estimate of a probability as the number of draws grows from 10 to 10,000, for four separate runs. All four wander widely at first, and close in on 0.859 inside a funnel-shaped band that narrows with the square root of the number of draws.](assets/04-01-fig1.svg)

## Worked examples

**Example 1: does streptomycin halve the death rate?** [2.4](02-04-comparing-two-groups.md) gave posteriors $\text{Beta}(5, 52)$ and $\text{Beta}(15, 39)$. The ratio of two beta variables has no friendly formula. Draw from both, divide, and count how often the ratio is below $\frac12$:

| Draws | Estimate | Monte Carlo error |
|---|---|---|
| 100 | 0.89 | 0.03 |
| 1,000 | 0.845 | 0.011 |
| 10,000 | 0.858 | 0.003 |
| 1,000,000 | 0.8589 | 0.0003 |

A thousand draws settle the question for any practical purpose. A million give more digits than the data deserve.

**Example 2 (why you'd care): a second opinion for free.** You have 10,000 draws made with the flat prior. A colleague prefers the prior $\text{Beta}(3, 12)$. There is no need to start again. Weight each draw by the ratio of the priors, $\theta^2(1-\theta)^{11}$. The weighted mean for the streptomycin group comes to $0.101$. The exact answer is $7/70 = 0.100$. The weights are worth about 8,900 draws out of 10,000, so little was lost.

This fails when the two curves live in different places. Draw 100,000 values from $N(0, 1)$ and weight them for $N(4, 1)$. In one try the effective number was *nine*, and the estimate came out at $3.65$, not 4. Other tries give 3, or 20, or 60. In many dimensions two curves are almost always in different places. That is why the rest of this module needs a better idea.

## Watch out

- **You might think** more draws make the conclusion more certain. They make the *computation* more exact. The width of the interval for $\theta$ is set by the data.
- **You might think** you need draws by the hundred thousand. To report 0.86 rather than 0.85, a few thousand good ones do. For the far tails you need more: with 1,000 draws, only 25 lie beyond the 97.5 percent point.
- **You might think** a Monte Carlo answer is less honest than a formula. A formula for a simplified problem has an error too. It is only harder to see.

## One-liner

> With enough fair draws from the posterior, every question about it becomes counting.

## Problems

**P1 (🟢)** In 4,000 independent draws, $\theta_B > \theta_A$ holds in 3,400. Give the probability and its Monte Carlo error. How many draws would bring the error down to $0.001$? Would you bother?

**P2 (🟡)** (a) You have draws of $\theta_A$ and $\theta_B$ (success rates). Describe how to get the posterior of $\theta_B - \theta_A$, the probability that B is at least two points better, and a prediction for the number of successes among the next 50 patients on B. (b) Four draws $0.1, 0.2, 0.3, 0.4$ have weights $0.5, 1, 1.5, 1$. Find the weighted mean and the effective number of draws. (c) What is the effective number if the weights are $10, 0.1, 0.1, 0.1$?

**P3 (🔴, optional)** Why is space so empty in many dimensions? Throw points at random into the cube $[-1, 1]^d$ and keep those inside the ball of radius 1. The ball fills $78.5$ percent of the square, $16.4$ percent of the cube in 5 dimensions, $0.25$ percent in 10, and $2.5\times10^{-8}$ in 20. (a) How many points must you throw to get 100 in the ball, for $d = 10$ and $d = 20$? (b) What does this say about drawing blindly and keeping the draws that fit the data? (c) The Monte Carlo error formula has no $d$ in it. Why is that no contradiction?

<details>
<summary>Solutions</summary>

**P1.** $0.85$, error $\sqrt{0.85\times0.15/4000} = 0.006$. For $0.001$: $0.1275/10^{-6} \approx 128{,}000$ draws. No decision turns on the third decimal.

**P2.** (a) Subtract the draws in pairs, and count how many differences exceed $0.02$. For the prediction, take each draw of $\theta_B$ and draw a binomial number with 50 tries and that rate. (b) $(0.05 + 0.2 + 0.45 + 0.4)/4 = 0.275$. Effective number: $16/(0.25 + 1 + 2.25 + 1) = 3.6$. (c) $10.3^2/100.03 = 1.06$: a single draw in effect.

**P3.** (a) About 40,000, and 4 billion. (b) Blind drawing never finds the small region where the posterior lives. (c) The formula says how good *fair draws* are. In many dimensions the hard part is getting them.

</details>

## Flashback

**From [3.5](03-05-combining-studies.md):** Log odds ratios from trials average $-0.3$ with standard error $0.1$, and the trials differ by $\tau = 0.2$. Give a 95 percent range for the log odds ratio of a new trial.

<details>
<summary>Solution</summary>

Standard deviation $\sqrt{0.01 + 0.04} = 0.22$: from $-0.74$ to $0.14$.

</details>

## Connections

- **Backward:** Simulating a new outcome from each draw is the posterior predictive distribution of [1.4](01-04-predicting-the-next-one.md).
- **Forward:** [4.2](04-02-the-metropolis-algorithm.md) shows how to get fair draws when all you have is the formula for prior times likelihood.
- **Sideways:** The $1/\sqrt M$ law is the law of large numbers with a rate: [`prob-stat-refresher` 3.2](../../prob-stat-refresher/lessons/03-02-sums-and-law-of-large-numbers.md).
