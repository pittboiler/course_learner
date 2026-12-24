# Bayesian Statistics · Lesson 6.1: Does the model fit?

> ⏱ ~15 min · Module 6: Checking, choosing, deciding · Builds on: [1.4 Predicting the next one](01-04-predicting-the-next-one.md), [2.2 When the spread is unknown](02-02-when-the-spread-is-unknown.md) · Unlocks: [6.2 Comparing models](06-02-comparing-models.md), [6.5 One analysis from start to finish](06-05-one-analysis-from-start-to-finish.md)

## Why this matters

Bayes' rule never complains. Give it a foolish model and it returns the best version of the foolish model, with tidy intervals. In [2.2](02-02-when-the-spread-is-unknown.md) the normal model for Newcomb's light swallowed a reading of $-44$ and said nothing. All of the probability in a posterior is shared out *among the possibilities you allowed*. If the truth is not among them, no number in the output will tell you. So you need a step outside Bayes' rule. It is simple: ask the fitted model to produce data, and see whether they look like yours.

## The idea

A forger can test his work by hanging it among real paintings. If you can pick it out at once, it needs work.

Do this with a model. Let it generate a hundred fake data sets of the same size as yours. Mix yours in. Can you spot it? If yours is the one with the wild outlier, or the long streak, or the bump in the 1930s, then the model lacks something. What gives your data away tells you *what* is lacking.

The aim is not to pass. Every model is false, and with enough data you will catch it. The aim is to learn whether it is false in a way that matters for your question.

## The formal version

Draw $\theta^{(m)}$ from the posterior and then a full data set from the model with that $\theta$:

$$y^{\text{rep}} \sim p(y^{\text{rep}} \mid y) = \int p(y^{\text{rep}} \mid \theta)\,p(\theta \mid y)\,d\theta.$$

