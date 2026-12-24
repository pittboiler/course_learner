# International Economics · Lesson 5.2: The crisis you can date

> ⏱ ~15 min · Module 5: Regimes and crises · Builds on: [4.5 Interest parity and the carry trade](04-05-interest-parity-and-the-carry-trade.md), [`macro-refresher` 5.4](../../macro-refresher/lessons/05-04-open-economy-policy-and-the-trilemma.md) · Unlocks: [5.3 The crisis that causes itself](05-03-the-crisis-that-causes-itself.md), [5.4 Sudden stops, reserves, and capital controls](05-04-sudden-stops-reserves-and-capital-controls.md)

## Why this matters

In June 1997 Thailand's central bank reported 31 billion dollars of reserves and had, unannounced, already promised 23 billion of them in forward contracts. On 2 July it stopped defending the baht. Crises like this look like panic. The model in this lesson has no panic in it at all: everyone is rational, everyone sees everything, and the reserves still vanish in a single day, on a date you can compute in advance.

## The idea

A government runs a deficit and has its central bank pay for it by creating money. It has also promised a fixed exchange rate. People do not want the extra money, so they hand it in for foreign currency, and reserves drain away, a little each year. Reserves of 60 and a drain of 10 a year: the peg lasts six years?

No. Think about the last day. If everyone waited until the reserves ran out, the currency would then start to fall, and at that moment people would want to hold less of it. They would all try to sell, with no one to sell to, so it would *jump* down. But a jump that everyone sees coming is free money: buy the foreign currency from the central bank the day before. And if everyone buys the day before, that is the day the reserves run out. So buy two days before.

The reasoning stops at the day on which, if the attack happens, there is no jump. On that day, speculators buy up everything the central bank has left. Nobody makes a profit, and nobody could have waited.

## The formal version

Money in the economy is backed by the central bank's two assets, domestic credit $D$ (loans to the government) and foreign reserves $R$:

$$M = D + R, \qquad D = D_0 + \mu t.$$

People want to hold less money when they expect the currency to lose value. In the notation of [4.6](04-06-overshooting.md), with prices moving one for one with $e$ and the foreign interest rate given,

$$\frac Me = N\left(1 - h\,\frac{\dot e}{e}\right).$$

$N$ is money demand under a trusted peg, $h$ its response to expected depreciation, and $\dot e$ the change in $e$ per year. Set the peg at $e = 1$. While it lasts, $\dot e = 0$ and $M = N$, so reserves fall by exactly $\mu$ a year.

