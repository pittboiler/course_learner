# Industrial Organization · Lesson 2.4: Bundles

> ⏱ ~15 min · Module 2: Pricing · Builds on: [1.2 Selling several products](01-02-selling-several-products.md), [2.3 Versions](02-03-versions.md) · Unlocks: [5.5 Shutting rivals out](05-05-shutting-rivals-out.md)

## Why this matters

You want two channels and the cable company sells you two hundred. Word processors come with spreadsheets, burgers with fries, and films used to reach cinemas in blocks that included some very bad ones. Customers feel cheated: why pay for what I do not want? The usual reason is not that the company is hiding junk in the box. Bundles are a way to price when tastes differ, and they work best when tastes differ in *different directions*.

## The idea

Two people want two magazines. Ann would pay 100 for the first and 40 for the second. Bob is the other way round. If you sell the magazines separately, you have to choose between a high price that reaches one person and a low price that reaches both.

Now look at the pair. Ann would pay 140 for both. So would Bob. Put together, two very different people look exactly alike. One price of 140 fits both, and nobody is left out and nobody gets a bargain.

The more things you add, the better this works. One person loves sports and hates cooking shows, and another the reverse. The *total* that each would pay for a hundred channels varies much less than what they would pay for any single one. Bundling averages people out.

## The formal version