Choose a number $T(y)$ that measures a feature you care about: the smallest value, the longest run, the variance divided by the mean. Compare $T(y)$ with the cloud of $T(y^{\text{rep}})$. This is a [**posterior predictive check**](../reference.md#posterior-predictive-check), and

$$\boxed{\ p_T = P\big(T(y^{\text{rep}}) \ge T(y) \,\big|\, y\big)\ }$$

*In words:* how often would a fake data set give a $T$ at least as large as the real one? Near 0 or 1 means that the model rarely produces such data. It is *not* the probability that the model is true.

**Choose $T$ well.** The parameters were fitted to some features of the data. A check on those features always passes. Check what the model was *not* told about.

## Picture

![Histogram of the smallest value in 20,000 fake data sets from the normal model for Newcomb's readings. They lie between about -27 and 16, mostly near 1. A line marks the real smallest value, -44, far to the left of all of them.](assets/06-01-fig1.svg)

## Worked examples

**Example 1: Newcomb.** Fit the normal model to the 66 readings and generate 20,000 fake sets.

- $T$ = the average: $p_T = 0.50$. Perfect, and worthless. The model was fitted to the average.
- $T$ = the smallest value: in the fake sets it lies mostly between $-12$ and $10$. The lowest among all 20,000 sets is $-27$. The real one is $-44$, so $p_T = 1.000$. The model has no idea how such a reading could happen.

Now the $t$ model of [2.2](02-02-when-the-spread-is-unknown.md). It produces a smallest value of $-44$ or below in about one in ten of its fake sets (6 to 14 percent, depending on the prior for $\nu$). The reading is unusual but not foreign to it.

**Example 2 (why you'd care): two sets of rare deaths.** For counts, use $T$ = variance divided by mean, which is about 1 for a Poisson with one steady rate.

| Data | Model | Observed $T$ | 95% of fake sets | $p_T$ |
|---|---|---|---|---|
| Horse kicks | one rate | 1.00 | 0.82 to 1.20 | 0.47 |
| Coal mines | one rate | 1.57 | 0.75 to 1.27 | 0.000 |
| Coal mines | one step | 1.57 | 1.15 to 2.18 | 0.55 |

For the mines one steady rate is out of the question, and one step repairs it. The horse kicks pass. But this $T$ never asks *which* corps each count came from. Put the names back and take $T$ = the most deaths in any one corps. The Fourteenth Corps had 24 in its twenty years. The fake sets have 18 or so for their worst corps, and 24 or more in only 3 percent. Same data, same model, two checks. The second sees something that the first cannot.

Is the step model right for the mines, then? Look for trouble somewhere else there too. In the 1930s and 1940s there were 29 disasters. The step model expects 18, and in only 3 percent of its fake histories are there 29 or more. That is a hint of something the step does not have. But be fair. I found that bump by looking at the picture, and a stretch of twenty years that looks odd can be found in most histories. Treat it as a question to take to the smooth model of [5.6](05-06-unknown-curves.md), and to a historian.

## Watch out

- **You might think** a good check proves the model. It shows that the data do not give it away *in this respect*. Another $T$ may.
- **You might think** a bad check means that you must throw the model out. Ask what it is for. If you want the average height, a model that is wrong about the tails may do. If you want the worst flood in a century, the tails are all that counts.
- **You might think** checking and improving on the same data is cheating. It can lead you to chase noise. The defenses are to change the model only for reasons you can state, and to test the new one on data it has not seen ([6.2](06-02-comparing-models.md)).

## One-liner

> Let the fitted model fake your data; whatever gives the real data away is what the model is missing.

## Problems

**P1 (🟢)** You model a shop's daily complaints as Poisson with one rate. Over 20 days the mean is 4 and the variance is 9. Among fake sets the ratio of variance to mean lies between $0.5$ and $1.7$ in 95 percent of cases. What is your $T$, and what do you conclude? Name two real-life reasons for the misfit.

**P2 (🟡)** Twenty people are tested in order, and 7 are positive. In a model where each is positive independently with one unknown rate, the number of switches between positive and negative along the line has a median of 8, and is 3 or fewer in 3 percent of fake sets. In your data it is 3. (a) What feature does $T$ = "number of switches" test? (b) Why would $T$ = "number of positives" be useless? (c) What might explain the data?

**P3 (🔴, optional)** (a) A model has one parameter, the mean, with a flat prior, and normal data with known $\sigma$. Show that $T = \bar y$ gives $p_T = \frac12$ exactly. (b) So are these $p$-values evenly spread between 0 and 1 when the model is true, as classical ones are? What does this do to the claim "$p_T = 0.10$, so the fit is fine"? (c) How would holding out part of the data change this?

<details>
<summary>Solutions</summary>

**P1.** $T = 9/4 = 2.25$, outside the range. The rate is not constant. Weekends may differ from weekdays, or one bad delivery may cause many complaints at once.

**P2.** (a) Independence. Few switches mean that equal results stand together. (b) The rate was fitted to it, so the fake sets would match it by construction. (c) The disease passes between neighbors in line, families were tested together, or the test drifted during the day.

**P3.** (a) $\mu \mid y \sim N(\bar y, \sigma^2/n)$, so $\bar y^{\text{rep}} \sim N(\bar y, 2\sigma^2/n)$. This is symmetric around $\bar y$. (b) No, they crowd toward $\frac12$, because the data were used twice. A value of $0.10$ can be more surprising than it looks. (c) Fit on one part and check on the other. Then the checked data have not influenced the fit, and the numbers mean what they seem to.

</details>

## Flashback

**From [5.6](05-06-unknown-curves.md):** With $s = 1$, $\ell = 2$ and no noise, what is $k$ at distance 2? If $f(0) = 4$, give the mean and standard deviation of $f(2)$. ($e^{-0.5} = 0.61$)

<details>
<summary>Solution</summary>

$k = 0.61$. Mean $2.4$, standard deviation $\sqrt{1 - 0.37} = 0.80$.

</details>

## Connections

- **Backward:** This is the predictive distribution of [1.4](01-04-predicting-the-next-one.md), turned back on the data. [1.5](01-05-where-priors-come-from.md) did the same with the prior.
- **Forward:** [6.2](06-02-comparing-models.md) compares models by how well they predict, and [6.5](06-05-one-analysis-from-start-to-finish.md) lets failed checks drive an analysis.
- **Sideways:** Checking a time-series model by its leftovers ([`time-series` 1.5](../../time-series/lessons/01-05-fitting-and-checking-a-model.md)) is the same habit. [`philosophy-of-science` 2.2](../../philosophy-of-science/lessons/02-02-duhem-quine-and-underdetermination.md) asks what a failed prediction refutes, when many assumptions made it together.
