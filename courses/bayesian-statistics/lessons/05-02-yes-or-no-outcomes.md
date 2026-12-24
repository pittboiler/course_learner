# Bayesian Statistics · Lesson 5.2: Yes-or-no outcomes

> ⏱ ~15 min · Module 5: Regression models · Builds on: [5.1 Regression with priors](05-01-regression-with-priors.md), [1.1 Updating a belief](01-01-updating-a-belief.md) · Unlocks: [5.4 From an odd sample to a population](05-04-from-an-odd-sample-to-a-population.md), [6.1 Does the model fit?](06-01-does-the-model-fit.md)

## Why this matters

On the evening of 27 January 1986, engineers and managers argued by telephone about the space shuttle Challenger. The forecast for the morning was about 31°F. The engineers feared that cold would stiffen the rubber O-rings that sealed the booster rockets. They looked at the past flights on which O-rings had been damaged. There was damage at 53 degrees and damage at 75. No pattern was visible, and the launch went ahead. Seven people died. The flights *without* damage were not part of the comparison. This lesson fits the model that belongs to such data, and shows how much those missing flights had to say.

## The idea

The outcome is yes or no: damage or no damage. A straight line is no good for a probability. It would run below zero and above one.

So put the line on another scale. Probabilities live between 0 and 1. Odds live between 0 and infinity. *Log odds* live everywhere, and there a straight line can do no harm. Then turn the result back into a probability. The line becomes an S-shaped curve.

You have met this scale already. In [1.1](01-01-updating-a-belief.md) evidence multiplied the odds. On the log scale it adds. Each predictor contributes its piece of evidence.

## The formal version

