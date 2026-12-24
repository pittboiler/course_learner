# Accounting & Corporate Finance · Lesson 5.2: How much debt?

> ⏱ ~15 min · Module 5: Paying for it · Builds on: [2.2 Fixed costs and the break-even point](02-02-fixed-costs-and-the-break-even-point.md), [3.3 Bonds](03-03-bonds.md), [5.1 Debt or shares?](05-01-debt-or-shares.md) · Unlocks: [5.5 Giving money back](05-05-giving-money-back.md), [6.4 Buying with borrowed money](06-04-buying-with-borrowed-money.md)

## Why this matters

In April 2013 Apple had 145 billion dollars in cash and securities. That month it borrowed 17 billion, in one of the largest bond sales that any firm had ever made. Why would the richest firm on earth take out a loan? Most of its cash sat in foreign subsidiaries. To bring it home, Apple would have had to pay American tax on it. Borrowing was cheaper. So tax can move billions of debt. But if debt saves tax, why does any firm have *little* of it? This lesson weighs one against the other.

## The idea

[5.1](05-01-debt-or-shares.md) said that cutting the pizza differently does not make it bigger. But suppose that there is a third guest at the table: the state. It takes a slice of profit, and it counts interest as a cost. So every dollar paid as interest is a dollar on which the state gets nothing. Debt makes the state's slice smaller. The rest goes to lenders and owners together.

Then why not borrow until the state gets nothing?

Because debt has a date. A dividend can be skipped. Interest cannot. A firm that cannot pay loses more than its lawyers' fees. Customers stop buying a car whose maker may be gone in two years. Good staff leave first. Suppliers want cash. And managers with their backs to the wall do strange things: they sell a good machine to get through the month, or bet what is left on a long shot. All this can start long *before* the first missed payment.

So the best amount of debt is where one more dollar saves as much tax as it adds in expected trouble. That point is different for a water company and for a laboratory.

## The formal version

