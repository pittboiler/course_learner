# Time Series · Lesson 4.4: Regimes

> ⏱ ~15 min · Module 4: Hidden states · Builds on: [4.2 The Kalman filter](04-02-the-kalman-filter.md), [3.5 Breaks](03-05-breaks.md), [`prob-stat-refresher` 1.2](../../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md) · Unlocks: [5.1 Volatility comes in clusters](05-01-volatility-comes-in-clusters.md)

## Why this matters

The recession that began in December 2007 was announced by the official committee twelve months later. Nobody rings a bell when an economy, a disease or a market changes state. What you see is a run of slightly odd numbers, and the question is how odd they must be before you change your mind. That question has an exact answer once you say how the states differ and how often they change.

## The idea

Suppose a hidden switch has two positions. In "expansion" growth averages about 1 percent a quarter, in "recession" about minus half, with the same scatter around both. You see growth and never the switch.

One bad quarter could be bad luck in an expansion or a normal quarter in a recession. Two things decide. How well does the number fit each story? And how likely was each story to begin with? Recessions are rare, so one bad number is not enough. A second one is more convincing than the first, for two reasons. It is more evidence, and states *last*: if the switch did flip last quarter, it is probably still flipped.

## The formal version

Let $s_t$ be the hidden state, 0 (expansion) or 1 (recession), and let growth be

$$y_t = \mu_{s_t} + \varepsilon_t, \qquad \varepsilon_t \sim N(0, \sigma^2).$$

