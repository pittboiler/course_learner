# Bayesian Statistics · Lesson 1.4: Predicting the next one

> ⏱ ~15 min · Module 1: Learning from data · Builds on: [1.2 Estimating a proportion](01-02-estimating-a-proportion.md), [1.3 Reading a posterior](01-03-reading-a-posterior.md) · Unlocks: [1.5 Where priors come from](01-05-where-priors-come-from.md), [2.3 Counts and rates](02-03-counts-and-rates.md), [6.1 Does the model fit?](06-01-does-the-model-fit.md)

## Why this matters

Before the launch of Challenger on 28 January 1986, the Space Shuttle had flown 24 times without losing a crew. How safe was the next flight? Richard Feynman, on the commission that studied the Challenger disaster, collected the answers people at NASA had been using. They ran from about 1 failure in 100, from the working engineers, to 1 in 100,000, from management. Twenty-four good flights cannot tell you which is right. But they can tell you what a sensible person should have bet on the twenty-fifth, and it was nowhere near 1 in 100,000.

## The idea

To predict, you need two kinds of doubt. You do not know the true rate. And even if you did, the next result would still be a matter of chance.

A common shortcut is to take your best estimate of the rate and predict as if it were exact. That drops the first doubt, and the predictions come out too sure of themselves. The cure is to average: make the prediction for every possible rate, and weight each by how much you believe it.

## The formal version

