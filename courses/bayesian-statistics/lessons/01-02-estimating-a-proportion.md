# Bayesian Statistics · Lesson 1.2: Estimating a proportion

> ⏱ ~15 min · Module 1: Learning from data · Builds on: [1.1 Updating a belief](01-01-updating-a-belief.md), [`prob-stat-refresher` 2.3](../../prob-stat-refresher/lessons/02-03-continuous-distributions.md) · Unlocks: [1.3 Reading a posterior](01-03-reading-a-posterior.md), [1.4 Predicting the next one](01-04-predicting-the-next-one.md), [2.4 Comparing two groups](02-04-comparing-two-groups.md)

## Why this matters

In December 2020 the results of a trial of a Covid vaccine were published: 95 percent effective, with a range of 90.3 to 97.6. Those numbers came from the model in this lesson, and you can reproduce them on a calculator that knows one curve. The trial had 170 cases of illness. Eight were among the vaccinated and 162 among those given salt water. The unknown was a single proportion: of the people who fall ill, what share had been vaccinated?

## The idea

An unknown proportion can be anything between 0 and 1. So your belief is not three bars but a curve over that range, high where you think the truth lies.

Now see some successes and failures. A proportion of 0.7 predicts seven successes in ten quite well, and 0.2 predicts them badly. Multiply the curve by that prediction at every point, and rescale.

There is a family of curves for which this is effortless. If your belief has the shape "I have seen $a$ successes and $b$ failures", then seeing more just adds to the counts. The prior behaves like data you already had.

## The formal version

