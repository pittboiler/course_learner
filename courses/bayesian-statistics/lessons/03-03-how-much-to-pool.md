# Bayesian Statistics · Lesson 3.3: How much to pool

> ⏱ ~15 min · Module 3: Many groups at once · Builds on: [3.2 Partial pooling](03-02-partial-pooling.md), [1.5 Where priors come from](01-05-where-priors-come-from.md) · Unlocks: [3.4 Rankings and small groups](03-04-rankings-and-small-groups.md), [3.5 Combining studies](03-05-combining-studies.md), [4.4 Has it worked?](04-04-has-it-worked.md)

## Why this matters

Everything in [3.2](03-02-partial-pooling.md) hung on one number: $\tau$, how much the groups truly differ. For the eight schools, $\tau = 0$ says "tell everyone 7.7" and $\tau = 10$ says "tell A 14". You would like to estimate $\tau$ and move on. Try it, and something odd happens. The best single guess is *zero*. Taken literally, that means the eight schools' courses are exactly equally good, which nobody believes. This lesson shows why the best guess is a poor thing to use, and what to do in place of it.

## The idea

Estimating a spread from eight noisy numbers is hard. The numbers vary partly because of noise. What is left over is $\tau$, and with so few groups the leftover is very uncertain.

So treat $\tau$ like any other unknown. Give it a prior, find its posterior, and average the answers over it. A student at school A gets an answer that mixes "if the schools are all alike" with "if they differ a lot", in the right proportions.

The prior on $\tau$ will matter, because eight groups cannot drown it. That is a fact about your data, not a flaw in the method, and you should look at it squarely.

## The formal version

With $\theta_j$ averaged out, each estimate is $y_j \sim N(\mu, \sigma_j^2 + \tau^2)$. So the spread of the $y_j$ beyond what the $\sigma_j$ explain is the evidence about $\tau$. Averaging over $\mu$ too (flat prior),

$$p(\tau \mid y) \;\propto\; p(\tau)\,V_\mu^{1/2}\prod_{j}(\sigma_j^2+\tau^2)^{-1/2}\exp\!\left(-\frac{(y_j-\hat\mu)^2}{2(\sigma_j^2+\tau^2)}\right),$$

where $\hat\mu$ is the weighted average of [3.2](03-02-partial-pooling.md) and $V_\mu = 1/\sum_j(\sigma_j^2+\tau^2)^{-1}$ is its variance. It is one curve in one variable, and you can plot it. The full answer for a school is then

$$\boxed{\ p(\theta_j \mid y) = \int p(\theta_j \mid \tau, y)\;p(\tau \mid y)\;d\tau\ }$$

*In words:* find the school's answer for each possible spread, and average them by how believable each spread is.

