# Macroeconomics · Lesson 4.2: The Keynesian cross and the multiplier

> ⏱ ~15 min · Module 4: The short run · Builds on: [1.1 GDP, measured three ways](01-01-gdp-three-ways.md), [2.2 Consumption and saving](02-02-consumption-and-saving-in-two-periods.md), [4.1 Business cycles](04-01-business-cycles-the-output-gap-and-okuns-law.md) · Unlocks: [4.3 The IS curve](04-03-the-is-curve.md), [5.2 Fiscal policy and the debt](05-02-fiscal-policy-and-the-debt.md)

## Why this matters

In [2.3](02-03-saving-investment-and-the-real-interest-rate.md) extra government spending displaced private investment one for one, and output did not move. In a slump with idle workers that cannot be the whole story: hire someone who had no job, and there is more output. How much more? The answer is a number called the multiplier. Stimulus packages worth hundreds of billions have been defended and attacked on whether it is above or below 1.

## The idea

A town builds a bridge and pays local workers 40. They were idle, so that is 40 of new output. They spend half of it in local shops, 20. The shopkeepers now have 20 more income and spend half, 10. Then 5, and so on. By the end the town's income has risen by $40 + 20 + 10 + 5 + \dots = 80$.

One person's spending is another's income. When there are idle resources to meet the demand, a push at one end travels around the circle, shrinking each time by the part that is saved.

The two conditions matter. There must be *slack*, or the extra demand raises prices instead. And the interest rate must not rise to choke it off. This lesson assumes both: prices fixed, interest rate fixed. The rest of the module relaxes them.

## The formal version

Assume that in the short run firms meet whatever demand appears at going prices. Then output equals planned spending. In a closed economy, with taxes $T$ and investment $I$ given for now,

$$Y = C + I + G, \qquad C = c_0 + c_1(Y - T).$$

Here $c_1$ is the marginal propensity to consume out of current income and $c_0$ is spending that does not depend on it. Substitute and solve:

$$Y = \frac{1}{1-c_1}\,\big(c_0 - c_1T + I + G\big).$$

