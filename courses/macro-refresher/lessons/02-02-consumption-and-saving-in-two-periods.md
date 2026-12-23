# Macroeconomics · Lesson 2.2: Consumption and saving in two periods

> ⏱ ~15 min · Module 2: The long run · Builds on: [1.3 Inflation and the price index](01-03-inflation-and-the-price-index.md) (real interest rate), [`micro-refresher` 1.2](../../micro-refresher/lessons/01-02-utility-maximization-marshallian-demand.md) (tangency) · Unlocks: [2.3 Saving, investment, and the real interest rate](02-03-saving-investment-and-the-real-interest-rate.md), [4.2 The Keynesian cross](04-02-the-keynesian-cross-and-the-multiplier.md)

## Why this matters

Consumption is two thirds of US GDP, so "what will households do with it?" is the question behind every tax rebate, stimulus check and interest-rate move. The answer turns on something simple: people care about today and tomorrow, and income rarely arrives when they want to spend it. This lesson solves that problem exactly for two periods. [`grad-macro`](../../grad-macro/syllabus.md) opens with the same problem for infinitely many.

## The idea

A professional footballer earns a fortune until 35 and little after. Spending it as it comes would mean feast, then famine. Since an extra meal matters more when you are hungry, the sensible plan is to move money from the rich years to the poor ones until an extra unit is worth the same in both. That is **consumption smoothing**.

Two predictions follow. A *one-off* windfall gets spread over the rest of life, so little of it is spent now. A *permanent* raise is already spread, so nearly all of it is spent. The same 1,000 can produce very different spending depending on whether people think it will last.

There is a catch. Smoothing a lean year early in life requires borrowing against income you do not yet have, and a bank may refuse. Someone who wants to borrow and cannot is stuck spending exactly what comes in, and spends a windfall at once.

## The formal version

