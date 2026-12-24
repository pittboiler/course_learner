# Industrial Organization · Lesson 2.1: Different prices for different groups

> ⏱ ~15 min · Module 2: Pricing · Builds on: [1.1 The markup](01-01-the-markup.md), [`micro-refresher` 4.2](../../micro-refresher/lessons/04-02-monopoly-price-discrimination.md) · Unlocks: [2.2 Fees and meters](02-02-fees-and-meters.md), [2.3 Versions](02-03-versions.md)

## Why this matters

A student pays less at the cinema than you do. A medicine costs less in a poor country than in a rich one. An online shop may show two people different prices for the same shoes. It feels unfair, and the first instinct is to ban it. But if the maker of a medicine must charge one price everywhere, which price will it choose? Often the rich country's price, and then the poor country gets nothing. Whether different prices help or harm depends on something you can calculate.

## The idea

A seller who can tell groups apart charges more to the group that would pay more. [`micro-refresher` 4.2](../../micro-refresher/lessons/04-02-monopoly-price-discrimination.md) showed how: set the extra revenue from one more sale equal to cost in *each* group. Here we ask who gains and who loses.

Two things happen. First, a given stock of goods is shared badly. A student who would pay 31 gets a ticket and an adult who would pay 49 does not, because they face different prices. That is a waste. Second, more may be sold in total. If the low price brings in people who would otherwise have had nothing, that is a gain. The first effect is always there. The second may or may not be. So look at total sales. If they do not rise, separate prices cannot raise total surplus.

## The formal version

