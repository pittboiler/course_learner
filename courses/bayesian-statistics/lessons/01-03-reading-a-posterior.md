# Bayesian Statistics · Lesson 1.3: Reading a posterior

> ⏱ ~15 min · Module 1: Learning from data · Builds on: [1.2 Estimating a proportion](01-02-estimating-a-proportion.md), [`prob-stat-refresher` 4.2](../../prob-stat-refresher/lessons/04-02-confidence-intervals.md) · Unlocks: [1.4 Predicting the next one](01-04-predicting-the-next-one.md), [2.1 Averages and precision](02-01-averages-and-precision.md)

## Why this matters

In the 1780s Pierre-Simon Laplace looked at 26 years of births in Paris: 251,527 boys and 241,945 girls. Is a birth more likely to be a boy? He computed the probability that it is *not*, given the records, and got a number with 41 zeros after the decimal point. He declared himself morally certain. He was right, and yet the proportion of boys is only 0.51. "Certain" and "large" are different things, and a good summary shows both.

## The idea

The posterior is a curve. Nobody wants a curve in an email. They want a best guess and a range.

The best guess can be the mean (the balance point), the median (half on each side) or the mode (the peak). For a symmetric curve they agree. For a lopsided one they do not, and you should say which you mean.

The range is easy to say. A 95 percent interval is a stretch that holds 95 percent of the probability. If the model is right, the unknown is in there with probability 0.95. That is what most people think a confidence interval means, and here it is true.

## The formal version

