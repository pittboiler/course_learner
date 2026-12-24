# Accounting & Corporate Finance · Lesson 4.3: What capital costs

> ⏱ ~15 min · Module 4: Risk · Builds on: [3.3 Bonds](03-03-bonds.md), [4.2 The price of risk](04-02-the-price-of-risk.md) · Unlocks: [5.2 How much debt?](05-02-how-much-debt.md), [6.1 Forecast and discount](06-01-forecast-and-discount.md)

## Why this matters

A firm has a bakery business and a software business. Its finance chief announces that every new project must earn 10 percent. It sounds strict and fair. A few years later the bakeries are run down and the firm has a pile of software projects that were not worth it. Nobody made an error in a spreadsheet. The single number did it. In surveys, many firms admit to working like this. This lesson shows how to build a discount rate from market data, and why there is no such thing as *the* discount rate of a firm.

## The idea

A firm's money comes from two groups. Lenders want interest. Owners want a return for their risk. A project that is as risky as the firm must satisfy both. So its hurdle is the average of the two, weighted by how much each has put in.

Three small points decide whether you get it right.

**Use market values.** What matters is what the owners could get by selling today, not what the books say was once paid in.

**Interest saves tax, so count it after tax.** Dividends do not save tax.

**The rate belongs to the project and not to the firm.** Suppose that a bank and a circus each look at the same bridge. The bridge does not know who is asking. Its risk is its own. The right rate is what investors want *for bridges*. You find it by looking at firms that own bridges.

## The formal version

With market values of equity $E$ and debt $D$, $V = E + D$, required return on equity $r_E$, interest rate on debt $r_D$ and tax rate $\tau$:

$$\boxed{\ \text{WACC} = \frac EV\,r_E + \frac DV\,r_D\,(1 - \tau)\ }$$

