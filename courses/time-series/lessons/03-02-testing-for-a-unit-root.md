# Time Series · Lesson 3.2: Testing for a unit root

> ⏱ ~15 min · Module 3: Series that wander · Builds on: [2.2 Trends and differences](02-02-trends-and-differences.md), [1.3 Autoregressions](01-03-autoregressions.md), [`econometrics` 5.5](../../econometrics/lessons/05-05-a-taste-of-time-series.md) · Unlocks: [3.3 Spurious regression and cointegration](03-03-spurious-regression-and-cointegration.md), [3.5 Breaks](03-05-breaks.md)

## Why this matters

Is a recession a detour or a permanent loss? [2.2](02-02-trends-and-differences.md) showed that the answer sets every long-run forecast. It comes down to whether one coefficient equals 1 or is slightly less. There is a famous test for it. For American GDP, with 73 years of data, the test does not reject. When Nelson and Plosser ran it on fourteen American series in 1982, it failed to reject for thirteen, and many economists took that as proof that shocks are permanent. It was not, and understanding why is more useful than the test.

## The idea

To see whether a dog is on a leash, watch what it does when it is far from the path. If it tends to come back, there is a leash. So regress the *change* in the series on its *level*. A negative coefficient means that when the series is high it tends to fall.

Two things make this harder than it looks. First, a dog without a leash also seems to turn back, in any finite walk, because we measure "far" from the average of the walk itself. So a moderately negative coefficient is what you should expect with no leash at all, and the usual cut-offs are wrong. Second, a very long leash looks the same as none. If the pull is weak, you must watch for a very long time before it shows.

## The formal version

Start from an AR(1) and subtract $y_{t-1}$ from both sides:

$$\Delta y_t = c + \gamma\,y_{t-1} + \varepsilon_t, \qquad \gamma = \phi - 1.$$

A unit root means $\gamma = 0$. The alternative is $\gamma < 0$. To soak up other memory, add lags of $\Delta y_t$; that is the **augmented Dickey–Fuller**, or ADF, regression:

$$\boxed{\ \Delta y_t = c + \gamma\,y_{t-1} + \sum_{i=1}^{p}\delta_i\,\Delta y_{t-i} + \varepsilon_t, \qquad t_{DF} = \frac{\hat\gamma}{\text{s.e.}(\hat\gamma)}\ }$$

*In words:* does a high level predict a fall, once recent changes are accounted for?

