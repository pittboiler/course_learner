# Bayesian Statistics · Lesson 2.2: When the spread is unknown

> ⏱ ~15 min · Module 2: The standard models · Builds on: [2.1 Averages and precision](02-01-averages-and-precision.md), [`prob-stat-refresher` 4.4](../../prob-stat-refresher/lessons/04-04-sampling-distributions-t-and-chi-square.md) · Unlocks: [2.4 Comparing two groups](02-04-comparing-two-groups.md), [5.1 Regression with priors](05-01-regression-with-priors.md), [6.1 Does the model fit?](06-01-does-the-model-fit.md)

## Why this matters

In 1882 Simon Newcomb timed light across the Potomac 66 times. Sixty-four of his readings agree nicely. Two do not, and one of those is absurd: it says that the light took less time than any other reading by a wide margin. Should he drop it? Newcomb worried about it and so has every statistics class since. The normal model cannot help, because it believes every reading equally. This lesson fixes two things that [2.1](02-01-averages-and-precision.md) took for granted: that you know how noisy the readings are, and that the noise is well behaved.

## The idea

You rarely know the noise. You guess it from how much the readings differ from one another. With five readings that guess is poor, so your interval for the mean should be wider than the one you would give if you knew.

How much wider? Average over your doubt. For each possible noise level the mean has a normal curve, narrow or wide. Mix all of those curves, weighted by how believable each noise level is. The mix has a normal-looking middle and heavier tails. It is Student's $t$.

The same heavy-tailed curve solves the second problem. If you say that single *readings* follow a $t$ curve, then a wild one is a thing that sometimes happens, and it stops dragging the mean around.

## The formal version

