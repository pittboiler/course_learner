# Macroeconomics · Lesson 4.6: The three-equation model

> ⏱ ~15 min · Module 4: The short run · Builds on: [4.3 The IS curve](04-03-the-is-curve.md), [4.4 IS–LM and the policy rate](04-04-is-lm-and-the-policy-rate.md), [4.5 The Phillips curve](04-05-the-phillips-curve.md) · Unlocks: [5.1 Monetary policy rules](05-01-monetary-policy-rules-credibility-and-the-lower-bound.md), [`grad-macro` 6.1](../../grad-macro/lessons/06-01-monetary-fiscal-nk.md)

## Why this matters

This is the model in the heads of people who set interest rates. It has three moving parts, all of which you have met: demand, inflation, and a central bank that reacts. Put together they answer the questions that fill the financial pages. What should a central bank do when oil prices jump? How long will it take? Why does everyone insist that rates must go up by *more* than inflation? By the end you can run the answers by hand.

## The idea

Think of a driver holding a car at a steady speed. The hill is a shock. The driver sees the speedometer (inflation) move and presses the pedal (the interest rate). The pedal works on the engine (spending), and the engine on the speed.

Two kinds of shock behave very differently.

A **demand** shock, such as a wave of optimism, pushes output and inflation up *together*. One pedal fixes both: raise the rate, cool spending, done.

A **supply** shock, such as an oil price jump, pushes inflation up and gives no help with output. Now the pedal cannot fix both. Bring inflation down and you must slow the economy. The only choice is how quickly to take the pain, and that is a judgment, not a calculation.

And one rule for the driver: when inflation rises by a point, raising the interest rate by less than a point is pressing the wrong pedal. The *real* rate has fallen, spending rises, and inflation climbs further.

## The formal version

With the output gap $x$, inflation and rates in percent:

$$\begin{aligned}
\text{demand (IS):}\quad & x = -a\,(r - r^n)\\
\text{inflation (Phillips):}\quad & \pi = \pi^e + \kappa\,x + v\\
\text{policy rule:}\quad & r = r^n + \theta_\pi\,(\pi - \pi^*)
\end{aligned}$$

*In words:* output is low when the real rate is above natural; inflation is what was expected, plus how hot the economy runs, plus shocks; and the central bank sets the real rate above natural when inflation is above target $\pi^*$.

What it announces is a *nominal* rate. With $i = r + \pi$ (taking current inflation as the expected rate, for simplicity),

$$i = r^n + \pi + \theta_\pi(\pi - \pi^*).$$

