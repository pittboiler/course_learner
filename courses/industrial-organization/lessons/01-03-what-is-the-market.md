# Industrial Organization · Lesson 1.3: What is the market?

> ⏱ ~15 min · Module 1: Market power · Builds on: [1.1 The markup](01-01-the-markup.md), [1.2 Selling several products](01-02-selling-several-products.md) · Unlocks: [1.4 Counting firms](01-04-counting-firms.md), [5.2 Predicting the price rise](05-02-predicting-the-price-rise.md)

## Why this matters

In 1947 the United States sued du Pont for monopolizing cellophane. Du Pont made almost 75 percent of the cellophane sold in the country. That sounds like a monopoly. Du Pont answered that cellophane was one wrapping among many, next to waxed paper, foil and other films, and that it had less than 20 percent of *those*. In 1956 the Supreme Court agreed, and du Pont won. The whole case turned on one question: what is the market? Every argument about market share depends on it, because a share is a fraction and somebody has to choose the bottom number.

## The idea

You cannot settle it by staring at the products. Pens and pencils both write. Is that one market or two?

Economists use a thought experiment. Take a group of products and imagine that a single firm owned them all. Would it pay that firm to raise the price a little, say by 5 percent? If too many customers would leave for something outside, the group is too small, because its real competitors have been left out. Add the closest substitute and ask again. Stop at the first group for which the price rise pays. That group is a market, because it is the smallest thing worth monopolizing.

## The formal version

