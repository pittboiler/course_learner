# Macroeconomics · Lesson 1.1: GDP, measured three ways

> ⏱ ~15 min · Module 1: Measuring an economy · Builds on: [`micro-refresher` 3.3](../../micro-refresher/lessons/03-03-profit-maximization-supply.md) (profit is revenue minus cost) · Unlocks: [1.2 Real, nominal, and growth rates](01-02-real-nominal-and-growth-rates.md)

## Why this matters

One number sits under almost every sentence in macroeconomics: "debt is 120 percent *of GDP*", "the economy shrank", "living standards doubled". GDP is an accounting construction, and most bad arguments about it come from not knowing the accounting. Do imports reduce GDP? Does a stock-market boom raise it? Does paying a pension? After this lesson you can answer each in a sentence.

## The idea

A farmer sells wheat to a miller for 100. The miller sells flour to a baker for 160. The baker sells bread to households for 280. What did this economy produce?

Not 540, the sum of the sales. The wheat is inside the flour, which is inside the bread, so adding the three counts the wheat three times. The economy produced 280 worth of bread, and there are three ways to see it:

- **Look at the end of the chain.** The final product sold for 280.
- **Look at each link.** The farmer added 100. The miller turned 100 of wheat into 160 of flour and added 60. The baker added 120. Total 280.
- **Look at who got paid.** Whatever a firm adds, it hands to someone, as wages or as profit. Those incomes also sum to 280.

They agree because they are the same money seen from three sides: every unit spent on a final product is some firm's value added, and every unit of value added is somebody's income.

## The formal version

