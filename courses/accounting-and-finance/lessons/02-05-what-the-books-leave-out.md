# Accounting & Corporate Finance · Lesson 2.5: What the books leave out

> ⏱ ~15 min · Module 2: Reading a company · Builds on: [1.4 Things that wear out](01-04-things-that-wear-out.md), [2.1 Return on capital](02-01-return-on-capital.md) · Unlocks: [2.6 When the numbers lie](02-06-when-the-numbers-lie.md), [6.2 By comparison](06-02-by-comparison.md), [6.6 One company from start to finish](06-06-one-company-from-start-to-finish.md)

## Why this matters

In December 2026 all the shares of Coca-Cola together were worth about 403 billion dollars. On its own books, the owners' part of the firm was 32 billion. Where is the rest? A good deal of it is a name and a red label, built up since 1886. The balance sheet has a line for trademarks. It says $12.5$ billion, and it holds only brands that the firm *bought from others*. The one that everybody on earth knows was made at home. It is not there.

## The idea

Accountants want numbers that can be checked. That is a good rule, and it has a price: things that are valuable and hard to check get left out. Three gaps matter most.

**Things that the firm made itself.** A dollar spent on a machine is an asset. A dollar spent on research, training or advertising is a cost of the year, however long it works. The reason is caution. Who could say what a half-finished drug is worth? But the result is that a laboratory looks like a loss and a truck like wealth. (That is the American rule. The international rules put some late-stage development on the balance sheet, and both make exceptions for software.)

**Promises to pay.** An airline that rents its planes for ten years owes ten years of rent. Until 2019 most such promises stood in the small print. The head of the international rule-setters used to joke that he hoped to fly, one day, on a plane that was really on an airline's balance sheet.

**Pay without cash.** A firm that pays its engineers in shares spends no cash. Someone does pay, though: the other owners, who end up with a smaller part of the firm.

You can repair each of these roughly. A rough repair beats a precise omission.

## The formal version

