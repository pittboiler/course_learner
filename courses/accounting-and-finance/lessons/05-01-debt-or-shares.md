# Accounting & Corporate Finance · Lesson 5.1: Debt or shares?

> ⏱ ~15 min · Module 5: Paying for it · Builds on: [2.1 Return on capital](02-01-return-on-capital.md), [4.2 The price of risk](04-02-the-price-of-risk.md), [4.3 What capital costs](04-03-what-capital-costs.md) · Unlocks: [5.2 How much debt?](05-02-how-much-debt.md), [6.4 Buying with borrowed money](06-04-buying-with-borrowed-money.md)

## Why this matters

A firm is worth 1,000. It has never borrowed. A banker calls: "You are leaving money on the table. Debt costs 5 percent and your owners want 10. Swap half of the shares for debt, and profit per share will jump by half." The sum is correct. In an average year profit per share does go from $1.00$ to $1.50$. And yet nobody has become a cent richer. In 1958 Franco Modigliani and Merton Miller explained why, and it is still the first thing to think of when somebody offers you a clever way to pay for a business.

## The idea

A pizza does not get bigger when you cut it into eight pieces and not four.

A firm's business produces a stream of money. Debt and shares are ways to cut it. The lenders take a slice that is thin and safe. What remains for the owners is thicker for each dollar that they have left in, and more shaky. They earn more on average *because* they now carry more risk. The two go together, and neither is a gift.

You could object: "But I like the shaky slice." Fine. You did not need the firm for that. You can borrow by yourself and buy its shares with the money. Whatever mix a firm chooses, its owners can add debt at home or undo it by holding some of the firm's bonds. A thing that everybody can do in the kitchen is not worth paying for.

So the value of a firm depends on what its business earns. How the paper is cut matters only through the side effects: tax, trouble and temptation. Those come in [5.2](05-02-how-much-debt.md).

## The formal version

