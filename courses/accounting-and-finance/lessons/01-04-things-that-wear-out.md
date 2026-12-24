# Accounting & Corporate Finance · Lesson 1.4: Things that wear out

> ⏱ ~15 min · Module 1: Keeping the books · Builds on: [1.2 Profit](01-02-profit.md), [1.3 Profit is not cash](01-03-profit-is-not-cash.md) · Unlocks: [1.5 Three statements, one story](01-05-three-statements-one-story.md), [2.5 What the books leave out](02-05-what-the-books-leave-out.md), [3.6 The cash that a project adds](03-06-the-cash-that-a-project-adds.md)

## Why this matters

In January 2023 Alphabet, which owns Google, decided that its servers would last six years and not four. Nobody touched a server. Yet the year's costs fell by $3.9$ billion dollars. Two years later Amazon went the other way for some of its machines and cut their life from six years to five. That pushed its profit down. The computers of the two firms are much alike. What is going on is a guess about the future, and profits hang on it.

## The idea

A cart costs 9,000. Is that a cost of January? If you count it all at once, January looks terrible and the next 59 months look wonderful. Neither is true. The cart helps to earn money in every month, so each month should carry its share.

So there are two ways to treat money that you spend.

- **Expense it:** it is used up now. It hits profit today.
- **Capitalize it:** it buys something that lasts. It goes on the balance sheet as an asset, and profit pays for it slowly.

Wages for the person who pours the coffee: expense. The cart: capitalize. In the middle is a gray zone. The mechanic who *repairs* the cart? The programmer who writes next year's ordering app?

Whoever draws the line has power over profit. Capitalizing a cost does not make it go away. It makes it go *later*.

## The formal version