[**Gross domestic product**](../reference.md#gross-domestic-product) (GDP) is the market value of all final goods and services produced within a country during a period. Each word excludes something:

- *market value*: unpaid work is out;
- *final*: goods used up in making other goods are out, so nothing is counted twice;
- *produced during the period*: a 1990 house resold today is out, though the agent's fee is in;
- *within a country*: a factory in Ohio counts in US GDP whoever owns it.

**By value added.** Summing over all firms $j$,

$$Y = \sum_j \big(\text{output}_j - \text{inputs bought from other firms and used up}_j\big).$$

*In words:* GDP ($Y$) is the value of what each firm makes, minus what it bought from other firms and used up in making it. Goods made but not yet sold still count: they go into inventories.

**By expenditure.** Sort the final sales by buyer:

$$\boxed{\,Y = C + I + G + NX\,}, \qquad NX = X - M.$$

*In words:* output goes to households ($C$, consumption), to firms as new equipment, structures and inventories, plus new housing ($I$, investment), to government purchases ($G$), or to foreigners on net ($NX$, exports $X$ minus imports $M$).

Two terms cause most of the trouble. **Investment** here means buying newly *produced* capital, never shares or bonds, which only change hands. And $G$ is what government *buys*, such as teachers' time or a bridge. A pension or an unemployment benefit is a **transfer**: it enters GDP only when the recipient spends it, as part of $C$.

**By income.**

$$\begin{aligned} Y = {}& \text{pay of employees} + \text{profits, rent and interest}\\ &+ \text{depreciation} + \text{taxes on production, net of subsidies}. \end{aligned}$$

*In words:* everything paid for final output is received by someone, or covers wear and tear, or goes to the government at the till.

**Why imports are subtracted.** A 30,000 imported car bought by a household is already counted in $C$. It was not made here, so $M$ takes it back out: $+30{,}000 - 30{,}000 = 0$. The minus sign corrects the other three terms. It is not a verdict that imports hurt.

A close relative, **gross national income** (GNI), adds income residents earn abroad and subtracts what foreigners earn here. For most countries the two are close.

## Picture

![Bar chart of three firms. The farmer adds 100. The miller buys 100 and adds 60. The baker buys 160 and adds 120. A fourth bar stacks the additions, 100, 60 and 120, to a GDP of 280.](assets/01-01-fig1.svg)

## Worked examples

**Example 1 (mechanical): the same economy, three ways.** Add the payrolls: the farmer pays 40 in wages, the miller 45, the baker 70.

| | Output | Inputs used | Value added | Wages | Profit |
|---|---|---|---|---|---|
| Farmer | 100 | 0 | 100 | 40 | 60 |
| Miller | 160 | 100 | 60 | 45 | 15 |
| Baker | 280 | 160 | 120 | 70 | 50 |
| **Total** | 540 | 260 | **280** | **155** | **125** |

Expenditure: $C = 280$. Value added: $100 + 60 + 120 = 280$. Income: $155 + 125 = 280$ ✓. Total sales of 540 measure nothing useful: if the miller and the baker merged, sales would drop to 380 while the bread stayed the same.

**Example 2 (why you'd care): the United States in 2025.** Billions of dollars, from the Bureau of Economic Analysis as revised in September 2026:

| Component | Billions | Share of GDP |
|---|---|---|
| Consumption $C$ | 20,870.2 | 67.6% |
| Investment $I$ | 5,557.2 | 18.0% |
| Government purchases $G$ | 5,355.1 | 17.4% |
| Exports $X$ | 3,341.1 | 10.8% |
| Imports $M$ | 4,262.3 | 13.8% |
| **GDP** | **30,861.3** | **100%** |

Check: $20{,}870.2 + 5{,}557.2 + 5{,}355.1 + 3{,}341.1 - 4{,}262.3 = 30{,}861.3$ ✓. Notice what is *not* in $G$. Social Security is among the largest federal programs, and none of it appears in that 17.4 percent. Government spending as reported in a budget is much larger than government purchases in GDP.

## Watch out

- **You might think** imports lower GDP, but the import and its purchase cancel. If imports replaced a domestic product, GDP is lower because that product was not made.
- **You might think** a rising stock market or a busy housing market raises GDP. Reselling an existing asset produces nothing new; only the brokers' services count.
- **You might think** GDP measures welfare. It counts the cost of cleaning up an oil spill and ignores a parent's care, leisure, and how income is shared. It measures market production, which is worth knowing for its own reasons.

## One-liner

> Count each thing once, where it is made: final sales, value added and incomes are three views of the same production.

## Problems

**P1 (🟢)** A sawmill cuts 200 worth of lumber and sells all of it to a furniture maker. The furniture maker uses three quarters of it to make tables, sold to households for 500, and keeps the rest in the yard. Find GDP by expenditure and by value added.

**P2 (🟡)** By how much does each transaction change this year's US GDP, and through which component?

(a) A household buys a new car made in Japan for 30,000.

(b) A family buys a house built in 1990 for 400,000, including a 20,000 agent's fee.

(c) The government pays a retiree a 1,500 pension.

(d) A firm sells 2 million of newly issued shares to investors.

**P3 (🔴, optional)** Two neighbours each look after their own children. Next year they swap, and each pays the other 25,000 for childcare. What happens to GDP, and to what the two families actually have? Use your answer to name one bias in comparing today's GDP with that of 1960.

<details>
<summary>Solutions</summary>

**P1.** *Expenditure:* tables sold to households, $C = 500$. The unused lumber is a quarter of 200, so 50. It was produced this year and not used up, so it is an increase in inventories, which is investment: $I = 50$. GDP $= 550$.

*Value added:* sawmill $200 - 0 = 200$. The furniture maker *used* 150 of lumber to make 500 of tables: $500 - 150 = 350$. Total $550$ ✓. Subtracting the full 200 would give 500 and lose the lumber sitting in the yard.

**P2.** (a) $C$ rises 30,000 and $M$ rises 30,000, so $NX$ falls 30,000. Net change: **0**.

(b) The house was counted in 1990. The agent's service is new production: **+20,000**, recorded in investment, where the national accounts put the costs of transferring homes.

(c) A transfer: **0**. If the retiree spends it on a haircut, that haircut counts in $C$.

(d) Paper changes hands: **0**. If the firm uses the money to buy a machine made here, that purchase counts in $I$.

**P3.** GDP rises by 50,000, since two childcare services are now sold in the market. The families have exactly what they had before: the same care, with the payments cancelling. Between 1960 and today a great deal of cooking, cleaning and childcare moved from unpaid work at home to paid work, largely as women entered paid employment. Part of measured growth over that period is this relabelling, so the growth of GDP overstates the growth of what was actually produced.

</details>

## Connections

- **Backward:** value added is a firm's revenue minus its purchased inputs, and what is left after wages is the profit of [`micro-refresher` 3.3](../../micro-refresher/lessons/03-03-profit-maximization-supply.md). Macro sums what micro studied one firm at a time.
- **Forward:** [1.2](01-02-real-nominal-and-growth-rates.md) asks how much of a rise in GDP is more stuff and how much is higher prices. [2.3](02-03-saving-investment-and-the-real-interest-rate.md) rearranges $Y = C + I + G + NX$ into the claim that a trade deficit is a saving shortfall, and [4.2](04-02-the-keynesian-cross-and-the-multiplier.md) turns the same identity into a theory of output.
- **Sideways:** GDP at market exchange rates and at purchasing-power parity rank countries differently; [`international-relations` 2.3](../../international-relations/lessons/02-03-measuring-power-and-polarity.md) uses both, and [5.3](05-03-exchange-rates-and-parity.md) explains the gap.