A household earns $y_1$ now and $y_2$ later (real, after tax), can save or borrow at real rate $r$, and consumes $c_1$ and $c_2$. Saving $y_1 - c_1$ grows by $1+r$, so $c_2 = y_2 + (1+r)(y_1-c_1)$. Rearranged, this is the [**intertemporal budget constraint**](../reference.md#intertemporal-budget-constraint-household):

$$c_1 + \frac{c_2}{1+r} = y_1 + \frac{y_2}{1+r} \equiv W.$$

*In words:* the present value of spending equals the present value of income, lifetime wealth $W$. When income arrives does not matter on its own; only its present value does.

The household maximizes $u(c_1) + \beta u(c_2)$, where $u$ is increasing and concave and $\beta<1$ measures patience. Substitute the constraint for $c_2$ and set the derivative with respect to $c_1$ to zero:

$$\boxed{\,u'(c_1) = \beta(1+r)\,u'(c_2)\,}$$

*In words:* the [**Euler equation**](../reference.md#euler-equation). Giving up a unit today costs $u'(c_1)$. Saved, it becomes $1+r$ units later, each worth $\beta u'(c_2)$. At the best plan the two are equal, so no reshuffling helps.

If $\beta(1+r) = 1$, impatience and interest cancel and $c_1 = c_2$: perfect smoothing. If $r$ is higher, consumption is tilted toward the future.

The [**marginal propensity to consume**](../reference.md#marginal-propensity-to-consume) (MPC) is the share of an extra unit of current income that is spent now. With perfect smoothing over two periods,

$$c_1 = \frac{1+r}{2+r}\,W,$$

so the MPC out of a temporary gain is $\frac{1+r}{2+r}\approx\frac12$, and out of a permanent one it is $1$.

*In words:* over two periods about half a one-off gain is spent now; over a long life, only a sliver. A lasting gain is spent as it comes.

**With a borrowing limit** $c_1 \le y_1$: if the household would like $c_1 > y_1$, the limit binds, it consumes $c_1 = y_1$, and its MPC out of a small windfall is **1**.

## Picture

![The budget line runs from 180 now to 225 later. Income is the point 140 now, 50 later. The chosen point is 100 now, 100 later, where an indifference curve touches the line.](assets/02-02-fig1.svg)

## Worked examples

**Example 1 (the plan).** Take $u(c) = \ln c$, $r = 0.25$ (a period is several years), $\beta = 0.8$, $y_1 = 140$, $y_2 = 50$.

Wealth: $W = 140 + 50/1.25 = 180$. With log utility the Euler equation is $1/c_1 = \beta(1+r)/c_2$, and $\beta(1+r) = 1$, so $c_1 = c_2 = c$. Then $c\,(1 + 1/1.25) = 180$, giving $c = 100$.

Saving now: $140 - 100 = 40$, which becomes $40\times1.25 = 50$. Later: $50 + 50 = 100$ ✓.

*One-off bonus of 45 now:* $W$ rises 45, and each period's consumption rises $45/1.8 = 25$. MPC $= 25/45 = 0.56$.

*Raise of 45 in both periods:* $W$ rises $45 + 36 = 81$, and consumption rises $81/1.8 = 45$. MPC $= 1$.

**Example 2 (why you'd care): tax rebates.** In 2001 the US mailed rebates at randomly assigned dates, which let David Johnson, Jonathan Parker and Nicholas Souleles compare households that had the check with those still waiting. Households spent 20 to 40 percent of it on nondurable goods within three months, and about another third in the next three. Responses were largest among households with low income or few liquid savings.

Pure smoothing over a lifetime predicts a few percent. A borrowing limit predicts 100. The evidence sits between, as it would if some households smooth and some are constrained, and the constrained ones are where the model says to look: among people without a cushion. That is the case for sending stimulus to households short of cash, if the goal is quick spending.

## Watch out

- **You might think** a higher interest rate must raise saving. It makes the future cheaper (save more) and makes savers richer (save less). With log utility and all income earned now, the two cancel exactly (P3).
- **You might think** the MPC is a fixed number about people. It depends on whether the income change is temporary, how long the horizon is, and whether borrowing is possible.
- **You might think** a tax cut makes people richer. If the government borrows to pay for it and taxes the same people later with interest, $W$ is unchanged and smoothing households save it all. This is **Ricardian equivalence**, and it fails when limits bind or the bill lands on someone else ([`grad-macro` 3.4](../../grad-macro/lessons/03-04-social-security-transfers.md)).

## One-liner

> People spend out of lifetime wealth, so windfalls are smoothed and raises are spent, except by those who would borrow and cannot.

## Problems

**P1 (🟢)** In Example 1's setting ($r = 0.25$, $\beta = 0.8$, log utility), a household has $y_1 = 60$ and $y_2 = 150$. Find $W$, the best plan, and how much it borrows.

**P2 (🟡)** Now suppose the P1 household cannot borrow. What does it consume in each period? It receives a one-off rebate of 20. How much is spent now, and how does that compare with the unconstrained household?

**P3 (🔴, optional)** Return to Example 1's household ($y_1 = 140$, $y_2 = 50$, $\beta=0.8$, log utility) and raise $r$ from $0.25$ to $0.50$. Find the new plan. Then repeat with $y_1=180$, $y_2 = 0$ at both interest rates, and explain why $c_1$ behaves differently.

<details>
<summary>Solutions</summary>

**P1.** $W = 60 + 150/1.25 = 180$, the same as in Example 1, so the plan is the same: $c_1 = c_2 = 100$. It borrows 40 and repays $40\times1.25 = 50$ out of 150, leaving 100 ✓. Two households with opposite income profiles and equal wealth live identically, if they can borrow.

**P2.** It wants $c_1 = 100$ and has 60, so it consumes $c_1 = 60$, $c_2 = 150$. A rebate of 20 lifts $c_1$ to 80, still below 100, so **all 20** is spent now: MPC 1. The unconstrained household would spend $20/1.8 = 11.1$. The constrained one also gains more: at $c_1 = 60$ an extra unit is worth more than at 100.

**P3.** With log utility the Euler equation is $c_2 = \beta(1+r)c_1$, so the budget constraint gives $c_1(1+\beta) = W$, or $c_1 = W/1.8$, at any $r$.

*First household:* $W = 140 + 50/1.5 = 173.3$, so $c_1 = 96.3$ and $c_2 = 0.8\times1.5\times96.3 = 115.6$. Current consumption falls from 100 because the present value of its *future* income fell.

*Second household:* $W = 180$ at either rate, so $c_1 = 100$ both times. Later consumption is $100$ at $r=0.25$ and $120$ at $r = 0.5$.

A higher $r$ makes future goods cheaper, which argues for saving more (substitution), and makes any given saving go further, which argues for saving less (income). With log utility these cancel exactly. What remains is the wealth effect on $y_2$, which only the first household has.

</details>

## Flashback

**From [Lesson 1.4](01-04-unemployment-stocks-and-flows.md) (Unemployment: stocks and flows):** An economy has a monthly separation rate of 1.5 percent and a job-finding rate of 23.5 percent. Find steady-state unemployment. A government wants 4 percent and can only affect job-finding. What $f$ does it need?

<details>
<summary>Solution</summary>

$u^* = 0.015/(0.015+0.235) = 0.015/0.250 = 6.0$ percent.

For 4 percent: $0.015/(0.015+f) = 0.04$ gives $0.015 + f = 0.375$, so $f = 0.36$. That cuts the average spell from $1/0.235 = 4.3$ months to $1/0.36 = 2.8$. Cutting unemployment by a third takes a 53 percent rise in job-finding.

</details>

## Connections

- **Backward:** this is the consumer problem of [`micro-refresher` 1.2](../../micro-refresher/lessons/01-02-utility-maximization-marshallian-demand.md) with "now" and "later" as the two goods and $1+r$ as the relative price of now. P3's cancellation is the Slutsky split of [1.4](../../micro-refresher/lessons/01-04-slutsky-comparative-statics.md).
- **Forward:** the MPC sets the size of the multiplier in [4.2](04-02-the-keynesian-cross-and-the-multiplier.md). The Euler equation is [`grad-macro` 1.3](../../grad-macro/lessons/01-03-euler-transversality.md)'s starting point, and the permanent-income hypothesis built on it is [`grad-macro` 5.1](../../grad-macro/lessons/05-01-permanent-income-life-cycle.md).
- **Sideways:** the 2001 rebate study works because mailing dates were as good as random, the design [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md) formalizes.
