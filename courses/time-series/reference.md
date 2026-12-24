# Time Series · Reference Card

> Open book. This card is meant to be open while you work, including during
> quizzes. Nothing here is something you're expected to recall cold.

A toolkit for data that arrive in order: measure the memory, forecast with an honest
range, test for permanence, track what is hidden, and ask what caused what. If you
don't know where to start, use [Which tool for which question](#which-tool-for-which-question).

## Notation

Time-series books reuse letters without mercy, and this course follows them. The
table lists the main second meanings.

| Symbol | Means | First used |
|---|---|---|
| $y_t$, $T$ | reading at time $t$; number of readings. $T_0$ is a forecast origin (2.5) or the last period before an event (6.4); $T_1$, $T_2$ are the lengths of two parts (3.5) | [1.1](lessons/01-01-whats-in-a-series.md) |
| $T_t$, $S_t$, $R_t$ | trend, season and remainder of a reading | [1.1](lessons/01-01-whats-in-a-series.md) |
| $\Delta y_t$, $\Delta_{12}y_t$ | change on last period; change on the same month last year | [2.2](lessons/02-02-trends-and-differences.md), [2.3](lessons/02-03-seasons.md) |
| $\mu$ | mean of a series. $\mu_t$ is the hidden level in 4.1 to 4.3; $\mu_0$, $\mu_1$ and $\mu_1$, $\mu_2$ are means of regimes (4.4) or of two parts (3.5) | [1.2](lessons/01-02-autocorrelation-and-stationarity.md) |
| $\gamma_k$, $\rho_k$, $r_k$ | autocovariance; autocorrelation; its estimate from data. $\rho$ alone is the correlation between two forecast errors (2.6). $\gamma$ alone is the Dickey–Fuller coefficient $\phi - 1$ (3.2) | [1.2](lessons/01-02-autocorrelation-and-stationarity.md) |
| $T_{\text{eff}}$ | effective sample size | [1.2](lessons/01-02-autocorrelation-and-stationarity.md) |
| $L$ | "one period earlier" (6.1). In 5.2, a loss; $L_\tau$ is the pinball loss (2.6) | [5.2](lessons/05-02-measuring-risk.md) |
| $\varepsilon_t$, $\sigma^2$ | shock (white noise) and its variance. Bold $\boldsymbol\varepsilon_t$: the errors of a VAR, with covariance matrix $\Sigma$ (6.1) | [1.3](lessons/01-03-autoregressions.md) |
| $c$ | constant of an autoregression. In 5.2, the level of a VaR. $c_t$ is a control series (6.4); $c_u$, $c_o$ are costs of being short and over (2.6) | [1.3](lessons/01-03-autoregressions.md) |
| $\phi$, $\phi_1$, $\phi_2$ | autoregressive coefficients. In 2.4, the damping of a slope | [1.3](lessons/01-03-autoregressions.md) |
| $z$ | root of the characteristic equation (a growth factor). $z_t$ is $(x_t - \bar x)u_t$ in 3.1, a standardized shock in 5.1 and 5.2, an instrument in 6.2 | [1.3](lessons/01-03-autoregressions.md) |
| $\theta$, $\Theta$ | moving-average coefficient; the seasonal one | [1.4](lessons/01-04-moving-averages-and-arma.md), [2.3](lessons/02-03-seasons.md) |
| $\psi_j$ | effect of a unit shock after $j$ periods | [1.4](lessons/01-04-moving-averages-and-arma.md) |
| $p$, $q$, $d$ | lags of $y$; lags of shocks; number of differences. $p$ is also the probability of staying in state 0 (4.4), a forecast probability (2.6) and a cycle's period (5.3). $q$ is also a quantile (2.6) and the signal-to-noise ratio (4.1, 4.2) | [1.3](lessons/01-03-autoregressions.md) |
| $m$ | number of coefficients. Also the length of an average (5.3) and the number of placebo dates (6.4) | [1.5](lessons/01-05-fitting-and-checking-a-model.md) |
| $K$ | lags in a Ljung–Box test. $K_t$, $K$: gain of the Kalman filter | [1.5](lessons/01-05-fitting-and-checking-a-model.md), [4.2](lessons/04-02-the-kalman-filter.md) |
| $h$, $\hat y_{T+h\mid T}$ | horizon; forecast of $y_{T+h}$ made at $T$ | [2.1](lessons/02-01-the-best-forecast-and-how-wrong-it-will-be.md) |
| $a$, $b$ | intercept; slope or drift. $b$ is also a long-run relation (3.3, 3.4). $b_t$ is Holt's slope (2.4). $a_t$ is the filter's estimate of the level (4.2). $\mathbf b_j$, $B$: what structural shocks do at once (6.2) | [2.2](lessons/02-02-trends-and-differences.md) |
| $u_t$ | a stationary deviation or regression error. In 6.2 and 6.3, a structural shock | [2.2](lessons/02-02-trends-and-differences.md) |
| $w_t$, $w$ | series differenced both ways (2.3); weight in a combination (2.6); long-run share of a state (4.4) | [2.3](lessons/02-03-seasons.md) |
| $\ell_t$, $\alpha$, $\beta$ | smoothed level; smoothing shares for level and slope. In 5.1, $\alpha$ and $\beta$ are GARCH coefficients | [2.4](lessons/02-04-exponential-smoothing.md) |
| $e_t$ | one-step forecast error; in 6.3, the error of a local projection | [2.4](lessons/02-04-exponential-smoothing.md) |
| $d_t$, $n$ | difference of two losses; number of origins. $d$ is also a distance between means (4.4). $n$ is also the length of a gap (4.3) and the days in a backtest (5.2), and $n_t$ is ARIMA noise (6.4) | [2.5](lessons/02-05-testing-a-forecast-honestly.md) |
| $s$ | season length, or the span of a difference (5.3). $s$ is also an estimated standard deviation (3.5, 6.5) and a share of variance (4.1), and $s_t$ the hidden regime (4.4) | [2.5](lessons/02-05-testing-a-forecast-honestly.md) |
| $\tau$, $L_\tau$ | quantile level; pinball loss. $\tau_t$ is an HP trend (4.3); $\hat\tau_t$ is an estimated effect (6.4) | [2.6](lessons/02-06-ranges-combinations-and-machine-learning.md) |
| $\omega$, $M$ | long-run variance; lags in Newey–West. $\omega$ is also the constant of a GARCH model (5.1) and an angular frequency (1.3, 5.3) | [2.5](lessons/02-05-testing-a-forecast-honestly.md), [3.1](lessons/03-01-regression-when-errors-remember.md) |
| $\beta_0$, $\beta_1$, $\beta_h$ | immediate and lagged effect of $x$; effect after $h$ periods (6.3) | [3.1](lessons/03-01-regression-when-errors-remember.md) |
| $\delta$, $\delta_i$ | size of a break or step (3.5, 6.4); lag coefficients in an ADF test (3.2) | [3.2](lessons/03-02-testing-for-a-unit-root.md) |
| $\lambda$ | speed of adjustment (negative). In 4.3, the Hodrick–Prescott penalty; in 4.4, $p + r - 1$ | [3.4](lessons/03-04-error-correction.md) |
| $F$, $\sup F$ | break statistic; its maximum over dates. $F_t$ is the variance of an innovation (4.2) | [3.5](lessons/03-05-breaks.md), [4.2](lessons/04-02-the-kalman-filter.md) |
| $\sigma_\varepsilon^2$, $\sigma_\eta^2$, $\eta_t$ | variance of the reading's noise; of the level's own shocks; those shocks | [4.1](lessons/04-01-signal-and-noise.md) |
| $P_t$, $v_t$ | variance of the filter's estimate; surprise in the reading. In 6.3, $v_t$ is plain noise; in 6.1, $\mathbf v$ is a push to the errors | [4.2](lessons/04-02-the-kalman-filter.md) |
| $\pi_t$, $\pi_{t\mid t}$, $r$ | probability of recession before and after seeing $y_t$; probability of staying in recession | [4.4](lessons/04-04-regimes.md) |
| $r_t$, $\sigma_t$ | return in percent; its volatility, known the day before | [5.1](lessons/05-01-volatility-comes-in-clusters.md) |
| $V$ | long-run variance of returns in a GARCH model | [5.1](lessons/05-01-volatility-comes-in-clusters.md) |
| $f(\omega)$, $\gamma_0$ | spectrum; its average over frequencies, the variance. ($f_0$, $f_1$ in 4.4 are densities) | [5.3](lessons/05-03-cycles-and-the-spectrum.md) |
| $k$, $A$ | number of series in a VAR; its coefficient matrix. $k$ is usually a lag; in 6.4 it counts placebo dates | [6.1](lessons/06-01-vector-autoregressions.md) |
| $x$, $E$ | breaches of a limit (5.2); height of a bar relative to its expected height (5.3). $E$ is the random factor in such a bar | [5.2](lessons/05-02-measuring-risk.md), [5.3](lessons/05-03-cycles-and-the-spectrum.md) |
| $D_t$ | 1 after an event, 0 before (6.4); 1 in a slump (6.3) | [6.3](lessons/06-03-local-projections.md) |

