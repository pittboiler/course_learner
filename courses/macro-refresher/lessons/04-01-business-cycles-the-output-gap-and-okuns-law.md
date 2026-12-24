# Macroeconomics · Lesson 4.1: Business cycles, the output gap, and Okun's law

> ⏱ ~15 min · Module 4: The short run · Builds on: [1.2 Real, nominal, and growth rates](01-02-real-nominal-and-growth-rates.md), [1.4 Unemployment: stocks and flows](01-04-unemployment-stocks-and-flows.md), [2.1 Production and who gets what](02-01-production-and-who-gets-what.md) · Unlocks: [4.2 The Keynesian cross](04-02-the-keynesian-cross-and-the-multiplier.md), [4.5 The Phillips curve](04-05-the-phillips-curve.md)

## Why this matters

Modules 2 and 3 described an economy that uses what it has. Between December 2007 and June 2009 the United States did not. The same workers, factories and know-how produced 4 percent less, and millions of people who wanted work had none. Nothing in the production function explains that. This lesson gives you the vocabulary for it: a benchmark for what the economy *could* produce, a measure of the shortfall, and a rule that turns the shortfall into jobs.

## The idea

Picture a restaurant with tables, cooks and food for 100 diners a night. That is its capacity. Some nights 85 come and cooks stand idle. On a festival night 105 squeeze in, and everyone is paid overtime. Capacity grows slowly, as it adds tables. Attendance swings around it.

An economy is similar. Its capacity, **potential output**, follows the slow forces of Module 2. Actual output swings around it with spending. The percentage difference is the **output gap**, and it is the single most useful number in short-run macro: a negative gap means idle people and machines, a positive one means everyone stretched and prices under pressure.

One caution before we use it: nobody observes capacity. You can count the diners. You have to guess how many could have been served.

## The formal version