The [**posterior predictive distribution**](../reference.md#posterior-predictive-distribution) of a new observation $\tilde y$ is

$$\boxed{\ p(\tilde y \mid y) = \int p(\tilde y \mid \theta)\,p(\theta \mid y)\,d\theta\ }$$

*In words:* the prediction each $\theta$ would make, averaged over what you now believe about $\theta$.

**One more try.** For a proportion, $P(\text{success} \mid \theta) = \theta$, so the average is the posterior mean. With posterior $\text{Beta}(a, b)$ it is $\frac{a}{a+b}$. Starting from a flat prior, after $s$ successes in $n$ tries,

$$P(\text{next is a success}) = \frac{s+1}{n+2}.$$

This is Laplace's [**rule of succession**](../reference.md#rule-of-succession): pretend you have seen one extra success and one extra failure.

**Many more tries.** The number of successes $K$ in the next $m$ tries follows the [**beta-binomial distribution**](../reference.md#beta-binomial-distribution). Its mean is $m\mu$ with $\mu = \frac{a}{a+b}$, and

$$\text{Var}(K) = m\,\mu(1-\mu)\times\frac{a+b+m}{a+b+1}.$$

*In words:* the binomial variance, inflated by a factor for not knowing $\theta$. The further ahead you predict, the more that factor matters, because one wrong rate is wrong for every try.

**Nothing has happened yet.** After 0 events in $n$ tries and a flat prior the posterior is $\text{Beta}(1, n+1)$, and 95 percent of it lies below $1 - 0.05^{1/(n+1)} \approx \frac{3}{n}$. This is the [**rule of three**](../reference.md#rule-of-three): no events in 300 tries means the rate is probably below 1 in 100.

## Picture

![Bars for the number of successes in the next five tries when the posterior is Beta(3,9). Predictions that treat the rate as exactly 0.25 give 0.24, 0.40, 0.26, 0.09, 0.01 and 0.00 for 0 to 5. Averaging over the posterior gives 0.29, 0.34, 0.23, 0.10, 0.03 and 0.00, with more at both ends.](assets/01-04-fig1.svg)

## Worked examples

**Example 1.** Two successes in ten tries and a flat prior: $\text{Beta}(3, 9)$, mean $0.25$. Predict the next five.

| Successes | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Treating 0.25 as exact | 0.24 | 0.40 | 0.26 | 0.09 | 0.01 | 0.00 |
| Averaging over the posterior | 0.29 | 0.34 | 0.23 | 0.10 | 0.03 | 0.00 |

The means agree, at 1.25. The variance rises from $0.94$ to $0.94\times\frac{17}{13} = 1.23$. Four successes are twice as likely as the shortcut says.

**Example 2 (why you'd care): the twenty-fifth flight.** With a flat prior, 24 good flights give $P(\text{loss}) = \frac{1}{26}$, about 4 percent. That is too gloomy. A flat prior says that before the first launch you expected half of all flights to be lost, and nobody would have boarded.

An engineer who believed about 1 in 100 might start from $\text{Beta}(1, 99)$. After 24 good flights the chance is $\frac{1}{124}$, under 1 percent. The good record hardly moved it. That is the point: *24 successes are nearly as expected at 1 in 100 as at 1 in 100,000.* The first predicts them with probability $0.79$, the second with $0.9998$. A likelihood ratio of $1.3$ settles nothing.

Then the twenty-fifth flight was lost. That event has probability $0.01$ under one view and $0.00001$ under the other. The whole record of 25 flights now favors the engineers' figure over management's by nearly 800 to 1. In the end 2 of 135 flights were lost, or 1 in 68.

## Watch out

- **You might think** a run of successes shows that something is safe. It shows that the failure rate is not much above $3/n$. To support 1 in 100,000 by experience alone you would need some 300,000 flights without a loss.
- **You might think** the rule of succession can be used on anything. It assumes a flat prior and a constant rate. Laplace applied it to the sun rising tomorrow, and pointed out himself that anyone who knows some astronomy should be far surer.
- **You might think** the predictive spread shrinks to nothing with enough data. The part from not knowing $\theta$ does. The part from chance stays. A coin known to be perfectly fair is still a coin.

## One-liner

> Predict with every value you still believe in, not just your favorite, and do not mistake a short clean record for safety.

## Problems

**P1 (🟢)** Your posterior for a free-throw shooter is Beta(5, 5). (a) Find the probability that she makes the next shot. (b) Find the probability that she makes the next two. (Update after the first.) (c) Why is it more than $0.25$?

**P2 (🟡)** A new procedure has been done 50 times with no complication. (a) With a flat prior, find the chance of a complication next time and an upper 95 percent limit for the rate. (b) Older versions had about 1 in 100, so use Beta(1, 99) instead. Find the chance next time. (c) A hospital plans 100 more. Under (b), the probability of none at all is $\frac{149}{249}$. Compare it with treating the rate as exactly $\frac1{150}$, and explain the direction of the gap.

**P3 (🔴, optional)** (a) With posterior $\text{Beta}(1, B)$ for a failure rate, show that the probability of no failure in the next $m$ tries is $\frac{B}{B+m}$. (Multiply the one-step chances.) (b) After $n$ clean tries and a flat prior, find the chance that the *next* $n$ are clean too. What is it for large $n$? (c) A bridge has stood for 100 years. Use (a) to judge the claim that it will probably stand for another 200, and name one reason to distrust the model.

<details>
<summary>Solutions</summary>

**P1.** (a) $0.5$. (b) After a success the posterior is Beta(6, 5), so $0.5\times\frac{6}{11} = 0.27$. (c) The first success is evidence that she is a good shooter, which raises the chance of the second. The two shots are independent *given* her true rate, and not otherwise.

**P2.** (a) $\frac{1}{52} = 1.9$ percent. Upper limit $1 - 0.05^{1/51} = 5.7$ percent, close to $3/50$. (b) Beta(1, 149): $\frac{1}{150} = 0.7$ percent. (c) $\frac{149}{249} = 0.60$ against $(\frac{149}{150})^{100} = 0.51$. Not knowing the rate makes extremes more likely in both directions: a very low rate, with no complications at all, and a high one, with several. The average number is the same.

**P3.** (a) The chance of no failure is $\frac{B}{B+1}$, then $\frac{B+1}{B+2}$, and so on. The product telescopes to $\frac{B}{B+m}$. (b) $B = n + 1$ and $m = n$: $\frac{n+1}{2n+1}$, which tends to $\frac12$. (c) For another 200 years: $\frac{101}{301} = 0.34$, so probably not. The model assumes a constant rate, but bridges wear out, are repaired, and carry heavier traffic than they used to.

</details>

## Flashback

**From [1.3](01-03-reading-a-posterior.md):** The posterior for a rate is Beta(3, 17), with equal-tailed interval $0.03$ to $0.33$. Find its mean and mode. Which one goes with "the peak"? Give the interval for the odds.

<details>
<summary>Solution</summary>

Mean $3/20 = 0.15$, mode $2/18 = 0.11$, which is the peak. Odds: $0.034/0.966 = 0.035$ to $0.331/0.669 = 0.50$.

</details>

## Connections

- **Backward:** The prediction for one more try is the posterior mean of [1.2](01-02-estimating-a-proportion.md).
- **Forward:** If the model cannot predict data that look like the data you have, something is wrong with it. That idea becomes a test in [6.1](06-01-does-the-model-fit.md).
- **Sideways:** [`time-series` 2.1](../../time-series/lessons/02-01-the-best-forecast-and-how-wrong-it-will-be.md) makes the same split between not knowing the parameters and not knowing the future.
