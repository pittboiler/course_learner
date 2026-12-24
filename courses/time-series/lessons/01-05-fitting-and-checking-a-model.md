# Time Series · Lesson 1.5: Fitting and checking a model

> ⏱ ~15 min · Module 1: Order matters · Builds on: [1.3 Autoregressions](01-03-autoregressions.md), [1.4 Moving averages and ARMA](01-04-moving-averages-and-arma.md), [`prob-stat-refresher` 4.1](../../prob-stat-refresher/lessons/04-01-estimation-and-mle.md) · Unlocks: [2.1 The best forecast, and how wrong it will be](02-01-the-best-forecast-and-how-wrong-it-will-be.md), [2.3 Seasons](02-03-seasons.md)

## Why this matters

For American GDP growth from 1947 to 2019 there are at least four reasonable models, and two standard criteria for choosing among them. One criterion picks the smallest and the other picks the largest. That is normal. A model is a tool for a purpose, and the useful skill is knowing how much the choice matters and what would show that all of them are wrong.

## The idea

Fitting is the easy part. For an autoregression you regress the series on its own past, exactly as in ordinary least squares.

Choosing the size is harder, because a bigger model always fits the past better. It can use its extra coefficients to chase accidents. So charge for each coefficient, and choose the model whose improvement is worth the charge.

Then look at what is left. If the model has captured the memory, its errors should have none. Leftover memory is information you could have used. Leftover *patterns* of other kinds, such as larger errors in one half of the sample, tell you the model is wrong in a way no extra lag will fix.

## The formal version

**Fitting.** If the shocks are normal, then given yesterday's value today's is normal with mean $c + \phi y_{t-1}$ and variance $\sigma^2$. Multiply these densities over the sample to get the **conditional likelihood**. Maximizing it is the same as minimizing $\sum(y_t - c - \phi y_{t-1})^2$. So an autoregression is fitted by least squares, and for an AR(1)

$$\text{standard error of }\hat\phi \approx \sqrt{\frac{1 - \phi^2}{T}}.$$

*In words:* the closer $\phi$ is to 1, the more precisely it is estimated, because the series wanders widely and gives a strong signal. (At exactly 1 the formula fails; see [3.2](03-02-testing-for-a-unit-root.md).) With moving-average terms the shocks must be worked out step by step, and a computer searches for the best $\theta$.

**Choosing.** Let $\hat\sigma^2$ be the average squared error and $m$ the number of coefficients. Apart from a constant that is the same for every model,

$$\boxed{\ \text{AIC} = T\ln\hat\sigma^2 + 2m, \qquad \text{BIC} = T\ln\hat\sigma^2 + m\ln T\ }$$

