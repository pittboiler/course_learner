# Bayesian Statistics · Lesson 3.2: Partial pooling

> ⏱ ~15 min · Module 3: Many groups at once · Builds on: [3.1 The case for shrinking](03-01-the-case-for-shrinking.md), [2.1 Averages and precision](02-01-averages-and-precision.md) · Unlocks: [3.3 How much to pool](03-03-how-much-to-pool.md), [5.3 Regression in groups](05-03-regression-in-groups.md)

## Why this matters

In the late 1970s eight American high schools ran coaching courses for the verbal part of the SAT. Each school's effect was measured in points. School A gained 28, which would be a sensation. School C lost 3. What should you tell a pupil at school A? If you take the 28 at face value you ignore the seven other schools. If you say "about 8, like everyone", you ignore school A. Donald Rubin analyzed these numbers in 1981, and they have been the standard test of the idea in this lesson ever since: take the middle road, and let the data say where the middle is.

## The idea

There are two easy answers and both are wrong.

*No pooling:* treat each school as if the others did not exist. Every estimate is as noisy as its own small sample.

*Complete pooling:* treat all schools as one. Real differences are erased.

*Partial pooling* says: these are eight schools of the same sort, running the same sort of course. Their effects are probably similar, and probably not equal. So imagine a population of schools, with effects spread around some average. The eight are draws from it. The population serves as the prior for each school, and the schools together tell you what the population looks like. Every school borrows strength from the other seven, and the ones with the poorest data borrow the most.

## The formal version