**Research as an asset.** Suppose that research works for $n$ years. Then treat it like a machine. To [**capitalize research**](../reference.md#capitalizing-research):

$$\text{adjusted profit} = \text{profit} + \text{this year's research} - \text{wear of past research}$$

and add the part that is not yet worn out to assets and to equity.

**Leases.** Since 2019 (when both the American and the international rules changed) a lease of more than a year appears as an asset and a liability, at about the value today of the payments. [3.1](03-01-money-later.md) teaches how to find that value.

**Share-based pay.** Treat it as what it is, a wage:

$$\boxed{\ \text{true cost of staff} = \text{cash wages} + \text{value of shares handed out}\ }$$

It *is* an expense in net profit. But many firms show an [**adjusted**](../reference.md#adjusted-earnings) profit that leaves it out, and the cash flow statement adds it back ([1.3](01-03-profit-is-not-cash.md)).

*In words:* put back what lasts, put in what is owed, and do not let a payment vanish because it was made in paper.

## Picture

![Coca-Cola: 105 billion of assets on the books, 32 billion of which is the owners' part, against 403 billion for all the shares on the market.](assets/02-05-fig1.svg)

## Worked examples

**Example 1: is this drug firm really so good?** It has spent 100 a year on research for many years, and always expensed it. Profit is 120, equity 400. Return on equity: 30 percent. Marvelous.

Now suppose that research works for five years and wears out evenly, starting the year after it is spent. What is still in use at the end of this year?

$$100\,(1 + 0.8 + 0.6 + 0.4 + 0.2) = 300.$$

This year's wear is five slices of 20, which makes 100. New research is also 100. So adjusted profit is $120 + 100 - 100 = 120$, as before. But equity is $400 + 300 = 700$.

Return on equity: $\frac{120}{700} = 17$ percent. Good, not marvelous. The firm was never earning 30 percent on what its owners had put in. Part of what they put in was missing from the bottom of the fraction.

Note *when* profit does not change: when research spending is steady. If it is growing, wear lags behind and the reported profit is too *low*. A young firm that doubles its research every year can look like a disaster and be a bargain. Or a disaster.

**Example 2 (why you'd care): the invisible wage at Meta.** In 2025 Meta gave its staff shares worth $20.4$ billion. Its net profit was $60.5$ billion, and that is after counting those shares as a cost. So far, honest.

But look at the cash. Cash from operations does not feel the $20.4$ billion at all. In the same year Meta spent $26.2$ billion on buying back its own shares. A headline would call this money returned to the owners. Most of it only soaked up the shares that had been handed to staff. What the owners got *from the buyback*, on balance, was closer to 6 billion than to 26. (They also got $5.3$ billion in dividends.) And Meta paid another $18.4$ billion in cash for the taxes on its staff's shares. That does not appear under operations either.

So when you see "free cash flow" at a firm that pays in shares, subtract the share-based pay. If the firm stopped handing out paper, it would have to pay in money.

## Watch out

- **You might think** the gap between market value and book value *is* the value of the brand. It is everything that the books miss, plus every hope of the buyers, and perhaps their folly. At Coca-Cola it also includes bottling contracts and habits formed over a century.
- **You might think** the rules are foolish. If firms could put their own brands on the balance sheet at their own estimate, imagine WorldCom ([1.4](01-04-things-that-wear-out.md)) with a free hand. Leaving things out is the price of being able to believe the rest.
- **You might think** "adjusted" means "corrected". The firm chooses the adjustments. They nearly always go one way.

## One-liner

> The books record what can be checked, so before you compare two firms, put back the things that last, the promises and the pay that they leave out.

## Problems

**P1 (🟢)** A software firm spends 60 a year on development, steady for years, and counts it all as a cost at once. It works for three years, wearing out evenly from the year after it is spent. Profit is 40 and equity is 80. (a) Find the unworn development at the end of the year. (b) Find return on equity before and after the repair.

**P2 (🟡)** Two airlines each fly ten planes. X bought them with a loan: assets 1,000, debt 800, equity 200. Y rents them, and under the old rules showed assets 200, debt 0, equity 200. Its lease payments are worth 700 today. (a) Compare assets to equity for both, as reported under the old rules. (b) Repair Y. (c) Bankers knew about leases long before 2019. What, then, did the new rule change?

**P3 (🔴, optional)** A start-up reports a loss of 10 million and an "adjusted profit" of 25 million. The difference is 35 million of share-based pay. It has 100 million shares at a price of 20. (a) What part of the firm do staff receive in a year? (b) If this goes on for five years with the same count of shares handed out each year, what part of the firm does an owner of 1 percent have at the end? (c) The founder says "it costs no cash". Answer in two sentences.

<details>
<summary>Solutions</summary>

**P1.** (a) $60\,(1 + \frac23 + \frac13) = 120$. (b) Before: $\frac{40}{80} = 50$ percent. After: profit is still 40, because spending equals wear. $\frac{40}{200} = 20$ percent.

**P2.** (a) X: 5. Y: 1. (b) Assets 900, lease debt 700, equity 200: ratio $4.5$. The two are nearly the same firm. (c) It put the number where anyone can see it, computed by one rule. Before, each reader had to guess it from the notes, and some contracts with lenders were written on the reported debt only. It changed what was easy to know, and very little about the airlines.

**P3.** (a) 35 million buys $\frac{35}{20} = 1.75$ million shares, or $1.75$ percent of the 100 million that exist. (b) There are $100 + 5\times1.75 = 108.75$ million shares at the end. The owner has 1 million of them: $0.92$ percent. (c) The owners pay it, with a part of the firm. The firm could have sold those shares for 35 million in cash and paid wages with the money, and nobody would call *that* free.

</details>

## Flashback

**From [2.4](02-04-cash-tied-up.md):** A firm has sales of 730 a year and customers owe it 100. It speeds up collection to 30 days. How much cash comes in?

<details>
<summary>Solution</summary>

Now: 50 days, at 2 a day. After: $30\times2 = 60$. So 40 comes in, once.

</details>

## Connections

- **Backward:** The choice between expense and asset is the one of [1.4](01-04-things-that-wear-out.md). Here the rule makes it, not the manager.
- **Forward:** [6.2](06-02-by-comparison.md) deals with "adjusted" earnings in valuation, and [5.5](05-05-giving-money-back.md) with buybacks.
- **Sideways:** National accounts moved software, and then research, from cost to investment, and measured GDP went up. See what GDP counts in [`macro-refresher` 1.1](../../macro-refresher/lessons/01-01-gdp-three-ways.md).
