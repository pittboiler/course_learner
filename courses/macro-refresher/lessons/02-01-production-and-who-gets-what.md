# Macroeconomics · Lesson 2.1: Production and who gets what

> ⏱ ~15 min · Module 2: The long run · Builds on: [1.1 GDP, measured three ways](01-01-gdp-three-ways.md), [`micro-refresher` 3.1](../../micro-refresher/lessons/03-01-technology-production.md) and [3.3](../../micro-refresher/lessons/03-03-profit-maximization-supply.md) · Unlocks: [2.2 Consumption and saving](02-02-consumption-and-saving-in-two-periods.md), [2.4 The Solow model](02-04-the-solow-model.md)

## Why this matters

Over the long run an economy produces what its workers, machines and know-how allow, not what its central bank wishes. This lesson builds that supply side in one equation and then answers a loaded question with it: of everything produced, how much goes to workers and how much to the owners of capital? The same equation explains why wages track productivity and why, in this model, a wage floor above the market rate costs jobs.

## The idea

Give an office more people and no more desks, and each extra person adds less than the last. Firms hire until the last worker brings in just what they are paid. Since every worker is as replaceable as that last one, everyone earns the last worker's contribution, though the earlier ones added more. The surplus on the earlier hires is what pays for the desks.

So the split between labor and capital is not a separate decision. It falls out of how quickly returns diminish. In the production function economists use most, the split turns out to be a constant, which roughly matched US data for most of the twentieth century.

## The formal version

