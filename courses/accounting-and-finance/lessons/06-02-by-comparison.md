# Accounting & Corporate Finance · Lesson 6.2: By comparison

> ⏱ ~15 min · Module 6: What is it worth? · Builds on: [2.5 What the books leave out](02-05-what-the-books-leave-out.md), [3.4 Shares](03-04-shares.md), [6.1 Forecast and discount](06-01-forecast-and-discount.md) · Unlocks: [6.3 Buying a company](06-03-buying-a-company.md), [6.4 Buying with borrowed money](06-04-buying-with-borrowed-money.md)

## Why this matters

In 2017 WeWork rented office buildings, cut them into small desks, and lost 934 million dollars. In a document for lenders it also showed another figure: a *gain* of 233 million. This was its "community adjusted EBITDA". It left out interest, tax and wear, and pay in shares. That is common. It also left out the cost of opening buildings, of advertising, of design and of the head office. Anyone who puts a price on that number is paying for a firm that does not exist. Prices by comparison are quick, popular and useful. This lesson shows how to make them honest.

## The idea

What is your flat worth? You would not discount fifty years of rent. You would look at what the flat upstairs was sold for, and adjust for the balcony.

Firms can be priced in the same way. Find similar ones, divide each one's price by something like its profit, and apply the ratio to yours. It takes ten minutes. And it uses what a thousand other people think, and not just your own forecast.

There are two traps.

**Compare like with like.** One firm has debt and the other does not. If you compare the prices of their *shares*, you compare a house with the equity in a mortgaged house. Compare the whole business with the whole business's profit.

**A ratio is a hidden forecast.** It is not a law of nature that shops cost 12 times their profit. If the firm upstairs is expected to grow and yours is not, you do not deserve its ratio.

## The formal version

