# Macroeconomics · Lesson 1.2: Real, nominal, and growth rates

> ⏱ ~15 min · Module 1: Measuring an economy · Builds on: [1.1 GDP, measured three ways](01-01-gdp-three-ways.md), [`calc-refresher` 1.3](../../calc-refresher/lessons/01-03-linearization-and-taylor.md) (linear approximation) · Unlocks: [1.3 Inflation and the price index](01-03-inflation-and-the-price-index.md)

## Why this matters

US GDP grew 5.0 percent in 2025, and Americans did not produce 5.0 percent more. Part of the rise was higher prices. Separating the two sounds like bookkeeping, but there is a real problem inside it: when some prices rise and others collapse, "how much more did we produce?" has no single answer. This lesson gives you the split, the honest range, and the growth-rate shortcuts every later lesson uses.

## The idea

An economy makes pizzas. Last year: 100 at 10 each, so GDP was 1,000. This year: 104 at 10.50, so GDP is 1,092. Dollars are up 9.2 percent, pizzas are up 4. The clean way to see the pizzas is to value both years at *one* year's prices: at last year's price, output went from 1,000 to 1,040.

With one good, that settles it. With many goods, whose prices do you use? Suppose computers get much cheaper while people buy far more of them. Valued at the old high price, the extra computers are a huge gain. Valued at the new low price, they are a modest one. Both are correct answers to slightly different questions, so statisticians take an average of the two.

## The formal version

Let good $i$ have price $p_{i}$ and quantity $q_{i}$, with superscripts for years 0 and 1.

