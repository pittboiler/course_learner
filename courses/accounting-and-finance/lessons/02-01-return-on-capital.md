# Accounting & Corporate Finance · Lesson 2.1: Return on capital

> ⏱ ~15 min · Module 2: Reading a company · Builds on: [1.1 What a firm owns and owes](01-01-what-a-firm-owns-and-owes.md), [1.2 Profit](01-02-profit.md), [1.5 Three statements, one story](01-05-three-statements-one-story.md) · Unlocks: [2.4 Cash tied up](02-04-cash-tied-up.md), [5.1 Debt or shares?](05-01-debt-or-shares.md), [6.1 Forecast and discount](06-01-forecast-and-discount.md)

## Why this matters

Of every dollar that you spend at Costco, the firm keeps 3 cents. Of every euro spent at Hermès, the maker of silk scarves and very expensive handbags, the firm keeps 28 cents. Which is the better business to own? Judged by what the owners earn on their own claim, there is almost no difference: Costco made about 26 percent on its equity in the year to August 2026, and Hermès 24 percent in 2025. Two opposite businesses, one result. A single way of splitting the number shows how each gets there.

## The idea

Profit alone tells you little. A profit of 10 is splendid on 50 of capital and poor on 500. So divide by what was put in. That gives a **return**, and it can be compared with other uses of the money.

Now ask where a return comes from. There are three levers.

**Earn more on each sale.** That is the margin. Hermès pulls this one.

**Sell more with the same assets.** That is turnover. Costco sells $3.40$ dollars of goods a year for each dollar of assets. Hermès sells $0.66$. Pallets leave the warehouse within a month. A handbag takes a trained worker many hours and may take months to reach a buyer.

**Use other people's money.** If lenders and suppliers pay for a part of the assets, the owners' profit is measured against a smaller sum.

The first two are about the business. The third is about how it is paid for. When you see a high return, find out which one is at work.

## The formal version

$$\boxed{\ \underbrace{\frac{\text{profit}}{\text{equity}}}_{\text{return on equity}} = \underbrace{\frac{\text{profit}}{\text{sales}}}_{\text{margin}}\times\underbrace{\frac{\text{sales}}{\text{assets}}}_{\text{turnover}}\times\underbrace{\frac{\text{assets}}{\text{equity}}}_{\text{leverage}}\ }$$

