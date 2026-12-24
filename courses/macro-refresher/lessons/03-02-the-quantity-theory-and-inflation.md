# Macroeconomics · Lesson 3.2: The quantity theory and inflation

> ⏱ ~15 min · Module 3: Money and interest rates · Builds on: [1.2 Real, nominal, and growth rates](01-02-real-nominal-and-growth-rates.md), [1.3 Inflation and the price index](01-03-inflation-and-the-price-index.md), [3.1 Money and the banks that make it](03-01-money-and-the-banks-that-make-it.md) · Unlocks: [3.4 From the policy rate to the rates that matter](03-04-from-the-policy-rate-to-the-rates-that-matter.md), [4.5 The Phillips curve](04-05-the-phillips-curve.md)

## Why this matters

In July 1946 prices in Hungary doubled about every fifteen hours. No theory of greedy shopkeepers or oil shocks gets you there; a government paying its bills with new money does. The quantity theory explains such episodes almost perfectly. It explains last year's inflation in a rich country badly. This lesson is about why both of those are true, and who pays when prices run away.

## The idea

Suppose everyone woke up with twice the cash and nothing else changed: the same workers, shops and goods. People have more money than they want to hold, so they try to spend it. There are no more goods to buy, so prices rise until the doubled cash is just what people want again, which happens when prices have doubled.

That is the core claim: in the long run, money determines *prices*, not output. It leaves room for one complication, which is how much cash people *want* to hold. If they grow nervous and hoard, more money can sit quietly. If they expect prices to soar, they rush to get rid of it, and prices rise faster than the money does.

And if the government is the one creating the money, it gets to spend it first. Everyone holding the old money pays, in lost purchasing power. Inflation is then a tax, collected without a vote.

## The formal version

