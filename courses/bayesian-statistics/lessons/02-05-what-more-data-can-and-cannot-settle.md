# Bayesian Statistics · Lesson 2.5: What more data can and cannot settle

> ⏱ ~15 min · Module 2: The standard models · Builds on: [1.5 Where priors come from](01-05-where-priors-come-from.md), [2.1 Averages and precision](02-01-averages-and-precision.md) · Unlocks: [3.1 The case for shrinking](03-01-the-case-for-shrinking.md), [5.4 From an odd sample to a population](05-04-from-an-odd-sample-to-a-population.md), [6.2 Comparing models](06-02-comparing-models.md)

## Why this matters

In April 2020 a team tested 3,330 people in Santa Clara County, California, for antibodies to the new coronavirus. Fifty tests were positive. The team concluded that between 2.5 and 4.2 percent of the county had been infected, over fifty times the official count. The number was on the news within hours. The trouble was that the test itself sometimes says yes to people who were never infected, and nobody knew exactly how often. If it does so for 1.5 percent of people, all fifty positives could be false. Testing 300,000 people would not have helped. This lesson is about telling problems that more data will solve from problems that it will not.

## The idea

In [1.5](01-05-where-priors-come-from.md) two people with different priors came together as the data grew. That happens when each new observation says something about the quantity you want. The likelihood gets sharper and sharper, and any reasonable prior is flat across its narrow peak.

But suppose the data only tell you the *sum* of two things: true positives plus false ones. A mountain of data pins down the sum. It never says how the sum splits. For the split you have the prior, today and forever, or a different kind of data.

## The formal version

**When data win.** Let $\hat\theta$ be the maximum-likelihood estimate and $\text{se}$ its standard error, from the curvature of the log-likelihood. If the model is right, the parameter is not at the edge of its range, and the prior gives every nearby value some weight, then for large $n$

$$\boxed{\ \theta \mid y \;\approx\; N(\hat\theta,\ \text{se}^2)\ }$$

