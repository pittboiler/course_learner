# Time Series · Lesson 3.5: Breaks

> ⏱ ~15 min · Module 3: Series that wander · Builds on: [3.2 Testing for a unit root](03-02-testing-for-a-unit-root.md), [2.4 Exponential smoothing](02-04-exponential-smoothing.md), [`prob-stat-refresher` 4.3](../../prob-stat-refresher/lessons/04-03-hypothesis-testing.md) · Unlocks: [4.4 Regimes](04-04-regimes.md), [6.4 Did it work?](06-04-did-it-work.md)

## Why this matters

Up to 1898 the Nile carried about 1,100 units of water a year past Aswan. From 1899 on it averaged 23 percent less, for the next seventy years. A single average for the whole century describes neither period. Most forecasting disasters are of this kind. The model was fine, the world changed, and nobody checked. But if you go looking for changes, you will always find some, so the search needs rules.

## The idea

If somebody names a date in advance, testing it is easy. Compare the average before with the average after.

Usually nobody does. You look at the plot, pick the date with the most striking drop and test *that* one. You have now tested every date and reported the best. A hundred coins, each tossed ten times, will include one that looks biased. The fair way is to compute the statistic for every date, take the largest, and compare it with what the largest would be if nothing had happened. That bar is much higher.

When a break is real it does two kinds of harm. It makes the series look as though it wanders, because it moved and never came back. And it leaves you with a choice of data: all of it, some from a world that is gone, or only the new part, which is short.

## The formal version