The [**aggregate production function**](../reference.md#aggregate-production-function), in Cobb–Douglas form:

$$Y = A\,K^{\alpha}L^{1-\alpha}, \qquad 0<\alpha<1.$$

*In words:* output $Y$ depends on capital $K$, labor $L$, and total factor productivity $A$, which stands for everything that lets the same inputs yield more. Doubling $K$ and $L$ together doubles $Y$ (constant returns to scale).

A competitive firm hires until each input's [marginal product](../reference.md#marginal-product) equals its real price:

$$\boxed{\,w = \frac{\partial Y}{\partial L} = (1-\alpha)\frac{Y}{L}, \qquad R = \frac{\partial Y}{\partial K} = \alpha\frac{Y}{K}\,}$$

where $w$ is the **real wage** (in units of output) and $R$ the **rental rate** of a unit of capital. *In words:* the wage is a fixed fraction of output per worker, and capital's rental rate is a fixed fraction of output per machine.

**Shares.** Multiply out: $wL = (1-\alpha)Y$ and $RK = \alpha Y$. The two add to $Y$, so nothing is left for economic profit, and

$$\text{labor's share} = 1-\alpha, \qquad \text{capital's share} = \alpha,$$

whatever $K$, $L$ and $A$ are. *In words:* with this technology, more capital or more labor raises the total paid to each side by the same percentage, so the split never moves. A common calibration is $\alpha \approx 1/3$.

**Rental rate and interest rate.** A machine that depreciates at rate $\delta$ must earn enough to cover its wear and still match a loan, so

$$R = r + \delta \quad\Longrightarrow\quad r = \alpha\frac{Y}{K} - \delta.$$

*In words:* the real interest rate is the marginal product of capital, net of wear.

**Growth form.** From $w = (1-\alpha)Y/L$ and the growth rules of [1.2](01-02-real-nominal-and-growth-rates.md),

$$g_w = g_{Y/L} \quad\text{when the labor share is constant.}$$

*In words:* over the long run, real wages grow as fast as output per worker.

## Picture

![The marginal product of labor falls as workers are added. At 125 workers it equals the wage of 2.67. The rectangle below the wage is the wage bill, 333. The area between the curve and the wage line is capital's income, 167.](assets/02-01-fig1.svg)

## Worked examples

**Example 1 (the split).** Let $A = 2$, $K = 1{,}000$, $L = 125$, $\alpha = 1/3$. Then $K^{1/3} = 10$ and $L^{2/3} = 25$, so $Y = 2\cdot10\cdot25 = 500$.

$$w = \tfrac23\cdot\tfrac{500}{125} = 2.67, \qquad R = \tfrac13\cdot\tfrac{500}{1{,}000} = 0.167.$$

Labor receives $2.667\times125 = 333$ and capital $0.1667\times 1{,}000 = 167$, total $500$ ✓. With depreciation of 6 percent, the real interest rate is $16.7 - 6 = 10.7$ percent.

**Example 2 (why you'd care): more workers.** The labor force grows 10 percent overnight, through immigration, say, with capital unchanged. Since $w = (1-\alpha)A(K/L)^{\alpha}$ and $R = \alpha A(K/L)^{-(1-\alpha)}$,

$$\frac{w'}{w} = 1.1^{-1/3} = 0.969, \qquad \frac{R'}{R} = 1.1^{2/3} = 1.066.$$

Wages fall 3.1 percent and the return to capital rises 6.6 percent. That is the short-run answer in a model with one kind of worker. But a higher return attracts investment, and once $K$ has also grown 10 percent, $K/L$ is back where it was, and so are $w$ and $R$, in an economy 10 percent larger. Much of the empirical argument over immigration and wages is about how fast that adjustment happens and how different kinds of workers combine, both of which this model assumes away.

## Watch out

- **You might think** labor's share falls when machines become more abundant. Under Cobb–Douglas it cannot: $R$ falls by enough that capital's total income grows only as fast as the wage bill. Measured labor shares *have* drifted in recent decades in many countries, which is evidence against exact Cobb–Douglas.
- **You might think** $R$ and $r$ are the same. $R$ is what a machine earns; $r = R - \delta$ is what is left after it wears out.
- **You might think** "paid their marginal product" is a moral claim. It is a description of competitive hiring. Where employers have market power ([`micro-refresher` 4.2](../../micro-refresher/lessons/04-02-monopoly-price-discrimination.md)'s logic applied to hiring), pay can sit below marginal product.

## One-liner

> Each input earns its marginal product, so with constant returns and Cobb–Douglas technology the pie splits in fixed proportions, and wages grow with output per worker.

## Problems

**P1 (🟢)** An economy has $\alpha = 0.30$, a capital–output ratio $K/Y = 3$, and depreciation $\delta = 0.05$. Find the rental rate, the real interest rate and labor's share.

**P2 (🟡)** In Example 1's economy a law sets the real wage 4.2 percent above its market level, at $w = 2.778$, with capital fixed. How many workers are hired, and what happens to the total wage bill?

**P3 (🔴, optional)** From 1987 to 2025 output per hour in US private nonfarm business grew 2.0 percent a year. Suppose a researcher deflates wages by the CPI and finds real pay growing 1.2 percent a year. Using $wL = (\text{share})\times Y$, list every place the missing 0.8 points can be hiding.

<details>
<summary>Solutions</summary>

**P1.** $R = \alpha Y/K = 0.30/3 = 0.10$. $r = 0.10 - 0.05 = 5$ percent. Labor's share $= 0.70$.

**P2.** With $K=1{,}000$, labor demand is $w = \tfrac23\cdot 20\,L^{-1/3} = \tfrac{40}{3}L^{-1/3}$, so $L = \left(\tfrac{40/3}{w}\right)^3$. At $w = 2.778$: $L = 4.8^3 = 110.6$. Employment falls 11.5 percent, from 125. The wage bill is $2.778\times110.6 = 307$, down 7.8 percent from 333.

The elasticity of labor demand here is $-1/\alpha = -3$, which is large because the marginal product of labor falls slowly when $\alpha$ is small. It would be larger still if capital could leave. Estimated job losses from actual minimum wages are far smaller and much argued over. The model has one kind of worker in one competitive market, and employer market power alone can overturn its prediction.

**P3.** Output per hour is measured in units of output and pay in units of consumer goods. Write consumer real pay per hour as

$$\frac{W}{P_C} = (\text{labor share})\times\frac{Y}{L}\times\frac{P_Y}{P_C}.$$

Taking growth rates, pay growth equals productivity growth, plus growth of the labor share, plus growth of output prices relative to consumer prices. The missing 0.8 can be (i) a falling labor share, (ii) consumer prices rising faster than output prices, for instance because investment goods got cheaper or because the CPI runs above other indexes ([1.3](01-03-inflation-and-the-price-index.md)), or (iii) measurement: if "pay" omits benefits such as employer health insurance, or is the *median* worker's while productivity is a mean, then rising benefits or rising inequality fill the gap. Each candidate is a different story with different remedies, so the gap alone settles nothing.

</details>

## Flashback

**From [Lesson 1.3](01-03-inflation-and-the-price-index.md) (Inflation and the price index):** A student's basket is 4 coffees at 3 and 2 books at 14. Next year coffee is 3.60 and a book 14.70. Find the student's inflation rate, and the real return on a savings account that paid 6 percent.

<details>
<summary>Solution</summary>

Old cost: $4(3)+2(14) = 40$. New cost: $4(3.60) + 2(14.70) = 14.40 + 29.40 = 43.80$. Inflation $= 43.80/40 - 1 = 9.5$ percent.

Real return: $1.06/1.095 - 1 = -3.2$ percent. The balance grew and buys less. (Coffee rose 20 percent and books 5, but books are 70 percent of the basket, so the average sits nearer 5.)

</details>

## Connections

- **Backward:** $w = $ marginal product is the hiring rule of [`micro-refresher` 3.3](../../micro-refresher/lessons/03-03-profit-maximization-supply.md) applied to a whole economy, and the exhaustion of output is Euler's theorem for constant-returns functions ([`micro-refresher` 3.1](../../micro-refresher/lessons/03-01-technology-production.md)).
- **Forward:** [2.4](02-04-the-solow-model.md) lets $K$ accumulate and finds where it settles. [2.5](02-05-growth-accounting-and-why-countries-differ.md) uses the shares $\alpha$ and $1-\alpha$ as weights to split growth by source.
- **Sideways:** the same function with $r$ and $w$ read off as derivatives is where [`grad-macro` 1.6](../../grad-macro/lessons/01-06-recursive-competitive-equilibrium.md) starts its competitive equilibrium.