*In words:* with enough data the posterior is a bell curve around the classical estimate, the prior has dropped out, and credible and confidence intervals agree. This is the [**large-sample normal approximation**](../reference.md#normal-approximation). (The theorem behind it carries the names of Bernstein and von Mises.) It works sooner on a scale where the parameter can go anywhere, such as $\log\lambda$ or the log odds.

**When data cannot win.** A quantity is [**identified**](../reference.md#identification) if two different values of it always give different distributions of data. Suppose the observable rate of positives is

$$p = \pi\,\text{se}_+ + (1 - \pi)\,f,$$

where $\pi$ is the share infected, $\text{se}_+$ is the chance that an infected person tests positive (the test's *sensitivity*), and $f$ is the chance that an uninfected one does (its *false-positive rate*). Solving,

$$\pi = \frac{p - f}{\text{se}_+ - f}.$$

*In words:* the surplus of positives over false alarms, scaled up for cases missed. Testing more of the public sharpens $p$ and says almost nothing about $f$, only that it cannot be larger than $p$. The rest of your doubt about $f$ passes straight through to $\pi$ and stays.

**The remedy** is a different experiment: more samples *known* to be negative, a better test, a second kind of test.

## Picture

![Four horizontal intervals for the share infected. Original data: 0.1 to 1.9 percent. A hundred times as many people tested: 0.1 to 1.6 percent. Ten times as many known negatives checked instead: 0.7 to 1.8 percent. The published claim: 2.5 to 4.2 percent.](assets/02-05-fig1.svg)

## Worked examples

**Example 1.** Thirty percent successes, a flat prior, and the normal approximation:

| Data | Exact 95% interval | Normal approximation |
|---|---|---|
| 3 of 10 | 0.11 to 0.61 | 0.02 to 0.58 |
| 30 of 100 | 0.22 to 0.40 | 0.21 to 0.39 |
| 300 of 1,000 | 0.272 to 0.329 | 0.272 to 0.328 |

At 10 the approximation is poor, at 100 good, at 1,000 perfect for any purpose. The width falls with $\sqrt n$: a hundred times the data for a tenth of the width.

**Example 2 (why you'd care): fifty positives.** The makers of the test, and the team, had checked it on 401 samples taken before the pandemic. Two came up positive. So $f$ is about $0.5$ percent, but the posterior $\text{Beta}(3, 400)$ allows anything from $0.15$ to $1.8$ percent. Of 122 known cases the test found 103.

The raw rate is $50/3{,}330 = 1.5$ percent. At $f = 0.5$ percent the share infected is $(1.5 - 0.5)/(84.4 - 0.5) = 1.2$ percent. At $f = 1.5$ percent it is zero. Average over everything unknown, with flat priors, and the interval is $0.1$ to $1.9$ percent. The claimed 2.5 to 4.2 is nowhere near it. (The team had also adjusted for who volunteered, which raised the estimate and brought its own uncertainty.)

Now spend money. Testing 333,000 people instead of 3,330, with the same rate, gives $0.1$ to $1.6$. Almost nothing gained. Checking the test on 4,010 old samples instead of 401, with the same rate of false alarms, gives $0.7$ to $1.8$. That costs a hundredth as much and answers the question.

## Watch out

- **You might think** a narrow interval means the answer is settled. It means the answer is settled *given the model*. A model that takes the test as perfect gives 1.1 to 2.0 percent and is confidently wrong.
- **You might think** a problem without identification is hopeless. The posterior is still a valid statement of what you know. Combined with outside knowledge it can be useful. But say which part came from the data and which from the prior, because no reader can tell from the interval.
- **You might think** the prior always washes out in the end. It does for a fixed number of *identified* parameters. If every new group brings its own unknown, the data per unknown never grows, and the prior matters forever. That is the setting of Module 3, where it turns out to be a blessing.

## One-liner

> More data sharpens what the data can see; for what they cannot see, you need a different kind of data, or a prior and the courage to say so.

## Problems

**P1 (🟢)** A test gives 10 positives in 200 people. Its sensitivity is 90 percent. Estimate the share infected if the false-positive rate is 1, 2 and 4 percent. Which would help more: 2,000 more people, or a better idea of the false-positive rate?

**P2 (🟡)** For each question, say whether much more data *of the same kind* would settle it. If not, name data that would. (a) Is a coin fair? (b) How many people cheat on taxes, from the number who are caught? (c) Is a town's drop in crime due to more police or to fewer reports? (d) What is the average height of adults in a country, from the measurements of volunteers?

**P3 (🔴, optional)** You want $\alpha$ and $\beta$, but every observation has mean $\alpha + \beta$. The priors are independent $N(0, 1)$. After endless data you know that $\alpha + \beta = 2$ exactly. (a) Find the posterior of $\alpha$. (Before the data, $\alpha - \beta$ is independent of $\alpha + \beta$ and has variance 2.) (b) How did the data change the uncertainty about $\alpha$? About $\alpha - \beta$? (c) Someone else uses prior variances 9 for $\alpha$ and 1 for $\beta$. What will they conclude about $\alpha$? Will more data bring the two of you together?

<details>
<summary>Solutions</summary>

**P1.** $p = 0.05$. $f = 0.01$: $0.04/0.89 = 4.5$ percent. $f = 0.02$: $0.03/0.88 = 3.4$ percent. $f = 0.04$: $0.01/0.86 = 1.2$ percent. With 200 people $p$ itself is uncertain by about $1.5$ points, so more people help at first. Beyond that the doubt about $f$ dominates.

**P2.** (a) Yes. (b) No: the number caught depends on cheaters times the chance of being caught. Random audits of people nobody suspects would separate them. (c) No: recorded crimes are crimes times the share reported. A survey asking people whether they were victims would. (d) No: volunteers may differ from others in any number. A random sample, or known facts about who volunteers, would.

**P3.** (a) $\alpha = \frac12[(\alpha+\beta) + (\alpha-\beta)]$. The sum is 2, and the difference is still $N(0, 2)$. So $\alpha \sim N(1, \frac12)$. (b) The variance of $\alpha$ fell from 1 to $\frac12$. The variance of $\alpha - \beta$ is what it was at the start. (c) They split the 2 in proportion to the prior variances: $\alpha$ has mean $\frac{9}{10}\times2 = 1.8$, with variance $\frac{9\times1}{10} = 0.9$. No amount of data will bring you together. The disagreement is about priors, and only a different experiment can settle it.

</details>

## Flashback

**From [2.4](02-04-comparing-two-groups.md):** Two groups have posterior means $0.40$ and $0.46$, each with standard deviation $0.03$. Estimate the probability that the second is higher ($\Phi(1.41) = 0.92$). Do their separate 95 percent intervals overlap?

<details>
<summary>Solution</summary>

$0.06/\sqrt{0.0018} = 1.41$, so $0.92$. They run from $0.34$ to $0.46$ and from $0.40$ to $0.52$: they overlap, and the second is still very probably higher.

</details>

## Connections

- **Backward:** The prior that fades is that of [1.2](01-02-estimating-a-proportion.md), P3. The one that stays is what [1.5](01-05-where-priors-come-from.md) asked you to report.
- **Forward:** The sample of volunteers in this story is a problem of its own, and [5.4](05-04-from-an-odd-sample-to-a-population.md) treats it.
- **Sideways:** Identification is the central worry of [`econometrics`](../../econometrics/syllabus.md), where the thing that cannot be seen is what would have happened otherwise. [`econometrics` 5.1](../../econometrics/lessons/05-01-maximum-likelihood-estimation.md) derives the standard error from the curvature of the likelihood.
