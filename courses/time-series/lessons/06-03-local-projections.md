# Time Series · Lesson 6.3: Local projections

> ⏱ ~15 min · Module 6: Several series, and causes · Builds on: [6.2 Shocks and impulse responses](06-02-shocks-and-impulse-responses.md), [3.1 Regression when errors remember](03-01-regression-when-errors-remember.md) · Unlocks: [6.4 Did it work?](06-04-did-it-work.md)

## Why this matters

You want to know what a rate rise does to inflation *three years* later. The VAR answers by multiplying a one-quarter matrix by itself twelve times. If the one-quarter matrix is slightly wrong, twelve multiplications can make it very wrong. There is a blunter way: go and look at what inflation did three years after past shocks. It is one regression, it takes a line of code, and it has become one of the most used tools in the field.

## The idea

There are two ways to forecast how far a rolling ball will get. Measure how much it slows in one second and calculate forward. Or roll many balls and measure where they stop. The first uses every scrap of data and depends on the slowing being the same all the way. The second assumes nothing about the path and needs many balls.

The VAR is the first way. The local projection is the second. When the model is right, the first is more precise. When the model is wrong, perhaps because the effect takes two years to arrive and the model has four quarters of memory, only the second will notice.

## The formal version

For each horizon $h = 0, 1, 2, \dots$ run a separate regression (Jordà 2005):

$$\boxed{\ y_{t+h} = a_h + \beta_h\,u_t + \text{controls}_t + e_{t+h}\ }$$

