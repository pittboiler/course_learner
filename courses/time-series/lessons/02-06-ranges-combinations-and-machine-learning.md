# Time Series · Lesson 2.6: Ranges, combinations, and machine learning

> ⏱ ~15 min · Module 2: Forecasting · Builds on: [2.1 The best forecast, and how wrong it will be](02-01-the-best-forecast-and-how-wrong-it-will-be.md), [2.5 Testing a forecast honestly](02-05-testing-a-forecast-honestly.md) · Unlocks: [4.2 The Kalman filter](04-02-the-kalman-filter.md), [5.2 Measuring risk](05-02-measuring-risk.md)

## Why this matters

A baker who forecasts 100 loaves and bakes 100 will run out half the time. If a lost customer costs more than a stale loaf, 100 is the wrong number to bake even though it is the best forecast. Decisions need the whole range of what may happen. And once you forecast ranges, you need a way to score them, a way to pool several of them, and a view on whether a machine trained on a million other series does it better than you.

## The idea

A range is a promise about frequency. If you say "80 percent sure", then over many forecasts the truth should land inside about 80 percent of the time. A range that is always right is too wide to be useful, and one that is narrow and often wrong is worse. So a good score rewards narrowness and punishes misses at the same time.

Now suppose three forecasters disagree. Choosing the best one sounds wise. Averaging them is usually wiser. Each has private mistakes, and private mistakes partly cancel. What they all get wrong together does not cancel. So averaging helps most when the forecasters are *different*, and even a slightly worse one can improve the mix.

## The formal version

