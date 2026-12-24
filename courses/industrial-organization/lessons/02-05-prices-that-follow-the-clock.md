# Industrial Organization · Lesson 2.5: Prices that follow the clock

> ⏱ ~15 min · Module 2: Pricing · Builds on: [1.5 Goods that last](01-05-goods-that-last.md), [2.1 Different prices for different groups](02-01-different-prices-for-different-groups.md), [2.3 Versions](02-03-versions.md) · Unlocks: [3.4 Search, sales and advertising](03-04-search-sales-and-advertising.md)

## Why this matters

The person in the next seat may have paid a third of what you paid, for the same flight, the same seat and the same bad coffee. The airline knows two things that it did not learn from you. Holiday travelers book early and care about price. Business travelers book late and do not. In 1992 three people from American Airlines described the system that used this. They put its benefit at 1.4 billion dollars over three years. None of it needed an extra plane.

## The idea

A flight has a fixed number of seats, and an empty seat at take-off is worth nothing. The people who pay least come first. If you sell to everyone who asks, the plane fills up with cheap fares, and the late traveler with the full fare finds no seat.

So hold some seats back. How many? Take the next seat. Sell it now for 100, or keep it for someone who may come later and pay 300. Keep it as long as the *chance* of that person is better than one in three.

Time does two different jobs here. It lets the seller **sort** customers, because those who book late are those who care less about price. And it makes the seller **gamble**, because nobody knows how many will come.

## The formal version

A plane has a low fare $f_L$, asked for first, and a high fare $f_H$, asked for later. The number $D$ of high-fare travelers is uncertain. Hold back $y$ seats for them. The last of these seats is used only if $D \ge y$. So keep raising $y$ until

$$\boxed{\ P(D \ge y) = \frac{f_L}{f_H}\ }$$

