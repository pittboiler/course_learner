# International Economics · Lesson 4.6: Overshooting

> ⏱ ~15 min · Module 4: Deficits, wealth, and exchange rates · Builds on: [4.4 Price levels and the real exchange rate](04-04-price-levels-and-the-real-exchange-rate.md), [4.5 Interest parity and the carry trade](04-05-interest-parity-and-the-carry-trade.md), [`macro-refresher` 4.4](../../macro-refresher/lessons/04-04-is-lm-and-the-policy-rate.md) · Unlocks: [5.1 Does a weaker currency help?](05-01-does-a-weaker-currency-help.md), [5.6 Reading an episode: the US tariffs since 2025](05-06-reading-an-episode-the-us-tariffs-since-2025.md)

## Why this matters

Exchange rates move about half as much as share prices, and far more than prices in shops or the amount of money in circulation. When currencies were set free in 1973 this was a shock, and many concluded that speculators were running wild. In 1976 Rudiger Dornbusch showed that perfectly rational traders would produce the same thing, as long as *shop prices* are slow. The volatility comes from one market having to do the work of two.

## The idea

A central bank increases the money supply by 5 percent, for good. In the end everything costs 5 percent more, foreign money included. Nothing real has changed.

But prices in shops do not move today. So today there is more money than people want at current prices, and the interest rate falls until they are willing to hold it. Now home bonds pay less than foreign bonds. Who would hold them? Only someone who expects the home currency to *rise* from here.

Put that together with the first paragraph. The currency must end up 5 percent weaker, and must be *rising* along the way. The only path that does both falls by more than 5 percent today and then climbs back. It overshoots.

## The formal version

All variables are percentages above the old level. Money demand rises with prices and falls with the interest rate, with output held fixed:

$$m - p = -h\,(i - i^*).$$

