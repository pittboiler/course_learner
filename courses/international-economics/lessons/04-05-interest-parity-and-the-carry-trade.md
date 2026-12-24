# International Economics · Lesson 4.5: Interest parity and the carry trade

> ⏱ ~15 min · Module 4: Deficits, wealth, and exchange rates · Builds on: [`macro-refresher` 5.3](../../macro-refresher/lessons/05-03-exchange-rates-and-parity.md) · Unlocks: [4.6 Overshooting](04-06-overshooting.md), [5.2 The crisis you can date](05-02-the-crisis-you-can-date.md)

## Why this matters

Borrow yen at almost nothing, buy dollars, earn 5 percent. The textbook says this should not pay, since the yen should rise by enough to cancel it. For thirty years on average it has paid. Then in less than four weeks of the summer of 2024 it lost two years' worth. This lesson separates a law that arbitrage enforces from a guess about expectations, and shows how wrong the guess is.

## The idea

There are two ways to deal with next year's exchange rate. You can *lock it in* today with a forward contract. Then everything about the deal is known, and if it made money you would do it without limit. So it makes nothing. That is covered parity, and banks enforce it.

Or you can *leave it open* and take what comes. Then the deal is a bet. Uncovered parity says the bet is fair. It would be, if nobody minded risk and people's forecasts were right on average. Neither is guaranteed.

The test is easy: look at what high-interest currencies did. They were supposed to fall. On average they did not.

## The formal version

As before $e$ is the home price of foreign currency, $F$ the forward price for delivery in a year, $i$ and $i^*$ the interest rates.

