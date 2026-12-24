# Time Series — Syllabus

> Economics & Finance · Tier 1 · 28 lessons · Prereqs: [`prob-stat-refresher`](../prob-stat-refresher/syllabus.md), [`linalg-refresher`](../linalg-refresher/syllabus.md) · Helpful: [`econometrics`](../econometrics/syllabus.md), [`macro-refresher`](../macro-refresher/syllabus.md) · Roadmap id: `time-series`

## Goal

Data that arrive in order. Ordinary statistics assumes that each observation is a fresh draw; in a time series each one remembers the last. That is a nuisance, because the usual standard errors are wrong, and an opportunity, because memory is what makes forecasting possible. By the end you can take a real series, describe its memory, forecast it with an honest range, say whether two series are truly related, and judge a claim that some event changed it.

The course works with small models solved by hand and checked on real data: carbon dioxide, airline passengers, unemployment, inflation, gasoline, share prices. Deliberately skipped: writing code; measure-theoretic foundations; continuous time ([`stochastic-calculus`](../stochastic-calculus/syllabus.md)); panel data ([`econometrics`](../econometrics/syllabus.md)); the asymptotic theory behind unit-root tests beyond a sketch; multivariate volatility; Bayesian VARs beyond the idea; and neural networks for sequences ([`deep-learning`](../deep-learning/syllabus.md)), which appear only as competitors in a forecasting contest.

## Dangerous Checklist

When you finish, you can:

- [ ] Split a series into trend, season and remainder, and say which comparison (month on month, year on year) answers a question
- [ ] Read an autocorrelation plot, and compute how many independent observations a dependent sample is worth
- [ ] Say from its equation whether a model is stable, how long its shocks last and whether it cycles
- [ ] Choose, fit and check an ARMA model, and explain what the leftover errors should look like
- [ ] Produce a forecast with a range that widens correctly, for stationary, trending and seasonal series
- [ ] Test a forecasting method on past data without cheating, against the right simple rival
- [ ] Correct a standard error for dependence, and recognize a regression between trending series that means nothing
- [ ] Tell two series that wander together from two that merely wander, and model the pull that keeps the first pair close
- [ ] Run a Kalman filter by hand on a simple model, and explain what it does with a missing or noisy reading
- [ ] Forecast volatility, turn it into a risk number, and say how that number fails
- [ ] Read an impulse response, and name the assumption that makes it causal
- [ ] Judge a before-and-after claim about a policy or an event

## Modules

### Module 1: Order matters

What dependence over time looks like, and the small family of models that describes most of it.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 1.1 | What's in a series | Split a series into parts, and compare the right months | trend, season, remainder, logs and growth rates, centered moving average |
| 1.2 | Autocorrelation and stationarity | Measure a series' memory, and what that memory costs | stationarity, the autocorrelation function, white noise, effective sample size |
| 1.3 | Autoregressions | Find whether a model is stable, how long shocks last and whether it cycles | AR(1), AR(2), characteristic roots, half-life, the partial autocorrelation function |
| 1.4 | Moving averages and ARMA | Recognize short memory, and write any stationary series as past shocks | MA(1), invertibility, ARMA, the Wold representation |
| 1.5 | Fitting and checking a model | Estimate a model, choose its size and test what is left over | conditional likelihood, AIC and BIC, residual checks, the Ljung–Box test |

**Boss problem 1:** A short table of autocorrelations and partial autocorrelations comes with a sample size. Name the model, estimate its coefficients, find its half-life and any cycle, and compute how many independent observations the sample is worth for the mean.

### Module 2: Forecasting

What the best forecast is, how wrong it will be, and how to find out before you rely on it.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 2.1 | The best forecast, and how wrong it will be | Derive a forecast and its error at every horizon | conditional expectation, squared-error loss, forecast variance, prediction intervals |
| 2.2 | Trends and differences | Tell a trend a series returns to from one it does not, and forecast each | trend-stationary vs difference-stationary, random walk with drift, ARIMA |
| 2.3 | Seasons | Remove a season, forecast one, and read an adjusted number | seasonal differences, the airline model, seasonal adjustment, base effects |
| 2.4 | Exponential smoothing | Update a level, a slope and a season one observation at a time | simple smoothing, Holt and Holt–Winters, damped trends, the link to ARIMA |
| 2.5 | Testing a forecast honestly | Compare methods on data they have not seen | rolling origin, naive benchmarks, scaled errors, leakage, the Diebold–Mariano test |
| 2.6 | Ranges, combinations, and machine learning | Score a probability forecast, and say why averages of forecasts win | pinball loss, calibration, forecast combination, forecasting competitions, global models |

