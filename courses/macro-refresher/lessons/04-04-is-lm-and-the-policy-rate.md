# Macroeconomics · Lesson 4.4: IS–LM and the policy rate

> ⏱ ~15 min · Module 4: The short run · Builds on: [3.1 Money and the banks that make it](03-01-money-and-the-banks-that-make-it.md), [3.3 How a central bank sets the interest rate](03-03-how-a-central-bank-sets-the-interest-rate.md), [4.3 The IS curve](04-03-the-is-curve.md) · Unlocks: [4.6 The three-equation model](04-06-the-three-equation-model.md), [5.4 Open-economy policy and the trilemma](05-04-open-economy-policy-and-the-trilemma.md)

## Why this matters

IS–LM is the diagram everyone who studied macro remembers, and central banks no longer work the way it was drawn. It is still worth knowing, for two reasons. It shows why the size of the fiscal multiplier depends on what the central bank does, which is most of the argument about stimulus. And it explains *why* central banks gave up fixing the money supply and went over to fixing the interest rate.

## The idea

People hold money to buy things, and give up interest to do so. When income rises they want more money. When interest rates rise they economize on it.

Suppose the central bank fixes the amount of money. The economy booms, everyone wants more money for transactions, and there is no more to be had. So people sell bonds to get it, bond prices fall and interest rates rise, until people are content with the money there is. A fixed money supply makes the interest rate rise in booms and fall in slumps *by itself*. That is an automatic brake.

Suppose instead the central bank fixes the rate. Then whatever money people want, it supplies. There is no automatic brake, and also no disturbance when people's taste for money changes on a whim.

Which is better depends on where the trouble comes from.

## The formal version

