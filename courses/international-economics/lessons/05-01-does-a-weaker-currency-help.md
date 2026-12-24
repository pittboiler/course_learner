# International Economics · Lesson 5.1: Does a weaker currency help?

> ⏱ ~15 min · Module 5: Regimes and crises · Builds on: [4.6 Overshooting](04-06-overshooting.md), [4.1 The balance of payments](04-01-the-balance-of-payments.md), [3.2 The optimal tariff, and who pays](03-02-the-optimal-tariff-and-who-pays.md) · Unlocks: [5.4 Sudden stops, reserves, and capital controls](05-04-sudden-stops-reserves-and-capital-controls.md), [5.6 Reading an episode: the US tariffs since 2025](05-06-reading-an-episode-the-us-tariffs-since-2025.md)

## Why this matters

"Let the currency fall and exports will boom." Sometimes. The first thing that happens is that imports cost more, and for a year or so the trade balance often gets worse. Whether it ever gets better depends on two elasticities, and how fast depends on something nobody thought to ask until recently: in which currency the price tag is written.

## The idea

Your currency loses 10 percent overnight. Tomorrow the same ships arrive with the same goods, ordered months ago and priced in foreign money. They now cost you 10 percent more. Your exports, priced in your own money, bring in what they did before. You are simply poorer.

Over the next two years customers react. Foreigners find your goods cheap and order more. Your own people find imports dear and buy less. If they react enough, the extra volume outweighs the dearer bill. The balance goes down and then up, like a letter J.

But look at the price tags. A Colombian coffee exporter does not price in pesos. Coffee, copper, chips and much of the trade between two countries that are *not* the United States are priced in dollars. (Within Europe it is mostly euros.) If the peso falls, foreign buyers see no price change at all, so they buy no more. What changes is that the exporter earns more pesos, and that Colombian shops pay more for imports. The balance improves because Colombians can afford less.

## The formal version

Let exports be $X$ and imports $M$, both valued at the starting exchange rate and prices. Export volume rises by $\eta_X$ percent and import volume falls by $\eta_M$ percent for each 1 percent depreciation. If exports are priced in home currency and imports in foreign currency, then in home currency

$$\Delta TB \approx \big[\underbrace{X\eta_X}_{\text{sell more}} + \underbrace{M\eta_M}_{\text{buy less}} - \underbrace{M}_{\text{pay more}}\big]\frac{\Delta e}{e}.$$

Starting from balance, $X = M$, this is positive when

$$\boxed{\ \eta_X + \eta_M > 1\ }$$