**Boss problem 2:** A monthly sales series with a trend and a season must be forecast a year ahead for a stocking decision. Choose between two methods from a table of rolling errors, give a range, and find the quantity to order when running out costs three times as much as a leftover.

### Module 3: Series that wander

What goes wrong when shocks never die out, and what can still be learned.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 3.1 | Regression when errors remember | Correct a standard error for dependence | long-run variance, Newey–West, distributed lags, lagged dependent variables |
| 3.2 | Testing for a unit root | Run a Dickey–Fuller test and say what it can and cannot settle | the Dickey–Fuller distribution, lags, power, the opposite null, the trend trap |
| 3.3 | Spurious regression and cointegration | Tell a real long-run relation from two unrelated wanderers | why t grows with the sample, integrated series, cointegration, the Engle–Granger test |
| 3.4 | Error correction | Model the pull between two linked series | the error-correction model, speed of adjustment, who adjusts, pass-through |
| 3.5 | Breaks | Find when a series changed its behavior, without fooling yourself | Chow test, unknown break dates, breaks mistaken for unit roots, forecasting after a break |

**Boss problem 3:** Two prices for the same commodity in different cities both wander. Decide from a table of test statistics whether they are tied, estimate how fast a gap closes and which city moves, and explain how one closed pipeline halfway through would have misled every test.

### Module 4: Hidden states

The thing you care about is often not the thing you measure. This module recovers it.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 4.1 | Signal and noise | Write a model with an unseen state and a noisy reading of it | state space, local level model, signal-to-noise ratio, many models in one form |
| 4.2 | The Kalman filter | Update a belief with each new reading, and derive the weight it gets | prediction and update, the gain, innovations, the steady state |
| 4.3 | Filling gaps, and splitting trend from cycle | Estimate past states with later data, and distrust the latest one | smoothing, missing data, the Hodrick–Prescott filter, end-point revisions |
| 4.4 | Regimes | Work out the odds that a series has switched state | Markov switching, filtered probabilities, expected duration, dating recessions |

**Boss problem 4:** A river gauge reports a noisy level each day, misses three days and then jumps. Run the filter through the gap, find the odds that the jump is a new regime and not a bad reading, and say how tomorrow's reading would change the answer.

### Module 5: Volatility and cycles

Two kinds of structure that a mean cannot show: in the size of the shocks, and in their rhythm.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 5.1 | Volatility comes in clusters | Forecast the size of the next move when its direction is unknowable | returns, ARCH and GARCH, persistence, long-run variance, volatility forecasts |
| 5.2 | Measuring risk | Turn a volatility forecast into a loss limit, and test it | value at risk, expected shortfall, fat tails, horizon scaling, backtesting |
| 5.3 | Cycles and the spectrum | Find a rhythm in a series, and avoid creating one | the spectrum, the periodogram, red noise, what filters do, the Slutsky effect |

**Boss problem 5:** A fund reports a risk number that was exceeded nine times in 250 days. Test it, rebuild it with a GARCH forecast after a bad week, and then judge a colleague's claim that the fund's returns follow a 40-day cycle.

### Module 6: Several series, and causes

From what moves together to what moves what.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 6.1 | Vector autoregressions | Forecast several series together, and test which helps predict which | VAR(1), stability, companion form, Granger causality, too many parameters |
| 6.2 | Shocks and impulse responses | Trace a shock through a system, and name what identifies it | reduced form vs structural shocks, ordering, external instruments, the price puzzle |
| 6.3 | Local projections | Estimate a response one horizon at a time, and weigh it against a VAR | direct regressions, overlapping errors, bias vs variance, state dependence |
| 6.4 | Did it work? | Judge a claim that an event changed a series | interrupted time series, the counterfactual forecast, control series, placebo dates |
| 6.5 | Reading a series from start to finish | Take one real series through the whole course | plot, transform, model, check, forecast, question the cause |

