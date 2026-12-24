# Accounting & Corporate Finance · Lesson 6.6: One company from start to finish

> ⏱ ~15 min · Module 6: What is it worth? · Builds on: [2.1 Return on capital](02-01-return-on-capital.md), [2.4 Cash tied up](02-04-cash-tied-up.md), [2.5 What the books leave out](02-05-what-the-books-leave-out.md), [4.3 What capital costs](04-03-what-capital-costs.md), [6.1 Forecast and discount](06-01-forecast-and-discount.md), [6.2 By comparison](06-02-by-comparison.md)

## Why this matters

You have met Costco in nearly every module. It keeps 3 cents of a dollar and earns 26 percent on its equity. Its suppliers fill its shelves. It has hardly any debt. By every test in this course it is a very good business. In December 2026 a share cost about $1{,}047$ dollars, 50 times what it had earned in the year. So is it a good business *at that price*? This lesson cannot tell you whether to buy it. It does something more useful. It finds out what you would have to believe.

## The idea

There are two questions about a firm, and people mix them up all the time.

*Is it good?* The accounts answer that: Modules 1 and 2.

*Is it worth its price?* That needs the price, a discount rate and a view of the future: Modules 3 to 6.

A wonderful firm can be a poor investment if everyone already knows that it is wonderful. The price has it in.

So here is the method, in six steps. How does it earn its money? Is the profit real? What does it earn on its capital? What must it earn for its risk? What does the price assume? What would prove that wrong?

Step five is the heart. Do not argue about whether the price is right. **Run the valuation backward.** Put in the price, and let the growth come out. Then compare it with what the firm has done, and with what any firm has ever done.

## The formal version

Take the formula of [6.1](06-01-forecast-and-discount.md) with free cash flow $F$ today, growth $g$ for ten years and $g_\infty$ afterward:

$$\text{price} = \underbrace{\sum_{t=1}^{10}\frac{F(1 + g)^t}{(1 + r)^t} + \frac{F(1 + g)^{10}(1 + g_\infty)}{(r - g_\infty)(1 + r)^{10}}}_{\text{the business}} + \text{cash} - \text{debt}$$

$$\boxed{\ \text{Given the price, solve for } g\ }$$

