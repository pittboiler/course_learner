# Time Series · Lesson 1.3: Autoregressions

> ⏱ ~15 min · Module 1: Order matters · Builds on: [1.2 Autocorrelation and stationarity](01-02-autocorrelation-and-stationarity.md), [`linalg-refresher` 3.1](../../linalg-refresher/lessons/03-01-eigenvalues-eigenvectors.md) · Unlocks: [1.4 Moving averages and ARMA](01-04-moving-averages-and-arma.md), [2.1 The best forecast, and how wrong it will be](02-01-the-best-forecast-and-how-wrong-it-will-be.md), [3.2 Testing for a unit root](03-02-testing-for-a-unit-root.md)

## Why this matters

In 1927 the statistician Udny Yule looked at 176 years of sunspot counts. They rise and fall roughly every eleven years, but never exactly. The accepted method was to look for a hidden clock, a fixed wave with noise on top. Yule proposed something else: a pendulum being hit by peas thrown by boys. It swings at its own pace, and each pea disturbs it. A two-term equation did the job, and it is still the basic model of the subject.

## The idea

Suppose this quarter's reading is some fraction of the last one, plus a fresh shock. With a fraction of 0.9 a shock is felt for years. With 0.5 it is gone in a few quarters. With 1 it never fades, and with more than 1 it grows and the series explodes. So one number tells you whether the system is stable and how long it remembers.

Now let the reading depend on the last *two*. That adds momentum: where you were and which way you were moving. A system with momentum can overshoot, come back and overshoot the other way. So two numbers can produce cycles without anything cyclical driving them. The shocks are random, and the rhythm is the system's own.

## The formal version

