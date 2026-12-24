# Time Series · Lesson 2.2: Trends and differences

> ⏱ ~15 min · Module 2: Forecasting · Builds on: [2.1 The best forecast, and how wrong it will be](02-01-the-best-forecast-and-how-wrong-it-will-be.md) · Unlocks: [2.3 Seasons](02-03-seasons.md), [3.2 Testing for a unit root](03-02-testing-for-a-unit-root.md)

## Why this matters

At the end of 2007 American GDP had been growing about 3 percent a year for 18 years. Suppose you had to forecast 2019. You could extend the trend line and say that GDP will be back on it. Or you could start from where GDP was and add 3 percent a year. At the end of 2019 GDP was 18 percent below the first forecast and 13 percent below the second. Behind them are two opposite beliefs about what a shock does, and those beliefs matter for every long-run forecast.

## The idea

A dog on a leash and a dog off one can look much alike for a minute. On a leash, wherever the dog wanders, it comes back to the path the owner is walking. Off the leash it goes wherever the last step took it. If the owner walks steadily north, both dogs go north.

A series that returns to a trend line is on a leash. A recession is a detour, and the lost ground is made up. A series that merely drifts is off the leash. A recession is a permanent step down, and growth resumes from there.

For next quarter it makes no difference. For ten years ahead it makes all the difference, both to the forecast and to how sure you may be. A leash limits how wrong you can be, and without one your error keeps growing.

## The formal version