A [**pure bundle**](../reference.md#pure-bundling) sells the goods only together. [**Mixed bundling**](../reference.md#mixed-bundling) sells them together and also apart, with a discount for the pair.

**Two goods.** Let each buyer's values $v_1, v_2$ be independent and spread evenly from 0 to 1, with zero cost. Sold alone, each good has a best price of $\frac12$ and brings $\frac14$, so $0.50$ for the two. A bundle at price $P \le 1$ is refused only by buyers with $v_1 + v_2 < P$, a triangle of area $\frac12P^2$. Profit is $P(1 - \frac12P^2)$, which is largest at

$$P = \sqrt{\tfrac23} = 0.82, \qquad \text{profit } 0.54.$$

*In words:* the bundle costs less than the two separate prices added together, reaches two thirds of the buyers, and earns 9 percent more.

**Many goods.** With $n$ independent goods the total value of the bundle is close to $\frac{n}{2}$ for nearly everyone, by the law of large numbers ([`prob-stat-refresher` 3.2](../../prob-stat-refresher/lessons/03-02-sums-and-law-of-large-numbers.md)). A price a little below that sells to almost all. Profit per good climbs toward $\frac12$, *all* of the surplus, twice what separate sales bring.

**What works against it.**

- **Cost.** If a unit costs something to make, a bundle forces it on people who value it less than its cost. Bundling suits software and channels, and does not suit cars and boats.
- **Similar tastes.** If the buyers who love one good also love the other, the pair is as varied as the parts and nothing is averaged out.

## Picture

![Profit per good against the number of goods in the bundle: 0.25 for one good, 0.34 for ten and 0.40 for forty, rising slowly toward the average value of 0.50.](assets/02-04-fig1.svg)

## Worked examples

**Example 1: the best plan.** Three buyers and two goods, each costing 20 to make.

| | Good 1 | Good 2 | Both |
|---|---|---|---|
| Ann | 90 | 10 | 100 |
| Bob | 50 | 50 | 100 |
| Cat | 10 | 90 | 100 |

- *Separate, each at 90:* two units sold, profit $2\times70 = 140$. (At 50 each: four units, $4\times30 = 120$.)
- *Pure bundle at 100:* three pairs, profit $3\times60 = 180$.
- *Mixed: bundle at 100, singles at 89:* Ann gets 1 by buying good 1 alone and 0 from the bundle, so she buys good 1 only. Cat does the same with good 2. Bob takes the pair. Profit $69 + 69 + 60 = 198$.

Mixed bundling wins because it stops selling Ann a second good that costs 20 and is worth 10 to her.

**Example 2 (why you'd care): should cable be sold by the channel?** Lawmakers have often proposed it. The simple hope is that you pay for ten channels and save the rest. Gregory Crawford and Ali Yurukoglu built a model of the whole chain, from channels to cable companies to viewers, and simulated the rule. If the fee paid to each channel had stayed the same, viewers would have gained. But the fees would not stay. A channel that now reaches everybody would reach only its fans, and it would charge much more for each. They estimated that these fees would rise by 103 percent. The gain to viewers then disappears: their surplus changes by somewhere between $-5.4$ and $+0.2$ percent.

You are not paying for the channels that you do not watch. You are paying for the ones you do, and the bundle price is spread across people whose favorites differ from yours.

## Watch out

- **You might think** a bundle discount is a loss on each part. The seller compares it with the sales it would not have made.
- **You might think** bundling is a way to force a weak product on people who want a strong one. That argument needs care. If a buyer values the junk at zero, tying it to the good product cannot raise what they will pay. The harmful version of the story is about rivals and not about buyers, and is in [5.5](05-05-shutting-rivals-out.md).
- **You might think** the effect grows quickly. Look at the picture: 0.27 per good with two, 0.31 with five, 0.40 with forty. The first few goods do not get you far.

## One-liner

> People disagree about each thing and agree more about the whole box, so price the box.

## Problems

**P1 (🟢)** Dee values a map at 30 and a guidebook at 12. Eli values them at 18 and 26. Costs are zero. (a) Find the best separate prices and the revenue. (b) Find the best bundle price and the revenue.

**P2 (🟡)** (a) Repeat P1 with Eli's values changed to 32 and 14. Does the bundle help? Why? (b) In P1, let each item cost 15 to make. Compare separate prices and the bundle.

**P3 (🔴, optional)** (a) Derive the price $\sqrt{2/3}$ and the profit. (b) Total surplus is what buyers' goods are worth, since costs are zero. Of the possible total of 1 (two goods worth $\frac12$ on average), how much is realized with separate prices? (c) With the bundle, those who do not buy have $v_1 + v_2 < P$, and the average total value in that triangle is $\frac23P$. Find the surplus realized. Which is better for society?

<details>
<summary>Solutions</summary>

**P1.** (a) Map: 30 (one buyer, 30) or 18 (two, 36). So 36. Guidebook: 26 (one, 26) or 12 (two, 24). So 26. Total 62. (b) Totals 42 and 44. At 42 both buy: 84.

**P2.** (a) Totals are 42 and 46: bundle at 42 brings 84. Separate: map at 30 brings 60, guidebook at 12 brings 24, together 84. No help. Eli values both a little more than Dee, so there is nothing to average out. (b) Separate: map at 30 earns 15 (at 18, $2\times3 = 6$), guidebook at 26 earns 11. Total 26. Bundle at 42: $2\times(42 - 30) = 24$. Now separate is better, because the bundle makes Dee take a guidebook worth 12 that costs 15.

**P3.** (a) $1 - \frac32P^2 = 0$, so $P = \sqrt{2/3}$ and the profit is $P\times\frac23 = 0.544$. (b) Each good is bought by those with $v > \frac12$, whose average value is $\frac34$: $\frac12\times\frac34 = 0.375$ per good, $0.75$ in all. (c) The triangle has area $\frac12P^2 = \frac13$ and an average value of $\frac23\times0.816 = 0.544$, so $0.181$ is lost and $0.819$ is realized. The bundle is better for society and for the seller. Buyers keep $0.819 - 0.544 = 0.27$, a little more than the $0.25$ they had.

</details>

## Flashback

**From [2.2](02-02-fees-and-meters.md):** Customers all have demand $q = 8 - p$, and a unit costs 2. Find the best two-part tariff and the profit per customer.

<details>
<summary>Solution</summary>

$p = 2$, $T = \frac12\times6^2 = 18$. Profit 18.

</details>

## Connections

- **Backward:** Like the menus of [2.3](02-03-versions.md), mixed bundling lets customers sort themselves. The averaging idea is new.
- **Forward:** [5.5](05-05-shutting-rivals-out.md) asks when a tie is meant to keep a rival out.
- **Sideways:** Averaging many independent risks is also what makes insurance work ([`prob-stat-refresher` 3.2](../../prob-stat-refresher/lessons/03-02-sums-and-law-of-large-numbers.md)). A bundle insures the seller against your tastes.
