# Macroeconomics · Lesson 4.3: The IS curve

> ⏱ ~15 min · Module 4: The short run · Builds on: [2.3 Saving, investment, and the real interest rate](02-03-saving-investment-and-the-real-interest-rate.md), [3.4 From the policy rate to the rates that matter](03-04-from-the-policy-rate-to-the-rates-that-matter.md), [4.2 The Keynesian cross](04-02-the-keynesian-cross-and-the-multiplier.md) · Unlocks: [4.4 IS–LM and the policy rate](04-04-is-lm-and-the-policy-rate.md), [4.6 The three-equation model](04-06-the-three-equation-model.md)

## Why this matters

A central bank sets an interest rate. It does not hire anyone. The IS curve is the link: for each real interest rate, how much will the economy produce? It also contains the most important unobservable in monetary policy, the interest rate that would keep the economy exactly at capacity. When people argue whether policy is "tight" or "loose", that is the number they disagree about.

## The idea

Cheaper borrowing makes more projects worth doing: a firm builds the warehouse, a family buys the house. That is extra spending, the multiplier spreads it, and output rises. So lower real rates go with higher output. Draw it and you have a downward-sloping curve.

Now ask what happens when people become gloomy and want to spend less at *every* interest rate. The curve shifts left. If the central bank leaves the rate alone, output falls. To prevent that it has to cut, and there is some lower rate that would restore the old level of output.

So the right question about an interest rate is not "is it high or low?" but "is it high or low *compared with the rate that would keep us at capacity today*?" That rate moves with the mood of spenders, and a policy that never changed could go from loose to tight without anyone touching it.

## The formal version

Take the cross of [4.2](04-02-the-keynesian-cross-and-the-multiplier.md) and let investment respond to the real rate: $I = I_0 - \phi\,r$, with $r$ in percent. ($\phi$ is how much investment falls per point.) Then

$$Y = \frac{1}{1-c_1}\,\big(c_0 - c_1T + I_0 + G\big) - \frac{\phi}{1-c_1}\,r.$$

