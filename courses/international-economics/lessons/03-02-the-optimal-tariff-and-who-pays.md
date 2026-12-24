# International Economics · Lesson 3.2: The optimal tariff, and who pays

> ⏱ ~15 min · Module 3: Trade policy · Builds on: [3.1 Tariffs and quotas in a small country](03-01-tariffs-and-quotas-in-a-small-country.md), [1.3 The terms of trade](01-03-the-terms-of-trade.md) · Unlocks: [3.3 Trade wars and what agreements are for](03-03-trade-wars-and-what-agreements-are-for.md), [5.6 Reading an episode: the US tariffs since 2025](05-06-reading-an-episode-the-us-tariffs-since-2025.md)

## Why this matters

"The foreigners will pay for it." In [3.1](03-01-tariffs-and-quotas-in-a-small-country.md) that was simply false. For a big country it can be partly true, and economists have known since the nineteenth century that there is a tariff that makes such a country richer at everyone else's expense. This lesson derives that tariff in two ways, and then goes to the evidence from 2018 and 2025, where we can read off customs records who did pay.

## The idea

If you buy a third of the world's washing machines, you are not just another customer. Buy fewer, and the sellers will cut their price to keep their factories busy. A tariff makes your people buy fewer. So part of the tax comes out of the foreign seller's price, and your treasury collects it.

This is the behavior of any large buyer. A supermarket chain buys a little less from each farmer than it would like, because holding back lowers the price on everything it does buy. A country made of millions of small buyers cannot do that by itself, since no single buyer moves the price. The tariff does it on their behalf.

There is a limit. Every cut in imports also loses purchases that were worth more than they cost. At first the saving on price is bigger. Later the lost trade is. The best tariff sits where the two match.

## The formal version

Foreigners' **export supply** curve slopes up: to sell you more, $P^*$ must rise. Let $\omega$ be its elasticity, the percent rise in export supply when $P^*$ rises 1 percent. Home's price is $P = P^* + T$.

Let $M$ be imports. Home's total cost of imports is $P^*(M)\,M$. One more unit costs its price, *plus* what it adds to the price of all the others:

$$\text{marginal cost of imports} = P^* + M\frac{dP^*}{dM} = P^*\left(1 + \frac1\omega\right).$$

The value of one more unit to Home is what buyers will pay, $P$. The country does best where the two are equal, $P = P^*(1 + 1/\omega)$. Since a tariff at rate $t$ makes $P = P^*(1 + t)$,

$$\boxed{\ t_{\text{opt}} = \frac1\omega\ }$$

