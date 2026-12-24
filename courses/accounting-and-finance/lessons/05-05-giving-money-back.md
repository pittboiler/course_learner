# Accounting & Corporate Finance · Lesson 5.5: Giving money back

> ⏱ ~15 min · Module 5: Paying for it · Builds on: [3.4 Shares](03-04-shares.md), [5.1 Debt or shares?](05-01-debt-or-shares.md), [5.2 How much debt?](05-02-how-much-debt.md) · Unlocks: [5.6 Who runs the firm?](05-06-who-runs-the-firm.md), [6.6 One company from start to finish](06-06-one-company-from-start-to-finish.md)

## Why this matters

Since the start of its 2013 business year Apple has spent 903 billion dollars on buying its own shares. In December 2026 only about fifteen firms in the world were worth more than that. In the same years its profit has grown $3.6$ times. Its profit *per share* has grown $6.3$ times. Some call this the greatest gift ever made to shareholders. Others call it a trick that lifts a number while nothing is built. Both miss the point, and an example with a hundred shares is enough to see it.

## The idea

A firm has more cash than good projects. It should give the cash to its owners. There are two ways.

**A dividend:** everybody gets the same per share.

**A buyback:** the firm offers to buy shares at the market price. Some owners sell. The others own a larger part of what is left.

At a fair price both ways do the same thing. Cash leaves the firm. The firm is worth less by that amount. Each owner has the same wealth as before, partly in cash and partly in shares.

"But a buyback raises the profit per share!" Yes: there are fewer shares. The firm has also given away cash that earned something. It is a smaller firm, cut into fewer pieces. The piece is worth what it was worth before.

So what does matter? Three things. Whether the money had a better use inside. Whether the price paid was fair. And what the payment tells people who know less than the managers.

## The formal version

A firm is worth $V$, has $n$ shares, and pays out $C$.

| | Dividend | Buyback at the price $P = V/n$ |
|---|---|---|
| Shares after | $n$ | $n - \frac CP$ |
| Price after | $\frac{V - C}{n}$ | $\frac Vn$, unchanged |
| An owner of one share has | $\frac{V - C}{n} + \frac Cn = \frac Vn$ | $\frac Vn$ |

$$\boxed{\ \text{at a fair price, }\ \frac{V - C}{n - C/P} = \frac{V - C}{n\,(1 - C/V)} = \frac Vn\ }$$

