# International Economics · Lesson 2.3: Gravity

> ⏱ ~15 min · Module 2: Firms, distance, and the size of the gains · Builds on: [1.2 Wages, many goods, and trade costs](01-02-wages-many-goods-and-trade-costs.md), [2.1 Scale and variety](02-01-scale-and-variety.md) · Unlocks: [2.4 How big are the gains?](02-04-how-big-are-the-gains.md), [3.4 Preferential deals: creation and diversion](03-04-preferential-deals-creation-and-diversion.md), [5.5 Currency unions](05-05-currency-unions.md)

## Why this matters

If you had to predict how much two countries trade and could ask only three questions, ask how big the first one is, how big the second one is, and how far apart they are. The answer will be good. This rule, called gravity, is the most reliable empirical regularity in economics after the fact that demand curves slope down. It also lets you measure things nobody posts a price for: what a border costs, what a trade agreement is worth, what sharing a language does.

## The idea

A big country makes a lot, so everybody buys a lot from it. A big country spends a lot, so it buys a lot from everybody. Multiply the two and you have the pull. Distance is friction: freight, time, unfamiliarity, a phone call at three in the morning.

There is one subtlety, and it took the profession decades to see. What matters is not how far apart two countries are but how far apart they are *compared with their other choices*. New Zealand and Australia are a long way from each other and trade heavily, because everybody else is further. Two countries the same distance apart in the middle of Europe trade much less with each other, because each has twenty closer friends.

## The formal version

Take any of the models so far in which buyers in country $n$ divide spending $E_n$ among sources according to price. Let $S_i$ summarize how good and cheap country $i$'s producers are, and let $\tau_{ni}$ be the iceberg cost of getting goods from $i$ to $n$. The share of $n$'s spending that goes to $i$ is

$$\lambda_{ni} = \frac{S_i\,\tau_{ni}^{-\varepsilon}}{\sum_k S_k\,\tau_{nk}^{-\varepsilon}}.$$

*In words:* each source gets a share in proportion to how attractive it is, delivered, relative to all the others.

