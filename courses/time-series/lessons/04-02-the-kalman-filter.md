# Time Series · Lesson 4.2: The Kalman filter

> ⏱ ~15 min · Module 4: Hidden states · Builds on: [4.1 Signal and noise](04-01-signal-and-noise.md), [2.6 Ranges, combinations, and machine learning](02-06-ranges-combinations-and-machine-learning.md) · Unlocks: [4.3 Filling gaps, and splitting trend from cycle](04-03-filling-gaps-and-splitting-trend-from-cycle.md), [4.4 Regimes](04-04-regimes.md)

## Why this matters

In the 1960s NASA needed to know where a spacecraft was, from star sightings and radar readings that disagreed with each other and with the equations of motion, on an onboard computer with about two thousand words of working memory. Rudolf Kálmán had just published a method that keeps only two things, a best guess and its uncertainty, and updates both with each reading. It flew on Apollo. It now runs in most navigation systems, and central banks use it to estimate what cannot be measured.

## The idea

You believe the level is 10, give or take 2. A reading says 14, and the instrument is also good to about 2. What do you believe now? Something in between, and since the two sources are equally good, halfway: 12. You are now surer than you were, because two sources agree better than one.

If the instrument were poor, you would move less. If your own belief were vague, you would move more. The weight on the reading is your uncertainty as a share of the total uncertainty.

Then time passes. The level may have moved, so you become a little less sure. The next reading arrives and you do it again. That is the entire filter: *time blurs, readings sharpen*.

## The formal version

