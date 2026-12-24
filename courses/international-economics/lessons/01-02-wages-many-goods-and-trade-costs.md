# International Economics · Lesson 1.2: Wages, many goods, and trade costs

> ⏱ ~15 min · Module 1: Why countries trade, and who gains · Builds on: [1.1 Comparative advantage](01-01-comparative-advantage.md) · Unlocks: [2.3 Gravity](02-03-gravity.md), [4.4 Price levels and the real exchange rate](04-04-price-levels-and-the-real-exchange-rate.md)

## Why this matters

Trade with a poor country raises two opposite fears. Here: how can our workers compete with wages like theirs? There: how can our firms compete with productivity like theirs? They cannot both be right, and comparing wages with productivity shows why neither is. The same comparison tells you which goods a country makes, and why a haircut is not imported.

## The idea

A buyer does not care about hours or wages separately. They care about what a thing costs, which is hours times the wage. If your worker earns two and a half times as much as mine but makes three cars while mine makes one, your cars are cheaper. If yours makes only twice as many sofas as mine, my sofas are cheaper.

So line up all goods by how much better your workers are at making them. Your wage advantage draws a line across that list. You make everything above the line, and I make everything below it.

Where does the line fall? If your wage were much higher, you could sell very little, your workers would be idle, and the wage would drop. If it were much lower, everybody would buy everything from you, and there would not be enough of you. The wage settles where the world wants exactly as much of your labor as there is.

## The formal version

Number the goods so that Home's productivity edge falls as we go down the list. For good $j$ define

$$A_j = \frac{a_{Lj}^*}{a_{Lj}},$$

the hours Foreign needs for each hour Home needs. Let $w$ and $w^*$ be hourly wages, in the same money. Unit costs are $w a_{Lj}$ and $w^* a_{Lj}^*$. Home is the cheaper source when $w a_{Lj} < w^* a_{Lj}^*$, that is, when

$$\boxed{\ A_j > \frac{w}{w^*}\ }$$

*In words:* a country makes the goods in which its productivity edge is bigger than its wage edge.