*In words:* this is the [**IS curve**](../reference.md#is-curve). Output falls with the real rate, by the investment lost times the multiplier. Anything in the bracket shifts the curve.

The [**natural rate of interest**](../reference.md#natural-rate-of-interest) $r^n$ is the real rate at which the IS curve gives $Y = Y^n$. Subtract that case from the general one and divide by $Y^n$:

$$\boxed{\,x = -\,a\,(r - r^n)\,}, \qquad a = \frac{\phi}{(1-c_1)\,Y^n}.$$

*In words:* the output gap depends only on how far the real rate is from the natural rate. Above it, output is below potential; below it, above.

This **gap form** is worth the algebra. Every demand shock, whether from confidence, government purchases, foreign demand or credit spreads, is now a movement in one number, $r^n$. A rise in $G$ raises $r^n$; a collapse of confidence lowers it, possibly below zero.

The rate that belongs here is the one borrowers face. If the central bank steers $r$ and firms pay $r$ plus a spread ([3.4](03-04-from-the-policy-rate-to-the-rates-that-matter.md)), a wider spread acts exactly like a fall in $r^n$ (P2).

## Picture

![Two parallel downward-sloping IS curves. On the first, a real rate of 2 gives potential output of 1,000. After a rise in government purchases, the rate of 2 gives 1,020, and it takes a rate of 4 to return output to 1,000.](assets/04-03-fig1.svg)

## Worked examples

**Example 1 (the running economy).** Keep $C = 200 + 0.5(Y-T)$, $T = 200$, $G = 220$, and let $I = 190 - 5r$. The multiplier is 2, so

$$Y = 2(200 - 100 + 190 + 220) - 10r = 1{,}020 - 10r.$$

With $Y^n = 1{,}000$, the natural rate solves $1{,}020 - 10r = 1{,}000$: $r^n = 2$. Each point of $r$ costs 10 of output, 1 percent of potential, so $a = 1$ and $x = -(r-2)$ with everything in percent.

Now $G$ rises by 10. The curve becomes $Y = 1{,}040 - 10r$. At an unchanged $r = 2$ output is 1,020, a gap of $+2$ percent. The new natural rate is 4. A central bank that wants no gap must raise the real rate by two points, and then investment falls by 10, exactly the rise in $G$. That is [2.3](02-03-saving-investment-and-the-real-interest-rate.md)'s crowding out, arriving as a policy choice.

**Example 2 (why you'd care): when the natural rate goes negative.** Firms lose confidence and $I_0$ falls by 15, from 190 to 175. The curve is now $Y = 990 - 10r$.

- At $r = 2$, output is 970: a gap of $-3$ percent, or by Okun's law about 1.5 points of unemployment.
- The natural rate is $r^n = -1$. Output reaches potential only if borrowers are, in real terms, paid to borrow.

Can a central bank do that? The nominal rate cannot go much below zero, since people can hold cash. With $i = 0$, the real rate is $r = -\pi^e$. If people expect 2 percent inflation, $r$ can reach $-2$ and the job is done. If they expect only 0.5 percent, the lowest real rate is $-0.5$, output is $990 + 5 = 995$, and a gap of $-0.5$ percent remains with nothing left to cut. This is the **zero lower bound**, and it is one reason central banks aim for 2 percent inflation, not zero ([5.1](05-01-monetary-policy-rules-credibility-and-the-lower-bound.md)).

## Watch out

- **You might think** the IS curve says interest rates cause output. It is a set of equilibrium pairs: given a rate, this is the output consistent with it. What sets the rate comes next.
- **You might think** a low interest rate means loose policy. In Example 2 a real rate of 0 is *tight*, because $r^n = -1$.
- **You might think** the natural rate is a constant you can look up. It shifts with every demand shock and is only estimated, with wide error bands.

## One-liner

> Output is below potential exactly when the real rate is above the natural rate, and shocks to demand are shocks to the natural rate.

## Problems

**P1 (🟢)** In the running economy ($Y = 1{,}020 - 10r$, $Y^n = 1{,}000$), the real rate is 3 percent. Find output and the gap. Then taxes are cut by 20. Find the new IS curve and natural rate.

**P2 (🟡)** In the running economy the central bank keeps the safe real rate at 2 percent, but a banking scare adds 2 points to what firms pay, so $I = 190 - 5(r+2)$. Find output, the gap, and the natural rate measured in terms of the safe rate $r$. What must the central bank do?

**P3 (🔴, optional)** Suppose $c_1$ were $0.6$ instead of $0.5$, with $\phi = 5$ and $Y^n = 1{,}000$. Find $a$. Show that such an economy is both more exposed to a given shock to $I_0$ and more responsive to the interest rate, and that the change in $r^n$ caused by a shock to $I_0$ does not depend on $c_1$ at all.

<details>
<summary>Solutions</summary>

**P1.** $Y = 1{,}020 - 30 = 990$, so $x = -1$ percent. (Gap form: $-(3-2) = -1$ ✓.)

The tax cut raises $c_0 - c_1T$ by $0.5\times20 = 10$, so the curve shifts by $2\times10 = 20$: $Y = 1{,}040 - 10r$ and $r^n = 4$. At $r = 3$ output is now 1,010.

**P2.** $I = 180 - 5r$, so $Y = 2(200-100+180+220) - 10r = 1{,}000 - 10r$. At $r = 2$: $Y = 980$, gap $-2$ percent. The natural safe rate solves $1{,}000 - 10r = 1{,}000$: $r^n = 0$. It fell by exactly the spread, 2 points. The central bank must cut the safe real rate from 2 to 0 merely to keep firms' borrowing cost where it was. Holding steady would be a tightening.

**P3.** Multiplier $1/0.4 = 2.5$, so $a = 5\times2.5/1{,}000 = 1.25$ percent of output per point.

At a fixed rate, a fall of $\Delta$ in $I_0$ cuts output by $2.5\Delta$ instead of $2\Delta$: more exposed. A cut of one point in $r$ raises it by 12.5 instead of 10: more responsive.

At $Y = Y^n$ the curve requires $c_0 - c_1T + I_0 + G - \phi r^n = (1-c_1)Y^n$. Holding the rest fixed, $\phi\,\Delta r^n = \Delta I_0$, so $\Delta r^n = \Delta I_0/\phi$, with no $c_1$. The multiplier amplifies the shock and the cure equally, so the *rate cut* needed is the same. What a larger multiplier raises is the cost of not making it.

</details>

## Flashback

**From [Lesson 4.1](04-01-business-cycles-the-output-gap-and-okuns-law.md) (Business cycles, the output gap, and Okun's law):** Potential output is 2,000 and grows 2 percent a year. Actual output is 1,940. With $u^n = 4.5$ percent and $b = 0.4$, find unemployment. Roughly how fast must output grow to close the gap in two years?

<details>
<summary>Solution</summary>

$x = -60/2{,}000 = -3$ percent, so $u = 4.5 + 0.4(3) = 5.7$ percent.

It must grow with potential (2 percent) and make up 3 points over two years (1.5 a year): about 3.5 percent a year. Exactly: potential in two years is $2{,}000\times1.02^2 = 2{,}080.8$, and $(2{,}080.8/1{,}940)^{1/2} - 1 = 3.6$ percent.

</details>

## Connections

- **Backward:** this is [2.3](02-03-saving-investment-and-the-real-interest-rate.md)'s saving–investment market with income allowed to move; "IS" stands for investment equals saving.
- **Forward:** [4.4](04-04-is-lm-and-the-policy-rate.md) adds what sets the rate, and [4.6](04-06-the-three-equation-model.md) uses the gap form as its first equation.
- **Sideways:** [`grad-macro` 4.4](../../grad-macro/lessons/04-04-nominal-rigidities-new-keynesian.md) derives an IS curve from the Euler equation of [2.2](02-02-consumption-and-saving-in-two-periods.md), which adds *expected future* output to the right-hand side. That one extra term is why forward guidance can work.
