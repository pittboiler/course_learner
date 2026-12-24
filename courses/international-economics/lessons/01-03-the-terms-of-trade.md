# International Economics · Lesson 1.3: The terms of trade

> ⏱ ~15 min · Module 1: Why countries trade, and who gains · Builds on: [1.1 Comparative advantage](01-01-comparative-advantage.md), [1.2 Wages, many goods, and trade costs](01-02-wages-many-goods-and-trade-costs.md) · Unlocks: [1.4 Specific factors: the short run](01-04-specific-factors-the-short-run.md), [3.2 The optimal tariff, and who pays](03-02-the-optimal-tariff-and-who-pays.md), [4.4 Price levels and the real exchange rate](04-04-price-levels-and-the-real-exchange-rate.md)

## Why this matters

[1.1](01-01-comparative-advantage.md) left one number hanging: the world price could be anything between the two countries' own costs. That number decides how the gain is split, and it moves. When oil doubles in price, Norway gets richer and Japan poorer without a single worker in either becoming more productive. This lesson finds the price, measures the gain, and ends with a real curiosity: a country can grow and be poorer for it.

## The idea

A country's exports are its wage, and its imports are what it buys with it. If the price of what you sell doubles and the price of what you buy does not, you have had a raise. The ratio of the two prices is the **terms of trade**.

The gain from trade comes in two parts. Suppose the border opens overnight and nobody changes jobs. You still gain, because you can now swap some of what you have at a better price than your neighbors used to offer. That is the gain from *exchange*. Then people move toward the work that now pays more, and the country gets more to swap. That is the gain from *specialization*. The first needs only a market. The second needs people and machines to move, and moving is where [the trouble](01-04-specific-factors-the-short-run.md) starts.

## The formal version

