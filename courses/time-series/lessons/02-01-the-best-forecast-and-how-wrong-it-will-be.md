# Time Series · Lesson 2.1: The best forecast, and how wrong it will be

> ⏱ ~15 min · Module 2: Forecasting · Builds on: [1.3 Autoregressions](01-03-autoregressions.md), [1.4 Moving averages and ARMA](01-04-moving-averages-and-arma.md), [1.5 Fitting and checking a model](01-05-fitting-and-checking-a-model.md) · Unlocks: [2.2 Trends and differences](02-02-trends-and-differences.md), [2.6 Ranges, combinations, and machine learning](02-06-ranges-combinations-and-machine-learning.md), [6.1 Vector autoregressions](06-01-vector-autoregressions.md)

## Why this matters

American GDP grew 1.04 percent in the third quarter of 2026. What will it do over the next year? The best single answer takes one line of arithmetic. The honest second half of the answer is that growth over that year could plausibly be anywhere from slightly negative to nearly 8 percent if the years from 1947 to 2019 are a guide. A forecast without its range is half a sentence.

## The idea

A stationary series is pulled toward its average. If it is high today, it will probably be a little less high tomorrow, and a long way out your best guess is the average itself. How fast the forecast slides back is the model's memory.

The range goes the other way. Tomorrow holds one unknown shock. The day after holds two, though the first will have faded a little. So the range widens with the horizon. For a series with fading memory it stops widening, at the point where knowing today is no help and the range is just the series' ordinary spread.

Predictability is the gap between the two: how much narrower the range is now than it would be if you knew nothing.

## The formal version

