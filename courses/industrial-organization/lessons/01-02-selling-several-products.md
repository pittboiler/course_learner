# Industrial Organization · Lesson 1.2: Selling several products

> ⏱ ~15 min · Module 1: Market power · Builds on: [1.1 The markup](01-01-the-markup.md) · Unlocks: [1.3 What is the market?](01-03-what-is-the-market.md), [2.4 Bundles](02-04-bundles.md), [5.2 Predicting the price rise](05-02-predicting-the-price-rise.md)

## Why this matters

Printers are sold near cost and ink is not. Cinemas charge little for a seat on a quiet night and a lot for popcorn. A car maker launches a cheap model and then worries that it sells too well. None of this makes sense one product at a time. Nearly every firm sells several things, and the price of each changes the sales of the others. Learn to handle two products and you also have the main tool for judging a merger, because a merger is nothing but two firms' products under one owner.

## The idea

Suppose that you own two similar products. You raise the price of the first and lose ten customers. If four of them switch to your second product, you have not lost ten. You have lost six, and moved four. A price rise hurts you less than it would hurt a firm with one product, so you raise the price further.

If the products are used *together*, everything turns around. Each person who comes for a cheap seat also buys popcorn. A lower ticket price now earns money twice, so you cut it. You might even sell the first thing below cost.

## The formal version

