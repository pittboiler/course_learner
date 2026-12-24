# Industrial Organization · Lesson 1.1: The markup

> ⏱ ~15 min · Module 1: Market power · Builds on: [`micro-refresher` 4.2](../../micro-refresher/lessons/04-02-monopoly-price-discrimination.md), [`micro-refresher` 4.3](../../micro-refresher/lessons/04-03-oligopoly.md) · Unlocks: [1.2 Selling several products](01-02-selling-several-products.md), [1.3 What is the market?](01-03-what-is-the-market.md), [1.4 Counting firms](01-04-counting-firms.md)

## Why this matters

When a drug's patent ends, other makers may copy it. The United States drug regulator looked at every drug that first met a copy between 2015 and 2017. With one copy on sale, its maker typically charged 39 percent less than the maker of the brand had. With four, 79 percent less. With six or more, over 95 percent less. The pills did not change, and neither did the cost of making them. What changed was, above all, the number of places a buyer could go. This course is about that gap between price and cost: who has it, how they keep it, and when it should worry us.

## The idea

A firm chooses its price by asking one question. *If I raise it a little, how many customers will I lose?* If the answer is "nearly all", the price must stay near cost. If the answer is "hardly any", it can go far above.

What matters is the demand facing *this firm* and not the demand for the product. People will not stop buying fuel because one station raised its price. They will drive across the road. So a firm's power depends on its customers' next best choice.

Be careful with what a high price proves. A video game costs almost nothing to copy and sells for 60. The gap is huge, and the studio may still be losing money, because the gap has to pay for five years of work. **A high markup is not the same as a high profit.**

## The formal version