*In words:* the [**optimal tariff**](../reference.md#optimal-tariff) is one over the elasticity of foreign export supply. If foreigners would sell elsewhere at the slightest cut in price ($\omega\to\infty$, the small country), it is zero.

**The gain and the loss.** Starting from free trade, a tariff gives Home a [**terms-of-trade gain**](../reference.md#terms-of-trade-gain) on the imports that remain and a loss of the usual triangle:

$$\Delta W = \underbrace{(P^*_0 - P^*_1)\,M_1}_{\text{paid by foreigners}} \;-\; \underbrace{\tfrac12\,(P_1 - P_0)\,\Delta M}_{\text{lost trade}}.$$

**Who pays?** [**Pass-through**](../reference.md#pass-through) is the share of the tariff that shows up in the home price. For a small tariff, with $m$ the elasticity of Home's import demand,

$$\text{pass-through} = \frac{\omega}{\omega + m}.$$

*In words:* the side that can walk away pays less. It is [the ordinary rule of tax incidence](../../public-economics/lessons/02-01-partial-equilibrium-incidence.md).

## Picture

![Home's import demand crosses Foreign's export supply at 60 units and a price of 30. A tariff of 20 cuts imports to 40, raises the Home price to 40 and lowers Foreign's to 20.](assets/03-02-fig1.svg)

## Worked examples

**Example 1.** Home's import demand is $M = 120 - 2P$ and Foreign's export supply is $X = 2P^*$. Free trade: $120 - 2P = 2P$, so $P = 30$ and $M = 60$.

With a tariff $T$: $120 - 2(P^* + T) = 2P^*$, so $P^* = 30 - \frac T2$, $P = 30 + \frac T2$ and $M = 60 - T$. The two sides are equally flexible, so they split the tariff evenly.

$$\Delta W = \frac T2(60 - T) - \frac12\cdot\frac T2\cdot T = 30T - \tfrac34T^2.$$

This is largest at $T = 20$: $P^* = 20$, $P = 40$, $M = 40$, and $\Delta W = 400 - 100 = 300$.

*Check with the rule.* At that point $\omega = \frac{dX}{dP^*}\cdot\frac{P^*}{X} = 2\times\frac{20}{40} = 1$, so the optimal rate is 100 percent, and $20/20$ is 100 percent ✓.

*Foreign's side.* It loses $10\times\frac12(60 + 40) = 500$. Home's 300 cost the world 200. The optimal tariff makes a country richer by making the world poorer, and Foreign has its own customs office. That is [3.3](03-03-trade-wars-and-what-agreements-are-for.md).

**Example 2 (why you'd care): who paid the American tariffs?** Compare the price before tax of goods that got a tariff with similar goods that did not. If foreigners pay, that price falls.

*2018–19.* It did not fall. Mary Amiti, Stephen Redding and David Weinstein found the tariffs passed through essentially completely into import prices. By the end of 2018 they were costing American importers and consumers an extra 3.2 billion dollars a month in tax, and a further 1.4 billion a month in lost trade.

*2025.* The tariffs were several times larger, and Gita Gopinath and Brent Neiman put pass-through at 92 percent. Foreign sellers absorbed about 8.

What optimal tariff does that suggest? Pass-through of $0.92$ means $\omega/m = 0.92/0.08 = 11.5$. With an import demand elasticity $m$ of 2, $\omega = 23$ and $t_{\text{opt}} = 4$ percent. The average US tariff on the books reached about 17 percent in late 2025.

Three cautions before treating 4 as the answer. These estimates cover a year or two, and supply contracts and factories take longer. They compare product with product, so anything that moves *all* prices together, such as [the exchange rate](05-06-reading-an-episode-the-us-tariffs-since-2025.md), drops out. And "import price" means the price at the dock. The price in the shop includes rent, wages and margins that carry no tariff, so consumer prices rise by a smaller percentage: one 2026 estimate puts the effect on consumer prices at about a quarter of the tariff rate.

## Watch out

- **You might think** full pass-through is natural, because "the importer writes the check". Who writes the check is irrelevant. What matters is whether the price before tax moves.
- **You might think** the optimal tariff protects home producers. It is chosen here for the whole country, with no weight on them at all. It is purely a way of using buying power.
- **You might think** a country can tax imports and leave its exports alone. In the long run, with trade balanced, foreigners can only buy from you with what they earn from you. A uniform tax on imports is a uniform tax on exports, a result called [**Lerner symmetry**](../reference.md#lerner-symmetry). It works through a stronger currency or higher home wages.

## One-liner

> A large country can make foreigners pay part of a tariff, and its best rate is one over the elasticity of what they supply; the evidence says that elasticity is high, so mostly they do not pay.

## Problems

**P1 (🟢)** Find the optimal tariff rate for $\omega = 0.5$, $4$ and $20$. For each, find pass-through when $m = 2$. Which goods might have a low $\omega$?

**P2 (🟡)** In Example 1 let $T = 10$. Find both prices, imports, the terms-of-trade gain, the triangle and the net gain to Home. Then find Foreign's loss and the world's. What tariff leaves Home exactly as well off as under free trade?

**P3 (🔴, optional)** A tariff of 25 percent is put on a good whose dock price was 100. Afterwards the dock price before tax is 98. (a) Find pass-through as a share of the tariff paid. (b) The good sells in shops for 250. Shops keep their markup in dollars constant. By what percent does the shop price rise? (c) A politician says "prices rose 9 percent, but the tariff was 25, so foreigners paid two-thirds of it." What is wrong?

<details>
<summary>Solutions</summary>

**P1.** $t = 200\%$, $25\%$ and $5\%$. Pass-through: $0.5/2.5 = 20\%$, $4/6 = 67\%$, $20/22 = 91\%$. Low $\omega$ needs sellers who cannot easily sell elsewhere or produce less: specialized equipment made for one market, perishable crops from a neighbor, oil through a fixed pipeline.

**P2.** $P^* = 25$, $P = 35$, $M = 50$. Terms-of-trade gain $5\times50 = 250$. Triangle $\frac12\times5\times10 = 25$. Net $+225$. Foreign loses $5\times\frac12(60 + 50) = 275$. The world loses 50, which is both triangles. Home breaks even where $30T - \frac34T^2 = 0$, so $T = 40$, twice the optimal tariff.

**P3.** (a) The tax is $0.25\times98 = 24.5$. The importer pays $98 + 24.5 = 122.5$, which is 22.5 more than before. Pass-through is $22.5/24.5 = 92$ percent.

(b) The shop price rises by 22.5 to 272.5, or 9 percent.

(c) It compares a percentage of the shop price with a percentage of the dock price. In dollars, buyers paid 22.5 of the 24.5. The foreigner's share is 2 dollars, or 8 percent. The shop price rose by only 9 percent because most of it never crossed a border.

</details>

## Flashback

**From [2.5](02-05-value-chains-and-multinationals.md) (Value chains and multinationals):** A furniture maker sells at a world price of 200 and buys 120 of wood and fabric. Furniture gets a 15 percent tariff and inputs a 20 percent tariff. Find its effective protection.

<details>
<summary>Solution</summary>

$a = 0.6$. $ERP = (0.15 - 0.6\times0.20)/0.4 = 0.03/0.4 = 7.5$ percent. (Value added goes from 80 to $230 - 144 = 86$.)

</details>

## Connections

- **Backward:** This is [1.3](01-03-the-terms-of-trade.md)'s remark that a large seller should hold back, seen from the buyer's side. Set $\omega = \infty$ and you are back in [3.1](03-01-tariffs-and-quotas-in-a-small-country.md).
- **Forward:** [3.3](03-03-trade-wars-and-what-agreements-are-for.md) lets both countries do it. [5.6](05-06-reading-an-episode-the-us-tariffs-since-2025.md) puts the 2025 numbers together.
- **Sideways:** A single large buyer is a monopsony, the mirror image of [monopoly pricing](../../micro-refresher/lessons/04-02-monopoly-price-discrimination.md). [`conflict-and-bargaining` 6.4](../../conflict-and-bargaining/lessons/06-04-trade-agreements-as-repeated-games.md) took the tariff temptation as given; this is where it comes from. Before joining the WTO, countries did set higher tariffs on goods with inelastic supply, by about 9 percentage points in one study.
