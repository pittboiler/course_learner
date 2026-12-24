# Bayesian Statistics · Lesson 5.6: Unknown curves

> ⏱ ~15 min · Module 5: Regression models · Builds on: [5.1 Regression with priors](05-01-regression-with-priors.md), [2.1 Averages and precision](02-01-averages-and-precision.md), [`linalg-refresher` 5.1](../../linalg-refresher/lessons/05-01-spectral-theorem-quadratic-forms.md) · Unlocks: [6.2 Comparing models](06-02-comparing-models.md)

## Why this matters

The coal-mine model of [4.3](04-03-gibbs-sampling.md) had a single step in it, because we wrote one down. Perhaps the rate slid down over fifteen years. Perhaps it rose again in the 1930s. You would like to say "some smooth curve" and let the data draw it. But a prior over *curves* sounds impossible: a curve is infinitely many numbers. It turns out to need no more than a table of correlations and the normal distribution. One of its roots lies in the work of a mining engineer in South Africa, Danie Krige, who wanted to know how much gold lies between two drill holes.

## The idea

Points that are close in $x$ should have similar $y$. That is what "smooth" means. So say it with a correlation: the values of the curve at two nearby places are strongly correlated, and at two distant places hardly at all.

Then use what you know about normal variables. When two are correlated, seeing one tells you about the other. Every data point pulls the curve toward itself, strongly nearby and weakly far away. Far from all data the curve goes back to the prior, and its uncertainty opens up again.

There are no slopes to estimate and no formula for the curve. There is only a rule for how much one place says about another.

## The formal version