The [**terms of trade**](../reference.md#terms-of-trade) are

$$\frac{P_X}{P_M},$$

the price of a country's exports over the price of its imports. *In words:* how much import a unit of export buys. One country's terms of trade are the other's upside down.

**What sets the price.** Everything is relative, so one market is enough: the relative supply of the two goods, and the relative demand for them. With buyers who spend equal shares on medicine and shirts, spending on each is the same, $pQ_M = Q_S$, so

$$p = \frac{Q_S}{Q_M}.$$

*In words:* the good the world makes less of is the dear one. In [1.1](01-01-comparative-advantage.md), Home made 400 boxes and Foreign 1,200 shirts, so $p = 3$.

**How much a price change is worth.** Let a country export $E$ units, and let $s_X = pE/\text{income}$ be exports as a share of income. For a small change in the export price,

$$\boxed{\ \%\Delta(\text{real income}) \approx s_X \times \%\Delta(\text{terms of trade})\ }$$

*In words:* you gain on what you sell to foreigners, not on what you sell to yourselves. (You also change what you produce and consume, but at the starting point those choices were already the best ones, so small changes in them are worth nothing to first order.)

**Splitting the gain.** Take a country whose workers are better at different things, so that its production boundary is curved: it can make any wheat $x$ and cloth $y$ with $x^2 + y^2 = 100^2$. Spending is split equally, so welfare is $U = \sqrt{xy}$. Alone, it makes and eats $70.7$ of each at a price of 1. Then the world offers $p$ cloth for a unit of wheat. Working it through,

$$\frac{U_{\text{trade}}}{U_{\text{alone}}} \;=\; \underbrace{\frac{1+p}{2\sqrt p}}_{\text{exchange}} \times \underbrace{\frac{\sqrt{2(1+p^2)}}{1+p}}_{\text{specialization}}.$$

*In words:* both factors equal 1 at $p = 1$, the country's own price, and grow as the world price moves away from it in *either* direction. Being a cheap source or a dear one is equally good. Being the same is worth nothing.

## Picture

![A curved production boundary. At a price of 2 cloth per wheat, swapping without moving production takes the country from A to B; shifting production to P takes it to C.](assets/01-03-fig1.svg)

## Worked examples

**Example 1 (the two gains at $p = 2$).** Exchange only: keep producing $70.7$ of each. That is worth $2(70.7) + 70.7 = 212.1$ in cloth. Spend half on each good: $53.0$ wheat and $106.1$ cloth, so $U = \sqrt{53.0 \times 106.1} = 75.0$, up from 70.7. A gain of 6.1 percent, with nobody changing jobs.

Now shift production to where an extra unit of wheat costs exactly 2 cloth: $x = 89.4$, $y = 44.7$. That is worth $223.6$, which buys $55.9$ wheat and $111.8$ cloth, and $U = 79.1$. That is a further 5.4 percent, for 11.8 percent in all.

*Check the box.* The country exports $89.4 - 55.9 = 33.5$ wheat, worth 67.1, which is 30 percent of its income. A further 1 percent rise in the price should add $0.30$ percent to real income. Recomputing at $p = 2.02$ gives $0.30$ percent.

**Example 2 (why you'd care): growth that hurts.** A country lives by selling coffee and imports everything else. World demand for its coffee has elasticity $\eta$: a 1 percent larger crop lowers the price by $1/\eta$ percent. A new variety raises its crop by 10 percent.

*If* $\eta = 0.5$, the price falls by the factor $1.1^{-2} = 0.826$, or 17 percent. Export earnings are multiplied by $1.1 \times 0.826 = 0.909$. The country works as hard, grows 10 percent more, and can buy 9 percent less. This is [**immiserizing growth**](../reference.md#immiserizing-growth).

*If* $\eta = 2$, the price falls 4.7 percent and earnings rise 4.9 percent.

The condition is that demand *facing the country* is inelastic, below 1. The world's demand for coffee is inelastic, but a country with a tenth of the market faces a demand about ten times as elastic, because its rivals' coffee is a perfect substitute. So immiserizing growth is rare for one country and much more likely for all of them together: when every coffee grower plants the new variety, they all lose and coffee drinkers gain. And notice what a large single seller should do about it: sell *less*. That is the seed of [the optimal tariff](03-02-the-optimal-tariff-and-who-pays.md).

## Watch out

- **You might think** a better terms of trade means a trade surplus. They are different things. The terms of trade are a price; [the trade balance](04-01-the-balance-of-payments.md) is a gap between two values, and in this module it is always zero.
- **You might think** falling export prices always mean a country is losing. If Japan's camera makers double their productivity and the price falls by a third, Japan is better off. Ask what an hour of work buys abroad, not what a camera does.
- **You might think** one country's gain from trade is the other's loss. A terms-of-trade *change* does redistribute between countries. Trade itself still leaves both ahead of autarky.

## One-liner

> A country's exports are its wages: it gains when they buy more imports, by its export share times the change, and it can work itself poorer by flooding its own market.

## Problems

**P1 (🟢)** Exports are 40 percent of Vela's income and 10 percent of Ostra's. World prices move so that each country's terms of trade fall by 5 percent. Estimate the change in real income in each. Why do small open countries watch commodity prices more closely than large ones?

**P2 (🟡)** In [1.1](01-01-comparative-advantage.md)'s world, Foreign's labor force grows from 3,600 to 4,200 hours, and Home stays at 1,600. Find the new world price, what an hour of work buys in each country in terms of the imported good, and Foreign's total real income measured in boxes of medicine. Who got the benefit of Foreign's growth?

**P3 (🔴, optional)** For the country with the curved boundary: (a) use the formula to find the total gain at $p = 3$ and at $p = 1/3$, and explain why they are equal. (b) The country is at $p = 3$ when the world price falls to 2. Is it worse off? Is it worse off than under autarky? (c) Would closing the border be a sensible response?

<details>
<summary>Solutions</summary>

**P1.** Vela: $0.40\times(-5) = -2$ percent. Ostra: $0.10\times(-5) = -0.5$ percent. The loss is proportional to the export share, and small countries specialize more, so their export shares are larger.

**P2.** Foreign makes $4{,}200/3 = 1{,}400$ shirts, Home 400 boxes. $p = 1{,}400/400 = 3.5$, still inside the range from 2 to 4, so both still specialize. Home: an hour makes $1/4$ box, worth $3.5/4 = 0.875$ shirts, up 17 percent from 0.75. Foreign: an hour makes $1/3$ shirt, worth $1/(3\times3.5) = 0.095$ boxes, down 14 percent from $0.111$. Foreign's total income: $1{,}400/3.5 = 400$ boxes, exactly what it was ($1{,}200/3 = 400$).

Measured in medicine, Foreign gained nothing. With equal spending shares, demand has an elasticity of exactly 1, so more shirts bring in no more medicine. The 200 extra shirts are split evenly, 100 to each country. But Home's 100 go to the same number of workers, while Foreign's are spread over a sixth more. So each Home worker ends up better off, and each Foreign worker worse off.

**P3.** (a) At $p = 3$: $\frac{4}{2\sqrt3} = 1.155$ and $\frac{\sqrt{20}}{4} = 1.118$, product $1.291$: a gain of 29 percent. At $p = \frac13$: $\frac{4/3}{2/\sqrt3} = 1.155$ and $\frac{\sqrt{20/9}}{4/3} = 1.118$: the same. Wheat and cloth play symmetric roles here. At 3 the country exports wheat and at 1/3 it exports cloth, and in each case the world price is three times its own.

(b) Worse off than at $p=3$: 11.8 percent above autarky instead of 29. Still better off than under autarky, because 2 is not 1.

(c) No. Closing the border would throw away the remaining 11.8 percent. A worse price is a reason to trade less, not a reason to stop. Whether a tariff can *improve* the price is a different question, and it depends on being large enough to move it ([3.2](03-02-the-optimal-tariff-and-who-pays.md)).

</details>

## Flashback

**From [1.2](01-02-wages-many-goods-and-trade-costs.md) (Wages, many goods, and trade costs):** Home needs 2, 3 and 6 hours for phones, boots and toys. Foreign needs 12, 9 and 6. The relative wage is $w/w^* = 2$. (a) Who makes what with free trade and no freight? (b) Which goods are nontraded if $\tau = 1.6$?

<details>
<summary>Solution</summary>

(a) Productivity edges: phones $12/2 = 6$, boots $9/3 = 3$, toys $6/6 = 1$. Home makes phones and boots (both above 2), Foreign makes toys.

(b) Home exports where the edge is above $1.6\times2 = 3.2$: phones. It imports where the edge is below $2/1.6 = 1.25$: toys. Boots, at 3, are nontraded.

</details>

## Connections

- **Backward:** The price in [1.1](01-01-comparative-advantage.md) is now explained, and [1.2](01-02-wages-many-goods-and-trade-costs.md)'s relative wage is the terms of trade in another dress: what an hour here buys of an hour there.
- **Forward:** [1.4](01-04-specific-factors-the-short-run.md) and [1.5](01-05-stolper-samuelson-the-long-run.md) take a change in the relative price and ask who inside the country gets it. [3.2](03-02-the-optimal-tariff-and-who-pays.md) lets a large country choose its own terms of trade.
- **Sideways:** Income effects of a price change are [the Slutsky equation](../../micro-refresher/lessons/01-04-slutsky-comparative-statics.md) for a person who sells one good and buys another. [`economics-of-debt` 6.1](../../economics-of-debt/lessons/06-01-the-transfer-problem-and-original-sin.md) asks whether a country that must pay a debt also suffers a fall in its terms of trade. Economists of development argued for decades over whether commodity exporters face a downward trend.