**Boss problem 6:** A central bank raises rates and inflation then rises. Set up the two-variable system, show how the ordering changes the answer, propose a cleaner way to find the shock, and compare the forecast the system would have made with what happened after a second policy change.

## Sources of truth

- Hyndman and Athanasopoulos, *Forecasting: Principles and Practice* (Module 2; free online)
- Hamilton, *Time Series Analysis* (Modules 1, 3, 4 and 6)
- Shumway and Stoffer, *Time Series Analysis and Its Applications* (ARMA, state space, spectrum)
- Durbin and Koopman, *Time Series Analysis by State Space Methods* (Module 4)
- Tsay, *Analysis of Financial Time Series* (Module 5)
- Kilian and Lütkepohl, *Structural Vector Autoregressive Analysis* (Module 6)
- Data: FRED, NOAA Global Monitoring Laboratory, Box and Jenkins's airline series

## Notes

- **Why this course exists.** [`econometrics`](../econometrics/syllabus.md) gives serial dependence one lesson and says so. The Kalman filter was named in [`robotics`](../robotics/syllabus.md) and [`control-systems`](../control-systems/syllabus.md) and derived nowhere; volatility models, vector autoregressions and forecast evaluation had no owner at all.
- **Why Tier 1.** It needs means, variances, least squares and a 2×2 eigenvalue, and teaches everything else. A reader of [`econometrics`](../econometrics/syllabus.md) will find Modules 1 and 3 faster.
- **Scope discipline.** One owner per topic:

| Topic | Owner | Here |
|---|---|---|
| ARMA models, forecasting and its evaluation, unit roots, cointegration, breaks, state space and the Kalman filter, volatility models, vector autoregressions, local projections, interrupted series | **this course** | Taught |
| A first warning about dependence and spurious regression | [`econometrics` 5.5](../econometrics/lessons/05-05-a-taste-of-time-series.md) | 3.2 and 3.3 start where it stops |
| Ordinary least squares, robust and clustered standard errors | [`econometrics` 2.4](../econometrics/lessons/02-04-heteroskedasticity-robust-standard-errors.md), [2.5](../econometrics/lessons/02-05-clustered-standard-errors.md) | 3.1 adds dependence over time |
| Difference-in-differences, event studies, synthetic control | [`econometrics` 4.3](../econometrics/lessons/04-03-difference-in-differences.md), [4.4](../econometrics/lessons/04-04-event-studies-dynamic-did.md), [4.6](../econometrics/lessons/04-06-synthetic-control.md) | 6.4 covers the case of one treated series and few or no controls |
| Power spectral density of signals and noise | [`communications` 1.2](../communications/lessons/01-02-random-processes-and-psd.md) | 5.3 estimates a spectrum from data |
| Fourier transforms, filters and their frequency response | [`signals-systems` 3.3](../signals-systems/lessons/03-03-discrete-time-fourier-transform.md), [4.4](../signals-systems/lessons/04-04-filter-design-basics.md) | Used in 5.3 |
| Hidden Markov models and the forward algorithm | [`computational-biology` 3.1](../computational-biology/lessons/03-01-markov-chains-to-hmms.md), [3.3](../computational-biology/lessons/03-03-forward-backward-posterior-decoding.md) | 4.4 applies them to a series with regimes |
| Impulse responses computed from an economic model | [`grad-macro` 4.3](../grad-macro/lessons/04-03-propagation-impulse-responses.md) | 6.2 and 6.3 estimate them from data |
| Cross-validation in general | [`machine-learning` 4.1](../machine-learning/lessons/04-01-model-selection-and-cross-validation.md) | 2.5 does the version that respects time |
| Option prices and implied volatility | [`mathematical-finance` 2.6](../mathematical-finance/lessons/02-06-implied-volatility-smile.md) | 5.1 forecasts realized volatility |
| Detecting a human signal in the climate record | [`climate-science` 3.4](../climate-science/lessons/03-04-internal-variability-detection.md) | 1.2 supplies the effective sample size it uses |

- **Real data** are dated where they are used and checked at the source when each lesson is written.
