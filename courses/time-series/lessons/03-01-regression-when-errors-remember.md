# Time Series · Lesson 3.1: Regression when errors remember

> ⏱ ~15 min · Module 3: Series that wander · Builds on: [1.2 Autocorrelation and stationarity](01-02-autocorrelation-and-stationarity.md), [1.3 Autoregressions](01-03-autoregressions.md), [`econometrics` 2.4](../../econometrics/lessons/02-04-heteroskedasticity-robust-standard-errors.md) · Unlocks: [3.3 Spurious regression and cointegration](03-03-spurious-regression-and-cointegration.md), [6.3 Local projections](06-03-local-projections.md)

## Why this matters

Take a hundred readings of something whose true average is zero, but where each month resembles the last. Test at the 5 percent level whether the average is zero. The usual $t$-test announces a discovery 53 percent of the time. Nothing is wrong with the test's arithmetic. It believes it has seen a hundred separate pieces of evidence, and it has seen about eleven.

## The idea

The error in a regression coefficient is a weighted average of the errors in the data. If the errors come in runs, positive for a while and then negative for a while, they cancel less than independent ones would. The coefficient itself is usually still right on average. It is just less certain than the computer says.

The remedy is to measure the runs and enlarge the standard error to match. Count how each error lines up with its neighbors one step away, two steps away and so on, and add those overlaps to the variance.

There is a second matter. If a cause works slowly, then "the effect of $x$ on $y$" is not one number. There is an effect now, more next period, and a total. A regression with lags gives all three, if you read it correctly.

## The formal version