Under a unit root $t_{DF}$ does not follow a normal or $t$ distribution. It follows the [**Dickey–Fuller distribution**](../reference.md#dickey-fuller-distribution), which lies mostly below zero. The 5 percent critical values in large samples are

| The regression includes | Reject a unit root below |
|---|---|
| nothing | $-1.95$ |
| a constant | $-2.86$ |
| a constant and a trend | $-3.41$ |

With 100 readings they are $-2.89$ and $-3.45$ for the last two.

**Which row?** If the series visibly climbs, include a trend. Otherwise a stationary series around a trend will look like a unit root, because the test compares it with a flat mean to which it never returns.

**Power.** The chance of detecting a real leash with a constant and one hundred readings is 87 percent if $\phi = 0.8$, 32 percent if $0.9$, and 14 percent if $0.95$. With 400 readings and $0.95$ it is 86 percent.

**The opposite question.** The KPSS test takes *stationary* as its starting assumption and rejects when the series wanders too much. Using both gives four outcomes. If one rejects and the other does not, they agree. If neither rejects, the data cannot tell. If both reject, the model is probably wrong in another way, such as a break ([3.5](03-05-breaks.md)).

## Picture

![Two densities. The normal is centered at zero. The Dickey–Fuller density with a constant, simulated for 100 readings, is centered near minus 1.5 and has 5 percent of its area below minus 2.89. The usual cut-off of minus 1.645 lies near its middle.](assets/03-02-fig1.svg)

## Worked examples

**Example 1.** From 100 readings: $\Delta y_t = 0.9 - 0.09\,y_{t-1}$, with a standard error of 0.035 on the second term. Then $t = -2.57$. The normal table would say $p = 0.005$. The right cut-off is $-2.89$, so a unit root is *not* rejected.

But look at the estimate: $\hat\phi = 0.91$, a half-life of 7 periods. The data are compatible with a permanent effect and with one that is half gone in 7 periods. "Not rejected" means both remain possible.

If there really were a unit root, a cut-off of $-1.645$ would reject it 46 percent of the time.

**Example 2 (why you'd care): two American series, to the end of 2019.**

- *Log GDP, quarterly from 1947, with a trend.* $t = -1.6$ against $-3.42$. Not rejected. The estimate is $\hat\phi = 0.988$, so if there is a leash, deviations from trend have a half-life of 57 quarters, about 14 years. With 73 years of data the test has almost no chance of seeing one that long.
- *The growth rate of GDP.* $t = -8.6$. Rejected overwhelmingly. One difference is enough.
- *The unemployment rate, monthly from 1948, with a constant.* $t = -2.98$ against $-2.87$. Rejected, but barely, with the 12 lags that AIC chose. (With 3 to 11 lags it is rejected clearly, and with 13 it is not.) That is weak evidence for something we know on other grounds: a rate that must lie between 0 and 100 percent cannot wander off for ever.

What to do? For forecasts a few quarters ahead it makes no difference: treat $\phi = 0.99$ as 1. For long-run claims, admit that the data allow both. For regressions, play safe and treat near-unit-root series as though they had one.

## Watch out

- **You might think** failing to reject proves a unit root. It is the starting assumption, and the test is weak just where it matters. Absence of evidence for a leash is not evidence of no leash.
- **You might think** more frequent data helps. It does not. What counts is the number of *years* watched, because that sets how many times the series had a chance to come back. P3 shows it.
- **You might think** the number of lags is a detail. Too few, and leftover memory distorts the test. Too many, and power falls. Choose by AIC and report whether the answer changes.

## One-liner

> The test asks whether the series comes home, and it can only see leashes that are short compared with the time you watched.

## Problems

**P1 (🟢)** Decide each case at 5 percent. (a) Constant only, large sample, $t = -3.10$. (b) Constant and trend, large sample, $t = -3.10$. (c) Constant only, $T = 100$, $\hat\gamma = -0.20$ with standard error 0.08. For (c) also give the estimated half-life.

**P2 (🟡)** A series is truly $y_t = 0.5t + u_t$, with $u_t$ white noise whose spread is small beside the climb. (a) A colleague runs the ADF test with a constant and no trend. Explain why it will hardly ever reject, even though every shock disappears at once. (b) What is $\rho_1$ of $\Delta y_t$, and how would it have warned them? (c) What would they get wrong in a 20-period forecast by treating the series as a random walk with drift?

**P3 (🔴, optional)** Ignoring the shift of the Dickey–Fuller distribution, the typical size of the statistic when $|\phi| < 1$ is $-\sqrt{T\,\frac{1-\phi}{1+\phi}}$. (a) Derive this from the standard error in [1.5](01-05-fitting-and-checking-a-model.md). (b) How many quarters are needed for a typical statistic of $-2.86$ if $\phi = 0.95$? If $0.99$? (c) With monthly data, $\phi$ per month is the cube root of the quarterly one and $T$ is three times as large. Show that for $\phi = 0.99$ almost nothing changes.

<details>
<summary>Solutions</summary>

**P1.** (a) Reject ($-3.10 < -2.86$). (b) Do not reject ($-3.10 > -3.41$). (c) $t = -2.5 > -2.89$: do not reject. $\hat\phi = 0.8$, half-life $3.1$ periods.

**P2.** (a) The test measures distance from a constant mean. Early readings lie below it and later ones above, and high readings are *not* followed by falls, because the series goes on climbing. So $\hat\gamma$ is close to zero. (b) $\Delta y_t = 0.5 + u_t - u_{t-1}$ has $\rho_1 = -0.5$, the mark of over-differencing ([2.2](02-02-trends-and-differences.md)). A true random walk would have shown zero. (c) The center is off only by the size of today's $u_t$. The range is far too wide: $1.96\,\sigma_\varepsilon\sqrt{20}$, growing without limit, when the truth is $1.96\,\sigma_u$ at every horizon.

**P3.** (a) $t \approx (\phi - 1)/\sqrt{(1 - \phi^2)/T} = -\sqrt{T}\,\dfrac{1-\phi}{\sqrt{(1-\phi)(1+\phi)}} = -\sqrt{T\,\frac{1-\phi}{1+\phi}}$.

(b) $T = 2.86^2\,\frac{1+\phi}{1-\phi} = 8.18\times39 = 319$ quarters (80 years) for $0.95$, and $8.18\times199 = 1{,}628$ quarters (407 years) for $0.99$.

(c) $0.99^{1/3} = 0.99666$, so $\frac{1-\phi}{1+\phi} = 0.001675$, and times 3 it is $0.005025$. Quarterly: $0.01/1.99 = 0.005025$. The same. Three times the readings, each a third as informative.

</details>

## Flashback

**From [3.1](03-01-regression-when-errors-remember.md):** The errors of a regression have $\phi_u = 0.8$ and the explanatory variable $\phi_x = 0.75$. The usual standard error is 0.10. What is it after correction, in a large sample?

<details>
<summary>Solution</summary>

$\phi_x\phi_u = 0.6$, so the variance factor is $1.6/0.4 = 4$ and the standard error is $0.20$.

</details>

## Connections

- **Backward:** The leash of [2.2](02-02-trends-and-differences.md) now has a test. [`econometrics` 5.5](../../econometrics/lessons/05-05-a-taste-of-time-series.md) introduced it; this lesson adds trends, lags, power and the reversed null.
- **Forward:** [3.3](03-03-spurious-regression-and-cointegration.md) applies the same regression to the gap between two series. [3.5](03-05-breaks.md) shows that a single break can make a perfectly stationary series pass for a unit root.
- **Sideways:** The limiting distribution is a ratio of integrals of [Brownian motion](../../stochastic-calculus/lessons/01-01-random-walks-to-brownian-motion.md), which is why no ordinary table has it. Low power and the meaning of "not rejected" are discussed in [hypothesis testing](../../prob-stat-refresher/lessons/04-03-hypothesis-testing.md).
