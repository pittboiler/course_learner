# Accounting & Corporate Finance · Lesson 3.3: Bonds

> ⏱ ~15 min · Module 3: Money and time · Builds on: [3.1 Money later](03-01-money-later.md), [3.2 The same payment every month](03-02-the-same-payment-every-month.md) · Unlocks: [4.2 The price of risk](04-02-the-price-of-risk.md), [4.3 What capital costs](04-03-what-capital-costs.md), [5.2 How much debt?](05-02-how-much-debt.md)

## Why this matters

At the end of 2022 Silicon Valley Bank held 91 billion dollars of very safe bonds that it meant to keep to the end. No borrower was going to fail to pay. Yet if it had sold them that day, it would have received 76 billion. The bank's own capital was 16 billion. In March 2023 its depositors worked this out. Over 40 billion left in one day, 100 billion more were in the queue, and the next morning the bank was closed. The bonds were safe, but their *price* was not. This lesson shows how to see that coming with one multiplication.

## The idea

A bond is a promise with dates: a fixed payment each year, and a big one at the end.

Suppose you hold one that pays 30 a year on 1,000. You bought it when 3 percent was normal. Now new bonds pay 5 percent. Who would give you 1,000 for yours? Nobody. They can get 50 a year elsewhere. You must lower the price until your bond is as good a deal as a new one.

So **when rates go up, the prices of old bonds go down**. It is not a law about markets and moods. It is arithmetic.

And how far down? That depends on how long the buyer is stuck with your poor 30 a year. For one more year it hardly matters. For thirty years it matters a great deal. Length is the risk.

There is a second risk: that the promise is broken. For that, buyers want a higher rate from the start.

## The formal version

A bond with yearly payment $C$ (the *coupon*), final payment $F$ and $n$ years to run has the price

$$P = C\times\frac{1 - (1 + y)^{-n}}{y} + \frac{F}{(1 + y)^n}.$$

