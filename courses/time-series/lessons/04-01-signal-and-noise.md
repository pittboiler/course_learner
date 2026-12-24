# Time Series · Lesson 4.1: Signal and noise

> ⏱ ~15 min · Module 4: Hidden states · Builds on: [2.4 Exponential smoothing](02-04-exponential-smoothing.md), [1.4 Moving averages and ARMA](01-04-moving-averages-and-arma.md) · Unlocks: [4.2 The Kalman filter](04-02-the-kalman-filter.md), [4.3 Filling gaps, and splitting trend from cycle](04-03-filling-gaps-and-splitting-trend-from-cycle.md)

## Why this matters

A poll moves five points in a week. Did the voters change their minds, or did the pollster reach different people? A thermometer jumps two degrees. Is it warmer, or is the sensor poor? Almost nothing we want to know is measured directly. What we have is a reading, and the reading is the truth plus something else. If you write down both parts, you can work out how much of each movement to believe.

## The idea

Imagine watching a boat at night through fog. The boat drifts. Your sightings are blurred. A jump between two sightings could be the boat or the blur.

One sighting cannot tell you which. A long run of them can, because the two behave differently. The boat's drift *accumulates*: where it goes this minute is where it starts the next. The blur does not accumulate, and each sighting has a fresh error. So a blurred jump tends to be reversed at the next sighting, and a real one is not. Look at whether movements stick, and you can estimate how much of the movement is real without ever having seen the boat clearly.

## The formal version