Let $y_i$ be 1 or 0, with probability $p_i$ of a 1. [**Logistic regression**](../reference.md#logistic-regression) sets

$$\boxed{\ \ln\frac{p_i}{1 - p_i} = \alpha + \beta x_i, \qquad p_i = \frac{1}{1 + e^{-(\alpha + \beta x_i)}}\ }$$

*In words:* one more unit of $x$ multiplies the odds by $e^\beta$. In probability it matters most near 50 percent, where one unit changes $p$ by at most $\beta/4$.

The likelihood is $\prod p_i^{y_i}(1 - p_i)^{1 - y_i}$. No conjugate prior exists, so the posterior is computed on a grid (two unknowns) or by HMC (more).

**Separation.** Suppose that all patients on a drug survive. The likelihood then grows forever as $\beta \to \infty$, and maximum likelihood has no answer. Software reports a huge number with a huge standard error. This is [**separation**](../reference.md#separation), and it is common in small data sets with yes-or-no predictors.

**A sensible prior.** On the log-odds scale a change of 5 takes you from 1 percent to above 50, or from 50 to above 99. Few causes do that. So for a standardized or yes-or-no predictor, a prior such as $N(0, 2.5^2)$ is mild, and it makes the posterior proper in every case.

A *wide* prior is not mild. $N(0, 10^2)$ for a log odds puts 65 percent of its belief on probabilities below 1 percent or above 99.

## Picture

![Damage against launch temperature for 23 flights. All four flights below 65 degrees had damage, and three of the nineteen warmer ones. The fitted curve falls from near 1 at 50 degrees to near 0 at 80, with a band that is wide in the middle. A dashed line marks 31 degrees, far to the left of any earlier flight.](assets/05-02-fig1.svg)

## Worked examples

**Example 1: the whole record.** There are 23 earlier flights with known O-ring condition. Center the temperature at 70°F. Use priors $\alpha \sim N(0, 5^2)$ and $\beta \sim N(0, 0.25^2)$ per degree. The posterior means are $\alpha = -1.2$ and $\beta = -0.23$, with interval $-0.45$ to $-0.06$.

- Each degree colder multiplies the odds of damage by $e^{0.23} = 1.26$. Ten degrees multiply them by 10.
- Cold makes damage more likely with probability $0.998$.
- The probability of damage is $0.24$ at 70 degrees and $0.88$ at 53.

At 31 degrees the model says $0.98$, with interval $0.81$ to $1.00$. Take that number with care. No flight had been colder than 53, so this is 22 degrees outside the data. With a tighter prior on the slope ($0.1$ in place of $0.25$) the interval becomes $0.46$ to $1.00$. What the data support without any stretching is simpler. The coldest four flights *all* had damage, and it was going to be much colder than that.

**Example 2 (why you'd care): the comparison they made.** Fit the same model to the seven damaged flights only. Every $y$ is 1. The slope is now $-0.07$, with interval $-0.49$ to $+0.32$, which is hardly more than the prior. The data have become useless. You cannot learn what makes damage likely from a list of damage.

The presidential commission made the point without a model. Of twenty flights at 66 degrees or above, three had trouble. Of four at 63 or below, four did. (That makes 24. The boosters of one flight were lost at sea, so it is missing from our 23.)

(The outcome here is damage of any kind, not disaster. Seven flights had come home with damage. The model does not say how likely the loss of the shuttle was.)

## Watch out

- **You might think** $\beta = -0.23$ means that each degree changes the probability by $0.23$. It changes the *log odds* by that much. For probability, use $\beta/4$ as an upper limit, here 6 percentage points, or compute the two probabilities.
- **You might think** an odds ratio of 2 doubles the probability. From 1 percent it nearly does. From 80 percent it goes to 89.
- **You might think** a sharp S-curve is evidence of certainty at the ends. The curve's shape far from the data is the model's assumption. State how far outside you are.

## One-liner

> Put the straight line on the log-odds scale, give it a prior that keeps effects believable, and never fit only the cases where something happened.

## Problems

**P1 (🟢)** A model has $\alpha = -1$ and $\beta = 0.5$. Find the probability at $x = 0$, $2$ and $4$. ($\frac{1}{1 + e} = 0.27$) By what factor does each unit of $x$ change the odds? ($e^{0.5} = 1.65$)

**P2 (🟡)** (a) All 8 patients on a new drug recover. What is the maximum-likelihood estimate of the log odds of recovery? (b) With a prior $N(0, 2.5^2)$ on the log odds the posterior median for the recovery rate is $0.96$, with interval $0.73$ to $1.00$. With $N(0, 10^2)$ the interval is $0.89$ to $1.00$. Why does the *vaguer* prior give the *surer* answer? (c) A hospital studies patients who died, to learn which conditions are dangerous. What is wrong, and what else must it collect?

**P3 (🔴, optional)** (a) Show that $\frac{dp}{dx} = \beta\,p(1-p)$, and so that the slope is largest at $p = \frac12$, where it is $\beta/4$. (b) A test result is positive or negative. Show that in a logistic regression with this one predictor, $e^{\beta}$ is the ratio of the odds of disease after a positive and after a negative test. (c) Link $e^\beta$ to the likelihood ratios of [1.1](01-01-updating-a-belief.md).

<details>
<summary>Solutions</summary>

**P1.** Log odds $-1$, $0$, $1$: probabilities $0.27$, $0.50$, $0.73$. The odds grow by a factor of $1.65$ per unit.

**P2.** (a) Infinite. (b) On the probability scale the wide prior is not vague: most of it says "almost nobody" or "almost everybody". Eight successes rule out the first, and the second is left. (c) It cannot compare. A condition may be common among the dead because it is common among all patients. It needs the survivors, or a random sample of them.

**P3.** (a) With $p = 1/(1 + e^{-\eta})$, $\frac{dp}{d\eta} = p(1-p)$, and $\frac{d\eta}{dx} = \beta$. The product $p(1-p)$ peaks at $\frac14$. (b) Log odds after a negative are $\alpha$, and after a positive $\alpha + \beta$. (c) By Bayes' rule, odds after a positive are the prior odds times $LR_+$, and after a negative the prior odds times $LR_-$. The prior odds cancel: $e^\beta = LR_+/LR_-$.

</details>

## Flashback

**From [5.1](05-01-regression-with-priors.md):** A slope is estimated as $1.2$ with standard error $0.6$, and the prior is $N(0, 0.6^2)$. Find the posterior mean and standard deviation.

<details>
<summary>Solution</summary>

Equal precisions: mean $0.6$, standard deviation $0.6/\sqrt2 = 0.42$.

</details>

## Connections

- **Backward:** Log odds and likelihood ratios are from [1.1](01-01-updating-a-belief.md), and the prior on slopes from [5.1](05-01-regression-with-priors.md).
- **Forward:** The flights left out of the comparison are missing data of the worst kind: [5.5](05-05-missing-values.md).
- **Sideways:** [`econometrics` 5.3](../../econometrics/lessons/05-03-logit-and-probit.md) derives the same model from a hidden index that crosses a threshold. [`machine-learning` 1.5](../../machine-learning/lessons/01-05-logistic-regression-and-classification.md) uses it to classify.
