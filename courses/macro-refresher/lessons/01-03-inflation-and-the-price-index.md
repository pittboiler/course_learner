# Macroeconomics · Lesson 1.3: Inflation and the price index

> ⏱ ~15 min · Module 1: Measuring an economy · Builds on: [1.2 Real, nominal, and growth rates](01-02-real-nominal-and-growth-rates.md), [`micro-refresher` 1.4](../../micro-refresher/lessons/01-04-slutsky-comparative-statics.md) (substitution) · Unlocks: [1.4 Unemployment: stocks and flows](01-04-unemployment-stocks-and-flows.md), [3.2 The quantity theory](03-02-the-quantity-theory-and-inflation.md)

## Why this matters

A price index decides how much pensions rise, whether a pay increase was real, whether a loan was cheap, and when a central bank changes course. Yet no shopper has ever bought the average basket at the average price. This lesson shows what the index does, which way it errs, and how to use it on the two numbers people care about: wages and interest rates.

## The idea

Write down what a typical household buys. Price the list today. Price the same list next year. If it cost 80 and now costs 104, the cost of that list rose 30 percent.

The trouble is that households do not keep buying the same list. If beef jumps and chicken barely moves, people eat more chicken. Pricing last year's list ignores that escape, so it overstates what it costs to stay as well off. Pricing this year's list errs the other way, because it treats the switch to chicken as if it had been free. The truth sits between.

Then a distinction that causes endless confusion: **inflation** is the *rate of change* of the price level. When inflation falls from 8 percent to 4, prices are still rising, only more slowly.

## The formal version