Stand at time $T$, knowing everything up to $y_T$. Write $\hat y_{T+h|T}$ for the forecast of $y_{T+h}$, where $h$ is the **horizon**. If a miss costs its square, the best forecast is the [**conditional expectation**](../reference.md#optimal-forecast):

$$\hat y_{T+h|T} = E[\,y_{T+h} \mid y_T, y_{T-1}, \dots].$$

*In words:* the average of what could happen, given what you know. (Any other forecast $f$ adds $(f - \hat y_{T+h|T})^2$ to the expected squared error.)

**For an AR(1)** with mean $\mu$, future shocks have expectation zero, so each step multiplies the distance from the mean by $\phi$:

$$\hat y_{T+h|T} = \mu + \phi^h\,(y_T - \mu).$$

**The error.** Write the series as past shocks with weights $\psi_j$ ([1.4](01-04-moving-averages-and-arma.md)). Shocks up to $T$ are known, and the $h$ later ones are the error:

$$y_{T+h} - \hat y_{T+h|T} = \sum_{j=0}^{h-1}\psi_j\,\varepsilon_{T+h-j}, \qquad \boxed{\ \mathrm{Var} = \sigma^2\sum_{j=0}^{h-1}\psi_j^2\ }$$

*In words:* add up the squared effects of every shock that has not happened yet. For an AR(1) this is $\sigma^2\,\dfrac{1 - \phi^{2h}}{1 - \phi^2}$, which climbs to the variance of the series and stops.

If shocks are roughly normal, a 95 percent [**prediction interval**](../reference.md#prediction-interval) is $\hat y_{T+h|T} \pm 1.96$ standard deviations.

**How much is predictable?** The share of the variance removed by knowing the past is one minus error variance over total variance. For an AR(1) it is $\phi^{2h}$.

## Picture

![Quarterly US growth from late 2022 to 2026 Q3, then a forecast that drops from 1.04 to 0.82 in two quarters and settles at 0.78. The 95 percent band is about plus or minus 1.7 at one quarter and settles at plus or minus 1.8; the 50 percent band is about a third as wide.](assets/02-01-fig1.svg)

## Worked examples

**Example 1.** Use the AR(1) of [1.5](01-05-fitting-and-checking-a-model.md): mean 0.783, $\phi = 0.358$, $\sigma = 0.867$. The third quarter of 2026 was 1.04, which is 0.257 above the mean.

| Quarters ahead | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Forecast | 0.88 | 0.82 | 0.79 | 0.79 |
| Standard deviation of the error | 0.87 | 0.92 | 0.93 | 0.93 |

One quarter ahead: $0.783 + 0.358\times0.257 = 0.875$, with a 95 percent range from $-0.8$ to $2.6$. The predictable share is $0.358^2 = 13$ percent at one quarter and under 2 percent at two. Quarterly growth can hardly be forecast from its own past.

**Example 2 (why you'd care): the level a year out.** Growth over the whole year is the sum of four quarters: $0.88 + 0.82 + 0.79 + 0.79 = 3.3$ percent. Its error is *not* the sum of independent errors, because the first shock also raises the next quarters. The first of the four enters with total weight $1 + 0.358 + 0.358^2 + 0.358^3 = 1.53$, the second with $1.49$, the third with $1.36$ and the last with 1. So

$$\text{sd} = 0.867\sqrt{1.53^2 + 1.49^2 + 1.36^2 + 1} = 0.867\times2.72 = 2.36,$$

and the 95 percent range is $3.3 \pm 4.6$: from $-1.3$ to $7.9$. Adding the four variances of the table as if the errors were independent would give a standard deviation of only 1.8.

Is that range too wide? In [1.5](01-05-fitting-and-checking-a-model.md) the shocks after 1984 had a standard deviation of 0.52 and not 0.87. With that number the range is $3.3 \pm 2.8$. Which is right depends on whether the calm lasts, and no formula can settle that. State the assumption along with the range.

## Watch out

- **You might think** a good forecast should look like the series. It should look much *smoother*. The variance of the series is the variance of the forecast plus that of the error, so a forecast as jumpy as the data is wrong.
- **You might think** 95 percent intervals cover 95 percent. The formula treats the estimated coefficients as true and the model as right. With 30 readings of an AR(1) with $\phi = 0.8$, the "95 percent" interval covers about 92 percent, and real life adds breaks and fat tails.
- **You might think** the average is always the thing to predict. It is right for squared error. If a miss costs its absolute size, the best forecast is the median, and if running out is worse than a leftover, it is a high quantile ([2.6](02-06-ranges-combinations-and-machine-learning.md)). For a series modeled in logs, $e^{\text{forecast}}$ is the median and the mean is higher.

## One-liner

> The forecast slides back to the average, the range opens out to the ordinary spread, and what lies between is what your model knows.

## Problems

**P1 (🟢)** $y_t = 1 + 0.6\,y_{t-1} + \varepsilon_t$ with $\sigma = 2$, and today's value is 5. Give the forecast and the 95 percent range one, two and three steps ahead. What are they in the far future?

**P2 (🟡)** An MA(1) has $\mu = 10$, $\theta = 0.5$ and $\sigma = 2$, and you work out that today's shock was $+3$. (a) Forecast one and two steps ahead, with standard deviations. (b) Why is there nothing to say beyond one step? (c) A colleague fits an AR(1) with $\phi = 0.4$ and today's reading is 13. Compare your forecasts for two steps ahead.

**P3 (🔴, optional)** (a) Prove that among all forecasts $f$, the conditional mean $m$ minimizes $E[(y - f)^2]$ given what is known. (b) An AR(1) has $\phi = 0.9$. How far ahead does the predictable share fall below 10 percent? And for $\phi = 0.5$? (c) A forecaster's record shows that their forecasts vary exactly as much as the outcomes do. Show that their squared errors would be smaller if they shrank every forecast toward the mean by the factor $\rho$, the correlation between forecast and outcome. (Assume both have mean 0 and variance 1.)

<details>
<summary>Solutions</summary>

**P1.** $\mu = 2.5$, so today is 2.5 above it. Forecasts: $2.5 + 1.5 = 4.0$, $2.5 + 0.9 = 3.4$, $2.5 + 0.54 = 3.04$. Standard deviations: $2$, $2\sqrt{1.36} = 2.33$, $2\sqrt{1.36 + 0.1296} = 2.44$. Ranges: $0.1$ to $7.9$; $-1.2$ to $8.0$; $-1.7$ to $7.8$. Far ahead: $2.5$ with standard deviation $2/\sqrt{0.64} = 2.5$, so $-2.4$ to $7.4$.

**P2.** (a) One step: $10 + 0.5\times3 = 11.5$, standard deviation 2. Two steps: 10, standard deviation $2\sqrt{1.25} = 2.24$. (b) A reading two steps ahead contains only shocks that have not happened. (c) Theirs is $10 + 0.4^2\times3 = 10.48$. Yours is 10. The difference is a fifth of a standard deviation, so the wrong model hardly matters here.

**P3.** (a) Write $y - f = (y - m) + (m - f)$. Given what is known, $m - f$ is a constant and $E[y - m] = 0$, so the cross term vanishes: $E[(y - f)^2] = \mathrm{Var}(y) + (m - f)^2$, which is smallest at $f = m$.

(b) $0.81^h < 0.1$ gives $h > \ln0.1/\ln0.81 = 10.9$, so 11 steps. For 0.5: $0.25^h < 0.1$ gives $h > 1.66$, so 2 steps.

(c) $E[(y - f)^2] = 1 + 1 - 2\rho$. With $\rho f$ in place of $f$: $1 + \rho^2 - 2\rho^2 = 1 - \rho^2$. The difference is $2 - 2\rho - 1 + \rho^2 = (1 - \rho)^2 \ge 0$. For example, at $\rho = 0.5$ the error variance falls from 1, no better than always saying "average", to 0.75. Bold forecasters give away accuracy.

</details>

## Flashback

**From [1.4](01-04-moving-averages-and-arma.md):** An ARMA(1,1) has $\phi = 0.8$ and $\theta = -0.3$. Find $\psi_1$, $\psi_2$ and $\psi_3$, and with $\sigma = 1$ the standard deviation of the three-step forecast error.

<details>
<summary>Solution</summary>

$\psi_1 = 0.5$, $\psi_2 = 0.4$, $\psi_3 = 0.32$. Three steps ahead uses $\psi_0, \psi_1, \psi_2$: $\sqrt{1 + 0.25 + 0.16} = 1.19$.

</details>

## Connections

- **Backward:** The $\psi_j$ of [1.4](01-04-moving-averages-and-arma.md) looked like bookkeeping. They are what makes the error formula work for every stationary model at once.
- **Forward:** Everything here assumed that the series comes back to a mean. In [2.2](02-02-trends-and-differences.md) it does not, and the range never stops widening. [5.1](05-01-volatility-comes-in-clusters.md) lets $\sigma$ itself be forecast.
- **Sideways:** The conditional mean as best predictor is the same fact that underlies [regression](../../econometrics/lessons/01-01-conditional-expectation-function.md). Forecasts sliding back to the average are regression to the mean.
