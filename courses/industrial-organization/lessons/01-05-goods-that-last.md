# Industrial Organization · Lesson 1.5: Goods that last

> ⏱ ~15 min · Module 1: Market power · Builds on: [1.1 The markup](01-01-the-markup.md), [`game-theory-refresher` 2.2](../../game-theory-refresher/lessons/02-02-subgame-perfection-commitment.md) · Unlocks: [2.5 Prices that follow the clock](02-05-prices-that-follow-the-clock.md), [4.5 Moves that keep rivals out](04-05-moves-that-keep-rivals-out.md)

## Why this matters

A person who sells you a car competes with next year's car, and with the used car you will sell to somebody else. A person who sells you bread does not. Ronald Coase saw in 1972 how far this goes. Imagine a single owner of all the land in a country. Surely that is the perfect monopoly. Yet the owner sells some land at a high price, and then has more land and customers who will pay a bit less. So the price is cut, and cut again. Buyers know this, and wait. In the extreme, Coase argued, the price falls to the competitive level "in the twinkling of an eye". A monopolist with no rivals at all can be beaten by its own future self.

## The idea

Your phone company announces a new model at 1,000. You would pay that much. You also know that the price will drop to 700 after the holidays. So you wait, unless you are very eager. The company sees that people wait, and has to start lower.

The company would love to say "we will never cut the price". But once the eager buyers have bought, cutting is the best thing to do, and everyone can see that. The promise is not believed. What the company lacks is not power over customers. It is power over itself.

## The formal version

A good lasts two periods and costs nothing to make. One period's use is worth $v$ to a customer, and values are spread evenly from 0 to 100, one customer for each value. Nobody discounts the future.

**Renting.** Each period the firm faces the demand $100 - q$ and rents 50 units at 50. Total profit over two periods: $5{,}000$.

**Selling without a promise.** Work backward. If $q_1$ units were sold in period 1, the customers left have values up to $100 - q_1$. In period 2 the best price is half of that: $p_2 = \frac{100 - q_1}{2}$. In period 1, the last buyer has value $100 - q_1$. That buyer gets one period's use now, and will not pay more for the second period than the price next time:

$$p_1 = (100 - q_1) + p_2 = 1.5\,(100 - q_1).$$

Profit is $1.5(100 - q_1)q_1 + \frac{(100 - q_1)^2}{4}$, which is largest at $q_1 = 40$. Then $p_1 = 90$, $p_2 = 30$ and the profit is $3{,}600 + 900 = 4{,}500$.

**Selling with a promise.** If the firm could swear never to sell again, it would sell 50 at a price of 100 and make $5{,}000$. *In words:* the freedom to cut the price later costs the firm 500.

