# International Economics · Lesson 3.1: Tariffs and quotas in a small country

> ⏱ ~15 min · Module 3: Trade policy · Builds on: [1.1 Comparative advantage](01-01-comparative-advantage.md), [1.4 Specific factors: the short run](01-04-specific-factors-the-short-run.md), [`micro-refresher` 4.1](../../micro-refresher/lessons/04-01-competition-welfare.md) · Unlocks: [3.2 The optimal tariff, and who pays](03-02-the-optimal-tariff-and-who-pays.md), [3.4 Preferential deals: creation and diversion](03-04-preferential-deals-creation-and-diversion.md)

## Why this matters

A tariff is a tax, and like any tax it does four things: it raises a price, hands money to some people, takes it from others, and destroys a little on the way. This lesson turns that sentence into areas you can compute from a demand curve and a supply curve. The method covers sugar, steel, washing machines and textiles, and the answers have the same shape every time.

## The idea

The world sells a good at 20, and your country is too small to affect that price. The government adds a tax of 10 on each unit that crosses the border. Nobody at home will sell for less than 30 now, including home producers, who pay no tax: why would they, when the competition costs 30?

So the tax on imports raises the price of *everything*, imported or not. Buyers pay 10 more on every unit. On imported units the extra goes to the treasury. On home-made units it goes to the home producer. And two pieces go to nobody. Some units are now made at home at a cost of 25 or 28 when the world would have supplied them for 20: that is waste in production. Some buyers who valued the good at 25 give up buying it, though it could have been had for 20: that is waste in consumption.

A tariff is therefore exactly equal to two policies at once: a tax on buyers and a subsidy to producers, at the same rate. If you only wanted one of them, you have picked a clumsy tool.

## The formal version

Let the world price be $P^*$ and the tariff $T$ per unit (or a rate $t$, so that $T = tP^*$). The home price becomes $P^* + T$. With demand $D(P)$ and home supply $S(P)$, imports are $M = D - S$. Write $M_1$ for imports with the tariff, and label areas as in the picture:

| Who | Change | Area |
|---|---|---|
| Buyers | $-T\cdot\frac12(D_0 + D_1)$ | $-(a+b+c+d)$ |
| Home producers | $+T\cdot\frac12(S_0 + S_1)$ | $+a$ |
| Government | $+T M_1$ | $+c$ |
| **Country** | | $-(b+d)$ |

*In words:* what buyers lose is more than what producers and the treasury gain, by the two triangles.

Each triangle has height $T$, and together their bases are the fall in imports $\Delta M$:

$$\boxed{\ \text{deadweight loss} = \tfrac12\,T\,\Delta M\ }$$

*In words:* half the tariff times the imports it kills. Since $\Delta M$ is itself proportional to $T$, doubling the tariff makes the waste four times as large ([`public-economics` 2.3](../../public-economics/lessons/02-03-excess-burden-and-the-harberger-triangle.md) shows this for any tax).