**The shadow rate.** Ask at each date: *if reserves were zero, where would the currency float?* Then $M = D$ and the currency falls steadily. The solution is $e = (D + h\mu)/N$. (Check it: $\dot e = \mu/N$, so $N e - N h\dot e = D + h\mu - h\mu = D$ ✓.) This is the [**shadow exchange rate**](../reference.md#shadow-exchange-rate):

$$\tilde e = \frac{D + h\mu}{N}.$$

**The date.** The attack comes when $\tilde e = 1$: earlier, a buyer would lose; later, a buyer would have gained by going sooner. Then $D = N - h\mu$, so reserves just before are $h\mu$, and

$$\boxed{\ T = \frac{R_0}{\mu} - h\ }$$

*In words:* the peg dies $h$ years before the reserves would have run out by themselves, and the remaining $h\mu$ goes in one day. This is the [**first-generation model**](../reference.md#first-generation-crisis) of Paul Krugman (1979) and of Robert Flood and Peter Garber (1984).

## Picture

![Domestic credit rises from 40 by 10 a year. Reserves fall from 60 to 20 after four years, then to zero in a day.](assets/05-02-fig1.svg)

## Worked examples

**Example 1.** $N = 100$, $D_0 = 40$, $R_0 = 60$, $\mu = 10$ a year, and $h = 2$: an expected depreciation of 10 percent a year makes people hold 20 percent less money.

*Date:* $T = 60/10 - 2 = 4$ years. *Just before:* $D = 80$, $R = 20$. *That day:* people hand in 20 of money for the last 20 of reserves. $M$ goes from 100 to 80. *After:* the currency falls by 10 percent of its old value each year, money demand is $100(1 - 2\times0.1) = 80$ ✓, and $e$ starts at exactly 1.

*Why not wait?* At year 5, $D = 90$ and the shadow rate is $1.10$. Whoever bought at 1 the moment before makes 10 percent overnight. *Why not go early?* At year 2 the shadow rate is $(60 + 20)/100 = 0.80$: a speculator who forced a float would find the currency worth *more*, and lose 20 percent.

*What an observer sees.* For four years nothing happens. Reserves fall smoothly. The day before the end a third of them is still there. Then they are gone. "There was no news that day," says the central bank, truthfully.

**Example 2 (why you'd care): the reserves that weren't.** In the model everybody sees the balance sheet. Suppose they do not. In Example 1 the central bank has secretly sold 35 of its reserves forward, so that the true figure is 25. The public expects the peg to last until year 4. At the end of year 1 the truth comes out. Reported reserves are 50, and the true figure is 15.

Now $15 < h\mu = 20$, so the attack date is already past. The attack comes at once. Money is still 100 and only 15 of it is backed by reserves, so domestic credit is really 85. The shadow rate is $(85 + 20)/100 = 1.05$, so the currency *jumps*, by 5 percent. Hidden liabilities turn a predictable end into a shock.

Thailand's position in mid-1997 had this form. After the float the baht went from 25 to the dollar to 56 by January 1998. The government had not been running large deficits. What it had was a banking system full of bad loans that everyone expected it to rescue: a *future* deficit. In this model a future deficit that will be paid for with money does the same work as a present one, once people see it coming.

## Watch out

- **You might think** speculators destroyed a sound arrangement. In this model it was dead from the day the government set $\mu > 0$. Speculators choose the date and collect no profit.
- **You might think** a loan of reserves saves the peg. It postpones the date. Borrowing 30 here buys three years, and at the end the 30 is owed as well (P2).
- **You might think** all crises are like this. Look at the books: if the budget is sound and reserves are ample, this model says nothing will happen. In 1992 it happened anyway. That is [5.3](05-03-the-crisis-that-causes-itself.md).

## One-liner

> A peg that finances a deficit dies on the day the currency would float at the pegged rate, with reserves still in the vault, because nobody will wait to be last.

## Problems

**P1 (🟢)** $N = 200$, $D_0 = 120$, $R_0 = 80$, $\mu = 20$ and $h = 1.5$. When does the attack come, and how much is lost that day? Check that $D + R = N$ just before.

**P2 (🟡)** In Example 1 at time zero, the government can (a) borrow another 30 of reserves, (b) halve the money-financed deficit to $\mu = 5$, or (c) eliminate it. Find the date in each case. Which of them is a solution? What has changed for the government on the day after in case (a)?

**P3 (🔴, optional)** In Example 1 the central bank has decided to give up when reserves reach 10, and float, keeping them. Everyone knows. (a) Explain why the shadow rate becomes $(D + 10 + h\mu)/N$. (b) Find the new date and the size of the attack. (c) The central bank kept the 10 "to protect the currency". Did it?

<details>
<summary>Solutions</summary>

**P1.** $T = 80/20 - 1.5 = 2.5$ years. Then $D = 170$ and $R = 30 = h\mu$ ✓, with $170 + 30 = 200$ ✓. All 30 goes in a day.

**P2.** (a) $90/10 - 2 = 7$ years. (b) $60/5 - 2 = 10$ years. (c) Never: with $\mu = 0$ reserves stay at 60. Only the third solves the problem. The second slows it. In case (a) the currency floats three years later than otherwise, and the government owes 30 in foreign money with a depreciating currency to pay it with.

**P3.** (a) After the float money is backed by $D$ *and* the 10 still held, so $M = D + 10$ takes the place of $D$. (b) $D + 10 + 20 = 100$ gives $D = 70$ at $T = 3$. Reserves just before are 30, and speculators take 20 of them. (In general $T = (R_0 - R_{\min})/\mu - h$.) (c) No. It brought the end forward a year. The unused reserves had value to the country, but announcing that they would not be used shortened the peg.

</details>

## Flashback

**From [4.6](04-06-overshooting.md) (Overshooting):** The foreign central bank is expected to keep its rate above the home rate by 3, 2 and 1 points for the next three years, then equal. The long-run exchange rate is unchanged. What happens to $e$ today, and where is it after one year?

<details>
<summary>Solution</summary>

The gaps $i - i^*$ sum to $-6$, so $e$ jumps up by 6 percent: the home currency falls. After a year the remaining gaps sum to $-3$, and $e$ is 3 percent above its long-run level.

</details>

## Connections

- **Backward:** The attack is UIP ([4.5](04-05-interest-parity-and-the-carry-trade.md)) applied at an instant: no one may expect a jump. The drain on reserves is [the trilemma](../../macro-refresher/lessons/05-04-open-economy-policy-and-the-trilemma.md) at work on a government that wants its own money growth and a peg.
- **Forward:** [5.3](05-03-the-crisis-that-causes-itself.md) keeps the rational speculators and drops the budget problem.
- **Sideways:** This is a [bank run](../../economics-of-debt/lessons/03-01-diamond-dybvig.md) with one difference: here there is only one possible outcome. The reasoning from the last day back is [backward induction](../../game-theory-refresher/lessons/02-01-extensive-form-backward-induction.md). Krugman adapted the argument from work on governments that try to fix the price of gold out of a stockpile.