**The [Coase conjecture](../reference.md#coase-conjecture).** Suppose that the good lasts forever and the firm can change its price more and more often. The more often it can, the lower the first price. In the limit, if some buyers value the good at barely more than its cost, price equals cost at once. *In words:* a durable-goods monopolist who can always cut the price tomorrow has no power today.

## Picture

![The first price of a good that lasts forever, against how soon the price can be cut again. It starts at 50 if the seller can never cut, and falls to 41, 24 and 9 as cuts come faster, reaching zero when they can come at once.](assets/01-05-fig1.svg)

(Values for owning the good forever run from 0 to 100 and the cost is zero. The labels on the axis give a rough feel: the points at 41, 24 and 9 are where a sale one round later is worth 50, 90 and 99 percent as much as today.)

## Worked examples

**Example 1: check the two-period story.** The buyer with value 60 is the last to buy in period 1, at 90. Buying gives $2\times60 - 90 = 30$. Waiting gives $60 - 30 = 30$. The buyer is just indifferent, as it should be. A buyer with value 80 gets $160 - 90 = 70$ by buying and $80 - 30 = 50$ by waiting, so that buyer does not wait. The good is sold to the eager at 90 and to the patient at 30.

**Example 2 (why you'd care): how sellers tie their own hands.** Each of these is an answer to the same problem.

- **Rent, do not sell.** For decades the main maker of shoe machinery in the United States, and later IBM and Xerox, would lease their machines and not sell them. The owner of the stock does not gain by flooding the market with it. (A court ordered United Shoe to offer its machines for sale in the 1950s. That took away its way of keeping old machines off the market.)
- **Destroy the mold.** An artist prints 100 copies, numbers them and breaks the plate. The number on your copy is a promise that can be kept.
- **Promise a refund.** "If we cut the price within a year, we pay you the difference." The refund makes a cut expensive, so the firm will not cut.
- **Make it wear out, or make it old.** A new edition of a textbook, or a phone whose software stops being updated, turns a durable good into one that must be bought again. Making it last less long can pay even when lasting longer would cost nothing.

## Watch out

- **You might think** the refund promise is a favor to customers. It helps the firm keep the price up. [4.2](04-02-secret-cuts-and-price-wars.md) meets a cousin of it, the promise to match a rival's price, as a tool of collusion.
- **You might think** the conjecture says that durable-goods makers have no market power. It says so for a seller with no way to commit. Real sellers have rising costs, new customers arriving each year, and reputations. All of these give power back.
- **You might think** customers always foresee price cuts. Where they do not, a firm can sell high to the eager first and low later, and keep both. Some of the skill in pricing films, books and games lies in hiding when the cut will come.

## One-liner

> If tomorrow's price will be lower, today's customers wait; the most valuable thing a durable-goods seller can own is a way to keep a promise.

## Problems

**P1 (🟢)** The two-period model, but values run from 0 to 60. (a) By scaling, find $q_1$, $p_1$, $p_2$ and the profit without a promise. (b) What would the promise be worth?

**P2 (🟡)** Explain each practice as an answer to the problem of this lesson, or say why it is not. (a) A fashion house burns unsold handbags. (b) A software firm sells a yearly subscription only. (c) A bakery sells yesterday's bread at half price.

**P3 (🔴, optional)** Now each unit costs 20 to make, whether it is made in period 1 or period 2. (a) Show that $p_2 = \frac{120 - q_1}{2}$ and $p_1 = 160 - 1.5q_1$. (b) Find $q_1$ and the profit. (c) Compare with renting: if the firm makes 40 units at the start and rents them twice at 60, what does it earn?

<details>
<summary>Solutions</summary>

**P1.** (a) Multiply quantities and prices by $0.6$: $q_1 = 24$, $p_1 = 54$, $p_2 = 18$. Profit scales by $0.36$: $1{,}620$. (b) With the promise, $0.36\times5{,}000 = 1{,}800$. Worth 180.

**P2.** (a) Yes. It is a visible promise that the price will not fall, bought by destroying goods. (b) Yes. It is renting. It also has other advantages, such as a steady income and updates. (c) No. Bread is not durable, and few people wait a day for old bread. It is selling a lower quality to those who will not pay full price, which is [2.3](02-03-versions.md).

**P3.** (a) In period 2 demand is $100 - q_1 - q_2$ and the cost is 20: $q_2 = \frac{80 - q_1}{2}$ and $p_2 = \frac{(100 - q_1) + 20}{2} = \frac{120 - q_1}{2}$. Then $p_1 = (100 - q_1) + p_2 = 160 - 1.5q_1$. (b) Profit is $(140 - 1.5q_1)q_1 + \frac{(80 - q_1)^2}{4}$. The derivative $140 - 3q_1 - \frac{80 - q_1}{2} = 0$ gives $q_1 = 40$, with $p_1 = 100$, $p_2 = 40$ and profit $3{,}200 + 400 = 3{,}600$. (c) $2\times40\times60 - 40\times20 = 4{,}000$. (Renting 45 units at 55 does a little better still: $4{,}950 - 900 = 4{,}050$.)

</details>

## Flashback

**From [1.1](01-01-the-markup.md):** A firm's elasticity is 4 and its cost is 9. Find the price. Then a tax adds 1 to its cost. If the elasticity stays the same, what is the new price?

<details>
<summary>Solution</summary>

$p = \frac43\times9 = 12$. With cost 10, $p = 13.33$. It passes on $1.33$ for each 1 of tax.

</details>

## Connections

- **Backward:** The seller faces [1.1](01-01-the-markup.md) in each period, but its toughest rival is its own next price.
- **Forward:** The value of tying your own hands is the theme of [4.5](04-05-moves-that-keep-rivals-out.md). [2.5](02-05-prices-that-follow-the-clock.md) turns price changes over time into a tool for the seller.
- **Sideways:** [`game-theory-refresher` 2.2](../../game-theory-refresher/lessons/02-02-subgame-perfection-commitment.md) defines commitment. A government that promises low inflation has the same trouble, in [`macro-refresher` 5.1](../../macro-refresher/lessons/05-01-monetary-policy-rules-credibility-and-the-lower-bound.md).
