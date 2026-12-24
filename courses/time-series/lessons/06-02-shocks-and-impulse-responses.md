# Time Series · Lesson 6.2: Shocks and impulse responses

> ⏱ ~15 min · Module 6: Several series, and causes · Builds on: [6.1 Vector autoregressions](06-01-vector-autoregressions.md) · Unlocks: [6.3 Local projections](06-03-local-projections.md)

## Why this matters

What happens to unemployment if the central bank raises its rate by one point? The history of rates cannot answer directly, because the bank raises rates *in response* to things, and those things move unemployment too. To answer you need the part of the rate that was not a response to anything: a shock. Finding it is the hard step, and no amount of data does it for you. It takes an assumption, and you should be able to say which.

## The idea

A VAR leaves an error in each equation. It is tempting to call the error in the interest rate equation "the policy shock". But the errors are mixtures. Suppose a burst of demand hits this quarter. Inflation is surprising, and so is the rate, because the bank reacted within the quarter. Both errors contain the same event.

To unmix them we need to know something about timing or about sources. The classic assumption is a queue: put the variables in an order such that each may react at once to those before it and only later to those behind it. If prices and jobs do not respond to the bank within the quarter, but the bank does see them, then the bank goes last, and its shock is what is left of its surprise after theirs is accounted for.

The data cannot check the queue. Every order fits equally well.

## The formal version

