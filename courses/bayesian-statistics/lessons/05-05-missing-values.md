# Bayesian Statistics · Lesson 5.5: Missing values

> ⏱ ~15 min · Module 5: Regression models · Builds on: [4.3 Gibbs sampling](04-03-gibbs-sampling.md), [5.4 From an odd sample to a population](05-04-from-an-odd-sample-to-a-population.md) · Unlocks: [6.5 One analysis from start to finish](06-05-one-analysis-from-start-to-finish.md)

## Why this matters

Every real data set has holes. People skip the question about income. Patients stop coming. A sensor fails on the hottest day. Most software deals with this in silence: it drops every row with a hole and goes on. If the holes are pure accident you only lose data. If they are not, you get a wrong answer with a small standard error. The Challenger comparison in [5.2](05-02-yes-or-no-outcomes.md) was a case. Sixteen flights were missing from it, and they were missing *because* nothing had gone wrong on them.

## The idea

To a Bayesian a missing value is nothing special. It is one more unknown. It has a prior, given by the model of how such values arise. The values you do have inform it. So draw it along with everything else, and let its uncertainty flow into the answer.

The hard part is not the computing. It is the question *why is it missing?* The reasons fall into three kinds. One is harmless, one can be repaired, and one cannot be repaired from the data.

## The formal version

Let $y$ be a variable with holes, and $x$ one that is always seen.