Let $\varepsilon_t$ be white noise with variance $\sigma^2$: the **shocks**. The first-order [**autoregression**](../reference.md#autoregression), AR(1), is

$$y_t = c + \phi\,y_{t-1} + \varepsilon_t .$$

*In words:* a constant, a fraction $\phi$ of the last value, and something new. If $|\phi| < 1$ it is stationary, with

$$\mu = \frac{c}{1-\phi}, \qquad \gamma_0 = \frac{\sigma^2}{1-\phi^2}, \qquad \rho_k = \phi^k.$$

(For the mean, take averages of both sides: $\mu = c + \phi\mu$. For the variance, $\gamma_0 = \phi^2\gamma_0 + \sigma^2$, because the new shock is unrelated to the past.)

For $\phi$ between 0 and 1, a shock has faded by half after its [**half-life**](../reference.md#half-life) $\dfrac{\ln 0.5}{\ln\phi}$.

**Two lags.** The AR(2) is $y_t = c + \phi_1 y_{t-1} + \phi_2 y_{t-2} + \varepsilon_t$. To see what a shock does, try a response of the form $z^t$ in $y_t = \phi_1y_{t-1} + \phi_2y_{t-2}$. It works when

$$\boxed{\ z^2 - \phi_1 z - \phi_2 = 0\ }$$

This is the [**characteristic equation**](../reference.md#characteristic-roots). Each root $z$ is a growth factor per period.

- Stationary if every root has size below 1.
- Two real roots: a mixture of two fading memories. The larger one decides the long run.
- Two complex roots: a fading cycle. Each period the swing shrinks by the factor $\sqrt{-\phi_2}$, and one cycle takes

$$\text{period} = \frac{2\pi}{\arccos\!\left(\dfrac{\phi_1}{2\sqrt{-\phi_2}}\right)}.$$

*In words:* the size of the roots says how fast shocks die, and their angle says how fast the system swings. More lags work the same way, with more roots.

**How many lags?** Fit an AR with $k$ lags and keep the last coefficient. As a function of $k$ this is the [**partial autocorrelation function**](../reference.md#partial-autocorrelation), PACF. It measures what lag $k$ adds once the nearer lags are known. For an AR($p$) it is zero after lag $p$, inside the same band $\pm1.96/\sqrt T$. The ACF cannot tell you this, because it fades gradually for every autoregression.

## Picture

![Responses to a unit shock. With coefficient 0.9 it fades slowly over 24 periods; with 0.5 it is gone in five; the sunspot AR(2) overshoots to 1.34, turns negative after four years, and swings with a period near 10.6 years as it dies out.](assets/01-03-fig1.svg)

## Worked examples

**Example 1.** US GDP growth, in percent a quarter, from 1947 to 2019: $c = 0.50$, $\phi = 0.36$ and $\sigma = 0.87$. The mean is $0.50/0.64 = 0.78$ percent a quarter. The variance is $0.757/0.870 = 0.87$, a standard deviation of 0.93. The half-life is $\ln0.5/\ln0.36 = 0.7$ quarters. Growth remembers last quarter a little and last year hardly at all.

**Example 2 (why you'd care): Yule's sunspots.** Fitted to yearly counts for 1749 to 1924, the years Yule used:

$$y_t = 13.9 + 1.336\,y_{t-1} - 0.650\,y_{t-2} + \varepsilon_t .$$

The discriminant is $1.336^2 - 4(0.650) = -0.815 < 0$, so the roots are complex. Each has size $\sqrt{0.650} = 0.806$. The angle satisfies $\cos\omega = 1.336/(2\times0.806) = 0.829$, so $\omega = 0.594$ radians, and the period is $2\pi/0.594 = 10.6$ years.

Nothing in the equation was told about eleven years. And the model explains why the cycle is irregular. After one full cycle only $0.806^{10.6} = 0.10$ of a shock's swing is left, so each cycle is made mostly of recent shocks and drifts in and out of step. That is why a forecast of sunspots five cycles ahead is no better than the average, whereas a tide table is good for decades.

## Watch out

- **You might think** $\phi = 0.95$ and $\phi = 1$ are nearly the same. Over a few periods they are. In the long run one always comes back and the other never does, and [3.2](03-02-testing-for-a-unit-root.md) is about how hard they are to tell apart.
- **You might think** a cycle in the data needs a cycle in the cause. Random shocks and a system with momentum are enough.
- **You might think** stability needs roots *outside* the unit circle, because a textbook says so. That book solves $1 - \phi_1x - \phi_2x^2 = 0$, whose roots are $1/z$. It is the same condition. Check which equation is meant.

## One-liner

> A system remembers through its own past, and the roots of one small equation tell you how long and to what rhythm.

## Problems

**P1 (🟢)** $y_t = 2 + 0.8\,y_{t-1} + \varepsilon_t$ with $\sigma^2 = 9$. Find the mean, variance, $\rho_3$ and half-life. The series now stands at 20. Where do you expect it to be next period, and in the long run?

**P2 (🟡)** For each, say whether it is stationary, whether it cycles, and how fast it fades. (a) $\phi_1 = 1.2$, $\phi_2 = -0.35$. (b) $\phi_1 = 1.2$, $\phi_2 = -0.72$. (c) $\phi_1 = 0.7$, $\phi_2 = 0.4$.

**P3 (🔴, optional)** Samuelson's 1939 business-cycle model: consumption is $C_t = \alpha Y_{t-1}$, investment responds to its change, $I_t = \beta(C_t - C_{t-1})$, and $Y_t = C_t + I_t + G$. (a) Write $Y_t$ as an AR(2) without shocks. (b) With $\alpha = 0.8$ and $\beta = 0.5$, find the damping and the period. (c) At what $\beta$ do cycles stop fading? Find their period there. What does this suggest about the claim that business cycles need repeated outside shocks?

<details>
<summary>Solutions</summary>

**P1.** Mean $2/0.2 = 10$. Variance $9/0.36 = 25$. $\rho_3 = 0.512$. Half-life $\ln0.5/\ln0.8 = 3.1$ periods. Next period: $2 + 16 = 18$. In the long run: 10.

**P2.** (a) $z^2 - 1.2z + 0.35 = (z - 0.5)(z - 0.7)$. Real roots 0.5 and 0.7: stationary, no cycle, in the long run fading by 0.7 a period. (b) The discriminant is $1.44 - 2.88 < 0$: complex. Size $\sqrt{0.72} = 0.849$, stationary. $\cos\omega = 0.6/0.849 = 0.707$, so $\omega = 45°$ and the period is 8. (c) $z = \frac{0.7 \pm\sqrt{0.49 + 1.6}}{2}$, which is $1.07$ and $-0.37$. The first is above 1, so it explodes, even though each coefficient is below 1.

**P3.** (a) $Y_t = \alpha(1+\beta)Y_{t-1} - \alpha\beta\,Y_{t-2} + G$.

(b) $\phi_1 = 1.2$ and $\phi_2 = -0.4$. The discriminant is $1.44 - 1.6 < 0$. Damping: $\sqrt{0.4} = 0.63$ a period. $\cos\omega = 1.2/(2\times0.632) = 0.949$, so $\omega = 18.4°$ and the period is $360/18.4 = 19.5$. After one period of the cycle almost nothing is left ($0.63^{19.5} \approx 0.0001$).

(c) Fading stops when $\sqrt{\alpha\beta} = 1$, so $\beta = 1/\alpha = 1.25$. Then $\phi_1 = 0.8\times2.25 = 1.8$, $\cos\omega = 0.9$, $\omega = 25.8°$ and the period is 13.9. A self-sustaining cycle of constant size needs $\beta$ to equal exactly one value. Slightly below it the cycle dies, and slightly above it explodes. So a linear model needs fresh shocks to keep cycling, which was Yule's point about the peas.

</details>

## Flashback

**From [1.2](01-02-autocorrelation-and-stationarity.md):** An AR(1) with $\phi = 0.8$ and variance 25 is observed for 180 periods. Find the effective sample size and the standard error of its mean.

<details>
<summary>Solution</summary>

$\frac{1 + 0.8}{1 - 0.8} = 9$, so $T_{\text{eff}} = 20$ and the standard error is $5/\sqrt{20} = 1.12$, against a naive 0.37.

</details>

## Connections

- **Backward:** The geometric decay assumed in [1.2](01-02-autocorrelation-and-stationarity.md) is exactly what an AR(1) has.
- **Forward:** [1.4](01-04-moving-averages-and-arma.md) writes any stationary series as a sum of past shocks. [2.1](02-01-the-best-forecast-and-how-wrong-it-will-be.md) turns these equations into forecasts, and [3.2](03-02-testing-for-a-unit-root.md) asks what happens when $\phi$ may be 1.
- **Sideways:** The roots are the eigenvalues of a small matrix ([eigenvalues](../../linalg-refresher/reference.md#eigenvector-and-eigenvalue)), as [6.1](06-01-vector-autoregressions.md) shows. They are also the poles of a digital filter ([the z-transform](../../signals-systems/reference.md#z-transform)), and the condition "inside the unit circle" is the same one.