A rise of one point in $\pi$ raises $i$ by $1+\theta_\pi$. The [**Taylor principle**](../reference.md#taylor-principle) is the condition $\theta_\pi>0$: *move the nominal rate by more than inflation has moved*.

**Solving.** Put the rule into the IS curve. $r^n$ drops out:

$$x = -a\theta_\pi(\pi - \pi^*).$$

*In words:* the central bank turns excess inflation into slack. With adaptive expectations ($\pi^e = \pi_{-1}$) and $g = \pi - \pi^*$ for the inflation gap, the Phillips curve gives

$$\boxed{\,g_t = \frac{g_{t-1} + v_t}{1 + \kappa a\theta_\pi}\,}$$

*In words:* each period, inflation closes a fixed fraction of its gap. The more strongly the bank reacts, the faster.

## Picture

![Inflation against the output gap. A supply shock lifts the Phillips curve, and it crosses the downward-sloping policy line at a gap of minus 1 and inflation of 4. Dots then slide down that line toward a gap of zero and inflation of 2.](assets/04-06-fig1.svg)

The grey line is $x = -a\theta_\pi(\pi - \pi^*)$: the pairs of inflation and output the central bank's rule allows.

## Worked examples

Use $a = 1$, $\kappa = 0.5$, $\theta_\pi = 0.5$, $r^n = 2$, $\pi^* = 2$ throughout, so $1 + \kappa a\theta_\pi = 1.25$. The economy starts at rest: $x = 0$, $\pi = 2$, $i = 4$.

**Example 1 (a supply shock).** Energy prices add $v = 2.5$ for one year.

| Year | Inflation gap $g$ | $\pi$ | $x = -0.5g$ | $i$ |
|---|---|---|---|---|
| 1 | $2.5/1.25 = 2.0$ | 4.0 | $-1.0$ | 7.0 |
| 2 | $2.0/1.25 = 1.6$ | 3.6 | $-0.8$ | 6.4 |
| 3 | $1.28$ | 3.28 | $-0.64$ | 5.9 |
| 4 | $1.02$ | 3.02 | $-0.51$ | 5.5 |

The shock lasted a year and the consequences several, because this year's inflation is next year's expectation. Add up all the lost output: $-0.5\times2.0/(1 - 0.8) = -5$ percent of a year's GDP.

Would a different rule have cost less? Total slack must undo the shock: $\kappa\sum x = -v$, so $\sum x = -2.5/0.5 = -5$ *whatever* $\theta_\pi$ is. The rule decides only when the bill is paid (P2).

**Example 2 (why you'd care): demand shocks, seen and unseen.** Confidence falls and $r^n$ drops from 2 to 0.

*Seen.* The central bank puts the new $r^n = 0$ in its rule, sets $r = 0$, and gets $x = 0$ and $\pi = 2$. No trade-off at all: closing the output gap also keeps inflation on target. Economists call this the **divine coincidence**.

*Unseen.* The bank still believes $r^n = 2$. It sets $r = 2 + 0.5g$, and the IS curve gives $x = -(r - 0) = -2 - 0.5g$. The Phillips curve gives $g = 0.5x$. For the first year this gives $x = -1.6$ and $g = -0.8$: a slump, softened a bit because falling inflation makes the bank cut. If the mistake lasts, expectations follow inflation down and it falls further every year. This is how policy errors usually look. Nobody chose the slump; they had the wrong $r^n$.

**And the wrong pedal.** Let $\theta_\pi = -0.25$, so $i$ rises 0.75 for each point of inflation. Then $1 + \kappa a\theta_\pi = 0.875$, and each year's gap is $1/0.875 = 1.14$ times the last. Inflation runs away. Estimates by Richard Clarida, Jordi Galí and Mark Gertler suggest US policy before 1979 responded in roughly this way, and by more than one for one afterwards.

## Watch out

- **You might think** a central bank should always cancel a supply shock. It can hold inflation at 2 only with a deep slump. Most accept a temporary overshoot when expectations are anchored.
- **You might think** a rising nominal rate always means tighter policy. If $\pi$ rose by more, $r$ fell and policy got looser.
- **You might think** the model needs a money supply. It has none. The rate is the instrument, and money adjusts in the background ([4.4](04-04-is-lm-and-the-policy-rate.md)).

## One-liner

> Demand shocks can be cancelled, supply shocks can only be spread out, and neither works unless the rate moves more than inflation.

## Problems

**P1 (🟢)** With the same numbers, the shock is $v = 5$. Find $\pi$, $x$, the real rate and the nominal rate in the first year.

**P2 (🟡)** A tougher central bank has $\theta_\pi = 1.5$. For $v = 2.5$, find the inflation gap and output gap in years 1 and 2, and the total output lost. Compare with Example 1. What is the choice of $\theta_\pi$ really a choice about?

**P3 (🔴, optional)** Now suppose expectations are anchored: $\pi^e = 2$ always. Repeat Example 1 ($\theta_\pi = 0.5$, $v = 2.5$ for one year). Find $\pi$, $x$ and the total output lost. Put a number on what credibility is worth in this example.

<details>
<summary>Solutions</summary>

**P1.** $g = 5/1.25 = 4$, so $\pi = 6$. $x = -0.5\times4 = -2$. Real rate $r = 2 + 0.5\times4 = 4$. Nominal rate $i = 4 + 6 = 10$. From 4 to 10 in a year is violent, and the *real* rate has gone up only 2.

**P2.** $1 + 0.5\times1.5 = 1.75$. Year 1: $g = 2.5/1.75 = 1.43$, $x = -1.5\times1.43 = -2.14$. Year 2: $g = 0.82$, $x = -1.22$. Total: $-2.14/(1 - 1/1.75) = -5.0$ percent, the same as before.

| | Peak inflation | Worst gap | Total lost |
|---|---|---|---|
| $\theta_\pi = 0.5$ | 4.0 | $-1.0$ | $-5$ |
| $\theta_\pi = 1.5$ | 3.4 | $-2.1$ | $-5$ |

It is a choice about *timing and shape*: a short sharp slump with less inflation, or a long mild one with more. If people dislike deep recessions more than proportionately, patience is better. If high inflation would itself loosen expectations, toughness is.

**P3.** $g = \kappa x + v$ and $x = -\theta_\pi g$, so $g = 2.5/1.25 = 2$: $\pi = 4$ and $x = -1$ in year 1, as before. But next year $\pi^e$ is 2 again and $v = 0$, so $g = 0$ and $x = 0$.

Total output lost: 1 percent instead of 5. Credibility is worth 4 percent of a year's output here, for one shock. The first year looks identical in both worlds, which is what makes it so hard to know, while it is happening, which one you are in.

</details>

## Flashback

**From [Lesson 4.3](04-03-the-is-curve.md) (The IS curve):** $C = 100 + 0.75(Y-T)$, $T = 200$, $G = 200$, $I = 170 - 4r$, and $Y^n = 1{,}200$. Find the IS curve, the natural rate, and the output gap at $r = 3$. Then $I_0$ falls by 20. What is the new natural rate?

<details>
<summary>Solution</summary>

Multiplier 4: $Y = 4(100 - 150 + 170 + 200) - 16r = 1{,}280 - 16r$.

$1{,}280 - 16r^n = 1{,}200$ gives $r^n = 5$. At $r = 3$: $Y = 1{,}232$ and $x = 32/1{,}200 = +2.7$ percent.

After the fall, $Y = 1{,}200 - 16r$, so $r^n = 0$. It dropped by $20/4 = 5$ points, the shock divided by $\phi$.

</details>

## Connections

- **Backward:** the three equations are [4.3](04-03-the-is-curve.md), [4.5](04-05-the-phillips-curve.md), and a rule that takes the place of [4.4](04-04-is-lm-and-the-policy-rate.md)'s LM curve. $g_t = g_{t-1}/1.25$ is the same geometric decay as unemployment in [1.4](01-04-unemployment-stocks-and-flows.md).
- **Forward:** [5.1](05-01-monetary-policy-rules-credibility-and-the-lower-bound.md) confronts the rule with actual numbers and with the floor at zero. [`grad-macro` 6.1](../../grad-macro/lessons/06-01-monetary-fiscal-nk.md) and [6.2](../../grad-macro/lessons/06-02-policy-rules-taylor-principle.md) rebuild the model with forward-looking households and firms, where the Taylor principle becomes a condition for a unique equilibrium.
- **Sideways:** a rule that reacts to a deviation and closes a fixed share of it is proportional feedback control, the subject of [`control-systems`](../../control-systems/syllabus.md).