Let $\mu_t$ be the hidden level, the **state**, which now moves over time, and let $y_t$ be the reading. The [**local level model**](../reference.md#local-level-model) is

$$\boxed{\ \begin{aligned} y_t &= \mu_t + \varepsilon_t, & \mathrm{Var}(\varepsilon_t) &= \sigma_\varepsilon^2 &&\text{(reading)}\\ \mu_{t+1} &= \mu_t + \eta_t, & \mathrm{Var}(\eta_t) &= \sigma_\eta^2 &&\text{(state)}\end{aligned}\ }$$

*In words:* the level is a random walk, and we see it through noise. The two kinds of shock are independent. Everything depends on their ratio, the [**signal-to-noise ratio**](../reference.md#signal-to-noise-ratio)

$$q = \frac{\sigma_\eta^2}{\sigma_\varepsilon^2}.$$

With $q = 0$ the level never moves, and you should average all the readings. With $q$ very large the readings are nearly exact, and you should believe the last one.

**What it implies for the data.** The change in the reading is $\Delta y_t = \eta_{t-1} + \varepsilon_t - \varepsilon_{t-1}$, so

$$\mathrm{Var}(\Delta y_t) = \sigma_\eta^2 + 2\sigma_\varepsilon^2, \qquad \mathrm{Cov}(\Delta y_t, \Delta y_{t-1}) = -\sigma_\varepsilon^2, \qquad \rho_1 = \frac{-1}{2 + q}.$$

*In words:* noise makes changes reverse, and the size of the reversal *is* the noise variance. All further autocorrelations are zero. That is an MA(1) in differences, so the local level model is the ARIMA(0,1,1) of [2.4](02-04-exponential-smoothing.md) with its parts given names. The best $\alpha$ is fixed by $q$, as [4.2](04-02-the-kalman-filter.md) shows.

**One form for many models.** A [**state-space model**](../reference.md#state-space-model) has the same two lines with vectors: a state that moves by a matrix rule and a reading that is a combination of its parts plus noise.

| Hidden state | Gives |
|---|---|
| a level that drifts | simple smoothing |
| a level and a slope | Holt's method |
| level, slope and 12 seasonal terms | a series with trend and season |
| an AR(1) quantity read with noise | an ARMA(1,1) |
| position and velocity | tracking a vehicle or a planet |

One algorithm, the filter of [4.2](04-02-the-kalman-filter.md), handles them all.

## Picture

![A chain of four circles, the hidden levels, linked by arrows labeled plus eta. From each circle an arrow labeled plus noise epsilon leads down to a square, the reading at that time. The squares are not linked to each other.](assets/04-01-fig1.svg)

## Worked examples

**Example 1.** Support for a candidate drifts with $\sigma_\eta = 1$ point a week, and a weekly poll has error $\sigma_\varepsilon = 3$ points. Then $q = 1/9$. The change between two polls has variance $1 + 2\times9 = 19$, a standard deviation of 4.4 points. A five-point jump is a little over one standard deviation: an ordinary week.

How much of a change should you believe? The real part has 1 of the 19 units of variance. On average only 5 percent of the *change* between two polls is real. (You can do better by using all the earlier polls, which is the next lesson.)

**Example 2 (why you'd care): the Nile's two variances.** Fitted by maximum likelihood to the hundred yearly flows, $\sigma_\varepsilon^2 = 15{,}099$ and $\sigma_\eta^2 = 1{,}469$. So a year's flow differs from the underlying level by a standard deviation of 123 units, and the level itself moves by about 38 a year. $q = 0.097$ and $\rho_1 = -1/2.097 = -0.48$.

Of the variance of a year-to-year change, $1{,}469/(1{,}469 + 30{,}198) = 5$ percent is a change in the level. Someone managing a reservoir should not react much to one dry year. But the changes that do occur are *permanent*, so ten dry years in a row mean something very different from ten times one dry year.

You can also get rough values by hand. The differences have variance 27,983 and lag-1 covariance $-11{,}250$. That gives $\sigma_\varepsilon^2 = 11{,}250$ and $\sigma_\eta^2 = 27{,}983 - 22{,}500 = 5{,}483$. The answers differ a lot from the likelihood values: a hundred readings pin down $q$ only loosely.

## Watch out

- **You might think** the state is just the smoothed series. The state is what is really there, according to the model. The smooth line is an estimate of it, with an error that you can calculate and should show.
- **You might think** noise in the reading is harmless because it averages out. It does in an average. In a *change*, or in a regression on a lagged value, it does not: it makes persistence look smaller than it is ([1.4](01-04-moving-averages-and-arma.md), P2).
- **You might think** the two variances can always be told apart. They can be here because one accumulates and the other does not. If the noise itself has memory, the same data can fit very different stories.

## One-liner

> Real changes stick and noise reverses, so the pattern of reversals tells you how much of what you see is real.

## Problems

**P1 (🟢)** A local level model has $\sigma_\varepsilon = 2$ and $\sigma_\eta = 1$. Find $q$, the standard deviation of $\Delta y_t$, and $\rho_1$ of $\Delta y_t$. Is a change of 6 remarkable?

**P2 (🟡)** The changes in a series have variance 10 and lag-1 covariance $-4$, with nothing at longer lags. (a) Find $\sigma_\varepsilon^2$, $\sigma_\eta^2$ and $q$. (b) What would a lag-1 covariance of $+1$ mean? (c) What would variance 10 and covariance $-5$ mean?

**P3 (🔴, optional)** A quantity follows an AR(1) with coefficient $\phi$ and is read with independent white noise. Let $s$ be the share of the reading's variance that is real. (a) Show that the reading has $\rho_k = s\,\phi^k$. (b) A series has $\rho_1 = 0.60$ and $\rho_2 = 0.54$. Find $\phi$ and $s$. (c) Compare the true half-life with what an analyst who fits an AR(1) to the reading would report. (d) Write the AR(2) $y_t = \phi_1y_{t-1} + \phi_2y_{t-2} + \varepsilon_t$ in state-space form with the state $(y_t, y_{t-1})$.

<details>
<summary>Solutions</summary>

**P1.** $q = 0.25$. Variance $1 + 8 = 9$, standard deviation 3. $\rho_1 = -4/9 = -0.44$. A change of 6 is two standard deviations: it happens about once in twenty periods. Mildly remarkable.

**P2.** (a) $\sigma_\varepsilon^2 = 4$, $\sigma_\eta^2 = 10 - 8 = 2$, $q = 0.5$. (b) The model cannot produce a positive covariance, because $-\sigma_\varepsilon^2 \le 0$. Changes that continue instead of reversing suggest a slope that moves, or noise with memory. (c) $\sigma_\eta^2 = 0$: $\rho_1 = -0.5$, and the level is constant. The series was a mean plus white noise and should not have been differenced ([2.2](02-02-trends-and-differences.md)).

**P3.** (a) The noise adds to the variance and to no covariance: $\gamma_k = \phi^k\gamma_0^{\text{real}}$ for $k \ge 1$, divided by $\gamma_0^{\text{real}}/s$.

(b) $\phi = 0.54/0.60 = 0.9$ and $s = 0.60/0.9 = 0.67$. A third of the variance is measurement noise.

(c) True: $\ln0.5/\ln0.9 = 6.6$ periods. Reported: $\ln0.5/\ln0.6 = 1.4$ periods.

(d) State: $\begin{pmatrix}y_t\\ y_{t-1}\end{pmatrix} = \begin{pmatrix}\phi_1 & \phi_2\\ 1 & 0\end{pmatrix}\begin{pmatrix}y_{t-1}\\ y_{t-2}\end{pmatrix} + \begin{pmatrix}\varepsilon_t\\ 0\end{pmatrix}$. Reading: the first element, with no noise. (The eigenvalues of this matrix are the roots in [1.3](01-03-autoregressions.md).)

</details>

## Flashback

**From [3.5](03-05-breaks.md):** Thirty readings average 20 and the next thirty average 23, with a variance of 25 within each part. Compute $F$, and decide for a date known in advance and for one found by searching.

<details>
<summary>Solution</summary>

$F = 9/[25(1/30 + 1/30)] = 5.4$. Above 4 (the known-date value for $T = 60$), below 8.85. Known: a break. Searched: not established.

</details>

## Connections

- **Backward:** [2.4](02-04-exponential-smoothing.md) gave a rule with a dial $\alpha$. This lesson gives the reason a dial is needed.
- **Forward:** [4.2](04-02-the-kalman-filter.md) derives the best estimate of the state from readings so far, and [4.3](04-03-filling-gaps-and-splitting-trend-from-cycle.md) from all readings.
- **Sideways:** This is the robot's problem in [state estimation](../../robotics/lessons/04-05-localization.md) and the engineer's in [observers](../../control-systems/lessons/05-04-pole-placement-observers.md). A hidden state with a few discrete values gives a [hidden Markov model](../../computational-biology/lessons/03-01-markov-chains-to-hmms.md), used in [4.4](04-04-regimes.md).
