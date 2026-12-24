# Industrial Organization · Lesson 2.2: Fees and meters

> ⏱ ~15 min · Module 2: Pricing · Builds on: [1.2 Selling several products](01-02-selling-several-products.md), [2.1 Different prices for different groups](02-01-different-prices-for-different-groups.md) · Unlocks: [2.3 Versions](02-03-versions.md), [5.3 Makers and sellers](05-03-makers-and-sellers.md)

## Why this matters

In its early years Disneyland charged you to get in and then for each ride, soon from a book of tickets that ended up marked A to E. In 1982 the ticket books went and one price covered everything. Why would a park give away its rides? An economist, Walter Oi, had asked that very question eleven years earlier, in a paper about "a Mickey Mouse monopoly". The answer reaches well beyond parks. Gyms, phone plans, warehouse clubs, printers and coffee machines all charge you twice: once to get in and once to use it. How much goes in each part?

## The idea

A single price per ride has a problem. Set it high and people ride less than they would like, which wastes rides that cost nothing. Set it low and you give the pleasure away.

Two prices fix it. Let the ride cost what it costs *you*, so that people take every ride that is worth it. Then collect their pleasure at the gate. The pie is as large as it can be and you take most of it.

That works perfectly if all visitors are alike. If some love rides and others only came with the children, one entry fee cannot fit both. Then you lower the fee and charge a little per ride. The lovers of rides pay more because they ride more. The price per ride has become a *meter*.

## The formal version

