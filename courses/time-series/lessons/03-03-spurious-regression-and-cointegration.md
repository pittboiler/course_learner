# Time Series · Lesson 3.3: Spurious regression and cointegration

> ⏱ ~15 min · Module 3: Series that wander · Builds on: [3.1 Regression when errors remember](03-01-regression-when-errors-remember.md), [3.2 Testing for a unit root](03-02-testing-for-a-unit-root.md) · Unlocks: [3.4 Error correction](03-04-error-correction.md)

## Why this matters

Generate two random walks on a computer. They have nothing to do with each other. Regress one on the other. With 200 readings the $t$-statistic is beyond $\pm1.96$ in 84 percent of tries, and a typical size is 6.7. Then collect more data, and it gets *worse*: at 800 readings, 91 percent and 13. This is how you can "show" that anything that grows causes anything else that grows. Yet some series that wander really do belong together, and there is a way to tell.

## The idea

Two drunks leave a bar and wander off separately. At any moment you can draw a line between their positions and find a pattern, since each has drifted somewhere. The pattern is an accident, and tomorrow's is a different one.

Now a drunk leaves with a dog on a lead. Both paths are aimless. You cannot say where either will be in an hour. But you know that they will be *near each other*. The distance between them is not aimless at all: it keeps getting pulled back.

So when two series wander, do not ask whether they are correlated. Everything that wanders is. Ask whether the gap between them stays put.

## The formal version

