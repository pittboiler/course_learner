# Time Series · Lesson 5.3: Cycles and the spectrum

> ⏱ ~15 min · Module 5: Volatility and cycles · Builds on: [1.3 Autoregressions](01-03-autoregressions.md), [1.4 Moving averages and ARMA](01-04-moving-averages-and-arma.md), [4.3 Filling gaps, and splitting trend from cycle](04-03-filling-gaps-and-splitting-trend-from-cycle.md) · Unlocks: [6.5 Reading a series from start to finish](06-05-reading-a-series-from-start-to-finish.md)

## Why this matters

In 1927 the statistician Eugen Slutsky took random digits from a government lottery, added them up ten at a time, and drew a graph. One stretch of it closely matched an index of British business cycles from 1855 to 1877. He had not discovered anything about the lottery. He had shown that adding up random numbers *produces* waves. Many cycles have been announced since then. This lesson has the tool for finding real ones and the test for the other kind.

## The idea

A chord on a piano is several notes at once, and a trained ear can name them. A series can be taken apart in the same way, into slow waves and fast ones, and we can ask how much of its variance each speed supplies. A series with a real rhythm has a spike at one speed. Pure noise has a little of everything.

A series with *memory* has more of the slow waves. This is true with no rhythm at all: values that resemble their neighbors make long swings. So a hump at the slow end of the picture means only "this has memory". A cycle must rise above what memory alone would give.

And every time we smooth or difference a series, we turn some speeds up and others down. Do it carelessly and you make your own cycle.

## The formal version