A [**two-part tariff**](../reference.md#two-part-tariff) is a fee $T$ plus a price $p$ per unit. A customer with demand $q(p)$ gets consumer surplus $CS(p)$, the area under the demand curve above $p$. They join if $CS(p) \ge T$.

**Identical customers.** Set $T = CS(p)$. The seller earns $CS(p) + (p - c)q(p)$ from each, which is total surplus. It is largest at $p = c$:

$$p = c, \qquad T = CS(c).$$

*In words:* price the use at cost and take the surplus as a fee.

**Two kinds of customer.** Light users have demand $q_L$, heavy users $q_H$, and $\bar q$ is the average over all customers. To keep the light users, the fee must be $T = CS_L(p)$. The best price then satisfies

$$\boxed{\ p - c = \frac{\bar q - q_L}{-\,\bar q'(p)}\ }$$

*In words:* the more the average customer uses beyond the light one, the higher the price per unit goes above cost. If all are alike, the gap is zero.

**[Metering](../reference.md#metering).** The same thing works with two products. A printer is the fee and ink is the unit. Selling the printer cheap and the ink dear charges each customer according to use. It needs a way to stop people from buying someone else's ink.

## Picture

![Demand of a light and a heavy user, falling from 10 and 12. At a price of 3, the triangle above the price under the light user's demand is the fee, 24.50. A strip between the cost of 2 and the price of 3 is the margin on visits.](assets/02-02-fig1.svg)

## Worked examples

**Example 1: a climbing gym.** Each visit costs the gym 2. Light users want $q = 10 - p$ visits a month and heavy users $12 - p$. There are equal numbers of each. Compare plans by the profit on one user of each kind.

| Plan | Price per visit | Fee | Profit per pair |
|---|---|---|---|
| Price only | 6.50 | 0 | 40.50 |
| Fee, visits at cost | 2 | 32 | 64 |
| Fee, best price | 3 | 24.50 | **65** |
| Heavy users only | 2 | 50 | 50 |

Check the box. At $p = 3$ the light user makes 7 visits, the heavy one 9 and the average is 8. The slope is $-1$. So $p - c = 8 - 7 = 1$. Yes.

The step from a plain price to a fee is worth a lot. Fine-tuning the price per visit is worth little here. It is worth more when users differ more.

**Example 2 (why you'd care): razors and blades.** Every business student hears that King Gillette sold razors cheap and made his money on blades. The legal scholar Randal Picker looked at the record. From 1904 to 1921 Gillette held the patents, so nobody else could sell blades that fit. That is just when the plan would have worked, and he did *not* use it. The razor cost 5 dollars, a high price at the time. Cheap razors came only after the patents had run out and others could sell blades too.

The story is wrong, and the theory explains why it was a puzzle. A meter needs a locked supply of blades. Without the lock, a cheap razor is just a gift to the rival who sells the blades. This is why printer makers put chips in their cartridges.

## Watch out

- **You might think** a flat fee means the seller does not care how much you use. It has priced use at its cost, which is near zero. When use is costly, as with a buffet or a data network, flat fees need a limit.
- **You might think** customers pick the plan that suits them. In a study of three gyms, people on a monthly contract of over 70 dollars came $4.3$ times a month. They paid over 17 dollars a visit and could have paid 10 a visit with a ten-visit pass. They had expected to go more often.
- **You might think** expensive ink means that printers are a bad deal. The *whole* deal has to be compared. Light users often do well out of it and heavy users pay.

## One-liner

> Price the use near cost, take the pleasure as a fee, and when customers differ let the meter find the ones who love it most.

## Problems

**P1 (🟢)** All members of a pool have demand $q = 20 - 2p$ visits a month, and a visit costs 1. (a) Find the best price and fee. (b) Find the profit per member, and compare it with the best plan that has no fee.

**P2 (🟡)** In Example 1 there are now three light users for each heavy one. (a) Use the box to find the best price per visit. (b) Find the fee. (c) Explain in words why the price moved in the direction it did.

**P3 (🔴, optional)** (a) Derive the box. (With $n$ customers, profit is $n\,CS_L(p) + (p - c)\,n\,\bar q(p)$, and $CS_L'(p) = -q_L(p)$.) (b) When is it better to drop the light users altogether? Find the profit per heavy user if you do, and explain why the answer depends on the numbers of each kind.

<details>
<summary>Solutions</summary>

**P1.** (a) $p = 1$. Demand is 18 visits and falls to zero at 10, so $T = \frac12\times18\times9 = 81$. (b) 81. Without a fee: $p = \frac12(10 + 1) = 5.50$, 9 visits, profit $40.50$. The fee doubles it.

**P2.** (a) $\bar q = \frac{3(10 - p) + (12 - p)}{4} = 10.5 - p$. So $p - 2 = 0.5$ and $p = 2.50$. (b) $T = \frac12\times7.5^2 = 28.13$. (c) With fewer heavy users there is less to gain by metering them. The plan moves toward the one for identical light users: price at cost and a fee.

**P3.** (a) $-q_L + \bar q + (p - c)\bar q' = 0$. (b) Selling only to heavy users gives $CS_H(c)$ from each. Including the light users means that every heavy user pays a lower fee, so it pays only if there are enough light users to make up for it.

</details>

## Flashback

**From [1.2](01-02-selling-several-products.md):** An inn loses money on its 8 dollar lunch, which costs 9. A third of its lunch guests stay the night, with a margin of 60 on the room. What is a lunch guest worth?

<details>
<summary>Solution</summary>

$-1 + \frac13\times60 = 19$. If the lunch brings the guests, it is a loss leader. If they would have stayed anyway, it is only a loss.

</details>

## Connections

- **Backward:** Printer and ink are complements, priced as in [1.2](01-02-selling-several-products.md), with the twist that ink reveals who values printing most.
- **Forward:** The fee returns in [5.3](05-03-makers-and-sellers.md), where a maker charges its retailers to end the double markup. Locks on supplies come back in [5.5](05-05-shutting-rivals-out.md).
- **Sideways:** A tax plus a grant is a two-part tariff run backward. [`public-economics` 5.1](../../public-economics/lessons/05-01-the-linear-income-tax.md) sets one for a whole country. A warehouse club that adds little to its cost, and gets half of its operating profit from its fee, is valued in [`accounting-and-finance` 6.6](../../accounting-and-finance/lessons/06-06-one-company-from-start-to-finish.md).