In $y_t = a + b\,x_t + u_t$ the error in $\hat b$ is an average of the products $z_t = (x_t - \bar x)\,u_t$. Its variance is governed by the [**long-run variance**](../reference.md#long-run-variance) of $z_t$,

$$\omega = \gamma_0 + 2\sum_{k=1}^{\infty}\gamma_k,$$

where $\gamma_k$ are the autocovariances of $z_t$. This is the factor from [1.2](01-02-autocorrelation-and-stationarity.md) once more. The [**Newey–West**](../reference.md#newey-west) estimate stops at some lag $M$ and gives distant lags less weight, which guarantees that the result is not negative:

$$\boxed{\ \hat\omega = \hat\gamma_0 + 2\sum_{k=1}^{M}\left(1 - \frac{k}{M+1}\right)\hat\gamma_k\ }$$

*In words:* the ordinary variance, plus the overlap between each error and its near neighbors. Standard errors built from it are called **HAC**, for heteroskedasticity and autocorrelation consistent. For a sample mean, the standard error is $\sqrt{\hat\omega/T}$.

**When does it matter?** If $x$ and $u$ are AR(1) with coefficients $\phi_x$ and $\phi_u$, the products have autocorrelation $(\phi_x\phi_u)^k$ and the variance is multiplied by

$$\frac{1 + \phi_x\phi_u}{1 - \phi_x\phi_u}.$$

*In words:* you need memory in *both*. If either one is white noise, the usual formula is fine.

**Effects over time.** In the [**dynamic regression**](../reference.md#distributed-lag)

$$y_t = c + \phi\,y_{t-1} + \beta_0x_t + \beta_1x_{t-1} + u_t$$

a lasting rise of one unit in $x$ has an immediate effect of $\beta_0$ and a [**long-run effect**](../reference.md#long-run-multiplier) of

$$\frac{\beta_0 + \beta_1}{1 - \phi}.$$

(Set $y_t = y_{t-1}$ and $x_t = x_{t-1}$, and solve.)

**One case where the coefficient itself is wrong.** If the equation includes $y_{t-1}$ *and* the errors are autocorrelated, then $y_{t-1}$ contains $u_{t-1}$, which is related to $u_t$. Least squares is then biased, and HAC does not repair it. Add lags until the errors are white noise, and check with [Ljung–Box](../reference.md#ljung-box-test).

## Picture

![Share of false alarms in a nominal 5 percent test against the errors' autoregressive coefficient. The usual formula rises from 5 percent at zero to 53 percent at 0.8 and 67 percent at 0.9. Newey–West with 8 lags starts at 8 percent and stays below 20 percent until 0.8, then reaches about a third at 0.9.](assets/03-01-fig1.svg)

## Worked examples

**Example 1.** A mean is estimated from $T = 100$ readings with $\hat\gamma_0 = 4$, $\hat\gamma_1 = 2$, $\hat\gamma_2 = 1$ and $\hat\gamma_3 = 0.5$. With $M = 3$ the weights are $0.75$, $0.5$ and $0.25$:

$$\hat\omega = 4 + 2(1.5 + 0.5 + 0.125) = 8.25.$$

The standard error is $\sqrt{8.25/100} = 0.29$, against the usual $\sqrt{4/100} = 0.20$. An estimate of 0.5 goes from $t = 2.5$ to $t = 1.7$.

**Example 2 (why you'd care): growth and unemployment.** Regress the change in US unemployment over four quarters on GDP growth over the same four quarters, 1984 to 2019:

$$\text{change in unemployment} = 1.00 - 0.42\times\text{growth}.$$

An extra 1 percent of growth goes with 0.42 points less unemployment. (This is [Okun's law](../../macro-refresher/reference.md#okuns-law).) Successive observations share three of their four quarters, so the errors have an autocorrelation of 0.86 at lag 1 and 0.55 at lag 3. The usual standard error is 0.030. Newey–West with 5 lags gives 0.070, more than twice as large, and lags from 3 to 12 give between 0.064 and 0.073.

The conclusion survives, with $t = 6$ in place of 14. The 95 percent range for the effect widens from $0.36$–$0.48$ to $0.28$–$0.56$. Anyone who wanted to know whether the effect is nearer 0.3 or 0.5 now knows that this regression cannot say.

## Watch out

- **You might think** Newey–West solves the problem. It reduces it. In the picture, with $\phi = 0.8$ and 100 readings, it still gives 19 percent false alarms in place of 53. With strong memory and a short sample, use more lags, wider critical values, or a model of the errors.
- **You might think** $\beta_0$ is "the effect of $x$". It is the effect in the first period. In a slow system it may be a small part of the total.
- **You might think** autocorrelated errors are only a nuisance. They may be a clue that something is missing: a lag, a season, a trend, a break. Correct the standard errors only after you have looked.

## One-liner

> Dependent errors leave the estimate alone and make you too sure of it; count the overlaps before you count the stars.

## Problems

**P1 (🟢)** From 64 readings: mean 0.6, $\hat\gamma_0 = 4.0$, $\hat\gamma_1 = 2.4$, $\hat\gamma_2 = 1.5$. Find the $t$-statistic for a zero mean with the usual formula and with Newey–West, $M = 2$.

**P2 (🟡)** A firm estimates sales on advertising (monthly, both in thousands): $y_t = 10 + 0.5\,y_{t-1} + 2x_t + 1x_{t-1}$. (a) Advertising rises by 1 for good. Find the effect in months 0, 1 and 2 and in the long run. (b) Advertising rises by 1 for *one* month. Find the effects in months 0 to 3 and their sum. (c) What do (a) and (b) have to do with each other?

**P3 (🔴, optional)** (a) By what factor does the usual formula understate the standard error in a large sample when $\phi_x = \phi_u = 0.5$, $0.9$ and $0.98$? (b) An experimenter assigns $x$ afresh by coin toss each month. The errors have $\phi_u = 0.9$. How large is the correction? What does this teach about design? (c) What does the formula suggest will happen when both coefficients reach 1?

<details>
<summary>Solutions</summary>

**P1.** Usual: $0.6/\sqrt{4/64} = 0.6/0.25 = 2.4$. Newey–West weights $\frac23$ and $\frac13$: $\hat\omega = 4 + 2(1.6 + 0.5) = 8.2$, standard error $\sqrt{8.2/64} = 0.358$, $t = 1.7$.

**P2.** (a) Month 0: 2. Month 1: $0.5\times2 + 2 + 1 = 4$. Month 2: $0.5\times4 + 3 = 5$. Long run: $3/0.5 = 6$.

(b) Month 0: 2. Month 1: $0.5\times2 + 1 = 2$. Month 2: 1. Month 3: 0.5. The sum is $2 + 2 + 1 + 0.5 + \dots = 6$.

(c) A lasting rise is a new one-month rise every month, so the effects in (a) are running totals of those in (b): $2, 4, 5, \dots, 6$.

**P3.** (a) The variance factors are $1.25/0.75 = 1.67$, $1.81/0.19 = 9.5$ and $1.9604/0.0396 = 49.5$. The standard error is too small by factors of 1.3, 3.1 and 7.0.

(b) None: $\phi_x = 0$ makes the factor 1. Randomizing over time protects you from memory you do not know about. An experimenter who left the treatment on for a year and then off for a year would have the worst case.

(c) The factor goes to infinity: no sample is large enough. That is not a defect of the formula. It is [3.3](03-03-spurious-regression-and-cointegration.md).

</details>

## Flashback

**From [2.6](02-06-ranges-combinations-and-machine-learning.md):** Two unbiased forecasts have error standard deviations 6 and 8 and correlation 0.25. Find the standard deviation of their equal-weight average.

<details>
<summary>Solution</summary>

$\sqrt{(36 + 64 + 2\times0.25\times48)/4} = \sqrt{31} = 5.6$, better than either.

</details>

## Connections

- **Backward:** The effective sample size of [1.2](01-02-autocorrelation-and-stationarity.md) is $T\gamma_0/\omega$.
- **Forward:** [3.3](03-03-spurious-regression-and-cointegration.md) meets the limit $\phi_x = \phi_u = 1$. [3.4](03-04-error-correction.md) rewrites the dynamic regression so that the long-run effect appears directly. [6.3](06-03-local-projections.md) relies on HAC throughout.
- **Sideways:** [Robust](../../econometrics/lessons/02-04-heteroskedasticity-robust-standard-errors.md) standard errors let the size of errors vary, [clustered](../../econometrics/lessons/02-05-clustered-standard-errors.md) ones let groups move together, and these let neighbors in time move together. All three keep the estimate and change its uncertainty.