Take the local level model of [4.1](04-01-signal-and-noise.md). Before seeing $y_t$ you believe that the level is $a_t$ with variance $P_t$. The [**Kalman filter**](../reference.md#kalman-filter) does this at each step:

$$\boxed{\ \begin{aligned} v_t &= y_t - a_t &&\text{(surprise)}\\ F_t &= P_t + \sigma_\varepsilon^2 &&\text{(its variance)}\\ K_t &= P_t/F_t &&\text{(gain)}\\ a_{t+1} &= a_t + K_t\,v_t &&\text{(new estimate)}\\ P_{t+1} &= P_t(1 - K_t) + \sigma_\eta^2 &&\text{(new variance)}\end{aligned}\ }$$

*In words:* move toward the reading by the fraction $K_t$, which is your uncertainty over the total. The reading cuts your variance by the factor $1 - K_t$. Then the passage of time adds $\sigma_\eta^2$.

**Where the gain comes from.** Your belief and the reading are two unbiased, independent estimates with variances $P_t$ and $\sigma_\varepsilon^2$. By [2.6](02-06-ranges-combinations-and-machine-learning.md) the best weight on the second is $\frac{P_t}{P_t + \sigma_\varepsilon^2}$, and the combined variance is $\frac{P_t\sigma_\varepsilon^2}{P_t + \sigma_\varepsilon^2} = P_t(1 - K_t)$.

**[The steady state](../reference.md#steady-state-gain).** Notice that $P_t$ and $K_t$ do not depend on the readings. They settle to constants. Setting $P_{t+1} = P_t = P$ gives $P^2 - \sigma_\eta^2P - \sigma_\eta^2\sigma_\varepsilon^2 = 0$, and

$$K = \frac{-q + \sqrt{q^2 + 4q}}{2}, \qquad q = \sigma_\eta^2/\sigma_\varepsilon^2.$$

*In words:* in the long run the filter is simple exponential smoothing, and now we know the right $\alpha$. It depends only on the signal-to-noise ratio.

**Checking it.** The [surprises, or **innovations**](../reference.md#innovation), $v_t$, each divided by $\sqrt{F_t}$, should be white noise with variance 1. A large one is a warning. The normal densities of the $v_t$, each with its own variance $F_t$, multiplied together give the likelihood, which is how $\sigma_\varepsilon^2$ and $\sigma_\eta^2$ are estimated.

**In general** the state is a vector, $P_t$ is a matrix, and the prediction step also moves the state: position plus velocity times time, say. The logic is the same.

## Picture

![Three bell curves. The belief before is centered at 10 and the reading at 14, equally wide. The belief after is centered at 12, taller and narrower than either.](assets/04-02-fig1.svg)

## Worked examples

**Example 1.** $\sigma_\varepsilon^2 = 4$ and $\sigma_\eta^2 = 1$. Start with $a_1 = 10$ and $P_1 = 4$. The readings are 14, 11 and 15.

| $t$ | reading | surprise $v$ | $F$ | $K$ | new $a$ | new $P$ |
|---|---|---|---|---|---|---|
| 1 | 14 | 4 | 8 | 0.500 | 12.00 | $4(0.5) + 1 = 3.00$ |
| 2 | 11 | $-1$ | 7 | 0.429 | 11.57 | $3(0.571) + 1 = 2.71$ |
| 3 | 15 | 3.43 | 6.71 | 0.404 | 12.96 | $2.71(0.596) + 1 = 2.62$ |

The gain is settling. With $q = 0.25$ the steady value is $(-0.25 + \sqrt{1.0625})/2 = 0.39$.

**Example 2 (why you'd care): polls of different sizes.** Your estimate of a candidate's support is 48 with variance 2, a standard deviation of 1.4 points. A new poll says 53.

- *400 people:* a standard error of 2.5 points, variance 6.25. $K = 2/8.25 = 0.24$, and the estimate goes to $49.2$.
- *1,600 people:* a standard error of 1.25, variance 1.56. $K = 2/3.56 = 0.56$, and it goes to $50.8$.

A rule with a fixed $\alpha$ would treat the two alike. The filter weighs each reading by its own quality. It takes irregular timing too: after a month without polls, $P$ has grown by a month's worth of $\sigma_\eta^2$, and the next poll counts for more.

*And for the Nile,* $q = 0.097$ gives $K = 0.27$. The $\alpha$ that did best in [2.4](02-04-exponential-smoothing.md) was 0.25. Two roads, the same place.

## Watch out

- **You might think** the filter learns from a surprise how uncertain to be. In this model it does not. $P_t$ follows its own path whatever the readings say. If you gave it the wrong variances, it will stay confident while being wrong again and again. Watch the innovations.
- **You might think** a small $P$ is good news. A filter told that the level never moves ($\sigma_\eta^2 = 0$) sends $P$ and $K$ to zero and stops listening. After a real change it hardly notices. Engineers add a little extra $\sigma_\eta^2$ on purpose.
- **You might think** one wild reading should be taken at face value because the formula is optimal. It is optimal for normal errors. A reading four standard deviations out is more likely to be a broken instrument, and many systems reject it.

## One-liner

> Move toward each reading by your own share of the doubt; readings make you surer, and time makes you less sure.

## Problems

**P1 (🟢)** You believe a level is 50 with variance 9. A reading of 56 has $\sigma_\varepsilon^2 = 18$, and the level drifts with $\sigma_\eta^2 = 2$. Find $K$, the new estimate and the variance before the next reading. What if the reading had been exact?

**P2 (🟡)** (a) Find the steady-state gain for $q = 2$ and for $q = 0.01$. (b) For small $q$ show that $K \approx \sqrt q$. (c) An instrument is replaced by one with a quarter of the noise variance. If $q$ was 0.01, by what factor does the gain change? Roughly how many past readings does the estimate rest on, before and after? (Use the average age $(1 - K)/K$.)

**P3 (🔴, optional)** (a) Derive the gain directly: for the estimate $a + K(y - a)$ with $y = \mu + \varepsilon$, show that the error variance is $(1 - K)^2P + K^2\sigma_\varepsilon^2$ and minimize it. (b) In 1913 the filter for the Nile expected 856 and the reading was 456. With $F = 20{,}600$ and $K = 0.267$, how unusual was it, and what did the filter do? The next year's flow was 824. Was it a change of level? (c) Starting from the same expectation of 856, how would the filter have acted in 1913 if it had been told $\sigma_\varepsilon$ was half as large and $\sigma_\eta$ twice as large?

<details>
<summary>Solutions</summary>

**P1.** $K = 9/27 = \frac13$. Estimate $50 + 2 = 52$. Variance $9\times\frac23 + 2 = 8$. An exact reading has $K = 1$: the estimate becomes 56 and the variance before the next reading is 2.

**P2.** (a) $(-2 + \sqrt{12})/2 = 0.73$, and $(-0.01 + \sqrt{0.0401})/2 = 0.095$. (b) For small $q$, $\sqrt{q^2 + 4q} \approx 2\sqrt q$ and $q$ is negligible beside it, so $K \approx \sqrt q$. (c) $q$ becomes 0.04 and the gain $(-0.04 + \sqrt{0.1616})/2 = 0.18$: nearly double, as $\sqrt4 = 2$ suggests. The average age falls from $9.5$ to $4.5$ readings. Better readings let you rely on fewer of them.

**P3.** (a) The error is $\mu - a - K(\mu + \varepsilon - a) = (1 - K)(\mu - a) - K\varepsilon$. The parts are independent, which gives the variance. Setting the derivative to zero: $-2(1 - K)P + 2K\sigma_\varepsilon^2 = 0$, so $K = P/(P + \sigma_\varepsilon^2)$.

(b) $v = -400$ and $\sqrt F = 144$: 2.8 standard deviations, the most unusual of the century. The filter moved the level by $0.267\times(-400) = -107$, to 749. With 824 the next year, it was mostly one very dry year. The filter had given up 107 units too many and took several years to recover.

(c) $q$ would be 16 times as large, $1.56$, and $K = (-1.56 + \sqrt{2.43 + 6.24})/2 = 0.69$. The estimate would have fallen by $0.69\times400 = 276$, to 580, and the next year's surprise would have been $824 - 580 = +244$, large the other way. Repeated large surprises that alternate in sign are the symptom of a gain set too high.

</details>

## Flashback

**From [4.1](04-01-signal-and-noise.md):** Changes in a reading have variance 22 and lag-1 covariance $-9$. Find the two variances, $q$ and the steady-state gain.

<details>
<summary>Solution</summary>

$\sigma_\varepsilon^2 = 9$, $\sigma_\eta^2 = 4$, $q = 0.444$. $K = (-0.444 + \sqrt{0.197 + 1.778})/2 = 0.48$.

</details>

## Connections

- **Backward:** The gain is the combination weight of [2.6](02-06-ranges-combinations-and-machine-learning.md), and its steady state is the $\alpha$ of [2.4](02-04-exponential-smoothing.md).
- **Forward:** The filter uses only the past. [4.3](04-03-filling-gaps-and-splitting-trend-from-cycle.md) goes back over the record with later readings in hand.
- **Sideways:** This is [Bayes' rule](../../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md) with normal distributions, applied over and over. [`robotics` 4.5](../../robotics/lessons/04-05-localization.md) and [`control-systems` 5.4](../../control-systems/lessons/05-04-pole-placement-observers.md) use the matrix version, and [`neuroscience` 3.5](../../neuroscience/lessons/03-05-motor-control-correction.md) suspects that the brain does something like it. The single step is derived in [`bayesian-statistics` 2.1](../../bayesian-statistics/lessons/02-01-averages-and-precision.md). Eye and hand are combined in the same way: [`psychology` 2.3](../../psychology/lessons/02-03-seeing-is-guessing.md).