Let $x_t$ and $y_t$ both be [I(1)](../reference.md#integrated-series) and run $y_t = a + b\,x_t + u_t$.

**[Spurious regression](../reference.md#spurious-regression).** If they are unrelated, the residual $u_t$ is itself I(1). Least squares assumes an error with a fixed spread, and this one spreads out for ever. Then $\hat b$ does not settle down as the sample grows, $R^2$ does not go to zero, and $|t|$ grows like $\sqrt T$:

| $T$ | "Significant" at 5% | Typical size of $t$ |
|---|---|---|
| 50 | 66% | 3.1 |
| 100 | 77% | 4.6 |
| 200 | 84% | 6.7 |
| 800 | 91% | 13.0 |

**[Cointegration](../reference.md#cointegration).** If some combination $y_t - a - b\,x_t$ is *stationary*, the two are cointegrated:

$$\boxed{\ y_t,\ x_t \sim I(1), \quad\text{but}\quad y_t - a - b\,x_t \sim I(0)\ }$$

*In words:* each wanders, and together they do not. There is one source of wandering, and both carry it. In that case $\hat b$ is not just valid but unusually precise: its error shrinks like $1/T$ and not $1/\sqrt T$, because the series' own wandering gives such a wide range of $x$.

**The [Engle–Granger test](../reference.md#engle-granger-test).**

1. Check that each series has a unit root.
2. Regress $y$ on $x$ and keep the residuals $\hat u_t$.
3. Run an ADF test on $\hat u_t$. If a unit root is rejected, they are cointegrated.

The critical value is stricter than in [3.2](03-02-testing-for-a-unit-root.md), because least squares has already chosen the $a$ and $b$ that make the residuals look as stationary as possible. With two series and a constant it is $-3.34$ at 5 percent and $-3.90$ at 1 percent.

**If they are not cointegrated,** regress changes on changes. The false pattern disappears, because differences of I(1) series are stationary.

## Picture

![Above, two simulated random walks that both drift down, with R-squared 0.73 and a t-statistic of 23. Below, log gasoline and log crude oil prices from 1990 to 2026, moving together closely, with R-squared 0.95 and a t-statistic of 93.](assets/03-03-fig1.svg)

## Worked examples

**Example 1.** For the two random walks in the picture, $t = 23$ and $R^2 = 0.73$ with 200 readings. The ADF statistic on the residuals is $-2.1$. Since $-2.1 > -3.34$, there is no evidence of a tie, and the regression should be thrown away. Everything it reported was an accident of two paths that both happened to sink. (This pair was picked because it looks convincing. For a typical unrelated pair $R^2$ is about 0.17 and $t$ about 7, which is bad enough.)

**Example 2 (why you'd care): gasoline and oil.** Monthly US prices, September 1990 to November 2026, both in dollars a gallon and in logs.

*Step 1.* ADF statistics with four lags: $-1.6$ for gasoline and $-1.6$ for crude, against $-2.87$. Neither is distinguishable from a random walk.

*Step 2.* $\ln(\text{gasoline}) = 0.69 + 0.72\,\ln(\text{crude})$, with $R^2 = 0.95$.

*Step 3.* ADF on the residuals with four lags: $-4.13$, beyond the 1 percent value of $-3.90$. A tie, then, but the answer is not airtight: with seven or more lags the statistic falls short of $-3.34$. Weekly data from 2005 to 2019 reject at every lag from 0 to 8, and there is a plain reason for a tie, since one is made from the other. We treat them as cointegrated.

So in the long run a 10 percent rise in crude goes with about a 7 percent rise at the pump. That is below 10 because the pump price also pays for refining, delivery, stations and taxes, which do not move with crude.

The residual has a standard deviation of 0.10 and a first autocorrelation of 0.84, a half-life of 4 months. In November 2026 gasoline was 11 percent above the level its relation with crude implies. The analysis says that such a gap tends to close. It does not yet say which price will do the closing. That is [3.4](03-04-error-correction.md).

## Watch out

- **You might think** a high $R^2$ shows a real relation. Among wandering series it shows nothing. An old rule of thumb is to worry when $R^2$ is larger than the Durbin–Watson statistic, which is about $2(1 - r_1)$ for the residuals. It raises a flag for gasoline as well ($0.95 > 0.29$), so it is a reason to test and not a verdict.
- **You might think** cointegration means that one causes the other. It means that something ties them. A third price could be pulling both.
- **You might think** the test is safe to run on fifty pairs until one passes. At 5 percent, two or three unrelated pairs out of fifty will pass. Traders who hunt for "pairs" this way find many, and most come apart.

## One-liner

> Wandering series always look related; the ones that are tied have a gap that keeps coming home.

## Problems

**P1 (🟢)** For each pair say: spurious, cointegrated, or neither question arises. (a) Both I(1), residual ADF $-1.9$. (b) Both I(1), residual ADF $-4.4$. (c) $x$ is I(1) and $y$ is stationary. (d) Both stationary. What would you do next in each case?

**P2 (🟡)** The interest rates on 10-year and 3-month government debt each look like random walks. (a) Economic theory says the 10-year rate is roughly the average of expected short rates plus a premium. Explain why that suggests cointegration, and with what $b$. (b) A bank tests the spread (10-year minus 3-month) directly with an ADF test and gets $-3.0$ in a large sample. Which critical value applies, and why not $-3.34$? (c) What does the finding say about someone who bets that a wide spread will narrow?

**P3 (🔴, optional)** Let $x_t$ and $y_t$ be independent random walks starting at zero. (a) Show that the variance of $x_t$ is proportional to $t$, so that the sample variances of $x$, and of the residuals, are of order $T$. (b) The usual standard error of $\hat b$ is $\sqrt{s_u^2/(T s_x^2)}$, where $s_u^2$ and $s_x^2$ are those sample variances. How does it change with $T$? (c) If $\hat b$ does not shrink, how does $t$ grow? Check the prediction against the table, starting from $T = 50$.

<details>
<summary>Solutions</summary>

**P1.** (a) No evidence of a tie, so treat it as spurious and use changes. (b) Cointegrated: estimate the long-run relation and an error-correction model. (c) They cannot be tied: a wandering $x$ would drag $y$ along. $b$ must be zero. If you want to relate them, use $\Delta x$. (d) Ordinary regression with HAC standard errors.

**P2.** (a) If the short rate wanders, the average of its expected future values wanders with it one for one, and the premium is roughly stable. So the spread is stationary: $b = 1$. (b) The ordinary $-2.86$. Here $b = 1$ came from theory and was not chosen to make the residuals look good, so no extra penalty is due. $-3.0$ rejects a unit root: they are cointegrated. (c) A wide spread does tend to narrow, so the direction of the bet is reasonable. The test does not say how soon, and waiting costs money. Nor does it say *how* the spread will narrow. If the bet is simply to buy 10-year bonds, it pays when the long rate falls and not when the short rate rises. And the premium itself may have changed, so that today's spread is no longer wide.

**P3.** (a) $x_t$ is a sum of $t$ independent shocks: variance $t\sigma^2$. Averaged over the sample this is of order $T$. The residual $y_t - \hat a - \hat bx_t$ is a mixture of two random walks, so its spread is of order $T$ as well.

(b) $\sqrt{T/(T\cdot T)} = 1/\sqrt T$: it shrinks, as though information were accumulating.

(c) $t = \hat b/\text{s.e.}$ grows like $\sqrt T$. From 3.1 at $T = 50$: at 100 predict $3.1\sqrt2 = 4.4$ (4.6), at 200 predict $6.2$ (6.7), at 800 predict $12.4$ (13.0). Close.

</details>

## Flashback

**From [3.2](03-02-testing-for-a-unit-root.md):** An ADF regression with a constant on 100 readings gives $\hat\gamma = -0.12$ with standard error 0.045. What do you conclude, and what does the estimate itself say?

<details>
<summary>Solution</summary>

$t = -2.67 > -2.89$: a unit root is not rejected. $\hat\phi = 0.88$, a half-life of 5.4 periods. With such power as this test has, a leash of that length would often be missed.

</details>

## Connections

- **Backward:** This is the case $\phi_x = \phi_u = 1$ that broke the correction in [3.1](03-01-regression-when-errors-remember.md). [`econometrics` 5.5](../../econometrics/lessons/05-05-a-taste-of-time-series.md) first raised the alarm.
- **Forward:** [3.4](03-04-error-correction.md) models how the gap closes. In [6.1](06-01-vector-autoregressions.md) tied series need a vector autoregression with the gap in it.
- **Sideways:** Whether exchange rates and price levels are cointegrated is the modern form of [purchasing power parity](../../international-economics/reference.md#purchasing-power-parity). The theory in P2 is the [expectations hypothesis](../../macro-refresher/reference.md#expectations-hypothesis). The same trap on a map, where neighbors take the place of yesterday, is [`economic-history` 7.7](../../economic-history/lessons/07-07-do-roman-roads-still-matter.md).
