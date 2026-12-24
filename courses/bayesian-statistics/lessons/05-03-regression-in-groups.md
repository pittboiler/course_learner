# Bayesian Statistics · Lesson 5.3: Regression in groups

> ⏱ ~15 min · Module 5: Regression models · Builds on: [3.4 Rankings and small groups](03-04-rankings-and-small-groups.md), [5.1 Regression with priors](05-01-regression-with-priors.md) · Unlocks: [5.4 From an odd sample to a population](05-04-from-an-odd-sample-to-a-population.md), [6.2 Comparing models](06-02-comparing-models.md)

## Why this matters

In [3.4](03-04-rankings-and-small-groups.md) we pulled each Minnesota county toward the state's average. That treats Lac qui Parle as if it might be any county at all. But we know things about it. The soil there holds a lot of uranium, and uranium is where radon comes from. And some homes were measured in the basement, others on the first floor, where the gas is thinner. A good estimate uses all of this. The tool combines the two ideas of the course so far: regression within groups, and shrinkage across groups.

## The idea

Give every county its own baseline. Do not estimate the 85 baselines separately, and do not force them to be equal. Let them be draws around a *line*: a county with more uranium is expected to have a higher baseline.

Now each county is pulled toward the counties that resemble it, and not toward the state average. If soil explains most of the differences, little spread is left, and the pull becomes strong. A county with two homes gets a sensible answer because the soil speaks for it. A county with a hundred homes speaks for itself.

## The formal version

Home $i$ is in county $j[i]$. Let $x_i = 1$ if it was measured on the first floor and 0 in the basement, and let $u_j$ be the log of the county's soil uranium. The [**multilevel regression**](../reference.md#multilevel-regression) is

$$\boxed{\ y_i \sim N\big(\alpha_{j[i]} + \beta x_i,\ \sigma^2\big), \qquad \alpha_j \sim N\big(\gamma_0 + \gamma_1 u_j,\ \tau^2\big)\ }$$

*In words:* the first line says how homes differ within a county. The second says how counties differ, and how much of that the soil explains. $\tau$ is what the soil does *not* explain.

The estimate for a county with $n_j$ homes is again a compromise,

$$\begin{gathered}\hat\alpha_j = (1 - B_j)\,(\text{own homes, corrected for floor}) + B_j\,(\gamma_0 + \gamma_1 u_j), \\[4pt] B_j = \frac{\sigma^2/n_j}{\sigma^2/n_j + \tau^2}.\end{gathered}$$

