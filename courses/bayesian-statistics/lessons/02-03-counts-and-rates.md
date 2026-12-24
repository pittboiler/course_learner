# Bayesian Statistics · Lesson 2.3: Counts and rates

> ⏱ ~15 min · Module 2: The standard models · Builds on: [1.4 Predicting the next one](01-04-predicting-the-next-one.md), [`prob-stat-refresher` 2.2](../../prob-stat-refresher/lessons/02-02-discrete-distributions.md) · Unlocks: [3.4 Rankings and small groups](03-04-rankings-and-small-groups.md), [4.3 Gibbs sampling](04-03-gibbs-sampling.md)

## Why this matters

Between 1875 and 1894 the Prussian army recorded how many soldiers in each of its corps were killed by the kick of a horse. Ladislaus Bortkiewicz put the records in a book in 1898. The part most often quoted covers ten corps for twenty years: 200 yearly records, with 122 deaths. Some corps had a year with four deaths. Was there something wrong with their stables? The same question comes up whenever a rare event strikes twice in one place: accidents at a crossing, cancers in a town, crashes of an airline. Before you look for a cause, you need to know how much counts jump around on their own.

## The idea

A count means nothing without its exposure. Three accidents in one month is not three accidents in ten years. So the thing to estimate is a *rate*: events per year, per mile, per thousand people.

Your belief about a rate is a curve over the positive numbers. As with proportions, there is a family for which updating is just adding. The prior acts like events you have already seen in some amount of time. New data add their events and their time.

## The formal version

