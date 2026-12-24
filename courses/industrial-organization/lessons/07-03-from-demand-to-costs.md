# Industrial Organization · Lesson 7.3: From demand to costs

> ⏱ ~15 min · Module 7: Market power in data · Builds on: [1.1 The markup](01-01-the-markup.md), [1.2 Selling several products](01-02-selling-several-products.md), [7.2 Demand for many products](07-02-demand-for-many-products.md) · Unlocks: [7.4 Are markups rising?](07-04-are-markups-rising.md), [7.5 A merger from start to finish](07-05-a-merger-from-start-to-finish.md)

## Why this matters

No firm will tell you its marginal cost, and most do not know it themselves. Yet nearly every question in this course needs it. How big is the markup? Would a merger raise prices? Are these firms competing or only pretending to? Here is something close to magic: you can work the cost out from the price. The firm set its price knowing the cost. If you know demand as well as the firm does, you can run its reasoning backwards. And if you have a second look at the cost, from outside, you can catch it lying about the competition.

## The idea

A chess player's move tells you what they were afraid of. A price is a move. It balances a gain on each buyer against the buyers who would leave. If you know how many would leave, you know how much the firm must be earning on each one, or it would have chosen another price. Take that from the price, and the rest is cost.

There is a catch. You had to assume what *game* the firm is playing. A price of 10 may be a high cost with fierce competition or a low cost with a quiet cartel. From one price you cannot tell. You need a second fact.

## The formal version

A firm sells products $1, 2, \dots$ The rule of [1.2](01-02-selling-several-products.md) says that the profit on each unit of $j$ is

