# Industrial Organization · Lesson 6.5: When one firm is cheapest

> ⏱ ~15 min · Module 6: Networks, ideas and regulation · Builds on: [1.1 The markup](01-01-the-markup.md), [2.2 Fees and meters](02-02-fees-and-meters.md), [2.3 Versions](02-03-versions.md) · Unlocks: [7.5 A merger from start to finish](07-05-a-merger-from-start-to-finish.md)

## Why this matters

There is one set of water pipes under your street. Nobody wants a second set, because digging up the road twice to serve the same houses would be mad. So whoever owns the pipes faces no rival and never will. Break the firm up and costs rise. Leave it alone and it charges what it likes. Between the two lies the job of a regulator: tell the firm what it may charge. That sounds simple. The trouble is that the firm knows its costs and the regulator does not, and any rule based on cost gives the firm a reason to have a lot of it.

## The idea

Laying the pipes is dear and sending one more bucket through them is cheap. So the more customers share the pipes, the cheaper it is for each. This is a **natural monopoly**.

What should water cost? One more bucket costs almost nothing, so the price should be almost nothing. But then nobody pays for the pipes. Every solution to this is a way of raising the money for the pipes with as little harm as possible.

Then comes the deeper problem. If the rule is "you may charge what it costs you", why would the firm save? If the rule is "you may charge this much, and keep what you save", it will save, but the price may be far too high or too low. A regulator has to choose between a firm that is fair and lazy and one that is lean and rich.

## The formal version