Here $h$ says how strongly money demand responds to interest. In the long run $i = i^*$, so $p = m$, and the exchange rate rises by the same amount: $\bar e = \bar p = m$. That is [**long-run neutrality**](../reference.md#monetary-neutrality).

UIP says expected depreciation equals the interest gap. Suppose the exchange rate closes its distance from the long run at a rate $\theta$ a year, so that a share $\exp(-\theta t)$ of it is left after $t$ years, and people know it. Then

$$i - i^* = -\theta\,(e - \bar e).$$

*In words:* if the interest rate is below the world's, the currency must be weaker than its long-run level, with a recovery to come.

At the moment of the change, $m$ is up and $p$ has not moved, so $i - i^* = -m/h$. Combine:

$$\boxed{\ e_0 = m\left(1 + \frac{1}{h\theta}\right)\ }$$

*In words:* the exchange rate jumps by more than the money supply. This is [**overshooting**](../reference.md#overshooting). The excess is large when prices adjust slowly (small $\theta$) and when money demand hardly responds to interest (small $h$).

**A version without a model of money.** Add up UIP over all future years:

$$e_0 - \bar e = -\sum_{\text{future years}}(i - i^*).$$

*In words:* the distance of a currency from its long-run level equals the sum of all interest gaps still to come. This is the form to use for central banks that set rates.

## Picture

![After money rises 5 percent the exchange rate jumps to 7 and falls back toward 5 while prices climb from 0 to 5.](assets/04-06-fig1.svg)

## Worked examples

**Example 1.** Money rises 5 percent, with $h = 5$ and $\theta = 0.5$.

- *Interest rate at once:* $i - i^* = -5/5 = -1$ point.
- *Jump:* $5\times(1 + \frac{1}{2.5}) = 7$ percent. The excess is 2.
- *Afterwards:* $e = 5 + 2x$ and $p = 5(1-x)$, with $x = \exp(-0.5t)$ the share of the adjustment still to come.

| Year | $x$ | $e$ | $p$ | $i - i^*$ |
|---|---|---|---|---|
| 0 | 1 | 7.0 | 0 | $-1.0$ |
| 1 | 0.61 | 6.2 | 2.0 | $-0.6$ |
| 2 | 0.37 | 5.7 | 3.2 | $-0.4$ |
| 5 | 0.08 | 5.2 | 4.6 | $-0.1$ |

*Check:* in year 0 the home bond pays 1 point less, and the home currency is rising at $\theta\times2 = 1$ percent a year ✓. Nobody gains by switching.

*The real side.* The [real exchange rate](../reference.md#real-exchange-rate) is $e - p = 7x$. Home goods are 7 percent cheaper than before on day one, and the advantage fades with prices. That is how a monetary expansion helps exporters, and for how long.

**Example 2 (why you'd care): the dollar in 2022.** The Federal Reserve raised its rate from near zero to above 4 percent within the year, faster and further than most. The broad dollar index rose 12.5 percent between mid-January and late September. Then it fell, although US rates were still *rising*.

The summation formula explains it. What counts is the whole expected path of the gap. By autumn other central banks were raising too, inflation was expected to slow, and the gap *still to come* was shrinking. If a central bank is expected to keep its rate above others by 3, 2 and 1 points for three years, its currency should jump by 6 percent and lose 3 in the first year, 2 in the second, 1 in the third. The currency is strongest when the future gap is largest, usually before the interest rate peaks.

For exporters elsewhere, and for countries with dollar debts, that year was hard, though nothing at home had changed ([5.4](05-04-sudden-stops-reserves-and-capital-controls.md)).

**How well does it work?** In parts.

- Currencies do jump at once on monetary news, in the right direction.
- After the jump, several studies beginning with Martin Eichenbaum and Charles Evans (1995) found that the currency kept moving the *same* way for months or years before turning. This is **delayed overshooting**, and it is UIP failing in the way [4.5](04-05-interest-parity-and-the-carry-trade.md) would lead you to expect. Later studies disagree about how long the delay is.
- As a forecasting tool, the model and its rivals do badly. Richard Meese and Kenneth Rogoff showed in 1983 that guessing "no change" did as well as any of them at horizons up to a year, even when the models were given the true future values of money and income. That result has been hard to overturn.

## Watch out

- **You might think** overshooting is a mistake by the market. Everyone in the model knows the whole path. The jump is what makes it fair to hold both currencies.
- **You might think** a rate rise makes a currency climb steadily. In theory it jumps up, and then drifts *down*. If you read about the rise in the paper, you are late.
- **You might think** the lesson applies to any shock. A shock that needs a real appreciation, such as an oil discovery, moves the long-run value $\bar q$ itself. The currency then goes to the new level and need not overshoot.

## One-liner

> When shop prices cannot jump, the exchange rate jumps for both, past its destination, and the interest gap pays people to wait for its return.

## Problems

**P1 (🟢)** Money rises 3 percent for good, with $h = 4$ and $\theta = 0.25$. Find the fall in the interest rate, the jump and the long-run change of $e$.

**P2 (🟡)** The home central bank is expected to keep its rate above the foreign one by 2, 1.5, 1 and 0.5 points over the next four years, and equal thereafter. The long-run exchange rate does not change. (a) Find today's jump in $e$. (b) Find $e$ at the end of each year. (c) At the end of year one, markets decide that the remaining gaps will be 2.5, 2 and 1. What happens to $e$ that day?

**P3 (🔴, optional)** Two countries both raise money by 5 percent, with $h = 5$. In Swift prices adjust fast, $\theta = 2$. In Slow $\theta = 0.25$. (a) Find both jumps. (b) The real exchange rate is $e - p = m\left(1 + \frac1{h\theta}\right)x$ with $x = \exp(-\theta t)$, whose sum over all time is the starting value divided by $\theta$. Find the total boost to exporters, in percent-years. (c) A reporter observes that Slow's currency is more volatile and concludes that its traders are less rational. Reply.

<details>
<summary>Solutions</summary>

**P1.** Interest rate: $-3/4 = -0.75$ points. Jump: $3\times(1 + \frac1{1}) = 6$ percent. Long run: 3 percent.

**P2.** (a) The gaps add up to 5, so $e$ falls by 5 percent: the home currency gains 5. (b) $-3$, $-1.5$, $-0.5$, $0$. (c) The remaining gaps now sum to 5.5 instead of 3, so $e$ goes from $-3$ to $-5.5$. The currency strengthens 2.5 percent on the day, before any interest rate has moved.

**P3.** (a) Swift: $5(1 + 1/10) = 5.5$. Slow: $5(1 + 1/1.25) = 9$. (b) Swift: $5.5/2 = 2.75$. Slow: $9/0.25 = 36$. (c) Traders in both countries know the full path. Slow's currency moves more because its shop prices move less, and the exchange rate does the whole adjustment at first. The volatility says something about how prices are set, and nothing about the traders. It is also a sign that monetary policy has large real effects in Slow, since the total boost is thirteen times as large.

</details>

## Flashback

**From [4.4](04-04-price-levels-and-the-real-exchange-rate.md) (Price levels and the real exchange rate):** A country is 3 times as productive as its neighbor in tradables and equally productive in services, and services are 40 percent of spending. Find its relative price level. At market exchange rates its income per person is 3 times the neighbor's. What is it at PPP?

<details>
<summary>Solution</summary>

$3^{0.4} = 1.55$. At PPP the ratio is $3/1.55 = 1.93$.

</details>

## Connections

- **Backward:** The interest rate falls because prices are stuck, as in [`macro-refresher` 4.4](../../macro-refresher/lessons/04-04-is-lm-and-the-policy-rate.md). The path is UIP from [4.5](04-05-interest-parity-and-the-carry-trade.md). The long run is [the quantity theory](../../macro-refresher/lessons/03-02-the-quantity-theory-and-inflation.md).
- **Forward:** [5.1](05-01-does-a-weaker-currency-help.md) asks what the 7 percent does to trade. [5.6](05-06-reading-an-episode-the-us-tariffs-since-2025.md) uses the sum of gaps to read the dollar in 2025.
- **Sideways:** A variable that can jump, tied to one that cannot, on the one path that does not explode: this is a saddle path, as in the [New Keynesian model](../../grad-macro/lessons/04-04-nominal-rigidities-new-keynesian.md) and the Ramsey growth model. Engineers would call the sticky variable the state and the jumping one the costate.