[**Modigliani–Miller**](../reference.md#modigliani-miller) (no tax, no cost of failure, everyone can borrow alike):

$$V_{\text{with debt}} = V_{\text{without}},\qquad \boxed{\ r_E = r_A + (r_A - r_D)\,\frac DE\ }$$

Here $r_A$ is the return on the business itself, and $r_D$ and $r_E$ are the returns on debt and equity. *In words:* the owners' return rises with debt by just enough to pay for their extra risk.

So the average cost of money, $\frac EV r_E + \frac DV r_D$, stays at $r_A$ whatever the mix.

The same holds for beta. If the debt is nearly riskless,

$$\beta_E = \beta_A\Big(1 + \frac DE\Big).$$

This is the [**levered beta**](../reference.md#levered-beta). To compare firms with different debts, first *unlever*: divide by $1 + D/E$. Then relever to the mix that you want.

## Picture

![Profit per share against operating profit. Without debt the line runs from 0 through 1.00 at 100. With half debt it is twice as steep, starts at minus 0.50, and crosses the first line at an operating profit of 50.](assets/05-01-fig1.svg)

## Worked examples

**Example 1: test the banker.** The firm has 100 shares at 10. Operating profit is 60, 100 or 140, each equally likely, and all of it goes to the owners. There is no tax.

*Plan:* borrow 500 at 5 percent and buy back 50 shares. Interest is 25.

| Operating profit | 60 | 100 | 140 | Average |
|---|---|---|---|---|
| No debt: per share | 0.60 | 1.00 | 1.40 | 1.00 |
| Return on 10 | 6% | 10% | 14% | **10%** |
| Half debt: $\frac{\text{profit} - 25}{50}$ | 0.70 | 1.50 | 2.30 | 1.50 |
| Return on 10 | 7% | 15% | 23% | **15%** |

Formula: $10 + (10 - 5)\times\frac{500}{500} = 15$. It fits.

The average went up by half. The spread doubled, from 8 points to 16. If a share stays at 10 it pays exactly the fair price for the new risk. The lines cross at an operating profit of 50. Below that, debt hurts.

*Now do it at home.* You own 100 dollars of shares in the firm without debt. Borrow another 100 at 5 percent and buy 100 more. In the three cases you get $12 - 5 = 7$, $20 - 5 = 15$ and $28 - 5 = 23$ on your own 100. The same numbers. The banker offers something that you already had.

**Example 2 (why you'd care): compare two airlines fairly.** Airline X has a beta of $1.8$ and as much debt as equity. Airline Y has a beta of $1.2$ and one dollar of debt for every three of equity. Whose *business* is riskier?

$$\beta_X = \frac{1.8}{1 + 1} = 0.9,\qquad \beta_Y = \frac{1.2}{1 + \frac13} = 0.9.$$

They fly the same skies. All of the difference is in how they are paid for.

You need this whenever you borrow a beta from other firms, as in [4.3](04-03-what-capital-costs.md). Take their betas, strip out their debt, average, and put in the debt of your own project.

It also cleans up a common boast. A fund that buys a firm, loads it with debt and then doubles its money may have shown skill at running firms. Or it may have run an ordinary business with a loan, in good years. [6.4](06-04-buying-with-borrowed-money.md) does the separation.

## Watch out

- **You might think** the theorem says that debt does not matter. It says *where to look* if it does. A plan that creates value must do it by way of tax, trouble, information or behavior. If the salesman's argument is "debt is cheaper", the answer is no.
- **You might think** the return on equity went up, so the owners gained. They were promised more for carrying more. The price of the share did not move.
- **You might think** all risk of the debt disappears for lenders. With much debt they share the bad outcomes. Then $r_D$ rises too, and $r_E$ rises less steeply.

## One-liner

> Borrowing does not change what a business earns, only who gets it when, so any gain must come from tax or from people behaving differently.

## Problems

**P1 (🟢)** A business earns 8 percent on average, and safe debt costs 5. There is no tax. (a) Find the owners' required return with $D/E = 0$, $0.5$ and 2. (b) Check for $D/E = 0.5$ that the average cost of money is 8.

**P2 (🟡)** A steel firm has a beta of $1.35$ and $D/E = 0.8$. You plan a steel project with $D/E = 0.25$. (a) Unlever and relever the beta. (b) With a safe rate of 5 and a premium of $4.4$, find the required return on the project's equity. (c) What would you have got by simply using $1.35$, and what would that lead to?

**P3 (🔴, optional)** Two firms run identical businesses that earn 100 a year on average. U has no debt and is worth 1,000. L has debt of 500 at 5 percent, and for some reason its shares are worth 550. You own 10 percent of L's shares. (a) What do you earn in a year with operating profit $X$? (b) Sell them, borrow 50 at 5 percent, and buy 10 percent of U. What do you earn now? How much money is left over? (c) What will many such trades do to the two prices?

<details>
<summary>Solutions</summary>

**P1.** (a) 8, $8 + 3\times0.5 = 9.5$, and $8 + 3\times2 = 14$ percent. (b) Equity is two thirds: $\frac23\times9.5 + \frac13\times5 = 8$.

**P2.** (a) $\frac{1.35}{1.8} = 0.75$, and $0.75\times1.25 = 0.94$. (b) $5 + 0.94\times4.4 = 9.1$ percent. (c) $5 + 1.35\times4.4 = 10.9$ percent. You would demand payment for debt that you do not have, and turn down good projects.

**P3.** (a) $0.1\,(X - 25) = 0.1X - 2.5$. (b) You sell for 55 and borrow 50, which makes 105. Ten percent of U costs 100. You earn $0.1X - 2.5$, exactly as before, and have 5 left over. (c) Everybody sells L and buys U until both firms are worth the same: 1,000, if U was priced rightly. This is the original proof.

</details>

## Flashback

**From [4.4](04-04-do-prices-know.md):** A firm announces that it will swap shares for debt. Its share rises by 3 percent while the market stands still. Under Modigliani–Miller nothing should happen. Give one explanation that does not make buyers foolish.

<details>
<summary>Solution</summary>

News. By taking on fixed payments, managers show that they expect enough cash. Or the firm will save tax. Both belong to the side effects.

</details>

## Connections

- **Backward:** The formula is the leverage formula of [2.1](02-01-return-on-capital.md), now with *required* returns in place of earned ones.
- **Forward:** [5.2](05-02-how-much-debt.md) adds the side effects one at a time.
- **Sideways:** The full proof, with the no-arbitrage argument, is in [`economics-of-debt` 2.1](../../economics-of-debt/lessons/02-01-modigliani-miller.md).
