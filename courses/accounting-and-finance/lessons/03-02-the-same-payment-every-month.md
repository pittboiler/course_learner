# Accounting & Corporate Finance · Lesson 3.2: The same payment every month

> ⏱ ~15 min · Module 3: Money and time · Builds on: [3.1 Money later](03-01-money-later.md) · Unlocks: [3.3 Bonds](03-03-bonds.md), [5.2 How much debt?](05-02-how-much-debt.md)

## Why this matters

A year ago an American family could borrow 300,000 dollars for a house at $6.18$ percent. In the week before Christmas 2026 the average rate was $7.21$ percent. That sounds like one point more. It is 205 dollars more every month, for thirty years, and 74,000 dollars in all. The first payment on the new loan is $2{,}038$ dollars, and only 236 of it pays back any of the debt. The rest is interest. Where do such numbers come from? From one formula, and once you have it no lender can surprise you.

## The idea

A loan is a trade. The bank gives you a sum today. You give the bank a row of payments. The trade is fair at a given rate if both sides are worth the same *today*.

So to find the payment, take the row of payments, bring each back to today, and set the total equal to the loan.

Every payment then does two jobs. First it pays the interest on what you still owe. What is left over reduces the debt. At the start you owe a lot, so nearly all of it goes on interest. Each month you owe a little less, the interest is a little smaller, and a little more goes on the debt. That feeds on itself. The debt falls slowly at first and quickly at the end.

The bank is not playing a trick. You simply pay rent on the money you still have, and at the beginning you have nearly all of it.

## The formal version

