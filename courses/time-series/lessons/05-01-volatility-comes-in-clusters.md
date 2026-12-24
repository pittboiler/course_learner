# Time Series · Lesson 5.1: Volatility comes in clusters

> ⏱ ~15 min · Module 5: Volatility and cycles · Builds on: [1.4 Moving averages and ARMA](01-04-moving-averages-and-arma.md), [2.1 The best forecast, and how wrong it will be](02-01-the-best-forecast-and-how-wrong-it-will-be.md) · Unlocks: [5.2 Measuring risk](05-02-measuring-risk.md)

## Why this matters

You cannot predict whether the stock market will rise or fall tomorrow. You *can* predict, and quite well, whether it will move a lot. After days when the S&P 500 moved by more than 3 percent, the next day's move averaged 2.2 percent. After days when it moved less than half a percent, the next averaged 0.6. Pension funds, option traders and bank regulators live on that difference.

## The idea

Up to now a shock was a draw with a fixed spread. In financial data the spread itself has a memory. News arrives in bursts, and nervous people trade more. A wild day leaves the market jumpy for weeks, and calm feeds calm.

So keep a running estimate of the size of the shocks, just as [2.4](02-04-exponential-smoothing.md) kept a running estimate of the level. Each day, look at the square of today's move. If it was larger than expected, raise the estimate, and otherwise let it slide back toward normal. The direction of the next move stays a coin toss. Its size does not.

This also explains why extreme days are so common. A mixture of calm days and wild days has far more extremes than any single bell curve.

## The formal version