**Slopes can vary too.** Let $\beta_j$ differ between counties, drawn from $N(\bar\beta, \tau_\beta^2)$. You then also estimate how baseline and slope go together ([varying slopes](../reference.md#varying-slopes)).

**What a new case costs in uncertainty.** A new home in a known county has the county's doubt plus $\sigma$. A home in a county that was never surveyed adds $\tau$ as well.

## Picture

![County baselines against soil uranium, both on log scales. The estimates rise along a line and mostly lie close to it. Bars show one posterior standard deviation each way. The eight counties with 20 homes or more have the shortest bars, and two of them sit clearly below the line.](assets/05-03-fig1.svg)

## Worked examples

**Example 1: build it up.** Three models for the 919 homes, with levels in pCi/L for homes measured in the basement (the first model ignores the floor):

| Model | $\tau$ | Lac qui Parle (2 homes) | Aitkin (4 homes) |
|---|---|---|---|
| Counties only | 0.30 | 5.2 (3.1 to 9.4) | 3.0 (1.9 to 4.8) |
| + floor | 0.32 | 6.6 (3.9 to 11.9) | 3.4 (2.1 to 5.5) |
| + soil uranium | 0.15 | 6.0 (4.6 to 9.1) | 2.7 (2.0 to 3.7) |

The unexplained spread between counties is more than halved, from $0.32$ to $0.15$. In variance, soil accounts for about three quarters of it. The intervals shrink, and nobody has measured another home.

The floor matters: $\beta = -0.64 \pm 0.07$, so a reading on the first floor is about $e^{-0.64} = 0.53$ of one in the basement. Ignoring it had made the counties with many first-floor readings look safe.

**Example 2 (why you'd care): advice for a household.** A family in Lac qui Parle has a basement room. The typical level there is $6.0$, but homes vary by $\sigma = 0.73$ on the log scale, a factor of 2 either way. So for *their* home, 80 percent of the belief runs from $2.4$ to $16$. The chance of being above the action level of 4 is $0.72$. In Hennepin County, around Minneapolis, it is $0.50$.

A test kit is cheap. In both places the answer is the same: test. The model earns its keep when the choice is about whom to reach first.

## Watch out

- **You might think** you must choose between "fixed effects" for each county and one common line. The multilevel model has both as limits, and the data choose the place between them.
- **You might think** the group-level line is estimated from 919 homes. It is estimated from 85 counties. For a question about counties, the number of *counties* counts. With 5 groups you can learn very little about $\gamma_1$, however many homes you measure.
- **You might think** pooling is harmless if the groups' baselines are tied to $x$. Suppose counties with high radon build homes without basements. Then $\beta$ mixes the effect of the floor with differences between counties. The repair is simple: add the county's average of $x$ as another group-level predictor. ([`econometrics` 4.2](../../econometrics/lessons/04-02-first-differencing-random-effects.md))

## One-liner

> Let each group have its own line, and pull it toward what groups like it would have, by as much as its own data are thin.

## Problems

**P1 (🟢)** Use $\gamma_0 = 1.49$, $\gamma_1 = 0.69$ and $\beta = -0.64$. A county that was never surveyed has $u = 0.31$. Give the typical level for a basement and for a first-floor reading. ($e^{1.70} = 5.5$, $e^{1.06} = 2.9$)

**P2 (🟡)** (a) With $\sigma = 0.73$ and $n_j = 2$, find $B_j$ for $\tau = 0.32$ and for $\tau = 0.15$. Explain in words why a better soil model means *more* shrinkage. (b) A school study has 6 schools with 500 pupils each. The question is whether principals' experience improves scores. How big is the sample for this question? (c) You add the soil variable and $\tau$ goes *up* a little. Is something broken?

**P3 (🔴, optional)** (a) Two homes in the same county share $\alpha_j$. Show that, before you know the county, the correlation between their readings (same floor) is $\frac{\tau^2}{\tau^2 + \sigma^2}$. (b) Compute it for $\tau = 0.32$, $\sigma = 0.73$. (c) The average of $n$ homes in *one* county, used as an estimate of the state level, has variance $\tau^2 + \sigma^2/n$. How does this explain the warning about counting counties and not homes?

<details>
<summary>Solutions</summary>

**P1.** $1.49 + 0.69\times0.31 = 1.70$, so $5.5$ in the basement. $1.70 - 0.64 = 1.06$, so $2.9$ on the first floor.

**P2.** (a) $\sigma^2/n = 0.266$: $B = 0.266/(0.266 + 0.102) = 0.72$ and $0.266/(0.266 + 0.023) = 0.92$. When the soil predicts a county well, that prediction is a sharp prior, and two homes should not move it much. (b) Six. Within a school the principal is the same for all 500 pupils. (c) Not necessarily. $\tau$ is estimated with error, and a useless predictor can leave it unchanged or slightly higher. A predictor that also shifts how the within-county part is read, such as floor above, can raise it for good reason.

**P3.** (a) The covariance is $\text{Var}(\alpha_j) = \tau^2$, and each variance is $\tau^2 + \sigma^2$. (b) $0.102/(0.102 + 0.533) = 0.16$. (c) As $n \to \infty$ the variance stops at $\tau^2$. Only more counties average the $\alpha_j$ out.

</details>

## Flashback

**From [5.2](05-02-yes-or-no-outcomes.md):** A model gives log odds $0.4 - 0.8x$. Find the probability at $x = 0.5$, and the factor by which the odds change when $x$ goes from 0 to 1. ($e^{-0.8} = 0.45$)

<details>
<summary>Solution</summary>

At $x = 0.5$ the log odds are 0, so $0.5$. The odds fall to $0.45$ of what they were.

</details>

## Connections

- **Backward:** The soil line takes the place of the common average in [3.2](03-02-partial-pooling.md) and [3.4](03-04-rankings-and-small-groups.md).
- **Forward:** [5.4](05-04-from-an-odd-sample-to-a-population.md) uses such a model with states and age groups in place of counties.
- **Sideways:** [`econometrics` 2.5](../../econometrics/lessons/02-05-clustered-standard-errors.md) handles the shared part of errors within a group by widening standard errors. Here the shared part is modeled and used. Coefficients that vary from person to person are also what makes demand models for cars believable: [`industrial-organization` 7.2](../../industrial-organization/lessons/07-02-demand-for-many-products.md).
