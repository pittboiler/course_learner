# International Economics · Lesson 5.4: Sudden stops, reserves, and capital controls

> ⏱ ~15 min · Module 5: Regimes and crises · Builds on: [5.1 Does a weaker currency help?](05-01-does-a-weaker-currency-help.md), [5.2 The crisis you can date](05-02-the-crisis-you-can-date.md), [4.3 External wealth and the dollar's privilege](04-03-external-wealth-and-the-dollars-privilege.md) · Unlocks: [5.5 Currency unions](05-05-currency-unions.md)

## Why this matters

In 1996 private investors put a net 93 billion dollars into five Asian economies. In 1997 they took 12 billion out. The swing was 11 percent of those countries' combined GDP, in a year. Economies with high saving, balanced budgets and fast growth went into depressions. This lesson works out what happens to a country when lending stops, what it can do on the day, and what it could have paid in advance to avoid it.

## The idea

A country with a deficit of 6 percent of GDP is receiving 6 percent of GDP from abroad every year. If that stops, the deficit must be zero, not in five years but now. If lenders also want some of the old money back, it must run a surplus.

There are three ways to find the dollars. Use savings: that is what reserves are for. Buy less from abroad because the currency has fallen and imports are dear. Or buy less from abroad because everyone is poorer. The first runs out. The second takes time ([5.1](05-01-does-a-weaker-currency-help.md)) and makes every dollar debt heavier. The third always works, at once, and it is a depression.

A household that loses its credit card in a bad month understands this. So does a bank in a run. What makes it worse for a country is that many of its firms borrowed in dollars and earn pesos, so the fall in the currency that is meant to help bankrupts them.

## The formal version

The accounts: current account plus net capital inflow equals the rise in reserves. If inflows swing by $\Delta K$ (a negative number) and reserves can supply $R_u$ this year, the current account must rise by

$$\Delta CA = |\Delta K| - R_u.$$

This is a [**sudden stop**](../reference.md#sudden-stop), a term popularized by Guillermo Calvo. With $\kappa$ the gain in the trade balance (percent of GDP) from a 1 percent real depreciation, and $m$ the fall in imports per unit fall in income,

$$\boxed{\ |\Delta K| - R_u \;=\; \kappa\,\delta \;+\; m\,|\Delta Y|\ }$$

where $\delta$ is the depreciation in percent and $|\Delta Y|$ the fall in GDP in percent. *In words:* whatever reserves do not cover must come from a cheaper currency or from a recession.

**The catch.** If the country owes $b$ percent of GDP in foreign currency, the depreciation adds $b\,\delta/100$ to its debts. This [**currency mismatch**](../reference.md#currency-mismatch) cuts spending and investment, so that $\delta$ itself raises $|\Delta Y|$. When it is large enough, letting the currency go makes the recession *deeper*. ([`economics-of-debt` 6.1](../../economics-of-debt/lessons/06-01-the-transfer-problem-and-original-sin.md) follows the loop to its end.)

**Insurance.** Reserves cost the difference between what the country pays on its own debt and what it earns on safe foreign bonds. If the gap is $c$ and crises come with probability $\pi$ a year, then a unit of reserves is worth holding if

$$\pi\times(\text{loss it avoids in a crisis}) > c.$$

The common rule of thumb is the [**Greenspan–Guidotti rule**](../reference.md#greenspan-guidotti-rule): hold enough to cover all foreign debt that falls due within a year. *In words:* be able to live a year without new loans.

## Picture

![Thailand's current account, percent of GDP: −8.0 in 1995 and 1996, −2.0 in 1997, +12.5 in 1998, then 9.8, 7.4 and 4.2.](assets/05-04-fig1.svg)

## Worked examples

**Example 1 (three ways to pay).** A country's inflow swings by 8 percent of GDP. In the short run $\kappa = 0.2$ and $m = 0.4$. It owes 50 percent of GDP in dollars.

| Response | Reserves | Currency falls | GDP falls | Added to debt |
|---|---|---|---|---|
| Hold the peg, no reserves | 0 | 0 | 20 | 0 |
| Float and avoid recession | 0 | 40 | 0 | 20 |
| Reserves cover it | 8 | 0 | 0 | 0 |
| A mix | 4 | 10 | 5 | 5 |

Check the last row: $4 + 0.2\times10 + 0.4\times5 = 8$ ✓.

The second row is not really available. Adding 20 percent of GDP to the debts of firms and banks *is* a cause of recession. That is why rescue packages look like the last row, with the official lender supplying the first column.

**What does insurance cost?** Reserves of 8 percent of GDP at a gap of 3 points cost 0.24 percent of GDP a year. If the alternative is a 20 percent loss, they pay for themselves when crises come more often than once in 83 years. If it is a loss of 5 percent, once in 21.

**Example 2 (why you'd care): Thailand, and what changed after it.** Thailand had a peg, a deficit of 8 percent of GDP in 1996, and banks that had borrowed short in dollars to lend long in baht. When it floated in July 1997 the baht went from 25 to the dollar to 56 at its worst. By 1998 the current account was in surplus by 12.5 percent of GDP: a swing of more than 20 points in two years. Very little of it was an export boom. Imports collapsed, and output fell by 2.8 and then 7.6 percent.

The region drew its conclusions. Governments built up very large reserves. They let currencies move, so that borrowers would not think of the dollar as free of risk. And they moved their borrowing into their own currencies. When the Federal Reserve raised rates by more than 4 points in 2022, the large emerging economies that had done these things did not have crises of this kind. Smaller and poorer ones, still owing dollars, did.

**The lender behind the lender.** The countries with the best insurance are those that can borrow dollars from the Federal Reserve itself through [**swap lines**](../reference.md#swap-lines). About 580 billion dollars were outstanding in December 2008 and 449 billion in May 2020. Only a few central banks have a permanent line. For the rest there are reserves, the IMF, and regional arrangements.

**Controls on inflows.** Each borrower who takes a short-term dollar loan makes the next crisis a little worse for all the others, because in the crisis they will all be buying dollars at once. No borrower counts that. So there is a case for a tax on short-term inflows, in good times, as for any [externality](../../micro-refresher/lessons/05-02-externalities-public-goods.md). Chile did it in the 1990s. The evidence is that it lengthened the maturity of the debt more than it reduced the total. The IMF, long hostile to such measures, accepted them in some circumstances in 2012.

## Watch out

- **You might think** a sudden stop punishes bad governments. Sometimes. But stops arrive in clusters across countries with different policies, often when US interest rates rise or a neighbor falls. Domestic choices decide how much damage they do.
- **You might think** reserves sitting unused are waste. So is unused fire insurance. The cost is real, though, and a hundred countries piling up safe dollar assets also has an effect: it is part of [4.3](04-03-external-wealth-and-the-dollars-privilege.md)'s privilege.
- **You might think** controls on money *leaving* are the same tool. A tax on inflows acts before the crisis. A ban on outflows acts during it, and the expectation of one can bring the crisis forward. Malaysia used outflow controls in 1998 and did about as well as its neighbors. Economists disagree about why.

## One-liner

> When lending stops, the deficit must close at once through reserves, a cheaper currency or a slump, and debts in someone else's money turn the second into the third.

## Problems

**P1 (🟢)** A country's inflows swing by 6 percent of GDP. It has usable reserves of 2, with $\kappa = 0.25$ and $m = 0.3$. (a) If the currency falls 8 percent, how far must GDP fall? (b) If it owes 60 percent of GDP in foreign currency, by how much do its debts rise?

**P2 (🟡)** A country owes 90 billion dollars abroad, of which 40 falls due within a year. It has reserves of 25 and a current-account deficit of 10. (a) Does it satisfy the Greenspan–Guidotti rule? (b) If nobody renews any loans and no new money comes in, how much is it short in the year? (c) Name two changes that would fix this without buying any reserves.

**P3 (🔴, optional)** Suppose each dollar of short-term foreign borrowing increases what *others* lose in a crisis by 60 cents, and that a crisis comes with probability 8 percent a year. (a) What tax per dollar per year makes borrowers count the damage? (b) The borrower saves 2 percent a year by borrowing in dollars, not at home. Is the loan taken with the tax? Is it a good thing for the country? (c) Why would a tax on *long-term* or share investment be lower?

<details>
<summary>Solutions</summary>

**P1.** (a) $6 - 2 = 4 = 0.25\times8 + 0.3|\Delta Y|$, so $|\Delta Y| = 2/0.3 = 6.7$ percent. (b) $60\times0.08 = 4.8$ percent of GDP.

**P2.** (a) No: 25 is less than 40. (b) It needs $40 + 10 = 50$ and has 25, so it is short by 25 billion. (c) Lengthen the debt, so that less falls due in a year. Reduce the current-account deficit in good times. (Also: borrow in its own currency, attract direct investment that cannot be withdrawn, or arrange a credit line.)

**P3.** (a) $0.08\times0.60 = 4.8$ cents per dollar per year. (b) No, since $2 < 4.8$. That is right: the loan brought the borrower 2 cents and cost the others 4.8. (c) Because it cannot leave in a crisis. A factory cannot be withdrawn, and a shareholder who sells takes the loss in the price. The damage comes from claims that are fixed in dollars and due soon.

</details>

## Flashback

**From [5.1](05-01-does-a-weaker-currency-help.md) (Does a weaker currency help?):** Exports and imports are both 150. The currency falls 8 percent. In the first months $\eta_X = 0.2$ and $\eta_M = 0.3$, and in the long run 1 and 0.75. Find the change in the balance in each.

<details>
<summary>Solution</summary>

$150\times0.08 = 12$. At first $12\times(0.5 - 1) = -6$. In the long run $12\times(1.75 - 1) = +9$.

</details>

## Connections

- **Backward:** [4.2](04-02-borrowing-from-the-world.md) let a country borrow whenever it wished. This is what the model left out. The short-run elasticities are [5.1](05-01-does-a-weaker-currency-help.md)'s, and the country that gains from depreciation in [4.3](04-03-external-wealth-and-the-dollars-privilege.md) is the one that owes its own money.
- **Forward:** [5.5](05-05-currency-unions.md) asks what happens in a currency union, where the second way is closed.
- **Sideways:** [`economics-of-debt` 6.1](../../economics-of-debt/lessons/06-01-the-transfer-problem-and-original-sin.md) derives the balance-sheet loop and [`economics-of-debt` 3.3](../../economics-of-debt/lessons/03-03-the-financial-accelerator.md) the accelerator inside it. The history from 1982 to the 1990s is in [`history-of-debt` 5.4](../../history-of-debt/lessons/05-04-from-mexico-1982-to-the-brady-plan.md).
