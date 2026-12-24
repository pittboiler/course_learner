# Time Series · Lesson 4.3: Filling gaps, and splitting trend from cycle

> ⏱ ~15 min · Module 4: Hidden states · Builds on: [4.2 The Kalman filter](04-02-the-kalman-filter.md), [1.1 What's in a series](01-01-whats-in-a-series.md) · Unlocks: [6.5 Reading a series from start to finish](06-05-reading-a-series-from-start-to-finish.md)

## Why this matters

Give a standard filter the figures for US GDP up to the end of 2007, and it says that the economy was running half a percent *below* its trend. No boom, nothing to worry about. Give it the same figures and the years that followed, and it says that the economy at the end of 2007 was 2.3 percent *above* trend: a boom about to break. No figure for 2007 is different in the two runs. The past looks different when you know what came next.

## The idea

The Kalman filter tells you the best guess at the time. A historian can do better, because they also know what happened afterward. If the level looked high in 1901, and the readings of 1902 to 1910 are all low, then 1901 was probably a fluke. Going back over the record with the later readings in hand is called smoothing.

The same machinery fills holes. If a reading is missing, you have nothing to update with, so your guess stays where it is and your doubt grows. When readings resume, you can go back and fill in the gap from both ends.

It also explains why the *latest* estimate is always the least reliable one. Every other point has neighbors on both sides. The one you care about most has neighbors on only one.

## The formal version

**Three questions.** With data up to time $T$: estimating a later state is *prediction*, the state at $T$ is *filtering*, and an earlier state is [**smoothing**](../reference.md#smoothing). Smoothing runs the filter forward and then passes information backward. Its variance is never larger than the filter's.

**[Missing readings](../reference.md#missing-data).** With no $y_t$, skip the update. In the local level model,

$$a_{t+1} = a_t, \qquad P_{t+1} = P_t + \sigma_\eta^2.$$

*In words:* time blurs, and nothing sharpens.

For a pure random walk (no reading error) seen at the two ends of a gap of $n$ steps, the best estimate $j$ steps in lies on the straight line between the ends, with variance

$$\boxed{\ \sigma_\eta^2\,\frac{j\,(n - j)}{n}\ }$$

*In words:* zero at the ends and largest in the middle.

**Trend and cycle.** To split $y_t$ into a smooth trend $\tau_t$ and a cycle, the [**Hodrick–Prescott filter**](../reference.md#hodrick-prescott-filter) picks the $\tau$ that minimizes

$$\sum_t(y_t - \tau_t)^2 + \lambda\sum_t\left[(\tau_{t+1} - \tau_t) - (\tau_t - \tau_{t-1})\right]^2 .$$

*In words:* stay close to the data, but pay a price $\lambda$ whenever the trend's slope changes. With $\lambda = 0$ the trend is the data, and with $\lambda$ very large it is a straight line. For quarterly data people use 1,600.

This is a smoother for a state-space model in which the slope is a random walk, with signal-to-noise ratio $1/\lambda$. So the choice of $\lambda$ is a claim about how much trends move, and not a neutral setting.

**The end point.** In the middle of a long sample the HP trend puts a weight of 0.06 on that date's own reading and spreads the rest over both sides. At the last date the weight is 0.20. So the latest trend chases the latest data, and it gets revised as later data arrive.

## Picture

![Two estimates of the cycle in US GDP, 2000 to 2019. With later data the cycle reaches 2.3 percent above trend at the end of 2007. As it looked at the time, it was 0.5 percent below. Both fall steeply in 2008 and 2009, to about minus 3 and minus 4.](assets/04-03-fig1.svg)

## Worked examples

**Example 1.** In October 2025 a government shutdown stopped the collection of US consumer prices, and no index was published for that month. The seasonally adjusted index was 324.2 in September and 325.1 in November. If the log of prices is a random walk with drift, the best estimate for October is halfway in logs, 324.7.

How sure can we be? Suppose the monthly shock has a standard deviation of 0.15 percent. With $n = 2$ and $j = 1$ the variance is half that of one step: a standard deviation of $0.15\sqrt{0.5} = 0.11$ percent, or 0.3 index points. The level is well known. The *monthly changes* are not: October's could be $0.13 \pm 0.21$ percent, and whatever is added to October is taken from November.

**Example 2 (why you'd care): would you have raised interest rates in 2007?** The picture compares two series. The dashed line is what the HP filter gave at each date using data up to that date only. The solid one is what it gives now. Between 2000 and 2019 they have a correlation of only 0.47. They disagree about the *sign*, above or below trend, in 42 percent of quarters.

The reason is plain. The collapse of 2008 and 2009 pulled down the filter's idea of the trend, and so raised the 2007 figure in relation to it. With data to the end of 2009 the figure is already 2.1. That information did not exist in 2007. (Nor is our dashed line quite what anyone saw, since it uses GDP as revised up to 2026.)

Policy that leans on "the output gap" leans on the end of a filter. That is why central banks look at inflation, hiring and wages too, and why a paper showing that some rule "would have prevented" a crisis should be asked which version of the gap it used.

## Watch out

- **You might think** the smoothed line shows what someone could have known. It uses the future. A trading rule tested on smoothed signals will look brilliant and lose money ([2.5](02-05-testing-a-forecast-honestly.md) calls this leakage).
- **You might think** the cycle that comes out of a filter was in the data. Apply the HP filter to a random walk, which has no cycle, and you get smooth swings lasting several years ([5.3](05-03-cycles-and-the-spectrum.md)). Hamilton (2018) recommends regressing the value eight quarters ahead on recent values and calling the error the cycle.
- **You might think** filling a gap by drawing a line gives you a data point. It gives an estimate. If you treat it as data, you will understate the uncertainty and overstate how smooth the series is.

## One-liner

> The past can be re-estimated with what came after; the present cannot, and it is the point you know least about.

## Problems

**P1 (🟢)** A local level filter has $a = 20$, $P = 3$ and $\sigma_\eta^2 = 2$, $\sigma_\varepsilon^2 = 6$. Two readings are missing, and then a reading of 27 arrives. Find $P$ just before it, the gain, and the new estimate. What would the gain have been with no gap?

**P2 (🟡)** A random walk with $\sigma_\eta = 3$ is seen without error at day 0, where it is 40, and at day 9, where it is 58. (a) Estimate days 3 and 6, with standard deviations. (b) Before day 9 was known, what were the estimate and standard deviation for day 6? (c) A colleague fills the gap with the straight line and then estimates daily volatility from the filled series. What do they find?

**P3 (🔴, optional)** For the random walk of the formal section, seen at both ends of a gap: the left end gives an estimate of $\mu_j$ with variance $j\sigma_\eta^2$ and the right end one with variance $(n-j)\sigma_\eta^2$. (a) Combine them with the weights of [2.6](02-06-ranges-combinations-and-machine-learning.md) to derive the straight line and the variance formula. (b) For the Nile, suppose the 20 years after some date were lost. The filter's $P$ is 5,500 just before the gap, with $\sigma_\eta^2 = 1{,}469$. Find the standard deviation of the level after 10 and after 20 years. (c) With the later data back in hand, the standard deviation at the middle of the gap falls to 99. Compare, and explain why it is not half.

<details>
<summary>Solutions</summary>

**P1.** $P = 3 + 2 + 2 = 7$. (Here $P$ is the variance before the first missing reading, and each missing period adds 2.) $K = 7/13 = 0.54$, estimate $20 + 0.54\times7 = 23.8$. With no gap: $3/9 = 0.33$. After silence you listen harder.

**P2.** (a) Day 3: 46, variance $9\times3\times6/9 = 18$, standard deviation 4.2. Day 6: 52, the same 4.2. (b) 40, with standard deviation $3\sqrt6 = 7.3$. (c) Every filled change is exactly 2, so the volatility is zero. The true daily standard deviation is 3. Filled data have no surprises in them.

**P3.** (a) The weight on the left estimate is $\frac{(n-j)}{j + (n-j)} = \frac{n-j}{n}$ and on the right $\frac jn$, which is the straight line. Combined variance: $\frac{j(n-j)\sigma_\eta^4}{n\sigma_\eta^2} = \sigma_\eta^2\frac{j(n-j)}{n}$.

(b) $\sqrt{5{,}500 + 14{,}690} = 142$. $\sqrt{5{,}500 + 29{,}380} = 187$.

(c) The filter knows only the left side, with variance $142^2 = 20{,}200$. The right side gives another estimate of about the same quality, so the variance is about halved, and the standard deviation falls by $\sqrt2$: $142/1.41 = 100$ ✓. Two equal sources halve the variance and not the standard deviation.

</details>

## Flashback

**From [4.2](04-02-the-kalman-filter.md):** An estimate of 30 has variance 5. A reading of 38 has $\sigma_\varepsilon^2 = 15$. Update both, and give the variance before the next reading if $\sigma_\eta^2 = 1$.

<details>
<summary>Solution</summary>

$K = 0.25$: estimate 32, variance $3.75$, then $4.75$.

</details>

## Connections

- **Backward:** The centered moving average of [1.1](01-01-whats-in-a-series.md) had no value for the last six months. The smoother does give one, and says honestly how poor it is.
- **Forward:** [5.3](05-03-cycles-and-the-spectrum.md) shows what filters do to each rhythm in a series. [6.5](06-05-reading-a-series-from-start-to-finish.md) uses a smoother on real data.
- **Sideways:** What the gap is used for is in [macroeconomics](../../macro-refresher/reference.md#output-gap). The formula for a filled gap is the variance of a [Brownian bridge](../../stochastic-calculus/reference.md#brownian-bridge).