**Two unknowns.** Now $\mu$ and $\sigma$ both have to be learned. Their [**joint posterior**](../reference.md#joint-posterior) $p(\mu, \sigma \mid y)$ is a surface over a plane. We usually care only about $\mu$, so we integrate the other one out:

$$p(\mu \mid y) = \int p(\mu, \sigma \mid y)\,d\sigma.$$

*In words:* add up the belief in this $\mu$ over every noise level that could go with it. This is [**marginalizing**](../reference.md#marginalizing).

**The result.** Take $n$ normal readings with average $\bar y$ and sample standard deviation $s$. With the usual vague prior (flat in $\mu$ and in $\log\sigma$),

$$\boxed{\ \mu \mid y \;\sim\; \bar y + \frac{s}{\sqrt n}\,t_{n-1}\ }$$

*In words:* the same interval as the [classical one](../../prob-stat-refresher/lessons/04-04-sampling-distributions-t-and-chi-square.md), $\bar y \pm t^*\,s/\sqrt n$, and here it means what people think it means. For a 95 percent interval $t^*$ is 2.78 with 5 readings, 2.26 with 10 and close to 2 from 30 on.

**Wild readings.** Replace the normal curve for single readings by a $t$ curve with few degrees of freedom $\nu$:

$$y_i \sim \mu + \sigma\,t_\nu.$$

This is a [**robust model**](../reference.md#robust-model). In the estimate of $\mu$ it gives each reading a weight proportional to $\frac{1}{\nu + z_i^2}$, where $z_i = (y_i - \mu)/\sigma$. *In words:* a reading far out counts for less, and the further out it is the less it counts. There is no formula for the posterior, so it is computed on a grid or by the methods of Module 4.

## Picture

![Newcomb's 66 readings as dots along a line from -44 to 40. Nearly all lie between 16 and 40, with single readings at -2 and -44. Below are three 95 percent intervals for the mean: normal model with all readings, 23.6 to 28.9; normal model without the two, 26.5 to 29.0; t model with all readings, 26.2 to 28.7. A line marks the modern value, 33.](assets/02-02-fig1.svg)

## Worked examples

**Example 1.** Five readings: 4.1, 5.0, 4.6, 5.5, 4.8. The average is $4.8$ and $s = 0.51$, so $s/\sqrt5 = 0.23$. The interval is $4.8 \pm 2.78\times0.23$: from $4.16$ to $5.44$. If you had treated $s$ as the exact noise, you would have said $4.35$ to $5.25$, almost a third too narrow.

The next single reading is less certain still. Its scale is $s\sqrt{1 + \frac15} = 0.56$, for a range of $3.2$ to $6.4$.

**Example 2 (why you'd care): Newcomb's light.** On his scale a reading of 28 means $24{,}828$ billionths of a second. The answers for the mean:

| Model | Mean | 95% interval |
|---|---|---|
| Normal, all 66 | 26.2 | 23.6 to 28.9 |
| Normal, without $-44$ and $-2$ | 27.8 | 26.5 to 29.0 |
| $t$, all 66, $\nu$ unknown | 27.4 | 26.2 to 28.7 |

Two readings out of 66 moved the first answer by $1.5$ and doubled its width. The $t$ model reaches nearly the same place as deleting them, and nobody had to decide what to delete. Told to estimate $\nu$ as well, it settles somewhere from 1 to 5 (the exact range depends on the prior for $\nu$): these data have heavy tails, and it found that out by itself.

Now the sting. On this scale the modern value is $33.0$. It lies outside *all three* intervals. Newcomb's readings were not only noisy. They were off, all of them, by the same kind of amount, and no model of the scatter can see that.

## Watch out

- **You might think** an outlier is a mistake to be deleted. Sometimes it is a typing error. Sometimes it is the discovery. A robust model lets you keep it, limits its pull, and leaves it in plain sight to be explained.
- **You might think** the interval covers all of your doubt. It covers the doubt that shows up as disagreement between readings. An error that every reading shares is invisible from the inside. Add it from outside knowledge.
- **You might think** a robust model is always safer. If the outcome that matters *is* the rare huge one, as with floods or insurance claims, a model that plays it down answers the wrong question.

## One-liner

> When you do not know the noise, average over it and get heavier tails; when readings can go wild, say so in the model.

## Problems

**P1 (🟢)** Nine readings average 50 with $s = 6$. Give the 95 percent interval for the mean ($t^* = 2.31$ for 8 degrees of freedom). A rival says the mean is 46. How many units of $s/\sqrt n$ away is that? The area beyond it is 4 percent. State the probability that the mean is above 46.

**P2 (🟡)** (a) A $t$ model with $\nu = 3$ gives weights proportional to $\frac{1}{3 + z^2}$. Compared with a reading at $z = 0$, how much do readings at $z = 1$, $3$ and $14$ count? (b) In which situation would you still delete a reading? (c) Newcomb's interval misses the modern value by about 4 units. Name two kinds of error that would do this, and say why taking 660 readings would have made his published interval *more* misleading.

**P3 (🔴, optional)** Mixing normals makes heavy tails. Suppose $\sigma$ is 1 or 3, each with probability $\frac12$, and $x \sim N(0, \sigma^2)$. (a) Find the variance of $x$. (b) Find $P(|x| > 4)$. (For a standard normal, $P(|z| > 4) = 0.00006$ and $P(|z| > 1.33) = 0.182$.) (c) Compare with a single normal of the same variance, for which it is $0.074$. Where does the extra come from?

<details>
<summary>Solutions</summary>

**P1.** $50 \pm 2.31\times2$: $45.4$ to $54.6$. 46 is $2$ units away. $P(\mu > 46) = 0.96$.

**P2.** (a) $\frac34$, $\frac{3}{12} = \frac14$ and $\frac{3}{199} = 0.015$. (b) When you know what went wrong: a lamp failed, a digit was dropped. The reason to delete is the cause and not the value. (c) A wrong distance between the mirrors, a clock that runs fast, a constant delay in the apparatus. With ten times the readings the interval would be about a third as wide and still centered on the wrong value: more certain and no less wrong.

**P3.** (a) $\frac12(1) + \frac12(9) = 5$. (b) $\frac12(0.00006) + \frac12(0.182) = 0.091$. (c) About a quarter more than $0.074$. Nearly all of it comes from the half of the cases in which $\sigma = 3$. Not knowing the spread puts more into the middle *and* the tails.

</details>

## Flashback

**From [2.1](02-01-averages-and-precision.md):** Your prior is $20 \pm 3$, and a reading of 26 has $\sigma = 2$. Find the posterior and the standard deviation of the next reading.

<details>
<summary>Solution</summary>

Precisions $0.111$ and $0.25$: mean $(2.22 + 6.5)/0.361 = 24.2$, standard deviation $1.66$. Next reading: $\sqrt{2.77 + 4} = 2.6$.

</details>

## Connections

- **Backward:** The known-noise case is [2.1](02-01-averages-and-precision.md), and the $t$ curve is built from normals in [`prob-stat-refresher` 4.4](../../prob-stat-refresher/lessons/04-04-sampling-distributions-t-and-chi-square.md).
- **Forward:** [6.1](06-01-does-the-model-fit.md) shows how a check of the model would have flagged the $-44$ at once.
- **Sideways:** Much of the fat tail in share prices comes from this kind of mixing, with a spread that changes from week to week: [`time-series` 5.1](../../time-series/lessons/05-01-volatility-comes-in-clusters.md).