Let $r_t$ be the [**return**](../reference.md#log-return), $100\times\Delta\ln(\text{price})$, with its small mean removed. Write

$$r_t = \sigma_t\,z_t,$$

where $z_t$ is an independent draw with mean 0 and variance 1, and $\sigma_t$ is the **volatility**, known the evening before. The [**GARCH(1,1)**](../reference.md#garch) model (Bollerslev 1986) updates the variance by

$$\boxed{\ \sigma_{t+1}^2 = \omega + \alpha\,r_t^2 + \beta\,\sigma_t^2\ }$$

*In words:* tomorrow's variance is a constant, plus a share of today's squared move, plus a share of today's variance. With $\beta = 0$ it is Engle's ARCH(1) of 1982. (Here $\omega$, $\alpha$ and $\beta$ are the model's own coefficients, not those of [3.1](03-01-regression-when-errors-remember.md) or [2.4](02-04-exponential-smoothing.md).)

The sum $\alpha + \beta$ is the [**persistence**](../reference.md#volatility-persistence). If it is below 1, the variance returns to a long-run value $V$, and the forecast $h$ days ahead slides back to it:

$$V = \frac{\omega}{1 - \alpha - \beta}, \qquad E_t[\sigma_{t+h}^2] = V + (\alpha + \beta)^{h-1}\,(\sigma_{t+1}^2 - V).$$

*In words:* the same shape as an AR(1) forecast, applied to the variance. In fact $r_t^2$ follows an ARMA(1,1) with autoregressive coefficient $\alpha + \beta$.

**Over several days,** if returns are uncorrelated, variances add: the variance of an $h$-day return is the sum of the $h$ daily forecasts. If volatility is at its long-run level this gives the [**square-root-of-time rule**](../reference.md#square-root-of-time-rule), $\sqrt h$ times the daily figure. After a wild day the rule overstates.

**Signature.** The ACF of $r_t$ is near zero and the ACF of $r_t^2$ is not.

## Picture

![Daily changes in the S&P 500, 2017 to 2026, inside a band of plus and minus two GARCH standard deviations. The band is about plus or minus 1.5 in calm times, jumps beyond 15 in March 2020 and to about 9 in April 2025, and narrows again over weeks.](assets/05-01-fig1.svg)

## Worked examples

**Example 1.** Fitted to the S&P 500 from December 2016 to 23 December 2026 (2,511 days):

$$\sigma_{t+1}^2 = 0.035 + 0.164\,r_t^2 + 0.811\,\sigma_t^2 .$$

The persistence is $0.975$, so a shock to variance has a half-life of $\ln0.5/\ln0.975 = 27$ trading days. The long-run variance is $0.0352/0.0248 = 1.42$, a daily standard deviation of 1.19 percent.

Suppose $\sigma_t = 1.2$ and the market falls 5 percent. Then

$$\sigma_{t+1}^2 = 0.035 + 0.164(25) + 0.811(1.44) = 5.30, \qquad \sigma_{t+1} = 2.3.$$

Volatility has nearly doubled overnight. The forecast is 2.1 after ten days, 1.9 after a month and 1.5 after three months.

**Example 2 (why you'd care): how rare is a crash?** Over these ten years the daily standard deviation was 1.16 percent. If returns were normal with that spread, moves of more than 4 standard deviations should happen once in 63 years. There were 17 in ten.

The GARCH model explains much of this. On 9 March 2020 the return was $-7.9$ (a fall of 7.6 percent). Measured by the ten-year average that is nearly 7 standard deviations, something that should never happen. But by the previous evening the model's $\sigma$ had already risen to 2.8, and against that it is 2.8 standard deviations.

It does not explain everything. The shocks $z_t$ themselves still have fat tails: the return of $-6.1$ on 11 June 2020 came with $\sigma = 1.2$, a move of 5. Volatility models tell you when to be careful. They do not abolish surprise.

## Watch out

- **You might think** that if returns cannot be predicted, they must be independent. They are nearly uncorrelated (the lag-1 autocorrelation is $-0.03$ in these data without 2020, and $-0.14$ with its violent rebounds). The squares are strongly correlated, 0.45 at one day and 0.31 at four.
- **You might think** predictable volatility means profit. It says when the range is wide and not which end you will get. (Options are priced on it, and their prices already contain the market's forecast.)
- **You might think** rises and falls count alike. In stock indexes a fall raises tomorrow's volatility more than an equal rise does. GARCH(1,1) squares the return and cannot see this. Extended versions add a term for falls.

## One-liner

> The direction of the next move is a coin toss, and its size is an autoregression.

## Problems

**P1 (🟢)** A GARCH model has $\omega = 0.10$, $\alpha = 0.10$ and $\beta = 0.85$. Today $\sigma_t = 2$ and the return was $-4$. Find tomorrow's $\sigma$, the long-run $\sigma$, and the forecast of $\sigma$ for 10 days from now.

**P2 (🟡)** Continue P1. (a) Find the standard deviation of the total return over the next 10 days. (b) Compare it with $\sqrt{10}$ times tomorrow's $\sigma$ and with $\sqrt{10}$ times the long-run $\sigma$. (c) In a very calm market, which way does the square-root rule err?

**P3 (🔴, optional)** (a) Let $\nu_t = r_t^2 - \sigma_t^2$, the surprise in the squared return. Show that $r_{t+1}^2 = \omega + (\alpha + \beta)r_t^2 + \nu_{t+1} - \beta\nu_t$. (b) What does the ACF of $r_t^2$ look like? (c) For ARCH(1) with normal $z_t$, take expectations of $r_t^4$ to show that the kurtosis, $E[r^4]/V^2$, which is 3 for a normal distribution, is $3\,\frac{1 - \alpha^2}{1 - 3\alpha^2}$. Evaluate it at $\alpha = 0.5$, and say what happens at $\alpha = 0.58$.

<details>
<summary>Solutions</summary>

**P1.** $0.10 + 0.10(16) + 0.85(4) = 5.1$, so $\sigma = 2.26$. Long run: $0.10/0.05 = 2$, so $1.41$. Ten days: $2 + 0.95^9(3.1) = 3.95$, so $1.99$.

**P2.** (a) Sum of daily variances: $10\times2 + 3.1\,\frac{1 - 0.95^{10}}{0.05} = 20 + 24.9 = 44.9$, so $6.7$. (b) $\sqrt{10}\times2.26 = 7.1$ is too high, because volatility is expected to fall. $\sqrt{10}\times1.41 = 4.5$ is too low, because it starts high. (c) It understates: calm is not expected to last.

**P3.** (a) Put $\sigma_t^2 = r_t^2 - \nu_t$ into the GARCH equation: $\sigma_{t+1}^2 = \omega + \alpha r_t^2 + \beta r_t^2 - \beta\nu_t$, and add $\nu_{t+1}$ to both sides.

(b) An ARMA(1,1): a first value, and then a geometric fade at rate $\alpha + \beta$.

(c) $E[r^4] = 3E[\sigma^4] = 3E[(\omega + \alpha r^2)^2] = 3(\omega^2 + 2\omega\alpha V + \alpha^2E[r^4])$. With $\omega = V(1 - \alpha)$: $E[r^4](1 - 3\alpha^2) = 3V^2(1-\alpha)[(1 - \alpha) + 2\alpha] = 3V^2(1 - \alpha^2)$. Divide by $V^2$. At $\alpha = 0.5$: $3\times0.75/0.25 = 9$, three times the normal value, although every $z_t$ is normal. At $\alpha = 1/\sqrt3 = 0.58$ the denominator reaches zero and the kurtosis is infinite.

</details>

## Flashback

**From [4.4](04-04-regimes.md):** A market has a stressed state with an expected duration of 8 weeks and a calm state with one of 72 weeks. Find the staying probabilities and the long-run share of stressed weeks.

<details>
<summary>Solution</summary>

$1 - 1/8 = 0.875$ and $1 - 1/72 = 0.986$. The share is $8/80 = 10$ percent.

</details>

## Connections

- **Backward:** This is simple smoothing ([2.4](02-04-exponential-smoothing.md)) of squared returns, with a pull back to a long-run mean. The switching model of [4.4](04-04-regimes.md) tells the same story with two levels.
- **Forward:** [5.2](05-02-measuring-risk.md) turns $\sigma_{t+1}$ into a loss limit. The change in GDP's variability noted in [1.5](01-05-fitting-and-checking-a-model.md) is a slower case.
- **Sideways:** Option prices contain the market's own forecast of volatility, the [implied volatility](../../mathematical-finance/lessons/02-06-implied-volatility-smile.md). The basic option formula assumes that $\sigma$ is constant, and this lesson is one reason that it fails.
