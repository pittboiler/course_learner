# Time Series · Lesson 3.4: Error correction

> ⏱ ~15 min · Module 3: Series that wander · Builds on: [3.3 Spurious regression and cointegration](03-03-spurious-regression-and-cointegration.md), [3.1 Regression when errors remember](03-01-regression-when-errors-remember.md) · Unlocks: [6.1 Vector autoregressions](06-01-vector-autoregressions.md)

## Why this matters

Crude oil jumps by 10 dollars a barrel on a Friday. A barrel holds 42 gallons, so that is 24 cents a gallon. What happens at the pump next week, next month and by the end of the year? And does the pump price ever pull the oil price along? One regression answers all of these. It is also the regression to use whenever two things are tied but not tightly.

## The idea

Think of two people joined by an elastic band. If one steps away, the band stretches. Two things then happen. Some of the step is copied at once. And as long as the band is stretched, there is a steady pull that closes a fixed share of the remaining gap each week.

So this week's change has two sources: what the other did this week, and how far apart the two were last week. The second part is the correction of an "error", the distance from where they belong. It is the piece that a regression of changes on changes leaves out, and without it the two would drift apart in your model although they never do in life.

## The formal version

Let $y_t$ and $x_t$ have the long-run relation $y = a + b\,x$. The [**error-correction model**](../reference.md#error-correction-model) is

$$\boxed{\ \Delta y_t = \beta_0\,\Delta x_t + \lambda\,(y_{t-1} - a - b\,x_{t-1}) + \varepsilon_t\ }$$

*In words:* the change is an immediate share $\beta_0$ of the other's change, plus a pull toward the long-run relation. The [**speed of adjustment**](../reference.md#speed-of-adjustment) $\lambda$ is negative and between $-1$ and 0 in the ordinary case: a share $|\lambda|$ of last period's gap is closed each period. The gap's half-life is $\ln0.5/\ln(1 + \lambda)$.

More lags of $\Delta x$ and $\Delta y$ can be added.

**Three horizons.** After a lasting unit rise in $x$: the immediate effect is $\beta_0$; the long-run effect is $b$; in between, the remaining gap shrinks by the factor $1 + \lambda$ a period.

**Who adjusts?** Write a second equation for $\Delta x_t$ with its own coefficient $\lambda_x$ on the same gap. If the two are cointegrated, at least one must respond. (This is Granger's representation theorem.) If $\lambda_x = 0$, then $x$ does not respond to the gap and all of the closing is done by $y$. We say that $x$ is [**weakly exogenous**](../reference.md#weak-exogeneity): it leads and $y$ follows.

**Estimating.** Two steps: fit the long-run relation, then put its lagged residual into the regression above. Every term is stationary, so ordinary $t$-statistics work again.

## Picture

![Response of the pump price to a lasting 23.8-cent rise in crude oil. It rises 10.8 cents in the first week, reaches 17.8 by the second, and then climbs slowly to 22.4 cents after a year.](assets/03-04-fig1.svg)

## Worked examples

**Example 1.** Two towns' grain prices satisfy $y = 5 + x$ in the long run, with $\beta_0 = 0.4$ and $\lambda = -0.25$. They start at $x = 20$ and $y = 25$. Then $x$ jumps to 30 and stays.

Period 0: $\Delta y = 0.4\times10 = 4$, so $y = 29$. It belongs at 35, so the gap is $-6$.
Period 1: $\Delta y = -0.25\times(-6) = 1.5$, so $y = 30.5$ and the gap is $-4.5$.
Period 2: $+1.125$, so $y = 31.6$, gap $-3.4$.

Each period 25 percent of the gap goes. Half-life: $\ln0.5/\ln0.75 = 2.4$ periods.

**Example 2 (why you'd care): oil and gasoline, week by week.** US weekly data from 2005 to 2019, in dollars a gallon. The long-run relation is $\text{gasoline} = 1.11 + 1.00\,\text{crude}$: in dollars, a cent for a cent. With $g$ for gasoline and $o$ for crude, the error-correction model is

$$\Delta g_t = 0.45\,\Delta o_t + 0.28\,\Delta o_{t-1} - 0.028\,(g_{t-1} - 1.11 - 1.00\,o_{t-1}).$$

Now the 10-dollar jump, 23.8 cents a gallon. In the first week the pump price rises by $0.45\times23.8 = 10.8$ cents. In the second it gains $0.28\times23.8 = 6.7$ cents and $0.028$ of the remaining 13-cent gap, 0.4, for 17.8 in all. That is three quarters of the total. The last 6 cents come at 2.8 percent of the gap a week, a half-life of 24 weeks.

*Who adjusts?* In a similar regression for the change in crude oil the coefficient on the gap is $-0.002$ with a $t$-statistic of $-0.2$. Crude does not respond. It is priced on a world market that does not care about the margin at American pumps. So if gasoline is high for its crude, expect gasoline to fall, and do not expect crude to rise.

## Watch out

- **You might think** a small $\lambda$ means that the tie is weak. It is slow, and a slow pull that never stops still fixes the long run completely.
- **You might think** you can skip the gap and regress changes on changes, as [3.3](03-03-spurious-regression-and-cointegration.md) advised. That advice was for series that are *not* tied. For tied ones it throws away the long run, and forecasts made that way drift apart.
- **You might think** a proverb is a finding. Drivers say that pump prices go "up like a rocket, down like a feather". A model with one $\beta_0$ assumes that rises and falls pass through alike, so give each its own coefficients and look. In these data 47 percent of a rise in crude arrives in the first week and 35 percent of a fall, a difference well within the noise, and by the second week the falls have caught up.

## One-liner

> Today's change is part copying and part catching up, and the catching up is what keeps two wanderers together.

## Problems

**P1 (🟢)** In the long run $y = 2x$, with $\beta_0 = 0.6$ and $\lambda = -0.4$. Both start at rest with $x = 10$. $x$ rises to 15 and stays. Find $y$ in the first three periods and its final value.

**P2 (🟡)** For the wheat price in city A and in city B the gap is $g_{t} = p^A_t - p^B_t - 4$. Regressions give $\Delta p^A_t = -0.05\,g_{t-1}$ (standard error 0.06) and $\Delta p^B_t = +0.30\,g_{t-1}$ (standard error 0.07). (a) Which city adjusts? Check that the signs make sense. (b) By what factor does the gap shrink each period, using both estimates? (c) A closed rail line near B lifts $p^B$ by 10. Where do the two prices end up, using $\lambda_A = 0$ and $\lambda_B = 0.30$? What if the news had hit A instead?

**P3 (🔴, optional)** (a) Start from the dynamic regression of [3.1](03-01-regression-when-errors-remember.md), $y_t = c + \phi y_{t-1} + \beta_0x_t + \beta_1x_{t-1} + u_t$, and rewrite it as an error-correction model. Give $\lambda$, $a$ and $b$. (b) Check that $b$ equals the long-run multiplier. (c) What restriction on $\phi$, $\beta_0$ and $\beta_1$ gives a regression of changes on changes, and what restriction gives one of levels on levels with no dynamics? (d) What does (a) say about whether the model is legitimate when the series are stationary?

<details>
<summary>Solutions</summary>

**P1.** Start: $y = 20$. New target 30. Period 0: $+0.6\times5 = 3$, so 23, gap $-7$. Period 1: $+2.8$, so 25.8, gap $-4.2$. Period 2: $+1.68$, so 27.5. Final: 30.

**P2.** (a) B. Its coefficient is over four standard errors from zero and A's is under one. If A is too expensive ($g > 0$), B's price rises to meet it: the sign is right. A's would fall, also right, if it moved at all.

(b) The gap follows $g_t = g_{t-1} + \Delta p^A_t - \Delta p^B_t = g_{t-1}(1 - 0.05 - 0.30)$: a factor of $0.65$.

(c) A price rise in B makes $g = -10$. A does not move, and B falls back by 30 percent of the gap each period until it has lost the full 10. The news in B leaves no lasting mark. Had it hit A, $g = +10$ and B would climb by 10: both end 10 higher. A leads. News matters in the long run only where the leader is.

**P3.** (a) Subtract $y_{t-1}$ and write $x_t = x_{t-1} + \Delta x_t$: $\Delta y_t = c + \beta_0\Delta x_t - (1 - \phi)y_{t-1} + (\beta_0 + \beta_1)x_{t-1} + u_t$. So $\lambda = -(1 - \phi)$, $a = c/(1 - \phi)$ and $b = (\beta_0 + \beta_1)/(1 - \phi)$.

(b) It is the same expression.

(c) $\phi = 1$ and $\beta_1 = -\beta_0$ give $\Delta y_t = c + \beta_0\Delta x_t + u_t$. $\phi = 0$ and $\beta_1 = 0$ give levels on levels. Both are special cases that the data can test.

(d) Nothing in the algebra needed unit roots. The model is a rewriting of a dynamic regression, valid for stationary series too. Cointegration is what makes it *necessary*.

</details>

## Flashback

**From [3.3](03-03-spurious-regression-and-cointegration.md):** Two I(1) series are regressed on each other with $T = 300$. $R^2 = 0.88$, $t = 47$, and the ADF statistic on the residuals is $-2.9$. A colleague compares it with $-2.86$ and declares cointegration. Correct them.

<details>
<summary>Solution</summary>

The residuals come from a fitted relation, so the critical value is $-3.34$. $-2.9$ does not reach it. There is no evidence of a tie, and the $t$ of 47 means nothing.

</details>

## Connections

- **Backward:** $\lambda$ is the $\gamma$ of the Dickey–Fuller regression ([3.2](03-02-testing-for-a-unit-root.md)), applied to the gap.
- **Forward:** Put both equations together and you have a vector error-correction model, a restricted form of the systems in [6.1](06-01-vector-autoregressions.md).
- **Sideways:** The same equation describes how fast [real exchange rates](../../international-economics/reference.md#real-exchange-rate) return, how import prices follow the currency ([pass-through](../../international-economics/reference.md#exchange-rate-pass-through)), and proportional feedback in [control](../../control-systems/lessons/01-01-feedback-and-the-control-problem.md).
