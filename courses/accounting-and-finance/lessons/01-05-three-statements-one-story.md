# Accounting & Corporate Finance · Lesson 1.5: Three statements, one story

> ⏱ ~15 min · Module 1: Keeping the books · Builds on: [1.1 What a firm owns and owes](01-01-what-a-firm-owns-and-owes.md), [1.2 Profit](01-02-profit.md), [1.3 Profit is not cash](01-03-profit-is-not-cash.md), [1.4 Things that wear out](01-04-things-that-wear-out.md) · Unlocks: [2.1 Return on capital](02-01-return-on-capital.md), [2.4 Cash tied up](02-04-cash-tied-up.md), [6.1 Forecast and discount](06-01-forecast-and-discount.md)

## Why this matters

A printing shop has had its best year. Sales are up, profit is 33, and the owner has taken a small dividend. Then the bank calls: there are 5 left in the account. A year ago there were 30. Has someone been stealing? To answer you do not need a detective. You need all three statements at once, because each of them shows a part that the others leave out. This is the lesson in which the pieces click together.

## The idea

Think of a bathtub. The balance sheet is the water level at the end of the day. The income statement and the cash flow statement say what ran in and out.

Two pipes connect them.

- **Profit runs into equity.** What the year earned, less what the owners took out, is added to the owners' claim.
- **Cash flow runs into cash.** The three parts of the cash flow statement add up to the change in the bank account.

Everything else on the balance sheet changes for a reason that you can also name: customers owe more, machines wore out, a loan was repaid. If you have listed all the reasons correctly, the two sides balance. If they do not, you have missed something, and the size of the gap often tells you what.

Because the statements hang together, you can also run them forward. Guess next year's sales, let the rest follow, and see how much money you will need *before* you need it.

## The formal version

Three links hold the statements together. For each period:

$$\boxed{\begin{aligned}\Delta\,\text{equity} &= \text{net profit} - \text{dividends} + \text{new shares}\\ \Delta\,\text{cash} &= \text{operations} + \text{investing} + \text{financing}\\ \Delta\,\text{machines} &= \text{capex} - \text{depreciation}\end{aligned}}$$

