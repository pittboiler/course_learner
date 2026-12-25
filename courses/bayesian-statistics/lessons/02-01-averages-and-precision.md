# Bayesian Statistics · Lesson 2.1: Averages and precision

> ⏱ ~15 min · Module 2: The standard models · Builds on: [1.2 Estimating a proportion](01-02-estimating-a-proportion.md), [1.5 Where priors come from](01-05-where-priors-come-from.md) · Unlocks: [2.2 When the spread is unknown](02-02-when-the-spread-is-unknown.md), [3.2 Partial pooling](03-02-partial-pooling.md)

## Why this matters

In 2007 a claim went around the newspapers: beautiful people have more daughters. In a survey of 3,000 Americans, the best-looking parents were 8 percentage points more likely to have a girl than everyone else. The gap was statistically significant. Two statisticians, Andrew Gelman and David Weakliem, pointed out something the newspapers missed. A century of birth records shows that almost nothing moves the share of girls by even one point. An 8-point effect would be stranger than the survey. This lesson gives the rule that weighs a noisy new number against solid old knowledge.

## The idea

You have two measurements of the same thing, and one instrument is better. You would not split the difference. You would lean toward the better one.

A prior is a measurement too. It has a value and an uncertainty, like any other. So combining a prior with data is the same as combining two instruments. Each gets a weight for how sharp it is.

"Sharp" has an exact meaning here: one over the variance. Double the standard deviation and the weight falls to a quarter.

## The formal version