A 95 percent [**credible interval**](../reference.md#credible-interval) is any interval $[l, u]$ with

$$P(l \le \theta \le u \mid \text{data}) = 0.95.$$

Many intervals qualify. Two are common:

- The **equal-tailed** interval leaves $2.5$ percent on each side. It is easy to compute from percentiles.
- The [**highest-density interval**](../reference.md#highest-density-interval) (HDI) is the shortest one. Every point inside has higher density than any point outside.

*In words:* the first cuts off equal tails, and the second keeps the most plausible values.

**Any question about $\theta$ is an area.** $P(\theta > 0.5 \mid \text{data})$ is the area to the right of $0.5$. No test statistic is needed.

**Changing the scale.** If $\theta$ has percentiles, then $\theta/(1-\theta)$ or $\log\theta$ has the same percentiles, transformed. So medians and equal-tailed intervals carry over. Means, modes and HDIs do not.

**[Credible against confidence](../reference.md#credible-vs-confidence).** A 95 percent [confidence interval](../../prob-stat-refresher/lessons/04-02-confidence-intervals.md) comes from a recipe that captures the truth in 95 percent of repeated samples, whatever the truth is. It makes a promise about the recipe. A credible interval makes a statement about this unknown, given these data, a model and a prior. With plenty of data and a weak prior the two usually have nearly the same ends. With little data they can differ a lot.

## Picture

![The posterior Beta(2,10) after 1 success in 10, a lopsided curve peaking at 0.10 with a long right tail. The equal-tailed 95 percent interval runs from 0.02 to 0.41. The shortest one runs from 0.01 to 0.37. The mode 0.10, median 0.15 and mean 0.17 are marked.](assets/01-03-fig1.svg)

## Worked examples

**Example 1.** Three successes in twelve tries and a flat prior: $\text{Beta}(4, 10)$.

| Summary | Value |
|---|---|
| Mode | 0.25 |
| Median | 0.28 |
| Mean | 0.29 |
| Equal-tailed 95% | 0.09 to 0.54 |
| Highest-density 95% | 0.07 to 0.51 |

The textbook formula $\hat\theta \pm 1.96\sqrt{\hat\theta(1-\hat\theta)/n}$ gives $0.005$ to $0.495$. Now try it on zero successes in twenty. It gives 0 to 0: a certainty born of ignorance. The posterior $\text{Beta}(1, 21)$ gives a 95 percent chance that $\theta$ is below $0.13$.

**Example 2 (why you'd care): Laplace's babies.** With a flat prior the posterior is $\text{Beta}(251{,}528,\ 241{,}946)$. Its mean is $0.50971$ and its standard deviation $0.00071$, so the interval is $0.5083$ to $0.5111$. The value $0.5$ is $13.6$ standard deviations away, and the area below it is about $10^{-42}$.

Two different sentences follow. "Boys are more likely than girls: certain." "A birth is a boy with probability 51 percent: a difference of one birth in fifty between the two." Report the interval and the reader gets both. Report only the first and they will imagine something much larger.

## Watch out

- **You might think** the interval has a 95 percent chance of containing the truth, full stop. It has that chance *if the model and the prior are right*. The Paris interval is wonderfully narrow. It says nothing about babies who were never registered.
- **You might think** the peak is the best guess. After 1 success in 10 the mode is $0.10$, but most of the curve lies to the right of it: the median is $0.15$. A single most likely value can be an unlikely place to be.
- **You might think** one interval always tells the story. If the posterior has two separate humps, the mean can fall in the valley between them, at a value you know to be wrong. Look at the curve before you summarize it.

## One-liner

> A credible interval is where the unknown probably is; say which model said so, and never let "certain" stand in for "large".

## Problems

**P1 (🟢)** A new test found 18 of 20 known cases. With a flat prior, write the posterior and its mean. The equal-tailed interval is $0.70$ to $0.97$. A colleague concludes: "The test finds at least 90 percent of cases." The area above $0.9$ is $0.35$. Reply in one sentence.

**P2 (🟡)** (a) For $\text{Beta}(2, 10)$ the equal-tailed interval for $\theta$ is $0.023$ to $0.413$. Give the interval for the odds $\theta/(1-\theta)$. (b) The mean of $\theta$ is $0.167$, whose odds are $0.20$. The mean of the odds is $0.222$. Why are they different, and which statement would survive a change of scale? (c) A report gives only "$P(\text{the drug helps}) = 0.99$". What would you ask for?

**P3 (🔴, optional)** The mode depends on the scale. If $\theta \sim \text{Beta}(a, b)$, the odds $\omega = \theta/(1-\theta)$ have density proportional to $\omega^{a-1}(1+\omega)^{-(a+b)}$. (a) Derive this. (Use $\theta = \omega/(1+\omega)$ and multiply by $d\theta/d\omega$.) (b) Find the mode of $\omega$ and turn it back into a proportion. (c) For $a = 2$, $b = 10$ compare with the mode of $\theta$. What does this say about reporting "the most probable value"?

<details>
<summary>Solutions</summary>

**P1.** $\text{Beta}(19, 3)$, mean $19/22 = 0.86$. "It is more likely than not that the test finds fewer than 90 percent of cases; the data allow anything from about 70 to 97."

**P2.** (a) $0.023/0.977 = 0.024$ and $0.413/0.587 = 0.70$. (b) The odds curve upward in $\theta$, so high values of $\theta$ pull the average odds up more than low ones pull it down. The median and the equal-tailed interval survive. (c) How *much* it helps: an estimate and an interval for the size of the effect. A useless effect can be positive with probability 0.99.

**P3.** (a) $\theta = \omega/(1+\omega)$, $1 - \theta = 1/(1+\omega)$ and $d\theta/d\omega = (1+\omega)^{-2}$. So the density is $\omega^{a-1}(1+\omega)^{-(a-1)-(b-1)-2} = \omega^{a-1}(1+\omega)^{-(a+b)}$. (b) Set the derivative of the logarithm to zero: $\frac{a-1}{\omega} = \frac{a+b}{1+\omega}$, so $\omega = \frac{a-1}{b+1}$. As a proportion: $\frac{\omega}{1+\omega} = \frac{a-1}{a+b}$. (c) $\frac{1}{12} = 0.083$ against $\frac{a-1}{a+b-2} = 0.10$. The same belief has a different peak in different units. A density is probability *per unit*, so its peak depends on the units.

</details>

## Flashback

**From [1.2](01-02-estimating-a-proportion.md):** Your prior is Beta(2, 6). You see 9 successes in 12. Give the posterior, its mean and the weight of the prior.

<details>
<summary>Solution</summary>

$\text{Beta}(11, 9)$, mean $0.55$. The prior weight is $8/20 = 0.4$, and $0.4(0.25) + 0.6(0.75) = 0.55$.

</details>

## Connections

- **Backward:** The curves come from [1.2](01-02-estimating-a-proportion.md). What a confidence interval promises is in [`prob-stat-refresher` 4.2](../../prob-stat-refresher/lessons/04-02-confidence-intervals.md).
- **Forward:** Which single number is "best" depends on what a mistake costs, and [6.3](06-03-from-beliefs-to-decisions.md) works that out.
- **Sideways:** [`philosophy-of-science` 3.1](../../philosophy-of-science/lessons/03-01-two-schools-of-statistical-inference.md) sets out the quarrel over the two kinds of interval. [`statistical-learning` 2.5](../../statistical-learning/lessons/02-05-regularization-as-a-bayesian-prior.md) shows a credible interval that would almost never cover a particular true value.