A firm has a fixed cost $F$ and a cost of $c$ for each extra customer. Average cost, $c + \frac Fq$, falls with every customer. If this holds over the whole market, it is a [**natural monopoly**](../reference.md#natural-monopoly): one firm is cheaper than two.

**Three ways to pay for the pipes.**

- *Price $= c$ and a subsidy of $F$.* The best use of the pipes. The subsidy comes from taxes.
- *Price $=$ average cost.* The firm breaks even and some customers are lost.
- *A fee and a price of $c$.* A standing charge pays for the pipes, and use is priced at its cost ([2.2](02-02-fees-and-meters.md)).

If there are several products and no fees, mark up most what people will buy anyway: $\frac{p_i - c_i}{p_i} = \frac{k}{\varepsilon_i}$, with $\varepsilon_i$ the elasticity of product $i$ and $k$ the same for all, just large enough to cover $F$. This is the [Ramsey rule](../reference.md#ramsey-pricing) of [`public-economics` 4.1](../../public-economics/lessons/04-01-the-ramsey-rule.md).

**Two ways to regulate.**

*Cost plus.* The firm may earn a fair return on what it has invested. If the return allowed, $s$, is above what capital costs, $r$, then each extra dollar of capital adds $s - r$ to profit. So the firm builds too much. This is the [**Averch–Johnson effect**](../reference.md#averch-johnson) of 1962.

*[**Price cap**](../reference.md#price-cap).* The price may rise each year by inflation less a number fixed for several years:

$$\boxed{\ \text{allowed rise} = \text{RPI} - X\ }$$

RPI is the rise in retail prices. *In words:* the firm keeps every saving beyond $X$ until the next review, so it looks for savings. Stephen Littlechild designed this for British Telecom, sold in 1984 with $X = 3$.

**Or hold an auction.** If firms cannot compete *in* the market, they can compete *for* it. The right to serve goes to the one that promises the lowest price (Harold Demsetz, 1968). It works well for bus routes. With pipes in the ground the winner is hard to replace, and hold-up begins ([5.4](05-04-make-or-buy.md)).

## Picture

![Demand from 100 to 100, average cost falling, and a cost of 20 for one more customer. Left alone the firm charges 60. At 40 it covers its cost with 60 customers. At 20 it serves 80 and loses 1,200.](assets/06-05-fig1.svg)

## Worked examples

**Example 1: the pipes.** Demand is $Q = 100 - p$, with $c = 20$ and $F = 1{,}200$ a month.

- *Left alone:* $p = 60$, 40 customers, profit $1{,}600 - 1{,}200 = 400$. Lost surplus against the best: $\frac12\times40\times40 = 800$.
- *Average cost:* $(p - 20)(100 - p) = 1{,}200$ gives $p = 40$, with 60 customers. Lost surplus 200.
- *Price of 20:* 80 customers, nothing lost, and the firm is short by $1{,}200$.
- *Fee and price of 20:* read the demand now as buckets used by ten households, all alike. At a price of 20 each has a surplus of 320, so each will pay a fee of $\frac{1{,}200}{10} = 120$. Nothing is lost and the pipes are paid for. If households differ, some would rather go without, so in practice there is a cheaper fee for the poor.

Could two firms do it? Then the pipes are laid twice. Even at the average-cost price there would not be enough to pay $2{,}400$: the most that this market can bring in above running costs is $1{,}600$.

**Example 2 (why you'd care): the review.** A cap is set for five years. Prices in the shops rise 5 percent a year and $X = 3$, so the firm may raise its own by 2. In real terms its price falls by about 3 percent a year. If it finds a way to cut costs by 6 percent a year, it keeps the difference.

British Telecom's main prices fell by around 27 percent in real terms between the sale and 1992. The regulator raised $X$ along the way.

Now look at the last year before a review. If the firm shows how cheaply it can work, the regulator will set a harder $X$. So savings made in year five vanish in year six, and firms learn to find them in year one. A very generous cap makes the firm lean and its owners rich, and then the newspapers ask why. Regulators take some of it back early, and the firm learns *that* too. The two systems look different on paper and grow alike in practice.

## Watch out

- **You might think** a natural monopoly is any big firm. The test is whether one firm is *cheaper* than two for the whole demand. Telephone service was once thought to be one, and many countries now have three or four mobile networks.
- **You might think** the whole industry must be a monopoly. The wires are. The power stations are not. Many countries now regulate the wires and let the stations compete ([3.3](03-03-capacity-first-prices-later.md) shows with what results).
- **You might think** public ownership solves it. It removes the wish to overcharge. It does not tell anyone what water should cost to deliver.

## One-liner

> With pipes the right price does not pay for itself, and the firm that knows the true cost is the one that you must not simply ask.

## Problems

**P1 (🟢)** Demand is $Q = 50 - p$, with $c = 10$ and $F = 300$. (a) Find the lowest price at which the firm covers its costs. (b) How many more customers would there be at a price of 10? (c) What is the lost surplus?

**P2 (🟡)** A regulator allows a return of 10 percent on capital. Borrowing costs the firm 8 percent. A leak can be fixed by a repair that costs 5 this year (an expense passed on to customers at cost) or with a new pipe that costs 200 and counts as capital. (a) What does each add to yearly profit? (b) Which will the firm choose, and what do customers pay a year for each (ignoring wear)? (c) How does the choice change under a price cap?

**P3 (🔴, optional)** A regulator does not know whether a firm is efficient (true cost 80) or not (true cost 110). It offers a choice. Contract A: a fixed payment of 100, and the firm bears its costs. Contract B: costs are paid in full, plus 5. (a) Which does each type choose? (b) What does the regulator learn? (c) Under A, will the firm cut its costs? Under B? (d) Compare with the airline of [2.3](02-03-versions.md).

<details>
<summary>Solutions</summary>

**P1.** (a) $(p - 10)(50 - p) = 300$: $p^2 - 60p + 800 = 0$, so $p = 20$ (or 40). The lower is 20. (b) 40 and not 30: 10 more. (c) $\frac12\times10\times10 = 50$.

**P2.** (a) The repair adds nothing. The pipe adds $200\times(0.10 - 0.08) = 4$. (b) The pipe. Customers pay 20 a year for it, against 5 once. (c) The price is fixed, so every dollar spent comes out of profit. The firm repairs.

**P3.** (a) Efficient: A gives 20 and B gives 5, so A. Inefficient: A gives $-10$ and B gives 5, so B. (b) The type, from the choice. (c) Under A every dollar saved is kept, so yes. Under B, no. (d) It is a menu with one version that is worse on purpose. The efficient firm is the business passenger, and its extra 15 is the information rent. Jean-Jacques Laffont and Jean Tirole worked this out.

</details>

## Flashback

**From [6.4](06-04-patents.md):** Interest is 10 percent, a patent brings 500 a year and the research costs $4{,}000$. What length is just enough?

<details>
<summary>Solution</summary>

$\frac{1 - 1.1^{-T}}{0.1} = 8$, so $1.1^{-T} = 0.2$ and $T = \frac{\ln 5}{\ln 1.1} = 16.9$ years.

</details>

## Connections

- **Backward:** High markup and no profit, as in [1.1](01-01-the-markup.md). The fee is [2.2](02-02-fees-and-meters.md) and the menu is [2.3](02-03-versions.md).
- **Forward:** In [7.4](07-04-are-markups-rising.md) a rise in fixed costs is one of the main explanations for higher markups.
- **Sideways:** [`grad-micro` 5.4](../../grad-micro/lessons/05-04-moral-hazard-principal-agent.md) sets pay for a worker whose effort is unseen, and a regulator does the same for a firm.
