# Time Series · Lesson 6.5: Reading a series from start to finish

> ⏱ ~15 min · Module 6: Several series, and causes · Builds on: [2.3 Seasons](02-03-seasons.md), [2.5 Testing a forecast honestly](02-05-testing-a-forecast-honestly.md), [5.3 Cycles and the spectrum](05-03-cycles-and-the-spectrum.md), [6.4 Did it work?](06-04-did-it-work.md)

## Why this matters

You have twenty-seven tools. Someone hands you a spreadsheet with a date in the first column. What do you do *first*? This lesson answers with one of the most important series there is, the carbon dioxide measured on Mauna Loa in Hawaii, taken from raw numbers to a forecast, and then to a question about causes that the forecast cannot settle.

## The idea

Work in an order that lets each step catch the errors of the one before. Look before you model. Remove what is obviously there, so that you can see what is not. Fit the simplest model that leaves nothing predictable behind. Judge it by forecasts of data it has not seen, next to a method your grandmother could use. Then, and only then, ask why.

Most mistakes in practice are not mistakes of method. They are a step left out.

## The formal version

[**The seven steps**](../reference.md#workflow)

1. **Know the series.** What is measured, in what unit, how often, by whom? Was it revised or seasonally adjusted? Did the instrument change?
2. **Plot it.** Trend, season, breaks, outliers, growing swings. Take logs if the swings grow with the level ([1.1](01-01-whats-in-a-series.md)).
3. **Make it stationary.** Difference, or remove a trend, as the story and the tests suggest ([2.2](02-02-trends-and-differences.md), [2.3](02-03-seasons.md), [3.2](03-02-testing-for-a-unit-root.md)).
4. **Fit** a small model, guided by the ACF and an information criterion ([1.5](01-05-fitting-and-checking-a-model.md)).
5. **Check what is left.** Residuals: ACF, Ljung–Box, spread over time, tails ([1.5](01-05-fitting-and-checking-a-model.md), [5.1](05-01-volatility-comes-in-clusters.md)).
6. **Forecast past data** with a rolling origin against a naive method, and check that the ranges cover ([2.5](02-05-testing-a-forecast-honestly.md), [2.6](02-06-ranges-combinations-and-machine-learning.md)).
7. **Question the cause.** What would have happened otherwise? What else changed? Could this series have shown the effect at all ([6.4](06-04-did-it-work.md))?

**Step 7 needs one more number.** Before you conclude "no effect", compare the size you *expected* with the standard error of your measurement:

$$\boxed{\ \text{an effect is visible only if it is larger than about } 2.8 \text{ standard errors}\ }$$

*In words:* 2 standard errors to call it significant, and most of another to have an 80 percent chance of getting there ([smallest detectable effect](../reference.md#smallest-detectable-effect)).

## Picture

![Monthly carbon dioxide at Mauna Loa from 2023 to November 2026, with peaks around May rising from 424 to 432 parts per million, and a forecast to November 2028 with May peaks near 435 and 438 and a narrow band.](assets/06-05-fig1.svg)

## Worked examples

**Example 1: steps 1 to 6.** Monthly averages in parts per million (ppm), January 1990 to November 2026.

*Look.* A steady rise, slightly bending upward, and a season of about 6 ppm: a peak around May, before the northern plants grow, and a low in September. The swings do not grow with the level, so no logs.

*Difference.* The raw ACF is $0.992$ at lag 1: a trend. After one difference it is $0.91$ at lag 12: a season. After the seasonal difference too, it is $-0.26$ at lag 1, $-0.48$ at lag 12, $0.22$ at lag 11 and small nearly everywhere else. That is close to the signature of the airline model, which has small positive bars on both sides of lag 12.

*Fit.* $\theta = -0.40$, $\Theta = -0.88$, typical monthly surprise $s = 0.33$ ppm.

*Check.* Ljung–Box with 24 lags gives 23.1. With $24 - 2 = 22$ degrees of freedom, $p = 0.40$. Nothing left.

*Forecast.*

| Month | Forecast | 95% range |
|---|---|---|
| December 2026 | 430.2 | ± 0.7 |
| May 2027 | 435.1 | ± 1.1 |
| September 2027 | 429.3 | ± 1.3 |
| Average of 2027 | 432.2 | ± 1.0 |

*Test.* From 64 past origins, twelve months ahead, the model's mean absolute error is $0.53$ ppm, and its 95 percent ranges covered 94 percent of the time. "Same month last year" misses by $2.4$. But "same month last year, plus the average yearly rise of the last five years" misses by $0.50$. For a yearly horizon the grandmother method is just as good. The model earns its keep at one month and by its honest ranges.

One more thing shows in the test: the model's errors average $+0.3$ ppm. It was usually a little too low, because the yearly rise itself has been growing, from about $1.5$ ppm in the 1990s to $2.4$ in the 2010s.

**Example 2 (why you'd care): step 7.** In 2020 the pandemic cut the world's fossil emissions by about 7 percent by the first estimates. Surely this shows? Forecast from February 2020: the measurements for March to December came in $0.08$ ppm below the forecast on average. The standard error of that ten-month average is $0.42$. No sign of a change.

Did the lockdowns do nothing? Work out what to expect. Seven percent of about 10 billion tonnes of carbon is $0.7$, and $2.12$ billion tonnes make 1 ppm. So by the end of the year at most $0.33$ ppm would be missing, and on average over the ten months perhaps half of that. To see it with 80 percent probability it would have to be $2.8\times0.42 = 1.2$ ppm. The experiment could not have worked. The Scripps team, which keeps its own record on the mountain, calculated a slowing of about $0.4$ ppm from its figures. It could match that only after correcting for El Niño, and noted that a change of that size could have come about without a pandemic.

And the cause of the long rise? The series alone does not tell you. A trend is a trend. That it comes from burning fossil fuels rests on other evidence: the bookkeeping of what was burned, falling oxygen, and the isotopes of the carbon ([`climate-science` 4.1](../../climate-science/lessons/04-01-the-carbon-cycle.md)).

## Watch out

- **You might think** a model that passes its checks is true. It has passed the checks. Other models will too, and they may differ about the year 2050.
- **You might think** "no significant change" means "no change". Compute what you could have seen first.
- **You might think** the last step can be done by a better model. A forecast needs a pattern that continues. A cause needs a comparison with what did not happen, and that comes from the world and not from the series.

## One-liner

> Look, difference, fit, check, race it against something simple, and then ask why with a different kind of evidence.

## Problems

**P1 (🟢)** For each finding, name the step that caught it and what to do next. (a) The residuals of a model for hourly electricity use have an ACF of $0.4$ at lag 168. (b) The spread of a sales series is proportional to its level. (c) A model's 95 percent ranges covered 78 percent of 60 test months. (d) A jump in reported thefts happens in the month when online reporting began.

**P2 (🟡)** Use the airline model of Example 1: forecast(next month) $=$ this month $+$ (same month last year's step) $+\ \theta e_t + \Theta e_{t-11} + \theta\Theta e_{t-12}$. Suppose this month is $430.0$, the step from this month to the next was $+1.2$ last year, and the shocks were $e_t = 0.5$, $e_{t-11} = -0.3$ and $e_{t-12} = 0.2$. (a) Forecast next month. (b) Next month comes in at $432.1$. How surprising is it?

**P3 (🔴, optional)** A government asks whether a carbon tax that cuts *its own* emissions by 0.05 billion tonnes of carbon a year can be verified at Mauna Loa. The yearly rise varies around its trend with a standard deviation of $0.45$ ppm. (a) What is the largest change in the yearly rise that the tax could cause? (b) With $n$ years before and $n$ years after, the standard error of the change in the average yearly rise is $0.45\sqrt{2/n}$. How large must $n$ be to detect it? (c) What should the government measure instead, and which lesson says so?

<details>
<summary>Solutions</summary>

**P1.** (a) Step 5. $168 = 24\times7$, a weekly season. Add a seasonal difference or term at lag 168. (b) Step 2. Take logs. (c) Step 6. Ranges too narrow. Widen them using past forecast errors ([2.6](02-06-ranges-combinations-and-machine-learning.md)), and look for fat tails or changing volatility. (d) Step 1 (or 7). A change in measurement. Treat it as a break at a known date, and do not read it as crime.

**P2.** (a) $430.0 + 1.2 - 0.40(0.5) - 0.88(-0.3) + 0.352(0.2) = 431.2 - 0.20 + 0.264 + 0.070 = 431.33$. (b) The surprise is $0.77$ ppm, $2.3$ standard deviations ($0.33$). Unusual, about one month in 50. Check the instrument, volcanic gas and the weather before announcing anything.

**P3.** (a) $0.05/2.12 = 0.024$ ppm a year, if none of it is taken up by plants and sea. (b) $2.8\times0.45\sqrt{2/n} = 0.024$ gives $\sqrt{2/n} = 0.0190$, so $n \approx 5{,}500$ years. (c) Its own emissions, from fuel sales, against a counterfactual: similar countries without the tax, or a forecast from its own past ([6.4](06-04-did-it-work.md)). Measure where the effect is large compared with the noise.

</details>

## Flashback

**From [6.4](06-04-did-it-work.md):** Sales in a shop with a new sign go from 50 to 60 a day. In the chain's other shops they go from 40 to 44. Give the effect in logs and in percent. Of 19 placebo dates none gives an effect this large. What is the placebo $p$-value?

<details>
<summary>Solution</summary>

$\ln1.2 - \ln1.1 = 0.182 - 0.095 = 0.087$, or 9 percent. $1/20 = 0.05$.

</details>

## Connections

- **Backward:** Every module is here: memory (1), forecasts (2), trends (3), hidden levels (4, since the airline model is close to a hidden level and season), spread (5) and causes (6).
- **Forward:** The course ends here. The natural next steps are more series at once ([machine learning](../../machine-learning/lessons/04-01-model-selection-and-cross-validation.md)), causes with many units ([econometrics](../../econometrics/lessons/04-03-difference-in-differences.md)), and the physics behind this series ([climate science](../../climate-science/lessons/04-01-the-carbon-cycle.md)).
- **Sideways:** "Could this test have shown it?" is the question of [power](../../empirical-political-economy/reference.md#replication-power-after-filtering) in every empirical field.
