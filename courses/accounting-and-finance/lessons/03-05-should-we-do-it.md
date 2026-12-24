# Accounting & Corporate Finance · Lesson 3.5: Should we do it?

> ⏱ ~15 min · Module 3: Money and time · Builds on: [3.1 Money later](03-01-money-later.md), [3.4 Shares](03-04-shares.md) · Unlocks: [3.6 The cash that a project adds](03-06-the-cash-that-a-project-adds.md), [6.1 Forecast and discount](06-01-forecast-and-discount.md), [6.5 The option to wait](06-05-the-option-to-wait.md)

## Why this matters

Around the year 2000 two researchers asked hundreds of finance chiefs how they choose what to build. Three quarters said that they compute the net present value, always or nearly always. Three quarters also said that they compute the internal rate of return. And more than half used the payback time, which finance textbooks have long warned against. These three can point to different projects. This lesson shows when they do, and which one to believe.

## The idea

You can buy a machine for 1,000. It will bring in 400 a year for three years. That is 1,200. Do you want it?

Not so fast. The 1,200 come later. Bring them back to today at the rate that you could earn elsewhere, say 8 percent. They are worth $1{,}031$. You pay $1{,}000$. So buying the machine is like being handed 31 dollars today.

That is **net present value**: what the project is worth, less what it costs. If it is positive, do it. The project beats the best alternative at the same risk, because the alternative is already inside the rate.

People like percentages better. "This project earns $9.7$ percent." That is the **internal rate of return**: the discount rate at which the project is worth exactly nothing. If you can raise money for less, go ahead. For one plain project the two rules agree.

They part ways when you have to *choose*. A percentage does not say of how much. Would you rather earn 50 percent on 10 dollars or 20 percent on 10,000?

## The formal version

With cash flows $C_0, C_1, \dots, C_n$ and rate $r$,

$$\boxed{\ \text{NPV} = C_0 + \frac{C_1}{1 + r} + \dots + \frac{C_n}{(1 + r)^n}\ }$$

