# Time Series · Lesson 2.5: Testing a forecast honestly

> ⏱ ~15 min · Module 2: Forecasting · Builds on: [2.3 Seasons](02-03-seasons.md), [2.4 Exponential smoothing](02-04-exponential-smoothing.md) · Unlocks: [2.6 Ranges, combinations, and machine learning](02-06-ranges-combinations-and-machine-learning.md), [6.5 Reading a series from start to finish](06-05-reading-a-series-from-start-to-finish.md)

## Why this matters

Every forecasting method looks good on the data used to build it. Someone selling you one will show a chart where the model's line hugs the past. The chart shows nothing about the future. There is a simple procedure that does, and a simple rival that every method must beat. Most disappointments come from skipping one or the other.

## The idea

Pretend it is some date in the past. Hide everything after it. Make your forecast, uncover the truth and record the error. Move forward one month and do it again. After fifty rounds you have fifty honest errors, made the way real ones will be made.

Then ask: compared with what? For a monthly series the lazy forecast is "same as this month last year". It costs nothing. If your method beats it by a third, that is an achievement. If your method loses to it, you have learned something that no hugging line would have shown.

The rule to hold on to is that nothing from after the date may be used, in any way, including ways that do not look like cheating.

## The formal version

**[Rolling origin](../reference.md#rolling-origin).** For each origin $T_0$ in turn, fit using $y_1, \dots, y_{T_0}$ only, forecast $y_{T_0+h}$, and store the error $e_{T_0,h}$. Report results separately for each horizon $h$.

**Measuring.** The mean absolute error is $\text{MAE} = \text{average of }|e|$. The root mean squared error (RMSE) punishes big misses more. Neither can be compared between series of different size, so divide by the error of a naive method. Let $s$ be the length of the season (12 for monthly data). The [**mean absolute scaled error**](../reference.md#mase) is

$$\boxed{\ \text{MASE} = \frac{\text{average of } |e| \text{ on the test}}{\text{average of } |y_t - y_{t-s}| \text{ on the training data}}\ }$$

*In words:* your typical miss, as a multiple of the typical miss of "same as last season". Below 1 is good. Percentage errors (MAPE) are popular, but they explode when a true value is near zero, and they reward forecasts that are too low.

**Is the difference real?** Let $d_t$ be the loss of method A minus the loss of method B at origin $t$, for $n$ origins. The [**Diebold–Mariano**](../reference.md#diebold-mariano-test) statistic is

$$\text{DM} = \frac{\bar d}{\sqrt{\hat\omega/n}}, \qquad \hat\omega = \hat\gamma_0 + 2\sum_{k=1}^{h-1}\hat\gamma_k ,$$

where $\hat\gamma_k$ are the autocovariances of $d_t$. Compare it with $\pm1.96$.

*In words:* a $t$-test on the difference in losses, with the variance corrected for memory. The correction is needed because $h$-step forecasts from neighboring origins share $h - 1$ of the same future shocks. This is [1.2](01-02-autocorrelation-and-stationarity.md)'s warning again.

**[Leakage](../reference.md#data-leakage)** is any use of the future in making the "past" forecast. Shuffled cross-validation leaks, because it trains on March and May to predict April.

## Picture

![Average absolute error by months ahead for airline passengers. Same month last year stays near 37 thousand. Last year times growth rises from 14 to 25. Holt–Winters rises from 13 to 26 and falls to 20. The airline model rises from 8 to 20, meeting Holt–Winters at eleven months.](assets/02-05-fig1.svg)

## Worked examples

**Example 1.** Two methods are compared from 50 origins, two months ahead. A's absolute error is larger by 1.2 on average. The differences have standard deviation 4 and first autocorrelation 0.3.

*Naive:* $1.2/(4/\sqrt{50}) = 2.1$, apparently significant.

*Diebold–Mariano:* with $h = 2$ include one autocovariance: $\hat\omega = 16(1 + 2\times0.3) = 25.6$. Then $1.2/\sqrt{25.6/50} = 1.7$. Not established.

**Example 2 (why you'd care): a fair race.** Airline passengers, 49 origins from December 1955 to December 1959, each forecasting twelve months. Mean absolute error in thousands:

| Method | 1 month | 3 months | 12 months | MASE, all horizons |
|---|---|---|---|---|
| This month's value | 35.2 | 69.6 | 36.8 | 2.51 |
| Same month last year | 36.5 | 36.0 | 36.8 | 1.38 |
| Same, times last year's growth | 13.9 | 17.7 | 24.9 | 0.78 |
| Holt–Winters | 12.8 | 22.4 | 19.6 | 0.81 |
| Airline model | 8.1 | 13.3 | 20.1 | 0.57 |

Three things to see. First, the crude third row is as good overall as Holt–Winters. A vendor who compared Holt–Winters only with the first row would have claimed to cut errors by two thirds. Second, the airline model is clearly better at one month: against the third row DM is 3.7. Third, at twelve months it is level with Holt–Winters (DM is $-0.1$), so a yearly planner has no reason to prefer the harder method.

Notice also that the seasonal naive method scores 1.38 and not 1. The test period had more passengers and bigger yearly steps than the training period. MASE compares with the *old* naive error.

## Watch out

- **You might think** it is enough to hide the last year once. One origin gives one draw. The winner of a single contest is mostly luck.
- **You might think** using today's data file for old dates is harmless. The first figure for GDP in the last quarter of 2008 showed a fall of 3.8 percent at an annual rate. By 2011 it had been revised to a fall of 8.9 percent. A real forecaster in early 2009 had the first. Use the data as published at the time.
- **You might think** a tiny edge over "no change" on share prices or exchange rates is weak. There, it would be remarkable and probably an error. The right benchmark depends on the series: last value for prices, same season last year for sales, the mean for growth rates.

## One-liner

> Hide the future, forecast, uncover, repeat; and never report an error without the error of doing nothing clever.

## Problems

**P1 (🟢)** On training data the average of $|y_t - y_{t-12}|$ is 20. On the test, three methods have MAE of 24, 18 and 11. Give the MASE of each. What can you say about the first?

**P2 (🟡)** Find the leak, if any. (a) A model is trained on 2010 to 2019 and tested on 2020 to 2024, on *seasonally adjusted* data downloaded today. (b) Before splitting, a team subtracts the mean of the full series and divides by its standard deviation. (c) A team tries 40 settings, keeps the one with the smallest rolling-origin error, and reports that error. (d) A hospital forecasts admissions a week ahead, using the actual temperature that day.

**P3 (🔴, optional)** A series of $T = 120$ readings is white noise with variance $\sigma^2$. You regress it on $m = 30$ predictors that are pure noise too. The expected in-sample mean squared error is $\sigma^2(1 - m/T)$, and out of sample it is about $\sigma^2(1 + m/T)$. (a) Evaluate both. What "share of variance explained" would each show? (b) Explain the first formula with degrees of freedom. (c) Show that for small $m/T$, $T\ln\hat\sigma^2$ must be raised by $2m$ to turn the in-sample figure into the out-of-sample one, and say which criterion of [1.5](01-05-fitting-and-checking-a-model.md) this is.

<details>
<summary>Solutions</summary>

**P1.** 1.20, 0.90, 0.55. The first misses by more than the seasonal naive method did in the training period. That is a bad sign, but the test period may have been harder: compute the naive method's error on the test before you condemn it.

**P2.** (a) A leak: today's adjustment factors for 2020 used data from later years. (Revised raw data leak too.) (b) A leak: the mean and spread include the test years. Compute them from the training part alone at each origin. (c) A leak of a subtle kind: the best of 40 looks better than it is, because it was selected on the test data. Keep a final period that is used once. (d) A leak, since the temperature next week is not known. Use the temperature *forecast* that was available then.

**P3.** (a) $0.75\sigma^2$ in sample: it "explains" 25 percent. $1.25\sigma^2$ out of sample: worse than nothing by 25 percent.

(b) Least squares uses $m$ of the $T$ dimensions to fit noise. The residuals lie in the remaining $T - m$, so $E[\sum e^2] = (T - m)\sigma^2$.

(c) $\ln(1 + m/T) - \ln(1 - m/T) \approx 2m/T$. Multiply by $T$: $2m$. This is AIC, which is an estimate of out-of-sample error made without holding data out.

</details>

## Flashback

**From [2.4](02-04-exponential-smoothing.md):** Simple smoothing with $\alpha = 0.4$ has a one-step error standard deviation of 10. Find the standard deviation six steps ahead, and say what it would be for a random walk with the same one-step error.

<details>
<summary>Solution</summary>

$10\sqrt{1 + 5\times0.16} = 13.4$. For a random walk $10\sqrt6 = 24.5$.

</details>

## Connections

- **Backward:** Module 2's methods all chose coefficients in sample. This is where they are judged.
- **Forward:** [2.6](02-06-ranges-combinations-and-machine-learning.md) judges ranges as well as points, and shows that combining the contestants often beats the winner. [3.1](03-01-regression-when-errors-remember.md) gives the general version of $\hat\omega$.
- **Sideways:** This is [cross-validation](../../machine-learning/lessons/04-01-model-selection-and-cross-validation.md) made to respect the arrow of time. The naive rival plays the role of a [null hypothesis](../../prob-stat-refresher/reference.md#null-and-alternative-hypothesis).