Let the mean be $\mu_1$ for the first $T_1$ readings and $\mu_2$ for the other $T_2$, with $T = T_1 + T_2$ and errors of variance $\sigma^2$, estimated by $s^2$ within the two parts. For a date fixed in advance, the [**Chow test**](../reference.md#chow-test) is

$$F = \frac{(\bar y_1 - \bar y_2)^2}{s^2\left(\dfrac{1}{T_1} + \dfrac{1}{T_2}\right)} .$$

*In words:* the squared difference between the two averages, in units of its own variance. Compare it with 3.84 in large samples (3.94 for $T = 100$). For a regression with several coefficients the idea is the same: fit the two parts separately and ask whether the fit improves by more than luck.

**Date unknown.** Compute $F$ for every date in the middle 70 percent of the sample and take the largest, the [**sup-F**](../reference.md#sup-f-test) statistic:

$$\boxed{\ \sup F = \max_{T_1} F(T_1), \qquad \text{5\% critical value } 8.85 \text{ (one coefficient)}\ }$$

*In words:* the best date must beat 8.85 and not 3.84. If you used 3.84 on the best date, you would "find" a break in about 35 percent of series of 100 readings that have none. The estimated date is the one with the largest $F$.

**Breaks and unit roots.** A stationary series with one jump in its mean looks persistent. In simulations of 100 readings of *white noise* with a jump of 3 standard deviations in the middle, the estimated $\phi$ averages 0.68, and an ADF test with two or more lags hardly ever rejects a unit root. Without the jump it nearly always does. So before concluding that shocks are permanent, ask whether one shock was.

**After a break, which data?** Say the change is $\delta = \mu_2 - \mu_1$. The mean squared error of an estimate of $\mu_2$ is

- using only the new data: $\sigma^2/T_2$ (noisy);
- using everything: $(T_1\delta/T)^2 + \sigma^2/T$ (biased).

## Picture

![The F statistic for a break in the Nile's mean flow, by candidate year from 1886 to 1956. It rises to 76 at 1899 and falls to near zero by 1945. A line at 8.85 marks the bar for an unknown date and one at 3.94 the bar for a known date.](assets/03-05-fig1.svg)

## Worked examples

**Example 1.** Fifty readings average 10.0 and the next fifty average 12.0. The variance within each part is 16. Then $F = 4/[16(0.02 + 0.02)] = 6.25$.

If the date was that of a law passed halfway through, and you chose it for that reason, $6.25 > 3.94$: there is evidence of a change. If you found the date by scanning the plot, $6.25 < 8.85$: there is not. The same number, from the same data, and a different conclusion, because in the second case you made a hundred tries.

**Example 2 (why you'd care): the Nile.** For 1871 to 1970 the largest $F$ is 75.9, with 1899 as the first year of the new regime. The average falls from 1,098 to 850, against a standard deviation within regimes of 128. No bar is high enough to dismiss that. The first Aswan dam was barely begun by then, so it cannot be the reason. Less rain upstream is one explanation, and a change in how the flow was measured is another. A break test gives a date and not a cause.

Look at the memory. For the whole century $r_1 = 0.50$, $r_2 = 0.39$ and $r_3 = 0.33$, a slow fade that calls for a persistent model. *Within* the two regimes $r_1 = 0.16$, inside the band. Nearly all of the "memory" was the one break. The smoothing model of [2.4](02-04-exponential-smoothing.md) with $\alpha = 0.25$ was built to chase a level that in fact moved once.

For a forecast made in 1920, the data before 1899 are useless. The bias from including them would be over 100, and the 22 newer years give a standard error of 27.

## Watch out

- **You might think** many dates pass the test, so there were many breaks. In the picture nearly every year from 1886 to 1930 passes. One large break makes all the dates near it look good. Find the largest, split there, and test each part again.
- **You might think** a break in the average is the only kind. Growth rates, volatility and the relation between two series break too. GDP growth became half as variable in 1984 ([1.5](01-05-fitting-and-checking-a-model.md)) while the fall in its average, from 3.5 to 2.7 percent a year, is too small to be sure of.
- **You might think** a break test protects forecasts. It finds a break only after enough new data have come in. At the moment of the break nothing can. Methods that adapt a little all the time ([2.4](02-04-exponential-smoothing.md)) are insurance, and so is averaging forecasts made from windows of different lengths.

## One-liner

> A date you chose for its looks must clear a higher bar, and one real break can pass for a lifetime of memory.

## Problems

**P1 (🟢)** Forty readings average 5.0 and the next sixty 6.2, with $s = 2$. Compute $F$. Is there a break if the date was known in advance? If it was found by searching?

**P2 (🟡)** A series with $\sigma = 1$ has 60 old readings and 15 since a break. You want the current mean. Compare the mean squared error of using everything with that of using only the new data, for a change of (a) $\delta = 1$ and (b) $\delta = 0.2$. (c) What does the second case say about the reflex "always drop the data before the break"?

**P3 (🔴, optional)** (a) Find the $\delta$ at which the two choices in P2 are equally good, in terms of $\sigma$, $T_1$ and $T_2$. (b) Show that this is where the Chow $F$, computed with the true values, equals 1. (c) A colleague uses the rule "split the sample only if the break is significant at 5 percent". In light of (b), is the rule too eager to split or too slow, if the goal is an accurate estimate of the current mean?

<details>
<summary>Solutions</summary>

**P1.** $F = 1.44/[4(0.025 + 0.01667)] = 1.44/0.1667 = 8.64$. Known date: yes. Searched: $8.64 < 8.85$, narrowly not.

**P2.** New data only: $1/15 = 0.067$. (a) Everything: bias $60/75\times1 = 0.8$, so $0.64 + 1/75 = 0.653$. Ten times worse. (b) Bias $0.16$: $0.0256 + 0.0133 = 0.039$. *Better* than the new data alone. (c) Slightly outdated data are still data. A small break costs less than the noise of a short sample.

**P3.** (a) Set $(T_1\delta/T)^2 + \sigma^2/T = \sigma^2/T_2$. Since $\frac{1}{T_2} - \frac1T = \frac{T_1}{T\,T_2}$, we get $\delta^2 = \sigma^2\frac{T}{T_1T_2} = \sigma^2\left(\frac{1}{T_1} + \frac{1}{T_2}\right)$.

(b) $F = \delta^2/[\sigma^2(1/T_1 + 1/T_2)] = 1$ exactly there.

(c) Too slow. Splitting pays once $F$ exceeds about 1, and the rule waits for 3.84. "Is there convincing evidence of a break?" and "will I estimate better if I allow for one?" are different questions with different bars. (In practice the true $F$ is unknown and the estimated one is noisy, which is an argument for averaging the two estimates.)

</details>

## Flashback

**From [3.4](03-04-error-correction.md):** A gap between two prices closes with $\lambda = -0.1$ a week. How long until only a quarter of it is left? What does $\lambda = -1$ mean?

<details>
<summary>Solution</summary>

Two half-lives: $2\ln0.5/\ln0.9 = 13.2$ weeks. With $\lambda = -1$ last week's gap is closed completely within one period.

</details>

## Connections

- **Backward:** [3.2](03-02-testing-for-a-unit-root.md) warned that both tests rejecting is a sign of a break. Here is why.
- **Forward:** [4.4](04-04-regimes.md) lets a series jump back and forth between regimes. [6.4](06-04-did-it-work.md) asks when a break that lines up with an event may be credited to it.
- **Sideways:** Testing the best of many candidates is the [multiple testing](../../econometrics/reference.md#multiple-testing-arithmetic) problem in another form. Policy changes that alter estimated relations are the subject of the [Lucas critique](../../macro-refresher/lessons/04-05-the-phillips-curve.md).