- [**NPV rule**](../reference.md#net-present-value): accept if it is above zero. Between rivals, take the largest.
- [**IRR**](../reference.md#internal-rate-of-return): the $r$ at which $\text{NPV} = 0$. Accept if it is above the cost of money.
- [**Payback**](../reference.md#payback): years until the outlay has come back, undiscounted.

*In words:* NPV counts the dollars that a project adds today. IRR asks how high the hurdle could be before you would give up. Payback asks how soon you can sleep.

If money is short and you cannot do every good project, rank by NPV *per dollar put in*. This is the [**profitability index**](../reference.md#profitability-index).

## Picture

![Net present value against the discount rate for two projects. The big one starts at 150 and reaches zero at 30 percent. The small one starts at 50 and reaches zero at 50 percent. They cross at 25 percent, and at 10 percent the big one is worth much more.](assets/03-05-fig1.svg)

## Worked examples

**Example 1: the machine.** Outlay $1{,}000$, then 400 a year for three years.

At 8 percent: $-1{,}000 + \frac{400}{1.08} + \frac{400}{1.08^2} + \frac{400}{1.08^3} = -1{,}000 + 370.4 + 342.9 + 317.5 = 30.8$. Accept.

At 12 percent: $-39.3$. Reject.

So somewhere between lies the IRR. Trying a few values gives $9.7$ percent. Payback takes $2.5$ years.

NPV and IRR agree here: good at 8 percent, bad at 12. Payback says $2.5$ years both times, because it never looks at the rate.

**Example 2 (why you'd care): three ways to be misled by a percentage.**

*Size.* You may do one of two projects, and money costs 10 percent.

| | Now | In a year | IRR | NPV at 10% |
|---|---|---|---|---|
| Small | $-100$ | 150 | **50%** | 36 |
| Big | $-500$ | 650 | 30% | **91** |

The small one wins the race for percentages. The big one makes you richer. To see it another way, going from small to big means 400 more now for 500 more in a year. That earns 25 percent. Would you turn down 25 percent when money costs 10?

*Two answers.* A mine costs 100, brings in 260 a year later, and must then be cleaned up for 168. The NPV is zero at 20 percent *and* at 40. Which one is "the" return? Neither. Between them the project is worth a little, and outside them it loses. At 10 percent its NPV is $-2.5$.

*The wrong sign.* Someone gives you 100 now and wants 130 in a year. "IRR 30 percent!" says the spreadsheet. It is a loan, and you are the borrower. Here a *low* rate is what you want.

NPV handles all three without fuss. This is why finance teaches it as the rule and treats the others as helpful remarks.

## Watch out

- **You might think** payback is only a mistake. It ignores everything after the date and it ignores the rate. But for a small firm that could be shut by one bad year, "how soon is the money back?" is a real question. Use it as a second look at risk.
- **You might think** a positive NPV on paper means free money. In a market with rivals, ask *why* it is positive. What do you have that they lack? If there is no answer, check the forecast ([6.1](06-01-forecast-and-discount.md)).
- **You might think** you should use the rate at which *your firm* borrows. Use the rate that fits the risk of the *project* ([4.3](04-03-what-capital-costs.md)).

## One-liner

> Count the dollars that a project adds today, and treat its percentage as an answer to a different question.

## Problems

**P1 (🟢)** A project costs 200 and brings in 70, 90 and 110. Money costs 10 percent. (a) Find NPV. (b) Is the IRR above or below 10 percent? (c) Find the payback time, assuming that the cash comes in evenly over each year.

**P2 (🟡)** Fast costs 100 and brings in 80, 40 and then nothing. Slow costs 100 and brings in 20, 30, 40, 50 and 60. Money costs 8 percent. (a) Find each payback. (b) Find each NPV. (c) When would you still choose Fast?

**P3 (🔴, optional)** You have 100 to spend. Money costs 10 percent, and all projects last one year: A costs 60 and returns 80, B costs 40 and returns 56, C costs 50 and returns 65, D costs 30 and returns 43. Each can be done once, in full. (a) Find NPV and NPV per dollar. (b) Which set is best? (c) Does ranking by NPV per dollar find it?

<details>
<summary>Solutions</summary>

**P1.** (a) $-200 + 63.6 + 74.4 + 82.6 = 20.7$. (b) Above, since NPV is positive at 10 percent. (It is $15.3$.) (c) After two years 160 is back. The missing 40 take $\frac{40}{110}$ of the third year: $2.4$ years.

**P2.** (a) Fast: $1.5$ years. Slow: 90 after three years, and then $\frac{10}{50}$ of the fourth: $3.2$ years. (b) Fast: $-100 + 74.1 + 34.3 = 8.4$. Slow: $53.6$. (c) If you may not be around in year 3, if a rival's product may kill it, or if the money is needed next year for something better. Each of these can be put into the forecast, which is better than a rule of thumb.

**P3.** (a) A: $12.7$ and $0.21$. B: $10.9$ and $0.27$. C: $9.1$ and $0.18$. D: $9.1$ and $0.30$. (b) A and B cost 100 and add $23.6$. B, D and nothing else cost 70 and add $20$. A and D cost 90 and add $21.8$. Best: A and B. (c) Not quite. The ranking is D, B, A, C. D and B use 70, and then A does not fit. The index is right when projects can be split. When they are lumpy, try the combinations.

</details>

## Flashback

**From [3.4](03-04-shares.md):** A firm earns 8 a share and could pay it all out for ever. Owners want 10 percent. It decides to keep half, and new money earns 6 percent. What happens to the price?

<details>
<summary>Solution</summary>

Without growth: $\frac{8}{0.10} = 80$. With it: $g = 0.5\times6 = 3$ percent, and $\frac{4}{0.10 - 0.03} = 57$. Growth destroys more than a quarter of the value.

</details>

## Connections

- **Backward:** Net present value is [3.1](03-01-money-later.md) with the price subtracted.
- **Forward:** [3.6](03-06-the-cash-that-a-project-adds.md) is about getting the cash flows right. [6.5](06-05-the-option-to-wait.md) corrects the rule for projects that can wait.
- **Sideways:** A government that builds a dam does the same sum with a social rate. Choosing whole projects under a budget is an integer program, as in [`operations-research` 3.1](../../operations-research/lessons/03-01-modeling-with-integer-variables.md).