Define [**velocity**](../reference.md#velocity) as the number of times a unit of money is spent on final output per year, $V = PY/M$. Rearranged, this is the [**quantity equation**](../reference.md#quantity-equation):

$$M V = P Y.$$

*In words:* money times how often it is used equals the value of what is bought. It is true by the definition of $V$. In growth rates ([1.2](01-02-real-nominal-and-growth-rates.md)):

$$\boxed{\,\pi \approx g_M + g_V - g_Y\,}$$

*In words:* inflation is money growth, plus growth in velocity, minus real growth. For yearly rates this is a shortcut that works when they are small; it is exact for continuously compounded rates.

It becomes the **quantity theory** with two assumptions: $g_Y$ is set by the supply side of Module 2, and velocity is stable. Then money growth passes one for one into inflation.

**The [Fisher effect](../reference.md#fisher-equation).** From [1.3](01-03-inflation-and-the-price-index.md), $i = r + \pi^e$. If the real rate is pinned by saving and investment ([2.3](02-03-saving-investment-and-the-real-interest-rate.md)), then in the long run faster money growth raises expected inflation and *raises* the nominal rate, point for point. In the short run a central bank easing policy *lowers* it. The gap between those two statements is what Module 4 is for.

**[Seigniorage](../reference.md#seigniorage).** Creating money buys goods worth $\Delta M/P$. Here $M$ is only the money the government itself issues, the base of [3.1](03-01-money-and-the-banks-that-make-it.md): deposits created by banks earn it nothing. In a steady state with constant output, money grows at the inflation rate, so as a share of output

$$\text{revenue} = \pi \times \frac{M}{PY}.$$

*In words:* a tax rate (inflation) times a tax base (the money people are willing to hold). The base shrinks as the rate rises, so past some point printing faster raises less.

## Picture

![Seigniorage revenue against steady inflation. It rises to a peak of 3.7 percent of GDP at a log inflation rate of 0.5, then falls. Rates of 0.2 and 1.0 raise the same 2.7 percent.](assets/03-02-fig1.svg)

The horizontal axis is a continuously compounded rate: 0.5 means prices rise by a factor $e^{0.5} = 1.65$ in a year.

## Worked examples

**Example 1 (steady money).** Real output grows 2.5 percent a year and velocity is constant. What money growth delivers 2 percent inflation? $g_M = \pi + g_Y = 2 + 2.5 = 4.5$ percent. If the real rate is 1.5 percent, the nominal rate settles at $3.5$. Raise money growth to 10.5 percent forever and inflation settles at 8 percent and the nominal rate at 9.5, with output unchanged.

**Example 2 (why you'd care): when it works and when it fails.**

*Works: hyperinflation.* The usual threshold is 50 percent a *month*. Compounded, that is $1.5^{12} = 129.7$: prices rise about 130-fold in a year. Real output cannot change by more than a fraction, so in the box the last term is a rounding error. Money growth does the work, and velocity pushes the same way, because nobody wants to hold a melting asset. In nearly every documented case, a government was financing deficits it could not tax or borrow for.

*Fails: 2020.* Between the last quarter of 2019 and the second quarter of 2020, US M2 velocity fell from 1.435 to 1.126, a drop of 21.5 percent. M2 jumped, and people simply held it: they had been sent money and could not go out. Inflation was 1.2 percent that year. Anyone who assumed stable velocity would have forecast an explosion at once. Prices did surge in 2021–22, and economists still argue over how much of that was the money and how much was supply ([5.5](05-05-reading-two-episodes-2008-and-2021-23.md)).

The lesson is about scale. When $g_M$ is hundreds of percent, wobbles in $V$ do not matter. When $g_M$ is 6 and wobbles in $V$ are 5, knowing $M$ tells you little about next year. This is a main reason the Federal Reserve and most others gave up targeting money, from the 1980s on, and target interest rates instead.

## Watch out

- **You might think** $MV = PY$ proves that money causes inflation. It is an accounting identity. The causal claim needs stable velocity and output that is independent of money.
- **You might think** inflation makes a country poorer by its full amount. If all prices, wages and debts rose together, nothing real would change. The damage comes from surprises, from the scramble to avoid holding money, and from prices that do not adjust together.
- **You might think** high interest rates mean tight money. In the long run they usually mean money has been *loose* and people expect inflation.

## One-liner

> Over decades and in disasters, prices follow money; over a year in a stable economy, velocity moves too much for money to tell you.

## Problems

**P1 (🟢)** Money grows 9 percent a year, real output 3 percent, and velocity is constant. Find inflation, by the shortcut and exactly. If the real interest rate is 2 percent, what nominal rate does the Fisher effect predict?

**P2 (🟡)** A household has a mortgage at a fixed 5 percent, agreed when everyone expected 2 percent inflation. Inflation turns out to be 7 percent. Find the expected and realized real rates. Who gains and who loses? Name one group with a 7 percent rise in prices that is roughly unharmed.

**P3 (🔴, optional)** People hold money equal to a fraction $0.2e^{-2\pi}$ of yearly GDP when steady inflation (a continuously compounded rate) is $\pi$. Write seigniorage as a share of GDP, find the inflation rate that maximizes it, and the maximum. A government needs 5 percent of GDP from this source. What happens?

<details>
<summary>Solutions</summary>

**P1.** Shortcut: $9 - 3 = 6$ percent. Exactly: $1.09/1.03 - 1 = 5.8$ percent. Nominal rate: $2 + 6 = 8$ percent.

**P2.** Expected: $5 - 2 = 3$ percent ($1.05/1.02 - 1 = 2.9$). Realized: $1.05/1.07 - 1 = -1.9$ percent. The borrower gains, the lender loses, and nothing was produced: it is a transfer. The household's real debt shrinks each year by more than the interest it pays. Roughly unharmed: anyone whose income rises with prices, such as a retiree on an indexed public pension or a worker with a cost-of-living clause. A retiree on a *fixed* private pension is badly hurt. Averages hide this: who pays depends on who had promised what in nominal terms.

**P3.** $S(\pi) = 0.2\pi e^{-2\pi}$. Then $S'(\pi) = 0.2e^{-2\pi}(1 - 2\pi) = 0$ at $\pi = 0.5$, and $S(0.5) = 0.1e^{-1} = 3.7$ percent of GDP. In ordinary terms that is prices rising by $e^{0.5} - 1 = 65$ percent a year.

No steady inflation rate raises 5 percent. A government that insists will print faster and faster; for a time it gets ahead, because people adjust their holdings with a lag, but as they catch up it must accelerate again. Inflation does not settle at a high level. It explodes, until the budget is fixed or the currency is abandoned. That is Phillip Cagan's 1956 account of hyperinflation. Real money holdings and velocity in this formula are two sides of one thing: $V = 1/(0.2e^{-2\pi})$ rises with $\pi$.

</details>

## Flashback

**From [Lesson 2.5](02-05-growth-accounting-and-why-countries-differ.md) (Growth accounting):** Output grows 5 percent, capital 8 percent and labor 2 percent, with capital's share $0.35$. Find the Solow residual, and split growth in output per worker between capital deepening and productivity.

<details>
<summary>Solution</summary>

$g_A = 5 - 0.35(8) - 0.65(2) = 5 - 2.8 - 1.3 = 0.9$ percent.

Per worker: $g_y = 5 - 2 = 3$ percent. Capital per worker grows $8 - 2 = 6$ percent and contributes $0.35\times6 = 2.1$. Productivity contributes 0.9. Total 3.0 ✓. Seventy percent of this country's catch-up is machines, a pattern that diminishing returns will eventually slow.

</details>

## Connections

- **Backward:** the equation is [1.2](01-02-real-nominal-and-growth-rates.md)'s product rule applied to $MV = PY$, and [3.1](03-01-money-and-the-banks-that-make-it.md) explains why the central bank does not simply choose $M$.
- **Forward:** [4.5](04-05-the-phillips-curve.md) gives the short-run account of inflation, through slack and expectations, and [5.1](05-01-monetary-policy-rules-credibility-and-the-lower-bound.md) shows how an interest-rate rule holds inflation down without ever mentioning $M$.
- **Sideways:** [`economics-of-debt` 5.5](../../economics-of-debt/lessons/05-05-the-fiscal-theory-and-inflating-debt-away.md) treats inflation as a way of repaying less, and [`history-of-debt` 5.2](../../history-of-debt/lessons/05-02-could-germany-pay.md) follows Germany's debts after 1918. P3's hump is a Laffer curve for money; [`economics-of-debt` 5.4](../../economics-of-debt/lessons/05-04-fiscal-limits-and-unpleasant-arithmetic.md) asks how much debt it can support. Falling prices under gold, and what they did to farmers with mortgages, are in [`economic-history` 6.1](../../economic-history/lessons/06-01-money-made-of-gold.md).