This is the [**chain of comparative advantage**](../reference.md#chain-of-comparative-advantage), cut at the [**relative wage**](../reference.md#relative-wage).

**What sets the relative wage.** Suppose buyers everywhere spend an equal share of income on each of $N$ goods, and Home ends up making $k$ of them. World income is $wL + w^*L^*$, and Home earns the share spent on its goods:

$$wL = \frac kN\left(wL + w^*L^*\right) \quad\Longrightarrow\quad \frac{w}{w^*} = \frac{k}{N-k}\cdot\frac{L^*}{L}.$$

*In words:* the more goods the world buys from you, and the fewer of you there are, the higher your wage. The equilibrium is the $k$ for which this wage really does make Home cheapest in exactly $k$ goods.

**Trade costs.** Suppose that to deliver one unit abroad you must ship $\tau \ge 1$ units, and the rest is used up on the way. This is the [**iceberg trade cost**](../reference.md#iceberg-trade-cost). Home can now export good $j$ only if $\tau w a_{Lj} < w^* a^*_{Lj}$, and Foreign can export it only if $\tau w^* a^*_{Lj} < w a_{Lj}$. So

$$\text{Home exports if } A_j > \tau\,\frac{w}{w^*}, \qquad \text{Home imports if } A_j < \frac1\tau\,\frac{w}{w^*}.$$

*In words:* shipping cuts the list in two places instead of one. Goods between the cuts are [**nontraded**](../reference.md#nontraded-goods): each country makes its own, because no edge there is big enough to pay the freight.

## Picture

![Bars of Foreign hours over Home hours: chips 8, machinery 5, cars 3, furniture 2, shirts 1. A line at the relative wage of 2.5 separates Home's goods from Foreign's.](assets/01-02-fig1.svg)

## Worked examples

**Example 1 (find the wage).** Five goods, equal spending on each. Home has $L = 300$ million hours, Foreign $L^* = 500$ million.

| Good | Home hours | Foreign hours | $A_j$ |
|---|---|---|---|
| Chips | 1 | 8 | 8 |
| Machinery | 2 | 10 | 5 |
| Cars | 5 | 15 | 3 |
| Furniture | 4 | 8 | 2 |
| Shirts | 3 | 3 | 1 |

Try $k = 3$: $w/w^* = \frac32\cdot\frac{500}{300} = 2.5$. At 2.5 Home is cheapest where $A_j > 2.5$: chips, machinery, cars. That is three goods, so it is consistent.

Try $k = 2$: $\frac23\cdot\frac53 = 1.11$, but at that wage Home would also be cheapest in cars and furniture. Inconsistent, and so are the others. Home's workers earn 2.5 times what Foreign's do.

**Example 2 (why you'd care): the two fears.** Set $w^* = 1$, so $w = 2.5$.

*"Their low wages will undercut us."* Foreign's hour costs 60 percent less, and it still cannot sell cars: a car costs it $15\times1 = 15$ and costs Home $5\times 2.5 = 12.5$. The wage gap is not an unfair advantage. It is the *result* of the productivity gap, and it sits in the middle of it: bigger than Home's edge in shirts, smaller than its edge in chips.

*"Their productivity will crush us."* It does not. Home is better at everything, and at 2.5 times the wage it is still the dearer place to make furniture and shirts, so those are Foreign's to sell. Nor does trade exploit the low-wage country. Compare Foreign's worker with the same worker without trade. An hour bought $1/8 = 0.125$ of a chip alone and buys $1/2.5 = 0.4$ now. In machinery it goes from 0.1 to 0.2, in cars from 0.067 to 0.08. Nothing got dearer. Home's hour buys 25 percent more furniture and two and a half times as many shirts.

Low wages reflect low productivity. The way to raise them is to raise productivity; refusing to trade takes away the gain and leaves the productivity where it was.

**With freight.** Let $\tau = 1.5$ and hold the relative wage at 2.5 for the moment. Home exports where $A_j > 3.75$: chips and machinery. It imports where $A_j < 1.67$: shirts. Cars and furniture are made in both countries. Haircuts have an enormous $\tau$, which is why they are local everywhere, and why their price depends on local wages. [4.4](04-04-price-levels-and-the-real-exchange-rate.md) uses that to explain why poor countries are cheap.

## Watch out

- **You might think** a country can be priced out of everything. If it were, nobody would hire its workers, and its wage (or its currency) would fall until something became cheap. The wage adjusts. This is a statement about where things settle; [3.6](03-06-import-shocks-and-adjustment.md) is about how long and painful the road can be.
- **You might think** a relative wage equal to the *average* productivity edge is required. Home's edges here run from 1 to 8. The wage is pinned by the goods near the cut and by how many workers each side has.
- **You might think** equal productivity in one good means equal competition there. Home and Foreign are equally good at shirts, and Foreign makes all of them, because Home's workers have something better to do.

## One-liner

> A country exports where its productivity edge beats its wage edge, imports where it does not, and makes at home whatever costs more to ship than either edge is worth.

## Problems

**P1 (🟢)** In Example 1, suppose the relative wage were 4 for some reason. Which goods would Home make? Use the equation for the wage to say why 4 cannot last.

**P2 (🟡)** Return to $w/w^* = 2.5$ and let trade costs fall from $\tau = 1.5$ to $\tau = 1.1$, with the relative wage held at 2.5. Which goods change status? Which *consumers* gain from the change, and in which goods?

**P3 (🔴, optional)** Foreign grows to $L^* = 800$ million hours. (a) Show that neither $k = 3$ nor $k = 2$ is consistent. (b) Explain why the relative wage must then be exactly 3, with cars made in both countries, and find the share of the world's car spending that goes to Home. (c) Are Home's workers better or worse off than when $L^* = 500$?

<details>
<summary>Solutions</summary>

**P1.** Home would make chips and machinery only ($8, 5 > 4 > 3$). With $k = 2$ the world's spending supports a relative wage of only $\frac23\cdot\frac53 = 1.11$. At a wage of 4 there is far too little demand for Home labor, workers are idle, and the wage falls.

**P2.** Home exports where $A_j > 1.1\times2.5 = 2.75$: chips, machinery and now cars ($3$). It imports where $A_j < 2.5/1.1 = 2.27$: shirts and now furniture ($2$). Nothing is nontraded any more. Foreign's car buyers gain (they used to pay their own cost of 15, and now pay $1.1\times12.5 = 13.75$), and Home's furniture buyers gain ($4\times2.5 = 10$ before, $1.1\times 8 = 8.8$ now). Buyers of chips, machinery and shirts gain too, because freight is a smaller part of what they pay.

**P3.** (a) $k = 3$: $w/w^* = \frac32\cdot\frac83 = 4$. But $A_{\text{cars}} = 3 < 4$, so Home would not be cheapest in cars. $k = 2$: $\frac23\cdot\frac83 = 1.78$. But then Home is cheapest in cars ($3 > 1.78$) and in furniture ($2 > 1.78$). Neither works.

(b) At any wage above 3 Home loses cars and there is too little demand for its labor. At any wage below 3 it has all the cars and there is too much. At exactly 3 the two countries' cars cost the same and buyers will split. Set $w^* = 1$, $w = 3$. Home's income is $900$ and world income is $900 + 800 = 1{,}700$, so each good gets $340$. Chips and machinery bring Home 680, so it needs $220$ from cars, a share of $220/340 = 65$ percent.

(c) Better off. $w/w^*$ rose from 2.5 to 3, so furniture and shirts, which Home buys, cost it fewer hours, and nothing Home makes costs more. A bigger trading partner is good for you when it makes what you buy. This is a preview of [the terms of trade](01-03-the-terms-of-trade.md).

</details>

## Connections

- **Backward:** With two goods the chain is just [1.1](01-01-comparative-advantage.md)'s table, and $w/w^*$ lies between the two productivity ratios for the same reason $p$ lay between two costs.
- **Forward:** [1.3](01-03-the-terms-of-trade.md) studies what moves the relative price. [2.3](02-03-gravity.md) replaces five goods with a continuum and gets the gravity equation. [4.4](04-04-price-levels-and-the-real-exchange-rate.md) uses nontraded goods to explain price levels, and [4.6](04-06-overshooting.md) asks what happens when wages are slow and the currency has to do the moving.
- **Sideways:** "Wages equal productivity" is [`macro-refresher` 2.1](../../macro-refresher/lessons/02-01-production-and-who-gets-what.md)'s marginal-product rule, which holds inside one country. Here the *relative* wage of two countries is set by the whole list of goods at once.
