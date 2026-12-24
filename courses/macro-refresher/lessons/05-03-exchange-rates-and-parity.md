# Macroeconomics · Lesson 5.3: Exchange rates and parity

> ⏱ ~15 min · Module 5: Policy and the open economy · Builds on: [1.3 Inflation and the price index](01-03-inflation-and-the-price-index.md), [2.3 Saving, investment, and the real interest rate](02-03-saving-investment-and-the-real-interest-rate.md), [3.4 From the policy rate to the rates that matter](03-04-from-the-policy-rate-to-the-rates-that-matter.md) · Unlocks: [5.4 Open-economy policy and the trilemma](05-04-open-economy-policy-and-the-trilemma.md)

## Why this matters

A currency can move 10 percent in a quarter with nothing visibly changing in either country. Two ideas put bounds on this apparent chaos. Goods should not stay much cheaper in one place than in another, which pins the exchange rate over *years*. Money should not earn more in one currency than in another, which pins it over *minutes*. Between them they explain why a country that raises interest rates sees its currency jump and then slowly sink, and they show where the theory visibly fails.

## The idea

If a burger costs 6 at home and the same burger costs 4 abroad in foreign money, then an exchange rate of 1.5 makes them equal. If the foreign currency can be had for only 1.2, abroad is a bargain. Tourists and importers notice, buy foreign currency to shop there, and push its price up. The push is slow, since you cannot ship a haircut and shops change prices rarely.

Money moves faster. If home deposits pay 5 percent and foreign ones 3, everyone would hold home currency, unless they expect it to *lose* about 2 percent against the other. So a currency with a high interest rate must be one that people expect to fall. For it to fall later, it has to be high now. That is the jump.

## The formal version