**A quantile and its loss.** The $\tau$-quantile $q$ is the number that the outcome falls below with probability $\tau$. Score it with the [**pinball loss**](../reference.md#pinball-loss):

$$L_\tau(y, q) = \begin{cases}\tau\,(y - q) & \text{if } y \ge q\\ (1 - \tau)\,(q - y) & \text{if } y < q.\end{cases}$$

*In words:* being too low costs $\tau$ per unit, and being too high costs $1 - \tau$. The forecast that minimizes its expected value is the true $\tau$-quantile. With $\tau = 0.5$ it is half the absolute error, and the best answer is the median.

**The stocking rule.** If a unit short costs $c_u$ and a unit left over costs $c_o$, your cost *is* a pinball loss, so stock the quantile

$$\boxed{\ \tau = \frac{c_u}{c_u + c_o}\ }$$

*In words:* cover demand with a probability equal to the shortage cost's share of the two costs.

**Calibration.** Forecasts are [**calibrated**](../reference.md#calibration) if events given probability $p$ happen a share $p$ of the time. Check the coverage of your past ranges. It is necessary and not sufficient: always quoting the series' ordinary spread is calibrated and says nothing.

**Combination.** Let A and B be unbiased with error variances $\sigma_A^2$, $\sigma_B^2$ and correlation $\rho$ between their errors. With weight $w$ on A,

$$\mathrm{Var} = w^2\sigma_A^2 + (1 - w)^2\sigma_B^2 + 2w(1 - w)\rho\,\sigma_A\sigma_B,$$

$$w^* = \frac{\sigma_B^2 - \rho\sigma_A\sigma_B}{\sigma_A^2 + \sigma_B^2 - 2\rho\sigma_A\sigma_B}.$$

In practice equal weights often beat the "optimal" ones. The formula needs three numbers that must be estimated from a short record, and the estimation error usually costs more than the ideal weights gain. This is the [**forecast combination**](../reference.md#forecast-combination) puzzle.

**Global models.** Everything so far fitted one model to one series. A [**global model**](../reference.md#global-model) fits one large model to thousands of series together. No single product has enough history to teach what a holiday does, but ten thousand products together do.

## Picture

![Standard deviation of the combined error against the weight on method A, for A at 10 and B at 12. With uncorrelated errors the curve dips to 7.7 and is 7.8 at equal weights. With correlation 0.5 it is 9.5 at equal weights, still below A alone. With correlation 0.9 it is 10.7, above A alone.](assets/02-06-fig1.svg)

## Worked examples

**Example 1.** The baker's demand is roughly normal with mean 100 and standard deviation 20. A lost sale costs 9 and a leftover costs 1. Then $\tau = 9/10$, and the 90th percentile is $100 + 1.28\times20 = 126$ loaves.

Two days follow with demand 110 and 140. The pinball losses at $q = 126$ are $0.1\times16 = 1.6$ and $0.9\times14 = 12.6$. In money, ten times as much: 16 for sixteen stale loaves and 126 for fourteen lost customers.

**Example 2 (why you'd care): pooling two forecasters.** A has error standard deviation 10, B has 12, and the correlation is 0.5. Equal weights: $\sqrt{(100 + 144 + 120)/4} = \sqrt{91} = 9.5$, better than either. The ideal weight on A is $(144 - 60)/(244 - 120) = 0.68$ and gives 9.3. About two thirds of the gain over A alone came from averaging at all, and that part needs no estimated weights.

**What the contests found.** Large open competitions use [2.5](02-05-testing-a-forecast-honestly.md)'s method on real series.

- *M4 (2018), 100,000 series, each mostly forecast alone.* Of the 17 most accurate methods 12 were combinations. The winner mixed exponential smoothing with a neural network and beat a plain combination of smoothing methods by close to 10 percent. The six entries that used machine learning alone all did worse than that plain combination.
- *M5 (2020), Walmart sales, 42,840 related series.* Here global models won. The best entry averaged a set of tree-based models with equal weights and beat the best simple benchmark by 22 percent. Yet of 5,507 teams only 415, or 7.5 percent, beat that benchmark, which was exponential smoothing.
- *Pretrained models.* Since about 2023, large networks trained once on huge collections of series have been applied to new ones without fitting. They lead public benchmarks. Read such results with [2.5](02-05-testing-a-forecast-honestly.md) in mind: the authors of one leading model report that its training data overlap in part with the *training* portions of the benchmark's datasets, though not with the test portions.

The pattern is consistent. For one short series use something simple, or an average of simple things. For thousands of related series, learn across them. In both cases average, and in both cases check against the naive forecast.

## Watch out

- **You might think** the best forecast and the best decision are the same number. They are only if errors in both directions cost the same.
- **You might think** averaging two 80 percent ranges gives an 80 percent range. If both are calibrated and the forecasters differ, a pool built by averaging their probabilities is *wider* than it needs to be. Check the coverage of the pool itself.
- **You might think** a complicated method that wins on average is best for your series. The averages hide wide variation. Run the race on your own data.

## One-liner

> Forecast the range, choose the quantile that your costs call for, and average forecasters who make different mistakes.

## Problems

**P1 (🟢)** A clinic orders vaccine each week. Demand is about normal with mean 200 and standard deviation 30. A dose short costs 40, and a dose wasted costs 10. How many should it order? What if the two costs were equal? (The 80th percentile of a standard normal is 0.84.)

**P2 (🟡)** Your 80 percent ranges contained the truth 64 times in the last 100 independent forecasts. (a) Is this bad luck? (b) If errors are normal and centered, by what factor should you widen the ranges? (The 82nd percentile of a standard normal is 0.915 and the 90th is 1.28.) (c) Someone suggests giving 80 percent ranges that are infinitely wide 80 percent of the time and empty otherwise. What is wrong with judging by coverage alone?

**P3 (🔴, optional)** (a) $n$ unbiased forecasters have the same error variance $\sigma^2$ and correlation $\rho$ between each pair. Show that the variance of their average is $\sigma^2\left(\rho + \frac{1-\rho}{n}\right)$. (b) Evaluate it for $\sigma^2 = 100$, $\rho = 0.6$ and $n = 1, 2, 5$ and very many. (c) A has error standard deviation 1, and B has $k > 1$. For which $k$ does an equal-weight average beat A alone, for $\rho = 0$, $0.5$ and $0.9$?

<details>
<summary>Solutions</summary>

**P1.** $\tau = 40/50 = 0.8$, so $200 + 0.84\times30 = 225$. With equal costs, the median: 200.

**P2.** (a) If they were right, the count would have mean 80 and standard deviation $\sqrt{100\times0.8\times0.2} = 4$. The result is 4 standard deviations low. Not luck.

(b) Containing 64 percent means the half-width is 0.915 true standard deviations (18 percent in each tail). It should be 1.28. Widen by $1.28/0.915 = 1.4$.

(c) It has perfect coverage and no information. A score must charge for width as well, as the pinball loss at the two ends of the range does.

**P3.** (a) $\frac{1}{n^2}\left[n\sigma^2 + n(n-1)\rho\sigma^2\right] = \sigma^2\left[\frac1n + \frac{n-1}{n}\rho\right] = \sigma^2\left(\rho + \frac{1-\rho}{n}\right)$.

(b) $100$, $80$, $68$ and, in the limit, $60$. The shared error never averages out. A fifth forecaster adds little, and a *different* one would add more.

(c) Need $\frac14(1 + k^2 + 2\rho k) < 1$, that is, $k^2 + 2\rho k - 3 < 0$, so $k < -\rho + \sqrt{\rho^2 + 3}$. For $\rho = 0$: $k < 1.73$. For $0.5$: $k < 1.30$. For $0.9$: $k < 1.05$. With independent mistakes even a forecaster 70 percent worse is worth including, and with shared ones hardly any are.

</details>

## Flashback

**From [2.5](02-05-testing-a-forecast-honestly.md):** From 40 origins, one step ahead, method A's squared error exceeds B's by 3 on average, and the differences have standard deviation 9 and no autocorrelation. Compute DM. What changes if these were four-step forecasts with autocorrelations 0.6, 0.4 and 0.2?

<details>
<summary>Solution</summary>

$3/(9/\sqrt{40}) = 2.1$: B is better at the 5 percent level. With four steps the variance is multiplied by $1 + 2(1.2) = 3.4$, so $2.1/\sqrt{3.4} = 1.1$: not established.

</details>

## Connections

- **Backward:** The normal range of [2.1](02-01-the-best-forecast-and-how-wrong-it-will-be.md) is one way to get quantiles. Pinball loss lets you check it, or forecast quantiles directly.
- **Forward:** [5.2](05-02-measuring-risk.md) applies the low quantile to investment losses, where it is called value at risk. [4.2](04-02-the-kalman-filter.md) combines a forecast with a new reading by the very weights $w^*$ derived here, with $\rho = 0$.
- **Sideways:** The stocking rule is the [newsvendor problem](../../operations-research/lessons/04-04-inventory-eoq-newsvendor.md) of operations research. Averaging decorrelated predictors is why [random forests](../../machine-learning/reference.md#bagging-vs-boosting) work.