*In words:* [**payout irrelevance**](../reference.md#payout-irrelevance). Handing out cash changes the form of the owners' wealth and not the amount.

If the firm buys at a price that differs from true value, wealth moves between owners. Bought too cheaply, those who stay gain from those who sell. Bought too dearly, the other way round.

[**Earnings per share**](../reference.md#earnings-per-share) are profit divided by shares. A [**buyback**](../reference.md#buyback) raises them whenever the profit falls by a smaller percentage than the number of shares does.

## Picture

![Apple from 2013 to 2026, with 2013 set to 1. Profit rises to 3.6. The number of shares falls to 0.56. Profit per share rises to 6.3.](assets/05-05-fig1.svg)

## Worked examples

**Example 1: the same firm, two ways.** A firm has a business worth 900 and spare cash of 100. It has 100 shares, so each is worth 10. The business earns 90 a year.

*Dividend:* each share gets 1. The firm is worth 900, a share 9. An owner of ten shares has 90 in shares and 10 in cash: 100.

*Buyback:* the firm buys 10 shares at 10. It is worth 900, with 90 shares: 10 each. An owner of ten who sells one has 90 in shares and 10 in cash. An owner who sells none has 100 in shares. Always 100.

And profit per share? With the dividend it is $\frac{90}{100} = 0.90$. With the buyback $\frac{90}{90} = 1.00$. It is 11 percent higher and nobody is richer. The price-earnings ratio is 10 in both cases, because $\frac{9}{0.9} = \frac{10}{1}$.

Now read the picture again. Apple's profit per share grew $6.3$ times: $3.6$ times from the business, and $\frac{1}{0.564} = 1.77$ times from having fewer shares. The second part is not free. It cost 903 billion. If the firm had paid the same money as dividends, each share would show less profit and its owner would have a great deal of cash.

**Example 2 (why you'd care): at the wrong price.** The firm of Example 1 is truly worth 10 a share, but trades at 8. It spends its 100 on $12.5$ shares. What remains is worth 900, on $87.5$ shares: $10.29$ each. Those who stayed gain $0.29$. Those who sold gave up 2 on each share. In sum: $87.5\times0.286 = 25$ and $12.5\times2 = 25$. Nothing was created. It moved.

If the share trades at $12.50$, the firm gets only 8 shares. What remains is $\frac{900}{92} = 9.78$. Now the loyal owners have paid for those who left.

So a buyback is a bet by the firm on its own share, with the loyal owners' money. Do firms make this bet well? Taken together, they buy most when prices and profits are high. American firms of the S&P 500 spent a record 825 billion in the first nine months of 2026. They buy least in a crash, when shares are cheap and cash is scarce.

**What the payment says.** Managers hate to cut a dividend. So they raise it only when they think it will last. Investors know that. When a firm starts to pay, its share tends to rise. When it stops, it falls by more. The other way round, when an established American firm announces the sale of *new* shares, its price drops by 2 to 3 percent on average. Buyers ask themselves why it is selling now.

## Watch out

- **You might think** a dividend is income on top of the share. On the day on which it is paid out, the price falls by about as much.
- **You might think** buybacks starve investment. Sometimes: a chief whose bonus hangs on profit per share may cut research to pay for them. But the money does not vanish. The sellers put it into something else, often into younger firms. The question is whether *this* firm had projects with a positive NPV that it left undone ([3.5](03-05-should-we-do-it.md)).
- **You might think** "money returned to owners" is what the headline says. Subtract the shares that were newly handed to staff ([2.5](02-05-what-the-books-leave-out.md)).

## One-liner

> A payout moves the owners' money from one pocket to the other, and it matters only through what else the firm could have done, the price it paid, and what the move gives away.

## Problems

**P1 (🟢)** A firm is worth $2{,}000$, of which 200 is spare cash. It has 50 shares and earns 120 a year (the cash earns nothing). (a) It pays the 200 as a dividend. Find the price after, and an owner's wealth per share. (b) It buys back shares at 40. Find the number left and the price. (c) Find profit per share and the price-earnings ratio, before and after the buyback.

**P2 (🟡)** A chief gets a bonus if profit per share grows by 25 percent within five years. The firm's profit is flat. (a) By how much does profit per share grow if 5 percent of the shares are bought back every year? (b) Did the owners gain? (c) Write a better condition for the bonus.

**P3 (🔴, optional)** You own 100 shares worth 40 each. You bought them at 25. The firm hands out the equivalent of 4 a share. Tax on dividends and on gains is 20 percent. (a) What tax do you pay on a dividend? (b) With a buyback you sell just enough to get the same 400 in cash. What tax do you pay? (c) What would an owner pay who does not want cash and sells nothing? (d) Taken together, large American firms pay out more through buybacks than through dividends. How much of this can your answers explain, and what would you expect if gains were taxed each year?

<details>
<summary>Solutions</summary>

**P1.** (a) $\frac{1{,}800}{50} = 36$, plus 4 in cash: 40. (b) 5 shares are bought, 45 are left, $\frac{1{,}800}{45} = 40$. (c) Before: $\frac{120}{50} = 2.40$ and $\frac{40}{2.40} = 16.7$. After: $\frac{120}{45} = 2.67$ and 15. The ratio falls because the cash, which earned nothing, is gone.

**P2.** (a) $\frac{1}{0.95^5} = 1.29$, so 29 percent. (b) Not from the buybacks. At fair prices they create nothing. (c) For example: reward the return on *all* capital used ([2.1](02-01-return-on-capital.md)), or the total return to owners compared with similar firms, dividends included.

**P3.** (a) 80. (b) You sell 10 shares, with a gain of 15 each: 150. Tax 30. (c) Nothing now. The tax waits until they sell. (d) A good part. A buyback taxes only the gain, and only those who choose to sell. It is also easier to stop than a dividend. If gains were taxed every year, sold or not, the tax reason would vanish. (Since 2023 American firms pay a tax of 1 percent on buybacks, which offsets a little of it.)

</details>

## Flashback

**From [5.2](05-02-how-much-debt.md):** A firm borrows 400 for good to buy back shares. Tax is 25 percent and trouble is very unlikely. By about how much does its total value change?

<details>
<summary>Solution</summary>

By the tax shield: $0.25\times400 = 100$. This gain is due to the debt, not to the buyback.

</details>

## Connections

- **Backward:** This is the pizza of [5.1](05-01-debt-or-shares.md) again: wealth is not created by moving it around.
- **Forward:** [5.6](05-06-who-runs-the-firm.md) asks why a chief might prefer to *keep* the cash.
- **Sideways:** A government that cuts taxes now and raises them later may change as little as a dividend does. That argument is in [`macro-refresher` 2.2](../../macro-refresher/lessons/02-02-consumption-and-saving-in-two-periods.md).