**The shortcut.** [**Empirical Bayes**](../reference.md#empirical-bayes) picks one best value $\hat\tau$ and uses it as if known. With hundreds of groups the posterior for $\tau$ is narrow, and this is fine. With eight groups it is too sure of itself, and if $\hat\tau = 0$ it goes badly wrong.

**Which prior for $\tau$?** Put it on the scale of the standard deviation and think in the units of the problem. A common choice is the [**half-normal**](../reference.md#half-normal-prior) prior with scale $s$. It is the right half of a normal curve, with 95 percent of its mass below $2s$. Set $s$ so that $2s$ is about the largest spread you would find believable.

## Picture

![Two posterior curves for tau, in SAT points. With a flat prior the curve is highest at zero, falls slowly, and still has some height at 20. With a half-normal prior of scale 5 it falls faster and is close to zero by 13.](assets/03-03-fig1.svg)

## Worked examples

**Example 1: why zero wins.** The eight estimates have a standard deviation of $10.4$. The typical standard error is about $12.9$. The schools' numbers are *less* spread out than noise alone would make them. So the likelihood is highest at $\tau = 0$. But it falls off slowly: with a flat prior the middle of the posterior is $5.2$, and the 95 percent interval runs from $0.2$ to $20.8$. The data are nearly silent about $\tau$ below 10.

**Example 2 (why you'd care): the answer for school A.** Averaged over $\tau$, for three priors:

| Prior on $\tau$ | Median $\tau$ | A: mean | A: 95% interval | A better than C |
|---|---|---|---|---|
| Flat | 5.2 | 11 | −2 to 32 | 0.68 |
| Half-normal, scale 20 | 4.8 | 11 | −2 to 30 | 0.67 |
| Half-normal, scale 5 | 2.8 | 9 | −1 to 22 | 0.61 |

The best estimate for A moves only from 11 to 9, but the upper end of the interval moves from 32 to 22. Now decide what you believe. A whole SAT section runs from 200 to 800 points with a standard deviation of about 100. Could coaching courses of the same type truly differ by a standard deviation of 20 points? Most people who know the subject say no. A scale of 5 or 10 is then an honest prior.

The chance that A is truly better than C is about two in three. The raw figures were 31 points apart.

## Watch out

- **You might think** that $\hat\tau = 0$ shows there are no differences. It shows that eight noisy numbers cannot rule that out. The same data cannot rule out $\tau = 15$ either.
- **You might think** a "neutral" prior such as $1/\tau$, which worked for $\sigma$ in [2.2](02-02-when-the-spread-is-unknown.md), is the safe choice. Here it breaks: the posterior has infinite area near zero and collapses onto complete pooling. (P3 shows why.) For years many programs used a gamma prior with tiny parameters on $1/\tau^2$, which has nearly the same fault.
- **You might think** you need a lot of groups. Three or four groups are workable *with a prior that means something*. With a flat prior and three groups, the interval for $\tau$ is absurdly wide.

## One-liner

> How much to pool is itself uncertain, so average over it, and with few groups choose the prior on the spread in the units of the problem.

## Problems

**P1 (🟢)** Twenty clinics report effects with a standard deviation of 6. Each has standard error 4. Estimate $\tau$. What share of a clinic's distance from the average would you keep?

**P2 (🟡)** Suggest a scale for a half-normal prior on $\tau$ and defend it in one sentence. (a) Differences between schools in the effect of coaching, in SAT points. (b) Differences between hospitals in the log odds of surviving a routine operation. (An increase of $0.7$ in the log odds doubles the odds.) (c) Now a colleague proposes scale 100 for (a) "to be safe". What does this prior say about schools, and in which direction does it push the estimate for A?

**P3 (🔴, optional)** (a) Look at the formula for $p(\tau \mid y)$ without the factor $p(\tau)$. Explain why it tends to a finite positive number as $\tau \to 0$. (b) So why does the prior $p(\tau) = 1/\tau$ give infinite area? (c) Why was the same prior harmless for $\sigma$ in [2.2](02-02-when-the-spread-is-unknown.md)? (What happens to the likelihood of five *different* readings as $\sigma \to 0$?)

<details>
<summary>Solutions</summary>

**P1.** $\tau^2 \approx 36 - 16 = 20$, so $\tau \approx 4.5$. Keep $20/36 = 0.56$.

**P2.** (a) 5 to 10: courses of one kind should rarely differ by more than 10 to 20 points. (b) About $0.5$: true odds that differ between typical hospitals by more than a factor of $e^{1} = 2.7$ would be a scandal for a routine operation. (c) It says that spreads of 50 or 100 points between schools are as believable as 5. It pushes toward less pooling, so A's estimate goes up toward 28. A wide prior on a spread is not neutral.

**P3.** (a) Every factor has a finite, positive limit: $\sigma_j^2 + \tau^2 \to \sigma_j^2$, which is not zero. (b) Near zero the posterior behaves like a constant times $1/\tau$, and $\int_0 d\tau/\tau = \infty$. (c) As $\sigma \to 0$ the likelihood of readings that differ goes to zero extremely fast, since the model cannot explain any scatter. That kills the $1/\sigma$. For $\tau$ there is no such rescue, because the noise $\sigma_j$ can explain everything.

</details>

## Flashback

**From [3.2](03-02-partial-pooling.md):** A group has $y = 20$ with standard error 6, and $\mu = 12$, $\tau = 4$. Find $B$ and the estimate.

<details>
<summary>Solution</summary>

$B = 36/52 = 0.69$. Estimate $0.69\times12 + 0.31\times20 = 14.5$.

</details>

## Connections

- **Backward:** Choosing a prior by what it implies, with a sensitivity table, is [1.5](01-05-where-priors-come-from.md) at work.
- **Forward:** The awkward shape of this posterior near $\tau = 0$ is what defeats simple samplers in [4.4](04-04-has-it-worked.md).
- **Sideways:** [`climate-science` 3.3](../../climate-science/lessons/03-03-constraining-sensitivity-observations.md) has a famous problem of the same kind: how much the planet warms per doubling of carbon dioxide is hard to bound from above, and a prior that is flat in one variable is far from flat in another.