The number $\varepsilon$ is the [**trade elasticity**](../reference.md#trade-elasticity): if the cost of buying from one source rises 1 percent, purchases from it fall by $\varepsilon$ percent relative to purchases at home. Different models give it different meanings. In [2.1](02-01-scale-and-variety.md) it is $\sigma - 1$, how replaceable varieties are. In [1.2](01-02-wages-many-goods-and-trade-costs.md) with thousands of goods, it measures how *similar* countries' productivity edges are across goods. In [2.2](02-02-which-firms-export.md) it is how similar firms are. The equation is the same.

Now require that each country's sales add up to its output, $Y_i$. That pins down the $S_i$, and what comes out is the [**gravity equation**](../reference.md#gravity-equation):

$$\boxed{\ X_{ni} = \frac{Y_i\,E_n}{Y_{\text{world}}}\left(\frac{\tau_{ni}}{\Pi_i\,P_n}\right)^{-\varepsilon}\ }$$

*In words:* trade equals what it would be in a world with no frictions, times a penalty for this pair's trade cost *relative to* $\Pi_i$, the average difficulty $i$ has in selling to everyone, and $P_n$, the average difficulty $n$ has in buying from everyone. These averages are called [**multilateral resistance**](../reference.md#multilateral-resistance).

Trade costs are not observed directly, so they are modeled as a product of distance and other things, $\tau_{ni} = \text{dist}_{ni}^{\,\delta}\times\text{border}\times\text{language}\times\cdots$. Estimation then gives the effect of each on trade. A dummy variable with coefficient $\beta$ multiplies trade by $e^{\beta}$. If $\beta$ is positive, that is worth as much as removing a tariff of

$$t = e^{\beta/\varepsilon} - 1.$$

*In words:* divide the effect on trade by the elasticity to get the change in cost that would have produced it.

Keith Head and Thierry Mayer collected 1,835 published estimates. The typical (mean) distance elasticity is $-0.93$. Their preferred trade elasticity, from studies that use tariffs, is $\varepsilon = 5.03$.

## Picture

![Trade against distance with an elasticity of 0.93: 100 at one thousand kilometers, 52 at two, 28 at four, 14 at eight.](assets/02-03-fig1.svg)

## Worked examples

**Example 1 (the back of an envelope).** Country A has a GDP of 4 trillion and is 2,000 km away. Country B has a GDP of 10 trillion and is 6,000 km away. With which do you trade more? Take the ratio, and everything about you cancels:

$$\frac{X_B}{X_A} = \frac{10}{4}\times\left(\frac{6{,}000}{2{,}000}\right)^{-0.93} = 2.5\times0.36 = 0.90.$$

Slightly less with B, although it is two and a half times as large.

*How big are trade costs in total?* The United States makes about 26 percent of the world's output. With no frictions it would buy the other 74 percent of its goods and services from abroad. In 2025 its imports were 14 percent of GDP. Nothing like the frictionless world exists, and tariffs, which averaged under 3 percent until 2025, were a small part of the reason.

**Example 2 (why you'd care): the border that seemed impossible.** In 1995 John McCallum compared trade between two Canadian provinces with trade between a province and an American state. After allowing for size and distance, provinces traded **22 times** as much with each other. The Canada–US border is among the easiest in the world. How can it matter that much?

Watch what a modest border does to a small country. A Small country has 10 percent of the output of a two-country world and Large has 90. There are no costs inside a country, and the border cuts attractiveness by a factor of 4 ($\tau^{-\varepsilon} = 0.25$; with $\varepsilon = 5$ that is a tariff-equivalent of 32 percent). Solving for the resistances gives:

| | Trade with itself, relative to frictionless | Trade across the border |
|---|---|---|
| Small | 4.90 | 0.57 |
| Large | 1.05 | 0.57 |

Cross-border trade is 43 percent below the frictionless level, which is large but believable. The ratio McCallum computed is $4.90/0.57 = 8.6$ for Small and $1.05/0.57 = 1.8$ for Large.

*The reason:* Large barely notices the border, because 90 percent of its suppliers are on its own side. Small suddenly finds nine-tenths of the world expensive, and turns inward. A little trade diverted from a huge partner is an enormous increase in trade with a tiny self. James Anderson and Eric van Wincoop made this point in 2003 and brought the effect of borders between rich countries down to a 20 to 50 percent reduction. In Head and Mayer's survey, the typical home bias amounts to a tariff of $e^{1.55/5.03} - 1 = 36$ percent.

## Watch out

- **You might think** a distance elasticity near 1 means freight is expensive. Dividing by $\varepsilon$, doubling distance raises trade costs only about 14 percent. And the elasticity has not fallen as shipping got cheaper, which suggests that much of "distance" is information, time and networks.
- **You might think** you can estimate the effect of a trade agreement by comparing pairs with and without one. Countries choose whom to sign with, so the two groups differ to begin with, and the bias can run either way. Scott Baier and Jeffrey Bergstrand allowed for that choice in 2007 and found a *larger* effect, about double the trade after ten years. Resistance terms are a separate problem: the survey's typical estimate is 0.47 (60 percent more trade) across all studies, and about 0.28 (32 percent) in those that handle them properly.
- **You might think** gravity shows that proximity makes countries richer. It predicts who trades with whom, not whether the trade is worth much. [2.4](02-04-how-big-are-the-gains.md) does that.

## One-liner

> Trade between two countries is the product of their sizes, shrunk by how hard it is for them to reach each other compared with everyone else.

## Problems

**P1 (🟢)** Your country trades 100 billion a year with a neighbor 1,500 km away with GDP of 2 trillion. Use a distance elasticity of $-0.93$ to predict trade with a country of 6 trillion, 9,000 km away. What if the distance elasticity were $-1.1$?

**P2 (🟡)** In the survey, a regional trade agreement has a coefficient of 0.36 in the structural estimates (the mean) and a common currency 0.87 (the median across all studies). (a) By what percent does each raise trade? (b) Convert the agreement into a tariff equivalent with $\varepsilon = 5.03$. (c) Average tariffs between rich countries were already around 3 percent when many of these agreements were signed. What else must the agreements be doing?

**P3 (🔴, optional)** In Example 2, let $z_S = P_S^{\varepsilon}$ and $z_L = P_L^{\varepsilon}$, so that trade relative to frictionless is $z_S^2$ within Small, $z_L^2$ within Large and $0.25\,z_S z_L$ across. (a) Write the two adding-up conditions (each country's spending shares sum to 1). (b) Verify that $z_S = 2.214$ and $z_L = 1.024$ solve them. (c) Two countries of *equal* size face the same border. Show that both have $z^2 = 1.6$ and that the ratio of internal to cross-border trade is exactly 4, and explain why McCallum's Canada was the special case.

<details>
<summary>Solutions</summary>

**P1.** $100\times\frac62\times6^{-0.93} = 300\times0.189 = 57$ billion. With $-1.1$: $300\times0.139 = 42$ billion.

**P2.** (a) $e^{0.36} - 1 = 43$ percent. $e^{0.87} - 1 = 139$ percent. (The second is hard to believe as a causal effect, and [5.5](05-05-currency-unions.md) returns to it: countries that share a currency share a lot else.)

(b) $e^{0.36/5.03} - 1 = 7.4$ percent.

(c) 7.4 is more than twice what removing a 3 percent tariff could do. The agreements must also lower other costs: customs paperwork, product standards, licensing, and the risk that a tariff will come back. That last one matters to a firm deciding whether to pay [2.2](02-02-which-firms-export.md)'s fixed cost.

**P3.** (a) Small: $0.1\,z_S^2 + 0.9(0.25)z_S z_L = 1$. Large: $0.9\,z_L^2 + 0.1(0.25)z_S z_L = 1$.

(b) Small: $0.1(4.90) + 0.225(2.267) = 0.490 + 0.510 = 1.00$ ✓. Large: $0.9(1.048) + 0.025(2.267) = 0.943 + 0.057 = 1.00$ ✓.

(c) By symmetry $z_S = z_L = z$ and $0.5z^2 + 0.5(0.25)z^2 = 1$, so $z^2 = 1/0.625 = 1.6$. Internal over cross-border is $z^2/(0.25z^2) = 4$, which is just the border effect itself. With unequal sizes, the small country's ratio is inflated and the large one's deflated ($8.6$ and $1.8$, whose geometric mean is 4). Canada is about a tenth of the size of the United States, so looking at Canadian provinces gives the inflated number.

</details>

## Flashback

**From [2.1](02-01-scale-and-variety.md) (Scale and variety):** Cameras need $F = 90$ million dollars and $c = 200$ dollars, and $b = 1/800$. Two countries have markets of 1,800,000 and 1,000,000. Find $n$ and the price in each alone and in the joined market (round $n$ to one decimal).

<details>
<summary>Solution</summary>

$bF = 112{,}500$. First: $n = \sqrt{16} = 4$, $P = 200 + 800/4 = 400$. Second: $n = \sqrt{8.89} = 3.0$, $P = 200 + 800/2.98 = 468$. Joined: $n = \sqrt{24.9} = 5.0$, $P = 200 + 800/4.99 = 360$. Seven firms become five, and both sets of buyers pay less, the smaller country's by more.

</details>

## Connections

- **Backward:** [1.2](01-02-wages-many-goods-and-trade-costs.md)'s five-good chain and [2.1](02-01-scale-and-variety.md)'s varieties lead to the same equation, which is why gravity fits so well and yet cannot tell you which model is right.
- **Forward:** The home share $\lambda_{nn}$ is the only thing [2.4](02-04-how-big-are-the-gains.md) needs to compute the gains from trade. [3.4](03-04-preferential-deals-creation-and-diversion.md) uses "relative to other choices" to ask who loses when two countries sign a deal.
- **Sideways:** Trade data are full of zeros and very uneven noise, so the equation is fitted with [Poisson pseudo-maximum-likelihood](../../econometrics/lessons/05-02-generalized-method-of-moments.md) rather than a regression in logs. Border effects are estimated the same way inside countries, where they pick up [old boundaries](../../institutions-and-development/lessons/06-01-colonial-legacies-what-a-boundary-estimate-identifies.md) too.
