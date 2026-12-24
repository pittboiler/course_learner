# Time Series · Lesson 2.3: Seasons

> ⏱ ~15 min · Module 2: Forecasting · Builds on: [1.1 What's in a series](01-01-whats-in-a-series.md), [2.2 Trends and differences](02-02-trends-and-differences.md) · Unlocks: [2.4 Exponential smoothing](02-04-exponential-smoothing.md), [6.5 Reading a series from start to finish](06-05-reading-a-series-from-start-to-finish.md)

## Why this matters

US consumer prices in November 2026 were 3.7 percent higher than a year before. Suppose that from then on prices rise a calm 0.2 percent every month. By May 2027 the headline will say 2.2 percent, and commentators will discuss why inflation fell. Nothing will have changed that month except which month from the year before drops out of the comparison. Seasons and anniversaries play tricks on readers of data, and both can be handled.

## The idea

For a monthly series there are two natural things to compare with: last month, and the same month last year. A good model uses both. It says that this July should differ from this June by about as much as last July differed from last June.

When a surprise arrives, the model asks how to share it out. Is this a higher level, which will last? Is it a change in what July is like, which will be back in twelve months? Or is it nothing, and will be gone by August? The two coefficients of the best-known seasonal model are the answers to those questions.

## The formal version

Write $\Delta y_t = y_t - y_{t-1}$ for the ordinary difference and $\Delta_{12}y_t = y_t - y_{t-12}$ for the [**seasonal difference**](../reference.md#seasonal-difference). Doing both gives

$$w_t = \Delta\Delta_{12}\,y_t = (y_t - y_{t-1}) - (y_{t-12} - y_{t-13}).$$

*In words:* this month's change, less the change in the same month last year. It is zero if the season repeats exactly on a straight trend.

Box and Jenkins modeled airline traffic (in logs) by letting $w_t$ be a moving average at lags 1 and 12:

$$\boxed{\ w_t = \varepsilon_t + \theta\,\varepsilon_{t-1} + \Theta\,\varepsilon_{t-12} + \theta\Theta\,\varepsilon_{t-13}\ }$$

This [**airline model**](../reference.md#airline-model) fits a remarkable range of monthly series. (Its full name is ARIMA(0,1,1)(0,1,1)$_{12}$; capital letters refer to the season.) Usually $\theta$ and $\Theta$ are negative. Following a unit surprise through the equation gives its lasting effects:

- the *level* moves up by $1 + \theta$ at once, and by a further $(1 + \theta)(1 + \Theta)$ with each year that passes, because a part of the surprise is read as faster growth;
- the *same month next year* gets a further $1 + \Theta$.

*In words:* $\theta$ near $-1$ means surprises are mostly passing noise, and $\Theta$ near $-1$ means the seasonal pattern hardly ever changes.

**The forecast** sets unknown future shocks to zero. For one month ahead,

$$\hat y_{T+1|T} = y_T + (y_{T-11} - y_{T-12}) + \theta\,\varepsilon_T + \Theta\,\varepsilon_{T-11} + \theta\Theta\,\varepsilon_{T-12}.$$

*In words:* today, plus last year's step between these two months, plus corrections for recent surprises.

**Year-on-year rates.** In logs, the yearly change moves from one month to the next by

$$\Delta_{12}y_t - \Delta_{12}y_{t-1} = \Delta y_t - \Delta y_{t-12}.$$

*In words:* the headline moves by this month's change *minus the one dropping out*. The part due to the second term is called a [**base effect**](../reference.md#base-effect).

## Picture

![Monthly airline passengers from 1955 to 1960, with peaks every summer rising from about 360 to 620 thousand. The forecast for 1961 and 1962 repeats the pattern with summer peaks near 670 and 740 thousand and a band that widens to 580 to 930 in July 1962.](assets/02-03-fig1.svg)

## Worked examples

**Example 1.** Take the quarterly sales of [1.1](01-01-whats-in-a-series.md): 88, 106, 102, 116, 96, 114, 110, 124. Use the quarterly airline model with $\theta = -0.4$ and $\Theta = -0.56$, and suppose past surprises were zero.

Forecast for the next Q1: $124 + (96 - 116) = 104$. The actual figure is 101, a surprise of $-3$. Forecast for the next Q2:

$$101 + (114 - 96) + (-0.4)(-3) = 120.2.$$

Before the surprise you would have said 122 for that Q2. So 1.8 of the 3 lost are taken as lasting (that is, $1 + \theta = 0.6$ of it), and 1.2 as bad luck.

**Example 2 (why you'd care): the airline, and the anniversary.** Fitted to 1949 to 1960, $\theta = -0.40$, $\Theta = -0.56$ and $\sigma = 0.037$. The errors are in logs, so a typical monthly surprise is 3.7 percent. The forecast for July 1961 is 670 thousand passengers, with a range from 590 to 761. Two differences and two coefficients describe twelve years of growth and a strong season.

Now the inflation puzzle from the start. The seasonally adjusted price index stood at 337.2 in November 2026 and 325.1 a year earlier. Between February and May 2026 it had jumped 2.0 percent, from 327.5 to 334.0. If prices rise 0.2 percent a month from November, the index in May 2027 is $337.2\times1.002^6 = 341.3$, and

$$\frac{341.3}{334.0} - 1 = 2.2\%.$$

The spring jump has dropped out of the window. To see the current pace, look at the last three or six months, annualized and adjusted. From May to November 2026 prices rose 0.96 percent, about 1.9 percent a year. The headline of 3.7 percent was already mostly history.

## Watch out

- **You might think** seasonal adjustment is subtraction of a fixed pattern. Agencies let the pattern drift slowly, and re-estimate it each year, so old numbers change. After a huge shock in one spring, the program may mistake part of it for a new season and distort later springs.
- **You might think** "same month last year" always compares like with like. Easter moves between March and April, and some Marches have five weekends. Agencies correct for both.
- **You might think** you should adjust first and model second. If you want to forecast the raw number, model it with its season. Adjustment uses later data to correct earlier data, which a forecaster does not have ([2.5](02-05-testing-a-forecast-honestly.md)).

## One-liner

> Compare with last month and with last year at once, and decide how much of each surprise to believe.

## Problems

**P1 (🟢)** A shop's sales: last July 300, last August 340, this July 330. Forecast this August with no corrections, (a) adding last year's step, (b) multiplying by last year's ratio. (c) Which would you prefer if swings have grown with the level?

**P2 (🟡)** A price index rose 0.3 percent in every month except one: last March, when it rose 1.5 percent. Using log changes, find year-on-year inflation in the February before that March, in that March, in the February eleven months later, and in the March after that. When did the underlying pace change?

**P3 (🔴, optional)** For the monthly airline model, follow a unit surprise at time 0. (a) Show that $y$ is $1 + \theta$ higher in months 1 to 11. (b) Show that it is $(1 + \theta) + (1 + \Theta)$ higher in month 12. (c) With $\theta = -0.4$ and $\Theta = -0.56$, find the effect in months 1, 12 and 13. (d) What series do you get with $\theta = -1$ and $\Theta = -1$?

<details>
<summary>Solutions</summary>

**P1.** (a) $330 + 40 = 370$. (b) $330\times340/300 = 374$. (c) The ratio, which is the additive rule applied to logs.

**P2.** February: $12\times0.3 = 3.6$. That March: $11\times0.3 + 1.5 = 4.8$. It stays at 4.8 for the following eleven months, since the jump remains inside the window. In the March after, the jump drops out: 3.6. The underlying pace never changed. There was one jump in the *level*, which the yearly rate shows as a year of higher inflation and then a "fall".

**P3.** With only $\varepsilon_0 = 1$: $w_0 = 1$, $w_1 = \theta$, $w_{12} = \Theta$, $w_{13} = \theta\Theta$. Recover $y_t = w_t + y_{t-1} + y_{t-12} - y_{t-13}$, starting from zeros.

(a) $y_0 = 1$, $y_1 = \theta + 1$, and for months 2 to 11 nothing is added, so $y_t = y_{t-1} = 1 + \theta$.

(b) $y_{12} = \Theta + y_{11} + y_0 = \Theta + (1 + \theta) + 1$.

(c) Month 1: $0.6$. Month 12: $0.6 + 0.44 = 1.04$. Month 13: $\theta\Theta + y_{12} + y_1 - y_0 = 0.224 + 1.04 + 0.6 - 1 = 0.864$, which is $(1 + \theta) + (1+\theta)(1+\Theta)$. The level has taken another step, of $0.264$, and it takes one like it every year.

(d) Month 1 on: $1 + \theta = 0$, and month 12: $0$. No surprise has any lasting effect: a fixed trend and a fixed season plus white noise. The model includes the fixed pattern of [1.1](01-01-whats-in-a-series.md) as an extreme case.

</details>

## Flashback

**From [1.5](01-05-fitting-and-checking-a-model.md):** $T = 144$ residuals have $r_1 = 0.05$ and $r_{12} = 0.30$. Is either outside the white-noise band? What does the pattern suggest?

<details>
<summary>Solution</summary>

The band is $\pm1.96/12 = \pm0.163$. $r_1$ is inside and $r_{12}$ is well outside: there is a season left in the residuals. Add a seasonal term.

</details>

## Connections

- **Backward:** [1.1](01-01-whats-in-a-series.md) treated the season as fixed. Here it may evolve, and $\Theta$ says how fast.
- **Forward:** [2.4](02-04-exponential-smoothing.md) reaches nearly the same forecasts by a different road. [6.5](06-05-reading-a-series-from-start-to-finish.md) fits this model to carbon dioxide.
- **Sideways:** What the price index contains is in [macroeconomics](../../macro-refresher/reference.md#consumer-price-index). Removing the frequency of one cycle a year is a filter in the sense of [5.3](05-03-cycles-and-the-spectrum.md).