**[Money demand](../reference.md#money-demand)** in real terms rises with income and falls with the nominal interest rate:

$$\frac{M}{P} = kY - h\,i.$$

*In words:* people hold more money to do more transactions, and less when bonds pay more. With $M$ and $P$ given, the pairs $(Y,i)$ that satisfy this form the [**LM curve**](../reference.md#lm-curve), which slopes up.

The IS curve depends on the real rate, $r = i - \pi^e$. To keep the picture simple, set $\pi^e = 0$ in this lesson, so that $i = r$.

**Fixed money.** Equilibrium is where IS and LM cross. With IS from [4.3](04-03-the-is-curve.md), the effect of government purchases is

$$\frac{\Delta Y}{\Delta G} = \frac{1}{(1-c_1) + \phi k/h}.$$

*In words:* the extra term is the brake. Spending raises income, income raises money demand, that raises the rate, and the rate lowers investment by $\phi$ per point.

**Fixed rate.** The central bank picks $i$ and supplies whatever $M$ is demanded there. LM becomes a horizontal line at the policy rate, and the multiplier is the full $1/(1-c_1)$.

**The rate moves to hold output at potential.** The multiplier is zero. Side by side:

$$\boxed{\,\underbrace{\frac{1}{1-c_1}}_{\text{rate held}} \;>\; \underbrace{\frac{1}{(1-c_1)+\phi k/h}}_{\text{money held}} \;>\; \underbrace{0}_{\text{gap held}}\,}$$

*In words:* the fiscal multiplier depends on what monetary policy does in response.

## Picture

![Two downward-sloping IS curves and an upward-sloping LM curve. After a rise in government purchases, output goes to 1,016 at a rate of 2.4 if money is fixed, and to 1,020 if the rate is held at 2.](assets/04-04-fig1.svg)

## Worked examples

**Example 1 (three multipliers).** The running economy has IS: $Y = 1{,}020 - 10i$. Let money demand be $M/P = 0.5Y - 20i$ and the real money supply 460. Substitute:

$$0.5(1{,}020 - 10i) - 20i = 460 \;\Rightarrow\; 510 - 25i = 460,$$

so $i = 2$ and $Y = 1{,}000$.

Raise $G$ by 10, so $Y = 1{,}040 - 10i$.

| The central bank holds… | $i$ | $Y$ | Multiplier |
|---|---|---|---|
| the interest rate | 2 | 1,020 | 2.0 |
| the money supply | 2.4 | 1,016 | 1.6 |
| output at potential | 4 | 1,000 | 0 |

(Money fixed: $520 - 25i = 460$ gives $i = 2.4$.) The same bridge has three different effects. Someone who quotes "the multiplier" without saying what the central bank is doing has left out half of the answer. Modern central banks sit between the first row and the third: they hold the rate for a while, then respond as output and inflation move.

**Example 2 (why you'd care): why money targets were dropped.** Banks invent a new kind of account and people want to hold 25 more money at every income and rate: $M/P = 0.5Y - 20i + 25$. Nothing has happened to anyone's desire to buy goods.

*Money fixed at 460:* $510 - 25i + 25 = 460$ gives $i = 3$ and $Y = 990$. A recession, caused by a change in banking habits.

*Rate fixed at 2:* the central bank supplies 25 more and output stays at 1,000. Nobody notices.

This is William Poole's 1970 argument. If shocks come mostly from spending, a fixed money supply damps them. If they come mostly from money demand, a fixed rate neutralizes them. From the 1970s financial innovation made money demand erratic, the velocity problem of [3.2](03-02-the-quantity-theory-and-inflation.md), and central banks moved to interest rates.

**The liquidity trap.** Let $I_0$ fall by 15, so $Y = 990 - 10i$. At $i = 0$ output is 990 and money demand is $0.5(990) = 495$. Raise $M/P$ beyond 495 and nothing happens: at zero, bonds and money are equally good and people simply hold the extra. More money cannot help when the interest rate cannot fall. A rise in $G$ of 5 can, with the full multiplier of 2.

## Watch out

- **You might think** a fixed interest rate and a fixed money supply are two names for the same policy. With no shocks they are. After a shock they lead to different output.
- **You might think** the LM curve is "monetary policy". It is money *demand* combined with one particular policy, holding $M$. A central bank that sets the rate has a horizontal line instead.
- **You might think** a fixed rate is safe to hold forever. With prices free to move it is unstable, because higher inflation lowers the real rate ([4.6](04-06-the-three-equation-model.md)). Fixing the rate is a policy for weeks, not decades.

## One-liner

> What a spending shock does depends on whether the central bank holds the money supply, the interest rate or the output gap.

## Problems

**P1 (🟢)** In the running economy ($Y = 1{,}020 - 10i$, $M/P = 0.5Y - 20i$) the real money supply rises from 460 to 485. Find the new rate and output, and investment before and after ($I = 190 - 5i$).

**P2 (🟡)** Confidence falls: $I_0$ drops by 15. Find output if the central bank (a) holds the rate at 2, (b) holds the money supply at 460, (c) does its best with the rate, which cannot go below zero. Rank them, and say what (b) did automatically.

**P3 (🔴, optional)** Derive the fixed-money multiplier $1/[(1-c_1)+\phi k/h]$. What does it become as $h\to\infty$, and as $h \to 0$? Match each case to a claim you have heard in policy debates.

<details>
<summary>Solutions</summary>

**P1.** $510 - 25i = 485$ gives $i = 1$ and $Y = 1{,}010$. Investment goes from 180 to 185, a rise of 5; times the multiplier 2, that is the 10 of extra output ✓.

**P2.** The new IS is $Y = 990 - 10i$.

(a) $Y = 970$.

(b) $495 - 25i = 460$ gives $i = 1.4$, $Y = 976$.

(c) $i = 0$, $Y = 990$. Potential, 1,000, would need $i = -1$.

(c) beats (b) beats (a). Holding money cut the rate automatically, because lower income meant less demand for money. It is a weak version of what an active central bank does deliberately.

**P3.** IS: $Y(1-c_1) = A + G - \phi i$, where $A$ collects the other terms. LM: $i = (kY - M/P)/h$. Substitute: $Y\big[(1-c_1) + \phi k/h\big] = A + G + \phi (M/P)/h$. Hence $\Delta Y/\Delta G = 1/[(1-c_1)+\phi k/h]$.

*$h\to\infty$* (money demand extremely sensitive to the rate, LM flat): the multiplier is $1/(1-c_1)$. This is the liquidity trap, and the claim that fiscal policy is most powerful when interest rates are stuck at zero.

*$h\to0$* (money demand does not respond to the rate, LM vertical): the multiplier goes to 0. This is the strict monetarist claim that with money fixed, government spending only crowds out private spending.

Both sides of that old debate were using one model with different values of $h$. Data on money demand, not logic, separates them.

</details>

## Flashback

**From [Lesson 4.2](04-02-the-keynesian-cross-and-the-multiplier.md) (The Keynesian cross and the multiplier):** An economy has $c_1 = 0.75$, an income tax rate $t = 0.2$ and an import share $m = 0.1$. Find the multiplier. Government purchases rise by 15. Find the change in output and in the budget deficit.

<details>
<summary>Solution</summary>

$c_1(1-t) = 0.6$, so the multiplier is $1/(1 - 0.6 + 0.1) = 2$. Output rises by 30.

Tax revenue rises by $0.2\times30 = 6$, so the deficit rises by $15 - 6 = 9$. Stimulus pays back part of its cost here, 40 percent, and not all.

</details>

## Connections

- **Backward:** the horizontal LM is [3.3](03-03-how-a-central-bank-sets-the-interest-rate.md)'s ample-reserves system seen from a distance, and $kY - hi$ is [3.2](03-02-the-quantity-theory-and-inflation.md)'s velocity made to depend on the interest rate.
- **Forward:** [4.6](04-06-the-three-equation-model.md) replaces LM with a rule for the interest rate. [5.4](05-04-open-economy-policy-and-the-trilemma.md) brings LM back, because under a fixed exchange rate the money supply is no longer the central bank's to choose.
- **Sideways:** two linear equations in two unknowns with a parameter to vary is comparative statics, as in [`micro-refresher` 1.4](../../micro-refresher/lessons/01-04-slutsky-comparative-statics.md).