## Definitions

### Decomposition

A reading is a slow level, plus what the calendar always adds, plus a surprise. Take logs first if the swings grow with the level.

$$y_t = T_t + S_t + R_t$$

*Introduced:* [1.1](lessons/01-01-whats-in-a-series.md)

### Centered moving average

The trend at a month is the average of the year around it, with half weight on the two end months. It cannot be computed for the last half year.

$$\hat T_t = \tfrac1{12}\left(\tfrac12y_{t-6} + y_{t-5} + \dots + y_{t+5} + \tfrac12y_{t+6}\right)$$

*Introduced:* [1.1](lessons/01-01-whats-in-a-series.md)

### Seasonal adjustment

Subtracting the typical effect of the month or quarter. The result is an estimate and is revised.

*Introduced:* [1.1](lessons/01-01-whats-in-a-series.md), [2.3](lessons/02-03-seasons.md)

### Stationarity

The mean, the variance and the relation between readings $k$ apart do not change over time. ("Weak" stationarity.)

*Introduced:* [1.2](lessons/01-02-autocorrelation-and-stationarity.md)

### Autocovariance and autocorrelation

How a series moves together with itself $k$ steps earlier; as a covariance, and as a correlation. The plot of $r_k$ against $k$ is the ACF.

$$\gamma_k = \mathrm{Cov}(y_t, y_{t-k}), \qquad \rho_k = \frac{\gamma_k}{\gamma_0}$$

$$r_k = \frac{\sum_{t=k+1}^T(y_t - \bar y)(y_{t-k} - \bar y)}{\sum_{t=1}^T(y_t - \bar y)^2}$$

*Introduced:* [1.2](lessons/01-02-autocorrelation-and-stationarity.md)

### White noise

No memory: mean zero, constant variance, no autocorrelation. Its estimated $r_k$ still fall outside $\pm1.96/\sqrt T$ one time in twenty.

*Introduced:* [1.2](lessons/01-02-autocorrelation-and-stationarity.md)

### Effective sample size

How many independent readings your dependent ones are worth when you estimate a mean.

$$T_{\text{eff}} = \frac{T}{1 + 2\sum_{k\ge1}\rho_k} \qquad\left(= T\,\frac{1-\phi}{1+\phi}\ \text{ if } \rho_k = \phi^k\right)$$

*Introduced:* [1.2](lessons/01-02-autocorrelation-and-stationarity.md)

### Autoregression

Today is a constant, plus a share of recent values, plus a shock. AR($p$) uses $p$ of them.

$$y_t = c + \phi_1y_{t-1} + \dots + \phi_py_{t-p} + \varepsilon_t$$

*Introduced:* [1.3](lessons/01-03-autoregressions.md)

### Half-life

Periods until half of a shock is gone. For an AR(1), or any gap that keeps a share $\phi$ each period:

$$\frac{\ln0.5}{\ln\phi}$$

*Introduced:* [1.3](lessons/01-03-autoregressions.md)

### Characteristic roots

The growth factors that an autoregression allows. All smaller than 1 in size: stationary. Complex: a fading cycle. (Books that solve for $1/z$ ask for roots *outside* the unit circle.)

$$z^2 - \phi_1z - \phi_2 = 0$$

*Introduced:* [1.3](lessons/01-03-autoregressions.md)

### Partial autocorrelation

What lag $k$ adds once the nearer lags are known: the last coefficient of an AR($k$). It stops after lag $p$ for an AR($p$).

*Introduced:* [1.3](lessons/01-03-autoregressions.md)

### Moving-average process

Today's shock plus shares of recent shocks. The ACF stops after lag $q$. It is a claim about how data arise, and not the smoother of 1.1.

$$y_t = \mu + \varepsilon_t + \theta_1\varepsilon_{t-1} + \dots + \theta_q\varepsilon_{t-q}$$

*Introduced:* [1.4](lessons/01-04-moving-averages-and-arma.md)

### Invertibility

The current shock can be worked out from past readings. For an MA(1): $|\theta| < 1$. Of the two values $\theta$ and $1/\theta$ that fit the same ACF, keep this one.

*Introduced:* [1.4](lessons/01-04-moving-averages-and-arma.md)

### ARMA

Lags of the series and lags of the shocks together.

$$y_t = c + \phi\,y_{t-1} + \varepsilon_t + \theta\,\varepsilon_{t-1}\qquad\text{ARMA}(1,1)$$

*Introduced:* [1.4](lessons/01-04-moving-averages-and-arma.md)

### Wold representation

Every stationary series (apart from a perfectly predictable part) is a weighted sum of present and past shocks. $\psi_j$ is what a unit shock still does after $j$ periods.

$$y_t = \mu + \sum_{j\ge0}\psi_j\varepsilon_{t-j}, \qquad \psi_0 = 1$$

*Introduced:* [1.4](lessons/01-04-moving-averages-and-arma.md)

### Information criteria

Misfit plus a price per coefficient; choose the smallest, on the same data points. AIC aims at forecasts and BIC at the true model.

$$\text{AIC} = T\ln\hat\sigma^2 + 2m, \qquad \text{BIC} = T\ln\hat\sigma^2 + m\ln T$$

*Introduced:* [1.5](lessons/01-05-fitting-and-checking-a-model.md)

### Ljung-Box test