where $u_t$ is a shock found somewhere (by [6.2](06-02-shocks-and-impulse-responses.md), or from announcements or records), and the controls are lags of the variables. The list $\beta_0, \beta_1, \beta_2, \dots$ is the impulse response, the [**local projection**](../reference.md#local-projection).

*In words:* on average, how different is $y$ after $h$ periods when the shock was one unit larger?

**Standard errors.** The errors overlap. Between $t$ and $t + h$ many things happen, and most of them also happen between $t + 1$ and $t + h + 1$. So $e_{t+h}$ is related to its neighbors, like an MA($h$) at most, and [Newey–West](../reference.md#newey-west) errors with at least $h$ lags are the usual choice.

**Same target.** If both methods are given enough lags, they estimate the *same* responses (Plagborg-Møller and Wolf 2021). In a finite sample they differ:

| | VAR | Local projection |
|---|---|---|
| Uses for horizon $h$ | the one-step matrix, $h$ times | the data at distance $h$ |
| If the lags are too few | biased, more so at long horizons | much less biased |
| Sampling error | smaller | larger, and jagged across $h$ |

**[State dependence](../reference.md#state-dependent-response).** The response may differ in slumps and booms. Let $D_{t-1} = 1$ if the economy was in a slump before the shock, and give each state its own coefficient:

$$y_{t+h} = D_{t-1}(\dots + \beta_h^{S}u_t) + (1 - D_{t-1})(\dots + \beta_h^{B}u_t) + e_{t+h}.$$

This is easy to run, which is why it is popular. One caution: if the shock itself can tip the economy from one state into the other, the estimate is reliable only for small shocks.

## Picture

![The response of inflation to the same monetary shock by two methods. Both rise by 0.2 to 0.3 points in the first quarter. The vector autoregression then stays near zero. The local projection falls to about minus 0.6 to minus 0.7 points between the second and the fourth year, with 90 percent bands below zero at most of those horizons.](assets/06-03-fig1.svg)

## Worked examples

**Example 1: a late arrival.** Suppose the truth is $y_t = 0.8\,u_{t-3} + v_t$ with $v_t$ white noise: nothing for two periods, then a kick, then nothing. The true response is $0, 0, 0, 0.8, 0, \dots$

A VAR with one lag asks whether $u_{t-1}$ helps to predict $y_t$. It does not. So the VAR reports zero, and powers of zero are zero at every horizon. A local projection at $h = 3$ regresses $y_{t+3}$ on $u_t$ and finds $0.8$. A VAR with three lags would have found it too. The danger is short memory, and nothing in the short model's output warns you.

**Example 2 (why you'd care): three years after a rate rise.** The same shock and data as in [6.2](06-02-shocks-and-impulse-responses.md), 1960 to 2007. The response of inflation (at an annual rate), in points, with standard errors:

| Quarters | VAR | Local projection |
|---|---|---|
| 1 | 0.29 | 0.23 (0.14) |
| 4 | 0.05 | −0.18 (0.16) |
| 8 | −0.01 | −0.58 (0.19) |
| 12 | −0.06 | −0.69 (0.22) |

The VAR says that a surprise tightening leaves inflation about where it was. The local projection says that inflation is lower by more than half a point in the third year. Which is right?

For the projection: four quarterly lags cannot know much about year three, and central bankers do speak of "long and variable lags". Against it: the 21 quarters from late 1979 to 1984, the years of the great disinflation, supply more than half of the squared size of all the shocks. So drop them, both from the VAR that defines the shocks and from the projection, and run it again for a shock of the same size. The early rise is still there, $0.31$ with a standard error of $0.20$. The figure at 12 quarters is $-0.64$, much as before, but its standard error is now $0.35$. Without that one episode the late fall is no longer established.

Report both runs. (And redo *every* step. If you drop the quarters from the projection but keep the shocks from the old VAR, the early rise vanishes, and you would draw the wrong lesson.)

## Watch out

- **You might think** a local projection avoids the identification problem. It needs a shock $u_t$ from somewhere. If $u_t$ is only "the rate went up", $\beta_h$ mixes the effect with whatever made the bank act.
- **You might think** the jagged line shows echoes and reversals. Neighboring horizons are estimated separately and with noise. Do not explain each bump.
- **You might think** a 90 percent band drawn around the line covers the whole line with 90 percent probability. It covers each *point*. With 17 horizons some will miss, so do not hunt for the one that is significant.

## One-liner

> A VAR extrapolates from one step, and a local projection looks directly at the step you asked about and pays for it in noise.

## Problems

**P1 (🟢)** You have 120 quarters, use 4 lags as controls, and want horizons up to 12. (a) How many observations are used at $h = 0$ and at $h = 12$? (b) At least how many lags should the Newey–West errors have at $h = 12$? (c) Someone reports $\beta_{12} = -0.5$ with an ordinary standard error of $0.2$. Which way is it probably wrong?

**P2 (🟡)** Local projections of employment (percent) on a tax-cut shock give, in booms, $0.1, 0.2, 0.2$ and, in slumps, $0.2, 0.7, 0.9$ at 0, 4 and 8 quarters. The standard errors at 8 quarters are $0.15$ and $0.35$, and there are 30 slump quarters in 3 episodes. (a) Test whether the responses at 8 quarters differ (treat the two estimates as independent). (b) How many independent observations do you really have on slumps? (c) What would you write in the summary?

**P3 (🔴, optional)** Let $y_t = \phi y_{t-1} + u_t$ with $\sigma = 1$. The true response is $\phi^h$. (a) The indirect estimate is $\hat\phi^h$, where $\hat\phi$ has variance $(1 - \phi^2)/T$. Use the slope of $\phi^h$ to find its approximate variance. (b) The direct estimate (regress $y_{t+h}$ on $y_t$) has variance $\frac1T\left[(1 - \phi^{2h}) + 2\sum_{j=1}^{h-1}(\phi^{2j} - \phi^{2h})\right]$. For $\phi = 0.8$, compare the two standard errors at $h = 1$ and $h = 4$. (c) What would have to be true for you to prefer the direct one?

<details>
<summary>Solutions</summary>

**P1.** (a) $120 - 4 = 116$ and $116 - 12 = 104$. (b) 12. (c) Too small, most likely: overlapping errors are positively related, so there is less information than the count suggests.

**P2.** (a) Difference $0.7$, standard error $\sqrt{0.15^2 + 0.35^2} = 0.38$, $t = 1.8$. Not at 5 percent. (b) Nearer to 3 than to 30: quarters in the same slump share its circumstances. (c) "The effect looks larger in slumps, but the difference is not established, and it rests on three episodes."

**P3.** (a) The slope is $h\phi^{h-1}$, so the variance is $h^2\phi^{2h-2}(1 - \phi^2)/T$.

(b) At $h = 1$ both are $0.36/T$: the same regression. At $h = 4$, indirect: $16\times0.262\times0.36 = 1.51$. Direct: $\phi^8 = 0.168$, so $0.832 + 2(0.472 + 0.242 + 0.094) = 2.45$. The ratio of standard errors is $\sqrt{2.45/1.51} = 1.27$: 27 percent larger. (At $h = 12$ it is 3.4 times as large.)

(c) That you doubt the AR(1). If the true response is not $\phi^h$, the indirect estimate is precise about the wrong number.

</details>

## Flashback

**From [6.2](06-02-shocks-and-impulse-responses.md):** $\Sigma = \begin{pmatrix}1 & 0.6\\ 0.6 & 1\end{pmatrix}$. Find $B$ with variable 1 first. How much does shock 2 move variable 1 at once under this order, and under the reverse?

<details>
<summary>Solution</summary>

$b_{11} = 1$, $b_{21} = 0.6$, $b_{22} = 0.8$. Shock 2 moves variable 1 by $0$. In the reverse order it moves it by $0.6$.

</details>

## Connections

- **Backward:** Raising $A$ to a power is the many-step forecast of [2.1](02-01-the-best-forecast-and-how-wrong-it-will-be.md). The overlapping errors are those that the test of [2.5](02-05-testing-a-forecast-honestly.md) allows for, and the cure is that of [3.1](03-01-regression-when-errors-remember.md).
- **Forward:** [6.4](06-04-did-it-work.md) asks what to do when there is one event only.
- **Sideways:** The trade is the [bias–variance tradeoff](../../machine-learning/lessons/01-02-generalization-and-the-bias-variance-tradeoff.md) of machine learning. Averaging over many units and dates gives the [event study](../../econometrics/lessons/04-04-event-studies-dynamic-did.md).