[**Nominal GDP**](../reference.md#nominal-and-real-gdp) values each year's quantities at that year's own prices. **Real GDP** holds prices fixed at a base year, here year 0:

$$\text{growth factor at old prices} = \frac{\sum_i p_i^0 q_i^1}{\sum_i p_i^0 q_i^0}, \quad \text{at new prices} = \frac{\sum_i p_i^1 q_i^1}{\sum_i p_i^1 q_i^0}.$$

*In words:* keep prices still, let only quantities move, and see how much the total changes.

The official figure is **[chain-weighted](../reference.md#chain-weighting)**: each year's growth factor is the geometric mean of those two, and the yearly factors are multiplied together. *In words:* split the difference between old and new prices, and update the prices every year.

The [**GDP deflator**](../reference.md#gdp-deflator) $P$ is whatever is left over:

$$P = \frac{\text{nominal GDP}}{\text{real GDP}} \times 100.$$

*In words:* the price level is the part of nominal GDP that quantities do not explain.

**Growth-rate arithmetic.** For any $Z = P\,Y$, growth factors multiply: $1+g_Z = (1+g_P)(1+g_Y)$. Because $\ln(1+g)\approx g$ for small $g$, this becomes

$$\boxed{\,g_{PY} \approx g_P + g_Y, \qquad g_{P/Y} \approx g_P - g_Y, \qquad g_{Y^{a}} \approx a\,g_Y.\,}$$

*In words:* growth rates of products add, of ratios subtract, and of powers scale. Nominal growth is inflation plus real growth.

**Doubling time.** At a constant rate $g$, output doubles when $(1+g)^T = 2$, so $T = \ln 2/\ln(1+g) \approx 0.70/g$. That is the [**rule of 70**](../reference.md#rule-of-70): divide 70 by the growth rate in percent.

**Annualizing.** US releases quote quarterly growth as if it lasted a year: a quarterly rate $q$ becomes $(1+q)^4-1$. *In words:* the headline is roughly four times what actually happened in the quarter.

## Picture

![Three growth paths starting at 1. At 1 percent, output doubles after 70 years. At 2 percent it doubles after 35 years and reaches 4. At 3 percent it doubles after 23 years and reaches nearly 8.](assets/01-02-fig1.svg)

## Worked examples

**Example 1 (whose prices?).** Two goods, two years:

| | Year 0 price | Year 0 quantity | Year 1 price | Year 1 quantity |
|---|---|---|---|---|
| Haircuts | 20 | 100 | 22 | 102 |
| Computers | 1,000 | 2 | 600 | 4 |

Nominal GDP: year 0 is $2{,}000 + 2{,}000 = 4{,}000$; year 1 is $2{,}244 + 2{,}400 = 4{,}644$. Up 16.1 percent.

*At year 0 prices*, year 1 is worth $20\cdot102 + 1{,}000\cdot 4 = 6{,}040$. Growth factor $6{,}040/4{,}000 = 1.510$.

*At year 1 prices*, year 0 is worth $22\cdot 100 + 600\cdot 2 = 3{,}400$. Growth factor $4{,}644/3{,}400 = 1.366$.

*Chained:* $\sqrt{1.510 \times 1.366} = 1.436$, so real growth is 43.6 percent. The deflator changes by $1.161/1.436 = 0.808$: prices fell 19 percent on average.

Old prices always give the bigger number when people shift toward what got cheaper, because the old price overvalues exactly the thing that boomed. A fixed base year drifts further from the truth the longer it is kept, which is why the base is updated annually.

**Example 2 (why you'd care): 2025.** US nominal GDP went from 29,381.0 to 30,861.3 billion, real GDP (in chained 2017 dollars) from 23,394.9 to 23,943.3, and the deflator from 125.587 to 128.893.

$$g_{\text{nominal}} = 5.04\%, \qquad g_{\text{real}} = 2.34\%, \qquad g_P = 2.63\%.$$

The shortcut gives $2.34 + 2.63 = 4.97$ percent; the exact product is $1.0234 \times 1.0263 = 1.0504$ ✓. The missing 0.06 (0.07 after rounding) is the cross term $g_P g_Y$, harmless here and dangerous when inflation is large. So about half of 2025's headline growth was prices.

## Watch out

- **You might think** a fall "at a 7.8 percent annual rate" means output is 7.8 percent lower. Output fell 2.0 percent in the quarter; the headline compounds it four times (P3).
- **You might think** a 2 percent fall is undone by a 2 percent rise. After $\times 0.98$ you need $\times 1.0204$. Percentages are taken from different bases.
- **You might think** you can add chained components: chained $C$, $I$ and $G$ do not sum exactly to chained GDP. Use nominal figures for shares, as [1.1](01-01-gdp-three-ways.md) did.

## One-liner

> Nominal growth is price growth plus quantity growth, and the quantity part depends a little on whose prices you count with.

## Problems

**P1 (🟢)** Nominal GDP grows 6.2 percent and the deflator rises 3.1 percent. Find real growth exactly and by the shortcut.

**P2 (🟡)** Two countries start equal. For 40 years, output per person grows 1.5 percent a year in one and 2.5 percent in the other. How long does each take to double, and how much richer is the second at the end?

**P3 (🔴, optional)** Real GDP falls 2.0 percent in one quarter. What annualized rate does the headline report? If the next quarter exactly recovers the loss, what annualized rate is reported then? A commentator says "we fell 7.8 and grew 8.4, so we are ahead". Respond.

<details>
<summary>Solutions</summary>

**P1.** Exactly: $1.062/1.031 = 1.0301$, so real growth is 3.01 percent. Shortcut: $6.2 - 3.1 = 3.1$ percent. The shortcut overstates by about a tenth of a point.

**P2.** Rule of 70: $70/1.5 = 46.7$ years and $70/2.5 = 28$ years (exact values 46.6 and 28.1). After 40 years the first is at $1.015^{40} = 1.814$ and the second at $1.025^{40} = 2.685$. Ratio $2.685/1.814 = 1.480$: the second is 48 percent richer. One point of growth, compounded for a working life, is worth half an economy.

**P3.** The fall: $0.98^4 - 1 = 0.9224 - 1 = -7.8$ percent. Recovering needs a quarterly factor of $1/0.98 = 1.02041$, which annualizes to $1.02041^4 - 1 = +8.4$ percent.

Output is exactly where it started: $0.98 \times (1/0.98) = 1$. The two annualized rates have different bases, and neither describes what a single quarter did. Compare levels, not annualized rates.

</details>

## Connections

- **Backward:** the shortcut is the first-order Taylor expansion of $\ln(1+g)$ from [`calc-refresher` 1.3](../../calc-refresher/lessons/01-03-linearization-and-taylor.md), and the neglected piece $g_Pg_Y$ is the second-order term.
- **Forward:** [1.3](01-03-inflation-and-the-price-index.md) runs the same old-basket, new-basket comparison on prices instead of quantities. [2.5](02-05-growth-accounting-and-why-countries-differ.md) uses the product rule to split growth by source, and [3.2](03-02-the-quantity-theory-and-inflation.md) uses it to turn money growth into inflation. Month-on-month, annualized and year-on-year rates of the same series are compared in [`time-series` 1.1](../../time-series/lessons/01-01-whats-in-a-series.md).
- **Sideways:** in continuous time a constant growth rate is the equation $\dot Y = gY$ of [`ode-refresher`](../../ode-refresher/syllabus.md), with solution $Y_0e^{gt}$.
