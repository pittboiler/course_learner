# Bayesian Statistics · Lesson 5.1: Regression with priors

> ⏱ ~15 min · Module 5: Regression models · Builds on: [2.1 Averages and precision](02-01-averages-and-precision.md), [2.2 When the spread is unknown](02-02-when-the-spread-is-unknown.md), [`econometrics` 1.3](../../econometrics/lessons/01-03-ols-algebra-geometry-projection.md) · Unlocks: [5.2 Yes-or-no outcomes](05-02-yes-or-no-outcomes.md), [5.3 Regression in groups](05-03-regression-in-groups.md), [5.6 Unknown curves](05-06-unknown-curves.md)

## Why this matters

In American presidential elections the party in the White House tends to do well when people's incomes have been growing. The political scientist Douglas Hibbs built a model on this. (He also counted war deaths. We use only the income part.) Sixteen elections, 1952 to 2012, give a decent fit. Now you want to use it: the economy is growing at 2 percent, so what are the odds for the party in power? A fitted line alone does not answer. You need the uncertainty about the line, plus everything the line leaves out. A regression done the Bayesian way delivers both without extra effort. It also lets you say what sizes of effect are believable, which matters a great deal when there are many variables and few data.

## The idea

A regression has unknowns: an intercept, some slopes, and the size of the scatter. Give them priors, and compute a posterior. If the priors are vague, you get the numbers you know from ordinary least squares, now with a direct reading: the slope is between here and there with 95 percent probability.

Two things are new. You can predict by simulation: draw a line, draw the scatter around it, repeat. And you can use a prior that says "most of these effects are small". That prior protects you from the wild coefficients that least squares produces when it has too much freedom.

## The formal version

For outcomes $y$ and a table of predictors $X$ (one row per case),

$$y \sim N(X\beta,\ \sigma^2 I), \qquad \beta_k \sim N(0, s^2).$$

For given $\sigma$ the posterior of $\beta$ is normal. Its center is

$$\boxed{\ \hat\beta = \left(X^\top X + \tfrac{\sigma^2}{s^2}\,I\right)^{-1}X^\top y\ }$$