Let the household buy quantities $q_i^0$ at prices $p_i^0$ in the base year and $q_i^1$ at $p_i^1$ later. Two [price indexes](../reference.md#price-index):

$$\underbrace{P_L = \frac{\sum_i p_i^1 q_i^0}{\sum_i p_i^0 q_i^0}}_{\text{Laspeyres: old basket}}, \qquad \underbrace{P_P = \frac{\sum_i p_i^1 q_i^1}{\sum_i p_i^0 q_i^1}}_{\text{Paasche: new basket}}.$$

*In words:* the cost of a fixed shopping list at new prices, relative to its cost at old ones. The first uses the old list, the second the new.

When buyers switch toward what became relatively cheaper, $P_L > P_P$. The gap is [**substitution bias**](../reference.md#substitution-bias). The Fisher index $\sqrt{P_LP_P}$ splits the difference.

**The two US indexes.** The [**CPI**](../reference.md#consumer-price-index) (consumer price index, Bureau of Labor Statistics) is close to a Laspeyres index for what urban households pay out of pocket. The [**PCE price index**](../reference.md#pce-price-index) (Bureau of Economic Analysis) is a Fisher-type index covering more, including health care that insurers and employers buy for people. PCE inflation usually runs a little lower. The Federal Reserve's 2 percent goal is stated in PCE terms.

[**Core inflation**](../reference.md#core-inflation) leaves out food and energy. Households do buy food and energy; their prices swing so much that dropping them gives a better forecast of where overall inflation is going.

**Inflation**, with $P_t$ the price level in year $t$:

$$\pi_t = \frac{P_t - P_{t-1}}{P_{t-1}}.$$

**Real wages.** A wage $W$ buys $W/P$ baskets, so from [1.2](01-02-real-nominal-and-growth-rates.md) real-wage growth is approximately wage growth minus inflation.

**The real interest rate.** Lend 1 today and receive $1+i$ next year, when prices are $1+\pi$ times higher. In goods you get back

$$1 + r = \frac{1+i}{1+\pi} \quad\Longrightarrow\quad \boxed{\,r \approx i - \pi\,}.$$

*In words:* the [real interest rate](../reference.md#real-interest-rate) $r$ is the nominal rate $i$ less the purchasing power lost to inflation. This is the [Fisher equation](../reference.md#fisher-equation). When you sign the loan you know $i$ but not $\pi$. The rate that guides decisions uses *expected* inflation $\pi^e$ (**ex ante**, $i-\pi^e$); the rate you end up with uses the actual one (**ex post**, $i - \pi$).

## Picture

![Two charts for the United States, 2019 to 2025. The price level rises every year from 255.7 to 321.9. Inflation rises from 1.2 percent in 2020 to 8.0 in 2022, then falls to 2.6 in 2025.](assets/01-03-fig1.svg)

## Worked examples

**Example 1 (building the index).** A household buys 10 chicken at 4 and 5 beef at 8: spending 80. Next year chicken is 4.40 and beef 12, and it buys 14 chicken and 2 beef.

*Old list:* $10(4.40) + 5(12) = 104$, so $P_L = 104/80 = 1.300$.

*New list:* at new prices $14(4.40)+2(12) = 85.60$; at old prices $14(4) + 2(8) = 72$. So $P_P = 85.60/72 = 1.189$.

*Fisher:* $\sqrt{1.300\times 1.189} = 1.243$. The fixed-list answer of 30 percent overstates the rise in the cost of living because the household found a way around the beef.

**Example 2 (why you'd care): was the raise real? was the loan cheap?**

*Wages.* A job paid 20 an hour in 2019, when the CPI averaged 255.7. In 2025 it averaged 321.9. To buy the same goods the 2025 wage must be $20 \times 321.9/255.7 = 25.18$. Someone offered 24 has been given a 20 percent raise and a pay cut.

*Loans.* You borrow for a year at 6 percent, everyone expecting 3 percent inflation. Expected real rate: $1.06/1.03 - 1 = 2.9$ percent. Inflation turns out to be 8 percent, as it was in 2022. Realized real rate: $1.06/1.08 - 1 = -1.9$ percent. The lender paid you to borrow. Unexpected inflation moves wealth from lenders to borrowers, and [`economics-of-debt` 5.5](../../economics-of-debt/lessons/05-05-the-fiscal-theory-and-inflating-debt-away.md) shows governments noticing.

## Watch out

- **You might think** lower inflation means lower prices. Falling prices are **deflation**, $\pi<0$. A fall in inflation is **disinflation**, and it leaves the price level higher than before.
- **You might think** core inflation is a trick to hide the cost of living. It is a forecasting tool. For compensation and pensions, use the full index.
- **You might think** your own inflation is the CPI. The index averages over households; one that rents, drives far or has high medical bills faces a different basket.

## One-liner

> A price index prices a fixed list, so it overstates inflation when people can switch; subtract it from a wage or an interest rate to see what is real.

## Problems

**P1 (🟢)** The US CPI averaged 271.0 in 2021 and 292.7 in 2022. A worker's pay rose 5 percent. Find inflation and the change in the real wage.

**P2 (🟡)** Inflation then fell: 4.1 percent in 2023, 2.9 in 2024, 2.6 in 2025, when the index averaged 321.9. A friend says "inflation came down, so why are groceries still so expensive?" Give the total rise in the price level from 2021 to 2025, the average yearly rate, and a one-sentence answer.

**P3 (🔴, optional)** In 1996 the Boskin Commission estimated that the CPI overstated inflation by about 1.1 points a year. Suppose nominal wages grow 3.5 percent a year for 25 years and measured CPI inflation is 3.0 percent. How much do real wages grow over the period by the measured index, and how much if true inflation was 1.9 percent?

<details>
<summary>Solutions</summary>

**P1.** Inflation: $292.7/271.0 - 1 = 8.0$ percent. Real wage: $1.05/1.0801 = 0.972$, a fall of 2.8 percent. The shortcut gives $5 - 8 = -3$ percent, close enough to know the sign and the size.

**P2.** $321.9/271.0 = 1.188$: prices are 18.8 percent higher than in 2021. Average yearly rate: $1.188^{1/4} - 1 = 4.4$ percent. Answer: inflation is the speed at which prices rise, so slower inflation means prices climb more slowly from their new level; for groceries to return to 2021 prices, inflation would have to be negative for years.

**P3.** *Measured:* yearly real growth factor $1.035/1.030 = 1.00485$, and over 25 years $1.00485^{25} = 1.129$, up 13 percent.

*Corrected:* $1.035/1.019 = 1.01570$, and $1.01570^{25} = 1.476$, up 48 percent.

A bias of about one point a year is invisible annually and changes the story of a generation from stagnation to healthy growth. (The commission gave a plausible range of 0.8 to 1.6 points, and the index has been revised since, so today's bias is thought to be smaller.)

</details>

## Flashback

**From [Lesson 1.1](01-01-gdp-three-ways.md) (GDP, measured three ways):** A domestic firm imports components for 300, assembles them into a phone, and sells the phone to a household for 500. Find its contribution to GDP by value added and by expenditure.

<details>
<summary>Solution</summary>

*Value added:* sales minus purchased inputs, $500 - 300 = 200$. It does not matter that the inputs came from abroad: the firm did not make them.

*Expenditure:* $C = 500$, $M = 300$, so $C + NX = 500 - 300 = 200$ ✓. The import term removes the foreign part of a purchase that $C$ counted in full.

</details>

## Connections

- **Backward:** Laspeyres and Paasche are [1.2](01-02-real-nominal-and-growth-rates.md)'s old-price and new-price comparisons with the roles of $p$ and $q$ exchanged. Substitution bias is the substitution effect of [`micro-refresher` 1.4](../../micro-refresher/lessons/01-04-slutsky-comparative-statics.md); the exact cost-of-living index is a ratio of the expenditure functions in [`micro-refresher` 1.3](../../micro-refresher/lessons/01-03-duality-expenditure-hicksian.md).
- **Forward:** the real rate $r = i - \pi^e$ drives saving in [2.2](02-02-consumption-and-saving-in-two-periods.md), investment in [2.3](02-03-saving-investment-and-the-real-interest-rate.md) and output in [4.3](04-03-the-is-curve.md). [3.2](03-02-the-quantity-theory-and-inflation.md) asks where inflation comes from.
- **Sideways:** real interest rates are the $r$ in $r-g$, the race between interest and growth that [`economics-of-debt` 5.1](../../economics-of-debt/lessons/05-01-the-government-budget-constraint.md) runs on. Why a yearly inflation rate can move because of what happened a year ago (a base effect) is in [`time-series` 2.3](../../time-series/lessons/02-03-seasons.md).