A wave with **period** $p$ (time per cycle) has **angular frequency** $\omega = 2\pi/p$, between 0 (never repeats) and $\pi$ (up, down, up, down). For a stationary series with autocovariances $\gamma_k$ the [**spectrum**](../reference.md#spectrum) is

$$\boxed{\ f(\omega) = \gamma_0 + 2\sum_{k=1}^{\infty}\gamma_k\cos(\omega k)\ }$$

*In words:* how much of the variance comes from waves of frequency $\omega$. The average of $f$ over all frequencies is $\gamma_0$. At $\omega = 0$ it is the long-run variance of [3.1](03-01-regression-when-errors-remember.md).

- White noise: $f(\omega) = \sigma^2$ at every frequency. That is why it is called white.
- AR(1): $f(\omega) = \dfrac{\sigma^2}{1 + \phi^2 - 2\phi\cos\omega}$. For $\phi > 0$ this is largest at zero and falls: [**red noise**](../reference.md#red-noise).
- AR(2) with complex roots: a hump near the frequency of its cycle.

**From data,** the [**periodogram**](../reference.md#periodogram) measures the variance at the $T/2$ frequencies that fit a whole number of cycles into the sample. Its bars are very noisy, and *more data does not make them less noisy*. It only gives more bars. If the true spectrum at some frequency is $f$, the bar is about $f$ times a random factor $E$ with $P(E > x) = e^{-x}$. So a bar three times its expected height happens 5 percent of the time.

**A filter's effect.** Replacing $y_t$ by a combination of its values multiplies each wave's size by the [**gain**](../reference.md#filter-gain) at its frequency:

| Operation | Gain | Effect |
|---|---|---|
| first difference | $2\lvert\sin(\omega/2)\rvert$ | kills slow waves, doubles the fastest |
| difference over $s$ periods | $2\lvert\sin(s\omega/2)\rvert$ | kills periods $s, s/2, s/3, \dots$ and trends |
| average of $m$ neighbors | $\left\lvert\dfrac{\sin(m\omega/2)}{m\sin(\omega/2)}\right\rvert$ | kills period $m$ and its fractions, keeps slow waves |

## Picture

![Periodogram of yearly sunspot numbers, 1700 to 1988. The tallest bar, 25 percent of the variance, is at 11.1 years, with other tall bars at 10 and 12 years. A dashed curve for a series with the same memory and no cycle lies near 1 percent there.](assets/05-03-fig1.svg)

## Worked examples

**Example 1.** An AR(1) with $\phi = 0.8$ and $\sigma = 1$. For the slowest waves, $f(0) = 1/(1 - 0.8)^2 = 25$. For the fastest, $f(\pi) = 1/1.8^2 = 0.31$. The slowest have 81 times the power of the fastest, and there is no cycle anywhere. On a chart this series shows convincing "long swings".

**Example 2 (why you'd care): is there a sunspot cycle?** The tallest bar holds 25 percent of the variance, at a period of 11.1 years. A red-noise series with the same first autocorrelation, 0.81, would be expected to put 0.8 percent there. The bar is 30 times too tall. By luck that has probability $e^{-30}$.

We did look at 144 bars and pick the tallest, so allow for that, as in [3.5](03-05-breaks.md). The chance that the tallest of 144 exceeds its expected height by a factor $x$ is about $144e^{-x}$, and that is 5 percent at $x = 8.0$. Thirty is far beyond it. The cycle is real. Its power is spread over neighboring bars, from 9 to 13 years, which hold 58 percent of the variance. That spread is the irregularity that [1.3](01-03-autoregressions.md) explained with shocks.

Ask any cycle announced in prices, output or wars to pass the same test before you believe it.

## Watch out

- **You might think** a smooth wave on a chart is evidence of a cycle. Slutsky's average of random digits was one too. Ask what was done to the data first.
- **You might think** Kuznets's 20-year swings in economic growth are established. He took five-year averages and then the change over ten years. That pair of operations nearly doubles waves of about 20 years and removes the short ones (P3). It would show a 20-year swing in random numbers.
- **You might think** a cycle found in 60 years of data with a period of 50 years means something. You have seen it once. Ask for several full cycles before calling it one.

## One-liner

> Memory makes slow swings, averaging makes waves, and only what stands far above both is a rhythm.

## Problems

**P1 (🟢)** (a) Find the gain of the first difference for periods of 2, 12 and 120 months. (b) What does this say about using monthly changes to study the business cycle? (c) What is the gain of the 12-month difference at a period of 12 months, and why is that useful?

**P2 (🟡)** A report on 200 quarters of GDP growth finds that the tallest bar of the periodogram is at 4.5 years and is 6 times as high as red noise predicts. It concludes that "the probability of this by chance is 0.25 percent". (a) Where does the number come from? (b) There are 100 bars. What is the chance that at least one is that tall? (c) How tall would the tallest have to be to be significant at 5 percent?

**P3 (🔴, optional)** Kuznets's operations: a 5-year moving average, and then the change over 10 years. (a) Write the gain of the two together at period $p$ (in years). (b) Evaluate it at 5, 10, 20, 60 and 200 years. (c) What would you see if you applied them to white noise? To yearly growth rates that have only a little memory?

<details>
<summary>Solutions</summary>

**P1.** (a) $2\sin(\pi/p)$: $2$, $0.52$ and $0.05$. (b) A monthly change wipes out 95 percent of the size of a ten-year wave and doubles month-to-month jitter. It is the wrong lens for slow movements. Use longer differences or a trend filter. (c) $2|\sin(\pi)| = 0$: it removes a fixed season completely, which is why [2.3](02-03-seasons.md) uses it.

**P2.** (a) $e^{-6} = 0.0025$, the probability for *one* bar chosen in advance. (b) $1 - (1 - 0.0025)^{100} = 22$ percent. (c) $100e^{-x} = 0.05$ gives $x = \ln2{,}000 = 7.6$.

**P3.** (a) $\left\lvert\dfrac{\sin(5\pi/p)}{5\sin(\pi/p)}\right\rvert\times2\left\lvert\sin(10\pi/p)\right\rvert$.

(b) Period 5: $0$. Period 10: $0.65\times0 = 0$. Period 20: $0.90\times2 = 1.81$. Period 60: $0.99\times1.0 = 0.99$. Period 200: $1.0\times0.31 = 0.31$.

(c) White noise has equal power everywhere, so after the operations most of what is left lies around 20 years: an average "cycle" of about that length, made by the filter. With slight memory the slow end gets more weight, and the picture is similar.

</details>

## Flashback

**From [5.2](05-02-measuring-risk.md):** A 95 percent one-day VaR is breached 20 times in 250 days. How many did it promise? How many standard deviations of the binomial count is it off?

<details>
<summary>Solution</summary>

$12.5$, with standard deviation $\sqrt{250\times0.05\times0.95} = 3.45$. It is $2.2$ standard deviations too many.

</details>

## Connections

- **Backward:** The spectrum holds the same information as the ACF of [1.2](01-02-autocorrelation-and-stationarity.md). It is that list, seen by frequency. The HP filter of [4.3](04-03-filling-gaps-and-splitting-trend-from-cycle.md) is another gain, one that keeps waves shorter than about ten years.
- **Forward:** [6.5](06-05-reading-a-series-from-start-to-finish.md) removes a real cycle, the seasons, and checks whether another is left.
- **Sideways:** This is the [power spectral density](../../communications/lessons/01-02-random-processes-and-psd.md) of engineering, computed with the [discrete-time Fourier transform](../../signals-systems/lessons/03-03-discrete-time-fourier-transform.md), and the gain is a filter's [frequency response](../../signals-systems/lessons/04-04-filter-design-basics.md). The search for cycles in climate uses the same red-noise test ([`climate-science` 3.4](../../climate-science/lessons/03-04-internal-variability-detection.md)).
