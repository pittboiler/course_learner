# Time Series · Lesson 5.2: Measuring risk

> ⏱ ~15 min · Module 5: Volatility and cycles · Builds on: [5.1 Volatility comes in clusters](05-01-volatility-comes-in-clusters.md), [2.6 Ranges, combinations, and machine learning](02-06-ranges-combinations-and-machine-learning.md) · Unlocks: [5.3 Cycles and the spectrum](05-03-cycles-and-the-spectrum.md)

## Why this matters

"How much could we lose tomorrow?" has no answer, because one can always lose everything. "What loss will we exceed on only one day in a hundred?" has one. In the 1990s banks adopted that number for everything, and regulators set capital by it. In 2008 losses passed it again and again at many of them at the same time. Knowing how to compute it takes ten minutes. Knowing how it fails is the useful part.

## The idea

Draw the distribution of tomorrow's profit and mark the point with one percent to its left. That is value at risk. It says how often you will be hurt beyond the mark, and nothing about how badly. It is like describing a river by the height that it passes once a century, without saying whether it passes by an inch or by thirty feet.

A second number repairs this: the *average* loss on those bad days.

Both depend on the spread you put in. If you use the average of last year in the first week of a crisis, the limit will be passed day after day. And because the number is a forecast, it can be tested like any other: count how often it was passed.

## The formal version