The state follows a Markov chain: from expansion it stays with probability $p$, and from recession it stays with probability $r$. This is the [**Markov-switching model**](../reference.md#markov-switching-model) of Hamilton (1989).

- **[Expected duration](../reference.md#expected-duration):** a state that ends each period with probability $1 - p$ lasts $1/(1 - p)$ periods on average.
- **Long-run share** of time in recession: $\dfrac{1 - p}{(1 - p) + (1 - r)}$.

**The filter.** Let $\pi_t$ be the probability of recession *before* seeing $y_t$, and let $f_0(y_t)$, $f_1(y_t)$ be the normal densities in the two states. Then

$$\boxed{\ \begin{aligned}\pi_{t|t} &= \frac{\pi_t\,f_1(y_t)}{\pi_t\,f_1(y_t) + (1 - \pi_t)\,f_0(y_t)}\\[6pt] \pi_{t+1} &= r\,\pi_{t|t} + (1 - p)(1 - \pi_{t|t})\end{aligned}\ }$$

*In words:* first [Bayes' rule](../../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md) with the new number, which gives the [**filtered probability**](../reference.md#filtered-probability) $\pi_{t|t}$. Then allow for the switch possibly flipping. Update and predict, as in [4.2](04-02-the-kalman-filter.md), with a probability in place of a mean and a variance.

The product of the denominators is the likelihood, used to estimate $\mu_0$, $\mu_1$, $\sigma$, $p$ and $r$.

**Fitted to US GDP growth**, 1947 to 2019, in percent a quarter:

| | Expansion | Recession |
|---|---|---|
| Average growth | 0.97 | $-0.42$ |
| Probability of staying | 0.949 | 0.685 |
| Expected duration | 20 quarters | 3.2 quarters |
| Long-run share | 86% | 14% |

with $\sigma = 0.79$. The committee that dates recessions put 14 percent of those months in recession. The model was never told that.

## Picture

![Filtered probability of the low-growth state, 1947 to 2019, with official recessions shaded. The probability spikes close to 1 in most shaded periods, reaches only 0.38 in 2001, and stays near zero in the long expansions.](assets/04-04-fig1.svg)

## Worked examples

**Example 1.** Growth has been normal, so start at the long-run share, $\pi = 0.139$. A quarter of $-0.5$ arrives. Leaving out the common constant, the densities are

$$f_1 \propto e^{-\frac12\left(\frac{-0.5 + 0.42}{0.79}\right)^2} = 0.995, \qquad f_0 \propto e^{-\frac12\left(\frac{-0.5 - 0.97}{0.79}\right)^2} = 0.18.$$

The number is 5.6 times as likely in a recession. Update:

$$\pi_{t|t} = \frac{0.139\times0.995}{0.139\times0.995 + 0.861\times0.18} = 0.47.$$

*Predict:* $0.685\times0.47 + 0.051\times0.53 = 0.35$.

*A second quarter of $-0.5$:* $\frac{0.35\times0.995}{0.35\times0.995 + 0.65\times0.18} = 0.75$.

The same number took the probability from 14 to 47 percent the first time and from 35 to 75 the second. The popular rule "two negative quarters make a recession" is a rough version of this.

**Example 2 (why you'd care): seeing 2008 as it came.** Run through the figures (as revised to 2026):

| Quarter | Growth | Probability of recession |
|---|---|---|
| 2008 Q1 | $-0.4$ | 0.28 |
| 2008 Q2 | $+0.6$ | 0.13 |
| 2008 Q3 | $-0.5$ | 0.47 |
| 2008 Q4 | $-2.2$ | 0.99 |

The recession had begun in December 2007. The filter was below one half until the fourth quarter. That is not a fault in the method: the first three quarters really were ambiguous. GDP alone is a slow alarm. With several monthly series, such as jobs and claims for unemployment pay, the same method is faster.

The model misses 2001 altogether, with a peak of 0.38. That recession was mild, and its quarters looked like weak expansion.

## Watch out

- **You might think** the filter identifies recessions. It identifies quarters that resemble its "state 1". You attach the name afterward. With other data the two states might turn out to be "volatile" and "calm".
- **You might think** a two-state model always fits better, so it must be right. It has more coefficients, and the usual test does not apply: with one state, $p$ and $r$ mean nothing. The fit here improves the log-likelihood by 11.6, which is a lot. For many series the improvement is slight.
- **You might think** the smoothed probabilities in published charts show what was known. They use later data ([4.3](04-03-filling-gaps-and-splitting-trend-from-cycle.md)). Ask for the filtered ones, and better still for ones computed with the data as first published.

## One-liner

> Weigh each new number by how well it fits each state, start from how common the states are, and remember that states last.

## Problems

**P1 (🟢)** A market is "calm" and stays so with probability 0.98 a week, or "stressed" and stays so with probability 0.90. Find the expected duration of each and the long-run share of stressed weeks. If it is stressed now, what is the probability that it is stressed two weeks from now?

**P2 (🟡)** In a calm market weekly returns have mean 0 and standard deviation 1. In a stressed one the mean is 0 and the standard deviation 3. The prior probability of stress is 0.17. (a) A return of $-3$ arrives. Find the probability of stress. (The normal density is $\frac{1}{\sigma}e^{-y^2/2\sigma^2}$ up to a constant. Do not drop the $1/\sigma$.) (b) What would a return of 0 have done? (c) Why can a *zero* carry information?

**P3 (🔴, optional)** The hidden states create autocorrelation. Let $w$ be the long-run share of recession, $d = \mu_0 - \mu_1$, and $\lambda = p + r - 1$. (a) The state's autocorrelation at lag $k$ is $\lambda^k$. Show that growth has $\rho_k = \lambda^k\,\frac{w(1-w)d^2}{w(1-w)d^2 + \sigma^2}$. (b) Evaluate $\rho_1$ for the fitted values and compare it with the 0.36 in the data. (c) What does the shortfall suggest? (d) Which model of Module 1 has this ACF?

<details>
<summary>Solutions</summary>

**P1.** Calm: $1/0.02 = 50$ weeks. Stressed: $1/0.10 = 10$ weeks. Share: $0.02/(0.02 + 0.10) = 1/6$. Two weeks on: $0.9\times0.9 + 0.1\times0.02 = 0.812$.

**P2.** (a) Stressed: $\frac13e^{-0.5} = 0.202$. Calm: $e^{-4.5} = 0.0111$. $\frac{0.17\times0.202}{0.17\times0.202 + 0.83\times0.0111} = \frac{0.0344}{0.0344 + 0.0092} = 0.79$.

(b) Stressed: $\frac13$. Calm: 1. $\frac{0.17/3}{0.17/3 + 0.83} = 0.064$. It lowers the probability.

(c) A stressed market spreads its returns widely, so a return close to zero is three times as likely in a calm one. The states differ in *variance*, and quiet is evidence of quiet.

**P3.** (a) The mean $\mu_{s_t}$ takes two values $d$ apart, with probabilities $w$ and $1 - w$: variance $w(1-w)d^2$. Its covariance at lag $k$ is that times $\lambda^k$. The $\varepsilon_t$ add $\sigma^2$ to the variance only.

(b) $w(1-w)d^2 = 0.139\times0.861\times1.39^2 = 0.231$. $\sigma^2 = 0.627$. The share is $0.27$ and $\lambda = 0.634$, so $\rho_1 = 0.17$.

(c) About half of the measured 0.36. Growth has memory *within* regimes too, so add autoregressive terms, as Hamilton did.

(d) ARMA(1,1): an AR(1)-like component plus white noise, as in [4.1](04-01-signal-and-noise.md) P3. The first two moments cannot tell a switch from a smoothly varying mean. The difference lies in the shape of the distribution.

</details>

## Flashback

**From [4.3](04-03-filling-gaps-and-splitting-trend-from-cycle.md):** A random walk with $\sigma_\eta = 2$ is seen exactly at times 0 and 4, with values 10 and 18. Give the estimate and standard deviation at time 1.

<details>
<summary>Solution</summary>

12, with variance $4\times1\times3/4 = 3$, so 1.7.

</details>

## Connections

- **Backward:** [3.5](03-05-breaks.md) looked for one break at an unknown date. Here there can be many, and the past ones teach you what the next will look like.
- **Forward:** Volatility also comes in regimes. [5.1](05-01-volatility-comes-in-clusters.md) offers a smoother description of the same fact.
- **Sideways:** The update is the [forward algorithm](../../computational-biology/lessons/03-03-forward-backward-posterior-decoding.md) for hidden Markov models, used there to find genes. How recessions are dated is in [macroeconomics](../../macro-refresher/reference.md#recession).