The VAR errors $\boldsymbol\varepsilon_t$ have covariance $\Sigma$. We suppose that they are combinations of independent [**structural shocks**](../reference.md#structural-shock) $\mathbf u_t$, each with variance 1:

$$\boldsymbol\varepsilon_t = B\,\mathbf u_t, \qquad \Sigma = BB^{\mathsf T}.$$

The [**impulse response**](../reference.md#impulse-response) to shock $j$ after $h$ periods in a VAR(1) is then

$$\boxed{\ A^h\,\mathbf b_j\ }, \qquad \mathbf b_j = \text{column } j \text{ of } B.$$

*In words:* the column says what the shock does at once, and $A$ carries it forward.

**The gap.** $B$ has $k^2$ entries. $\Sigma$ is symmetric and supplies $k(k + 1)/2$ equations. We are $k(k-1)/2$ short, and something from outside must fill the gap.

**[Recursive ordering](../reference.md#recursive-ordering)** sets the entries of $B$ above the diagonal to zero. This is the [Cholesky factor](../../numerical-analysis/lessons/03-02-cholesky-conditioning.md) of $\Sigma$. For two variables:

$$b_{11} = \sqrt{\Sigma_{11}}, \qquad b_{21} = \frac{\Sigma_{21}}{b_{11}}, \qquad b_{22} = \sqrt{\Sigma_{22} - b_{21}^2}.$$

**[External instrument](../reference.md#external-instrument).** Find a variable $z_t$ that is related to the shock you want and to no other. Then $\mathbf b_j$ is proportional to $\operatorname{cov}(z_t, \boldsymbol\varepsilon_t)$. For monetary policy, a common choice is the jump in interest-rate futures in the half hour around the bank's announcement. Little else happens in those thirty minutes.

## Picture

![Responses to a surprise rise of 0.7 points in the federal funds rate, ordered last. Inflation rises by 0.3 points after a quarter and is near zero from the third quarter. Unemployment rises slowly to 0.11 points after nine quarters. Bands of 90 percent.](assets/06-02-fig1.svg)

## Worked examples

**Example 1.** $\Sigma = \begin{pmatrix}4 & 2\\ 2 & 5\end{pmatrix}$ and $A = \begin{pmatrix}0.5 & 0.2\\ 0.1 & 0.6\end{pmatrix}$. With variable 1 first:

$b_{11} = 2$, $b_{21} = 2/2 = 1$, $b_{22} = \sqrt{5 - 1} = 2$.

So shock 1 moves the variables by $(2, 1)$ at once and by $A(2,1)^{\mathsf T} = (1.2,\ 0.8)$ a period later. Shock 2 moves them by $(0, 2)$ at once.

Reverse the order. Now shock 2 moves variable 2 by $\sqrt5 = 2.24$ and variable 1 by $2/\sqrt5 = 0.89$ at once. The first story says that shock 2 leaves variable 1 alone today. The second says that it moves it by 0.89. Both reproduce $\Sigma$ exactly.

**Example 2 (why you'd care): what did the Fed do?** Take the system of [6.1](06-01-vector-autoregressions.md) with the interest rate last. The rate error has a correlation of $-0.46$ with that of unemployment and $0.22$ with that of inflation: the bank reacts within the quarter.

A shock raises the rate by 0.7 points. Unemployment rises slowly, by 0.06 points after a year and 0.11 after two. That fits the usual account of policy. But inflation, at an annual rate, goes *up*, by 0.3 points in the next quarter. This is the [**price puzzle**](../reference.md#price-puzzle).

Now put the rate *first*. Unemployment falls at once by 0.10 and inflation jumps by 0.68 after a quarter. This looks like a rate rise that causes a boom. What it shows is a bank that reacts to one.

The usual reading of the puzzle (Sims 1992) is the same mistake in a smaller dose. The bank watches more than three series. When it sees inflation coming from, say, oil prices, it raises the rate, and inflation comes. The VAR does not know what the bank knew, so it calls the move a shock. Adding commodity prices often shrinks the puzzle, and announcement-window instruments are meant to avoid it.

## Watch out

- **You might think** a VAR lets the data speak without theory. The forecast needs no theory. The word "shock" does, and the order is the theory. State it, defend it, and show another.
- **You might think** a narrow band means a safe answer. The band measures sampling error *given* the order. It says nothing about whether the order is right.
- **You might think** an impulse response tells you what a new policy rule would do. It describes a one-time surprise under the old rule. If the rule itself changes, so do people's expectations and with them the coefficients ([the Lucas critique](../../macro-refresher/lessons/04-05-the-phillips-curve.md)).

## One-liner

> The data tell you how the surprises move together, and only an assumption tells you which one moved first.

## Problems

**P1 (🟢)** $\Sigma = \begin{pmatrix}9 & 3\\ 3 & 5\end{pmatrix}$, $A = \begin{pmatrix}0.5 & 0\\ 0.2 & 0.5\end{pmatrix}$, variable 1 first. Find $B$ and the response of both variables to shock 1 at $h = 0$ and $h = 1$.

**P2 (🟡)** A monthly VAR has the world oil price, a small country's inflation and its central bank's rate. (a) Propose an order and defend each step in a sentence. (b) How many zeros does it impose at $h = 0$? (c) The data are changed to yearly. Which of your zeros is now hardest to believe?

**P3 (🔴, optional)** Use $\Sigma$ of Example 1. An instrument $z$ has covariance $0.6$ with $\varepsilon_1$ and $0.9$ with $\varepsilon_2$. (a) Find the ratio $b_2/b_1$ for the shock behind $z$. (b) The column must satisfy $\mathbf b^{\mathsf T}\Sigma^{-1}\mathbf b = 1$. Find $\mathbf b$. (c) What share of the error variance of each variable is due to this shock? (d) Does either order of Example 1 agree with it?

<details>
<summary>Solutions</summary>

**P1.** $b_{11} = 3$, $b_{21} = 1$, $b_{22} = 2$. At $h = 0$: $(3, 1)$. At $h = 1$: $(1.5,\ 0.6 + 0.5) = (1.5,\ 1.1)$.

**P2.** (a) Oil, inflation, rate. Oil first: a small country's events do not move the world price within the month. Inflation second: prices react to oil at the pump at once, and to the bank only after months. The rate last: the bank sees both before it decides. (b) Three. (c) Inflation not reacting to the rate within the period. In a year it has time to.

**P3.** (a) $0.9/0.6 = 1.5$.

(b) $\Sigma^{-1} = \frac1{16}\begin{pmatrix}5 & -2\\ -2 & 4\end{pmatrix}$. With $\mathbf b = b_1(1,\ 1.5)$: $b_1^2\,(5 - 6 + 9)/16 = b_1^2/2 = 1$, so $b_1 = 1.41$ and $b_2 = 2.12$.

(c) $2/4 = 50$ percent of variable 1 and $4.5/5 = 90$ percent of variable 2.

(d) No. With order 1, 2 the columns have ratios $0.5$ and infinity. With order 2, 1 the first shock has $b_2/b_1 = 2.24/0.89 = 2.5$ and the other has $0$. This shock moves both at once in a way that no queue allows.

</details>

## Flashback

**From [6.1](06-01-vector-autoregressions.md):** $A = \begin{pmatrix}0.4 & 0.3\\ 0.3 & 0.4\end{pmatrix}$. Find the eigenvalues, and the effect of a unit shock to the first variable on the second after two periods.

<details>
<summary>Solution</summary>

$0.7$ and $0.1$. The entry of $A^2$ in row 2, column 1 is $0.3\times0.4 + 0.4\times0.3 = 0.24$.

</details>

## Connections

- **Backward:** $A^h$ is from [6.1](06-01-vector-autoregressions.md). The shocks of [1.3](01-03-autoregressions.md) needed no unmixing because there was only one.
- **Forward:** [6.3](06-03-local-projections.md) estimates the same responses without the powers of $A$.
- **Sideways:** The missing equations are the [identification](../../econometrics/reference.md#identification) problem of econometrics, and the external instrument is its [instrumental variable](../../econometrics/lessons/03-06-instrumental-variables.md). What theory says the response should be is in [`grad-macro` 6.1](../../grad-macro/lessons/06-01-monetary-fiscal-nk.md).
