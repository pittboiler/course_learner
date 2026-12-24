# Time Series · Lesson 1.4: Moving averages and ARMA

> ⏱ ~15 min · Module 1: Order matters · Builds on: [1.3 Autoregressions](01-03-autoregressions.md) · Unlocks: [1.5 Fitting and checking a model](01-05-fitting-and-checking-a-model.md), [2.4 Exponential smoothing](02-04-exponential-smoothing.md)

## Why this matters

News reports give inflation as the change over twelve months. This month's figure and last month's share eleven of those twelve months, so the two are bound to be close. Someone who plots the yearly figure sees long smooth waves and starts explaining them. Much of that smoothness was put there by the arithmetic, and in calm decades most of it. It has a recognizable signature, and it differs from the signature of a series that really does remember.

## The idea

An autoregression remembers its own past *value*, so a shock lives on inside it and fades slowly. There is another way to remember: a shock can hit now, hit once more next period, and then be over. A strike cuts output this month, and the catch-up raises it next month. After that nobody would know.

A series built that way is a moving average of shocks. Its memory does not fade. It stops. That is what makes the two kinds easy to tell apart, at least in principle.

The deeper point is that the two are one thing. Follow an autoregression back through time and it becomes a weighted sum of *all* past shocks. Every stationary series can be written like that. So a model is only an economical way to describe a long list of weights.

## The formal version