Events happen at an unknown rate $\lambda$ per unit of exposure. In exposure $t$ the count is [Poisson](../../prob-stat-refresher/lessons/02-02-discrete-distributions.md) with mean $\lambda t$. Use a [**gamma**](../reference.md#gamma-distribution) prior:

$$p(\lambda) \propto \lambda^{\,a-1}e^{-b\lambda}, \qquad \text{mean } \frac ab, \quad \text{variance } \frac{a}{b^2}.$$

The likelihood of $y$ events is proportional to $\lambda^{\,y}e^{-t\lambda}$. Multiply the two, and

$$\boxed{\ \text{Gamma}(a, b) \;+\; y \text{ events in exposure } t \;\Rightarrow\; \text{Gamma}(a + y,\; b + t)\ }$$

*In words:* the prior is $a$ events in $b$ units of exposure, and you add the real events and the real exposure. This is the [gamma–Poisson model](../reference.md#gamma-poisson-model). The posterior mean $\frac{a+y}{b+t}$ again lies between the prior mean and the observed rate.

**The next count.** Averaging the Poisson over the posterior gives a [**negative binomial**](../reference.md#negative-binomial-distribution) distribution. With posterior $\text{Gamma}(A, B)$ and one more unit of exposure,

$$\text{mean} = \frac AB, \qquad \text{variance} = \frac AB\left(1 + \frac1B\right), \qquad P(0) = \left(\frac{B}{B+1}\right)^{\!A}.$$

*In words:* more spread than a Poisson with the same mean, because the rate itself is uncertain. The excess fades as exposure $B$ grows.

## Picture

![Deaths by horse kick in 200 corps-years, as bars, against the number the model predicts, as dots. Observed: 109 with none, 65 with one, 22 with two, 3 with three and 1 with four. Predicted: 109, 66, 20, 4 and 1.](assets/02-03-fig1.svg)

## Worked examples

**Example 1.** A crossing had 3 accidents in its first 2.5 years. Similar crossings average about 1 a year, with a good deal of variation. Take $\text{Gamma}(1, 1)$: one event in one year. The posterior is $\text{Gamma}(4, 3.5)$, with mean $4/3.5 = 1.14$ a year and a 95 percent interval from $0.31$ to $2.50$.

For next year: $P(0) = (3.5/4.5)^4 = 0.37$. A Poisson with the rate fixed at $1.14$ would say $0.32$.

**Example 2 (why you'd care): the horse kicks.** With $\text{Gamma}(1, 1)$ the posterior is $\text{Gamma}(123, 201)$: a rate of $0.61$ deaths per corps per year, with interval $0.51$ to $0.72$. Now ask what 200 corps-years *should* look like if every corps in every year had this one rate:

| Deaths in the year | 0 | 1 | 2 | 3 | 4 or more |
|---|---|---|---|---|---|
| Observed | 109 | 65 | 22 | 3 | 1 |
| Predicted | 108.6 | 66.1 | 20.3 | 4.2 | 0.7 |

The match is almost eerie. One year with four deaths somewhere in 200 is what chance alone provides. So a year with four deaths needs no special cause. An inspector sent to the stables after such a year will find *something* wrong. The next year will very likely be better, and the inspector will take the credit. (This table leaves out which corps each count belongs to. [6.1](06-01-does-the-model-fit.md) puts the names back, and the picture gets less tidy.)

## Watch out

- **You might think** three deaths in a year against an average of $0.61$ proves a problem. If you had picked that corps in advance, it would be fair evidence: a probability of about 2 percent. If you noticed it *because* it was the worst of 200, it is what the worst of 200 looks like.
- **You might think** counts always scatter like a Poisson. That needs one steady rate and events that do not cause each other. Infections come in clusters, and corps can differ. If the variance of the counts is well above their mean, the model is wrong. For the horse kicks the two are $0.608$ and $0.610$.
- **You might think** zero events means zero rate. With $\text{Gamma}(1, 1)$ and no events in 4 years the posterior is $\text{Gamma}(1, 5)$, with mean $0.2$ a year. Absence of events is evidence, in proportion to how long you watched.

## One-liner

> Count events and exposure together, and before you explain a bad year, ask how bad the worst of many ordinary years would be.

## Problems

**P1 (🟢)** Your prior for a machine's breakdown rate is Gamma(2, 1), in breakdowns per month. In 2 months there are 3 breakdowns. Give the posterior and its mean. Find the probability of no breakdown next month, and compare it with $e^{-5/3} = 0.19$.

**P2 (🟡)** For a town of its size and age, 2 cases of a rare cancer would be expected in ten years. There were 6. Let $r$ be the town's true rate relative to the expected one, with prior $\text{Gamma}(4, 4)$, which is centered on 1 and puts 95 percent between $0.3$ and $2.2$. (a) Treat 2 as the exposure. Give the posterior and its mean. (b) The areas above $r = 1$ and above $r = 2$ are $0.92$ and $0.24$. Write one sentence for the town council. (c) A Poisson count with mean 2 is 6 or more with probability $0.017$. In a country with 1,000 such towns, how many would have this by chance? What does that do to your prior for *this* town if a newspaper found it by looking for the worst one?

**P3 (🔴, optional)** (a) Derive the mean and variance of the next count from those of the gamma. (Use: variance = average of the Poisson variance + variance of the Poisson mean.) (b) Derive $P(0)$ by integrating $e^{-\lambda}$ against the gamma density. (c) The variance of 100 yearly counts is 9 and their mean is 6. What does that suggest about the rate?

<details>
<summary>Solutions</summary>

**P1.** Gamma(5, 3), mean $1.67$. $P(0) = (3/4)^5 = 0.24$, more than $0.19$: the true rate may be well below $1.67$, and then a quiet month is easy.

**P2.** (a) Gamma(10, 6), mean $1.67$, well below the raw ratio of 3. (b) "The rate is probably above normal, by our best guess about two thirds above, but there is about one chance in twelve that it is normal or below, and these six cases do not show that it has doubled." (c) About 17 towns. A town picked because it was the worst should be judged against the worst of 1,000, so the count says very little, and the prior for this town should be the one for any town. New cases in the *next* ten years would be real evidence.

**P3.** (a) Given $\lambda$ the count has mean and variance $\lambda$. So the mean is $E[\lambda] = A/B$, and the variance is $E[\lambda] + \text{Var}(\lambda) = \frac AB + \frac{A}{B^2}$. (b) $\int e^{-\lambda}\frac{B^A}{\Gamma(A)}\lambda^{A-1}e^{-B\lambda}d\lambda = \frac{B^A}{(B+1)^A}$. (c) A Poisson with one rate would have variance about 6. The extra 3 suggests that the rate itself varies from year to year, with a standard deviation of about $\sqrt3 = 1.7$.

</details>

## Flashback

**From [2.2](02-02-when-the-spread-is-unknown.md):** Ten readings average 12.0 with $s = 1.9$. Give the 95 percent interval ($t^* = 2.26$). How would one more reading, of 40, change the answer under a normal and under a robust model?

<details>
<summary>Solution</summary>

$12.0 \pm 2.26\times0.60$: $10.6$ to $13.4$. The normal model moves the mean to $14.5$ and widens the interval greatly. The robust model hardly moves.

</details>

## Connections

- **Backward:** The pattern "prior counts plus real counts" is that of [1.2](01-02-estimating-a-proportion.md), and the prediction is that of [1.4](01-04-predicting-the-next-one.md).
- **Forward:** When corps, towns or crossings do differ, estimate how much: that is [3.3](03-03-how-much-to-pool.md). [4.3](04-03-gibbs-sampling.md) finds the year in which a rate changed.
- **Sideways:** [`operations-research` 4.1](../../operations-research/lessons/04-01-poisson-arrivals-littles-law.md) builds queues from the same Poisson arrivals.
