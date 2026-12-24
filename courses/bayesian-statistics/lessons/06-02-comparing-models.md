# Bayesian Statistics · Lesson 6.2: Comparing models

> ⏱ ~15 min · Module 6: Checking, choosing, deciding · Builds on: [6.1 Does the model fit?](06-01-does-the-model-fit.md), [4.1 Answers from random draws](04-01-answers-from-random-draws.md), [5.6 Unknown curves](05-06-unknown-curves.md) · Unlocks: [6.5 One analysis from start to finish](06-05-one-analysis-from-start-to-finish.md)

## Why this matters

You have two models for the coal mines. One says that the rate stepped down in a single year. The other says that it slid. A third says that it never changed. Everybody wants to know which is *right*. It is better to ask two smaller questions. Which one predicts better? And how much did the data shift my belief from one to the other? They sound alike. They have different answers, use the prior in different ways, and one of them can go badly wrong while looking very scientific.

## The idea

**Prediction.** Hide one year. Fit each model to the other 111, and ask it for the probability of the count that you hid. Do this for each year in turn. A model scores well if it gave high probability to what happened. A model with too much freedom chases noise in the 111 years and does badly on the hidden one. So complexity is punished without a special rule.

**Belief.** Before seeing any data, each model with its prior makes a prediction for the *whole* data set. The one that gave it more probability gains. This is Bayes' rule with models in place of hypotheses. But notice "with its prior". A vague prior spreads its bets over absurd values, so it gives little to what really happened.

## The formal version

**The log score.** For held-out data $y_i$, the score of a model is $\ln p(y_i \mid \text{the rest})$, averaged over its posterior. Add it up over all $i$:

$$\boxed{\ \text{LOO} = \sum_{i=1}^n \ln p(y_i \mid y_{-i}), \qquad p(y_i \mid y_{-i}) = \int p(y_i \mid \theta)\,p(\theta \mid y_{-i})\,d\theta\ }$$