The [**enterprise value**](../reference.md#enterprise-value) is the price of the whole business:

$$\boxed{\ \text{EV} = \text{market value of shares} + \text{debt} - \text{spare cash}\ }$$

Match the top with the bottom.

| Price of | Divide by |
|---|---|
| the shares | net profit (that is $P/E$) |
| the whole business, EV | operating profit (EBIT), or EBITDA, or sales |

[**EBITDA**](../reference.md#ebitda) is operating profit before depreciation and amortization. *In words:* what the business brings in before anybody asks about interest, tax or worn-out machines.

Where does a [**multiple**](../reference.md#valuation-multiple) come from? From [6.1](06-01-forecast-and-discount.md), for a steadily growing firm with after-tax operating profit of next year at the bottom:

$$\frac{\text{EV}}{\text{NOPAT}} = \frac{1 - g/\text{ROIC}}{\text{WACC} - g}.$$

*In words:* a high multiple is earned by growth that is cheap to get, and by low risk.

## Picture

![WeWork in 2017: a net loss of 934 million dollars, adjusted EBITDA of minus 193 million and community adjusted EBITDA of plus 233 million.](assets/06-02-fig1.svg)

## Worked examples

**Example 1: which one is cheap?** Two chains of drugstores are twins. Each has an operating profit of 100. Tax is 25 percent. A has no debt. B owes 800 at 6 percent.

| | A | B |
|---|---|---|
| Market value of shares | 1,200 | 400 |
| Debt | 0 | 800 |
| **EV** | **1,200** | **1,200** |
| Interest | 0 | 48 |
| Net profit | 75 | 39 |
| **$P/E$** | **16** | **10.3** |
| **EV / operating profit** | **12** | **12** |

"B costs only 10 times its profit. A bargain!" No. The businesses are priced exactly alike. B's shares look cheap because they are risky ([5.1](05-01-debt-or-shares.md)).

This also works in the other direction. A firm with a mountain of cash that earns little looks *expensive* by $P/E$, because the price includes the cash and the profit hardly does.

Try it on Costco. In December 2026 its shares are worth 465 billion and its debt is 6. Spare cash is 8: the 21 of the last yearly accounts, less 13 paid out since as a special dividend. So EV is 463. Operating profit is $11.7$ billion, so the ratio is 40. With depreciation of $2.7$ added back, EV is 32 times EBITDA. We will ask in [6.6](06-06-one-company-from-start-to-finish.md) whether anything can justify that.

**Example 2 (why you'd care): three ways from a loss to a gain.** WeWork's year, in millions:

- Net loss: $-934$. This counts everything.
- "Adjusted EBITDA": $-193$. Without interest, tax, wear, and pay in shares.
- "Community adjusted EBITDA": $+233$. Also without the cost of new sites, sales and marketing, and the head office.

The last figure is a sensible one to know. It says that a building that is *already full* brings in more than it costs to run. That is the contribution margin of [2.2](02-02-fixed-costs-and-the-break-even-point.md).

The trouble starts with a multiple. Multiply 233 by 20 and you have $4.7$ billion. But a firm that opens hundreds of sites a year *has* to pay for opening sites. And whether the desks would fill up if the advertising stopped is exactly what nobody knew.

Two years later the firm tried to list its shares. Outsiders read the accounts, and the listing was called off. The price that had been talked about fell from 47 billion to less than 10 within months.

A simple test for any adjusted number: could the firm stop this cost tomorrow without harm to next year's sales? If not, put it back.

## Watch out

- **You might think** EBITDA is "like cash". A trucking firm must replace trucks. Two firms with the same EBITDA can be very different (P3).
- **You might think** the average multiple of an industry is neutral. If the whole industry is overpriced, a comparison will tell you that your firm is priced just like the others. In March 2000 that was true of nearly every internet firm.
- **You might think** you can choose the comparison last. Then you will choose the one that gives the answer you want. Write down the peers and the reasons first.

## One-liner

> A multiple is somebody else's forecast squeezed into one number, so check that the firms, the top and the bottom of the fraction all match.

## Problems

**P1 (🟢)** A firm has 50 million shares at 16 dollars, debt of 300 million and spare cash of 100 million. Its operating profit is 80 million and depreciation is 20 million. (a) Find EV. (b) Find EV/EBIT and EV/EBITDA. (c) Similar firms trade at 11 times EBIT. What would a share be worth at that multiple?

**P2 (🟡)** WACC is 9 percent. Find the ratio of EV to next year's NOPAT for (a) a firm that grows by 3 percent and earns 12 on new capital, (b) one that grows by 5 percent and earns 20, (c) one that grows by 2 percent and earns 6. (d) Someone values (a) with the multiple of (b), "because they are both in software". By how much do they overpay?

**P3 (🔴, optional)** Two firms each have an EBITDA of 100 and no growth. Their buyers use a multiple of 7 times EBITDA for both. P sells advice, and spends 20 a year on replacing equipment. Q runs trucks, and spends 80. In both, depreciation equals this spending. Tax is 25 percent and WACC is $8\frac13$ percent, so a perpetuity is worth 12 times its yearly payment. (a) Find NOPAT for each. (b) Find what each is worth. (c) Which one would a buyer who relies on EBITDA end up owning? What does that mean for buyers with a lot of debt?

<details>
<summary>Solutions</summary>

**P1.** (a) $800 + 300 - 100 = 1{,}000$ million. (b) $12.5$ and 10. (c) EV $= 880$, shares $880 - 300 + 100 = 680$, or $13.60$ each. A cut of 12 percent in EV takes 15 percent off the share.

**P2.** (a) $\frac{1 - 0.25}{0.06} = 12.5$. (b) $\frac{1 - 0.25}{0.04} = 18.75$. (c) $\frac{1 - \frac13}{0.07} = 9.5$. A firm that never grew would get $11.1$: this one grows and loses by it. (d) $\frac{18.75}{12.5} = 1.5$: by half.

**P3.** (a) P: $(100 - 20)\times0.75 = 60$. Q: $(100 - 80)\times0.75 = 15$. (b) 720 and 180. (c) They offer 700 for each. P's owners say no, or ask for a little more. Q's owners say yes at once. The buyer ends up with the trucks, for four times their worth. If the purchase was paid with debt that was also measured in EBITDA, the interest cannot be paid while the trucks are being replaced.

</details>

## Flashback

**From [6.1](06-01-forecast-and-discount.md):** Next year's NOPAT is 30, growth is 3 percent for ever, new capital earns 15 percent and WACC is 8. Find the value of the firm and its multiple of NOPAT.

<details>
<summary>Solution</summary>

$\frac{30\times0.8}{0.05} = 480$, or 16 times.

</details>

## Connections

- **Backward:** "Adjusted" figures were unmasked in [2.5](02-05-what-the-books-leave-out.md). The formula for the multiple is that of [6.1](06-01-forecast-and-discount.md), divided by profit.
- **Forward:** Buyers use multiples in [6.3](06-03-buying-a-company.md), and buyout funds hope to sell at a higher one in [6.4](06-04-buying-with-borrowed-money.md).
- **Sideways:** Q's story is adverse selection: whoever pays an average price gets the worse half, as in [`grad-micro` 5.1](../../grad-micro/lessons/05-01-adverse-selection-lemons.md).