This is the [**hypothetical monopolist test**](../reference.md#hypothetical-monopolist-test). Let $m = \frac{p - c}{p}$ be the margin and $t$ the price rise, usually 5 percent. The firm gains $t$ on each unit it keeps and loses $m$ on each unit it loses. The rise breaks even when it loses the share

$$\boxed{\ L^\star = \frac{t}{t + m}\ }$$

of its sales. This is the [**critical loss**](../reference.md#critical-loss). *In words:* if fewer customers than this would leave, the price rise pays and the group is a market.

With price elasticity $\varepsilon_G$ for the group as a whole, the loss is about $\varepsilon_G\,t$. Compare the two.

**A shortcut with diversion.** Suppose that each product is already priced by the Lerner rule, that all products in the group have the same margin, and that all their prices rise together. Let $D$ be the share of a product's lost customers who move to another product *inside the group*. Then the price rise pays exactly when

$$D > L^\star.$$

*In words:* the group is a market if it recaptures more than the critical share of the customers who leave any one product. (P3 derives it.)

**The [cellophane trap](../reference.md#cellophane-trap).** A monopolist has already raised its price until one more rise would not pay. Run the test at *that* price and it always fails. Customers seem ready to leave for anything. The market looks wide because the price is already high. So for a merger, which asks whether things will get *worse*, use today's prices. For the question of whether a firm *has* a monopoly, you need the price that competition would give, and that is much harder to know.

## Picture

![Critical loss for a 5 percent price rise, falling from about 38 percent at a small margin to 6 percent at a margin of 80. At a margin of 40, sparkling water loses 9 percent, below the curve; a single flavor loses 15 percent, above it.](assets/01-03-fig1.svg)

## Worked examples

**Example 1: sparkling water.** A bottle sells for 1.00 and costs 0.60, so $m = 0.4$. The critical loss for a 5 percent rise is $\frac{0.05}{0.45} = 11.1$ percent.

*One flavor.* If lemon alone went up by 5 percent, it would lose 15 percent of its sales, mostly to lime. More than 11.1, so lemon is not a market.

*All sparkling water.* Its elasticity is 1.8, so it would lose 9 percent. Less than 11.1. Sparkling water is a market. Still water and cola compete with it a little. They do not compete enough to stop a price rise.

**Example 2 (why you'd care): two shops that sell pencils.** In 1997 Staples wanted to buy Office Depot. Both sell paper, pens and folders, and so do supermarkets, discount stores and corner shops. In a market defined as "office supplies", the two together had about 5.5 percent of sales. Nobody would object to that.

The government looked at Staples' own prices in different towns. Where Staples was the only office superstore, prices were 13 percent *higher* than where it faced both of its superstore rivals. Supermarkets and corner shops were present in both kinds of town, and they were not holding the price down. Other superstores were. The judge defined the market as consumable supplies sold *through office superstores* and stopped the merger. In that market the two would have had a monopoly in some cities.

This is the test done by nature and not in thought. There were towns with a monopolist in the group, and there the price was higher.

## Watch out

- **You might think** two products are in the same market if they do the same job. What counts is whether enough customers would switch at a *small* price change. Buses and taxis both get you there.
- **You might think** a market needs all customers to be unwilling to switch. It needs *enough* of them. If 9 percent leave and 91 percent pay up, the price rise worked.
- **You might think** a high margin makes the critical loss easy to pass, since the critical loss is small. But a high margin also means that each product's own customers are loyal. The two facts pull in opposite directions, and arguments in court often mention only one of them.

## One-liner

> A market is the smallest group of products whose single owner would raise the price, and be careful to ask the question at the right price.

## Problems

**P1 (🟢)** Fresh berries sell with a margin of 25 percent. (a) Find the critical loss for a 5 percent rise. (b) Their elasticity as a group is 2.5. Are they a market? (c) Strawberries alone have elasticity 4. Are they?

**P2 (🟡)** A drug sells for 10 and costs 2 to make. Its maker shows that a 10 percent price rise would lose 13 percent of sales, "so we plainly compete with many other drugs". (a) Find the critical loss. (b) Would the rise pay? (c) What does this prove about the market, and what is missing?

**P3 (🔴, optional)** Derive the shortcut. (a) If each product obeys the Lerner rule, what share of its sales does it lose when its own price rises by the fraction $t$? (b) If all prices in the group rise together and the share $D$ of each product's lost sales stays inside the group, what is the group's loss? (c) Show that this is below the critical loss exactly when $D > \frac{t}{t + m}$.

<details>
<summary>Solutions</summary>

**P1.** (a) $\frac{0.05}{0.30} = 16.7$ percent. (b) The loss is $2.5\times5 = 12.5$ percent, so yes. (c) $4\times5 = 20$ percent, so no.

**P2.** (a) $m = 0.8$, so $L^\star = \frac{0.1}{0.9} = 11.1$ percent. (b) No, since $13 > 11.1$. (c) Nothing yet. *Any* seller, including a pure monopolist, stops raising its price where a further rise does not pay. This is the cellophane trap. You need to know what the loss would be if the price were near its competitive level, close to 2.

**P3.** (a) $\varepsilon t = \frac{t}{m}$. (b) $(1 - D)\frac{t}{m}$. (c) $(1 - D)\frac{t}{m} < \frac{t}{t + m}$ means $1 - D < \frac{m}{t + m}$, so $D > \frac{t}{t + m}$.

</details>

## Flashback

**From [1.2](01-02-selling-several-products.md):** A firm sells two brands with demands $q_1 = 60 - 3p_1 + p_2$ and the mirror image, and zero cost. Find the diversion ratio and the best common price.

<details>
<summary>Solution</summary>

$D = \frac13$. With equal prices $q = 60 - 2p$, and the box gives $p = \frac{60 - 2p}{3} + \frac{p}{3}$. So $3p = 60 - p$ and $p = 15$.

</details>

## Connections

- **Backward:** The test asks how elastic demand is for a *group*, which is [1.1](01-01-the-markup.md) for a firm that owns the group. Diversion comes from [1.2](01-02-selling-several-products.md).
- **Forward:** Only after this step do the shares of [1.4](01-04-counting-firms.md) mean anything. [5.2](05-02-predicting-the-price-rise.md) predicts the effects of a merger from diversion directly, and can almost skip the market.
- **Sideways:** The elasticities in this test have to come from data. [7.1](07-01-estimating-demand.md) estimates one, and [`econometrics` 3.5](../../econometrics/lessons/03-05-measurement-error-and-simultaneity.md) explains why the obvious regression gets it wrong.