[**Covered interest parity**](../reference.md#covered-interest-parity):

$$\boxed{\ F = e\,\frac{1+i}{1+i^*}\ }$$

*In words:* the forward price is today's price adjusted for the interest gap. It is not a forecast. It is the cost of doing the same thing another way.

[**Uncovered interest parity**](../reference.md#uncovered-interest-parity) adds the claim that $e^e = F$: the expected future rate equals the forward. To test it, regress

$$\frac{\Delta e}{e} = \alpha + b\,(i - i^*) + \text{error}.$$

UIP says $\alpha = 0$ and $b = 1$. Kenneth Froot and Richard Thaler averaged 75 published estimates in 1990 and got $b = -0.88$. This is the [**forward-premium puzzle**](../reference.md#forward-premium-puzzle). *In words:* on average the high-interest currency did not fall by the interest gap. It rose.

**The [carry trade](../reference.md#carry-trade)** borrows at the low rate and lends at the high one. Its expected return, for an interest gap of one point in favor of the currency you hold, is $1 - b$: with $b = -0.88$, nearly 1.9 points.

**Why isn't it competed away?** Two answers, and both have evidence.

- *Risk.* The payoff is many small gains and a few large losses, and the losses come in global panics, when money is worth most to you. If a unit of money in a crash is worth $k$ units in normal times, the trade is priced fairly when $(1-\pi)\,\text{gain} = \pi\,k\,\text{loss}$, where $\pi$ is the chance of a crash.
- *Errors.* Expectations move slowly, or samples miss the crash that people were rightly afraid of.

**Even covered parity.** Since 2008 it has failed by small, persistent amounts. The gap is the [**cross-currency basis**](../reference.md#cross-currency-basis): the dollar interest rate you pay directly, minus the rate you pay by borrowing another currency and swapping it into dollars. It is usually negative for the yen and the euro. *In words:* the world pays a little extra for dollars. Arbitrage would need banks to expand their balance sheets, and since the crisis regulation makes that costly. The gap is the price of a bank's balance sheet, and it widens when dollars are scarce.

## Picture

![Yen per dollar in 2024: rising from 142 in January to 161.7 on 10 July, then falling to 144.0 on 5 August.](assets/04-05-fig1.svg)

## Worked examples

**Example 1 (a forward price, and a bet).** Take Japan as home. A dollar costs $e = 160$ yen, the yen rate is 0.5 percent and the dollar rate 5.

*Locked in:* $F = 160\times\dfrac{1.005}{1.05} = 153.1$ yen. A Japanese exporter who will receive dollars next year can sell them today at 153.1. That looks like a bad price next to 160. It is not: the exporter could also borrow the dollars now, sell them at 160 and earn yen interest, and end up in the same place.

*Left open:* borrow 1.6 million yen, buy 10,000 dollars, and collect 10,500 dollars after a year. You owe 1,608,000 yen.

- If the dollar is still at 160, you have 1,680,000: a profit of 72,000, or 4.5 percent.
- You break even at 153.1, the forward price.
- At 150 you have 1,575,000: a loss of 33,000.

You are betting that the dollar will fall by less than the forward says.

**Example 2 (why you'd care): August 2024.** The dollar rose from 142 yen in January to 161.7 on 10 July. Anyone who had borrowed yen had gained on the interest *and* on the currency. On 31 July the Bank of Japan raised its rate to a quarter of a percent and hinted at more. Two days later a weak US jobs report raised hopes of American cuts. By 5 August the dollar was at 144.0, a fall of 11 percent, and that day Japanese shares fell 12 percent.

The size of the news was small. The size of the position was not. As the yen rose, lenders asked for more collateral. Traders had to close by buying yen, which raised the yen. The Bank for International Settlements put yen borrowing of this kind at roughly 40 trillion yen, about 250 billion dollars, and stressed how rough the number was.

This is [a run](../../economics-of-debt/lessons/03-01-diamond-dybvig.md) in another market. It explains why the losses are sudden and the gains are slow: people enter one by one and leave together. Within a week most of the share-price fall had been reversed. A fund that was forced to sell on the 5th did not benefit.

## Watch out

- **You might think** the forward rate is the market's forecast. If $b = -0.88$, it is a forecast that gets the *direction* wrong. Its formula contains two interest rates and no opinion.
- **You might think** the average return is there for anyone. It is an average over currencies and decades, before costs, and it has been smaller since 2008. A strategy that earned 4 percent a year and lost 25 once in eight years can be sold for seven years as skill.
- **You might think** the failure of UIP means that interest rates do not matter for exchange rates. A *surprise* rise in rates does make a currency jump up, as [4.6](04-06-overshooting.md) says it should. The puzzle is about what happens afterwards.

## One-liner

> Covered parity is a price and arbitrage holds it; uncovered parity is a guess and the data reject it; the carry trade earns the difference, slowly, and gives a lot of it back at once.

## Problems

**P1 (🟢)** The home currency is the euro: $e = 0.90$ euro per dollar, $i = 2$ percent and $i^* = 4$. (a) Find the one-year forward price of a dollar. (b) A bank quotes 0.90 for the forward. Describe a riskless profit on 1 million euros.

**P2 (🟡)** Using $b = -0.88$ and $\alpha = 0$, the home interest rate is 3 points above the foreign one. (a) What change in $e$ does UIP predict, and what does the regression? (b) What is the regression's expected return from borrowing abroad and lending at home? (c) The typical yearly movement (standard deviation) of an exchange rate is about 10 percent. How sure can you be of a gain in any one year?

**P3 (🔴, optional)** A carry trade earns 4.5 percent in a normal year and loses 20 in a crash. A crash comes one year in eight. (a) Find the average return. (b) At what value of $k$ is the trade just fairly priced? (c) What is the chance of seeing no crash in five years, and what would the strategy look like to someone with five years of data?

<details>
<summary>Solutions</summary>

**P1.** (a) $0.90\times1.02/1.04 = 0.8827$.

(b) The quoted forward is too high, so sell dollars forward. Convert 1 million euros (borrowed at 2 percent) into 1,111,111 dollars, lend at 4 percent to get 1,155,556, and sell them forward at 0.90 for 1,040,000 euros. Repay 1,020,000. Profit: 20,000 euros, with no risk.

**P2.** (a) UIP: $e$ up 3 percent (home depreciates). Regression: $-0.88\times3 = -2.6$ percent (home appreciates). (b) $3 + 2.6 = 5.6$ percent. (c) The mean is little more than half a standard deviation above zero. With a bell curve the chance of a gain in one year is about 71 percent, so nearly one year in three loses money, and with crashes the losses are larger than a bell curve suggests.

**P3.** (a) $\frac78(4.5) - \frac18(20) = 3.94 - 2.5 = 1.4$ percent. (b) $\frac78(4.5) = \frac18(20)k$ gives $k = 1.575$. If money in a crash is worth about 1.6 times what it is worth in a normal year, the premium is exactly pay for risk. (c) $(7/8)^5 = 51$ percent. In half of all five-year samples it looks like 4.5 percent a year with no losses at all.

</details>

## Flashback

**From [4.2](04-02-borrowing-from-the-world.md) (Borrowing from the world):** With $\beta(1+r) = 1$, $r = 25$ percent and $\beta = 0.8$, a country expects $Y = (60, 90)$. Find $C_1$, $CA_1$ and what it repays. Why does it borrow?

<details>
<summary>Solution</summary>

Wealth $= 60 + 72 = 132$, so $C = 132/1.8 = 73.3$ in each period. $CA_1 = -13.3$. It repays $16.7$, leaving $90 - 16.7 = 73.3$ ✓. Income is low now relative to later, whether because of bad luck now or good prospects.

</details>

## Connections

- **Backward:** [`macro-refresher` 5.3](../../macro-refresher/lessons/05-03-exchange-rates-and-parity.md) stated both parities. This lesson puts a number on the failure of one and explains the small failure of the other.
- **Forward:** [4.6](04-06-overshooting.md) uses UIP for the response to news, where it does better. [5.2](05-02-the-crisis-you-can-date.md) uses it to time an attack on a peg.
- **Sideways:** Pricing the forward by copying it is the same step as pricing any derivative ([first seen here](../../macro-refresher/lessons/05-03-exchange-rates-and-parity.md)). A payoff of many small gains and rare large losses is the profile of someone who sells insurance.