This is the [**DuPont formula**](../reference.md#dupont), named after the chemical firm whose managers used it from the 1910s. *In words:* what you keep, times how fast you sell, times how much of it was bought with others' money.

To judge the *business* and leave the borrowing out, use [**return on invested capital**](../reference.md#return-on-invested-capital):

$$\text{ROIC} = \frac{\text{operating profit after tax}}{\text{equity} + \text{debt}}.$$

The two are tied together. With $D/E$ the ratio of debt to equity and $r_D$ the interest rate after tax,

$$\text{ROE} = \text{ROIC} + (\text{ROIC} - r_D)\,\frac DE .$$

*In words:* borrowing helps the owners when the business earns more than the loan costs, and hurts them when it earns less.

## Picture

![Four firms by margin and by sales per dollar of assets. Costco and Walmart are at the top left, Hermès and Coca-Cola at the bottom right. Dashed curves join points with the same return on assets; Costco and Coca-Cola lie near 10 and 12 percent, Hermès near 19, Walmart near 8.](assets/02-01-fig1.svg)

## Worked examples

**Example 1: take two returns apart.** Costco in billions of dollars, Hermès in billions of euros. (The ratios come from the figures before rounding.)

| | Costco | Hermès |
|---|---|---|
| Sales | 303.2 | 16.0 |
| Net profit | 9.23 | 4.52 |
| Assets | 89.0 | 24.3 |
| Equity | 35.8 | 18.8 |
| **Margin** | 3.0% | 28.3% |
| **Turnover** | 3.40 | 0.66 |
| **Leverage** | 2.49 | 1.29 |
| **Return on equity** | **25.8%** | **24.0%** |

Leave out the last lever and the two are no longer level. Margin times turnover is $10.4$ percent for Costco and $18.6$ percent for Hermès. The rest of Costco's return comes from other people's money. But look whose: it has little bank debt. Its suppliers wait to be paid ([2.4](02-04-cash-tied-up.md)) and its members pay in advance. That money is free.

**Example 2 (why you'd care): the lever that cuts both ways.** A chain of gyms has capital of 100 and earns 12 percent on it after tax. It can borrow at 4 percent after tax.

| Debt / equity | Good year, ROIC 12% | Bad year, ROIC 2% |
|---|---|---|
| 0 | 12% | 2% |
| 1 | $12 + 8\times1 = 20\%$ | $2 - 2\times1 = 0\%$ |
| 2 | $12 + 8\times2 = 28\%$ | $2 - 2\times2 = -2\%$ |

Check one: with debt of 50, the business earns 12, interest takes 2, and 10 is left on 50 of equity. That is 20 percent.

So a manager can lift the return on equity from 12 to 28 percent without improving a single gym. If bonuses depend on return on equity, somebody will. The bad column shows what the owners were not told. Whether the good column is worth the bad one is the subject of [5.1](05-01-debt-or-shares.md).

## Watch out

- **You might think** a higher return on equity means a better firm. Look at leverage first. After years of buying back its own shares ([5.5](05-05-giving-money-back.md)) a firm can have so little equity left that the ratio is enormous and means nothing.
- **You might think** you can push margin and turnover up together. Usually they trade off. Cut prices and you sell faster and earn less on each sale. The firms that manage both have something that others cannot copy.
- **You might think** the ratio needs no adjusting. Both parts come from the books. An old factory that has been written down makes the return look high. So does a brand that was never on the balance sheet ([2.5](02-05-what-the-books-leave-out.md)).

## One-liner

> A return on equity is what you keep on a sale, times how fast you sell, times how much of the business others have paid for.

## Problems

**P1 (🟢)** A firm has sales of 200, net profit of 12, assets of 160 and equity of 64. (a) Find margin, turnover and leverage. (b) Find the return on equity in two ways.

**P2 (🟡)** Firm A sells 360, has an operating profit of 18 and uses capital of 90. Firm B sells 60, has an operating profit of 9 and uses capital of 36. Tax is 25 percent. (a) Find each ROIC. (b) Split each into margin and turnover. (c) Each could invest 10 more on the same terms. Which adds more profit? What would you check before saying yes?

**P3 (🔴, optional)** Costco's operating profit was $11.7$ billion, its tax rate about 25 percent, its equity $35.8$ and its debt $6.2$. It also held $21.3$ billion in cash and short-term investments. (a) Find ROIC. (b) Find it again with the cash taken out of capital. (c) Which would you use to judge the warehouses, and what is the argument against it?

<details>
<summary>Solutions</summary>

**P1.** (a) $\frac{12}{200} = 6\%$, $\frac{200}{160} = 1.25$, $\frac{160}{64} = 2.5$. (b) $0.06\times1.25\times2.5 = 18.75\%$, and $\frac{12}{64} = 18.75\%$.

**P2.** (a) A: $\frac{18\times0.75}{90} = 15\%$. B: $\frac{9\times0.75}{36} = 18.75\%$. (b) A: $3.75\%\times4$. B: $11.25\%\times1.67$. (c) A adds $1.5$ and B adds about $1.9$. But these are averages over everything done so far. The *next* shop may be in a worse place than the first ones. Ask what the last few openings earned.

**P3.** (a) After tax: $8.8$. Capital: $42.0$. ROIC is 21 percent. (b) Capital without cash: $20.7$. ROIC is about 42 percent. (c) For the warehouses, the second: cash in the bank does not sell anything. Against it: some of that cash is needed. Most of it is owed to suppliers within weeks, so a retailer that paid it all out could not meet its bills in a slow month. The truth is in between, and an honest report shows both.

</details>

## Flashback

**From [1.2](01-02-profit.md):** A firm pays 24,000 on April 1 for a year of insurance, and its books close on December 31. What does this year's income statement show, and where is the rest?

<details>
<summary>Solution</summary>

An expense of $18{,}000$ for nine months. The other $6{,}000$ is an asset, a prepaid expense, on the balance sheet.

</details>

## Connections

- **Backward:** All the numbers come from the statements that [1.5](01-05-three-statements-one-story.md) linked.
- **Forward:** [2.4](02-04-cash-tied-up.md) explains Costco's free money. [6.1](06-01-forecast-and-discount.md) shows that growth creates value only when ROIC is above the cost of capital.
- **Sideways:** A high margin can come from market power. [`industrial-organization` 1.1](../../industrial-organization/lessons/01-01-the-markup.md) ties it to how buyers react to price.