Let $Y$ be real GDP and $Y^n$ [**potential output**](../reference.md#potential-output), what the economy produces with normal use of labor and capital. The [**output gap**](../reference.md#output-gap) is

$$x = \frac{Y - Y^n}{Y^n}.$$

*In words:* how far output is from capacity, as a percentage.

**[Okun's law](../reference.md#okuns-law).** Producing less takes fewer workers, but unemployment moves by *less* than output, because firms keep staff on shorter hours, and some who lose jobs stop looking. Empirically,

$$\boxed{\,u - u^n = -\,b\,x, \qquad b \approx 0.5\,}$$

where $u^n$ is the unemployment rate when $x = 0$. *In words:* each extra point of output gap goes with about half a point of unemployment. For the United States, careful estimates put $b$ between 0.4 and 0.5, and the relation has been fairly stable since 1948.

Taking changes over a year gives the version you can use on the news:

$$\Delta u \approx -\,b\,(g_Y - g_{Y^n}).$$

*In words:* unemployment falls only when output grows *faster than potential*. Growth at the potential rate leaves unemployment where it is.

**Recessions.** A [**recession**](../reference.md#recession) runs from a peak in activity to the next trough. In the United States a committee of the National Bureau of Economic Research dates them, looking at depth, breadth and duration across output, employment and income. The popular "two quarters of falling GDP" is a rule of thumb, not the definition.

## Picture

![Potential output is a dashed rising line. Actual output rises above it to a peak, falls to a trough during a shaded recession, then grows back. The gap between the lines is still open well after the trough.](assets/04-01-fig1.svg)

Look at the point marked *gap*. The recession is over, output is growing, and the economy is still further below potential than at any time before the downturn. "The recession ended" and "things are back to normal" are different claims, often separated by years.

## Worked examples

**Example 1 (from gap to jobs).** Potential is 25,000, actual output 24,250, and $u^n = 4.5$ percent. The gap is $-750/25{,}000 = -3$ percent, so $u = 4.5 + 0.5\times3 = 6.0$ percent. In a labor force of 170 million, the extra 1.5 points are about 2.6 million people.

**Example 2 (why you'd care): the Great Recession.** From the fourth quarter of 2007 to the second quarter of 2009, US real GDP fell 4.3 percent. Potential did not stand still: at the time it was thought to be growing about 2.2 percent a year, or 3.3 percent over those six quarters. So relative to potential, output fell by about $4.3 + 3.3 = 7.6$ percent.

With $b = 0.45$, Okun's law predicts a rise in unemployment of $0.45\times7.6 = 3.4$ points. The actual rise, from 5.0 percent in December 2007 to 9.5 in June 2009, was 4.5, and the rate went on to peak at 10.0 in October, after the recession was officially over.

Two lessons. The law gets the direction and most of the size, but it is a regularity with sizeable misses. And had you looked only at the 4.3 percent fall you would have predicted 1.9 points, because you would have forgotten that a growing economy must grow just to stand still.

## Watch out

- **You might think** positive growth means falling unemployment. Growth of 1 percent with potential growing 2 *raises* unemployment by about half a point.
- **You might think** a recession is two falling quarters. The 2020 recession lasted two months, February to April. In early 2022 the first data showed two falling quarters; no recession was declared, and later revisions turned one of them positive.
- **You might think** the gap is data. $Y^n$ is an estimate, and it gets revised, sometimes by more than the gap itself. Policy made on a wrong estimate goes wrong ([5.1](05-01-monetary-policy-rules-credibility-and-the-lower-bound.md)).

## One-liner

> Measure output against what the economy could produce: each point below potential costs about half a point of unemployment.

## Problems

**P1 (🟢)** Potential output is 25,000 and actual 24,500. The natural unemployment rate is 4.2 percent and $b = 0.5$. Find the gap and predicted unemployment.

**P2 (🟡)** Unemployment is 6 percent and a government promises 5 percent within a year. Potential grows 2 percent and $b = 0.5$. How fast must output grow? The economy then grows 2.5 percent, and the minister calls it "strong growth". What happened to unemployment?

**P3 (🔴, optional)** Between 1945 and 2020 the average US contraction lasted 10.3 months and the average expansion 64.2. What fraction of the time was the economy in recession? Explain why the fraction of the time output was *below potential* must have been larger, and why this matters for judging whether an economy is healthy.

<details>
<summary>Solutions</summary>

**P1.** $x = -500/25{,}000 = -2$ percent, so $u = 4.2 + 0.5(2) = 5.2$ percent.

**P2.** Need $\Delta u = -1 = -0.5(g_Y - 2)$, so $g_Y = 4$ percent. At 2.5 percent, $\Delta u = -0.5(0.5) = -0.25$: unemployment falls to 5.75. Most of the 2.5 percent only kept pace with a growing labor force and rising productivity. Strong growth has to be judged against potential.

**P3.** $10.3/(10.3+64.2) = 13.8$ percent of months, about one in seven.

A recession covers only the way *down*, from peak to trough. At the trough the gap is near its widest, and it goes on widening until growth passes the potential rate, yet the recession is over. Every month of the recovery until output regains potential is also below potential. So time below capacity includes the last part of most contractions plus a long stretch of the following expansion.

An economy can therefore spend most of its life "expanding" while wasting capacity for years, as the United States did after 2009. The question to ask is where the level is relative to potential, not whether the last quarter was positive.

</details>

## Flashback

**From [Lesson 3.3](03-03-how-a-central-bank-sets-the-interest-rate.md) (How a central bank sets the interest rate):** In a week when many taxes are due, the Treasury's account at the central bank rises by 150 billion, and money funds withdraw 50 billion from the reverse repo facility. The central bank buys and sells nothing. What happens to bank reserves? To the overnight rate, if reserves are ample?

<details>
<summary>Solution</summary>

Total liabilities are unchanged, since assets are. Taxpayers' banks pay the Treasury 150, which drains reserves by 150. The funds' 50 leaves reverse repos and lands in bank accounts, which adds 50. Reserves **fall by 100**.

With ample reserves the demand curve is flat there, so the overnight rate stays near the interest rate on reserves. If the drain pushed reserves back onto the sloping part, the rate would start to rise, which is the sign central banks watch for.

</details>

## Connections

- **Backward:** $Y^n$ is the output of [2.1](02-01-production-and-who-gets-what.md) and [2.4](02-04-the-solow-model.md) with labor at its natural rate, $u^n$ being the steady state of [1.4](01-04-unemployment-stocks-and-flows.md).
- **Forward:** the rest of this module explains the gap. [4.2](04-02-the-keynesian-cross-and-the-multiplier.md) and [4.3](04-03-the-is-curve.md) say what sets $x$; [4.5](04-05-the-phillips-curve.md) says what $x$ does to inflation.
- **Sideways:** [`grad-macro` 4.1](../../grad-macro/lessons/04-01-real-business-cycle.md) takes the opposite starting point, that fluctuations are movements *in* $Y^n$, and asks how far that goes. How badly the gap is measured at the time, before later data arrive, is in [`time-series` 4.3](../../time-series/lessons/04-03-filling-gaps-and-splitting-trend-from-cycle.md).