A [**hierarchical model**](../reference.md#hierarchical-model) (or *multilevel* model) has two layers:

$$y_j \sim N(\theta_j, \sigma_j^2) \quad\text{(data in group } j), \qquad \theta_j \sim N(\mu, \tau^2) \quad\text{(the groups)}.$$

Here $\sigma_j$ is the standard error of group $j$'s estimate. $\mu$ is the average effect in the population of groups, and $\tau$ is how much the groups truly differ. For given $\mu$ and $\tau$, the rule of [2.1](02-01-averages-and-precision.md) gives

$$\boxed{\ E[\theta_j \mid y] = B_j\,\mu + (1 - B_j)\,y_j, \qquad B_j = \frac{\sigma_j^2}{\sigma_j^2 + \tau^2}\ }$$

*In words:* each group is pulled toward the common average by the [**shrinkage factor**](../reference.md#shrinkage-factor) $B_j$, the share of the variance that is noise. Noisy groups are pulled hard and well-measured ones hardly move. This is [**partial pooling**](../reference.md#partial-pooling). At $\tau = 0$ it is complete pooling, and as $\tau \to \infty$ it is none.

**The average.** Around $\mu$, each $y_j$ has variance $\sigma_j^2 + \tau^2$. So with a flat prior,

$$\hat\mu = \frac{\sum_j y_j/(\sigma_j^2 + \tau^2)}{\sum_j 1/(\sigma_j^2 + \tau^2)}.$$

**What it assumes.** The prior treats the groups alike: before you saw the data you could not have said which would do better. This is [**exchangeability**](../reference.md#exchangeability). *In words:* swapping the labels would not change what you expect. If you do know something (three of the schools are private), put it in the model ([5.3](05-03-regression-in-groups.md)).

## Picture

![The estimates for the eight schools as functions of tau, the true spread between schools. At tau = 0 on the left all eight lines meet at 7.7. As tau grows to 30 they fan out toward the separate estimates, which run from 28 for school A down to -3 for school C.](assets/03-02-fig1.svg)

## Worked examples

**Example 1: two schools with the same result.** Suppose $\mu = 8$ and $\tau = 5$. Two schools both report 28. One has standard error 15 and the other 9.

$$\begin{gathered}B = \frac{225}{250} = 0.90 \;\Rightarrow\; 0.9\times8 + 0.1\times28 = 10, \\[4pt] B = \frac{81}{106} = 0.76 \;\Rightarrow\; 12.7.\end{gathered}$$

The same number deserves different belief, depending on how it was obtained.

**Example 2 (why you'd care): the eight schools.** Effects and standard errors in points, and the estimates for three values of $\tau$ (with $\hat\mu$ computed for each):

| School | $y_j$ | $\sigma_j$ | $\tau = 0$ | $\tau = 5$ | $\tau = 10$ |
|---|---|---|---|---|---|
| A | 28 | 15 | 7.7 | 9.9 | 14.2 |
| B | 8 | 10 | 7.7 | 7.9 | 8.1 |
| C | −3 | 16 | 7.7 | 6.9 | 5.0 |
| D | 7 | 11 | 7.7 | 7.7 | 7.6 |
| E | −1 | 9 | 7.7 | 5.8 | 3.1 |
| F | 1 | 11 | 7.7 | 6.7 | 4.9 |
| G | 18 | 10 | 7.7 | 9.9 | 13.1 |
| H | 12 | 18 | 7.7 | 8.1 | 9.0 |

School A reported 10 points more than school G. At $\tau = 5$ the two are level, because A's figure is so much less precise. School E ends up below school C, although C's raw number was lower.

So the pupil at A should expect something like 10 to 14 points and not 28. Which it is depends on $\tau$. Nobody has told us $\tau$, and finding it is the business of the next lesson.

## Watch out

- **You might think** pooling needs the groups to be *the same*. It needs them to be similar enough that you would guess one from the others. How similar is then estimated, and if the answer is "not very", the model stops pooling by itself.
- **You might think** borrowing from other schools is unfair to school A. It is unfair to a school that is truly exceptional. On average over many schools the pooled answers are closer, as in [3.1](03-01-the-case-for-shrinking.md). If A has a reason to be exceptional, state the reason and model it.
- **You might think** exchangeable means independent. The schools' effects are *not* independent in this model: learning about seven tells you about the eighth. That is why it works.

## One-liner

> Treat the groups as draws from a common population: each one is pulled toward the average by the share of its variance that is noise.

## Problems

**P1 (🟢)** With $\mu = 8$: (a) find the estimate for school G ($y = 18$, $\sigma = 10$) for $\tau = 5$ and $\tau = 10$. (b) A ninth school joins with no data yet. For $\tau = 5$, what range has 95 percent for its true effect?

**P2 (🟡)** Would you treat these groups as exchangeable? If not, what would you add? (a) Death rates of 60 hospitals, of which 5 are special centers for the sickest patients. (b) The average height of pupils in eight classes, two of them a year older. (c) Effects of the same drug in 12 cities. (d) The speed of light, the price of tea, and the batting average of Roberto Clemente.

**P3 (🔴, optional)** Group 1 has $y = 4$ with $\sigma = 1$, group 2 has $y = 10$ with $\sigma = 3$, and $\tau = 2$. (a) Find $\hat\mu$. (b) Find both shrunken estimates. (c) A sample-size weighting would use weights $1/\sigma_j^2$ for $\mu$. What does it give, and why are the weights here more equal?

<details>
<summary>Solutions</summary>

**P1.** (a) $\tau = 5$: $B = 100/125 = 0.8$, estimate $10$. $\tau = 10$: $B = 0.5$, estimate $13$. (b) It is a draw from the population: $8 \pm 1.96\times5$, from $-2$ to $18$.

**P2.** (a) Not as they stand: the five centers are expected to have more deaths. Adjust for how sick the patients are. (b) No: you know in advance that two are taller. Add age. (c) Reasonable, unless you know of differences in dose or patients. (d) No. There is no population of which these are members, and an average of them means nothing.

**P3.** (a) Variances around $\mu$ are $5$ and $13$: $\hat\mu = \frac{4/5 + 10/13}{1/5 + 1/13} = 5.67$. (b) $B_1 = 0.2$: $0.2\times5.67 + 0.8\times4 = 4.33$. $B_2 = 9/13 = 0.69$: $0.69\times5.67 + 0.31\times10 = 7.0$. (c) $\frac{4 + 10/9}{1 + 1/9} = 4.6$. When groups truly differ, measuring one of them very exactly still tells you about only one group. So a second group, even a noisy one, carries real news about $\mu$.

</details>

## Flashback

**From [3.1](03-01-the-case-for-shrinking.md):** Ten groups have noise variance 9 and $S = 180$. Find $c$. A group at 30, with the average at 20, moves where?

<details>
<summary>Solution</summary>

$c = 1 - \frac{7\times9}{180} = 0.65$, so $20 + 0.65\times10 = 26.5$.

</details>

## Connections

- **Backward:** The population plays the part of the prior in [2.1](02-01-averages-and-precision.md), so the prior is now learned from data.
- **Forward:** [5.3](05-03-regression-in-groups.md) lets whole regression lines vary by group, and [5.4](05-04-from-an-odd-sample-to-a-population.md) uses it to correct a poll whose sample does not look like the voters.
- **Sideways:** Econometrics calls this a random-effects model. [`econometrics` 4.2](../../econometrics/lessons/04-02-first-differencing-random-effects.md) says when it misleads: if a group's level is tied to the variables in the regression.
