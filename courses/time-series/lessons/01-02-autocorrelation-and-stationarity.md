# Time Series · Lesson 1.2: Autocorrelation and stationarity

> ⏱ ~15 min · Module 1: Order matters · Builds on: [1.1 What's in a series](01-01-whats-in-a-series.md) · Unlocks: [1.3 Autoregressions](01-03-autoregressions.md), [3.1 Regression when errors remember](03-01-regression-when-errors-remember.md)

## Why this matters

There are 946 monthly readings of the US unemployment rate from 1948 to November 2026. How well do they pin down its average? The usual formula, standard deviation over $\sqrt{T}$, says to within a tenth of a point. But if unemployment is 8 percent this month it will be close to 8 next month, so the second reading tells you almost nothing new. Counted honestly those 946 readings are worth about 15.

## The idea

Take a series and slide a copy of it along by one month. Lay the two side by side and ask how well they match. Slide by two months and ask again. The answers, one for each shift, are the series' memory. Unemployment still matches itself well after a year. GDP growth stops matching after two quarters. Daily share returns hardly match at all.

For this to mean anything, the series must have the *same* memory throughout. If its average drifts or its swings grow, then no single number describes it. A series whose behavior does not depend on when you look is called stationary, and most of this course is either about such series or about turning others into them.

Memory costs you information about the average, because neighbors repeat each other. It gives you information about the future, for exactly the same reason.

## The formal version

A series is [**stationary**](../reference.md#stationarity) (strictly, *weakly* stationary) if its mean $\mu$ and variance do not change over time, and if the covariance between two readings depends only on the gap $k$ between them. Then define the [**autocovariance**](../reference.md#autocovariance-and-autocorrelation) and the **autocorrelation** at lag $k$:

$$\gamma_k = \mathrm{Cov}(y_t, y_{t-k}), \qquad \rho_k = \frac{\gamma_k}{\gamma_0}.$$

*In words:* $\gamma_0$ is the variance, and $\rho_k$ is the correlation of the series with itself $k$ steps earlier. It lies between $-1$ and 1, and $\rho_0 = 1$.

From data, with $\bar y$ the sample mean, the estimate is

$$r_k = \frac{\sum_{t=k+1}^{T}(y_t - \bar y)(y_{t-k} - \bar y)}{\sum_{t=1}^{T}(y_t - \bar y)^2}.$$

A plot of $r_k$ against $k$ is the **autocorrelation function**, or ACF.

**No memory at all.** [**White noise**](../reference.md#white-noise) is a series with mean zero, constant variance and $\rho_k = 0$ for every $k > 0$. Even then the estimates $r_k$ will not be exactly zero. Their standard deviation is about $1/\sqrt T$, so 95 percent of them fall within

$$\pm\frac{1.96}{\sqrt T}.$$

*In words:* bars inside this band are what you would see from a series with no memory. One bar in twenty will poke out by luck.

**What memory costs.** The variance of the sample mean of a dependent series is, for large $T$,

$$\mathrm{Var}(\bar y) \approx \frac{\gamma_0}{T}\left(1 + 2\sum_{k=1}^{\infty}\rho_k\right).$$

*In words:* the usual formula, times a factor that counts how much neighbors repeat each other. Turned around, $T$ dependent readings are worth

$$\boxed{\ T_{\text{eff}} = \frac{T}{1 + 2\sum_{k\ge1}\rho_k}\ }$$

independent ones, the [**effective sample size**](../reference.md#effective-sample-size). If $\rho_k = \phi^k$ for some $\phi$ between 0 and 1, the sum is geometric and the factor is $\dfrac{1+\phi}{1-\phi}$.

## Picture

![Autocorrelations of two US series. GDP growth falls from 0.36 at one quarter to about zero at three. The unemployment rate starts above 0.9 and is still 0.16 after 48 months.](assets/01-02-fig1.svg)

## Worked examples

**Example 1.** Six readings: 1, 2, 4, 5, 4, 2. The mean is 3 and the deviations are $-2, -1, 1, 2, 1, -1$. Their squares add to 12.

Lag 1, multiplying each deviation by the one before: $2 - 1 + 2 + 2 - 1 = 4$, so $r_1 = 4/12 = 0.33$. Lag 3: $(2)(-2) + (1)(-1) + (-1)(1) = -6$, so $r_3 = -0.5$. Neighbors agree, and readings three apart disagree, as they should for something that goes up and comes down. But with $T = 6$ the band is $\pm0.80$. None of this is evidence of anything.

**Example 2 (why you'd care): 946 months of unemployment.** The average is 5.65 percent, the standard deviation 1.70 and $r_1 = 0.969$. The naive standard error is $1.70/\sqrt{946} = 0.055$.

If memory dies geometrically, the factor is $1.969/0.031 \approx 64$, and

$$T_{\text{eff}} = \frac{946}{64} \approx 15, \qquad \text{standard error} = \frac{1.70}{\sqrt{15}} = 0.44.$$

The honest error is eight times the naive one. It makes sense when you look at the history: unemployment has gone through a dozen or so long swings since 1948, and swings are what you have a sample of. A claim such as "unemployment was higher on average in one half of the period" has to be tested with errors of this kind. For a *difference* between two halves the standard error is twice as large, about 0.9.

The geometric assumption is rough here. [3.1](03-01-regression-when-errors-remember.md) has a method that does not need it and gives about 0.35. Both answers are far from 0.055.

## Watch out

- **You might think** more frequent data give more information. Weekly unemployment would have four times as many readings and nearly the same handful of swings. What counts is how long you watch.
- **You might think** a slowly falling ACF shows long memory. It may show that the series is not stationary at all. The carbon dioxide record has $r_1 = 0.996$ because it trends, and any series with a trend will do the same.
- **You might think** zero autocorrelation means independent. It means no *linear* relation. Daily share returns have almost none, yet a wild day is reliably followed by more wild days ([5.1](05-01-volatility-comes-in-clusters.md)).

## One-liner

> Neighbors that resemble each other are bad for estimating the average and good for predicting the next one.

## Problems

**P1 (🟢)** For the series 4, 6, 5, 3, 2, 4 find $r_1$ and $r_2$. How large would $T$ have to be for an $r_1$ of this size to lie outside the white-noise band?

**P2 (🟡)** Monthly temperature departures at a station have a standard deviation of 1.2 degrees and $\rho_k = 0.6^k$. You have 30 years. Find the effective sample size and the standard error of the mean. A colleague reports that the mean is 0.15 above the old normal and that this is "more than two standard errors". Check.

**P3 (🔴, optional)** A series has $\rho_1 = -0.4$ and $\rho_k = 0$ beyond. (a) Find the factor for the variance of the mean and $T_{\text{eff}}$ for $T = 100$. (b) Explain in words how 100 readings can be worth more than 100. (c) Show that no series with $\rho_k = 0$ beyond lag 1 can have $\rho_1 < -0.5$. (Hint: a variance cannot be negative.)

<details>
<summary>Solutions</summary>

**P1.** The mean is 4 and the deviations are $0, 2, 1, -1, -2, 0$, with squares adding to 10. Lag 1: $0 + 2 - 1 + 2 + 0 = 3$, so $r_1 = 0.3$. Lag 2: $(1)(0) + (-1)(2) + (-2)(1) + (0)(-1) = -4$, so $r_2 = -0.4$. For 0.3 to be outside: $1.96/\sqrt T < 0.3$, so $T > 42.7$, that is, 43 or more.

**P2.** The factor is $1.6/0.4 = 4$, so 360 months are worth 90. The standard error is $1.2/\sqrt{90} = 0.126$. The colleague used $1.2/\sqrt{360} = 0.063$ and got $0.15/0.063 = 2.4$. The right ratio is $0.15/0.126 = 1.2$. No evidence of a change. ([`climate-science` 3.4](../../climate-science/lessons/03-04-internal-variability-detection.md) uses this correction for climate trends.)

**P3.** (a) $1 + 2(-0.4) = 0.2$, so $T_{\text{eff}} = 500$.

(b) A reading above the mean tends to be followed by one below it, so errors cancel inside the average faster than independent errors would. It is what happens when each reading makes up for the last, as with a scale that is over-corrected after every weighing.

(c) For large $T$ the variance of the mean is $\gamma_0(1 + 2\rho_1)/T$. A variance cannot be negative, so $1 + 2\rho_1 \ge 0$. (More exactly, take the sum of $T$ terms: $T + 2(T-1)\rho_1 \ge 0$, so $\rho_1 \ge -\frac{T}{2(T-1)}$ for every $T$, which tends to $-\frac12$.)

</details>

## Connections

- **Backward:** [1.1](01-01-whats-in-a-series.md) removed the trend and the season. The ACF is for what is left; run on raw data it mostly shows the trend.
- **Forward:** The pattern of the bars points to a model. Geometric decay is the mark of an autoregression ([1.3](01-03-autoregressions.md)), and a sudden stop is the mark of a moving average ([1.4](01-04-moving-averages-and-arma.md)). [3.1](03-01-regression-when-errors-remember.md) turns the variance factor into standard errors for any regression.
- **Sideways:** This is the same correction as [clustered standard errors](../../econometrics/lessons/02-05-clustered-standard-errors.md), where pupils in one class repeat each other. Engineers define an autocorrelation too, usually without subtracting the mean, and take its Fourier transform ([`communications` 1.2](../../communications/lessons/01-02-random-processes-and-psd.md)); [5.3](05-03-cycles-and-the-spectrum.md) does it with data.