A [**trend-stationary**](../reference.md#trend-stationary) series is a line plus something stationary:

$$y_t = a + b\,t + u_t, \qquad u_t \text{ stationary with mean } 0.$$

A [**random walk with drift**](../reference.md#random-walk-with-drift) adds a constant and a shock to the last value:

$$y_t = y_{t-1} + b + \varepsilon_t \quad\Longrightarrow\quad y_t = y_0 + b\,t + \sum_{s=1}^{t}\varepsilon_s.$$

*In words:* both climb by $b$ a period on average. In the first, shocks fade. In the second, every shock that ever happened is still there in full.

| | Trend-stationary | Random walk with drift |
|---|---|---|
| Forecast $h$ ahead | back toward the line | $y_T + b\,h$ |
| Error variance | levels off at $\mathrm{Var}(u_t)$ | $\sigma^2h$, without limit |
| To make it stationary | subtract a fitted line | take differences $\Delta y_t = y_t - y_{t-1}$ |

$$\boxed{\ \text{random walk:}\quad y_T + b\,h \;\pm\; 1.96\,\sigma\sqrt h\ }$$

*In words:* start from here, add the drift, and let the range grow with the square root of the horizon.

A series that becomes stationary when differenced once is [**integrated of order one**](../reference.md#integrated-series), written I(1), and is said to have a **unit root**: its autoregression has a root exactly equal to 1. If its differences follow an ARMA($p$, $q$), the series is an [**ARIMA**](../reference.md#arima)($p$, 1, $q$). The middle number, $d$, says how many differences were taken. One is usually enough.

**Take the right cure.** Fit a line to a random walk and the leftovers show long smooth swings that are not there. Difference a line plus white noise and you create a moving average with $\theta = -1$, whose first autocorrelation is $-0.5$ ([1.4](01-04-moving-averages-and-arma.md)). The wrong cure often leaves a mark, and it is one sign of which kind you have. (If the deviations from the line have memory of their own, the mark is fainter and may not show.) [3.2](03-02-testing-for-a-unit-root.md) has a formal test.

## Picture

![Log of US real GDP from 1990 to 2019 with two forecasts from the end of 2007. The trend line forecast ends highest with a thin band of constant width; the forecast from the last value ends lower with a widening band; actual GDP falls in 2008 and 2009 and ends well below both bands.](assets/02-02-fig1.svg)

## Worked examples

**Example 1.** A series climbs 2 a period. Its trend line today is at 100, and the series stands at 106. As a trend-stationary series its deviations follow an AR(1) with $\phi = 0.8$ and $\sigma = 3$. As a random walk with drift it has $\sigma = 3$. Forecast ten periods ahead.

*Leash:* $100 + 20 + 0.8^{10}\times6 = 120.6$. The error's standard deviation is $3\sqrt{(1 - 0.8^{20})/0.36} = 5.0$.

*No leash:* $106 + 20 = 126$, with standard deviation $3\sqrt{10} = 9.5$.

One period ahead they say $102 + 4.8 = 106.8$ and $108$, each with standard deviation 3. You could not tell them apart from one period's result.

**Example 2 (why you'd care): the forecast of 2007.** From 1990 to 2007, quarterly log GDP fits a line with slope 0.81 percent and deviations of 1.6 percent. Its average quarterly growth is 0.73 percent with standard deviation 0.52. How far below each forecast did GDP land, in percent (log changes)?

| | 2012 Q4 ($h = 20$) | 2019 Q4 ($h = 48$) |
|---|---|---|
| Below the trend line | 15.0, claimed range $\pm3.1$ | 19.4, claimed range $\pm3.1$ |
| Below the random walk | 11.3, claimed range $\pm4.6$ | 13.7, claimed range $\pm7.1$ |

The trend line was worse, and much more sure of itself. It promised a return that never came.

But the random walk also failed, by more than three of its own standard deviations. Two things were wrong. Growth has some memory, so shocks build up beyond their first effect; allowing for that widens the range by about half. And the drift itself fell, from 0.73 percent a quarter to less. The range assumed the future would be drawn from the same distribution as the past. Changes of that kind are the subject of [3.5](03-05-breaks.md).

## Watch out

- **You might think** a series that has gone up for a century must have a deterministic trend. A random walk with drift goes up for a century too. The question is what it does after a shock.
- **You might think** differencing is the safe choice, since it always gives something stationary. If the leash is real, differencing throws it away, and long-range forecasts get needlessly vague.
- **You might think** the estimated drift uses all the data. The average of the differences is $(y_T - y_1)/(T - 1)$. Only the two end points count, so it is no more precise than those two points and the length of time between them.

## One-liner

> Ask what a shock does in the long run: if it fades, bet on the line; if it stays, bet on where you are and admit that your ignorance grows with the square root of time.

## Problems

**P1 (🟢)** A random walk with drift stands at 50, with $b = 0.4$ and $\sigma = 1.5$. Give the forecast and 95 percent range at $h = 1$, $9$ and $36$. At what horizon does the *drift* first outweigh $1.96$ standard deviations, so that you can be fairly sure the series will be higher than today?

**P2 (🟡)** (a) Find the variance and first autocorrelation of $\Delta y_t$ when $y_t = a + bt + \varepsilon_t$ with white-noise $\varepsilon_t$. (b) Do the same when $y_t$ is a random walk with drift. (c) You difference a series of 200 readings and find $r_1 = -0.47$, with nothing at other lags. What do you conclude, and what should you do?

**P3 (🔴, optional)** The drift is estimated by $\hat b = (y_T - y_1)/(T - 1)$. (a) Show that its variance is $\sigma^2/(T - 1)$. (b) Show that the $h$-step error variance, counting the error in $\hat b$, is $\sigma^2\left(h + \frac{h^2}{T - 1}\right)$. (c) For 1990 to 2007 there were 71 changes with $\sigma = 0.52$. Recompute the standard deviation at $h = 48$. At what horizon does not knowing the drift matter more than future shocks?

<details>
<summary>Solutions</summary>

**P1.** $h = 1$: $50.4 \pm 2.9$. $h = 9$: $53.6 \pm 8.8$. $h = 36$: $64.4 \pm 17.6$. The drift wins when $0.4h > 1.96\times1.5\sqrt h$, so $\sqrt h > 7.35$ and $h$ is about 54. Drift grows with $h$ and noise with $\sqrt h$, so drift wins in the end, but the end may be far off.

**P2.** (a) $\Delta y_t = b + \varepsilon_t - \varepsilon_{t-1}$: variance $2\sigma^2$, lag-1 covariance $-\sigma^2$, so $\rho_1 = -0.5$. (b) $\Delta y_t = b + \varepsilon_t$: variance $\sigma^2$, $\rho_1 = 0$. (c) The value is close to $-0.5$ (the band around it is about $\pm0.1$), so over-differencing is the first suspect. It is not proven: an ARIMA(0,1,1) with $\theta = -0.7$ has $\rho_1 = -0.47$. Fit an MA(1) to the differences. If $\hat\theta$ comes out at $-1$, go back to the undifferenced series, fit a trend if there is one, and model the deviations. If it is clearly short of $-1$, keep the difference together with the moving-average term.

**P3.** (a) $y_T - y_1 = b(T - 1) + \sum\varepsilon$, a sum of $T - 1$ independent shocks, so the variance is $(T-1)\sigma^2/(T-1)^2$.

(b) The error is $(b - \hat b)h + \sum_{j=1}^{h}\varepsilon_{T+j}$. The two parts involve different shocks and are independent, so the variances $h^2\sigma^2/(T-1)$ and $h\sigma^2$ add.

(c) $48 + 48^2/71 = 80.5$, so $0.52\times8.97 = 4.7$ percent, not $0.52\times6.93 = 3.6$. The two parts are equal when $h = T - 1$: once you forecast further ahead than you have looked back, not knowing the drift is the main problem.

</details>

## Flashback

**From [2.1](02-01-the-best-forecast-and-how-wrong-it-will-be.md):** An AR(1) has $\mu = 20$, $\phi = 0.7$ and $\sigma = 3$, and stands at 10. Forecast two steps ahead with a 95 percent range.

<details>
<summary>Solution</summary>

$20 + 0.49\times(-10) = 15.1$. Standard deviation $3\sqrt{1.49} = 3.66$. Range: $7.9$ to $22.3$.

</details>

## Connections

- **Backward:** The error formula of [2.1](02-01-the-best-forecast-and-how-wrong-it-will-be.md) still works, with every $\psi_j = 1$: nothing fades, so $h$ shocks give $h\sigma^2$.
- **Forward:** [2.3](02-03-seasons.md) differences across years as well as months. [3.2](03-02-testing-for-a-unit-root.md) tests for the leash, and [3.3](03-03-spurious-regression-and-cointegration.md) shows what goes wrong in regressions between two dogs without one.
- **Sideways:** Whether recessions leave a permanent mark on output is a central question in [macroeconomics](../../macro-refresher/reference.md#potential-output). The random walk is the discrete cousin of [Brownian motion](../../stochastic-calculus/lessons/01-01-random-walks-to-brownian-motion.md).