An [**annuity**](../reference.md#annuity) pays $C$ at the end of each of $n$ periods, at rate $i$ per period:

$$\boxed{\ PV = C\times\frac{1 - (1 + i)^{-n}}{i}\ }$$

*In words:* a perpetuity worth $\frac Ci$ today, minus the perpetuity that you give back after $n$ periods.

For a loan of size $L$, turn it around: $\ C = \dfrac{L\,i}{1 - (1 + i)^{-n}}$.

After each payment: $\text{interest} = i\times\text{what you owed}$, and the debt falls by $C - \text{interest}$. The table that follows from this is the loan's [**amortization**](../reference.md#amortization) schedule.

**Rates.** Loans are quoted as a yearly rate $R$, but charged each month at $i = R/12$. Interest on interest makes the [**effective annual rate**](../reference.md#effective-annual-rate) higher:

$$\text{EAR} = (1 + i)^{12} - 1.$$

## Picture

![Each payment of 2,038 on a loan of 300,000 at 7.21 percent, split into interest and repayment. Interest takes 1,803 of the first payment and nearly nothing of the last.](assets/03-02-fig1.svg)

## Worked examples

**Example 1: the mortgage.** Borrow $300{,}000$ for 360 months at $7.21$ percent. Then $i = \frac{0.0721}{12} = 0.60083$ percent a month.

$$C = \frac{300{,}000\times0.0060083}{1 - 1.0060083^{-360}} = 2{,}038.$$

First month: interest $300{,}000\times0.0060083 = 1{,}803$. The debt falls by 236.

| After | Still owed |
|---|---|
| 10 years | 259,000 |
| 20 years | 174,000 |
| 22 years | about half of the loan |
| 30 years | 0 |

Over the 30 years you pay $734{,}000$: the loan, and $434{,}000$ of interest. At last year's rate of $6.18$ percent the payment would be $1{,}834$ and the interest $360{,}000$.

Before you are horrified, remember [3.1](03-01-money-later.md). Those dollars are spread over thirty years, and adding them up makes little sense. At $7.21$ percent all the payments *together are worth exactly* $300{,}000$ today. That is what the formula says.

**Example 2 (why you'd care): the rate and the price of houses.** A family can spend $1{,}834$ a month. At $6.18$ percent that carries a loan of $300{,}000$. At $7.21$ percent it carries

$$1{,}834\times\frac{1 - 1.0060083^{-360}}{0.0060083} = 270{,}000.$$

So one point on the rate takes away a tenth of what the family can bid. If every buyer borrows, you would expect prices to give way. Often they do not, at first. Owners who have an old cheap loan would lose it by moving. So they stay, and few houses come up for sale. Fewer sales, not lower prices, is the first thing that a rise in rates brings.

## Watch out

- **You might think** a lower monthly payment is a better loan. Stretch a loan over more years and the payment falls while the cost rises. Compare the *rates*, at equal terms and with all fees included.
- **You might think** "24 percent a year" on a credit card means 24. It is 2 percent a month, and $1.02^{12} - 1 = 26.8$ percent.
- **You might think** early repayment saves you the interest at the end of the table. It saves you the interest on the amount that you pay back, at the loan's rate. That is as good as an investment that pays this rate for sure. It is neither more nor less.

## One-liner

> A loan is fair when the payments, brought back to today, equal the sum you got, and each payment first pays rent on what you still owe.

## Problems

**P1 (🟢)** A car loan of $20{,}000$ runs for 48 months at 6 percent a year. (a) Find the monthly rate and the payment. Use $1.005^{-48} = 0.7871$. (b) How much of the first payment is interest?

**P2 (🟡)** A payday lender gives you 100 dollars for two weeks and takes back 115. (a) What is the yearly rate if you simply multiply by 26? (b) What is the effective annual rate if you roll the loan over 26 times? (c) The lender says: "It is 15 dollars. Your bank charges 35 for an overdraft." What is right about that, and when does it stop being right?

**P3 (🔴, optional)** A dealer offers a car for $24{,}000$. You can pay $500$ a month for 48 months at "zero interest", or get $2{,}000$ off if you pay in cash. Your bank lends at 6 percent. (a) What are the 48 payments worth today? (b) Which offer is better? (c) What is the true price of the car, and who pays for the zero?

<details>
<summary>Solutions</summary>

**P1.** (a) $i = 0.5$ percent. $C = \frac{20{,}000\times0.005}{1 - 0.7871} = 470$. (b) $20{,}000\times0.005 = 100$.

**P2.** (a) $15\times26 = 390$ percent. (b) $1.15^{26} - 1 = 36.9$, which is $3{,}686$ percent: a debt of 100 becomes about $3{,}786$. (c) For a single two-week gap the fair comparison is indeed 15 against 35. It stops being right with the first renewal. The harm is in the rolling over, and that is where such lenders earn most of their money.

**P3.** (a) $500\times\frac{1 - 0.7871}{0.005} = 21{,}290$. (b) Cash costs $22{,}000$. The "zero" loan costs $21{,}290$ in today's money, so it is better by 710. (c) The car can be had for $22{,}000$ or less, so $24{,}000$ was never the price. Interest is hidden in it: those who take the loan pay part of it through the higher sticker, and here the dealer or the maker gives away the other $710$ to sell the car.

</details>

## Flashback

**From [3.1](03-01-money-later.md):** A charity wants to give a prize of 10,000 a year for ever, starting in a year, rising by 2 percent a year. Its money earns 6 percent. How large a gift does it need?

<details>
<summary>Solution</summary>

$\frac{10{,}000}{0.06 - 0.02} = 250{,}000$.

</details>

## Connections

- **Backward:** The formula is two perpetuities from [3.1](03-01-money-later.md), one bought and one given back.
- **Forward:** A bond ([3.3](03-03-bonds.md)) is an annuity with one large payment at the end. The lease debts of [2.5](02-05-what-the-books-leave-out.md) are valued like this too.
- **Sideways:** How mortgages that nobody could repay brought down banks is told in [`history-of-debt` 6.1](../../history-of-debt/lessons/06-01-the-american-mortgage-and-2008.md). Whether payday loans should be banned is debated in [`philosophy-of-debt` 3.2](../../philosophy-of-debt/lessons/03-02-predatory-lending-and-usury-caps.md).
