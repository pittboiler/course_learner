# Time Series · Lesson 6.1: Vector autoregressions

> ⏱ ~15 min · Module 6: Several series, and causes · Builds on: [1.3 Autoregressions](01-03-autoregressions.md), [3.3 Spurious regression and cointegration](03-03-spurious-regression-and-cointegration.md) · Unlocks: [6.2 Shocks and impulse responses](06-02-shocks-and-impulse-responses.md)

## Why this matters

Inflation moves interest rates. Interest rates move unemployment. Unemployment moves inflation. Which one do you put on the left of the equation? In 1980 Christopher Sims gave an answer that changed macroeconomics: all of them. Give every variable its own equation, let each depend on the past of all the others, and see what the data say. The same tool now serves neuroscience, climate and marketing.

## The idea

An autoregression says that a series remembers its own past. In a system, each series also remembers the *others'* past. Push one and the push travels: today's price rise lifts next month's wages, and those lift prices the month after. A shock goes round the loop, a little weaker each time, until it dies.

Whether it dies is a question about the whole loop and not about any one series. Two variables that each settle down alone can blow up together if they feed each other enough.

The approach has a cost. It assumes almost nothing about how the world works, so it must learn everything from the data, and the number of things to learn grows with the *square* of the number of variables.

## The formal version