With $\varepsilon_t$ white noise of variance $\sigma^2$, the first-order [**moving average**](../reference.md#moving-average-process), MA(1), is

$$y_t = \mu + \varepsilon_t + \theta\,\varepsilon_{t-1}.$$

*In words:* today's shock plus a fraction $\theta$ of yesterday's. Two readings next to each other share one shock, and readings further apart share none. So

$$\gamma_0 = (1 + \theta^2)\sigma^2, \qquad \rho_1 = \frac{\theta}{1+\theta^2}, \qquad \rho_k = 0 \text{ for } k > 1.$$

The largest $\rho_1$ can be is one half, at $\theta = 1$. An MA($q$) has $q$ past shocks and an ACF that stops after lag $q$.

**Two answers, one kept.** Replace $\theta$ by $1/\theta$ and $\rho_1$ does not change. We choose the one with $|\theta| < 1$, called [**invertible**](../reference.md#invertibility). Only then can the current shock be worked out from the past readings: $\varepsilon_t = (y_t - \mu) - \theta\varepsilon_{t-1}$, repeated backward, has weights that die out.

**Both at once.** An [**ARMA**](../reference.md#arma)(1,1) has one lag of each:

$$y_t = c + \phi\,y_{t-1} + \varepsilon_t + \theta\,\varepsilon_{t-1}.$$

**One form for all.** Wold's theorem says that every stationary series, apart from any part that is perfectly predictable, can be written as

$$\boxed{\ y_t = \mu + \sum_{j=0}^{\infty}\psi_j\,\varepsilon_{t-j}, \qquad \psi_0 = 1, \quad \sum_j\psi_j^2 < \infty\ }$$

*In words:* a stationary series is its mean plus a weighted sum of present and past surprises. The [**Wold weight**](../reference.md#wold-representation) $\psi_j$ is the effect that a unit shock still has $j$ periods later. For an AR(1), $\psi_j = \phi^j$. For an ARMA(1,1), $\psi_j = \phi^{j-1}(\phi + \theta)$ from $j = 1$ on. The variance is always $\sigma^2\sum\psi_j^2$.

**Reading the signature.**

| | ACF | PACF ([1.3](01-03-autoregressions.md)) |
|---|---|---|
| AR($p$) | fades | stops after $p$ |
| MA($q$) | stops after $q$ | fades |
| ARMA | fades | fades |

## Picture

![Four bar charts. For an AR(1) with coefficient 0.7 the autocorrelations fade from 0.7 and only the first partial autocorrelation is nonzero. For an MA(1) with coefficient 0.7 only the first autocorrelation, 0.47, is nonzero, and the partial autocorrelations fade with alternating signs.](assets/01-04-fig1.svg)

## Worked examples

**Example 1.** A series has $r_1 = 0.4$ and then nothing. Which MA(1)? Solve $0.4 = \theta/(1 + \theta^2)$, or $0.4\theta^2 - \theta + 0.4 = 0$:

$$\theta = \frac{1 \pm \sqrt{1 - 0.64}}{0.8} = 0.5 \text{ or } 2.$$

Take 0.5. A shock has its full effect at once, half its effect next period, and is then forgotten.

**Example 2 (why you'd care): waves made by arithmetic.** Let monthly inflation be white noise: no memory at all. The twelve-month figure adds twelve of them. Two such figures $k$ months apart share $12 - k$ terms, so

$$\rho_k = 1 - \frac{k}{12} \quad (k \le 12), \qquad 0 \text{ after}.$$

At one month the correlation is 0.92, at six months 0.5, and at twelve months it is zero. On a chart this looks like persistent inflation with waves a couple of years long. The test is what happens at lag 12. If the memory were real, an ACF starting at 0.92 and fading geometrically would still be at $0.92^{12} = 0.37$.

This matters whenever windows overlap: ten-year returns computed every year, four-quarter growth computed every quarter, or a 7-day average of daily cases. Fit the model to the changes that do not overlap.

## Watch out

- **You might think** "moving average" here means the smoother of [1.1](01-01-whats-in-a-series.md). They share a name and an arithmetic. That one was a tool applied to data; this one is a claim about how the data arise.
- **You might think** the ACF of real data will stop cleanly. Sampling noise of $\pm1.96/\sqrt T$ blurs it, and with a hundred readings an AR(1) with $\phi = 0.3$ and an MA(1) look the same. They also forecast almost the same, so the mistake is cheap.
- **You might think** a negative $\rho_1$ near $-0.5$ is an interesting discovery. First check whether somebody took differences of a series that did not need it. The difference of white noise, $\varepsilon_t - \varepsilon_{t-1}$, has $\rho_1 = -0.5$ exactly.

## One-liner

> Every stationary series is a weighted sum of past surprises; an autoregression's weights fade, and a moving average's stop.

## Problems

**P1 (🟢)** $y_t = 5 + \varepsilon_t - 0.5\,\varepsilon_{t-1}$ with $\sigma^2 = 4$. Find the mean, the variance, $\rho_1$ and $\rho_2$. After an unusually high reading, is the next one likely to be above or below 5?

**P2 (🟡)** A quantity follows an AR(1) with $\phi = 0.8$ and variance 4. A survey measures it with independent errors of variance 1. (a) Find $\rho_1$, $\rho_2$ and $\rho_3$ of the *measured* series. (b) An analyst fits an AR(1), matching $\rho_1$. What half-life do they report, and what is the truth? (c) What in the ACF should have warned them?

**P3 (🔴, optional)** An ARMA(1,1) has $\phi = 0.9$ and $\theta = -0.5$, with $\sigma^2 = 1$. (a) Find $\psi_1$, $\psi_2$ and $\psi_3$, and the sum of all the weights. (b) Compare the sum with that of an AR(1) with $\phi = 0.9$. What does the sum mean? (c) Find the variance and $\rho_1$.

<details>
<summary>Solutions</summary>

**P1.** Mean 5, variance $4(1.25) = 5$, $\rho_1 = -0.5/1.25 = -0.4$, $\rho_2 = 0$. Below: a high reading usually came from a positive shock, half of which is taken back.

**P2.** (a) The errors add 1 to the variance and nothing to the covariances: $\rho_k = 4(0.8^k)/5$, so $0.64$, $0.512$, $0.410$.

(b) They report $\phi = 0.64$ and a half-life of $\ln0.5/\ln0.64 = 1.55$ periods. The truth is 3.1. Measurement error makes a persistent series look forgetful.

(c) From lag 1 on, each bar is 0.8 of the one before, but lag 1 itself is 0.64 and not 0.8. An AR(1) would have the same ratio from the start. A drop at first and a geometric fade after it is the signature of an ARMA(1,1), which is what an AR(1) plus white noise is. [4.1](04-01-signal-and-noise.md) builds on this.

**P3.** (a) $\psi_1 = 0.9 - 0.5 = 0.4$, $\psi_2 = 0.36$, $\psi_3 = 0.324$. The sum is $1 + 0.4/(1 - 0.9) = 5$.

(b) For the AR(1): $1/(1 - 0.9) = 10$. The sum is the total effect of a unit shock, added over all future periods. If $y$ is a growth rate, it is how far the *level* finally moves. The two models have the same fading rate and differ by a factor of two in the total.

(c) $\sum\psi_j^2 = 1 + 0.16/(1 - 0.81) = 1.842$. The covariance at lag 1 is $\sum\psi_j\psi_{j+1} = 0.4 + 0.16\times0.9/0.19 = 1.158$. So $\rho_1 = 1.158/1.842 = 0.63$.

</details>

## Flashback

**From [1.3](01-03-autoregressions.md):** $y_t = 1.0\,y_{t-1} - 0.5\,y_{t-2} + \varepsilon_t$. Is it stationary? Find its period and the share of a swing left after one period of the cycle.

<details>
<summary>Solution</summary>

The discriminant is $1 - 2 = -1$: complex roots of size $\sqrt{0.5} = 0.707$, so it is stationary. $\cos\omega = 1/(2\times0.707) = 0.707$, so $\omega = 45°$ and the period is 8. After eight periods $0.707^8 = 0.0625$ is left.

</details>

## Connections

- **Backward:** The AR(1) of [1.3](01-03-autoregressions.md) is the special case $\psi_j = \phi^j$.
- **Forward:** [1.5](01-05-fitting-and-checking-a-model.md) chooses among these models with data. In [2.1](02-01-the-best-forecast-and-how-wrong-it-will-be.md) the Wold weights give the error of every forecast, and in [6.2](06-02-shocks-and-impulse-responses.md) they become impulse responses for several series at once.
- **Sideways:** The $\psi_j$ are the impulse response of a linear filter whose input is white noise ([z-transform](../../signals-systems/reference.md#z-transform)). Moving averages of random numbers can even look like business cycles, which is the subject of [5.3](05-03-cycles-and-the-spectrum.md).