With cost $C$, scrap value $S$ and a life of $n$ years, straight-line [**depreciation**](../reference.md#depreciation) per year is

$$\boxed{\ \frac{C - S}{n}\ }$$

After $t$ years the [**book value**](../reference.md#book-value) is $C - t\,\frac{C - S}{n}$. *In words:* spread what you will lose evenly over the years of use.

If the estimate changes, nobody goes back. The *remaining* book value is spread over the *remaining* years.

The same idea for a patent or software is called *amortization*. If an asset turns out to be worth less than its book value, the difference is taken off at once. That is an [**impairment**](../reference.md#impairment) or write-down.

| | Expense now | Capitalize |
|---|---|---|
| Profit this year | lower | higher |
| Profit later | higher | lower |
| Assets | lower | higher |
| Total cash spent | same | same |
| Where the cash shows | operations | investing |

[**The last row**](../reference.md#capitalize-or-expense) is easy to miss. The same payment moves out of "operations" when it is capitalized. So cash from operations looks better too. Only free cash flow stays the same.

## Picture

![Book value of a machine bought for 12,000. It falls by 2,000 a year. After two years the life is stretched from five to eight years and the line falls by 1,000 a year.](assets/01-04-fig1.svg)

## Worked examples

**Example 1: change the guess.** A machine costs 12,000, lasts 5 years and can then be sold for 2,000. Depreciation: $\frac{12{,}000 - 2{,}000}{5} = 2{,}000$ a year.

After two years its book value is $8{,}000$. Now the owner says that it will last eight years in all. Six are left. New depreciation: $\frac{8{,}000 - 2{,}000}{6} = 1{,}000$.

Yearly profit rises by $1{,}000$. The machine works just as before. In years 6 to 8 the firm will carry $1{,}000$ that it would not have had. Over the whole life the total is 10,000 either way.

Alphabet's change is this example with more zeros. Was it dishonest? Not at all, if the servers do last six years. The firm said so openly, with the amount. It is worth reading that note, and asking why Amazon looked at chips for artificial intelligence and shortened the life of some machines. If these chips are out of date in three years, some of the sector's profit has been counted too early.

**Example 2 (why you'd care): the rent that became an asset.** WorldCom rented lines from other phone companies. The rent was due whether anyone called or not. By 2001 the firm had rented far too many. That is a plain expense: the lines were used up, or wasted, month by month.

WorldCom moved $3.055$ billion of this rent to the balance sheet in 2001, as if it had built something. Before the correction, its profit before interest, tax and depreciation was $9.4$ billion. After it, $6.3$ billion. And the reported profit for the year turned into a loss.

An internal audit in 2002 asked a simple question: what are these assets? There were none. The firm filed for bankruptcy a month after the announcement.

The test is worth keeping: if a cost has been put on the balance sheet, you should be able to point at the thing.

## Watch out

- **You might think** depreciation measures the fall in market value. It does not try to. It spreads a cost. A new car loses far more in its first year than the books say, and a building may gain.
- **You might think** a fully depreciated machine is worthless. It may run for years. Profit then looks too good, because the cost of using it has vanished while the day of replacing it comes closer.
- **You might think** comparing two firms' profits is safe if they are in the same trade. Check the assumed lives first. An airline that writes its planes off over 15 years looks worse than one that takes 25.

## One-liner

> Capitalizing a cost does not avoid it, it sends the bill to next year's profit, so ask what the asset is and how long it will really last.

## Problems

**P1 (🟢)** A van costs 30,000, lasts six years and will be sold for 6,000. (a) Find yearly depreciation. (b) Find its book value after four years. (c) It is sold then for 11,000. What does the income statement show?

**P2 (🟡)** Two firms are twins. Each spends 60 a year on developing software that is useful for three years, and each earns 200 before that cost. A expenses it. B capitalizes it and spreads it over three years, starting in the year of spending. (a) Find both firms' profits in years 1, 2, 3 and 4. (b) Who has the higher cash flow? (c) In which year would you be fooled, and by whom?

**P3 (🔴, optional)** At the start of every year a firm buys one machine for 90, and each has a true life of three years. It uses straight lines, no scrap value. (a) In a steady state, what are depreciation, spending and the book value of all machines at the end of a year? (b) The firm now assumes a life of four and a half years for all new machines, but still replaces them after three. Why will this go wrong, and what will show it?

<details>
<summary>Solutions</summary>

**P1.** (a) $\frac{24{,}000}{6} = 4{,}000$. (b) $30{,}000 - 16{,}000 = 14{,}000$. (c) A loss on sale of 3,000. Depreciation had been too slow for this van.

**P2.** (a) A: 140 every year. B: expense 20, 40, 60, 60. Profit 180, 160, 140, 140. (b) They are equal: $200 - 60 = 140$. Only the label differs. In B's cash flow statement the 60 may stand under investing. (c) In years 1 and 2, by B. Its profit seems higher, and falling, for a business that never changed. After that the two are the same, for as long as spending does not grow.

**P3.** (a) Each year: depreciation $3\times30 = 90$, spending 90. At year-end the machines are worth $60 + 30 + 0 = 90$ on the books. (b) Depreciation per machine falls to 20, so profit goes up by up to 30 a year. But when a machine is scrapped after three years its book value is still 30. That loss has to be booked. What shows it: repeated "one-off" losses on scrapped equipment, and spending that stays above depreciation although the firm does not grow.

</details>

## Flashback

**From [1.3](01-03-profit-is-not-cash.md):** Net profit is 40, depreciation 12, stock fell by 8, customers owe 5 more, and the firm paid its suppliers down by 9. Find cash from operations.

<details>
<summary>Solution</summary>

$40 + 12 + 8 - 5 - 9 = 46$.

</details>

## Connections

- **Backward:** This is where the 150 a month for the cart in [1.2](01-02-profit.md) came from, and why it is added back in [1.3](01-03-profit-is-not-cash.md).
- **Forward:** [2.5](02-05-what-the-books-leave-out.md) asks why research and brands are expensed although they last. [3.6](03-06-the-cash-that-a-project-adds.md) uses depreciation for the one thing in which it really matters for value: tax.
- **Sideways:** Growth models carry the same line: capital next year is capital now, less wear, plus investment, as in [`macro-refresher` 2.4](../../macro-refresher/lessons/02-04-the-solow-model.md).