Two products have prices $p_1, p_2$, marginal costs $c_1, c_2$ and sales $q_1, q_2$. Of the sales that product 1 loses when its price rises, let $D_{12}$ be the share that goes to product 2. This is the [**diversion ratio**](../reference.md#diversion-ratio):

$$D_{12} = \frac{\partial q_2/\partial p_1}{-\,\partial q_1/\partial p_1}.$$

The owner of both sets the price of product 1 so that

$$\boxed{\ p_1 - c_1 = \underbrace{\frac{q_1}{-\,\partial q_1/\partial p_1}}_{\text{as if alone}} \;+\; D_{12}\,(p_2 - c_2)\ }$$

*In words:* charge what you would charge for product 1 alone, plus the profit you recapture on product 2.

- **Substitutes:** $D_{12} > 0$, so the price is *higher*. Taking sales from your own product is called [**cannibalization**](../reference.md#cannibalization), and firms price to avoid it.
- **Complements:** raising $p_1$ lowers the sales of product 2, so $D_{12} < 0$ and the price is *lower*. If the margin on the second product is large, $p_1$ can go below $c_1$. That is a [**loss leader**](../reference.md#loss-leader).

## Picture

![Weekly profit against the price of product 1. Counting product 1 alone, profit peaks at a price of 40. Counting both products, with product 2 priced at 40, profit peaks at 47.5.](assets/01-02-fig1.svg)

## Worked examples

**Example 1: two flavors.** Demands are $q_1 = 100 - 2p_1 + p_2$ and $q_2 = 100 - 2p_2 + p_1$, and each unit costs 10. Each lost sale of one product gives half a sale to the other: $D_{12} = \frac12$.

*Two separate owners.* Each solves $100 - 4p_1 + p_2 + 20 = 0$. With equal prices, $120 = 3p$ and $p = 40$. Each sells 60 and earns $30\times60 = 1{,}800$.

*One owner.* Use the box with equal prices. Each sells $q = 100 - p$, so $p - 10 = \frac{100 - p}{2} + \frac12(p - 10)$, which gives $p = 55$. Each product sells 45 and earns $45\times45 = 2{,}025$.

Nothing changed but the ownership, and prices rose from 40 to 55. Hold on to this pair of numbers. It is a merger, and [5.1](05-01-what-a-merger-does.md) returns to it.

**Example 2 (why you'd care): the cinema.** A cinema sells $Q = 500 - 40p$ tickets a night. A visitor costs it 1, for cleaning and staff. Treat the ticket as the only product and the best price is $6.75$, with 230 visitors and a profit of $1{,}322.50$.

But the average visitor also spends enough at the counter to leave a profit of 4. So a visitor really "costs" $1 - 4 = -3$. The best price is then

$$p = \tfrac12\left(\tfrac{500}{40} + 1 - 4\right) = 4.75, \qquad Q = 310.$$

Tickets and snacks together earn $7.75\times310 = 2{,}402.50$. At the old price of $6.75$ they would have earned $9.75\times230 = 2{,}242.50$. The cheap ticket brings people to the popcorn. By the same arithmetic, a shop whose visitors each leave a large profit gives away the parking.

## Watch out

- **You might think** a product that loses money should be dropped. Ask what it brings with it. A supermarket that stops selling cheap milk may lose the whole basket.
- **You might think** a new product that sells well is a success. If most of its buyers came from your other product, it may be a loss. Count the margin on the lost sales (P1).
- **You might think** cannibalization is always bad. If a rival would take those customers anyway, better that you take them yourself. [6.3](06-03-who-innovates.md) shows when waiting is a sensible choice and when it is not.

## One-liner

> With several products, a lost sale is not always lost and a won sale is not always won: follow the customer to the next purchase before you set the price.

## Problems

**P1 (🟢)** A new cereal sells 1,000 boxes a week with a margin of 3 per box. Of its buyers, 60 percent used to buy your older cereal, with a margin of 4. (a) What does the launch add to weekly profit? (b) What share of buyers could come from the old brand before the launch loses money?

**P2 (🟡)** A games console costs 300 to make. At a price $p$ it sells $q = 10 - 0.02p$ million units. Each owner buys games that leave the console maker 120 in fees. (a) Find the best price ignoring the games. (b) Find it with the games. (c) Is the console a loss leader? What would the games have to bring for that?

**P3 (🔴, optional)** (a) Derive the boxed formula from the profit $(p_1 - c_1)q_1 + (p_2 - c_2)q_2$. (b) Suppose that two products are alike in every way. Show that the owner's margin is $\frac{p - c}{p} = \frac{1}{\varepsilon(1 - D)}$. (c) Check it on Example 1 at $p = 55$.

<details>
<summary>Solutions</summary>

**P1.** (a) $1{,}000\times3 - 600\times4 = 600$. (b) $3 = 4x$, so $x = 75$ percent.

**P2.** (a) $q = 0$ at $p = 500$, so $p = \frac12(500 + 300) = 400$. (b) The effective cost is $300 - 120 = 180$: $p = \frac12(500 + 180) = 340$. (c) Not yet: 340 is above 300. The price is below 300 when $\frac12(500 + 300 - g) < 300$, with $g$ the fees per owner. That needs $g > 200$.

**P3.** (a) Differentiate with respect to $p_1$: $q_1 + (p_1 - c_1)\frac{\partial q_1}{\partial p_1} + (p_2 - c_2)\frac{\partial q_2}{\partial p_1} = 0$. Divide by $-\partial q_1/\partial p_1$ and rearrange. (b) With equal margins, $(p - c)(1 - D) = \frac{q}{-\partial q/\partial p} = \frac{p}{\varepsilon}$. (c) $\varepsilon = 2\times\frac{55}{45} = 2.44$ and $1 - D = \frac12$, so the right side is $\frac{1}{1.22} = 0.82$. The left side is $\frac{45}{55} = 0.82$.

</details>

## Connections

- **Backward:** The first term in the box is the Lerner rule of [1.1](01-01-the-markup.md) written in money and not in shares.
- **Forward:** [1.3](01-03-what-is-the-market.md) uses diversion to draw the border of a market, [5.2](05-02-predicting-the-price-rise.md) uses it to predict the effect of a merger, and [6.2](06-02-platforms.md) applies the complement case to platforms, where one side can pay nothing.
- **Sideways:** [`public-economics` 2.4](../../public-economics/lessons/02-04-second-best-and-the-marginal-cost-of-public-funds.md) adjusts a tax for its effect on goods taxed elsewhere, which is the same second term.