*In words:* a measure of misfit, plus a price per coefficient. Choose the smallest. [**AIC**](../reference.md#information-criteria) charges 2 and aims at good forecasts. **BIC** charges $\ln T$, which is more than 2 once $T > 7$, and aims at finding the true model if it is on the list. All models must be fitted to the same data points.

**Checking.** Let $r_k$ be the autocorrelations of the residuals. The [**Ljung–Box**](../reference.md#ljung-box-test) statistic adds up the first $K$:

$$Q = T(T+2)\sum_{k=1}^{K}\frac{r_k^2}{T-k}.$$

*In words:* a total of all the leftover memory. If there is none, $Q$ is approximately chi-squared with $K - p - q$ degrees of freedom, since $p + q$ coefficients were used up making the residuals look clean. A large $Q$ rejects the model.

**The routine.** Plot; transform until stationary; read the ACF and PACF; fit two or three candidates; check the residuals; and if they fail, go back. This loop is Box and Jenkins's (1970).

## Picture

![Autocorrelations of GDP growth and of the residuals from an AR(1), lags 1 to 8, with a band of plus or minus 0.115. Growth has 0.36 and 0.22 at lags 1 and 2. The residuals are near zero except at lags 2 and 5, which lie just outside the band.](assets/01-05-fig1.svg)

## Worked examples

**Example 1.** Residuals from an AR(1) with $T = 100$ have $r_1 = 0.20$, $r_2 = -0.10$ and $r_3 = 0.15$. Then

$$Q = 100\times102\left(\frac{0.0400}{99} + \frac{0.0100}{98} + \frac{0.0225}{97}\right) = 7.5.$$

One coefficient was fitted, so there are $3 - 1 = 2$ degrees of freedom, with a 5 percent critical value of 5.99. The model fails: there is memory left. Had you forgotten the subtraction, you would have used 7.81 and passed it.

**Example 2 (why you'd care): which model for GDP?** Quarterly growth, 1947 to 2019, $T = 291$, with the Ljung–Box p-value for $K = 8$:

| Model | AIC | BIC | p-value | Total effect of a unit shock |
|---|---|---|---|---|
| No memory | 785.4 | 792.8 | < 0.001 | 1.00 |
| AR(1) | 747.4 | **758.4** | 0.08 | 1.56 |
| AR(2) | 745.8 | 760.5 | 0.15 | 1.75 |
| AR(3) | **743.8** | 762.2 | 0.28 | 1.57 |
| MA(1) | 758.2 | 769.2 | 0.002 | 1.27 |
| MA(2) | 744.1 | 758.8 | 0.22 | 1.53 |

BIC picks the AR(1), AIC picks the AR(3), and an MA(2) is next to both. Look at the last column, the sum of the Wold weights from [1.4](01-04-moving-averages-and-arma.md). The four models that pass say that a surprise of 1 percent raises GDP by 1.5 to 1.75 percent in the end, and each of those figures has a standard error of 0.1 to 0.2. For that question the choice matters little. The no-memory model and the MA(1) fail the residual test and give different answers.

None of this shows what is really wrong. The AR(1)'s errors have a standard deviation of 1.10 before 1984 and 0.52 after. The economy became calmer, and no lag length can express that. A forecast range built on the average of the two would have been much too wide in 2005. Changing variances get [5.1](05-01-volatility-comes-in-clusters.md), and sudden changes get [3.5](03-05-breaks.md).

The table also stops in 2019 on purpose. Add 2020 to 2026, and one collapse and one rebound push the first autocorrelation from 0.36 down to 0.13. Two quarters out of 318 would be choosing the model.

## Watch out

- **You might think** a high p-value proves the model right. It says that this test, with this much data, found nothing. Try different $K$, and plot the residuals.
- **You might think** the coefficients of the winner can be tested as usual. After trying thirty models, the survivor's $t$-statistics are flattering, because it was chosen for fitting. The cure is data it has not seen ([2.5](02-05-testing-a-forecast-honestly.md)).
- **You might think** AIC differences need to be large to mean anything. The size of the number is meaningless; only differences count. Below about 2, treat the models as tied. Above 10, the worse one has little going for it.

## One-liner

> Fit by least squares, charge for every coefficient, and judge a model by whether anything predictable is left in its mistakes.

## Problems

**P1 (🟢)** With $T = 200$, three models have $\hat\sigma^2$ of 4.00 (constant only), 3.20 (AR(1)) and 3.12 (AR(2)). Counting the constant, they have 1, 2 and 3 coefficients. Which does AIC choose, and which BIC?

**P2 (🟡)** An AR(1) fitted to 64 readings gives $\hat\phi = 0.60$. (a) Find its standard error and a 95 percent range. (b) What range does that give for the half-life? (c) The residuals have $r_1 = 0.05$, $r_2 = 0.28$, $r_3 = -0.04$ and $r_4 = 0.22$. Run the Ljung–Box test (critical value for 3 degrees of freedom: 7.81) and suggest what to try next if the data are quarterly.

**P3 (🔴, optional)** The truth is an MA(1) with $\theta = 0.5$ and $\sigma^2 = 1$, and you fit an AR(1). In a large sample $\hat\phi$ settles at $\rho_1$. (a) Find it. (b) The residual is $e_t = y_t - \hat\phi y_{t-1}$. Using the autocovariances of $y$, find the variance of $e_t$ and its autocorrelations at lags 1 and 2. (c) How large is $Q$ with $K = 2$, roughly, for $T = 100$ and $T = 400$? The critical value for one degree of freedom is 3.84.

<details>
<summary>Solutions</summary>

**P1.** $200\ln4 = 277.3$, $200\ln3.2 = 232.6$, $200\ln3.12 = 227.6$. AIC: $279.3$, $236.6$, $233.6$, so AR(2). BIC charges $\ln200 = 5.3$ each: $282.6$, $243.2$, $243.5$, so AR(1), by a hair.

**P2.** (a) $\sqrt{0.64/64} = 0.10$, so $0.40$ to $0.80$. (b) $\ln0.5/\ln0.4 = 0.76$ to $\ln0.5/\ln0.8 = 3.1$ periods. Half-lives are known much less well than coefficients. (c) $Q = 64\times66\,(0.0025/63 + 0.0784/62 + 0.0016/61 + 0.0484/60) = 4224\times0.002137 = 9.0 > 7.81$. The model fails. Lags 2 and 4 stand out, and with quarterly data lag 4 suggests a season that was not removed.

**P3.** (a) $\gamma_0 = 1.25$, $\gamma_1 = 0.5$, and zero beyond, so $\hat\phi = 0.4$.

(b) Variance: $\gamma_0(1 + \hat\phi^2) - 2\hat\phi\gamma_1 = 1.45 - 0.40 = 1.05$. Lag 1: $\gamma_1 - \hat\phi(\gamma_0 + \gamma_2) + \hat\phi^2\gamma_1 = 0.5 - 0.5 + 0.08 = 0.08$, so $0.076$. Lag 2: $\gamma_2 - \hat\phi(\gamma_1 + \gamma_3) + \hat\phi^2\gamma_2 = -0.2$, so $-0.19$.

(c) $T = 100$: $10{,}200\,(0.0058/99 + 0.0363/98) = 4.4$, just above 3.84. $T = 400$: about 17. With 100 readings the wrong model is caught only about 60 percent of the time, and its error variance is only 5 percent above the truth. When a model is hard to reject it is usually also harmless.

</details>

## Flashback

**From [1.4](01-04-moving-averages-and-arma.md):** A series of 400 readings has an ACF of 0.45, 0.02, $-0.03$, 0.04 and a PACF of 0.45, $-0.25$, 0.14, $-0.09$. Which model? Find its coefficient.

<details>
<summary>Solution</summary>

The band is $\pm0.098$. The ACF stops after lag 1 and the PACF fades with alternating signs: MA(1). Solve $0.45 = \theta/(1 + \theta^2)$: $\theta = (1 - \sqrt{1 - 0.81})/0.9 = 0.63$.

</details>

## Connections

- **Backward:** [1.3](01-03-autoregressions.md) and [1.4](01-04-moving-averages-and-arma.md) supplied the candidates; this lesson supplies the judge.
- **Forward:** Module 2 uses the fitted model to forecast. [2.5](02-05-testing-a-forecast-honestly.md) replaces AIC with a direct test on data the model has not seen.
- **Sideways:** Paying for complexity is the same idea as [regularization](../../machine-learning/lessons/01-04-regularization-ridge-and-lasso.md), and AIC estimates what [cross-validation](../../machine-learning/lessons/04-01-model-selection-and-cross-validation.md) measures.