*In words:* output is a multiple of all the spending that does not itself depend on output. That multiple is the [**multiplier**](../reference.md#multiplier):

$$\boxed{\,\frac{\Delta Y}{\Delta G} = \frac{1}{1-c_1} = 1 + c_1 + c_1^2 + \dots\,}$$

It is the sum of the rounds, a geometric series.

**Taxes.** A tax cut of 1 raises spending at first by only $c_1$, since some is saved: $\Delta Y/\Delta T = -c_1/(1-c_1)$.

**Balanced budget.** Raise $G$ and $T$ together by 1: $\dfrac{1}{1-c_1} - \dfrac{c_1}{1-c_1} = 1$. *In words:* even fully tax-financed purchases raise output one for one in this model, because the government spends all of it and taxpayers would have saved some.

**Leakages.** If taxes take a fraction $t$ of income and a share $m$ of income goes to imports,

$$\frac{\Delta Y}{\Delta G} = \frac{1}{1 - c_1(1-t) + m}.$$

*In words:* each round loses something to the tax office and to foreign producers, so the multiplier is smaller.

## Picture

![Planned spending is a line with slope one half and intercept 500. It crosses the 45-degree line at output 1,000. When spending rises by 40 the line shifts up and the crossing moves to 1,080.](assets/04-02-fig1.svg)

To the right of the crossing, firms produce more than people buy, unsold goods pile up and firms cut back. To the left, stocks run down and they expand. Output is pulled to the crossing.

## Worked examples

**Example 1 (the running economy).** We will use this economy through [5.4](05-04-open-economy-policy-and-the-trilemma.md): $C = 200 + 0.5(Y-T)$, $T = 200$, $G = 220$, and for now $I = 180$. Then

$$Y = \frac{1}{1-0.5}\,(200 - 100 + 180 + 220) = 2\times500 = 1{,}000.$$

Check: $C = 200 + 0.5(800) = 600$ and $600 + 180 + 220 = 1{,}000$ ✓.

$G$ rises by 40: output rises by 80. After four rounds, $40 + 20 + 10 + 5 = 75$ of it has happened. A *tax cut* of 40 raises output by $1\times40 = 40$.

With an income tax of $t = 0.25$ and an import share $m = 0.125$, the multiplier drops from 2 to $1/(1 - 0.375 + 0.125) = 1.33$.

**Example 2 (why you'd care): what do the data say?** Valerie Ramey's 2019 survey finds that most estimates for temporary government *purchases* lie between about 0.6 and 1. Comparisons across US states or regions give more, about 1.8 on average in Gabriel Chodorow-Reich's survey of the same year. Why the difference?

The model tells you where to look. A national estimate includes the central bank's reaction: if it raises interest rates when the government spends, private spending falls. States share one interest rate, so comparing them holds the rate fixed, which is this lesson's assumption. So the multiplier is not a constant of nature. It is large when there is slack and the interest rate does not respond, and small when the central bank offsets it ([4.4](04-04-is-lm-and-the-policy-rate.md)).

For taxes the simple model misses badly: it says $-1$ here, and Ramey reports estimates of $-2$ to $-3$ in studies that isolate tax changes made for reasons unrelated to the economy's state. Taxes change incentives to work and invest as well as cash in hand, and the cross has only cash in hand.

## Watch out

- **You might think** the multiplier means spending pays for itself. With $t = 0.25$ and a multiplier of 1.33, a rise of 40 in $G$ brings in $0.25\times53 = 13$ in taxes. The deficit still grows by 27.
- **You might think** the multiplier works at full employment. If there are no idle resources, extra demand cannot raise $Y$, and we are back in [2.3](02-03-saving-investment-and-the-real-interest-rate.md).
- **You might think** $c_1$ is the same for everyone. Households short of cash have a high MPC ([2.2](02-02-consumption-and-saving-in-two-periods.md)), so *who* receives a transfer changes the multiplier.

## One-liner

> One person's spending is another's income, so with slack and a fixed interest rate a push to demand is multiplied by $1/(1-c_1)$.

## Problems

**P1 (🟢)** $C = 80 + 0.6(Y - T)$, $T = 100$, $I = 100$, $G = 160$. Find equilibrium output, and the effect of raising $G$ by 20.

**P2 (🟡)** In the running economy output is 1,000 and potential is 1,030. Find three ways to close the gap: with $G$ alone, with $T$ alone, and with a balanced-budget change in both. Which costs the budget least, and what is the catch?

**P3 (🔴, optional)** In the running economy every household decides to be thriftier: $c_0$ falls from 200 to 190, with $I$, $G$ and $T$ fixed. Find the new output and total private saving, before and after. Explain the result, and say why [2.3](02-03-saving-investment-and-the-real-interest-rate.md) gave the opposite verdict on thrift.

<details>
<summary>Solutions</summary>

**P1.** $Y = \frac{1}{0.4}(80 - 60 + 100 + 160) = 2.5\times280 = 700$. Check: $C = 80 + 0.6(600) = 440$; $440+100+160 = 700$ ✓. Raising $G$ by 20 adds $2.5\times20 = 50$.

**P2.** The gap is 30. *$G$ alone:* $30/2 = 15$ more. *$T$ alone:* the tax multiplier is $-1$, so cut taxes by 30. *Balanced:* the multiplier is 1, so raise both by 30.

The balanced change adds nothing to the deficit. The catch is that it needs the largest rise in the size of government, and it takes money from people now, which may be hard in a slump. The $G$-only route has the smallest cost among those that borrow, 15 against 30, if there are 15 worth of useful things to buy quickly.

**P3.** $Y = 2(190 - 100 + 180 + 220) = 980$. Private saving is $Y - T - C$. Before: $1{,}000 - 200 - 600 = 200$. After: $C = 190 + 0.5(780) = 580$, so $980 - 200 - 580 = 200$. Unchanged.

Everyone tried to save more and total saving did not move; only income fell. In equilibrium saving equals $I + (G - T) = 180 + 20 = 200$, and those are fixed. This is the **paradox of thrift**.

In 2.3 output was pinned at potential and the *interest rate* adjusted: more saving lowered $r$ and raised investment, so thrift built capital. Here $r$ is stuck and *output* adjusts. Which world you are in depends on whether interest rates can fall enough to turn the extra saving into investment. That is the question of [4.3](04-03-the-is-curve.md).

</details>

## Flashback

**From [Lesson 3.4](03-04-from-the-policy-rate-to-the-rates-that-matter.md) (From the policy rate to the rates that matter):** The one-year rate is 3.0 percent and the two-year rate 3.6. What one-year rate does the market expect next year, if there is no term premium? How does the answer change if the two-year rate includes a term premium of 0.2?

<details>
<summary>Solution</summary>

No premium: $2(3.6) - 3.0 = 4.2$ percent (exactly, $1.036^2/1.03 - 1 = 4.20$). The market expects hikes of 1.2 points.

With a premium of 0.2, the average expected short rate is only $3.4$, so next year's is $2(3.4) - 3.0 = 3.8$ percent. A small premium at the long end changes the implied forecast by twice as much.

</details>

## Connections

- **Backward:** the MPC is [2.2](02-02-consumption-and-saving-in-two-periods.md)'s, which warns that temporary income changes move spending less than permanent ones. The rounds are a geometric series ([`calc-refresher` 3.1](../../calc-refresher/lessons/03-01-series-convergence-tests.md)), convergent because $c_1<1$.
- **Forward:** [4.3](04-03-the-is-curve.md) lets investment depend on the interest rate, and [5.2](05-02-fiscal-policy-and-the-debt.md) counts what stimulus costs in debt.
- **Sideways:** rounds of spending through a network of buyers and sellers are a matrix geometric series, the Leontief inverse of input–output models. Regional multipliers are identified by the shift-share and instrument designs of [`econometrics`](../../econometrics/syllabus.md).