*In words:* [**leave-one-out**](../reference.md#leave-one-out) cross-validation, scored by the log of the probability given to what happened. Higher is better. You need not refit $n$ times. The importance weights of [4.1](04-01-answers-from-random-draws.md) turn draws from the full posterior into draws without point $i$. (This fails if point $i$ has great influence. Then a few draws carry all the weight, and you must refit without it.)

Always report the *difference* with its standard error, $\sqrt n$ times the standard deviation of the $n$ differences.

**The Bayes factor.** The probability of all the data under model $M$ is its [**marginal likelihood**](../reference.md#marginal-likelihood), and

$$\begin{gathered}\frac{P(M_1 \mid y)}{P(M_2 \mid y)} = \underbrace{\frac{p(y \mid M_1)}{p(y \mid M_2)}}_{\text{Bayes factor}}\times\frac{P(M_1)}{P(M_2)}, \\[4pt] p(y \mid M) = \int p(y \mid \theta, M)\,p(\theta \mid M)\,d\theta.\end{gathered}$$

*In words:* the [**Bayes factor**](../reference.md#bayes-factor) is a likelihood ratio in which each model is averaged over its prior.

**Or combine them.** [**Stacking**](../reference.md#stacking) finds the weights that make the *mixture* of the models' predictions score best on held-out points.

## Picture

![Bayes factor in favor of the point hypothesis theta = 0, for a result exactly two standard errors away, against the width of the prior under the alternative. It dips to 0.45 for a width of 1.7 standard errors, then rises without limit, passing 1 at width 7 and reaching 14 at width 100.](assets/06-02-fig1.svg)

## Worked examples

**Example 1: three stories about the mines.**

| Model | LOO score | Difference from the row above | Log marginal likelihood |
|---|---|---|---|
| One rate | −204.9 | | −206.4 |
| One step | −172.0 | 33 ± 8 | −177.5 |
| Smooth curve | −171.0 | 1 ± 2 | −177.2 |

The constant rate is finished by both measures. Between the step and the curve, the difference in prediction is half its standard error. The Bayes factor is $e^{0.3}$, about $1.35$. The data cannot tell you whether safety came suddenly or by degrees. If your history of mining depends on that, look for other evidence: laws, inspections, single mines.

The curve shows why holding out matters. Scored on the data that it was fitted to, it gets $-163.9$ and leads the step by 5. Most of that lead was the extra freedom.

**Example 2 (why you'd care): the trap of the vague prior.** A coin is thrown a million times and gives 501,000 heads. The classical test says $z = 2$, $p = 0.046$: the coin is unfair. Now compare "exactly fair" with "unfair, any bias equally likely". The Bayes factor is 108 to 1 in favor of *fair*. With 100 throws and 60 heads, also $z = 2$, it is $1.1$ to 1.

This is [**Lindley's paradox**](../reference.md#lindleys-paradox). There is no mistake in either sum. The flat prior said that the bias might be 10 or 30 percent, and with a million throws all of that is ruled out. So the alternative made a terrible prediction, and "fair" merely made a poor one. The answer depends heavily on how wide you made the alternative. In [2.4](02-04-comparing-two-groups.md) such a choice hardly mattered. Here it is nearly everything.

So use Bayes factors only when both priors are serious statements, and show what happens when they change. If what you want is the size of the bias, estimate it: $0.1$ points, give or take $0.05$.

## Watch out

- **You might think** the model with the best score is the true one. It predicts best *among these, on data like these*. A model with the wrong cause can predict very well.
- **You might think** a difference of 3 in LOO must mean something. Compare it with its standard error, and remember that this standard error is rough when $n$ is small.
- **You might think** leaving out one point is always the right test. If you want to forecast the future, hide the future: fit up to a date and score what comes after. If you want to predict for new groups, hide whole groups.

## One-liner

> Compare models by the probability they give to data they have not seen; use Bayes factors only when you would defend the priors in public.

## Problems

**P1 (🟢)** Two forecasters gave these probabilities to three events that all happened: A $0.7, 0.6, 0.9$; B $0.8, 0.3, 0.95$. Find the log scores ($\ln$: $-0.36, -0.51, -0.11$; $-0.22, -1.20, -0.05$). Who wins, and because of what? What score would B get if one of the numbers had been 0?

**P2 (🟡)** (a) Two models differ in LOO by $6.0 \pm 2.5$, and two others by $6.0 \pm 9$. What do you report in each case? (b) You compare models for forecasting next year's sales. Why is leave-one-out too kind to them, and what do you do? (c) A paper reports a Bayes factor of 20 for "the drug has no effect". Its alternative was an effect drawn from $N(0, 100^2)$ on a scale where big effects are 1. What do you say?

**P3 (🔴, optional)** A measurement $y$ has standard error 1. Compare $M_0$: $\theta = 0$ with $M_1$: $\theta \sim N(0, t^2)$. (a) Show that under $M_1$, $y \sim N(0, 1 + t^2)$, and that the Bayes factor for $M_0$ is $\sqrt{1 + t^2}\;e^{-\frac{y^2}{2}\cdot\frac{t^2}{1+t^2}}$. (b) Evaluate it at $y = 2$ for $t = 1$, $10$ and $100$. (c) How strongly can $y = 2$ ever speak against $M_0$? (Let $M_1$ be the single value that fits best.) Compare with "$p = 0.05$".

<details>
<summary>Solutions</summary>

**P1.** A: $-0.98$. B: $-1.47$. A wins because of B's $0.3$ for something that happened. With a zero, the score is $-\infty$: never call anything impossible unless it is.

**P2.** (a) First: the better one predicts better, with fair confidence. Second: no evidence either way. (b) It lets a model use next month to predict this month. Fit on the past and score the following months, repeatedly. (c) The alternative said that effects are typically a hundred times larger than a big one. Of course it lost. Ask for an alternative that people believe, or an estimate with an interval.

**P3.** (a) $y = \theta + \text{noise}$, so variances add. Divide the two normal densities at $y$: $\frac{e^{-y^2/2}}{(1+t^2)^{-1/2}e^{-y^2/(2(1+t^2))}}$, and combine the exponents. (b) $0.52$, $1.4$, $13.5$. (c) The best alternative is $\theta = 2$, with a likelihood ratio of $e^{2} = 7.4$. At even prior odds that leaves $M_0$ with probability $0.12$. A result at $p = 0.05$ is weaker evidence than most people think.

</details>

## Flashback

**From [6.1](06-01-does-the-model-fit.md):** A model of waiting times predicts that the longest of 50 waits is between 20 and 45 minutes in 95 percent of fake sets. The real longest is 80. The average fits perfectly. What do you conclude, and does it matter?

<details>
<summary>Solution</summary>

The model's tail is too thin. It matters for complaints and promises of a maximum wait. It hardly matters for the average.

</details>

## Connections

- **Backward:** The Bayes factor is the likelihood ratio of [1.1](01-01-updating-a-belief.md). LOO uses the weights of [4.1](04-01-answers-from-random-draws.md).
- **Forward:** [6.5](06-05-one-analysis-from-start-to-finish.md) uses LOO to choose between two models of the same putts.
- **Sideways:** [`information-theory` 1.4](../../information-theory/lessons/01-04-relative-entropy-kl-jensen.md) shows that the log score measures the distance from the truth in bits. [`time-series` 2.5](../../time-series/lessons/02-05-testing-a-forecast-honestly.md) hides the future properly. [`philosophy-of-science` 1.6](../../philosophy-of-science/lessons/01-06-simplicity-and-curve-fitting.md) asks why simpler models should be preferred at all.