A [**Gaussian process**](../reference.md#gaussian-process) is a prior for a function $f$: its values at any set of points are jointly normal, with mean 0 (after subtracting an average) and covariance

$$\text{Cov}\big(f(x), f(x')\big) = k(x, x') = s^2\exp\!\left(-\frac{(x - x')^2}{2\ell^2}\right).$$

*In words:* $s$ is how far the curve strays from its average, and the [**length scale**](../reference.md#length-scale) $\ell$ sets how fast the tie between two places fades with distance: the correlation is $0.61$ at a distance of $\ell$, $0.14$ at $2\ell$ and $0.01$ at $3\ell$. The function $k$ is called the *kernel*.

Observe $y_i = f(x_i) + \text{noise}$ with noise variance $\sigma^2$. Let $K$ be the table of $k(x_i, x_j)$, and $k_\star$ the list of $k(x_\star, x_i)$ for a new place $x_\star$. Then $f(x_\star)$ has a normal posterior with

$$\boxed{\ \text{mean} = k_\star^\top (K + \sigma^2 I)^{-1}y, \qquad \text{variance} = s^2 - k_\star^\top(K + \sigma^2 I)^{-1}k_\star\ }$$

*In words:* the guess is a weighted sum of the data, with weights given by closeness. The doubt is the prior doubt, minus what the nearby data have explained. Notice that the variance does not contain $y$. It depends only on *where* you looked.

**The remaining unknowns** $s$, $\ell$ and $\sigma$ get priors and are learned like any others. With $n$ points the inverse costs about $n^3$ operations, so beyond some thousands of points you need approximations.

## Picture

![Disasters in coal mines per year as gray bars with a smooth curve through them. The curve is near 3 until 1880, falls to about 1 by 1900, rises a little around 1940 and falls again, inside a band that is widest at the start. A dashed step function shows the earlier model.](assets/05-06-fig1.svg)

## Worked examples

**Example 1: two exact points.** Take $s = \ell = 1$ and no noise. You know $f(0) = 1$ and $f(2) = -1$. The kernel gives $k = 0.61$ at distance 1, $0.14$ at distance 2 and $0.011$ at distance 3. The posterior at four places:

| $x_\star$ | Weights | Mean | Standard deviation |
|---|---|---|---|
| 0.5 | 0.85, 0.21 | 0.65 | 0.42 |
| 1 | 0.53, 0.53 | 0 | 0.59 |
| 3 | −0.07, 0.62 | −0.69 | 0.79 |
| 5 | 0.00, 0.01 | −0.01 | 1.00 |

At the data the doubt is zero. Halfway it is $0.59$. At 5 the points have nothing left to say, and you are back at the prior.

**Example 2 (why you'd care): the mines again.** Let the log of the yearly rate be a Gaussian process, with Poisson counts. (The outcome is not normal, so a Laplace approximation was used.) The data prefer length scales between about 8 and 32 years. Averaged over them, the rate comes out as

| Year | 1870 | 1880 | 1890 | 1900 | 1920 | 1940 |
|---|---|---|---|---|---|---|
| Rate | 3.5 | 3.1 | 1.9 | 1.1 | 0.85 | 1.3 |

For 1890 the interval runs from $1.3$ to $2.6$. The slide takes about twenty years. The step model said "1891, give or take five years". Both use the same data and both look convincing. Is there evidence for one against the other? That is the first question of the next module.

## Watch out

- **You might think** that a method without a formula has no assumptions. The kernel *is* the assumption. This one says that the curve is very smooth, that it behaves alike everywhere, and that it returns to its average when data run out. A sudden break violates the first, and a trend the last.
- **You might think** it can forecast. A few length scales past the last point it says "average, plus or minus the prior". For a trend or a season, build them into the kernel or the mean.
- **You might think** the band covers all your doubt. With $\ell$ fixed at its best value it is too narrow. Average over $\ell$, especially with few points.

## One-liner

> Say how much one place tells you about another, and the normal distribution will draw the curve and the doubt around it.

## Problems

**P1 (🟢)** With $s = \ell = 1$ and no noise, you see one point, $f(0) = 3$. Give the mean and standard deviation of $f(1)$ and $f(3)$. ($k(1) = 0.61$, $k(3) = 0.011$)

**P2 (🟡)** (a) You see one *noisy* point $y = 2$ at $x = 0$, with $\sigma = 1$ and $s = 1$. Find the mean and variance of $f(0)$. Which formula from Module 2 is this? (b) What does the curve look like if $\ell$ is chosen much too small? Much too large? (c) You may place one more drill hole between $x = 0$ and $x = 10$, with holes already at 0, 1, 2 and 10, and $\ell = 1$. Where, and do you need to know the results of the first four?

**P3 (🔴, optional)** (a) For two jointly normal variables with means 0, variances $s^2$ and covariance $k$, the mean of the first given the second is $\frac{k}{s^2}$ times the second. Show that the boxed formula gives this for one noise-free point. (b) Take the regression $f(x) = \beta x$ with $\beta \sim N(0, 1)$. Show that $f$ is a Gaussian process, with $k(x, x') = x x'$. (c) So Bayesian linear regression is a Gaussian process with this kernel. What does the kernel say about how sure you are far from zero?

<details>
<summary>Solutions</summary>

**P1.** $f(1)$: mean $0.61\times3 = 1.8$, standard deviation $\sqrt{1 - 0.37} = 0.80$. $f(3)$: mean $0.03$, standard deviation $1.00$.

**P2.** (a) $K + \sigma^2 = 2$: mean $2/2 = 1$, variance $1 - \frac12 = \frac12$. It is the precision weighting of [2.1](02-01-averages-and-precision.md) with prior $N(0, 1)$. (b) Too small: it jumps to each point and falls back to the average in between. Too large: almost a straight line that ignores what the data show. (c) Around 6, in the middle of the gap from 2 to 10. No: the variance does not depend on the results.

**P3.** (a) $k_\star = k$, $K = s^2$, $\sigma = 0$: mean $= k\,y/s^2$. (b) Any set of values $\beta x_1, \beta x_2, \ldots$ is a multiple of one normal variable, so jointly normal. $\text{Cov}(\beta x, \beta x') = xx'\,\text{Var}(\beta) = xx'$. (c) The variance is $x^2$: the prior doubt grows without limit as you leave zero, as it should for a line of unknown slope.

</details>

## Flashback

**From [5.5](05-05-missing-values.md):** Four filled-in data sets give estimates 5, 7, 6 and 6, each with squared standard error $0.5$. Combine them.

<details>
<summary>Solution</summary>

Mean 6, $D = 2/3$, $T = 0.5 + 1.25\times0.67 = 1.33$, standard error $1.15$.

</details>

## Connections

- **Backward:** Conditioning one normal variable on another is [2.1](02-01-averages-and-precision.md) in matrix form, and shrinkage toward neighbors is [5.3](05-03-regression-in-groups.md) without borders between groups.
- **Forward:** [6.2](06-02-comparing-models.md) weighs the step against the curve.
- **Sideways:** [`time-series` 3.1](../../time-series/lessons/03-01-regression-when-errors-remember.md) uses correlations that fade with distance in time. The function $k$ is the kernel of [`statistical-learning` 4.1](../../statistical-learning/lessons/04-01-feature-maps-and-the-kernel-trick.md), used there to draw borders between classes.