Adds up what memory is left in the residuals. Compare with chi-squared with $K - p - q$ degrees of freedom; large means the model has missed something.

$$Q = T(T+2)\sum_{k=1}^K\frac{r_k^2}{T-k}$$

*Introduced:* [1.5](lessons/01-05-fitting-and-checking-a-model.md)

### Optimal forecast

For squared error, the average of what could happen given what you know.

$$\hat y_{T+h|T} = E[\,y_{T+h}\mid y_T, y_{T-1}, \dots]$$

*Introduced:* [2.1](lessons/02-01-the-best-forecast-and-how-wrong-it-will-be.md)

### Prediction interval

The forecast plus and minus 1.96 standard deviations of its error, if shocks are roughly normal.

$$\mathrm{Var}(h\text{-step error}) = \sigma^2\sum_{j=0}^{h-1}\psi_j^2$$

*Introduced:* [2.1](lessons/02-01-the-best-forecast-and-how-wrong-it-will-be.md)

### Trend-stationary

A line plus something stationary. Shocks fade and the series returns to the line.

$$y_t = a + bt + u_t$$

*Introduced:* [2.2](lessons/02-02-trends-and-differences.md)

### Random walk with drift

Last value, plus a constant, plus a shock that stays for good.

$$y_t = y_{t-1} + b + \varepsilon_t$$

*Introduced:* [2.2](lessons/02-02-trends-and-differences.md)

### Integrated series

I(1): becomes stationary when differenced once. Also said to have a *unit root*. I(0) means already stationary.

*Introduced:* [2.2](lessons/02-02-trends-and-differences.md)

### ARIMA

ARIMA($p$, $d$, $q$): difference $d$ times, and the result is an ARMA($p$, $q$).

*Introduced:* [2.2](lessons/02-02-trends-and-differences.md)

### Seasonal difference

Change on the same season last year. Together with the ordinary difference:

$$\Delta\Delta_{12}y_t = (y_t - y_{t-1}) - (y_{t-12} - y_{t-13})$$

*Introduced:* [2.3](lessons/02-03-seasons.md)

### Airline model

ARIMA(0,1,1)(0,1,1)$_{12}$. Compares with last month and last year at once. A unit surprise moves the level by $1 + \theta$ at once and the same month next year by a further $1 + \Theta$; the level then gains $(1+\theta)(1+\Theta)$ with every year.

$$\Delta\Delta_{12}y_t = \varepsilon_t + \theta\varepsilon_{t-1} + \Theta\varepsilon_{t-12} + \theta\Theta\varepsilon_{t-13}$$

*Introduced:* [2.3](lessons/02-03-seasons.md)

### Base effect

The part of a move in a year-on-year rate that comes from the month dropping out.

$$\Delta_{12}y_t - \Delta_{12}y_{t-1} = \Delta y_t - \Delta y_{t-12}$$

*Introduced:* [2.3](lessons/02-03-seasons.md)

### Exponential smoothing

New level = old level + a share of the surprise. The forecast is flat. It is optimal for an ARIMA(0,1,1) with $\theta = -(1 - \alpha)$.

$$\ell_t = \ell_{t-1} + \alpha(y_t - \ell_{t-1})$$

*Introduced:* [2.4](lessons/02-04-exponential-smoothing.md)

### Damped trend

Holt's method with a slope that fades by $\phi$ each period: some more growth, then level.

$$\hat y_{t+h|t} = \ell_t + (\phi + \dots + \phi^h)\,b_t \to \ell_t + \frac{\phi}{1-\phi}\,b_t$$

*Introduced:* [2.4](lessons/02-04-exponential-smoothing.md)

### Holt-Winters

Level, slope and a factor for each season, each updated by a share of the surprise.

*Introduced:* [2.4](lessons/02-04-exponential-smoothing.md)

### Rolling origin

Pretend to stand at each past date in turn, fit on what was known, forecast, store the error, and report by horizon.

*Introduced:* [2.5](lessons/02-05-testing-a-forecast-honestly.md)

### MASE

Mean absolute scaled error: your typical miss as a multiple of that of "same as last season" on the training data. Below 1 is good.

$$\text{MASE} = \frac{\text{average } |e| \text{ on the test}}{\text{average } |y_t - y_{t-s}| \text{ on the training data}}$$

*Introduced:* [2.5](lessons/02-05-testing-a-forecast-honestly.md)

### Diebold-Mariano test

A $t$-test on the difference of two methods' losses, allowing for overlap of $h$-step errors. Compare with $\pm1.96$.

$$\text{DM} = \frac{\bar d}{\sqrt{\hat\omega/n}}, \qquad \hat\omega = \hat\gamma_0 + 2\sum_{k=1}^{h-1}\hat\gamma_k$$

*Introduced:* [2.5](lessons/02-05-testing-a-forecast-honestly.md)

### Data leakage

Any use of the future in making a "past" forecast: shuffled cross-validation, revised data, smoothed signals, seasonal adjustment with later years.

*Introduced:* [2.5](lessons/02-05-testing-a-forecast-honestly.md)

### Pinball loss

The score for a quantile forecast. Too low costs $\tau$ per unit and too high costs $1 - \tau$; the true $\tau$-quantile minimizes it.

$$L_\tau(y,q) = \begin{cases}\tau\,(y - q) & \text{if } y \ge q\\ (1-\tau)(q - y) & \text{if } y < q\end{cases}$$

*Introduced:* [2.6](lessons/02-06-ranges-combinations-and-machine-learning.md)

### Calibration

Things given probability $p$ happen a share $p$ of the time. Necessary for a good forecast, and not sufficient.

*Introduced:* [2.6](lessons/02-06-ranges-combinations-and-machine-learning.md)

### Forecast combination

Averaging forecasts whose errors differ. Equal weights often beat estimated "optimal" ones.

*Introduced:* [2.6](lessons/02-06-ranges-combinations-and-machine-learning.md)

### Global model

One large model fitted to many series together.

*Introduced:* [2.6](lessons/02-06-ranges-combinations-and-machine-learning.md)

### Long-run variance

The variance that governs an average of dependent data.

$$\omega = \gamma_0 + 2\sum_{k\ge1}\gamma_k, \qquad \mathrm{Var}(\bar y) \approx \frac{\omega}{T}$$

*Introduced:* [3.1](lessons/03-01-regression-when-errors-remember.md)

### Newey-West

An estimate of the long-run variance with fading weights on $M$ lags. Standard errors built from it are called HAC.

$$\hat\omega = \hat\gamma_0 + 2\sum_{k=1}^M\left(1 - \frac{k}{M+1}\right)\hat\gamma_k$$

*Introduced:* [3.1](lessons/03-01-regression-when-errors-remember.md)

### Distributed lag

A regression in which $x$ acts now and later, often with a lag of $y$ as well (a dynamic regression).

$$y_t = c + \phi\,y_{t-1} + \beta_0x_t + \beta_1x_{t-1} + u_t$$

*Introduced:* [3.1](lessons/03-01-regression-when-errors-remember.md)

### Long-run multiplier

The total effect of a lasting one-unit rise in $x$, once everything has settled.

$$\frac{\beta_0 + \beta_1}{1 - \phi}$$

*Introduced:* [3.1](lessons/03-01-regression-when-errors-remember.md)

