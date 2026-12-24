# International Economics · Lesson 3.4: Preferential deals: creation and diversion

> ⏱ ~15 min · Module 3: Trade policy · Builds on: [3.1 Tariffs and quotas in a small country](03-01-tariffs-and-quotas-in-a-small-country.md), [2.3 Gravity](02-03-gravity.md), [3.3 Trade wars and what agreements are for](03-03-trade-wars-and-what-agreements-are-for.md) · Unlocks: [5.5 Currency unions](05-05-currency-unions.md)

## Why this matters

Nearly every country has promised some of its partners something better than it gives everyone else: the European Union, North America's agreement, hundreds of smaller deals. It sounds like a step toward free trade. Jacob Viner pointed out in 1950 that it may be a step away. A preferential deal can make a country poorer, and you can compute when.

## The idea

You tax wine from everywhere at the same rate, and you buy from Chile, the cheapest producer. Now you sign a deal with your neighbor, whose wine costs a little more to make. The neighbor's wine enters free, Chile's still pays the tax, and in your shops the neighbor's is now cheaper. Everyone switches.

Two things have happened. Wine is cheaper in your shops, so people drink more and your own most expensive vineyards close. That is **trade creation**, and it is good. But the wine you were already importing now comes from someone who uses more resources to make it. Your customers do not notice, because they used to pay Chile's low cost plus a tax, and the tax came back to you through the treasury. Now the tax revenue is gone, and part of it has turned into the neighbor's higher cost. That is **trade diversion**, and it is a loss.

The name of the arrangement is no help. It depends on how the partner's cost compares with the world's, and on how high the tariff was.

## The formal version

A small country faces a world price $P^*$ and charges everyone $T$, so its home price is $P^* + T$ and imports are $M_0$. It removes the tariff for a partner whose price is $P_R$, with $P^* < P_R < P^* + T$. The home price falls to $P_R$ and imports rise to $M_1$, all from the partner.