A [**quota**](../reference.md#import-quota) sets the quantity $M_1$ directly. The home price rises until the gap $D - S$ equals the quota, and the difference between the home and world price becomes a prize for whoever holds the import licenses. This is the [**quota rent**](../reference.md#quota-rent), area $c$. If the licenses are given to foreign sellers, the country loses $b + c + d$.

## Picture

![Demand and home supply with a world price of 20 and a tariff-inclusive price of 30. Areas a, b, c, d mark producer gain, production waste, revenue, and consumption waste.](assets/03-01-fig1.svg)

## Worked examples

**Example 1.** Demand is $D = 100 - P$ and home supply $S = P$. The world price is 20 and the tariff 10.

*Free trade:* $D = 80$, $S = 20$, $M = 60$. *With the tariff:* price 30, $D = 70$, $S = 30$, $M = 40$.

- Buyers lose $10\times\frac12(80 + 70) = 750$.
- Producers gain $10\times\frac12(20 + 30) = 250$.
- Revenue is $10\times40 = 400$.
- The country loses $750 - 250 - 400 = 100$, which is $\frac12\times10\times20$ ✓.

It costs buyers 3 to give producers 1.

*The same thing by quota:* limit imports to 40. The price must satisfy $(100 - P) - P = 40$, so $P = 30$. Everything is the same, except that the 400 is now rent. When the US persuaded Japan to limit its car exports in the 1980s, the rent went to the Japanese car makers.

*A better tool.* If the aim is 30 units of home output, pay producers a subsidy of 10 per unit. They make 30, buyers still pay 20, and the treasury pays 300, of which producers keep 250. The waste is 50 instead of 100, because nobody stopped buying.

**Example 2 (why you'd care): what a saved job costs.** In 2018 the United States put a tariff on imported washing machines. Three economists worked out who paid. Washer prices rose about 12 percent, or 86 dollars. Dryers, which had no tariff, rose by about the same amount, 92 dollars, because people buy them in pairs and sellers split the increase between the two. Buyers paid just over 1.5 *billion* dollars a year more. The Treasury collected 82 *million*. About 1,800 jobs were created.

That is about 815,000 dollars per job, per year. Where did the money go? Not into waste, mostly. It went to manufacturers and sellers, as higher prices: area $a$ on the washers made at home, and more again on the dryers, which paid no tariff at all. This is typical. The triangles are small, the transfers are large, and the transfers are what the lobbying is about.

The US sugar program is the same story with a quota that has lasted for generations. The government's own auditors cite estimates that it costs consumers 2.5 to 3.5 billion dollars a year, for a net loss to the country of about 1 billion.

## Watch out

- **You might think** the foreigner pays the tariff. In this lesson the country is small and the world price does not move, so home buyers pay all of it, whoever hands the money to customs. [3.2](03-02-the-optimal-tariff-and-who-pays.md) lets the price move.
- **You might think** a tariff and an equal quota are the same. They are the same *today*. If demand grows, a tariff lets imports grow and the price stays at 30; a quota keeps imports at 40 and the price climbs (P2). A quota also shields a home monopolist from any pressure at the margin.
- **You might think** small triangles make tariffs harmless. The triangles leave out variety, input costs, lost scale and slower innovation. They also grow with the square of the rate.

## One-liner

> A tariff takes money from every buyer, gives most of it to producers and the treasury, and burns two triangles that grow with the square of the tariff.

## Problems

**P1 (🟢)** Demand is $D = 200 - 2P$ and home supply $S = 2P - 20$. The world price is 30 and the tariff is 10. Find all four areas and the deadweight loss.

**P2 (🟡)** In Example 1, demand grows to $D = 120 - P$. Compare imports, the home price and the loss to buyers relative to free trade under (a) the tariff of 10, (b) the quota of 40.

**P3 (🔴, optional)** A government wants to raise 175 of revenue from the import in Example 1. (a) Show that two different tariffs do it. (b) Which one would you choose, and how much more waste does the other cause? (c) What tariff raises the most revenue, and what is the smallest tariff that stops imports completely?

<details>
<summary>Solutions</summary>

**P1.** Free trade at 30: $D = 140$, $S = 40$, $M = 100$. Tariff, price 40: $D = 120$, $S = 60$, $M = 60$. Buyers lose $10\times130 = 1{,}300$. Producers gain $10\times50 = 500$. Revenue $10\times60 = 600$. Deadweight loss $200 = \frac12\times10\times40$ ✓ (production triangle 100, consumption triangle 100).

**P2.** Free trade now: $D = 100$, $S = 20$, $M = 80$.

(a) Price 30: $D = 90$, $S = 30$, $M = 60$. Buyers lose $10\times95 = 950$.

(b) $120 - P - P = 40$ gives $P = 40$: $D = 80$, $S = 40$. Buyers lose $20\times\frac12(100 + 80) = 1{,}800$. The same 40 imports are now worth a tariff of 20. Growth that a tariff would have passed on to buyers as more imports has gone to producers and license holders as a higher price.

**P3.** Imports are $M = 60 - 2T$, so revenue is $T(60 - 2T)$.

(a) $60T - 2T^2 = 175$ gives $T^2 - 30T + 87.5 = 0$, so $T = 15 \pm\sqrt{137.5} = 15 \pm 11.73$: $T = 3.27$ or $T = 26.7$.

(b) The small one. Waste is $\frac12T(2T) = T^2$: 10.7 against 714. The large tariff kills nearly all the trade it taxes.

(c) Revenue is greatest at $T = 15$ (revenue 450). Imports stop at $T = 30$, when the price reaches the autarky price of 50.

</details>

## Flashback

**From [2.4](02-04-how-big-are-the-gains.md) (How big are the gains?):** A country's home share is 0.8 and its trade elasticity is 4. (a) What are its gains from trade? (b) A policy raises the home share to 0.85. What happens to real income?

<details>
<summary>Solution</summary>

(a) $0.8^{-1/4} - 1 = 5.7$ percent. (b) $(0.85/0.8)^{-1/4} - 1 = -1.5$ percent, before counting any tariff revenue.

</details>

## Connections

- **Backward:** Area $a$ is [1.4](01-04-specific-factors-the-short-run.md)'s gain to the specific factor. A home supply curve slopes up because something in the industry cannot move.
- **Forward:** [3.2](03-02-the-optimal-tariff-and-who-pays.md) makes the country large, which can turn the loss into a gain. [3.5](03-05-industrial-policy.md) asks when any tariff is the right tool. [2.5](02-05-value-chains-and-multinationals.md) has already shown what happens when the taxed good is an input.
- **Sideways:** Since buyers lose 750 in small amounts and producers gain 250 in large ones, you can guess who writes to the legislature: [`political-economy` 4.3](../../political-economy/lessons/04-03-lobbying-protection-for-sale.md) models it. The rule that a government should not distort production is [Diamond and Mirrlees'](../../public-economics/lessons/04-03-production-efficiency-diamond-mirrlees.md).