Let $\theta$ be the unknown proportion. The [**beta distribution**](../reference.md#beta-distribution) $\text{Beta}(a, b)$ has density

$$p(\theta) \propto \theta^{\,a-1}(1 - \theta)^{\,b-1}, \qquad 0 < \theta < 1,$$

$$\text{mean } m = \frac{a}{a+b}, \qquad \text{variance } \frac{m(1-m)}{a+b+1}.$$

*In words:* $a/(a+b)$ says where the curve is centered, and $a + b$ says how narrow it is. $\text{Beta}(1,1)$ is flat.

Now observe $s$ successes and $f$ failures. The likelihood is $\theta^s(1-\theta)^f$ times a constant. Multiply:

$$\theta^{\,a-1}(1-\theta)^{\,b-1}\times\theta^{\,s}(1-\theta)^{\,f} = \theta^{\,a+s-1}(1-\theta)^{\,b+f-1}.$$

That is another beta curve:

$$\boxed{\ \text{Beta}(a, b) \text{ prior} \;+\; s \text{ successes}, f \text{ failures} \;\Rightarrow\; \text{Beta}(a + s,\; b + f)\ }$$

*In words:* add the successes to $a$ and the failures to $b$. A prior that keeps its shape under updating like this is called [**conjugate**](../reference.md#conjugate-prior).

**The posterior mean is a compromise.** With $n = s + f$,

$$\frac{a+s}{a+b+n} = w\,\frac{a}{a+b} + (1-w)\,\frac{s}{n}, \qquad w = \frac{a+b}{a+b+n}.$$

*In words:* it lies between the prior mean and the observed share, and the prior gets weight as if it were $a + b$ earlier observations. We call $a+b$ the [prior sample size](../reference.md#prior-sample-size).

## Picture

![Three curves over the proportion from 0 to 1. The prior Beta(2,2) is a low arch centered at 0.5. The likelihood of 7 successes in 10 peaks at 0.7. The posterior Beta(9,5) lies between them, peaking near 0.67, and is the tallest.](assets/01-02-fig1.svg)

## Worked examples

**Example 1.** Seven successes in ten tries, with three different priors:

| Prior | Weight of prior | Posterior | Mean | Standard deviation |
|---|---|---|---|---|
| Beta(1, 1) | 2/12 | Beta(8, 4) | 0.67 | 0.13 |
| Beta(2, 2) | 4/14 | Beta(9, 5) | 0.64 | 0.12 |
| Beta(20, 20) | 40/50 | Beta(27, 23) | 0.54 | 0.07 |

Ten observations do not move someone who feels they have already seen forty. A hundred would: with 70 out of 100 the second prior gives Beta(72, 32), mean 0.69, and the third gives Beta(90, 50), mean 0.64.

**Example 2 (why you'd care): the vaccine trial.** Let $\theta$ be the chance that a case comes from the vaccine group. The two groups were almost equal in size and watched for almost equal time. If the vaccine did nothing, $\theta = 0.5$. If it cuts the risk to a fraction $1 - \text{VE}$, where VE is the vaccine's efficacy, then

$$\theta = \frac{1 - \text{VE}}{2 - \text{VE}}, \qquad \text{VE} = 1 - \frac{\theta}{1 - \theta}.$$

The company's plan, written before the results, used the prior $\text{Beta}(0.700102, 1)$. That looks strange until you compute its mean, $0.4118$, which corresponds to an efficacy of 30 percent, the least that would have counted as success. It is worth fewer than two cases of data.

Then 8 cases came from the vaccine group and 162 from the other:

$$\text{Beta}(0.7 + 8,\ 1 + 162) = \text{Beta}(8.7,\ 163).$$

The mean is $8.7/171.7 = 0.051$, and 95 percent of the curve lies between $0.023$ and $0.088$. Turn the ends into efficacy: $1 - 0.023/0.977 = 0.976$ and $1 - 0.088/0.912 = 0.904$. After a tiny correction for the slightly unequal watching time, that is the published range of 90.3 to 97.6 percent.

## Watch out

- **You might think** Beta(0.7, 1) expresses a belief that the vaccine works 30 percent. It is so weak that it expresses almost nothing. It allows for a vaccine that works perfectly and for one that does great harm. A prior's center and its strength are separate choices.
- **You might think** the prior must be a beta curve because the arithmetic is easy. It need not be. If your belief has two humps, use one with two humps and do the multiplication on a grid of points. Conjugacy is a convenience, and Module 4 does without it.
- **You might think** order matters: early successes, then failures. In this model only the counts matter. If the proportion was drifting over time, the counts would hide it.

## One-liner

> For a proportion, a prior is a number of successes and failures you feel you have already seen; add the real ones to it.

## Problems

**P1 (🟢)** Your prior for a proportion is Beta(3, 7). You then see 12 successes in 20 tries. Give the posterior, its mean and the weight of the prior. Check that the mean is the weighted average of the two shares.

**P2 (🟡)** (a) An engineer says "about 80 percent of these welds pass, and I'd trust that as much as ten test welds". Write her prior. She then sees 3 passes in 10. What is her new mean? (b) Would it change anything if the ten results had come in two batches, 3 of 5 and then 0 of 5? What might that pattern make you doubt? (c) In a trial with equal groups, 5 cases came from the vaccine group and 45 from the other. With the prior Beta(0.7, 1), estimate VE at the posterior mean of $\theta$.

**P3 (🔴, optional)** (a) Derive the weighted-average formula for the posterior mean. (b) How large must $n$ be before a prior with $a + b = 4$ has weight of 5 percent or less? (c) Two people start from Beta(1, 1) and Beta(20, 20). Show that after the same $n$ observations their means differ by less than $\frac{19}{n+40}$, and say what that means for arguments about priors.

<details>
<summary>Solutions</summary>

**P1.** Beta(15, 15), mean $0.5$. The prior weight is $10/30 = \frac13$, and $\frac13(0.3) + \frac23(0.6) = 0.5$.

**P2.** (a) Mean 0.8 and $a + b = 10$: Beta(8, 2). After 3 passes and 7 failures it is Beta(11, 9), mean $0.55$. (b) No, the posterior is the same. But three passes in the first five and none in the next five suggest that something changed, and the model assumes one fixed proportion. (c) Beta(5.7, 46) has mean $5.7/51.7 = 0.110$, so $\text{VE} = 1 - 0.110/0.890 = 0.88$.

**P3.** (a) $\frac{a+s}{a+b+n} = \frac{a+b}{a+b+n}\cdot\frac{a}{a+b} + \frac{n}{a+b+n}\cdot\frac sn$. (b) $4/(4+n) \le 0.05$ gives $n \ge 76$. (c) The first mean is $\frac{1+s}{2+n}$ and the second $\frac{20+s}{40+n}$. Their difference is $\frac{(1+s)(40+n) - (20+s)(2+n)}{(2+n)(40+n)} = \frac{38s - 19n}{(2+n)(40+n)}$. Since $s$ lies between 0 and $n$, its size is at most $\frac{19n}{(2+n)(40+n)} < \frac{19}{n+40}$. Disagreement about the prior fades like $1/n$. If two sensible people still disagree about a proportion like this one after a lot of data, they disagree about the model.

</details>

## Connections

- **Backward:** This is [1.1](01-01-updating-a-belief.md) with a curve in place of a table.
- **Forward:** [1.3](01-03-reading-a-posterior.md) turns the curve into a sentence you can report, and [2.4](02-04-comparing-two-groups.md) puts two such curves side by side.
- **Sideways:** [`epistemology` 5.4](../../epistemology/lessons/05-04-the-problem-of-priors.md) proves how fast two beta priors come together. [`reinforcement-learning` 4.4](../../reinforcement-learning/lessons/04-04-bandits-and-principled-exploration.md) uses the same counts to decide which option to try next.