Stack $k$ series in a column $\mathbf y_t$. A [**vector autoregression**](../reference.md#vector-autoregression), VAR(1), is

$$\boxed{\ \mathbf y_t = \mathbf c + A\,\mathbf y_{t-1} + \boldsymbol\varepsilon_t\ }$$

where $A$ is a $k\times k$ matrix. *In words:* the entry in row $i$ and column $j$ says how much last period's $j$ adds to this period's $i$. The errors have mean zero, are unrelated over time, and may be related to *each other* within a period: their covariance matrix is $\Sigma$.

**Stability.** The system is stationary if every eigenvalue of $A$ is smaller than 1 in size. This is the root condition of [1.3](01-03-autoregressions.md) for a matrix.

**Response.** A push $\mathbf v$ to the errors today changes $\mathbf y_{t+h}$ by $A^h\mathbf v$.

**More lags.** A VAR($p$) uses $A_1, \dots, A_p$. Stacking $\mathbf y_t$ and its lags into one long column turns it into a VAR(1) with one big matrix, the [**companion form**](../reference.md#companion-form), and the two rules above apply to that.

**Estimation** is ordinary least squares, one equation at a time.

**[Granger causality](../reference.md#granger-causality).** Variable $j$ *Granger-causes* $i$ if the past of $j$ helps to predict $i$ once the past of all the other variables, $i$ included, is known. The test is an $F$-test that all $p$ coefficients on $j$ in equation $i$ are zero.

*In words:* it is about useful prediction. "Cause" is an unlucky name.

**Counting.** A VAR has $k(kp + 1)$ coefficients. Three variables and four lags make 39, and ten variables make 410.

## Picture

![Responses to a unit shock to x in a two-variable system. The response of x falls from 1 to about 0.5 and then a little more slowly than it would alone. The response of y rises from 0 to 0.11 after two periods and then fades.](assets/06-01-fig1.svg)

## Worked examples

**Example 1.** $A = \begin{pmatrix}0.5 & 0.2\\ 0.1 & 0.6\end{pmatrix}$, with variables $x$ and $y$. Is it stable, and what does a unit shock to $x$ do?

*Stability:* trace $1.1$, determinant $0.30 - 0.02 = 0.28$, so the eigenvalues are $\frac{1.1 \pm \sqrt{1.21 - 1.12}}{2} = 0.7$ and $0.4$. Stable.

*Response:* the first column of $A$ is $(0.5,\ 0.1)$, that of $A^2$ is $(0.27,\ 0.11)$, that of $A^3$ is $(0.157,\ 0.093)$. Alone, $x$ would have fallen to $0.5^3 = 0.125$. The extra $0.032$ went to $y$ and came back. In the long run everything fades at the rate of the largest eigenvalue, $0.7$, slower than either variable's own coefficient.

**Example 2 (why you'd care): three US series.** Inflation (quarterly, at an annual rate), unemployment and the Federal Reserve's interest rate, from 1960 to 2007, four lags. The $F$ statistics for "the past of the column helps to predict the row, given the past of the other two" (the 5 percent critical value is 2.4):

| Predicting | Inflation | Unemployment | Interest rate |
|---|---|---|---|
| Inflation | | 3.7 | 2.3 |
| Unemployment | 2.2 | | 2.6 |
| Interest rate | 7.5 | 9.6 | |

Four of the six pass. The clearest result is in the last row: the Fed's rate follows both of the others. Now look at an entry that just misses, the 2.3 for the interest rate predicting inflation. Its sign is odd. In this system a higher rate predicts *higher* inflation in the next two quarters. Does tightening cause inflation? Or does the Fed tighten when it sees inflation coming? The table cannot say. [6.2](06-02-shocks-and-impulse-responses.md) takes this up.

The largest eigenvalue is $0.95$. Shocks to this system fade with a half-life of about 14 quarters.

## Watch out

- **You might think** Granger causality is causality. A falling barometer Granger-causes storms. It can also miss a cause: a thermostat that works perfectly keeps the temperature constant, so the furnace predicts nothing.
- **You might think** a richer model is a safer one. With seven variables and four lags, each equation has 29 coefficients. On 40 years of quarters that leaves about five observations for each, and the forecasts are poor. The usual cure is to shrink the coefficients toward a simple model such as "each series is a random walk" (a Bayesian VAR). It is the idea of [ridge regression](../../machine-learning/lessons/01-04-regularization-ridge-and-lasso.md).
- **You might think** you should difference everything first. If the series are cointegrated, that throws away the pull toward each other. Use the error-correction form of [3.4](03-04-error-correction.md), which is a VAR written differently.

## One-liner

> Let everything depend on everyone's past, and stability becomes a question about eigenvalues.

## Problems

**P1 (🟢)** $A = \begin{pmatrix}0.6 & 0.3\\ 0.2 & 0.5\end{pmatrix}$. (a) Find the eigenvalues. Is the system stable? (b) Find the effect of a unit shock to the first variable on both after one and two periods. (c) What are the eigenvalues if both off-diagonal entries are $0.5$?

**P2 (🟡)** An analyst with 160 quarters wants a VAR with 7 variables and 4 lags. (a) How many coefficients does it have in all, and per equation? (b) They test each of the 42 pairs for Granger causality at 5 percent and report the 5 that are significant. What do you say? (c) Weekly umbrella sales Granger-cause rainfall in the data. Give an explanation that does not involve umbrellas making rain.

**P3 (🔴, optional)** In Example 1 (no constants), eliminate $y$ to show that $x$ alone satisfies

$$x_t = 1.1x_{t-1} - 0.28x_{t-2} + \varepsilon^x_t - 0.6\varepsilon^x_{t-1} + 0.2\varepsilon^y_{t-1}.$$

What kind of model from [1.5](01-05-fitting-and-checking-a-model.md) does someone who sees only $x$ find? What does this suggest about why ARMA models fit so many series?

<details>
<summary>Solutions</summary>

**P1.** (a) Trace $1.1$, determinant $0.30 - 0.06 = 0.24$: $\frac{1.1\pm\sqrt{0.25}}{2} = 0.8$ and $0.3$. Stable. (b) One period: $(0.6,\ 0.2)$. Two: $0.36 + 0.06 = 0.42$ and $0.12 + 0.10 = 0.22$. (c) Trace $1.1$, determinant $0.30 - 0.25 = 0.05$: $\frac{1.1\pm\sqrt{1.01}}{2} = 1.05$ and $0.05$. Unstable, although each variable alone would settle.

**P2.** (a) $7\times29 = 203$ in all, 29 per equation. (b) By luck alone you expect $42\times0.05 = 2.1$ hits. Five is a little more than that, and the report should list all 42 tests. (c) People buy umbrellas when rain is forecast. A third thing, the forecast, comes before both.

**P3.** Write $L$ for "one period earlier". Then $(1 - 0.5L)x_t = 0.2Ly_t + \varepsilon^x_t$ and $(1 - 0.6L)y_t = 0.1Lx_t + \varepsilon^y_t$. Multiply the first by $(1 - 0.6L)$ and replace $(1 - 0.6L)y_t$:

$(1 - 0.6L)(1 - 0.5L)x_t = 0.2L(0.1Lx_t + \varepsilon^y_t) + (1 - 0.6L)\varepsilon^x_t.$

The left side is $(1 - 1.1L + 0.30L^2)x_t$. Move $0.02L^2x_t$ over to get $0.28$.

The error part is related to itself at one lag and no more, so it is an MA(1): $x$ is an ARMA(2,1), and its autoregressive roots are the eigenvalues $0.7$ and $0.4$. Any one series cut out of a linear system looks like an ARMA. That is a good reason to expect them everywhere.

</details>

## Flashback

**From [5.3](05-03-cycles-and-the-spectrum.md):** An AR(1) has $\phi = 0.5$ and $\sigma = 1$. Find the spectrum at $\omega = 0$ and at $\omega = \pi$. By what gain does a first difference change waves with a period of 4?

<details>
<summary>Solution</summary>

$1/0.25 = 4$ and $1/2.25 = 0.44$. $2\sin(\pi/4) = 1.41$.

</details>

## Connections

- **Backward:** Each equation is a distributed lag ([3.1](03-01-regression-when-errors-remember.md)) with everything on the right. The state-space model of [4.2](04-02-the-kalman-filter.md) is a VAR(1) that you see only through noise.
- **Forward:** The errors of the equations are related to each other, so "a shock to the interest rate" is not yet defined. [6.2](06-02-shocks-and-impulse-responses.md) defines it.
- **Sideways:** Eigenvalues inside the unit circle are the stability test of [linear systems](../../dynamical-systems/lessons/01-02-linear-systems-plane.md) in general. A solved economic model is a VAR whose coefficients come from theory ([`grad-macro` 4.3](../../grad-macro/lessons/04-03-propagation-impulse-responses.md)). A VAR has many coefficients and few data, so forecasters often shrink them with a prior (the "Minnesota prior"). The idea is [`bayesian-statistics` 5.1](../../bayesian-statistics/lessons/05-01-regression-with-priors.md).