| Kind | The chance that $y$ is missing… | Dropping the rows |
|---|---|---|
| [Completely at random](../reference.md#missing-data-kinds) | depends on nothing relevant | wastes data |
| At random | depends only on what you *see* ($x$) | biases averages of $y$ |
| Not at random | depends on the missing value itself | biases, and the data cannot show it |

"At random" is an unlucky name. It means: *explained by what you have*. Among people with the same $x$, those who answered are like those who did not. It is the assumption of [5.4](05-04-from-an-odd-sample-to-a-population.md) once more.

**When it holds**, you can ignore the reason for the holes. The posterior is

$$\boxed{\ p(\theta, y_{\text{mis}} \mid y_{\text{obs}}, x) \;\propto\; p(\theta)\;p(y_{\text{obs}}, y_{\text{mis}} \mid x, \theta)\ }$$

*In words:* treat the holes as parameters. Gibbs does it in two steps that repeat: fill the holes from the model, then update the model as if the data were complete.

**Multiple imputation** is the portable version. Make $m$ filled-in copies, each with holes *drawn* and not set to a best guess. (For each copy, draw the model's parameters afresh too. Otherwise the copies agree too well.) Analyze each copy as usual. Let $W$ be the average squared standard error, and $D$ the variance between the $m$ estimates. Then the total variance is

$$T = W + \left(1 + \frac1m\right)D.$$

*In words:* the usual uncertainty plus the uncertainty about the holes. These are [**Rubin's rules**](../reference.md#multiple-imputation).

## Picture

![Income for two groups of 100 people. Of those with a degree 80 answered, averaging 60. Of those without 40 answered, averaging 30. Bars show the mean of the answers, 50, and the mean after filling in by group, 45.](assets/05-05-fig1.svg)

## Worked examples

**Example 1: one hole-making rule.** A survey reaches 200 people, 100 with a college degree and 100 without. Of the first group 80 state their income, with an average of 60 (thousand dollars). Of the second 40 do, averaging 30.

- Drop the holes: $(80\times60 + 40\times30)/120 = 50$.
- Fill in by group: $\frac12\times60 + \frac12\times30 = 45$.

The first is too high by 5, because graduates answered twice as often. Its standard error would not have warned you.

Now the uncertainty. Suppose incomes within a group have a standard deviation of 10. Five filled-in copies give the averages $44.1$, $45.8$, $45.2$, $44.6$ and $45.3$, each with squared standard error $W = 100/200 = 0.5$. The mean is $45.0$ and $D = 0.435$, so

$$T = 0.5 + 1.2\times0.435 = 1.02, \qquad \text{standard error } 1.01.$$

If you had filled each hole with its group's average and pretended that it was data, you would have claimed $0.7$ or less.

**Example 2 (why you'd care): when it is not at random.** Suppose that within each group, those who refused earn less. The data cannot tell you. There is not a single number in them about the refusers' incomes. What you can do is ask "what if". Say that the refusers earn 20 percent less than the answerers of their group:

$$\tfrac12(0.8\times60 + 0.2\times48) + \tfrac12(0.4\times30 + 0.6\times24) = 42.$$

Repeat with 10 and 30 percent, and with *more* instead of less. Report the range. That is a [sensitivity analysis](../reference.md#missing-data-sensitivity). If your conclusion survives every shift that a sensible person would entertain, it stands. If it flips at 10 percent, say so.

## Watch out

- **You might think** filling in the average is a cautious choice. It adds false certainty, shrinks the spread, and weakens every correlation. Draw from the model instead, noise included.
- **You might think** you should leave the outcome variable out when filling in predictors, to avoid "cheating". Leave it *in*. If the filled-in values ignore the outcome, you build in the result that the two are unrelated.
- **You might think** you can test whether data are missing at random. You can show that holes depend on $x$, which rules out the first kind. No test separates the second from the third, since the evidence is what is missing. Ask the people who collected the data.

## One-liner

> A hole in the data is one more unknown: draw it from the model, and ask why it is there, because the data will not say.

## Problems

**P1 (🟢)** In a survey half the people are under 40. Of 100 of them, 90 answer, with an average of 20. Of 100 older people, 30 answer, averaging 50. Give the average of the answers and the average after filling in by age.

**P2 (🟡)** (a) Name the kind of missingness: a lab drops a box of samples; older patients skip the online form (age is recorded); heavy drinkers skip the question on drinking; a scale stops at 150 kg and shows "error". (b) Five filled-in data sets give 10, 12, 11, 9 and 13, each with standard error 1. Combine them. (c) What share of the total variance comes from the holes?

**P3 (🔴, optional)** A scale shows "error" above 150 kg. You weigh ten people. Seven weights are seen, and three show an error. (a) Write the likelihood for $\mu$, with known $\sigma$, using all ten. What does each error contribute? (b) What happens to the estimate of $\mu$ if you drop the three? (c) This case is "not at random", yet it can be handled. What makes it different from the heavy drinkers?

<details>
<summary>Solutions</summary>

**P1.** $(90\times20 + 30\times50)/120 = 27.5$. By age: $35$.

**P2.** (a) Completely at random. At random, given age. Not at random. Not at random, but with a known rule. (b) Mean 11, $W = 1$, $D = 2.5$: $T = 1 + 1.2\times2.5 = 4$, standard error 2. (c) $3/4$.

**P3.** (a) $\prod_{i=1}^{7}\frac1\sigma\phi\!\left(\frac{y_i - \mu}{\sigma}\right)\times\left[1 - \Phi\!\left(\frac{150 - \mu}{\sigma}\right)\right]^3$, where $\phi$ and $\Phi$ are the standard normal density and area. Each error contributes the probability of being above 150. (b) It is too low, since the heaviest people were removed. (c) We know the rule exactly, so it can go into the likelihood. For the drinkers we would have to guess it.

</details>

## Flashback

**From [5.4](05-04-from-an-odd-sample-to-a-population.md):** Two groups are 40 and 60 percent of the population. In a sample, 90 of 150 in the first and 20 of 50 in the second say yes. Find the raw and the poststratified shares.

<details>
<summary>Solution</summary>

Raw: $110/200 = 55$ percent. Poststratified: $0.4\times60 + 0.6\times40 = 48$ percent.

</details>

## Connections

- **Backward:** Filling the holes by turns is the Gibbs sampler of [4.3](04-03-gibbs-sampling.md), with the holes as extra unknowns.
- **Forward:** Patients who drop out of a trial raise the same question in [6.4](06-04-trials-that-learn.md).
- **Sideways:** What would have happened to a treated person without the treatment is also a missing value, and always missing. That is the starting point of [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md). [`econometrics` 5.4](../../econometrics/lessons/05-04-censoring-truncation-sample-selection.md) treats values cut off by a known limit, as in P3.