$$p_j - c_j = \underbrace{\frac{p_j}{\varepsilon_j}}_{\text{as if sold alone}} + \underbrace{\sum_{k} D_{jk}\,(p_k - c_k)}_{\substack{\text{what the firm's other}\\ \text{products would catch}}}$$

Prices are in the data. $\varepsilon$ and $D$ come from the estimated demand of [7.2](07-02-demand-for-many-products.md). The unknowns are the costs, one for each product, and there is one equation for each. Solve:

$$\boxed{\ c_j = p_j - \text{markup}_j(\text{demand},\ \text{who owns what},\ \text{how they behave})\ }$$

*In words:* cost is what is left of the price after taking off the markup that a sensible firm would have chosen. This is called [**inverting the pricing rule**](../reference.md#inverting-the-pricing-rule).

**Behavior is an assumption, called [conduct](../reference.md#conduct).** Let the sum run over the firm's own products, and you assume price competition. Let it run over *all* products, and you assume a cartel. Each gives another list of costs from the same data.

**Telling them apart.** Two ways.

- *Look at costs from outside*: accounts, engineers, the price of flour. Which list comes closer?
- *Watch something change that costs should not feel*. If a rival disappears, or buyers become choosier, a competitor and a cartel react differently.

## Picture

![Margins for breakfast cereals under three assumptions: 35.8 percent if each brand were on its own, 42.2 with brands priced by their owners, 72.6 if all were priced as one. Cost data say about 46.](assets/07-03-fig1.svg)

## Worked examples

**Example 1: what did a Lincoln cost to make?** From the car model of [7.2](07-02-demand-for-many-products.md) for 1990, in thousands of 1983 dollars:

| | Price | Elasticity | Margin, if sold alone | Margin, with its owner's other cars | Cost |
|---|---|---|---|---|---|
| Honda Accord | $9.29$ | $3.51$ | $28.5\%$ | $29.3\%$ | $6.57$ |
| Lincoln Town Car | $21.41$ | $3.03$ | $33.0\%$ | $37.0\%$ | $13.48$ |
| Cadillac DeVille | $20.63$ | $3.35$ | $29.8\%$ | $37.9\%$ | $12.81$ |

For the Accord the calculation is almost [1.1](01-01-the-markup.md): $\frac{1}{3.51} = 28.5$ percent. Honda has few other cars, and they catch only 4 percent of those who leave.

The Cadillac is another matter. Its elasticity is higher than the Lincoln's, so alone it would have the *lower* margin. But of those who leave it, 38 percent buy another car from General Motors. GM loses less from a high price, so it charges more. The cost, $12.81$, is a number that General Motors never published. We got it from list prices, sales figures and the assumption that GM knew what it was doing.

**Example 2 (why you'd care): the cereal aisle.** Breakfast cereal had high prices, few makers, and a government suspicion of collusion that went back to the 1970s. Aviv Nevo estimated demand for 25 brands and asked what the typical margin would be under three stories:

- each brand run on its own: $35.8$ percent
- each maker setting its own brands' prices: $42.2$ percent
- everybody together, as a cartel: $72.6$ percent

Data on costs from outside the model put the margin near 46 percent. That is close to the second story and far from the third. The cereal makers had large margins *without* colluding. They had brands that people like, and each owned many of them.

It is a lovely piece of detective work, and it shows what is at stake. A high margin did not prove a cartel. If it had been read that way, the cure would have been a lawsuit against a cartel for which there is no sign here.

## Watch out

- **You might think** the costs found this way are data. They are the residue of a model. If demand is wrong, every cost is wrong. A negative cost is a useful alarm. A believable one proves little.
- **You might think** the test shows that nobody colluded. It shows that the cartel story fits badly with these costs. Something in between, a bit of quiet restraint, is harder to rule out.
- **You might think** you can always test. If the two stories change in the same way with everything you can observe, no amount of data will separate them.

## One-liner

> A price is a confession, but you must know what game was being played before you can read it.

## Problems

**P1 (🟢)** A brand sells at 10 and its elasticity is 4. (a) What is its cost if it is priced on its own? (b) If the market is a cartel, the elasticity that matters is that of the whole market, 2. What would the cost be? (c) An engineer estimates the cost at about $7.20$. Which story fits?

**P2 (🟡)** One firm owns two similar brands, both at a price of 10 with an elasticity of 4. If one gets dearer, 20 percent of those who leave go to the other. (a) Use the formula to find the common margin. (Both units have the same profit $m$, so $m = \frac{10}{4} + 0.2m$.) (b) Find the cost. (c) An analyst forgets that the two brands have one owner. What cost do they report, and what will they say about the firm?

**P3 (🔴, optional)** Demand is $Q = 100 - p$, and the price is 60. (a) What is the cost if firms compete away all profit? If they act as a monopoly? (b) Can the data so far tell which? (c) Now demand turns around that same point and becomes $Q = 70 - \frac p2$. It still passes through the price of 60 with a quantity of 40. What price do you expect in each case? (d) Why does a turn help when a shift might not?

<details>
<summary>Solutions</summary>

**P1.** (a) $10\left(1 - \frac14\right) = 7.50$. (b) $10\left(1 - \frac12\right) = 5$. (c) Competition. $7.20$ is much closer to $7.50$ than to 5.

**P2.** (a) $m = \frac{2.5}{0.8} = 3.125$, a margin of 31 percent. (b) $6.875$. (c) $7.50$. They will call the firm less efficient than it is, and its markup lower.

**P3.** (a) Competition: 60. Monopoly: $p = \frac{100 + c}{2}$ gives $c = 20$. (b) No. Both fit exactly. (c) Under competition the price stays at 60. A monopolist with a cost of 20 maximizes $(p - 20)(70 - \frac p2)$: $70 - \frac p2 - \frac p2 + 10 = 0$, so $p = 80$. (d) At the old point nothing about supply has changed, so a competitor has no reason to move. Only somebody who looks at the *slope* of demand reacts to a turn. A shift moves the price in both stories when costs rise with output. Timothy Bresnahan pointed this out in 1982.

</details>

## Flashback

**From [7.2](07-02-demand-for-many-products.md):** In a plain logit three products have shares of $0.25$, $0.15$ and $0.10$, and the rest buy nothing. Where do those who leave the first go?

<details>
<summary>Solution</summary>

$\frac{0.15}{0.75} = 20$ percent to the second, $\frac{0.10}{0.75} = 13.3$ percent to the third, and $\frac{0.50}{0.75} = 66.7$ percent to nothing.

</details>

## Connections

- **Backward:** It is the rule of [1.2](01-02-selling-several-products.md) read from right to left. The cartel story is that of [4.1](04-01-when-a-cartel-holds.md).
- **Forward:** [7.4](07-04-are-markups-rising.md) tries to find markups without knowing demand at all. [7.5](07-05-a-merger-from-start-to-finish.md) uses the inversion to judge a merger.
- **Sideways:** To infer a purpose from a choice is the revealed preference of [`grad-micro` 2.6](../../grad-micro/lessons/02-06-revealed-preference.md), applied to a firm.
