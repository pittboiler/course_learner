# Time Series · Lesson 2.4: Exponential smoothing

> ⏱ ~15 min · Module 2: Forecasting · Builds on: [2.2 Trends and differences](02-02-trends-and-differences.md), [2.3 Seasons](02-03-seasons.md) · Unlocks: [2.5 Testing a forecast honestly](02-05-testing-a-forecast-honestly.md), [4.1 Signal and noise](04-01-signal-and-noise.md)

## Why this matters

A supermarket chain needs a forecast tonight for each of 40,000 products in each of 500 shops. Nobody will inspect twenty million autocorrelation plots. For sixty years the working answer has been a rule you can state in one sentence: move your estimate part of the way toward what just happened. Robert Brown worked it out for the US Navy in 1944 to track submarines, later used it for spare parts, and it is still hard to beat.

## The idea

You keep a running estimate of the level. A new number arrives, and it differs from what you expected. Do you ignore the difference, because it is probably noise? Do you adopt it entirely, because the world has changed? You go part of the way. How far is one number, between 0 and 1.

That is all of simple smoothing. If the series also climbs, keep a second running estimate, for the slope. If it has a season, keep twelve more, one for each month. Each is updated the same way, by going part of the distance.

## The formal version

Let $\ell_t$ be the estimated level after seeing $y_t$. [**Simple exponential smoothing**](../reference.md#exponential-smoothing) is

$$\boxed{\ \ell_t = \ell_{t-1} + \alpha\,e_t, \qquad e_t = y_t - \ell_{t-1}\ } \qquad 0 \le \alpha \le 1.$$

*In words:* new estimate = old estimate + a fraction $\alpha$ of the surprise. The forecast for every future period is $\ell_t$.

Substitute backward, and the level is a weighted average of all past readings with weights $\alpha, \alpha(1 - \alpha), \alpha(1 - \alpha)^2, \dots$ The average age of the information in it is $(1 - \alpha)/\alpha$ periods. With $\alpha = 0.25$ that is 3 periods.

**A slope too.** Holt's method carries a slope $b_t$ and expects $\ell_{t-1} + b_{t-1}$:

$$\begin{aligned} e_t &= y_t - (\ell_{t-1} + b_{t-1}), \\ \ell_t &= \ell_{t-1} + b_{t-1} + \alpha\,e_t, \\ b_t &= b_{t-1} + \alpha\beta\,e_t. \end{aligned}$$

The forecast is $\ell_t + h\,b_t$. Lines drawn far into the future are usually wrong, so the [**damped trend**](../reference.md#damped-trend) lets the slope fade by a factor $\phi < 1$ each period:

$$\hat y_{t+h|t} = \ell_t + (\phi + \phi^2 + \dots + \phi^h)\,b_t \;\longrightarrow\; \ell_t + \frac{\phi}{1-\phi}\,b_t .$$

*In words:* expect some more growth, then a leveling off.

**A season too.** [**Holt–Winters**](../reference.md#holt-winters) multiplies or adds a factor for each month, and updates that factor once a year when its month comes round.

**It is an ARIMA in disguise.** From $y_t = \ell_{t-1} + e_t$,

$$\Delta y_t = \ell_{t-1} - \ell_{t-2} + e_t - e_{t-1} = e_t - (1 - \alpha)\,e_{t-1}.$$

*In words:* simple smoothing is exactly the best forecast for an ARIMA(0,1,1) with $\theta = -(1 - \alpha)$. So the error range comes free. Each surprise moves the future level by $\alpha$, so $\psi_j = \alpha$ and

$$\mathrm{Var}(h\text{-step error}) = \sigma^2\left[1 + (h - 1)\alpha^2\right].$$

## Picture

![Annual flow of the Nile from 1871 to 1970, falling suddenly near 1900. A level with α of 0.25 drops within five years. A level with α of 0.05 takes more than twenty years to come down.](assets/02-04-fig1.svg)

## Worked examples

**Example 1.** The level is 100 and $\alpha = 0.3$. The next three readings are 110, 104 and 90.

$100 + 0.3(10) = 103$. Then $103 + 0.3(1) = 103.3$. Then $103.3 + 0.3(-13.3) = 99.3$.

The forecast for every later period is 99.3. The bad reading of 90 pulled the estimate down by 4 and not by 13.

**Example 2 (why you'd care): the Nile.** A hundred yearly flows at Aswan, in units of 100 million cubic meters. The $\alpha$ with the smallest squared one-step errors is 0.25, with an error standard deviation of 143.5. The final level, after 1970, is 804.

Forecast for 1971: $804 \pm 281$. For 1980, ten years ahead: still 804, with standard deviation $143.5\sqrt{1 + 9(0.0625)} = 179$, so $\pm 352$. The range grows slowly, because only a quarter of each year's surprise is lasting.

Compare a pure random walk ($\alpha = 1$), where ten steps would multiply the standard deviation by $\sqrt{10}$, and a constant mean ($\alpha = 0$), where nothing would. $\alpha$ is a dial between the two answers in [2.2](02-02-trends-and-differences.md).

The picture also shows the method's weak spot. The flow fell all at once, near 1899. Smoothing spreads the discovery over years. [3.5](03-05-breaks.md) treats the fall as one event.

## Watch out

- **You might think** a small $\alpha$ is the safe, stable choice. It is slow. If the level changes by 10, simple smoothing with $\alpha = 0.05$ has noticed only 40 percent of it ten periods later.
- **You might think** simple smoothing will do for a climbing series. It trails behind. On a steady slope $b$ its one-step forecast is always low by $b/\alpha$. Use a method with a slope.
- **You might think** a method with more parts must win. An undamped slope estimated from a few good years, extended ten years out, is one of the most common ways to make a terrible forecast.

## One-liner

> Move part of the way toward each surprise; how far you move is how much of a surprise you believe is permanent.

## Problems

**P1 (🟢)** The level is 40 and $\alpha = 0.2$. Readings of 50, 45 and 60 arrive. Find the level after each. What weight does the 50 carry in the final level?

**P2 (🟡)** Holt's method has level 200, slope 5, $\alpha = 0.4$ and $\beta = 0.2$. The next reading is 215. (a) Update both. (b) Forecast three periods ahead. (c) Do the same with a damping factor of 0.8 applied to the slope from here on, and find where the forecast finally levels off.

**P3 (🔴, optional)** (a) Show that $\rho_1$ of $\Delta y_t$ under simple smoothing is $-(1 - \alpha)/[1 + (1 - \alpha)^2]$. (b) For the Nile, $r_1$ of the differences is $-0.40$ with $T = 99$. What $\alpha$ does this suggest? (c) What $\rho_1$ would $\alpha = 0.25$ imply, and is $-0.40$ inconsistent with it? What does this say about guessing coefficients from an ACF?

<details>
<summary>Solutions</summary>

**P1.** $42$, then $42 + 0.2(3) = 42.6$, then $42.6 + 0.2(17.4) = 46.08$. The 50 has weight $0.2\times0.8^2 = 0.128$. (Check: $0.128\times50 + 0.16\times45 + 0.2\times60 + 0.512\times40 = 6.4 + 7.2 + 12 + 20.48 = 46.08$ ✓.)

**P2.** (a) Expected 205, surprise 10. Level $205 + 4 = 209$. Slope $5 + 0.08\times10 = 5.8$. (b) $209 + 17.4 = 226.4$. (c) $209 + (0.8 + 0.64 + 0.512)(5.8) = 209 + 11.3 = 220.3$. It levels off at $209 + 4\times5.8 = 232.2$.

**P3.** (a) $\Delta y_t$ is an MA(1) with $\theta = -(1 - \alpha)$, and $\rho_1 = \theta/(1 + \theta^2)$ from [1.4](01-04-moving-averages-and-arma.md).

(b) Solve $0.40\,\theta^2 + \theta + 0.40 = 0$: $\theta = (-1 + \sqrt{1 - 0.64})/0.8 = -0.5$, so $\alpha = 0.5$.

(c) $-0.75/1.5625 = -0.48$. The standard deviation of $r_1$ is at most $1/\sqrt{99} = 0.10$, so $-0.40$ is well within reach of $-0.48$. Near $-0.5$ the curve is flat: a small change in $\rho_1$ means a large change in $\alpha$. An ACF is good for choosing the kind of model and poor for estimating it. Use least squares or likelihood.

</details>

## Flashback

**From [2.3](02-03-seasons.md):** Monthly log changes in prices were 0.4 in each of the past 12 months. The next three months bring 0.2 each. Find year-on-year inflation and the three-month annualized rate at the end.

<details>
<summary>Solution</summary>

$9\times0.4 + 3\times0.2 = 4.2$ percent, down from 4.8. Three-month annualized: $4\times0.6 = 2.4$ percent.

</details>

## Connections

- **Backward:** ARIMA ([2.2](02-02-trends-and-differences.md)) and smoothing were invented separately and look different. For the simple cases they are the same forecast.
- **Forward:** Where does the right $\alpha$ come from? [4.1](04-01-signal-and-noise.md) and [4.2](04-02-the-kalman-filter.md) derive it from two variances: how noisy the readings are, and how much the level really moves. [2.5](02-05-testing-a-forecast-honestly.md) tests these methods against each other.
- **Sideways:** "Old estimate plus a fraction of the surprise" is also how economists first modeled what people expect inflation to be, how neural networks average their gradients ([momentum](../../deep-learning/reference.md#momentum)), and how an engineer builds a one-line low-pass filter.