Let $p$ be the price, $c$ the marginal cost (the cost of one more unit), and $\varepsilon$ the percentage of sales lost when the price rises by one percent. We write [$\varepsilon$](../reference.md#own-price-elasticity) as a positive number throughout this course. The best price satisfies the [**Lerner rule**](../reference.md#lerner-rule) from [`micro-refresher` 4.2](../../micro-refresher/lessons/04-02-monopoly-price-discrimination.md):

$$\boxed{\ \frac{p - c}{p} = \frac{1}{\varepsilon}\ } \qquad\text{or}\qquad p = \frac{\varepsilon}{\varepsilon - 1}\,c.$$

*In words:* the margin, as a share of the price, is one over the elasticity. Lose 4 percent of sales for each 1 percent of price, and you can keep a margin of one quarter.

**Where the elasticity comes from.** Let a firm have share $s$ of a market. The rest is supplied by small rivals who sell more when the price rises. The firm sells what is left over, its [**residual demand**](../reference.md#residual-demand). Its elasticity is

$$\varepsilon = \frac{\varepsilon_M + (1 - s)\,\eta}{s},$$

where $\varepsilon_M$ is the elasticity of the whole market's demand and $\eta$ (eta) is the rivals' elasticity of supply. *In words:* a price rise loses sales in two ways, to buyers who give up and to rivals who step in, and a small firm feels both more.

**Pass-through.** If cost rises by 1, the price rises by the [**pass-through rate**](../reference.md#pass-through). With a straight demand line it is one half. With constant elasticity it is $\frac{\varepsilon}{\varepsilon - 1}$, which is more than one. *In words:* how much of a cost change reaches the buyer depends on the shape of demand, and not on whether the seller is greedy.

**Markup and profit.** Profit is $(p - c)\,q - F$, with $F$ the fixed cost. If firms can enter freely, they do so until the margin only just covers $F$. Then the markup is high and the profit is zero.

## Picture

![Bars showing the price of a generic drug as a percentage of the brand price: 61 with one generic maker, 46 with two, 21 with four and under 5 with six or more.](assets/01-01-fig1.svg)

## Worked examples

**Example 1: a coffee cart.** A cart sells $q = 300 - 50p$ cups a day. A cup costs 2 to make and the pitch costs 100 a day. Profit before the pitch is $(p - 2)(300 - 50p)$. Set the derivative to zero: $300 - 100p + 100 = 0$, so $p = 4$. It sells 100 cups and clears $200 - 100 = 100$.

Check the rule. The elasticity at that price is $50 \times \frac{4}{100} = 2$, and the margin is $\frac{4 - 2}{4} = \frac12$. They agree. Now let the cost rise to 3. The best price is $4.50$. The cart passes on half of the increase and absorbs the other half.

**Example 2 (why you'd care): the power of a big producer.** An oil exporter has 40 percent of the market. In the first year or two, drivers and rival wells hardly respond: $\varepsilon_M = 0.3$ and $\eta = 0.2$. Then

$$\varepsilon = \frac{0.3 + 0.6\times0.2}{0.4} = 1.05.$$

The rule asks for a price 21 times cost. Over ten years people buy smaller cars and rivals drill: $\varepsilon_M = 0.8$, $\eta = 0.6$. Now $\varepsilon = \frac{0.8 + 0.6\times0.6}{0.4} = 2.9$ and the margin falls to about a third, a price of $1.5$ times cost. The same exporter, with the same share, is very strong this year and only moderately strong this decade. Each high price today also speeds up the response that will weaken it. (The elasticities are made up for the example. The pattern of small now and larger later is typical.)

## Watch out

- **You might think** a firm with no rivals can charge anything. It is limited by the customers who would rather go without. A seller of one product with a positive cost always works where demand is elastic, $\varepsilon > 1$. If $\varepsilon$ is below one, a higher price brings more revenue at lower cost, so it has not finished raising it.
- **You might think** a big gap between price and marginal cost proves a lack of competition. Compare the gap with the fixed cost it has to cover. Software, drugs, films and airlines have high markups in good and bad years alike.
- **You might think** marginal cost is in the accounts. Accounts give average cost, which spreads rent and research over each unit. A lot of this course is about getting around that. [7.3](07-03-from-demand-to-costs.md) recovers marginal cost from prices.

## One-liner

> A price is cost plus the power to lose few customers, and that power is as large as the customers' next best choice is bad.

## Problems

**P1 (🟢)** A bakery's cakes have an elasticity of 5 and cost 12 to make. (a) What is the best price? (b) A rival opens next door and the elasticity becomes 7. What is the new price?

**P2 (🟡)** A game costs 5 million to develop and 10 per copy to sell. It sells 100,000 copies at 60. (a) What is the margin as a share of the price? (b) What is the profit? (c) A law caps the margin at half of the price. What happens to this game, and to the next one?

**P3 (🔴, optional)** Demand is $q = A p^{-\varepsilon}$ with constant $\varepsilon = 3$. (a) Show that a rise in cost of 1 raises the price by $1.50$. (b) A tax of 1 per unit is put on a monopolist with this demand, and on one with straight-line demand. Who passes on more, and why is "they passed on more than the whole tax" not evidence of a conspiracy?

<details>
<summary>Solutions</summary>

**P1.** (a) $p = \frac54\times12 = 15$. (b) $\frac76\times12 = 14$.

**P2.** (a) $\frac{50}{60} = 83$ percent. (b) $50\times100{,}000 - 5{,}000{,}000 = 0$. (c) The price could be at most 20. Even with many more buyers, it would need $500{,}000$ copies at a margin of 10 to break even. This game is already made, so its buyers gain. The next one may not be made. That trade-off is the subject of [6.4](06-04-patents.md).

**P3.** (a) $p = \frac{3}{2}c$, so each unit of cost adds $1.5$. (b) The first passes on $1.5$ and the second $0.5$. A tax is a cost, and the pass-through is set by the curvature of demand. A single seller acting alone can pass on more than all of it.

</details>

## Connections

- **Backward:** [`micro-refresher` 4.2](../../micro-refresher/lessons/04-02-monopoly-price-discrimination.md) derived the Lerner rule for a single monopolist. [`micro-refresher` 4.3](../../micro-refresher/lessons/04-03-oligopoly.md) found the Cournot price, and there each firm's elasticity is $\varepsilon_M/s$, the case $\eta = 0$.
- **Forward:** [1.2](01-02-selling-several-products.md) gives the firm a second product. [1.3](01-03-what-is-the-market.md) turns "next best choice" into a test for where a market ends.
- **Sideways:** [`public-economics` 2.1](../../public-economics/lessons/02-01-partial-equilibrium-incidence.md) splits a tax between buyers and sellers in competitive markets. [`international-economics` 2.2](../../international-economics/lessons/02-02-which-firms-export.md) uses demand with a constant elasticity for exporters. What the accounts do say about costs and margins is [`accounting-and-finance` 2.1](../../accounting-and-finance/lessons/02-01-return-on-capital.md).
