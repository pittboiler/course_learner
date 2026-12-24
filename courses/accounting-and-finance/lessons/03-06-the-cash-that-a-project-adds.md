# Accounting & Corporate Finance · Lesson 3.6: The cash that a project adds

> ⏱ ~15 min · Module 3: Money and time · Builds on: [1.4 Things that wear out](01-04-things-that-wear-out.md), [2.3 Sharing out the overhead](02-03-sharing-out-the-overhead.md), [2.4 Cash tied up](02-04-cash-tied-up.md), [3.5 Should we do it?](03-05-should-we-do-it.md) · Unlocks: [4.3 What capital costs](04-03-what-capital-costs.md), [6.1 Forecast and discount](06-01-forecast-and-discount.md)

## Why this matters

In February 2019 Airbus announced the end of the A380, the largest passenger plane ever built. It had once hoped to sell about 1,500. It delivered 251. It is tempting to say that a program must go on because so many billions have already gone into it. But those billions were gone whichever way the decision went. When a project is judged badly, the discount rate is seldom to blame. Somebody has put the wrong cash into the sum, or left the right cash out.

## The idea

There is one test for every line. **Compare the world with the project and the world without it. Count the difference, and nothing else.**

It sounds too simple. Watch what it throws out and what it brings in.

*Out goes* money already spent. It is the same in both worlds. *Out goes* a slice of the head office's rent, if the rent does not change.

*In comes* the damage to your other products. If half of the people who buy the new drink would have bought your old one, those sales are lost. *In comes* the empty building that you already own, if you could have let it. *In comes* the stock and the unpaid bills that the project needs, and at the end they come back out.

And tax comes in, with one twist. Wear of the machine ([1.4](01-04-things-that-wear-out.md)) is not a cash cost. But it lowers the profit on which tax is paid. So it saves tax, and *that* is cash.

## The formal version

For each year, the project's [**incremental cash flow**](../reference.md#incremental-cash-flow) is

$$\boxed{\ \begin{aligned}&(\text{extra sales} - \text{extra cash costs})(1 - \tau) + \tau\times\text{depreciation}\\ &- \text{capex} - \Delta\text{working capital}\end{aligned}\ }$$

where $\tau$ is the tax rate. *In words:* what is left of the extra profit after tax, plus the tax that depreciation saves, less what is put into machines and stock.