This is [**Littlewood's rule**](../reference.md#littlewoods-rule), from 1972. *In words:* protect a seat as long as the chance of selling it at the high fare is above the ratio of the two fares.

**Charging by the hour.** When a service cannot be stored, such as power, roads or rooms, demand has peaks. Let serving a unit cost $b$, and let one unit of capacity cost $\beta$ per day. In the simplest case the peak fills the capacity and the quiet period does not. The efficient prices are

$$p_{\text{quiet}} = b, \qquad p_{\text{peak}} = b + \beta.$$

This is [**peak-load pricing**](../reference.md#peak-load-pricing). *In words:* only the peak makes you build more, so only the peak should pay for the building. This price difference is *not* discrimination. The cost of one more unit at the peak really is higher.

**A test for the difference.** Is the high price there because serving this customer costs more, counting the seat taken from someone else? Then it is a cost. Is it there because this customer would pay more, with seats to spare? Then it is discrimination, as in [2.1](02-01-different-prices-for-different-groups.md). Airline fares are both.

## Picture

![Expected revenue from a flight against the number of seats held back for full fares. It rises from 12,000 with none held back to about 18,360 at 46 seats and falls back to 12,000 at 120.](assets/02-05-fig1.svg)

## Worked examples

**Example 1: how many seats?** A plane has 120 seats. The low fare is 100 and more than enough people want it. The full fare is 300, and the number who will want it is roughly normal with mean 40 and standard deviation 15. (Seats held back and not sold fly empty.)

The rule says: hold back seats until the chance of filling the last one is $\frac{100}{300} = \frac13$. A normal variable is above its mean plus $0.43$ standard deviations one third of the time. So $y = 40 + 0.43\times15 = 46$.

That is *more* than the average number of late travelers. An empty seat costs 100 and a traveler turned away costs 200, so it is better to err on the side of holding back. Expected revenue is about $18{,}360$. With no seats held back it is $12{,}000$.

**Example 2 (why you'd care): surge pricing.** On a rainy Friday, rides cost three times the usual fare. Two stories fit.

*Peak load.* Cars are scarce, so a ride taken by you is a ride not taken by someone else. The high price sends each car to a person who values it a lot, and it brings more drivers onto the road. That is the peak rule at work.

*Market power.* The app notices that your alternatives are poor and that you will pay.

The two can be told apart. Do more drivers come? Do waiting times stay short? Does the driver's pay rise with the fare? If the fare triples and the number of cars stays the same, only the sharing of rides improved, and the extra money is a transfer. If your fare is higher than that of the person next to you, who wants the same ride at the same moment, no story about scarcity can explain it.

## Watch out

- **You might think** the last seats should be cheap, since an empty seat earns nothing. Now and then they are. If it became a habit, travelers would wait for it, and the airline would meet the problem of [1.5](01-05-goods-that-last.md). High late fares keep the early ones believable.
- **You might think** airlines raise the price *because* you looked twice. The fare moves because cheap classes sell out as others book. That is enough to explain what you see.
- **You might think** the same price at all hours is the fair one. It makes people who travel at quiet times pay for capacity that they never use.

## One-liner

> Hold the seat while the chance of a better customer beats the ratio of the fares, and let the peak pay for the building.

## Problems

**P1 (🟢)** A hotel sells rooms at 90 to groups who book early and at 180 to guests who book late. The number of late guests is equally likely to be any number from 1 to 50. (a) How many rooms should be held back? (b) The late price rises to 270. Now how many?

**P2 (🟡)** A power company has a day period with demand $q = 100 - p$ and a night period with $q = 40 - p$, each lasting half of the day. A unit costs 5 to generate and a unit of capacity costs 20 a day. (a) Find the efficient prices and the capacity. (b) Check that the night does not fill it. (c) Instead the company charges 15 at all hours. How much capacity does it need, and what does the last unit of it cost and bring?

**P3 (🔴, optional)** Suppose in P2 that night demand is $q = 90 - p$. (a) Show that the rule of P2 now fails. (b) When both periods fill the capacity $K$, each price is what demand will pay for $K$, and the two margins over 5 must add up to 20. Find $K$ and the prices.

<details>
<summary>Solutions</summary>

**P1.** (a) $P(D \ge y) = \frac{51 - y}{50}$. Hold back room $y$ while this is at least $\frac12$: $51 - y \ge 25$, so $y = 26$. (b) The ratio is $\frac13$: $51 - y \ge 16.7$, so $y = 34$.

**P2.** (a) Day: $p = 25$, $q = 75$, so the capacity is 75. Night: $p = 5$, $q = 35$. (b) $35 < 75$. (c) Day demand is 85, so the capacity must be 85. The last unit costs $20 + 5 = 25$ and is worth 15 to its user. It is a waste of 10.

**P3.** (a) At night $p = 5$ gives $q = 85 > 75$. (b) Day price $100 - K$, night price $90 - K$. $(95 - K) + (85 - K) = 20$, so $K = 80$. The prices are 20 and 10, and the margins 15 and 5 add up to 20.

</details>

## Flashback

**From [2.4](02-04-bundles.md):** Two goods cost nothing to make. Buyer A values them at 10 and 60, and buyer B at 50 and 20. Compare the best separate prices with a bundle.

<details>
<summary>Solution</summary>

Good 1: 50 to one buyer (50), or 10 to both (20). Good 2: 60 to one (60), or 20 to both (40). Total 110. Bundle: both value the pair at 70, so 140.

</details>

## Connections

- **Backward:** In [1.5](01-05-goods-that-last.md) a falling price hurt the seller. Here the price mostly *rises* with time, and that suits both the sorting and the promise.
- **Forward:** In [3.4](03-04-search-sales-and-advertising.md) prices move for another reason: rivals who hold sales at random.
- **Sideways:** Littlewood's rule is the newsvendor rule of [`operations-research` 4.4](../../operations-research/lessons/04-04-inventory-eoq-newsvendor.md) with a seat in place of a newspaper.