Let $\theta$ be an unknown quantity. Your prior is normal with mean $m_0$ and standard deviation $s_0$. A measurement $y$ is normal around $\theta$ with known standard deviation $\sigma$. The [**precision**](../reference.md#precision) of a source is $1/\text{variance}$. The posterior is again normal, with

$$\boxed{\ \frac{1}{s_1^2} = \frac{1}{s_0^2} + \frac{1}{\sigma^2}, \qquad m_1 = \frac{m_0/s_0^2 + y/\sigma^2}{1/s_0^2 + 1/\sigma^2}\ }$$

*In words:* precisions add, and the new mean is the average of the two sources weighted by precision. This is the [normal model with known noise](../reference.md#normal-normal-model).

**Why.** Multiplying two normal curves adds their exponents, $-\frac{(\theta - m_0)^2}{2s_0^2} - \frac{(y - \theta)^2}{2\sigma^2}$. A sum of two parabolas in $\theta$ is a parabola. Its curvature is the sum of the curvatures, and its peak is where the two slopes balance. (P3 does the algebra.)

**Many readings.** The average $\bar y$ of $n$ independent readings acts like one reading with variance $\sigma^2/n$. Put $\sigma^2/n$ in place of $\sigma^2$ in the formula.

**The next reading** has two sources of doubt, so it is normal with mean $m_1$ and variance $s_1^2 + \sigma^2$.

## Picture

![Three bell curves for a weight in kilograms. The prior is centered at 70 and is wide. The measurement is centered at 73 and is narrower. The posterior is centered at 72.4, closer to the measurement, and is the narrowest.](assets/02-01-fig1.svg)

## Worked examples

**Example 1.** You believe a parcel weighs 70 kg, give or take 2. A scale that is good to 1 kg says 73. The precisions are $\frac14$ and $1$:

$$m_1 = \frac{0.25\times70 + 1\times73}{1.25} = 72.4, \qquad s_1 = \frac{1}{\sqrt{1.25}} = 0.89.$$

The scale gets 80 percent of the weight. The next reading on the same scale should fall around 72.4 with standard deviation $\sqrt{0.8 + 1} = 1.34$.

**Example 2 (why you'd care): beautiful parents.** The 8-point gap has a standard error of about 3.3. The authors of the critique put real effects on the sex ratio at below 1 point. Take a prior centered on zero with standard deviation $0.5$. The precisions are $4$ for the prior and $0.092$ for the survey:

$$m_1 = \frac{0.092\times8}{4.092} = 0.18, \qquad s_1 = 0.49.$$

The best guess is a fifth of a point, and the chance that the effect is positive at all is $0.64$. Before the survey it was $0.5$. The survey was nearly worthless, and this was knowable before anyone was asked a question: its standard error was several times larger than any plausible effect.

There was more. The 8 came from one comparison out of several possible ones. A line fitted through all of the attractiveness scores gave $4.7$ points with a standard error of $4.3$. That moves the best guess to $0.06$.

## Watch out

- **You might think** that when prior and data clash, the posterior gets wider. In this model it does not. A prior of $10 \pm 1$ and a reading of $20 \pm 1$ give $15 \pm 0.7$: surer than ever about a value that neither source believes. Such a clash means that one of them is wrong about its own accuracy. Look for the mistake before you average. [2.2](02-02-when-the-spread-is-unknown.md) has a model that does better.
- **You might think** 100 readings are ten times as good as one. That holds for independent errors. If the scale reads 2 kg heavy, all 100 readings do. Averaging removes noise and keeps bias.
- **You might think** a prior centered on zero stacks the deck. It says that effects are usually small, in either direction. If the survey had been large enough for a standard error of $0.1$, that prior would have had almost no say.

## One-liner

> A prior is one more measurement: add the precisions, and weight each source by how sharp it is.

## Problems

**P1 (🟢)** Your prior for a mean is $40 \pm 10$. Nine readings with $\sigma = 6$ average 52. Find the posterior mean and standard deviation. What share of the weight does the prior have?

**P2 (🟡)** (a) A patient's temperature is probably $37.0 \pm 0.4$. An ear thermometer good to $0.3$ reads $38.2$. Update. (b) The same thermometer then reads $37.9$. Update again. (c) What single assumption about the two readings did (b) need, and how might it fail? (d) In the survey, 3,000 people gave a standard error of $4.3$. How many would give a standard error of $0.5$?

**P3 (🔴, optional)** (a) Derive the posterior mean by setting the derivative of the exponent to zero, and the variance from the second derivative. (b) Show that $s_1$ is smaller than both $s_0$ and $\sigma$, whatever $y$ is. (c) Show that $m_1 = m_0 + K(y - m_0)$ with $K = s_0^2/(s_0^2 + \sigma^2)$. Read it aloud.

<details>
<summary>Solutions</summary>

**P1.** Precisions: $0.01$ and $9/36 = 0.25$. $m_1 = (0.4 + 13)/0.26 = 51.5$, $s_1 = 1/\sqrt{0.26} = 1.96$. The prior has $0.01/0.26 = 4$ percent of the weight.

**P2.** (a) Precisions $6.25$ and $11.1$: mean $(231.25 + 424.4)/17.36 = 37.8$, standard deviation $0.24$. (b) Precisions $17.36$ and $11.1$: mean $37.8$, standard deviation $0.19$. (c) That the errors are independent. If the thermometer reads high, or was badly placed both times, the second reading repeats the first one's error. (d) The standard error falls with $\sqrt n$. It must shrink by a factor of $8.6$, so $n$ grows by $74$: about 220,000 people.

**P3.** (a) The derivative is $-\frac{\theta - m_0}{s_0^2} + \frac{y - \theta}{\sigma^2} = 0$, which gives the weighted average. The second derivative is $-(1/s_0^2 + 1/\sigma^2)$, and for a normal curve it equals $-1/\text{variance}$. (b) $1/s_1^2$ is a sum of positive terms, so it exceeds each of them. (c) $m_1 = \frac{m_0\sigma^2 + y\,s_0^2}{s_0^2 + \sigma^2} = m_0 + \frac{s_0^2}{s_0^2+\sigma^2}(y - m_0)$. Move from the old belief toward the reading, by the share of the doubt that is yours.

</details>

## Flashback

**From [1.5](01-05-where-priors-come-from.md):** An expert says "about 20 percent, give or take 8". Find the beta prior. After 6 successes in 14 tries, what is the posterior mean?

<details>
<summary>Solution</summary>

$a + b = 0.16/0.0064 - 1 = 24$, so $\text{Beta}(4.8, 19.2)$. Then $\text{Beta}(10.8, 27.2)$, mean $10.8/38 = 0.28$.

</details>

## Connections

- **Backward:** The compromise between prior and data is the one of [1.2](01-02-estimating-a-proportion.md), with precision in place of the number of observations.
- **Forward:** In [3.2](03-02-partial-pooling.md) the prior is the distribution of other groups like this one.
- **Sideways:** The formula in P3(c) is one step of the Kalman filter ([`time-series` 4.2](../../time-series/lessons/04-02-the-kalman-filter.md)), with the same $K$. It is also the best weighting of two forecasts in [`time-series` 2.6](../../time-series/lessons/02-06-ranges-combinations-and-machine-learning.md). The eye and the hand combine what they report with these same weights: [`psychology` 2.3](../../psychology/lessons/02-03-seeing-is-guessing.md).
