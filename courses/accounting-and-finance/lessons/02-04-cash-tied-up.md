# Accounting & Corporate Finance · Lesson 2.4: Cash tied up

> ⏱ ~15 min · Module 2: Reading a company · Builds on: [1.3 Profit is not cash](01-03-profit-is-not-cash.md), [2.1 Return on capital](02-01-return-on-capital.md) · Unlocks: [3.6 The cash that a project adds](03-06-the-cash-that-a-project-adds.md), [6.1 Forecast and discount](06-01-forecast-and-discount.md)

## Why this matters

A furniture maker wins the largest order in its history. Six months later it cannot pay its wages. That story is common enough to have a name, *overtrading*. Now look at Amazon. At the end of 2025 it owed its suppliers 122 billion dollars. It sells most of what it buys, and is paid for it, before the bill comes due. The furniture maker needs cash in order to grow. Amazon's trade *produces* cash when it grows. The difference can be measured in days.

## The idea

Follow one table. The wood arrives on day 0. The supplier wants money on day 30. The table is made, waits, and is sold on day 90. The shop that bought it pays on day 135.

From day 30 to day 135 the maker is out of pocket. That is 105 days in which its own cash, or its bank's, sits inside a table.

Every table goes through this. If the firm makes one a day, there are 105 tables' worth of cash stuck at any time. If it doubles its output, there are 210. The cash does not get lost. It never comes *out* either, as long as the firm keeps going.

Three things shorten the wait: sell faster, collect sooner, pay later. The third means that the supplier carries the wait instead. A big buyer can demand this. A small supplier has to swallow it.

## The formal version