This is a [**reverse DCF**](../reference.md#reverse-dcf). *In words:* which future would make today's price exactly fair? There is no neat formula for $g$. Try values until it fits.

## Picture

![Value of a Costco share against ten years of growth in free cash. At 9 percent it is about 630 dollars, at 13 percent about 860, and it reaches the price of 1,047 at 15.5 percent.](assets/06-06-fig1.svg)

## Worked examples

All figures are for the year to August 30, 2026, in billions of dollars.

**Example 1: is it good?**

*How it earns.* Sales $303.2$. Goods cost $264.3$ of that: Costco adds little to what it pays. Members pay fees of about $5.9$ a year for the right to shop there. That is only 2 percent of revenue, and about *half* of the operating profit of $11.7$. The low prices are what the fee buys. More than 90 percent of American and Canadian members renew ([`industrial-organization` 2.2](../../industrial-organization/lessons/02-02-fees-and-meters.md)).

*Is it real?* Net profit $9.2$, cash from operations $15.8$. Profit is more than covered. Some 3 billion of the difference came from bills not yet paid and the like, and will not come every year.

*Return.* On equity, 26 percent. On the capital in the business, with spare cash taken out, about 42 percent after tax ([2.1](02-01-return-on-capital.md)). The cash cycle is zero days ([2.4](02-04-cash-tied-up.md)). Interest is covered 80 times.

*Trend.* In five years sales grew by $9.1$ percent a year and net profit by $13.0$. The margin crept up from $2.6$ to $3.0$ percent.

So yes, it is good.

**Example 2 (why you'd care): what does the price assume?**

*The price.* 444 million shares at $1{,}047$ make 465. Add debt of 6. The August accounts show 21 in cash and short-term investments. But on December 4 the firm paid out 13 of it, a special dividend of 30 dollars a share, and our price is from after that ([5.5](05-05-giving-money-back.md)). So subtract only 8: the business costs 463.

*The rate.* About $8.5$ percent ([4.3](04-03-what-capital-costs.md)).

*The cash.* From operations $15.8$, less buildings $6.4$, less pay in shares $0.9$ ([2.5](02-05-what-the-books-leave-out.md)), less the interest that belongs to the spare cash, $0.4$. That leaves about **8**.

*Backward.* Let growth be 4 percent after ten years. The price then needs growth of about **$15.5$ percent a year for ten years**.

| Growth for ten years | Value of a share |
|---|---|
| 5% | 460 |
| 9%, like past sales | 630 |
| 13%, like past profit | 860 |
| 15.5% | 1,045 |

Is that possible? It would take free cash from 8 to 34 billion. If sales grow by 9 percent they will be about 720 billion in ten years, as much as Walmart sells today. Of that, $4.7$ percent would have to be left as free cash. Today it is $2.6$.

Then turn the question once more. Suppose that the cash grows by 9 percent and you pay $1{,}047$. What do you *earn*? About $6.8$ percent a year. With 13 percent it is $7.8$. That is no disaster, but it is less than the $8.5$ that the model asks for such a risk.

So those who hold the share at this price believe one of three things. The growth will be extraordinary. Or the firm is safer than its beta says, and a smaller reward will do. Or somebody will pay even more later. The first two can be argued about.

*And the errors?* Take a rate of $7.5$ in place of $8.5$ and the growth needed is 12 percent. Take $9.5$, about what the beta of the average retailer would give, and it is $18.5$. So the answer is a range. To bring it down to the 9 percent at which sales have grown, you would have to be content with $6.8$ percent a year.

Notice what we did *not* say: that the price is wrong. Cisco's owners in 2000 needed 29 percent for 15 years ([3.4](03-04-shares.md)). Costco's need about half of that. Such things have happened.

## Watch out

- **You might think** the work is done when you have the number. The number is the start of the conversation. The next question is what you know about fees, new shops or rivals that others do not ([4.5](04-05-owning-the-whole-market.md)).
- **You might think** a careful model beats a rough one. A hundred lines on next year's cheese sales do not help if the answer hangs on $r$ and $g$. Spend your time where the value is.
- **You might think** these figures still hold when you read this. They are from December 2026. Do it again with new ones. That is the exercise.

## One-liner

> First ask whether the firm is good, then ask what its price already takes for granted, and only the gap between the two is worth an argument.

## Problems

**P1 (🟢)** Another retailer earns 4 a share, costs 60, and has free cash equal to its profit. Owners want 8 percent. (a) What constant growth, for ever, does the price assume? Use next year's free cash $4\,(1 + g)$. (b) Its profits have grown by 2 percent a year. What do you conclude?

**P2 (🟡)** Suppose that Costco raises its fee by 10 percent and loses no members. Fees are $5.9$ billion, tax is 25 percent. (a) By how much does net profit rise, in billions and in percent? (b) At an unchanged $P/E$ of 50, by how much would the value of the firm rise? (c) Why does Costco not simply double the fee?

**P3 (🔴, optional)** Go through the six steps for a firm that you know. If you have no accounts at hand, use these (in billions): sales 40, operating profit 6, net profit $4.4$, cash from operations 5, capital spending $1.5$, pay in shares $0.8$, equity 12, debt 10, spare cash 4, market value of shares 90. Tax is 25 percent, WACC 9 percent, and growth after ten years 3 percent. (a) Find the return on equity, ROIC without spare cash, and EV/EBIT. (b) Find free cash flow after pay in shares. (c) With $g = 10$ percent for ten years the business is worth about 79, with 12 percent about 92, with 13 percent about 100. What does the price assume? (d) Name two facts that you would look up before you believed it.

<details>
<summary>Solutions</summary>

**P1.** (a) $60 = \frac{4\,(1 + g)}{0.08 - g}$, so $4.8 - 60g = 4 + 4g$ and $g = 1.25$ percent. (b) The price asks for less than the firm has been doing. Either it is a quiet bargain, or buyers expect worse to come. Look for the reason before you feel clever.

**P2.** (a) $0.59\times0.75 = 0.44$ billion, or $4.8$ percent of $9.2$. (b) About 22 billion, from about seven dollars more a year per membership. (c) Members renew because they think that they get more than they pay. A higher fee raises profit at once and wears down that belief slowly. The loss would show up years later, in the renewal rate. This is why analysts watch that number so closely.

**P3.** (a) $\frac{4.4}{12} = 37$ percent. NOPAT $4.5$, capital $12 + 10 - 4 = 18$: 25 percent. EV $= 90 + 10 - 4 = 96$, so 16 times. (b) $5 - 1.5 - 0.8 = 2.7$. (c) The business is priced at 96, so about $12.5$ percent a year. (d) For example: how fast sales and free cash have really grown, why cash from operations is barely above net profit, or how much of the return on equity comes from debt.

</details>

## Flashback

**From [6.5](06-05-the-option-to-wait.md):** Costco could open in a new country with ten shops at once, or with one. The single shop has a slightly negative NPV. Give a reason to open it all the same.

<details>
<summary>Solution</summary>

It buys information and the right to go on. If people like it, nine more follow. If not, only one shop is lost.

</details>

## Connections

- **Backward:** The whole course: the accounts of Module 1, the judgment of Module 2, the discounting of Module 3, the rate from Module 4 and the claims of Module 5.
- **Sideways:** Where Costco's market power comes from and where it ends is a question for [`industrial-organization` 1.1](../../industrial-organization/lessons/01-01-the-markup.md) and [`industrial-organization` 3.4](../../industrial-organization/lessons/03-04-search-sales-and-advertising.md). How a forecast should be tested against what happens is in [`time-series` 2.5](../../time-series/lessons/02-05-testing-a-forecast-honestly.md).