- [**Trade creation**](../reference.md#trade-creation) is the new trade. Its value is two triangles with height equal to the fall in the home price:

$$\text{creation} = \tfrac12\,(P^* + T - P_R)(M_1 - M_0).$$

- [**Trade diversion**](../reference.md#trade-diversion) is the old trade moved to a dearer source:

$$\text{diversion} = (P_R - P^*)\,M_0.$$

$$\boxed{\ \Delta W = \text{creation} - \text{diversion}\ }$$

*In words:* you gain on the trade you did not have before, and you lose on the trade you did.

So a deal is likely to be good when the original tariff was high, the partner is nearly as cheap as the world's best, you already bought mostly from the partner, and demand responds strongly to price.

**Two kinds of bloc.** In a [**free-trade area**](../reference.md#free-trade-area) members drop tariffs on each other and keep their own toward outsiders. In a [**customs union**](../reference.md#customs-union) they also share one external tariff. A free-trade area needs [**rules of origin**](../reference.md#rules-of-origin), which say how much of a good must be made inside to count. *In words:* otherwise everything would enter through the member with the lowest tariff.

**It can always be done well.** Murray Kemp and Henry Wan proved in 1976 that any group of countries can form a customs union that harms nobody, inside or out: set the common external tariff so that trade with outsiders stays exactly as it was, and share the gains inside. *In words:* diversion is a choice of external tariff, not a law of nature.

## Picture

![World price 20, partner price 24, world price plus tariff 30. The price fall from 30 to 24 creates two triangles of 18; the 40 units already imported now cost 4 more each, a rectangle of 160.](assets/03-04-fig1.svg)

## Worked examples

**Example 1.** Use [3.1](03-01-tariffs-and-quotas-in-a-small-country.md)'s country: $D = 100 - P$, $S = P$, $P^* = 20$, $T = 10$. The home price is 30 and it imports $M_0 = 40$ from the world. It signs a deal with a partner that sells at 24.

The price falls to 24: $D = 76$, $S = 24$, $M_1 = 52$.

- Creation: $\frac12\times6\times12 = 36$.
- Diversion: $4\times40 = 160$.
- $\Delta W = -124$.

*The long way:* buyers gain $6\times73 = 438$, producers lose $6\times27 = 162$, the treasury loses 400. $438 - 162 - 400 = -124$ ✓. Buyers are delighted. The country is poorer.

*Now with a cheaper partner, at 21:* $M_1 = 58$, creation is $\frac12\times9\times18 = 81$, diversion is $1\times40 = 40$, and $\Delta W = +41$. The break-even partner price is 21.7.

**Example 2 (why you'd care): two real blocs.** *Britain, 1973.* On joining the European Community, Britain put the Community's high farm tariffs on food from Australia and New Zealand, which it had bought cheaply for generations, and bought from Europe at higher prices. For food this was diversion in its purest form. For manufactures, where Europe was efficient and close, it was mostly creation. Economists still argue over the net figure for the early years. Most find that the long-run effect was clearly positive, through competition and scale more than through triangles.

*North America, 1994.* Lorenzo Caliendo and Fernando Parro fed the tariff changes of the North American agreement into a gravity model with input chains ([2.3](02-03-gravity.md), [2.5](02-05-value-chains-and-multinationals.md)). Trade within the bloc rose by 41 percent for the United States, 118 for Mexico and 11 for Canada. Welfare rose 1.31 percent in Mexico and 0.08 percent in the United States, and *fell* 0.06 percent in Canada. Huge changes in trade, small changes in income, and one loser. Canada already had free trade with the United States since 1989, so for it the deal mostly meant sharing its preference with a new rival.

The second case shows a general point. **The value of a preference is that others do not have it.** Every new agreement a partner signs erodes yours, which is why countries left out of a bloc rush to join.

## Watch out

- **You might think** more trade with a partner proves a deal worked. Diversion raises trade with the partner too. You need trade with *outsiders*: if it fell by as much, nothing was created.
- **You might think** a low price for buyers means a gain. In Example 1 the price fell by 6 and the country lost. The missing 400 of tariff revenue has to be made up by some other tax.
- **You might think** free-trade areas make trade free. A good part of the trade that qualifies for a preference (about a quarter, in one World Trade Organization estimate) pays the ordinary tariff anyway, often because proving origin costs more than the tariff. When the ordinary tariff rises, as it did in 2025, firms suddenly fill in the forms.

## One-liner

> A trade deal helps by the trade it creates and hurts by the trade it reroutes, so ask how much dearer the partner is than the world, and how much you were buying already.

## Problems

**P1 (🟢)** With $D = 80 - P$, $S = P - 10$, $P^* = 15$ and $T = 10$, a deal is signed with a partner whose price is 18. Find creation, diversion and the net effect.

**P2 (🟡)** In Example 1 with the partner at 24, suppose the country also cuts its tariff on *outsiders* when it signs. (a) What external tariff makes buyers indifferent between the partner and the world? (b) What is the welfare change from today if the external tariff is cut to 2? (c) What does this suggest about how to judge a preferential deal?

**P3 (🔴, optional)** A country exports textiles to a big market that charges everyone 15 percent. It negotiates free access. Two years later the big market gives free access to a cheaper rival. (a) Using the ideas of this lesson, describe the exporter's gain from the first deal and what the second deal does to it. (b) The exporter's government says the big market "broke the agreement". Did it? (c) What would it have had to negotiate to be protected, and why would the big market refuse?

<details>
<summary>Solutions</summary>

**P1.** Before: price 25, $D = 55$, $S = 15$, $M_0 = 40$. After: price 18, $D = 62$, $S = 8$, $M_1 = 54$. Creation $\frac12\times7\times14 = 49$. Diversion $3\times40 = 120$. Net $-71$.

**P2.** (a) $24 - 20 = 4$. Below 4, outsiders win back the market.

(b) The price is 22 and all imports come from the world at 20: $D = 78$, $S = 22$, $M = 56$, tariff revenue $2\times56 = 112$. Buyers gain $8\times74 = 592$, producers lose $8\times26 = 208$, revenue falls from 400 to 112. $\Delta W = 592 - 208 - 288 = +96$. (Check: free trade would gain 100, the whole deadweight loss of the tariff of 10. A tariff of 2 leaves waste of $T^2 = 4$.)

(c) Judge the deal together with the external tariff. If outside tariffs come down as inside ones go to zero, creation survives and diversion disappears. That is Kemp and Wan's point.

**P3.** (a) At first the exporter sells at the market's tariff-inclusive price, so it collects up to 15 percent more per unit: the tariff revenue that the big market used to keep. When the rival enters, the price in the market falls toward the rival's cost, and the premium disappears. It may lose sales as well.

(b) No. Its own access is exactly what was promised. What it lost is a preference *relative to others*, and nobody promised that.

(c) A promise not to give the rival equal treatment. The big market refuses because that would commit it to buying from a dearer source: it would be promising to divert its own trade forever.

</details>

## Flashback

**From [3.2](03-02-the-optimal-tariff-and-who-pays.md) (The optimal tariff, and who pays):** Home's import demand is $M = 90 - P$ and Foreign's export supply is $X = 2P^*$. Find the free-trade price and imports. Then find both prices and pass-through for a tariff of 15.

<details>
<summary>Solution</summary>

$90 - P = 2P$: $P = 30$, $M = 60$. With the tariff: $90 - P^* - 15 = 2P^*$, so $P^* = 25$ and $P = 40$, $M = 50$. The home price rose by 10 of the 15, so pass-through is 67 percent. Supply is twice as responsive as demand, so buyers bear twice as much: $2/(2+1)$ ✓.

</details>

## Connections

- **Backward:** This is [3.1](03-01-tariffs-and-quotas-in-a-small-country.md)'s picture with a third price in it. It breaks MFN from [3.3](03-03-trade-wars-and-what-agreements-are-for.md), and the WTO allows it for deals that cover substantially all trade between the members.
- **Forward:** [5.5](05-05-currency-unions.md) asks the same question about sharing a currency.
- **Sideways:** That removing one distortion can make things worse while another remains is the [theory of the second best](../../public-economics/lessons/02-04-second-best-and-the-marginal-cost-of-public-funds.md), and this was one of its first examples. [`international-relations` 5.2](../../international-relations/lessons/05-02-the-european-union.md) covers the European Union as a political project, which is what it mainly was.