Let $e$ be the price of one unit of foreign currency in home currency. **A rise in $e$ is a [depreciation](../reference.md#exchange-rate)** of the home currency: foreign money costs more. (Many newspapers quote it the other way up. Always check.)

The [**real exchange rate**](../reference.md#real-exchange-rate) compares prices in one currency, with $P$ and $P^*$ the home and foreign price levels:

$$q = \frac{e\,P^*}{P}.$$

*In words:* the price of foreign goods relative to home goods. A higher $q$ makes home goods relatively cheap and raises net exports.

**[Purchasing-power parity](../reference.md#purchasing-power-parity) (PPP).** If goods cost the same everywhere, $q = 1$ and $e = P/P^*$. The weaker, more useful version is that $q$ is stable over long periods, so

$$\frac{\Delta e}{e} \approx \pi - \pi^*.$$

*In words:* the currency of the country with more inflation loses value, by about the difference.

**[Uncovered interest parity](../reference.md#uncovered-interest-parity) (UIP).** One unit of home money earns $1+i$ at home. Abroad it buys $1/e$ of foreign money, earns $1+i^*$, and comes back at next year's rate, expected to be $e^e$. If investors care only about expected return,

$$1+i = (1+i^*)\,\frac{e^{e}}{e} \quad\Longrightarrow\quad \boxed{\,i - i^* \approx \text{expected depreciation}\,}$$

*In words:* the high-interest currency is expected to fall by enough to cancel its advantage.

**Covered parity.** If next year's rate is locked in today through a forward contract at price $F$, no expectations are involved: $F/e = (1+i)/(1+i^*)$. A gap would be a riskless profit, so in normal markets this holds very closely.

## Picture

![The price of foreign currency is 1. When home rates rise it jumps down to 0.962, then climbs about 1.9 percent a year back to 1 after two years.](assets/05-03-fig1.svg)

## Worked examples

**Example 1 (PPP and its patience).** The burger costs 6 at home and 4 abroad, and $e = 1.2$. Then

$$q = \frac{1.2\times4}{6} = 0.8.$$

Foreign goods are 20 percent cheaper, so by this measure the home currency is overvalued. PPP would put $e$ at $6/4 = 1.5$.

Should you bet on it? Kenneth Rogoff's survey found that deviations from PPP fade with a half-life of three to five years. At four years, the 20 percent gap would be about 10 after four years and 5 after eight. It is information about the next decade and almost none about next month. And some gaps never close: services such as haircuts are cheap in poor countries because wages are low there, so poor countries' price levels stay lower.

**Example 2 (why you'd care): a rate rise and the jump.** Home and foreign rates are both 3 percent and $e = 1$. The home central bank raises its rate to 5 percent, and everyone expects it to last two years, after which rates are equal again and $e$ returns to 1.

Work backwards. For the last year, UIP needs $e_1 = 1\times\frac{1.03}{1.05} = 0.981$. For the first, $e_0 = 0.981\times\frac{1.03}{1.05} = 0.962$. So the foreign currency falls at once by 3.8 percent, meaning the home currency strengthens by about 4 percent, and then foreign currency gets 1.9 percent dearer each year.

Notice what happened: *news about interest rates over two years was priced into the currency in a minute*. The exchange rate moved past its long-run value and drifted back. Rudiger Dornbusch showed in 1976 that when goods prices are sticky, permanent monetary changes produce the same pattern, called **overshooting**. It explains how exchange rates can be so much more volatile than prices without anyone being irrational. Exporters feel the jump immediately: that is how a rate rise reaches net exports.

## Watch out

- **You might think** a strong currency is a sign of a strong economy. It makes imports cheap and exports hard to sell. After a rate rise, a stronger currency is part of how the squeeze works.
- **You might think** high interest rates make a currency *rise*. The *announcement* makes it jump up. After that, UIP says it should *fall*.
- **You might think** UIP is as reliable as covered parity. It is not. In the data, high-interest currencies have on average failed to fall as much as UIP says, and often rose. Borrowing in low-rate currencies to invest in high-rate ones, the **carry trade**, has made money on average and lost heavily in crises (P3).

## One-liner

> Prices pin the exchange rate over years, interest rates pin its expected path from today, and news makes it jump.

## Problems

**P1 (🟢)** Over some years the price of foreign currency rises 10 percent and home prices rise 15.5 percent. Find the change in the real exchange rate if foreign prices (a) rose 5 percent, (b) did not change. In which case did home exporters lose ground?

**P2 (🟡)** The home rate is 6 percent and the foreign rate 2. What does UIP say the market expects? Separately, today's exchange rate is 1.20 and one-year rates are 5 percent at home and 3 abroad. At what price can you lock in foreign currency for next year?

**P3 (🔴, optional)** You borrow 100 at 1 percent in a low-rate currency and invest it at 6 percent in a high-rate one. By how much can the high-rate currency fall before you lose money? Suppose that with probability 0.8 it *gains* 2 percent and with probability 0.2 it *loses* 15. Find your expected profit and your loss in the bad case. Is this evidence that investors are leaving free money on the table?

<details>
<summary>Solutions</summary>

**P1.** (a) $q$ is multiplied by $1.10\times1.05/1.155 = 1.00$: unchanged. The depreciation exactly made up for the inflation difference, as relative PPP says.

(b) $1.10\times1/1.155 = 0.952$: a fall of about 5 percent. Foreign goods became relatively cheaper, so exporters lost ground even though the currency *depreciated*. A nominal depreciation smaller than the inflation gap is a real appreciation.

**P2.** $1.06/1.02 - 1 = 3.9$ percent expected depreciation of the home currency.

Forward: $1.20\times1.05/1.03 = 1.2233$. This is not a forecast but a price: any other would let you borrow one currency, lend the other, and lock in a riskless gain.

**P3.** You owe 101. Break-even: $106/101 - 1 = 4.95$, so the low-rate currency can rise 4.95 percent against the other, which is a fall of $1 - 101/106 = 4.7$ percent in the high-rate one.

Good case: $106\times1.02 = 108.1$, profit $7.1$. Bad case: $106\times0.85 = 90.1$, loss $10.9$. Expected value: $0.8(108.12) + 0.2(90.1) = 104.5$, an expected profit of $3.5$ on 100 borrowed.

Not necessarily free money. The bad case tends to arrive in a global panic, when everything else you own is falling too. A bet that pays a little most of the time and fails at the worst moment should pay a premium for bearing that risk, just as a term premium or credit spread does ([3.4](03-04-from-the-policy-rate-to-the-rates-that-matter.md)). Whether the premium observed is *larger* than risk can justify is still debated.

</details>

## Flashback

**From [Lesson 4.6](04-06-the-three-equation-model.md) (The three-equation model):** $a = 1$, $\kappa = 0.4$, $\theta_\pi = 1$, $r^n = 1$, $\pi^* = 2$, adaptive expectations, starting at rest. A supply shock $v = 2.8$ hits for one period. Find inflation, the output gap and the nominal rate in that period, and the total output lost.

<details>
<summary>Solution</summary>

$g = 2.8/(1 + 0.4) = 2$, so $\pi = 4$. $x = -1\times2 = -2$. Real rate $r = 1 + 2 = 3$, so $i = 3 + 4 = 7$ percent.

Total: $\kappa\sum x = -v$, so $\sum x = -2.8/0.4 = -7$ percent of a year's output.

</details>

## Connections

- **Backward:** UIP is [3.4](03-04-from-the-policy-rate-to-the-rates-that-matter.md)'s "two routes, one return" with currencies in place of maturities, and PPP is [1.3](01-03-inflation-and-the-price-index.md)'s price index compared across borders. $q$ is the price that makes $NX = S - I$ hold in [2.3](02-03-saving-investment-and-the-real-interest-rate.md).
- **Forward:** [5.4](05-04-open-economy-policy-and-the-trilemma.md) asks what is left of monetary policy when a country fixes $e$. [`international-economics` 4.4](../../international-economics/lessons/04-04-price-levels-and-the-real-exchange-rate.md) explains the price gaps that never close, [4.5](../../international-economics/lessons/04-05-interest-parity-and-the-carry-trade.md) tests both parities, and [4.6](../../international-economics/lessons/04-06-overshooting.md) derives overshooting.
- **Sideways:** forward pricing by no arbitrage is the first theorem of [`mathematical-finance`](../../mathematical-finance/syllabus.md). When a country's *debt* is in foreign currency, a jump in $q$ is a jump in what it owes ([`economics-of-debt` 6.1](../../economics-of-debt/lessons/06-01-the-transfer-problem-and-original-sin.md)).