This is the [**weighted average cost of capital**](../reference.md#weighted-average-cost-of-capital). *In words:* what each dollar in the firm must earn so that both groups get what they came for.

The recipe:

1. $r_f$: the yield on long government bonds.
2. $\beta$: regress the share's monthly returns on the market's, over about five years.
3. Premium: see [4.2](04-02-the-price-of-risk.md). Then $r_E = r_f + \beta\times\text{premium}$.
4. $r_D$: the yield at which the firm could borrow long today, not the rate on its old loans.
5. Weights from market values, or from the mix that the firm aims for.

A single firm's beta is measured badly. Its standard error is often $0.2$ or more. An average over the firms of an industry is steadier, and that is usually the better guide.

## Picture

![Required return rises with a project's beta. A firm that uses one rate for everything turns down good safe projects, below the line on the left, and accepts bad risky ones on the right.](assets/04-03-fig1.svg)

## Worked examples

**Example 1: a firm of 1,000.** Its shares are worth 600 and its debt 400. Owners want $10.5$ percent. It borrows at 6. Tax is 25 percent.

$$\text{WACC} = 0.6\times10.5 + 0.4\times6\times0.75 = 6.3 + 1.8 = 8.1\text{ percent}.$$

Check the meaning. A project that costs 100 and earns $8.1$ after tax, for ever, pays 40 of debt its $1.8$ (after the tax saving) and leaves $6.3$ for 60 of equity. That is $10.5$ percent. Everyone is just satisfied. NPV is zero.

**Costco**, in December 2026: beta about $0.82$, safe rate 5, and this course's premium of $4.4$. Equity: $5 + 0.82\times4.4 = 8.6$ percent. The shares are worth 465 billion and debt is 6. So the weights are almost all equity, and WACC is about $8.5$ percent. (With the $1.05$ of the average retailer it would be $9.6$.) We need this in [6.6](06-06-one-company-from-start-to-finish.md).

How firm is that $8.5$? Move beta up by one tenth and it is 9. Take a premium of $6.5$ in place of $4.4$ and it is $10.2$. For a payment that grows by 4 percent for ever, a rate of $8.5$ gives a value of $\frac{100}{0.045} = 2{,}200$, and a rate of $9.5$ gives $1{,}800$. One point on the rate moves the value by a fifth. This is the softest number in finance.

**Example 2 (why you'd care): the bakery and the software.** Half of the firm is bakeries with a beta of $0.8$ and half is software with $1.4$. There is no debt. The firm's own beta is $1.1$, so its cost of capital is $5 + 1.1\times4.4 = 9.8$ percent. The chief uses it for everything.

| | Right rate | Project earns | Chief says | Should be |
|---|---|---|---|---|
| New ovens | $5 + 0.8\times4.4 = 8.5\%$ | 9.0% | no | **yes** |
| New app | $5 + 1.4\times4.4 = 11.2\%$ | 10.5% | yes | **no** |

Both decisions are wrong, and the mistakes point in one direction. Year after year the firm turns down safe projects that are good, and takes risky ones that are bad. As software grows, the firm's beta rises and the hurdle with it, so even more ovens are refused.

A study of American conglomerates found this pattern: divisions that were riskier than the firm's main business got more investment than they should.

## Watch out

- **You might think** equity is free because dividends can be skipped. It is the most expensive money that a firm has. The cost does not appear as a bill. It appears as a falling share price.
- **You might think** a firm that can borrow at 5 percent should take any project above 5. The bank lends at 5 because the owners stand in front of it and take the first loss. Their risk has a price too.
- **You might think** more debt lowers WACC because debt is cheaper. As debt goes up, so does the return that owners want. [5.1](05-01-debt-or-shares.md) shows that apart from tax the two cancel exactly.

## One-liner

> The discount rate is what investors could earn on something equally risky, so it belongs to the project and not to the firm that happens to own it.

## Problems

**P1 (🟢)** A firm has shares worth 300 and debt worth 100. Owners want 11 percent, the firm borrows at 6, tax is 25 percent. (a) Find WACC. (b) On its books, equity is 100. What WACC would someone get who used book values? What goes wrong then?

**P2 (🟡)** A chain of hotels (all equity, beta $1.2$) thinks about building student housing. Three listed firms that rent to students have betas of $0.5$, $0.7$ and $0.6$ and no debt. The safe rate is 5 and the premium $4.4$. (a) Find the hotel's cost of capital and the right rate for the housing. (b) The housing would earn 8 percent. Decide. (c) The chief says: "Our owners expect more than 10 percent." Answer.

**P3 (🔴, optional)** A chip maker (90 percent equity, beta $1.45$, borrows at 6) and a grocer (60 percent equity, beta $0.5$, borrows at $5.5$) both consider buying the same warehouses to rent out. Firms that own warehouses have 60 percent equity, a beta of $0.9$ and borrow at 6. Tax is 25 percent, safe rate 5, premium $4.4$. (a) Find all three WACCs. (b) The warehouses would earn 8 percent. What does each firm do if it uses its own rate? What should each do? (c) The same with $6.5$ percent.

<details>
<summary>Solutions</summary>

**P1.** (a) $0.75\times11 + 0.25\times4.5 = 9.4$ percent. (b) $0.5\times11 + 0.5\times4.5 = 7.75$ percent. It is too low, so the firm accepts projects that earn less than its owners could earn elsewhere.

**P2.** (a) Hotels: $5 + 1.2\times4.4 = 10.3$ percent. Housing: average beta $0.6$, so $7.6$ percent. (b) Build. It beats what investors get for such a risk. (c) They expect it for the risk of hotels. With some housing in it, the firm is safer and they will expect less. A project that earns 8 when $7.6$ is required makes them richer.

**P3.** (a) Chip maker: $0.9\times11.38 + 0.1\times4.5 = 10.7$ percent. Grocer: $0.6\times7.2 + 0.4\times4.125 = 6.0$. Warehouses: $0.6\times8.96 + 0.4\times4.5 = 7.2$. (b) The chip maker refuses and the grocer buys. Both should buy, as 8 is more than $7.2$. (c) The chip maker refuses, rightly, though for the wrong reason. The grocer buys and should not. Its cheap money comes from its safe shops, and the warehouses would use up that reputation.

</details>

## Flashback

**From [3.3](03-03-bonds.md):** A firm has old loans at 3 percent. Lenders now ask 7 for new ones. Which rate belongs in the WACC, and why?

<details>
<summary>Solution</summary>

Seven. It is what new money costs, and what the lenders could earn elsewhere now. The cheap old loan is a gift from the past: the old loans are now worth less than their face value, and that gain belongs to the owners whatever the firm builds.

</details>

## Connections

- **Backward:** The cost of equity is [4.2](04-02-the-price-of-risk.md) and the cost of debt is the yield of [3.3](03-03-bonds.md).
- **Forward:** [5.1](05-01-debt-or-shares.md) and [5.2](05-02-how-much-debt.md) ask whether the mix itself can lower the average. [6.1](06-01-forecast-and-discount.md) divides by this number.
- **Sideways:** When the cost of capital rises, firms invest less. In a model of the whole economy that is the slope of the IS curve ([`macro-refresher` 4.3](../../macro-refresher/lessons/04-03-the-is-curve.md)).