### Dickey-Fuller distribution

What the $t$-statistic on $y_{t-1}$ follows when there is a unit root. It lies mostly below zero, so use the [critical values](#critical-values) here and not $-1.65$.

$$\Delta y_t = c + \gamma y_{t-1} + \sum_i\delta_i\Delta y_{t-i} + \varepsilon_t, \qquad H_0: \gamma = 0$$

*Introduced:* [3.2](lessons/03-02-testing-for-a-unit-root.md)

### Spurious regression

Two unrelated wandering series that look strongly related. $R^2$ does not go to zero and $|t|$ grows with the sample.

*Introduced:* [3.3](lessons/03-03-spurious-regression-and-cointegration.md)

### Cointegration

Each series wanders, and one combination of them does not.

$$y_t, x_t \sim I(1), \qquad y_t - a - bx_t \sim I(0)$$

*Introduced:* [3.3](lessons/03-03-spurious-regression-and-cointegration.md)

### Engle-Granger test

Regress one on the other, then run a Dickey–Fuller test on the residuals with stricter critical values ($-3.34$ at 5 percent for two series).

*Introduced:* [3.3](lessons/03-03-spurious-regression-and-cointegration.md)

### Error-correction model

Today's change is part copying and part catching up.

$$\Delta y_t = \beta_0\Delta x_t + \lambda(y_{t-1} - a - bx_{t-1}) + \varepsilon_t$$

*Introduced:* [3.4](lessons/03-04-error-correction.md)

### Speed of adjustment

The share $|\lambda|$ of last period's gap closed each period. Half-life of the gap: $\ln0.5/\ln(1 + \lambda)$.

*Introduced:* [3.4](lessons/03-04-error-correction.md)

### Weak exogeneity

The variable that does not respond to the gap: it leads, and the other follows.

*Introduced:* [3.4](lessons/03-04-error-correction.md)

### Chow test

Is the average (or a regression) different before and after a date *fixed in advance*?

$$F = \frac{(\bar y_1 - \bar y_2)^2}{s^2(1/T_1 + 1/T_2)}$$

*Introduced:* [3.5](lessons/03-05-breaks.md)

### Sup-F test

The largest break statistic over all dates in the middle 70 percent of the sample. Compare it with 8.85 and not with 3.84.

*Introduced:* [3.5](lessons/03-05-breaks.md)

### Local level model

A level that wanders, seen through noise.

$$y_t = \mu_t + \varepsilon_t, \qquad \mu_{t+1} = \mu_t + \eta_t$$

*Introduced:* [4.1](lessons/04-01-signal-and-noise.md)

### Signal-to-noise ratio

How fast the level moves compared with how noisy the readings are. It fixes how much to believe the latest reading.

$$q = \sigma_\eta^2/\sigma_\varepsilon^2$$

*Introduced:* [4.1](lessons/04-01-signal-and-noise.md)

### State-space model

A hidden state that moves by a rule, and a reading that is a noisy combination of its parts.

*Introduced:* [4.1](lessons/04-01-signal-and-noise.md)

### Kalman filter

Move toward each reading by your own share of the doubt. Full recursion: [filter steps](#kalman-filter-steps).

*Introduced:* [4.2](lessons/04-02-the-kalman-filter.md)

### Steady-state gain

What $K_t$ settles to. It is the best $\alpha$ for exponential smoothing.

$$K = \frac{-q + \sqrt{q^2 + 4q}}2$$

*Introduced:* [4.2](lessons/04-02-the-kalman-filter.md)

### Innovation

The surprise $v_t = y_t - a_t$. Divided by $\sqrt{F_t}$ it should be white noise with variance 1.

*Introduced:* [4.2](lessons/04-02-the-kalman-filter.md)

### Smoothing

Estimating a past state with the data that came later as well. *Filtering* uses data up to the date; *prediction* looks ahead.

*Introduced:* [4.3](lessons/04-03-filling-gaps-and-splitting-trend-from-cycle.md)

### Missing data

Skip the update: the estimate stays, and its variance grows by $\sigma_\eta^2$. For a random walk seen exactly at the two ends of a gap of $n$ steps, the variance $j$ steps in is

$$\sigma_\eta^2\,\frac{j(n-j)}n$$

*Introduced:* [4.3](lessons/04-03-filling-gaps-and-splitting-trend-from-cycle.md)

### Hodrick-Prescott filter

A smooth trend that stays near the data and pays $\lambda$ for changing its slope; 1,600 is usual for quarterly data. Unreliable at the last dates.

*Introduced:* [4.3](lessons/04-03-filling-gaps-and-splitting-trend-from-cycle.md)

### Markov-switching model

The mean depends on a hidden state that tends to persist.

$$y_t = \mu_{s_t} + \varepsilon_t$$

*Introduced:* [4.4](lessons/04-04-regimes.md)

### Expected duration

How long a state lasts on average if it is kept with probability $p$ each period: $1/(1-p)$.

*Introduced:* [4.4](lessons/04-04-regimes.md)

### Filtered probability

The probability of a state given data up to now: [Bayes' rule](#regime-filter), starting from the prediction.

*Introduced:* [4.4](lessons/04-04-regimes.md)

### Log return

A price change in logs times 100. Close to the percentage change when small.

*Introduced:* [5.1](lessons/05-01-volatility-comes-in-clusters.md)

### GARCH

Tomorrow's variance is a constant, plus a share of today's squared return, plus a share of today's variance. With $\beta = 0$ it is ARCH(1).

$$\sigma_{t+1}^2 = \omega + \alpha r_t^2 + \beta\sigma_t^2$$

*Introduced:* [5.1](lessons/05-01-volatility-comes-in-clusters.md)

### Volatility persistence

$\alpha + \beta$. Below 1, variance returns to $V = \omega/(1 - \alpha - \beta)$, with half-life $\ln0.5/\ln(\alpha + \beta)$.

*Introduced:* [5.1](lessons/05-01-volatility-comes-in-clusters.md)

### Square-root-of-time rule

An $h$-period standard deviation is $\sqrt h$ times the one-period figure. It needs uncorrelated returns and constant volatility.

*Introduced:* [5.1](lessons/05-01-volatility-comes-in-clusters.md), [5.2](lessons/05-02-measuring-risk.md)

### Value at risk

The loss exceeded with probability $1 - c$. It is where the bad tail begins, not the worst case.

$$P(L > \text{VaR}_c) = 1 - c$$

*Introduced:* [5.2](lessons/05-02-measuring-risk.md)

### Expected shortfall

The average loss on the days beyond value at risk.

$$\text{ES}_c = E[L \mid L > \text{VaR}_c]$$

*Introduced:* [5.2](lessons/05-02-measuring-risk.md)

### Backtesting

Counting how often a risk limit was broken. The number should fit the promised rate and the dates should be scattered.

*Introduced:* [5.2](lessons/05-02-measuring-risk.md)

### Spectrum

How much of the variance comes from waves of each frequency. Its average is the variance.

$$f(\omega) = \gamma_0 + 2\sum_{k\ge1}\gamma_k\cos(\omega k)$$

*Introduced:* [5.3](lessons/05-03-cycles-and-the-spectrum.md)

### Red noise

A series with memory and no cycle. Its slow waves are the largest, so a cycle has to stand out above *it*.

*Introduced:* [5.3](lessons/05-03-cycles-and-the-spectrum.md)

### Periodogram

The variance found at each frequency that fits the sample. A single bar is its true height times a random factor $E$, with $P(E > x) = e^{-x}$; more data give more bars and not steadier ones.

*Introduced:* [5.3](lessons/05-03-cycles-and-the-spectrum.md)

### Filter gain

The factor by which a filter multiplies a wave of a given frequency. See [gains](#filter-gains).

*Introduced:* [5.3](lessons/05-03-cycles-and-the-spectrum.md)

### Vector autoregression

Each series depends on the past of all of them.

$$\mathbf y_t = \mathbf c + A\mathbf y_{t-1} + \boldsymbol\varepsilon_t$$

*Introduced:* [6.1](lessons/06-01-vector-autoregressions.md)

### Companion form

A VAR with $p$ lags written as a VAR(1) in a longer column. For two lags:

$$\begin{pmatrix}\mathbf y_t\\ \mathbf y_{t-1}\end{pmatrix} = \begin{pmatrix}\mathbf c\\ \mathbf 0\end{pmatrix} + \begin{pmatrix}A_1 & A_2\\ I & 0\end{pmatrix}\begin{pmatrix}\mathbf y_{t-1}\\ \mathbf y_{t-2}\end{pmatrix} + \begin{pmatrix}\boldsymbol\varepsilon_t\\ \mathbf 0\end{pmatrix}$$

*Introduced:* [6.1](lessons/06-01-vector-autoregressions.md)

### Granger causality

The past of $j$ helps to predict $i$ once the past of everything else in the system is known. It is about prediction and not about cause.

*Introduced:* [6.1](lessons/06-01-vector-autoregressions.md)

### Structural shock

One of the separate events behind the errors of a VAR. The errors are mixtures of them.

$$\boldsymbol\varepsilon_t = B\mathbf u_t, \qquad \Sigma = BB^{\mathsf T}$$

*Introduced:* [6.2](lessons/06-02-shocks-and-impulse-responses.md)

### Impulse response

What one shock does to each variable, period by period. In a VAR(1), $A^h\mathbf b_j$.

*Introduced:* [6.2](lessons/06-02-shocks-and-impulse-responses.md)

### Recursive ordering

Assume a queue: each variable may react at once to those before it and only later to those behind it. $B$ is then lower triangular.

*Introduced:* [6.2](lessons/06-02-shocks-and-impulse-responses.md)

### External instrument

A variable related to the shock you want and to no other. Its covariances with the VAR errors give that shock's column of $B$ up to scale.

*Introduced:* [6.2](lessons/06-02-shocks-and-impulse-responses.md)

### Price puzzle

Inflation that seems to *rise* after a surprise rate rise. Usual reading: the bank saw inflation coming and the model did not.

*Introduced:* [6.2](lessons/06-02-shocks-and-impulse-responses.md)

### Local projection

One regression per horizon: how different is $y$ after $h$ periods when the shock was one unit larger?

$$y_{t+h} = a_h + \beta_hu_t + \text{controls}_t + e_{t+h}$$

*Introduced:* [6.3](lessons/06-03-local-projections.md)

### State-dependent response

Separate coefficients $\beta_h$ for, say, slumps and booms, with the state measured before the shock.

*Introduced:* [6.3](lessons/06-03-local-projections.md)

### Interrupted time series

One series, one event, and the gap between what happened and what the past predicted.

*Introduced:* [6.4](lessons/06-04-did-it-work.md)

### Counterfactual forecast

The forecast made from data up to the event, standing in for what would have happened.

$$\hat\tau_t = y_t - \hat y_{t|T_0}$$

*Introduced:* [6.4](lessons/06-04-did-it-work.md)

### Control series

A series that shares the other changes and is out of reach of the event.

*Introduced:* [6.4](lessons/06-04-did-it-work.md)

### Placebo dates

The same estimate at dates when nothing happened. If $k$ of $m$ are at least as large as the real one, $p \approx (k+1)/(m+1)$.

*Introduced:* [6.4](lessons/06-04-did-it-work.md)

### Workflow

Know the series; plot; make stationary; fit; check the residuals; race it on unseen data; question the cause.

*Introduced:* [6.5](lessons/06-05-reading-a-series-from-start-to-finish.md)

### Smallest detectable effect

The size you could have seen: about 2.8 standard errors, for 80 percent power at the 5 percent level.

*Introduced:* [6.5](lessons/06-05-reading-a-series-from-start-to-finish.md)

## Formulas and rules

### Which tool for which question

| You want to know | Use | Lesson |
|---|---|---|
| Is it rising now, or did it rise last winter? | month-on-month and annualized rates beside year-on-year | [1.1](lessons/01-01-whats-in-a-series.md) |
| How much is this average worth? | effective sample size | [1.2](lessons/01-02-autocorrelation-and-stationarity.md) |
| What model does this memory suggest? | ACF and PACF signatures, then AIC and Ljung–Box | [1.4](lessons/01-04-moving-averages-and-arma.md), [1.5](lessons/01-05-fitting-and-checking-a-model.md) |
| How wide should the range be? | $\psi$ weights | [2.1](lessons/02-01-the-best-forecast-and-how-wrong-it-will-be.md) |
| Line or random walk? | what a shock does; ADF and KPSS | [2.2](lessons/02-02-trends-and-differences.md), [3.2](lessons/03-02-testing-for-a-unit-root.md) |
| A monthly series with a season | airline model or Holt–Winters | [2.3](lessons/02-03-seasons.md), [2.4](lessons/02-04-exponential-smoothing.md) |
| Is my method any good? | rolling origin, MASE, Diebold–Mariano | [2.5](lessons/02-05-testing-a-forecast-honestly.md) |
| How much to stock, or how to score a range | quantile, pinball loss | [2.6](lessons/02-06-ranges-combinations-and-machine-learning.md) |
| Is this effect significant, with dependent errors? | Newey–West | [3.1](lessons/03-01-regression-when-errors-remember.md) |
| Are two trending series really related? | Engle–Granger, then error correction | [3.3](lessons/03-03-spurious-regression-and-cointegration.md), [3.4](lessons/03-04-error-correction.md) |
| Did something change, and when? | Chow if the date is known, sup-F if not | [3.5](lessons/03-05-breaks.md) |
| What is the true level under the noise? | Kalman filter; smoother for the past | [4.2](lessons/04-02-the-kalman-filter.md), [4.3](lessons/04-03-filling-gaps-and-splitting-trend-from-cycle.md) |
| Which regime are we in? | regime filter | [4.4](lessons/04-04-regimes.md) |
| How wild will tomorrow be? What could we lose? | GARCH; VaR and expected shortfall | [5.1](lessons/05-01-volatility-comes-in-clusters.md), [5.2](lessons/05-02-measuring-risk.md) |
| Is there a cycle? | periodogram against red noise | [5.3](lessons/05-03-cycles-and-the-spectrum.md) |
| How do several series feed each other? | VAR, impulse responses | [6.1](lessons/06-01-vector-autoregressions.md), [6.2](lessons/06-02-shocks-and-impulse-responses.md) |
| What does a shock do after $h$ periods? | local projection | [6.3](lessons/06-03-local-projections.md) |
| Did the policy work? | counterfactual forecast, control series, placebo dates | [6.4](lessons/06-04-did-it-work.md) |

### Signatures

| | ACF | PACF |
|---|---|---|
| White noise | nothing | nothing |
| AR($p$) | fades | stops after $p$ |
| MA($q$) | stops after $q$ | fades |
| ARMA | fades | fades |
| Trend or random walk | stays near 1 | one bar near 1 |
| Season | bars at 12, 24, … | |
| Differenced once too often | $\rho_1$ near $-0.5$, if what was left was close to white noise | |

*From* [1.2](lessons/01-02-autocorrelation-and-stationarity.md), [1.3](lessons/01-03-autoregressions.md), [1.4](lessons/01-04-moving-averages-and-arma.md), [2.2](lessons/02-02-trends-and-differences.md)

### Moments of the basic models

| Model | Variance | $\rho_1$ | $\rho_k$ |
|---|---|---|---|
| AR(1) | $\dfrac{\sigma^2}{1-\phi^2}$ | $\phi$ | $\phi^k$ |
| MA(1) | $(1+\theta^2)\sigma^2$ | $\dfrac\theta{1+\theta^2}$ | $0$ |

The changes $\Delta y_t$ of an ARIMA(0,1,1) follow the MA(1) row.

For an ARMA(1,1), with $\rho_k = \phi\rho_{k-1}$ after the first:

$$\gamma_0 = \sigma^2\left(1 + \frac{(\phi+\theta)^2}{1-\phi^2}\right), \qquad \rho_1 = \frac{(1+\phi\theta)(\phi+\theta)}{1+2\phi\theta+\theta^2}$$

Mean of an AR(1) or ARMA(1,1): $c/(1-\phi)$. Standard error of $\hat\phi$ in an AR(1): $\sqrt{(1-\phi^2)/T}$. White-noise band for $r_k$: $\pm1.96/\sqrt T$.

*From* [1.3](lessons/01-03-autoregressions.md), [1.4](lessons/01-04-moving-averages-and-arma.md), [1.5](lessons/01-05-fitting-and-checking-a-model.md), [2.4](lessons/02-04-exponential-smoothing.md)

### Cycle from complex roots

An AR(2) with $\phi_1^2 + 4\phi_2 < 0$ swings, shrinking by $\sqrt{-\phi_2}$ a period:

$$\text{period} = \frac{2\pi}{\arccos\left(\dfrac{\phi_1}{2\sqrt{-\phi_2}}\right)}$$

*From* [1.3](lessons/01-03-autoregressions.md)

### Forecasts and their error variance

| Model | Forecast $h$ ahead | Variance of the error |
|---|---|---|
| Any, with weights $\psi_j$ | conditional mean | $\sigma^2\sum_{j=0}^{h-1}\psi_j^2$ |
| AR(1) | $\mu + \phi^h(y_T - \mu)$ | $\sigma^2\dfrac{1-\phi^{2h}}{1-\phi^2}$ |
| Trend-stationary | the line, plus the forecast of $u$ | levels off at $\mathrm{Var}(u)$ |
| Random walk with drift | $y_T + bh$ | $\sigma^2h$ |
| Simple smoothing | $\ell_T$ | $\sigma^2[1 + (h-1)\alpha^2]$ |
| Holt | $\ell_T + hb_T$ | grows faster |

Share of variance that an AR(1) can predict: $\phi^{2h}$.

One month ahead with the airline model:

$$\begin{aligned} \hat y_{T+1|T} ={}& y_T + (y_{T-11} - y_{T-12}) \\ &+ \theta\varepsilon_T + \Theta\varepsilon_{T-11} + \theta\Theta\varepsilon_{T-12} \end{aligned}$$

*From* [2.1](lessons/02-01-the-best-forecast-and-how-wrong-it-will-be.md), [2.2](lessons/02-02-trends-and-differences.md), [2.3](lessons/02-03-seasons.md), [2.4](lessons/02-04-exponential-smoothing.md)

### Smoothing with a slope

$$\begin{aligned} e_t &= y_t - (\ell_{t-1} + b_{t-1}) \\ \ell_t &= \ell_{t-1} + b_{t-1} + \alpha e_t \\ b_t &= b_{t-1} + \alpha\beta e_t \end{aligned}$$

Average age of the information in a simple smooth: $(1-\alpha)/\alpha$ periods. On a steady slope $b$, simple smoothing lags by $b/\alpha$.

*From* [2.4](lessons/02-04-exponential-smoothing.md)

### Costs and quantiles

Stock the quantile $\tau = c_u/(c_u + c_o)$, with $c_u$ the cost of a unit short and $c_o$ of a unit over.

*From* [2.6](lessons/02-06-ranges-combinations-and-machine-learning.md)

### Best weights for two forecasts

With $w$ on A, error variances $\sigma_A^2$, $\sigma_B^2$ and correlation $\rho$:

$$w^* = \frac{\sigma_B^2 - \rho\sigma_A\sigma_B}{\sigma_A^2 + \sigma_B^2 - 2\rho\sigma_A\sigma_B}$$

With independent errors, weight each by the inverse of its variance.

*From* [2.6](lessons/02-06-ranges-combinations-and-machine-learning.md), [4.2](lessons/04-02-the-kalman-filter.md)

### Growth rates

| Rate | In logs | Note |
|---|---|---|
| month on month | $\ln y_t - \ln y_{t-1}$ | needs seasonal adjustment |
| annualized | the same, times 12 (or 4 for quarters) | jumpy |
| year on year | $\ln y_t - \ln y_{t-12}$ = sum of the last 12 monthly changes | steady and late |

A log change $x$ is a percentage change of $100(e^x - 1)$.

*From* [1.1](lessons/01-01-whats-in-a-series.md)

### Inflation of a standard error

| Situation | Multiply the usual variance by |
|---|---|
| Mean of an AR(1) | $\dfrac{1+\phi}{1-\phi}$ |
| Regression, $x$ and $u$ both AR(1) | $\dfrac{1+\phi_x\phi_u}{1-\phi_x\phi_u}$ |

Take the square root for the standard error. If either $x$ or $u$ is white noise, the factor is 1.

*From* [1.2](lessons/01-02-autocorrelation-and-stationarity.md), [3.1](lessons/03-01-regression-when-errors-remember.md)

### Critical values

5 percent level, large samples.

| Test | Reject if |
|---|---|
| Ordinary $t$, Diebold–Mariano | beyond $\pm1.96$ |
| Chow, one coefficient, date fixed in advance | above 3.84 |
| Sup-F, one coefficient, middle 70 percent | above 8.85 (8.68 in newer tables) |
| Kupiec test of a VaR | above 3.84 |
| Dickey–Fuller, nothing included | below $-1.95$ |
| Dickey–Fuller, constant | below $-2.86$ ($-2.89$ with 100 readings) |
| Dickey–Fuller, constant and trend | below $-3.41$ ($-3.45$ with 100 readings) |
| Engle–Granger, two series and a constant | below $-3.34$ |

Chi-squared, 5 percent: 3.84, 5.99, 7.81, 9.49, 11.07 for 1 to 5 degrees of freedom; 18.3 for 10; 33.9 for 22.

*From* [1.5](lessons/01-05-fitting-and-checking-a-model.md), [2.5](lessons/02-05-testing-a-forecast-honestly.md), [3.2](lessons/03-02-testing-for-a-unit-root.md), [3.3](lessons/03-03-spurious-regression-and-cointegration.md), [3.5](lessons/03-05-breaks.md), [5.2](lessons/05-02-measuring-risk.md)

### Reading ADF and KPSS together

| | KPSS does not reject | KPSS rejects |
|---|---|---|
| **ADF rejects** | stationary | something else is wrong, perhaps a break |
| **ADF does not reject** | the data cannot tell | unit root |

*From* [3.2](lessons/03-02-testing-for-a-unit-root.md)

### Kalman filter steps

For the local level model, starting each step from $a_t$ and $P_t$:

$$\begin{aligned} v_t &= y_t - a_t \\ F_t &= P_t + \sigma_\varepsilon^2 \\ K_t &= P_t/F_t \\ a_{t+1} &= a_t + K_tv_t \\ P_{t+1} &= P_t(1 - K_t) + \sigma_\eta^2 \end{aligned}$$

Missing reading: $a_{t+1} = a_t$ and $P_{t+1} = P_t + \sigma_\eta^2$. Estimating $q$ from changes: $\mathrm{Cov}(\Delta y_t, \Delta y_{t-1}) = -\sigma_\varepsilon^2$ and $\rho_1 = -1/(2+q)$.

*From* [4.1](lessons/04-01-signal-and-noise.md), [4.2](lessons/04-02-the-kalman-filter.md), [4.3](lessons/04-03-filling-gaps-and-splitting-trend-from-cycle.md)

### Regime filter

$$\pi_{t|t} = \frac{\pi_tf_1(y_t)}{\pi_tf_1(y_t) + (1-\pi_t)f_0(y_t)}$$

$$\pi_{t+1} = r\pi_{t|t} + (1-p)(1-\pi_{t|t})$$

Long-run share of time in state 1: $\dfrac{1-p}{(1-p)+(1-r)}$.

*From* [4.4](lessons/04-04-regimes.md)

### Volatility forecasts

$$E_t[\sigma_{t+h}^2] = V + (\alpha+\beta)^{h-1}(\sigma_{t+1}^2 - V)$$

$$V = \frac\omega{1-\alpha-\beta}$$

Variance of an $h$-day return: the sum of the $h$ daily forecasts.

*From* [5.1](lessons/05-01-volatility-comes-in-clusters.md)

### Risk multiples

Multiply by $\sigma_{t+1}$.

| Shocks | VaR 99% | ES 97.5% |
|---|---|---|
| Normal | 2.33 | 2.34 |
| $t$ with 4 degrees of freedom, scaled to variance 1 | 2.65 | 2.82 |

Kupiec's test for $x$ breaches in $n$ days, with $\hat p = x/n$:

$$LR = -2\ln\frac{(0.99)^{n-x}(0.01)^x}{(1-\hat p)^{n-x}\hat p^{\,x}}$$

Regulators, 250 days at 99 percent: 0 to 4 green, 5 to 9 yellow, 10 or more red.

*From* [5.2](lessons/05-02-measuring-risk.md)

### Spectra of simple models

| Model | $f(\omega)$ |
|---|---|
| White noise | $\sigma^2$ |
| AR(1) | $\dfrac{\sigma^2}{1+\phi^2-2\phi\cos\omega}$ |
| MA(1) | $\sigma^2(1+\theta^2+2\theta\cos\omega)$ |

Period $p$ and frequency: $\omega = 2\pi/p$. The chance that the tallest of $n$ bars exceeds its expected height by a factor $x$ through luck is about $ne^{-x}$.

*From* [5.3](lessons/05-03-cycles-and-the-spectrum.md)

### Filter gains

| Operation | Gain at $\omega$ |
|---|---|
| first difference | $2\lvert\sin(\omega/2)\rvert$ |
| difference over $s$ periods | $2\lvert\sin(s\omega/2)\rvert$ |
| average of $m$ neighbors | $\left\lvert\dfrac{\sin(m\omega/2)}{m\sin(\omega/2)}\right\rvert$ |

At a period of $p$, $\omega/2 = \pi/p$. Two operations in a row: multiply the gains.

*From* [5.3](lessons/05-03-cycles-and-the-spectrum.md)

### VAR arithmetic

- Stable if every eigenvalue of $A$ (or of the companion matrix) is smaller than 1 in size.
- Coefficients: $k(kp+1)$, which is $kp + 1$ per equation.
- Response after $h$ periods to a push $\mathbf v$: $A^h\mathbf v$.
- Equations missing for $B$: $k(k-1)/2$.

For two variables, with variable 1 first:

$$b_{11} = \sqrt{\Sigma_{11}}, \quad b_{21} = \frac{\Sigma_{21}}{b_{11}}, \quad b_{22} = \sqrt{\Sigma_{22} - b_{21}^2}$$

and $b_{12} = 0$.

*From* [6.1](lessons/06-01-vector-autoregressions.md), [6.2](lessons/06-02-shocks-and-impulse-responses.md)

### VAR or local projection

| | VAR | Local projection |
|---|---|---|
| Uses for horizon $h$ | the one-step matrix, $h$ times | the data at distance $h$ |
| If the lags are too few | biased, more so at long horizons | much less biased |
| Sampling error | smaller | larger, and jagged |
| Standard errors | bootstrap or delta method | Newey–West with at least $h$ lags |

*From* [6.3](lessons/06-03-local-projections.md)

### Numbers worth knowing

All computed for this course from data fetched on 24 December 2026, unless marked.

| Quantity | Value | Lesson |
|---|---|---|
| GARCH(1,1) for the S&P 500, Dec 2016 to Dec 2026 | $\omega = 0.035$, $\alpha = 0.164$, $\beta = 0.811$; half-life 27 trading days | [5.1](lessons/05-01-volatility-comes-in-clusters.md) |
| Daily standard deviation of the S&P 500, same period | 1.16 percent | [5.1](lessons/05-01-volatility-comes-in-clusters.md) |
| Airline passengers 1949–1960 | $\theta = -0.40$, $\Theta = -0.56$, $\sigma = 0.037$ in logs | [2.3](lessons/02-03-seasons.md) |
| Carbon dioxide at Mauna Loa, Nov 2026 | 429.2 ppm; forecast average for 2027, 432.2 ± 1.0 | [6.5](lessons/06-05-reading-a-series-from-start-to-finish.md) |
| Sunspot cycle, 1700–1988 | 11.1 years | [5.3](lessons/05-03-cycles-and-the-spectrum.md) |
| US recessions, two-state model, 1947–2019 | last 3.2 quarters; 14 percent of the time | [4.4](lessons/04-04-regimes.md) |
| British seat-belt law, 1983 | front-seat casualties down 27 to 29 percent; rear seat no change | [6.4](lessons/06-04-did-it-work.md) |

## Assumed, not taught here

| Fact | Where it's taught |
|---|---|
| Mean, variance, covariance, the normal distribution, $\pm1.96$ | [`prob-stat-refresher` 2.1](../prob-stat-refresher/lessons/02-01-expectation-variance-moments.md), [`prob-stat-refresher` 2.3](../prob-stat-refresher/lessons/02-03-continuous-distributions.md), [`prob-stat-refresher` 3.1](../prob-stat-refresher/lessons/03-01-joint-distributions-covariance.md) |
| Bayes' rule | [`prob-stat-refresher` 1.2](../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md) |
| Hypothesis tests, $p$-values, power | [`prob-stat-refresher` 4.3](../prob-stat-refresher/lessons/04-03-hypothesis-testing.md) |
| Maximum likelihood | [`prob-stat-refresher` 4.1](../prob-stat-refresher/lessons/04-01-estimation-and-mle.md) |
| Least squares, $R^2$, standard errors, $F$-tests | [`econometrics` 1.3](../econometrics/lessons/01-03-ols-algebra-geometry-projection.md), [`econometrics` 2.3](../econometrics/lessons/02-03-hypothesis-tests-confidence-intervals.md) |
| Binomial and Poisson counts (5.2, 6.4) | [`prob-stat-refresher` 2.2](../prob-stat-refresher/lessons/02-02-discrete-distributions.md) |
| Matrix products, inverse and eigenvalues of a 2×2 matrix | [eigenvalues](../linalg-refresher/reference.md#eigenvector-and-eigenvalue) |
| Logs, exponentials and geometric series | [geometric series](../calc-refresher/reference.md#convergence-benchmarks) |
| Complex roots of a quadratic, and the angle of a complex number (1.3, 1.4) | [complex numbers](../precalculus/reference.md#complex-numbers) |

## Pitfalls

### Reading a series

- "Up 3 percent on a year ago" does not mean rising now. It is the sum of the last twelve monthly changes. *([1.1](lessons/01-01-whats-in-a-series.md))*
- A seasonally adjusted number is an estimate, and it gets revised. Easter and trading days move. *([1.1](lessons/01-01-whats-in-a-series.md), [2.3](lessons/02-03-seasons.md))*
- A falling year-on-year rate may only mean that a big month dropped out. *([2.3](lessons/02-03-seasons.md))*
- A slowly fading ACF may mean a trend and not a long memory. *([1.2](lessons/01-02-autocorrelation-and-stationarity.md))*
- Zero autocorrelation is not independence. *([1.2](lessons/01-02-autocorrelation-and-stationarity.md), [5.1](lessons/05-01-volatility-comes-in-clusters.md))*
- More frequent readings do not add information about slow things. Years do. *([1.2](lessons/01-02-autocorrelation-and-stationarity.md), [3.2](lessons/03-02-testing-for-a-unit-root.md))*

### Building a model

- A high $p$-value for leftover memory does not prove the model. *([1.5](lessons/01-05-fitting-and-checking-a-model.md))*
- The $t$-statistics of a model chosen from many are flattering. *([1.5](lessons/01-05-fitting-and-checking-a-model.md))*
- Differencing twice "to be safe" can leave $\rho_1$ near $-0.5$ and throws away a real trend line. *([1.4](lessons/01-04-moving-averages-and-arma.md), [2.2](lessons/02-02-trends-and-differences.md))*
- A cycle in the data does not need a cycle in the cause. Shocks and momentum, or your own averaging, make waves. *([1.3](lessons/01-03-autoregressions.md), [5.3](lessons/05-03-cycles-and-the-spectrum.md))*
- Any one series cut out of a linear system looks like an ARMA. A good fit does not reveal the system. *([6.1](lessons/06-01-vector-autoregressions.md))*

### Forecasting

- A good forecast is smoother than the data. *([2.1](lessons/02-01-the-best-forecast-and-how-wrong-it-will-be.md))*
- "95 percent" ranges usually cover less, because they ignore estimation error, breaks and fat tails. *([2.1](lessons/02-01-the-best-forecast-and-how-wrong-it-will-be.md), [5.2](lessons/05-02-measuring-risk.md))*
- An undamped trend extended for years is the classic terrible forecast. *([2.4](lessons/02-04-exponential-smoothing.md))*
- Always report the naive method next to yours. *([2.5](lessons/02-05-testing-a-forecast-honestly.md), [6.5](lessons/06-05-reading-a-series-from-start-to-finish.md))*
- Do not test on revised data, shuffled folds or smoothed signals: all use the future. *([2.5](lessons/02-05-testing-a-forecast-honestly.md), [4.3](lessons/04-03-filling-gaps-and-splitting-trend-from-cycle.md))*
- The best forecast and the best decision differ when errors cost different amounts in the two directions. *([2.6](lessons/02-06-ranges-combinations-and-machine-learning.md))*
- Filters judge the latest point worst, and that is the point you care about. *([4.3](lessons/04-03-filling-gaps-and-splitting-trend-from-cycle.md))*

### Trends and relations

- Not rejecting a unit root does not prove one. *([3.2](lessons/03-02-testing-for-a-unit-root.md))*
- A single break can pass for a unit root, and a break found by looking needs 8.85 and not 3.84. *([3.5](lessons/03-05-breaks.md))*
- Two trending series always look related. Test the residual. *([3.3](lessons/03-03-spurious-regression-and-cointegration.md))*
- Hunting through many pairs for cointegration will find some by luck. *([3.3](lessons/03-03-spurious-regression-and-cointegration.md))*
- For tied series, regressing changes on changes throws away the long run. *([3.4](lessons/03-04-error-correction.md))*
- Newey–West repairs the standard error and not a biased coefficient, and with strong memory it repairs only part. *([3.1](lessons/03-01-regression-when-errors-remember.md))*

### Hidden states and risk

- A filter given the wrong variances stays confident while being wrong. Watch the innovations. *([4.2](lessons/04-02-the-kalman-filter.md))*
- A regime model finds states, and you supply the names. *([4.4](lessons/04-04-regimes.md))*
- Predictable volatility tells you how wide the range is, not which end you will get. *([5.1](lessons/05-01-volatility-comes-in-clusters.md))*
- VaR is the least you lose on a bad day, not the most. *([5.2](lessons/05-02-measuring-risk.md))*
- $\sqrt{\text{time}}$ scaling fails when volatility is away from its average or returns rebound. *([5.1](lessons/05-01-volatility-comes-in-clusters.md), [5.2](lessons/05-02-measuring-risk.md))*

### Causes

- Granger causality is prediction. Barometers "cause" storms. *([6.1](lessons/06-01-vector-autoregressions.md))*
- Every ordering of a VAR fits the data equally well. The order is an assumption, and the error band does not include it. *([6.2](lessons/06-02-shocks-and-impulse-responses.md))*
- A response to a surprise is not a forecast of what a new rule would do. *([6.2](lessons/06-02-shocks-and-impulse-responses.md))*
- A local projection still needs a real shock, and its bumps are mostly noise. *([6.3](lessons/06-03-local-projections.md))*
- A policy adopted after a bad year will look good. *([6.4](lessons/06-04-did-it-work.md))*
- A control has to be out of reach of the policy. *([6.4](lessons/06-04-did-it-work.md))*
- "No significant change" means little until you know what change you could have seen. *([6.5](lessons/06-05-reading-a-series-from-start-to-finish.md))*