*In words:* volumes must respond by enough to pay for the worse price. This is the [**Marshall–Lerner condition**](../reference.md#marshall-lerner-condition), which [`economics-of-debt` 6.1](../../economics-of-debt/lessons/06-01-the-transfer-problem-and-original-sin.md) meets from the creditor's side. When elasticities start near zero and grow with time, the path is the [**J-curve**](../reference.md#j-curve).

**Which currency?** Three cases for a 10 percent fall of the home currency:

| Prices are set in | Foreign buyers see | Home buyers see | What moves first |
|---|---|---|---|
| the exporter's currency | $-10\%$ | $+10\%$ | both volumes |
| the buyer's currency | no change | no change | exporters' profits |
| dollars, for everyone ([**dominant currency**](../reference.md#dominant-currency-pricing)) | no change | $+10\%$ | home imports only |

*In words:* the textbook assumes the first row. Outside Europe, most trade is closer to the third. For the United States itself the third row reads differently: its import prices are already in dollars, so a weaker dollar hardly raises them for a year or more.

[**Exchange-rate pass-through**](../reference.md#exchange-rate-pass-through) is the percentage rise in import prices, in home currency, for a 1 percent depreciation. It is high for most countries, low for the United States, and in every case falls as you move from the dock to the shop.

## Picture

![The trade balance falls by 10 on the day of a 10 percent depreciation, returns to zero after a year and rises toward +10.](assets/05-01-fig1.svg)

## Worked examples

**Example 1 (the J).** A country exports 100 and imports 100. The currency falls 10 percent.

| | $\eta_X$ | $\eta_M$ | Change in balance |
|---|---|---|---|
| First month | 0 | 0 | $-10$ |
| After six months | 0.35 | 0.25 | $-4$ |
| After a year | 0.6 | 0.4 | 0 |
| In the long run | 1.2 | 0.8 | $+10$ |

These are the numbers of a well-behaved case. The same pattern appeared in [2.4](02-04-how-big-are-the-gains.md) for tariffs: one study finds a trade elasticity of 0.76 in the first year and about 2 after seven to ten.

**Example 2 (why you'd care): when the dollar rises.** Take two countries that trade with each other, Brazil and India, and price in dollars. The Federal Reserve raises rates, and the dollar gains 10 percent against both. The rate between real and rupee has not moved. Yet Indian goods cost 10 percent more in Brazil, and Brazilian goods 10 percent more in India. Each imports less from the other, though nothing about either has changed.

That prediction would make no sense in the textbook model, and it holds in the data. Gita Gopinath and coauthors estimate that a 1 percent appreciation of the dollar against all other currencies is followed by a 0.6 percent fall in the volume of trade *among countries other than the United States* within a year. [4.6](04-06-overshooting.md) showed the dollar rising by more than 12 percent in 2022.

It changes the policy advice too. If exports are priced in dollars, a floating currency still helps a country through a slump, but by cutting imports more than by raising exports, and with more inflation than the textbook promises.

## Watch out

- **You might think** a depreciation is a policy. The exchange rate is a price, and something moved it. If the home central bank cut rates, home demand rises as well, and imports with it. If lenders fled, demand collapses. The elasticity formula answers "what if *only* the exchange rate moved", which never quite happens.
- **You might think** the formula contradicts $CA = S - I$. Both must hold. A depreciation that improves the balance also has to raise saving relative to investment. It does so by making people poorer, or by raising income in the export sector. If neither can happen, prices rise until the depreciation is undone.
- **You might think** exporters always gain. A car plant that imports 40 percent of its inputs in dollars sees costs in dollars fall by only 5 or 6 percent when the currency falls 10 (P3). [2.5](02-05-value-chains-and-multinationals.md)'s supply chains weaken the lever.

## One-liner

> A weaker currency raises the import bill at once and trade volumes slowly, so the balance dips and then rises if the elasticities sum to more than one, and if the price tags are in dollars it works mostly by making imports unaffordable.

## Problems

**P1 (🟢)** Exports and imports are both 200. The currency falls 5 percent. Find the change in the trade balance if $(\eta_X, \eta_M)$ is $(0.2, 0.1)$, $(0.5, 0.5)$ and $(1.5, 0.9)$.

**P2 (🟡)** A country exports 80 and imports 120. The currency falls 10 percent, with $\eta_X = 0.5$ and $\eta_M = 0.6$. (a) Does the Marshall–Lerner condition hold? (b) Find the change in the balance measured in home currency. (c) In foreign currency the balance changes by $[X(\eta_X - 1) + M\eta_M]\,\Delta e/e$. Find it. (d) Why do the two answers differ in sign, and which matters for a country whose debts are in dollars?

**P3 (🔴, optional)** A country's exports and imports are each worth 100 million dollars and priced in dollars. Its currency falls 10 percent, so a dollar costs 10 percent more. Export volumes do not respond, and import volumes fall 10 percent. (a) Find the change in the trade balance in dollars. (b) An exporter's costs per 100 dollars of output are 40 of imported inputs and 60 of local wages, before the change. Find the new cost in dollars and the new profit margin. (c) When would exports start to grow?

<details>
<summary>Solutions</summary>

**P1.** $200\times0.05\times(\eta_X + \eta_M - 1) = 10\times(-0.7) = -7$; $0$; $10\times1.4 = +14$.

**P2.** (a) Yes in its usual form: $1.1 > 1$. (b) $0.1\times(80\times0.5 + 120\times0.6 - 120) = 0.1\times(-8) = -0.8$. (c) $0.1\times(80\times(-0.5) + 72) = +3.2$.

(d) The country starts with a deficit of 40. In foreign currency the deficit shrinks by 3.2. But each unit of that deficit now costs 10 percent more home money, which adds 4 to it. The simple condition is derived for balanced trade, so with a deficit it can mislead. For repaying dollars, the foreign-currency figure is the one that counts: the country needs 3.2 fewer dollars.

**P3.** (a) Exports still 100. Imports 90. The balance improves by 10 million dollars, entirely through buying less.

(b) $40 + 60/1.1 = 94.5$ dollars. The margin goes from 0 to about 5.5 percent of the price. (The currency fell by a tenth, and costs by about half as much.)

(c) When higher profits lead firms to add capacity and to enter new markets, which takes years, and only if they expect the currency to stay low.

</details>

## Flashback

**From [4.3](04-03-external-wealth-and-the-dollars-privilege.md) (External wealth):** A country has assets of 60 percent of GDP, all in foreign currency, and liabilities of 100, of which a quarter is in foreign currency. Its currency falls 10 percent, so foreign currency is worth 10 percent more. Find the change in its net position.

<details>
<summary>Solution</summary>

Assets $+6$, liabilities $+2.5$. The net position goes from $-40$ to $-36.5$.

</details>

## Connections

- **Backward:** [4.6](04-06-overshooting.md) gave the size and timing of the depreciation. [3.2](03-02-the-optimal-tariff-and-who-pays.md) asked the same pass-through question about a tariff.
- **Forward:** [5.4](05-04-sudden-stops-reserves-and-capital-controls.md) needs the short-run elasticities, because a crisis does not wait for the long run.
- **Sideways:** [`macro-refresher` 5.4](../../macro-refresher/lessons/05-04-open-economy-policy-and-the-trilemma.md) assumed that net exports rise with $q$, the long-run case. The transfer problem in [`economics-of-debt` 6.1](../../economics-of-debt/lessons/06-01-the-transfer-problem-and-original-sin.md) uses the same condition to ask whether a country *can* pay.