Let the loss be $L = -r$. [**Value at risk**](../reference.md#value-at-risk) at level $c$, say 99 percent, is the loss exceeded with probability $1 - c$. [**Expected shortfall**](../reference.md#expected-shortfall) is the average loss in those cases:

$$P(L > \text{VaR}_c) = 1 - c, \qquad \text{ES}_c = E[\,L \mid L > \text{VaR}_c\,].$$

*In words:* VaR is where the bad tail begins, and ES is how bad it is on average once you are in it.

With a small mean ignored and a normal distribution,

$$\boxed{\ \text{VaR}_{99} = 2.33\,\sigma_{t+1}, \qquad \text{ES}_{97.5} = 2.34\,\sigma_{t+1}\ }$$

The two agree for a normal distribution. That is why regulators could move from the first to the second without changing the amount for well-behaved portfolios. For fat tails they part: with a $t$ distribution with 4 degrees of freedom they are $2.65\sigma$ and $2.82\sigma$.

**Which $\sigma$?** Common choices: the standard deviation of the last 250 days; the GARCH forecast; or no formula at all, taking the 1 percent quantile of past returns (*historical simulation*).

**[Backtesting](../reference.md#backtesting).** Over $n$ days with $x$ breaches, the count should be binomial with mean $(1-c)n$. Kupiec's test compares the likelihoods of the promised and the observed rate:

$$LR = -2\ln\frac{(0.99)^{n-x}(0.01)^x}{(1 - \hat p)^{n-x}\,\hat p^{\,x}}, \qquad \hat p = \frac xn,$$

against 3.84. Regulators use a simpler scheme for 250 days: up to 4 breaches is green, 5 to 9 yellow and 10 or more red.

Breaches must also be *spread out*. If they come in clusters, the limit does not follow the risk, even if the total count is right.

## Picture

![Daily S&P 500 changes from November 2019 to December 2020 with two 99 percent loss limits. The 250-day limit stays near minus 2 as the crash begins, falls to about minus 4.5 only by April, and remains near minus 5 all year. The GARCH limit drops quickly to minus 18 in mid-March and returns to about minus 3 by the summer.](assets/05-02-fig1.svg)

## Worked examples

**Example 1.** On 23 December 2026 the GARCH model of [5.1](05-01-volatility-comes-in-clusters.md) gives $\sigma = 1.34$ percent for the next trading day. A fund holds 50 million dollars in the index.

$\text{VaR}_{99} = 2.33\times1.34 = 3.1$ percent, or 1.56 million. With the long-run $\sigma$ of 1.19 it would be 2.8 percent, 1.39 million. With fat tails, $2.65\times1.34 = 3.6$ percent, 1.78 million. Three defensible numbers, more than a quarter apart.

**Example 2 (why you'd care): nine years of tests.** S&P 500, one-day 99 percent VaR, 2,261 days to December 2026. A correct method would be breached about 23 times.

| Method | Breaches | Rate | $LR$ |
|---|---|---|---|
| Last 250 days, normal | 70 | 3.1% | 64 |
| Last 250 days, historical | 43 | 1.9% | 15 |
| GARCH, normal | 61 | 2.7% | 45 |
| GARCH with the actual tail of past $z_t$ | 24 | 1.1% | 0.1 |

The first method fails in two ways. It is breached three times too often, because tails are fat. And 9 of its 70 breaches came on the day after another one, because it is slow: in the four weeks from 24 February to 20 March 2020 it was passed 11 times. GARCH with a normal tail follows the risk but keeps the wrong tail. Only the last method gets both right. (In the spirit of [2.5](02-05-testing-a-forecast-honestly.md), the GARCH coefficients were refitted every month on past data only. Fitted once to the whole period, as in the picture, the third row would have shown 52 breaches: leakage flatters.)

## Watch out

- **You might think** VaR is the most you can lose. It is the *least* you will lose on a bad day.
- **You might think** you can scale one day to ten by $\sqrt{10}$ and to a year by $\sqrt{250}$. That needs constant volatility and no autocorrelation. Over these ten years the 10-day standard deviation was 3.3 percent, against $\sqrt{10}\times1.16 = 3.7$, because large falls were often followed by large rebounds.
- **You might think** a passed test makes the number safe. It covers the risks in the data. In 2008 much of the trouble was in assets that had hardly ever fallen before and then could not be sold. No quantile of a quiet history contains that. Ask "what if" as well.

## One-liner

> Value at risk says how often you will be badly hurt, expected shortfall says how badly, and a count of breaches says whether to believe either.

## Problems

**P1 (🟢)** A portfolio of 20 million dollars has a forecast $\sigma$ of 1.5 percent a day. Find the one-day 99 percent VaR and 97.5 percent ES with normal shocks, and the ten-day VaR by the square-root rule.

**P2 (🟡)** In 250 days a bank's 99 percent VaR is breached 7 times. (a) How many would you expect? (b) Compute $LR$. (c) What color is it? (d) The probability of 7 or more by luck is 1.4 percent. The bank says "within normal variation". What else would you ask to see?

**P3 (🔴, optional)** Two independent bonds each lose 100 with probability 0.9 percent, and nothing otherwise. (a) Find the 99 percent VaR of each alone and of the two together. (b) What is strange? (c) Find the 99 percent ES of each, defined as the average loss over the worst 1 percent of outcomes, and of the two together. Is the oddity gone? (d) How could a trader exploit a limit stated as VaR?

<details>
<summary>Solutions</summary>

**P1.** VaR: $2.33\times1.5\% = 3.5$ percent, 0.70 million. ES: $2.34\times1.5\% = 3.5$ percent, also 0.70 million. Ten days: $0.70\sqrt{10} = 2.2$ million.

**P2.** (a) 2.5. (b) $\hat p = 0.028$. $\ln$ numerator: $243\ln0.99 + 7\ln0.01 = -2.442 - 32.236 = -34.68$. Denominator: $243\ln0.972 + 7\ln0.028 = -6.901 - 25.029 = -31.93$. $LR = 5.5 > 3.84$: reject. (c) Yellow. (d) The dates. Seven spread over the year suggest a tail that is too thin. Seven in one month suggest a $\sigma$ that does not follow the market. Also the sizes: by how much was the limit passed?

**P3.** (a) Alone: the loss exceeds 0 with probability 0.9 percent, less than 1, so VaR is 0. Together: at least one defaults with probability $1 - 0.991^2 = 1.79$ percent, so VaR is 100.

(b) Holding two different risks looks worse than the sum of the two alone ($0 + 0$). A risk measure that punishes spreading risk is sending the wrong message.

(c) Alone: in the worst 1 percent, the bond defaults in 0.9 of it, so ES is $90$. Together: both default with probability $0.0081$ percent, and the rest of the worst 1 percent has one default. ES $= (0.0081\times200 + 0.9919\times100)/1 = 100.8$, which is below $90 + 90 = 180$. Spreading helps, as it should.

(d) Sell insurance against events rarer than 1 percent. It brings income every day, VaR does not notice it, and the loss when it comes has no limit in the report. ES would show it.

</details>

## Flashback

**From [5.1](05-01-volatility-comes-in-clusters.md):** $\omega = 0.05$, $\alpha = 0.08$, $\beta = 0.90$. Find the long-run standard deviation, and tomorrow's if $\sigma_t = 1$ and today's return was 3.

<details>
<summary>Solution</summary>

$0.05/0.02 = 2.5$, so $1.58$. $0.05 + 0.72 + 0.90 = 1.67$, so $1.29$.

</details>

## Connections

- **Backward:** VaR is a quantile forecast ([2.6](02-06-ranges-combinations-and-machine-learning.md)), so pinball loss with $\tau = 0.01$ scores it. The backtest is a check of calibration.
- **Forward:** Rare events are where a normal model fails in every field. [6.5](06-05-reading-a-series-from-start-to-finish.md) checks the tails of its own errors.
- **Sideways:** How risk limits and capital shape banks is in [macroeconomics](../../macro-refresher/reference.md#bank-capital). The oddity in P3 is called a failure of *subadditivity* in the theory of risk measures. What this risk is paid, and which part of it is not paid at all, is [`accounting-and-finance` 4.2](../../accounting-and-finance/lessons/04-02-the-price-of-risk.md).