*In words:* each big item at the end of the year is the item at the start plus what flowed in and less what flowed out. Accountants call this [**articulation**](../reference.md#articulation).

To forecast, use the [**percent-of-sales**](../reference.md#percent-of-sales-forecast) method. Let costs, stock, money owed and machines grow with sales. Work out profit and what is kept. Then find the loan that makes the balance sheet balance. That loan is not a guess. It is the answer.

## Picture

![Profit of 33 less a dividend of 13 adds 20 to the owners' claim. Cash flow of minus 25 takes cash from 30 to 5. Both arrows end in the balance sheet at the end of the year.](assets/01-05-fig1.svg)

## Worked examples

**Example 1: the printing shop's year.** At the start (in thousands): cash 30, customers owe 30, stock 25, machines 100. Total 185. The shop owes suppliers 15 and the bank 60. Equity is 110.

During the year:

- sales 300, of which customers paid 290;
- paper bought for 130, of which 125 was paid, and 120 was used;
- wages and other costs 110, paid;
- a machine bought for 40, and wear of 20 on all machines;
- interest of 10 percent on the loan, tax of 25 percent of profit;
- loan repaid 10, dividend 13.

*Income statement.* $300 - 120 - 110 - 20 = 50$ of operating profit. Less interest 6 is 44. Less tax 11 is **33**.

*Cash flow.* Operations: $290 - 125 - 110 - 6 - 11 = 38$. Investing: $-40$. Financing: $-10 - 13 = -23$. Sum: $\mathbf{-25}$.

*Balance sheet at the end.*

| Has | | Owes | |
|---|---|---|---|
| Cash $30 - 25$ | 5 | Suppliers $15 + 130 - 125$ | 20 |
| Customers $30 + 300 - 290$ | 40 | Bank $60 - 10$ | 50 |
| Stock $25 + 130 - 120$ | 35 | Equity $110 + 33 - 13$ | 130 |
| Machines $100 + 40 - 20$ | 120 | | |
| **Total** | **200** | **Total** | **200** |

It balances. Nobody stole anything. The shop bought a machine, let customers wait, filled the shelves and paid the bank back, all in one year. Profit paid for some of that and the cash box for the rest.

**Example 2 (why you'd care): will next year be better?** The owner expects 20 percent more sales and thinks that growth will solve the problem. Run it forward.

Sales 360. Paper 144, wages 132, wear 24 (a fifth of last year's machines), interest 5 (10 percent of the loan). Before tax: 55. After tax: $41.25$. Pay the same dividend, 13, and equity becomes $158.25$.

Now the things that have to grow with sales: customers owe 48, stock 42, machines 144. Keep the last 5 of cash. Total assets 239. Suppliers will lend 24.

$$\text{loan needed} = 239 - 24 - 158.25 = 56.75.$$

The loan is 50 today. So after its *best year ever*, with profit up by a quarter, the shop has to borrow $6.75$ more. The owner should talk to the bank now, with this page in hand, and not in October.

How fast could it grow without a bigger loan? By about $14.5$ percent (P3).

## Watch out

- **You might think** a balance sheet that balances is right. It only shows that every event was entered twice. Enter a false sale twice and it balances beautifully.
- **You might think** profit goes into the cash box. It goes into *equity*. The money itself may already be a machine or a customer's promise.
- **You might think** retained earnings are a reserve to spend from. They are a record of profits that were kept. The shop has 20 more of them this year, and 25 less cash.

## One-liner

> Profit feeds equity, cash flow feeds cash, and the balance sheet checks that you have forgotten nothing.

## Problems

**P1 (🟢)** A firm starts with equity of 200, machines of 80 and cash of 20. In the year it earns 30, pays 12 in dividends, buys machines for 25 and books depreciation of 10. Operating cash is 35 and it borrows 5. Find equity, machines and cash at the end.

**P2 (🟡)** You are handed a balance sheet that is off: assets are 14 higher than claims. The bookkeeper recorded a customer's deposit of 14 as cash and nothing else. (a) What is missing? (b) Another time assets are 18 *lower* than claims, and a bill of 9 was paid. What probably happened?

**P3 (🔴, optional)** In Example 2 let sales grow by a rate $g$. Costs and the items that hang on sales grow with them, wear is a fifth of last year's machines, interest is 5, tax is a quarter and the dividend is 13. (a) Write the loan needed as a function of $g$. (b) Find the $g$ at which the loan stays at 50. (c) What could the owner change to grow faster without the bank?

<details>
<summary>Solutions</summary>

**P1.** Equity $200 + 30 - 12 = 218$. Machines $80 + 25 - 10 = 95$. Cash $20 + 35 - 25 + 5 - 12 = 23$.

**P2.** (a) The other half: the firm owes the customer goods or services, a liability of 14. (b) The payment was entered on the wrong side. Cash fell by 9, but the debt to the supplier was *raised* by 9 when it should have fallen by 9. The gap is twice the bill. A gap that is an even number, and half of which is a bill you know, points to this mistake.

**P3.** (a) Profit after tax: $0.75\,(300 - 120 - 110)(1 + g) - 0.75\times(24 + 5) = 52.5(1 + g) - 21.75 = 30.75 + 52.5g$. Equity: $130 + 30.75 + 52.5g - 13 = 147.75 + 52.5g$. Assets less suppliers: $5 + (40 + 35 + 120 - 20)(1 + g) = 180 + 175g$. Loan: $32.25 + 122.5g$. (Check: at $g = 0.2$ it is $56.75$.) (b) $32.25 + 122.5g = 50$ gives $g = 14.5$ percent. (c) Collect faster, hold less paper, pay suppliers later, use the machines for more shifts, or skip the dividend. Skipping it alone adds 13 and raises $g$ to 25 percent.

</details>

## Flashback

**From [1.4](01-04-things-that-wear-out.md):** A press costs 50, lasts four years and has a scrap value of 10. After two years the firm decides that it will last four more. Find the new yearly depreciation.

<details>
<summary>Solution</summary>

Book value after two years: $50 - 2\times10 = 30$. New: $\frac{30 - 10}{4} = 5$ a year, down from 10.

</details>

## Connections

- **Backward:** This puts [1.1](01-01-what-a-firm-owns-and-owes.md) to [1.4](01-04-things-that-wear-out.md) on one page.
- **Forward:** [2.1](02-01-return-on-capital.md) reads such a page for quality, [2.4](02-04-cash-tied-up.md) for speed, and [6.1](06-01-forecast-and-discount.md) runs it ten years forward to value the firm.
- **Sideways:** Stocks and flows that must agree are also the bookkeeping behind government debt: next year's debt is this year's plus interest less the surplus, as in [`economics-of-debt` 5.1](../../economics-of-debt/lessons/05-01-the-government-budget-constraint.md).
