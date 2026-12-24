# Industrial Organization · Lesson 3.4: Search, sales and advertising

> ⏱ ~15 min · Module 3: Rivalry · Builds on: [2.5 Prices that follow the clock](02-05-prices-that-follow-the-clock.md), [3.1 Price competition between similar products](03-01-price-competition-between-similar-products.md), [`game-theory-refresher` 1.3](../../game-theory-refresher/lessons/01-03-mixed-strategies.md) · Unlocks: [3.5 Locked-in customers](03-05-locked-in-customers.md)

## Why this matters

The same tin of paint is 30 at one shop and 22 at another, ten minutes away. Next week it may be the other way round. In the models so far, identical goods have one price, and this never happens. It happens because looking around takes effort. In the 1960s some American states banned advertising for eyeglasses, so that people would not be misled. The economist Lee Benham compared prices. In the states with a ban, glasses cost 25 percent *more*. Making it hard to compare is worth money, and somebody pays.

## The idea

Start with an odd result. Suppose that every visit to a shop costs you a little, say one minute. All shops charge the same low price. Would one of them raise its price by a few cents? You are already standing in it. Leaving costs you more than a few cents. So it pays to raise the price. Every shop thinks so, and they do it again, and again. Prices climb all the way to the monopoly level, though there are a hundred shops and looking costs only a minute.

So a small cost of search can destroy all competition, if *everyone* has it. What saves the market are the people who enjoy shopping or have an app that compares prices. They give shops a reason to be the cheapest. Now each shop is pulled two ways. It can charge the busy people a lot, or it can fight for the shoppers. It cannot settle on one price, because a rival would undercut any price that is known. So it runs sales, at times nobody can predict.

## The formal version