Groups $i = 1, 2, \dots$ have demands $q_i(p_i)$, and each unit costs $c$. Under [**group pricing**](../reference.md#group-pricing) each price follows the Lerner rule with that group's elasticity: $\frac{p_i - c}{p_i} = \frac{1}{\varepsilon_i}$.

Let $\bar p$ be the best single price, and $\Delta q_i$ the change in group $i$'s sales when the seller moves from $\bar p$ to group prices. The change in total surplus obeys

$$\boxed{\ \Delta W \;\le\; (\bar p - c)\sum_i \Delta q_i\ }$$

This is the [**output test**](../reference.md#output-test). *In words:* group prices can raise total surplus only if they raise total sales. (P3 shows why.)

**Straight-line demands.** If the seller would serve both groups anyway, total sales do not change at all, so $\Delta W < 0$. If a single price would leave one group out, group prices add that group's sales and take nothing from the other. Then everybody gains or stays the same.

**Resale.** None of this works if the cheap group can sell to the dear one. If shipping a unit back costs $r$, the prices cannot differ by more than $r$. Sellers prefer to discriminate in services, in perishable goods and in things sold to a named person.

## Picture

![Two pairs of stacked bars of profit and consumer surplus. When both groups are large, group prices lower the total from 5,200 to 5,100. When one group is poor and would be left out at a single price, they raise it from 3,750 to 3,900.](assets/02-01-fig1.svg)

## Worked examples

**Example 1: both groups would be served.** Adults have $q = 100 - p$ and students $q = 60 - p$. Cost is zero.

- *One price.* Total demand is $160 - 2p$, so $p = 40$. Adults buy 60, students 20. Profit $3{,}200$, consumer surplus $1{,}800 + 200 = 2{,}000$.
- *Two prices.* Adults 50, students 30. Adults buy 50, students 30. Profit $3{,}400$, consumer surplus $1{,}250 + 450 = 1{,}700$.

Sales are 80 both times. The seller gains 200, buyers lose 300, and 100 is destroyed. Students gain and adults lose more.

**Example 2 (why you'd care): the poor country.** A vaccine costs almost nothing per dose. In the rich country $q = 100 - p$. In the poor one $q = 20 - p$. One price for both? Serving both would mean a price below 20, and $19\times(81 + 1) = 1{,}558$ is far less than the $2{,}500$ that the seller makes at 50 in the rich country alone. So the single price is 50 and the poor country gets no vaccine.

With two prices, the rich country still pays 50. The poor one pays 10 and buys 10. The seller earns 100 more, patients in the poor country gain 50, and no one loses anything.

Now suppose that the rich country, angry that its neighbor pays 10, allows doses to be imported from there. The seller can no longer sell at 10 without losing its sales at 50. It stops selling in the poor country. The rich country's price does not fall.

## Watch out

- **You might think** the group that pays more is richer. It is the group that is less sensitive to price. A parent on a school-holiday flight pays more than a retired banker who can travel in May.
- **You might think** discrimination always helps the seller. It does for a single seller. When rivals can all discriminate, each attacks the other's loyal customers with special offers, and all prices can fall ([3.5](03-05-locked-in-customers.md), P3).
- **You might think** a price difference proves discrimination. A meal delivered up a mountain costs more to supply. Compare markups and not prices.

## One-liner

> Different prices for the same thing are a waste when they reshuffle the same sales and a gift when they reach somebody new.

## Problems

**P1 (🟢)** A museum has no cost per visitor. Locals have $q = 120 - 4p$ and tourists $q = 120 - 2p$. (a) Find the best price for each. (b) Find the best single price and compare total visitors.

**P2 (🟡)** In Example 2 a shipper can move doses back for 25 each. (a) What is the highest price the seller can now charge in the rich country if it sells at $p$ in the poor one? (b) Find the best pair of prices. (c) Is that better for the seller than leaving the poor country out?

**P3 (🔴, optional)** Prove the output test for one group with a falling demand curve. (a) Suppose that the group's price falls from $\bar p$, so it buys $\Delta q > 0$ more. Every extra unit is worth at most how much to its buyer? So what is the most that surplus can rise? (b) Now the price rises and it buys $|\Delta q|$ less. Each lost unit was worth at least how much? (c) Add up.

<details>
<summary>Solutions</summary>

**P1.** (a) Locals: demand is zero at 30, so the price is 15. Tourists: zero at 60, price 30. (b) $240 - 6p$ is zero at 40, so the price is 20. Visitors: $40 + 80 = 120$. Separately: $60 + 60 = 120$. The same number, so total surplus is lower with two prices.

**P2.** (a) At most $p + 25$. (b) Maximize $(p + 25)(75 - p) + p(20 - p)$. The derivative is $50 - 2p + 20 - 2p = 0$, so $p = 17.50$ and the rich pay $42.50$. Profit: $42.5\times57.5 + 17.5\times2.5 = 2{,}487.50$. (c) No: $2{,}487.50 < 2{,}500$. It leaves.

**P3.** (a) Each extra buyer would not buy at $\bar p$, so the unit is worth at most $\bar p$, and it costs $c$. The gain is at most $(\bar p - c)\Delta q$. (b) Each lost buyer did buy at $\bar p$, so the unit was worth at least $\bar p$. The loss is at least $(\bar p - c)|\Delta q|$. (c) In both cases $\Delta W_i \le (\bar p - c)\Delta q_i$. Sum over groups.

</details>

## Flashback

**From [1.4](01-04-counting-firms.md):** Shares are 45, 25, 20 and 10. Compute the index, and the rise if the last two merge. Is the merger presumed harmful under the 2023 thresholds?

<details>
<summary>Solution</summary>

$2{,}025 + 625 + 400 + 100 = 3{,}150$. The rise is $2\times20\times10 = 400$, to $3{,}550$. Yes.

</details>

## Connections

- **Backward:** Each group's price is [1.1](01-01-the-markup.md) with that group's elasticity.
- **Forward:** Often the seller cannot see which group you are in. [2.2](02-02-fees-and-meters.md) and [2.3](02-03-versions.md) let the customers reveal it.
- **Sideways:** [`public-economics` 4.1](../../public-economics/lessons/04-01-the-ramsey-rule.md) taxes goods with low elasticity more heavily, by the same formula and with the same complaint about fairness.