If a firm keeps a debt of $D$ for ever, it saves $\tau r_D D$ of tax each year. Discounted at $r_D$, this [**interest tax shield**](../reference.md#interest-tax-shield) is worth $\tau D$. So

$$\boxed{\ V = V_{\text{no debt}} + \tau D - \text{expected cost of distress}\ }$$

*In words:* the value of the business, plus the tax you save, minus the chance of trouble times what trouble costs. This is the [**trade-off theory**](../reference.md#trade-off-theory).

Lenders look at two ratios. The first is [**interest coverage**](../reference.md#interest-coverage).

$$\text{interest coverage} = \frac{\text{operating profit}}{\text{interest}},$$

$$\text{leverage} = \frac{\text{debt}}{\text{operating profit before depreciation}}.$$

*In words:* how many times could you pay the interest, and how many years of raw profit do you owe? A rating agency turns such ratios, and judgment, into letters from AAA to D.

| Borrow more if | Borrow less if |
|---|---|
| profits are steady | profits jump about |
| assets can be sold (planes, buildings) | the value is in people and ideas |
| there is a lot of profit to shield from tax | there is little profit |
| few good projects are left | the best projects are still ahead |

## Picture

![What debt adds to a firm worth 1,000. The tax saved rises in a straight line. After subtracting the expected cost of trouble, the best point is a debt of 400, where it adds 85. At 800 it adds only 20.](assets/05-02-fig1.svg)

## Worked examples

**Example 1: find the best amount.** A firm is worth $1{,}000$ without debt. Tax is 25 percent. If it gets into trouble, 300 of value is lost.

| Debt | Tax saved $0.25D$ | Chance of trouble | Expected cost | **Net** |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 200 | 50 | 1% | 3 | 47 |
| 400 | 100 | 5% | 15 | **85** |
| 600 | 150 | 25% | 75 | 75 |
| 800 | 200 | 60% | 180 | 20 |

The best of these five is 400. Note how flat the top is: at 600 you lose only 10. And notice the shape on the right. Too little debt costs a bit of tax. Too much can cost the firm.

Notice also what matters: the chance *times* the cost. A hotel that goes bankrupt keeps its building, its guests and its beds. New owners take over and hardly anyone notices. If a software firm goes bankrupt, its engineers are gone within a week. So the hotel can carry more debt at the *same* chance of trouble.

**Example 2 (why you'd care): why Apple borrowed.** The payment to owners was to be 17 billion. There were two ways.

- *Bring the money home.* American tax was 35 percent then, less what had been paid abroad. Suppose that 20 percent was still due. To hand out 17 it must bring in $\frac{17}{0.8} = 21$ and lose more than 4 billion for good.
- *Borrow it.* At about 2 percent, interest is $0.34$ billion a year, and it is deductible. The foreign money goes on earning interest as well.

Borrowing costs nearly nothing on balance and puts off a bill of 4 billion. Perhaps the law would change. In 2017 it did. Firms were charged a lower tax on the old foreign profits, brought home or not. After that Apple no longer needed this trick, and it began to run down its pile of cash.

The lesson is general. If a rich firm does something odd with debt, look for the tax.

There is more behind this. A firm's *own* tax is not all. Owners who receive a dividend pay tax again, and lenders pay tax on interest. Taking both into account shrinks the gain from debt, but in most countries it does not remove it.

## Watch out

- **You might think** each firm sits at its best point. Many very profitable firms have hardly any debt. One reason may be that managers prefer to use their own profits first, then debt, and new shares last. This is the [**pecking order**](../reference.md#pecking-order): outsiders suspect that a firm sells shares when they are overpriced.
- **You might think** bankruptcy destroys the firm. Often the lenders become the new owners and the planes go on flying. The *cost* of distress is only what gets lost on the way.
- **You might think** a high rating is always the goal. A AAA rating may just mean that the firm pays more tax than it needs to.

## One-liner

> Debt saves tax every year and threatens the firm in a bad one, so borrow up to where the last dollar saves as much as it endangers.

## Problems

**P1 (🟢)** A firm has an operating profit of 90, debt of 300 at 5 percent, and pays 25 percent tax. (a) Find the tax with and without the debt. (b) How much do lenders and owners get together in each case? (c) What is the tax shield worth if the debt stays for ever? (d) Find interest coverage.

**P2 (🟡)** Put these firms in order from most to least debt that they can sensibly carry, and give a reason for each: a biotech laboratory without sales, a water company, a fashion label, a firm that leases out standard shipping containers.

**P3 (🔴, optional)** A firm's assets will be worth 100 or 40 next year, equally likely. It owes 60. It has 10 in cash, included in these numbers, and is offered a bet that costs the 10 and pays 70 with a chance of one tenth. (a) Is the bet good for the firm as a whole? (b) What do owners expect with and without the bet? (Assume that the bet is independent of the assets.) (c) Who pays for it? Name the effect.

<details>
<summary>Solutions</summary>

**P1.** (a) Without: $22.5$. With interest of 15: $0.25\times75 = 18.75$. (b) Without: $67.5$. With: $71.25$. The difference of $3.75$ is the tax saved, $0.25\times15$. (c) $0.25\times300 = 75$. (d) $\frac{90}{15} = 6$.

**P2.** The water company: steady income and pipes that last. The container firm: income moves with trade, but a container is worth the same to anyone. The fashion label: tastes change, and the brand is hard to sell in a crisis. The laboratory: no profit to shield, and nothing to sell but hopes. Its money should come from shares ([5.3](05-03-start-up-money.md)).

**P3.** (a) No. It costs 10 and pays 7 on average. (b) Without: they get 40 or 0, on average 20. With: assets are 90 or 30, plus 70 with chance $0.1$. Good state: 30, or 100 if the bet wins: $0.9\times30 + 0.1\times100 = 37$. Bad state: 0, or 40 if it wins: 4. Average $\frac{37 + 4}{2} = 20.5$. So owners gain $0.5$. (c) Lenders. They had 60 or 40, on average 50. Now they get 60 in the good state and $0.9\times30 + 0.1\times60 = 33$ in the bad: on average $46.5$. They lose $3.5$. The owners gain a half, and 3 are destroyed. This is *risk shifting*. Lenders see it coming, and write rules against it into the loan.

</details>

## Flashback

**From [5.1](05-01-debt-or-shares.md):** A business has a beta of $0.6$. It takes on debt until $D/E = 1.5$. What is the beta of its shares?

<details>
<summary>Solution</summary>

$0.6\times2.5 = 1.5$.

</details>

## Connections

- **Backward:** Fixed interest works like the fixed costs of [2.2](02-02-fixed-costs-and-the-break-even-point.md). A firm with much of one should be careful with the other.
- **Forward:** [6.4](06-04-buying-with-borrowed-money.md) shows funds that push the debt far to the right on purpose, and what can happen.
- **Sideways:** [`economics-of-debt` 2.2](../../economics-of-debt/lessons/02-02-taxes-bankruptcy-costs-trade-off-theory.md) solves the trade-off in a model, [`economics-of-debt` 2.3](../../economics-of-debt/lessons/02-03-agency-costs-of-debt-and-equity.md) studies risk shifting, and [`economics-of-debt` 2.4](../../economics-of-debt/lessons/02-04-debt-overhang.md) shows how old debt can block good projects.