**The [Diamond paradox](../reference.md#diamond-paradox) (1971).** If every buyer pays a positive cost for each search, however small, the only equilibrium has all shops at the monopoly price.

**Sales (Varian, 1980).** Two shops have unit cost $c$. Each has $L$ loyal customers who never compare, and $S$ shoppers buy wherever it is cheapest. Nobody pays more than $r$. A shop that gives up on shoppers charges $r$ and earns $(r - c)L$. At any price $p$ that a shop is willing to charge, it must earn the same amount:

$$\boxed{\ (p - c)\,\bigl(L + S\cdot P(\text{rival's price} > p)\bigr) = (r - c)\,L\ }$$

*In words:* a lower price earns less from each customer, and the better chance to win the shoppers must exactly make up for it. This fixes the odds of each price. It is a [mixed strategy](../reference.md#sales-equilibrium), as in [`game-theory-refresher` 1.3](../../game-theory-refresher/lessons/01-03-mixed-strategies.md). The lowest price anyone charges wins the shoppers for sure:

$$p_{\min} = c + (r - c)\frac{L}{L + S}.$$

**How much to advertise.** Let $\varepsilon_a$ be the percentage of extra sales from one percent more advertising. The best budget $A$ satisfies the [**Dorfman–Steiner rule**](../reference.md#dorfman-steiner) of 1954:

$$\frac{A}{p\,q} = \frac{\varepsilon_a}{\varepsilon}.$$

*In words:* advertise a lot when advertising moves sales and when each extra sale earns a big margin. So makers of perfume and soft drinks advertise and makers of wheat do not.

## Picture

![Bars of how often each price is charged in the sales model, from 18 percent of weeks near the lowest price of 8 to 9 percent of weeks near the highest price of 10.](assets/03-04-fig1.svg)

## Worked examples

**Example 1: two shops and a tin of coffee.** The tin costs a shop 4, and nobody pays more than 10. Each shop has 40 loyal customers. Another 20 people compare.

Giving up on the shoppers earns $6\times40 = 240$. The lowest price worth charging is $4 + 6\times\frac{40}{60} = 8$. In between, take a price of 9. It must earn 240, so $5\,(40 + 20x) = 240$ and $x = 0.4$. The rival must be dearer than 9 with a chance of 40 percent.

The loyal pay $8.87$ on average. The shoppers pay the lower of two prices, $8.54$ on average. Notice that the shops still earn 240 each, just as if there were no shoppers at all. What the shops earn on the shoppers they lose again on the loyal, who now pay less than 10.

**Example 2 (why you'd care): what comparison sites do to people who do not use them.** Let half of the loyal customers become shoppers. Now $L = 20$ and $S = 60$. The lowest price is $4 + 6\times\frac{20}{80} = 5.50$. The average price falls from $8.87$ to $6.77$, and shoppers pay $6.15$. Each shop's profit is cut in half.

So the 40 people who still do not compare pay two dollars less than before. They are protected by neighbors with an app. Now turn this around: any practice that makes comparing harder, such as fees that appear at the last step, hurts everyone and not only the careless. Benham's eyeglasses are the same case. Where shops could not advertise, few buyers knew that a cheaper shop existed, and the shop had no reason to be one.

## Watch out

- **You might think** advertising is a cost and so must raise prices. It costs money, *and* it tells people where the cheap shop is. For eyeglasses the second effect was the larger one. For brands that advertise feelings and not prices, it can go the other way.
- **You might think** a sale means that the shop wants to clear old stock. Tins of coffee do not go out of fashion. Sales on such goods are a way to separate those who look from those who do not.
- **You might think** sales should be regular, so that customers can plan. If they were, the busy would learn the dates, and the rival would undercut on that day.

## One-liner

> Competition lives on the people who compare: with none, even a hundred shops charge like one, and with some, every price is a gamble.

## Problems

**P1 (🟢)** (a) A drink has $\varepsilon = 2$ and $\varepsilon_a = 0.1$. What share of its sales should go to advertising? (b) A brand-name medicine has $\varepsilon = 1.25$ and $\varepsilon_a = 0.2$. What share?

**P2 (🟡)** Two shops sell a cable that costs 8. Nobody pays more than 20. Each has 30 loyal customers and there are 20 shoppers. (a) Find each shop's profit and the lowest price. (b) At a price of 18, what must be the chance that the rival is dearer? (c) A third of the loyal customers of each shop start to compare. Find the new profit and lowest price.

**P3 (🔴, optional)** (a) In Example 1, show that both shops charging 10 is not an equilibrium. (b) Show that both charging 4 is not one either. (c) Explain why no single price $p$ between 4 and 10, charged by both, can be an equilibrium. (d) What does this have to do with rock–paper–scissors?

<details>
<summary>Solutions</summary>

**P1.** (a) $\frac{0.1}{2} = 5$ percent. (b) $\frac{0.2}{1.25} = 16$ percent.

**P2.** (a) $12\times30 = 360$. Lowest: $8 + 12\times\frac{30}{50} = 15.20$. (b) $10(30 + 20x) = 360$ gives $x = 0.3$. (c) $L = 20$, $S = 40$: profit 240, lowest price $8 + 12\times\frac{20}{60} = 12$.

**P3.** (a) At 10 each sells 50 and earns 300. Charging $9.99$ sells 60 and earns almost 360. (b) At 4 nobody earns anything, and charging 10 to the loyal earns 240. (c) At any common price above 4, cutting by a cent wins the other half of the shoppers. (d) Any action that the other can foresee can be beaten, so the only stable way to play is at random, with odds that leave the other nothing to exploit.

</details>

## Flashback

**From [3.3](03-03-capacity-first-prices-later.md):** Two firms build capacity at 20 per unit and then set prices. Demand is $P = 80 - Q$. Find the capacities, the price and the profits.

<details>
<summary>Solution</summary>

$K = \frac{60}{3} = 20$ each, $P = 40$, profit $20\times20 = 400$ each.

</details>

## Connections

- **Backward:** In [2.5](02-05-prices-that-follow-the-clock.md) prices moved because customers arrive at different times. Here they move because customers *look* to different degrees.
- **Forward:** In [3.5](03-05-locked-in-customers.md) the cost is not in looking but in leaving.
- **Sideways:** [`game-theory-refresher` 1.3](../../game-theory-refresher/lessons/01-03-mixed-strategies.md) found mixed strategies by making the other side indifferent, which is the box. [`grad-macro` 6.3](../../grad-macro/lessons/06-03-search-matching-dmp.md) uses the cost of search to explain unemployment.