*In words:* least squares, with an extra pull toward zero. The pull is strong when the noise $\sigma$ is large or the prior scale $s$ is small. As $s \to \infty$ it becomes the ordinary estimate. This is exactly [ridge regression](../reference.md#ridge-as-a-prior) with penalty $\lambda = \sigma^2/s^2$. (Leave the intercept out of the pull.)

**One slope.** If least squares gives $b$ with standard error $\text{se}$, the prior $N(0, s^2)$ combines with it by the rule of [2.1](02-01-averages-and-precision.md).

**A scale for priors.** The same $s$ for all slopes makes sense only if the variables are comparable. So first [**standardize**](../reference.md#standardizing-predictors): subtract the mean and divide by the standard deviation. Then a slope is "the change in $y$ when $x$ moves by one standard deviation", and you can say what would be large.

**Prediction** for a new case $x$ has both kinds of doubt:

$$\text{variance} = \underbrace{\sigma^2}_{\text{scatter}} + \underbrace{x^\top V x}_{\text{doubt about the line}},$$

where $V$ is the posterior covariance of $\beta$. *In words:* no amount of data removes the first part.

## Picture

![Sixteen elections as dots: vote share of the party in power against income growth. Twenty lines drawn from the posterior fan out from the middle of the data. A wide band shows where a single new election would fall, about 8 points on either side of the line.](assets/05-01-fig1.svg)

## Worked examples

**Example 1: the election line.** Growth is measured in percent a year, and the vote is the share of the two big parties' total. With vague priors:

$$\text{vote} = 46.2 + 3.1\times\text{growth}, \qquad \text{slope } 3.1 \pm 0.7, \qquad \sigma = 3.8.$$

The slope lies between $1.6$ and $4.6$ with probability $0.95$. At 2 percent growth the line is at $52.4$, and we know that point to within about $0.9$. A *single* election has a standard deviation of $3.9$ around it. So the party in power gets more than half of the vote with probability $0.72$, and its share is between 44 and 61. The scatter does nearly all the damage. A better estimate of the slope would hardly help.

(More than half of the vote is not the same as winning. In 2000 and 2016 the two came apart.)

**Example 2 (why you'd care): many variables, few cases.** Make up a world where you know the truth: 20 predictors, of which only 3 matter (true slopes $1$, $-1$, $0.5$), and 30 cases. The predictors and the noise all have standard deviation 1, and there is no intercept. Fit it 500 times, and add up the squared errors of all 20 slopes.

| Method | Average total error |
|---|---|
| Least squares | 2.2 |
| Prior $N(0, 1^2)$ | 1.4 |
| Prior $N(0, 0.3^2)$ | 0.8 |

The tight prior is *wrong* about the two big slopes. They are over three standard deviations out. It still wins easily, because it is right about the other seventeen. This is the shrinkage of [3.1](03-01-the-case-for-shrinking.md) again. If you expect a few large effects among many near zero, there are priors with exactly that shape: a tall spike at zero and heavy tails. The *horseshoe* is the best known.

## Watch out

- **You might think** a slope with 95 percent of its mass above zero is a causal effect. The posterior is about the line in this population. Whether changing $x$ would change $y$ is another question, and priors do not answer it. [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md) is about that gap.
- **You might think** a vague prior is safest. With 20 slopes and 30 cases, a vague prior says that most of the effects are enormous. That is a strong claim and a false one.
- **You might think** a variable should be dropped if its interval includes zero. Keep it, shrunk. "Uncertain" is not "zero", and dropping variables by a test makes the rest look surer than they are.

## One-liner

> A regression prior is a statement about how big effects usually are; with many variables and few cases it can be worth as much as many more cases.

## Problems

**P1 (🟢)** Least squares gives a slope of $3.0$ with standard error $0.7$. From earlier work on other countries you believe that such slopes are about $N(0, 1)$. Find the posterior mean and standard deviation. How sure are you now that the slope is positive?

**P2 (🟡)** (a) Use the election line. At growth of 1 percent the prediction is $49.3 \pm 3.9$. What is the probability of a majority? ($\Phi(-0.18) = 0.43$) (b) A campaign manager wants a narrower forecast, and proposes to add elections back to 1900. Which part of the variance would that reduce? What new problem would it bring? (c) You add ten more economic variables to the 16 elections with vague priors, and the fit gets much better. Why should you not celebrate?

**P3 (🔴, optional)** (a) Show that the peak of the posterior minimizes $\sum_i(y_i - x_i^\top\beta)^2 + \lambda\sum_k\beta_k^2$, and find $\lambda$. (b) What prior gives the lasso penalty $\lambda\sum_k|\beta_k|$? (c) The lasso sets many coefficients exactly to zero. Does the posterior *mean* under that prior do so? What does the posterior say about the chance that a slope is exactly zero?

<details>
<summary>Solutions</summary>

**P1.** Precisions $2.04$ and $1$: mean $6.12/3.04 = 2.0$, standard deviation $0.57$. That is $3.5$ standard deviations above zero: almost certain. Its size is much less certain than its sign.

**P2.** (a) $0.43$. (b) The doubt about the line, which is already the small part. The scatter stays. And the elections of 1900 may follow another line: no polls, no income tax, different parties. (c) Eleven slopes and an intercept on 16 cases can fit almost anything. The new coefficients are mostly noise, and predictions for the next election would be worse. Use tight priors or fewer variables.

**P3.** (a) The log posterior is $-\frac{1}{2\sigma^2}\sum(y_i - x_i^\top\beta)^2 - \frac{1}{2s^2}\sum\beta_k^2$ plus constants. Multiply by $-2\sigma^2$: $\lambda = \sigma^2/s^2$. (b) $p(\beta_k) \propto e^{-|\beta_k|/c}$, a double exponential. (c) No. The mean of a continuous curve is almost never exactly zero. Only the *peak* sits there, because of the corner of $|\beta|$. A continuous prior gives probability zero to "exactly zero".

</details>

## Flashback

**From [4.5](04-05-faster-samplers-and-approximations.md):** Why can HMC not sample a hidden 0-or-1 label directly? What do you do?

<details>
<summary>Solution</summary>

It follows the slope of the log posterior, and a label has no slope. Average the label out of the model, or draw it with a Gibbs step.

</details>

## Connections

- **Backward:** The pull toward zero is [2.1](02-01-averages-and-precision.md) and [3.1](03-01-the-case-for-shrinking.md) in many dimensions, and the heavy-tailed error model of [2.2](02-02-when-the-spread-is-unknown.md) can replace the normal one.
- **Forward:** [5.2](05-02-yes-or-no-outcomes.md) changes the outcome to yes or no, and [5.3](05-03-regression-in-groups.md) lets the line differ between groups.
- **Sideways:** [`statistical-learning` 2.5](../../statistical-learning/lessons/02-05-regularization-as-a-bayesian-prior.md) tells the same story from the side of penalties, and chooses $\lambda$ by cross-validation. [`econometrics` 1.3](../../econometrics/lessons/01-03-ols-algebra-geometry-projection.md) derives the least-squares side.