[**Working capital**](../reference.md#working-capital) here means stock plus what customers owe, minus what the firm owes suppliers. Measured in days:

$$\text{stock days} = \frac{\text{stock}}{\text{cost of goods}}\times365,\quad \text{customer days} = \frac{\text{customers owe}}{\text{sales}}\times365,$$

$$\text{supplier days} = \frac{\text{we owe}}{\text{cost of goods}}\times365$$

$$\boxed{\ \text{cash conversion cycle} = \text{stock days} + \text{customer days} - \text{supplier days}\ }$$

*In words:* the [**cash conversion cycle**](../reference.md#cash-conversion-cycle) is the number of days between paying for something and being paid for it. It can be negative.

If working capital is a steady share $w$ of sales, then growth in sales of $\Delta S$ ties up $w\,\Delta S$ of cash. It has to come from profit, a lender or the owners.

## Picture

![Furniture maker: 90 days in stock, 45 days owed by the customer, 30 days given by the supplier, so the firm pays for 105 days. Amazon in 2025: 39 days in stock, 34 days owed, 125 days given by suppliers, so the suppliers pay for 51 days.](assets/02-04-fig1.svg)

## Worked examples

**Example 1: three real cycles and one long wait.** From the latest yearly reports (days, each rounded by itself):

| | Stock | Customers | Suppliers | **Cycle** |
|---|---|---|---|---|
| Costco, to Aug 2026 | 27 | 5 | 31 | **0** |
| Walmart, to Jan 2026 | 40 | 6 | 43 | **3** |
| Amazon, 2025 | 39 | 34 | 125 | **$-51$** |

Costco's line, worked out: stock $\frac{19.3}{264.3}\times365 = 27$ days. Customers: $\frac{4.0}{303.2}\times365 = 5$. Suppliers: $\frac{22.6}{264.3}\times365 = 31$. The pallet is sold and paid for at about the moment when the supplier's bill is due. Its suppliers fund its shelves.

Amazon's figures are rougher. What it owes includes bills for warehouses and data centers. What customers owe comes largely from its computing business. The sign is not in doubt.

Now Hermès. At the end of 2025 its stock stood at more than 200 days of the cost of goods. Leather ages, scarves wait, and nobody minds, because the margin is so large. A cycle is long or short *for a reason*. Compare a firm with others in its trade and with its own past.

**Example 2 (why you'd care): the order that nearly killed the firm.** The furniture maker sells $1.2$ million a year. Goods cost 60 percent of that, $720{,}000$.

- Stock, 90 days: $\frac{90}{365}\times720{,}000 = 177{,}550$.
- Customers owe, 45 days: $\frac{45}{365}\times1{,}200{,}000 = 147{,}950$.
- Owed to suppliers, 30 days: $\frac{30}{365}\times720{,}000 = 59{,}200$.

Working capital: $266{,}300$, or $22.2$ percent of sales.

The big order lifts sales by half, to $1.8$ million. Working capital has to grow by half as well: by $133{,}000$. The firm keeps 6 percent of sales as profit, which is $108{,}000$ for the whole year. So *all* of the year's profit and $25{,}000$ more disappear into wood and unpaid invoices. And the wood has to be paid for first.

What could the owner do? Ask for a third of the price in advance. Cut stock from 90 days to 60. Talk to the bank before signing. What does not help is to work harder. The more the firm sells, the more it needs.

## Watch out

- **You might think** more working capital means a safer firm. It gives a cushion, but stock may be out of fashion and customers may be broke. A rise in stock days is often the first sign that goods are not selling.
- **You might think** a cycle that gets shorter is always good news. A firm in trouble simply stops paying its suppliers. Supplier days go up, cash looks fine, and then no one delivers.
- **You might think** negative working capital is free money forever. It is free while sales grow or hold. If they shrink, the bills of the bigger past fall due out of the income of the smaller present.

## One-liner

> Between paying for a thing and being paid for it, somebody has to provide the cash, and growth multiplies whatever that somebody provides.

## Problems

**P1 (🟢)** A shop has yearly sales of 365, cost of goods of 292, stock of 40, customers owing 30 and bills of 24. (a) Find the three day counts and the cycle. (b) It moves to paying suppliers after 50 days. How much cash does that free, once?

**P2 (🟡)** A supplier offers "2 percent off if you pay within 10 days, otherwise the full price after 30". (a) A bill is $1{,}000$. What do you save, and how much earlier do you pay? (b) What yearly interest rate does that amount to? (c) Your bank lends at 9 percent. What should you do?

**P3 (🔴, optional)** Working capital is $22.2$ percent of sales and profit is 6 percent of sales. All profit stays in the firm, and nothing else needs cash. (a) Show that the fastest growth without outside money is $g = \frac{0.06}{0.222 - 0.06}$. (b) Compute it. (c) Stock is cut from 90 days to 45. The cycle falls to 60 days and $w$ to $14.8$ percent. What is $g$ now?

<details>
<summary>Solutions</summary>

**P1.** (a) Stock $\frac{40}{292}\times365 = 50$. Customers $\frac{30}{365}\times365 = 30$. Suppliers $\frac{24}{292}\times365 = 30$. Cycle 50 days. (b) Goods cost $\frac{292}{365} = 0.8$ a day. Twenty more days free $16$. It happens once: the next year there is no further gain.

**P2.** (a) You save 20 by paying 980 twenty days earlier. (b) The rate for 20 days is $\frac{20}{980} = 2.04$ percent. There are $18.25$ such periods in a year: $1.0204^{18.25} - 1 = 45$ percent. (c) Take the discount, even if you have to borrow. A firm that does not is telling you that no bank will lend to it.

**P3.** (a) With sales $S$ now and $S(1 + g)$ next year, profit is $0.06\,S(1 + g)$ and the extra working capital is $0.222\,S g$. Setting them equal: $0.06 = g\,(0.222 - 0.06)$. (b) $\frac{0.06}{0.162} = 37$ percent. An order that adds 50 percent is too much. (c) $\frac{0.06}{0.088} = 68$ percent. Shortening the cycle does more for growth than any likely rise in the margin.

</details>

## Flashback

**From [1.3](01-03-profit-is-not-cash.md):** A firm's profit is 50 and its depreciation 10. Stock rose by 30, and customers owe 25 more. It owes suppliers 5 more. Find cash from operations, and say in one sentence what is going on.

<details>
<summary>Solution</summary>

$50 + 10 - 30 - 25 + 5 = 10$. The firm is profitable, and nearly all of the profit is stuck in goods and unpaid invoices.

</details>

## Connections

- **Backward:** This is the turnover lever of [2.1](02-01-return-on-capital.md), one item at a time.
- **Forward:** [3.6](03-06-the-cash-that-a-project-adds.md) charges a new project for the working capital that it needs, and gives it back at the end.
- **Sideways:** Stock equals flow times waiting time. This is Little's law, which rules queues of every kind ([`operations-research` 4.1](../../operations-research/lessons/04-01-poisson-arrivals-littles-law.md)). How much stock to hold is the subject of [`operations-research` 4.4](../../operations-research/lessons/04-04-inventory-eoq-newsvendor.md).