The rate $y$ that makes this equal to the market price is the [**yield**](../reference.md#yield-to-maturity). Price and yield are two ways of saying the same thing.

[**Duration**](../reference.md#duration) $D$ is the average time that you wait for the money, with each payment weighted by its present value. And

$$\boxed{\ \frac{\Delta P}{P}\approx-\frac{D}{1 + y}\,\Delta y\ }$$

*In words:* for each point that rates rise, the price falls by roughly as many percent as you wait years.

The [**credit spread**](../reference.md#credit-spread) is the extra yield of a risky bond over a safe one. Part of it only makes up for the losses that are expected. If a one-year loan fails with probability $q$ and pays back a share $R$ when it does, then the expected return is $(1 + y)(1 - q + qR) - 1$. So a yield is what you get *if all goes well*. It is not what you should expect.

## Picture

![Prices of three bonds that pay 30 a year, against the yield. At 3 percent all cost 1,000. At 5 percent the two-year bond costs 963, the ten-year bond 846 and the thirty-year bond 693.](assets/03-03-fig1.svg)

## Worked examples

**Example 1: price a bond twice.** It pays 30 a year for ten years and then 1,000.

At 3 percent it is worth exactly $1{,}000$: it pays what the market asks.

At 5 percent:

$$30\times\frac{1 - 1.05^{-10}}{0.05} + \frac{1{,}000}{1.05^{10}} = 231.7 + 613.9 = 845.6.$$

A fall of $15.4$ percent. Now the shortcut. The duration of this bond is $8.8$ years. A rise of 2 points should cost about $\frac{8.8}{1.03}\times2 = 17$ percent. That is near. For a rise of 1 point the shortcut gives $8.5$ and the truth is $8.1$. It exaggerates losses a little, because the curve bends, and it is better for small steps.

**Example 2 (why you'd care): SVB in three lines.** The bonds that the bank meant to hold to the end stood on its books at $91.3$ billion. Their duration was $6.2$ years. The bank had bought most of them when rates were very low.

- Suppose rates have risen by about $2.7$ points since then. The loss: $6.2\times2.7 = 17$ percent.
- Seventeen percent of $91.3$ is about 15 billion. The bank's own notes gave the figure: $15.2$ billion.
- Equity was $16.0$ billion.

Why did nobody see a loss in the profit? Because of a rule. Bonds that a bank promises to keep to the end stand in the books at cost. That is reasonable, *if* the bank can keep them. A depositor with 10 million in the account may leave on a Thursday afternoon. Then the bank must sell, and the paper loss becomes real.

The loss was in the published report, on the page about securities. Any reader could have subtracted $15.2$ from $16.0$. Most had looked at the word "safe" and stopped.

## Watch out

- **You might think** that if you hold a bond to the end you have lost nothing. You get your 1,000. But you earned 3 percent in years when others earned 5. The loss is real, and you take it in small slices.
- **You might think** a bond that yields 11 percent pays 11. It *promises* 11. Some of these bonds will fail.
- **You might think** government bonds are the riskless asset. They are nearly free of default. A 30-year one can still lose a third of its price, and it is worth less in shopping if inflation rises.

## One-liner

> A bond's payments are fixed, so its price has to do all the moving, and the longer you wait for your money the further it moves.

## Problems

**P1 (🟢)** A bond pays nothing until it pays $1{,}000$ in five years. (a) Find its price at a yield of 4 percent and of 5 percent. (b) By what percentage does the price fall? (c) What is its duration? Check the shortcut.

**P2 (🟡)** A one-year loan promises 8 percent. With a chance of 3 percent the borrower fails, and then the lender gets back 40 cents on each dollar owed. (a) Find the expected return. (b) Safe one-year bonds pay 5 percent. How much of the spread of 3 points is expected loss, and how much is left as a reward? (c) Why might lenders want that reward?

**P3 (🔴, optional)** A bank has assets of 100 with a duration of 5 years. It owes 92 to depositors, who can leave at any time (duration 0). Equity is 8. (a) Rates rise by 1 point. What happens to equity, roughly? (Leave out the division by $1 + y$.) (b) At what rise is it all gone? (c) The bank could swap half of its assets for one-year loans. What does this do, and why do banks not simply do it?

<details>
<summary>Solutions</summary>

**P1.** (a) $\frac{1{,}000}{1.04^5} = 821.9$ and $\frac{1{,}000}{1.05^5} = 783.5$. (b) $4.7$ percent. (c) Five years, since all the money comes then. $\frac{5}{1.04}\times1 = 4.8$ percent. Close.

**P2.** (a) $1.08\times(0.97 + 0.03\times0.4) - 1 = 1.08\times0.982 - 1 = 6.06$ percent. (b) About $1.94$ points are expected loss and $1.06$ are left. (c) Loans fail together, in bad years, when a loss hurts most ([4.2](04-02-the-price-of-risk.md)). They are also hard to sell, and checking the borrower costs money.

**P3.** (a) Assets fall by 5 percent, to 95. Equity falls from 8 to 3. (b) $\frac{8}{5} = 1.6$ points. (c) Duration falls to $0.5\times5 + 0.5\times1 = 3$, so the bank survives a rise of $2.7$ points. But short loans usually pay less than long ones. Banks earn a good part of their living from this gap. The risk is the job, and the question is how much capital stands behind it.

</details>

## Flashback

**From [3.2](03-02-the-same-payment-every-month.md):** You owe 10,000 at 1 percent a month and pay 200 a month. How much of the first payment reduces the debt, and what happens if you pay only 100?

<details>
<summary>Solution</summary>

Interest is 100, so 100 reduces the debt. If you pay 100, the debt never falls. You have made it a perpetuity.

</details>

## Connections

- **Backward:** The bond is an annuity ([3.2](03-02-the-same-payment-every-month.md)) plus a single payment ([3.1](03-01-money-later.md)).
- **Forward:** The yield on safe bonds is the ground floor of every cost of capital ([4.3](04-03-what-capital-costs.md)).
- **Sideways:** How a run feeds on itself is modeled in [`economics-of-debt` 3.1](../../economics-of-debt/lessons/03-01-diamond-dybvig.md), and what one loan should cost in [`economics-of-debt` 1.4](../../economics-of-debt/lessons/01-04-the-price-of-a-loan.md). Yields of different lengths, and what they say about future rates, are in [`mathematical-finance` 4.1](../../mathematical-finance/lessons/04-01-term-structure-bond-pricing.md).