The term $\tau\times\text{depreciation}$ is the [**depreciation tax shield**](../reference.md#depreciation-tax-shield).

Leave interest out. The cost of money is already in the discount rate, and counting it twice would punish the project.

**Inflation.** With a yearly inflation rate $\pi$, a nominal rate $r$ corresponds to the [**real rate**](../reference.md#real-and-nominal)

$$1 + r_{\text{real}} = \frac{1 + r}{1 + \pi}.$$

Use a nominal rate for cash flows that include rising prices, and a real rate for cash flows in today's prices. Never mix them.

A [**sunk cost**](../reference.md#sunk-cost) is money that no decision can bring back.

## Picture

![Net present value of a new drink. Done right it is minus 7.5 million. If you leave out the lost sales of the old drink it is plus 16.3. If you charge the money already spent it is minus 22.5. If you forget the tax that depreciation saves it is minus 31.2.](assets/03-06-fig1.svg)

## Worked examples

**Example 1: the new drink.** (Millions.) A firm thinks about a ginger lemonade.

- The machine costs 120, lasts four years and is then worth nothing. Depreciation is 30 a year.
- Sales 100 a year, cash costs 50.
- It takes customers from the firm's plain lemonade. The profit lost there is 10 a year before tax.
- Stock and unpaid bills: 20 at the start, and 20 back at the end.
- A market test last year cost 15.
- Tax is 25 percent, and money costs 10 percent.

*Each year:* $(100 - 50 - 10)\times0.75 + 0.25\times30 = 30 + 7.5 = 37.5$.

*At the start:* $-120 - 20 = -140$. *At the end:* $+20$.

$$\text{NPV} = -140 + 37.5\times3.170 + \frac{20}{1.1^4} = -140 + 118.87 + 13.66 = -7.5.$$

Do not launch it. The manager who leaves out the lost plain lemonade gets 45 a year and an NPV of $+16.3$. That manager is usually the one who proposed the new drink.

The market test does not appear. It was useful, and it is gone. If you add it "to be fair", you get $-22.5$. Here the answer is no in both cases. Had the NPV been $+7$, charging the 15 would have killed a good project.

**Example 2 (why you'd care): the half-built bridge.** A bridge was planned to cost 100 and to be worth 110. So it was started. After 80 has been spent, a mistake in the ground is found. To finish will take another 60.

"We cannot stop now. We have spent 80!" That is the wrong reason. "We would end up paying 140 for a bridge worth 110!" That is the wrong reason as well.

The two worlds: finish, and pay 60 to get 110. Or stop, and get nothing. Finish it. The gain is 50.

Now suppose the remaining bill is 120. Then stop, however sad the stumps look.

The rule cuts in both directions. It forgives no past waste and it does not punish the future for it. The hard part is not the arithmetic. It is that somebody signed for the 80, and stopping makes the mistake visible. That is why reviews are best done by people who did not start the project.

## Watch out

- **You might think** a building that you own is free for the project. It costs what you could have got for it.
- **You might think** sunk costs teach nothing. They should not enter the sum. But if the first 80 percent cost twice the plan, the forecast for the rest deserves a hard look.
- **You might think** lost sales always count. If a rival would launch the same drink next month and take them anyway, they are lost in *both* worlds. Then leave them out.

## One-liner

> Put into the sum only what differs between doing it and not doing it: no past money, all side effects, and the tax that wear and tear saves.

## Problems

**P1 (🟢)** A machine costs 30 and lasts three years, with straight-line wear and no scrap value. It brings in 80 a year and costs 45 a year to run. Tax is 30 percent and money costs 8 percent. (a) Find the yearly cash flow after tax. (b) A colleague subtracts depreciation of 10 as a cost and does not add it back. What do they get? (c) Find NPV, using $2.577$ as the three-year annuity factor.

**P2 (🟡)** Say whether each belongs in the sum for a new café in a shop's empty corner. (a) The architect's bill for last year's plan. (b) A share of the chief's salary. (c) Extra visitors who come for coffee and buy a book. (d) The 1,000 a month that a florist offered for the corner. (e) Interest on the loan for the coffee machine.

**P3 (🔴, optional)** A project costs 100 and brings in goods worth 30 a year for four years *at today's prices*. Inflation is 4 percent, and the nominal cost of money is 10 percent. There is no tax. (a) Find the NPV if you discount 30 a year at 10 percent. (b) Find the real rate, and the NPV with it. (c) Check by letting the cash flows rise with prices and using 10 percent. (d) Which kind of project does the mistake in (a) kill most often?

<details>
<summary>Solutions</summary>

**P1.** (a) $(80 - 45)\times0.7 + 0.3\times10 = 24.5 + 3 = 27.5$. (b) $(35 - 10)\times0.7 = 17.5$, too low by the 10 that never left the firm. (c) $-30 + 27.5\times2.577 = 40.9$.

**P2.** (a) No, sunk. (b) No, unless the chief must be paid more or another manager hired. (c) Yes, the profit on the extra books. (d) Yes, 1,000 a month: it is what you give up. (e) No. The discount rate already covers it.

**P3.** (a) $-100 + 30\times3.170 = -4.9$. (b) $\frac{1.10}{1.04} - 1 = 5.77$ percent. $-100 + 30\times\frac{1 - 1.0577^{-4}}{0.0577} = -100 + 104.5 = +4.5$. (c) The cash flows are $31.2,\ 32.4,\ 33.7,\ 35.1$. Discounted at 10 percent they are worth $104.5$. The same. (d) Long ones. The error grows with every year, so mixing the two kinds of rate starves projects that pay late, such as forests, railways and research.

</details>

## Flashback

**From [3.5](03-05-should-we-do-it.md):** You must choose between two leases for a shop. X costs 50 now and saves 65 in a year. Y costs 200 now and saves 236. Money costs 10 percent. Which has the higher IRR, and which do you take?

<details>
<summary>Solution</summary>

X: 30 percent. Y: 18 percent. NPV of X: $9.1$. NPV of Y: $14.5$. Take Y.

</details>

## Connections

- **Backward:** "What changes?" is the test of [2.3](02-03-sharing-out-the-overhead.md), now over years. Working capital comes from [2.4](02-04-cash-tied-up.md) and depreciation from [1.4](01-04-things-that-wear-out.md).
- **Forward:** [6.1](06-01-forecast-and-discount.md) applies the same box to a whole firm.
- **Sideways:** Comparing the world with and the world without is also how economists define the effect of a policy ([`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md)).
