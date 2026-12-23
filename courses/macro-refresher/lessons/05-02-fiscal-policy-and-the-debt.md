# Macroeconomics · Lesson 5.2: Fiscal policy and the debt

> ⏱ ~15 min · Module 5: Policy and the open economy · Builds on: [1.2 Real, nominal, and growth rates](01-02-real-nominal-and-growth-rates.md), [4.2 The Keynesian cross](04-02-the-keynesian-cross-and-the-multiplier.md), [4.4 IS–LM and the policy rate](04-04-is-lm-and-the-policy-rate.md) · Unlocks: [5.4 Open-economy policy and the trilemma](05-04-open-economy-policy-and-the-trilemma.md), [`economics-of-debt` 5.1](../../economics-of-debt/lessons/05-01-the-government-budget-constraint.md)

## Why this matters

Two sentences are said about every deficit: "it supports the economy" and "it burdens our grandchildren". Both can be right, and both can be computed. The first is a multiplier question you have already answered. The second turns on a race between two numbers, the interest rate and the growth rate, that decides whether a debt fades away by itself or snowballs. This lesson gives you both calculations and shows what happens when you run them together.

## The idea

In a slump tax receipts fall and unemployment benefits rise, without anyone voting on it. The deficit widens by itself, and that cushions incomes. It is the economy's suspension system. A stimulus package is a different thing: a decision, made later, with a lag.

As for the debt, think of it relative to income. A mortgage of 300,000 is crushing on a salary of 40,000 and easy on 400,000. A country's income usually grows every year. If it grows faster than interest piles up, old debt shrinks relative to income even if not a cent is repaid. If interest grows faster, the debt runs away unless the government taxes more than it spends on everything else.

So the same deficit can be harmless in one decade and dangerous in another. What changed may be the interest rate and not the government.

## The formal version

**[Automatic stabilizers](../reference.md#automatic-stabilizers).** If taxes net of transfers take a fraction $t$ of income, the multiplier is $\frac{1}{1-c_1(1-t)}$, smaller than $\frac{1}{1-c_1}$, for *every* shock, including bad ones.

**The debt ratio.** Let $D$ be government debt, $i$ the nominal interest rate on it, $g$ the growth rate of nominal GDP, and $pd$ the [**primary deficit**](../reference.md#primary-deficit), spending *other than interest* minus taxes, as a share of GDP. Debt next year is this year's plus interest plus the primary deficit. Dividing by GDP, with $d = D/Y$:

$$\boxed{\,d_{t+1} = \frac{1+i}{1+g}\,d_t + pd\,} \quad\Longrightarrow\quad \Delta d \approx (i-g)\,d + pd.$$

*In words:* the [debt ratio](../reference.md#debt-dynamics) grows by the interest–growth gap times the existing debt, plus new borrowing for things other than interest. (Both rates are nominal here. Using both real gives the same gap.)

**Two regimes.**

- $i<g$: the first term shrinks old debt. With a constant $pd$ the ratio converges to $d^* = \dfrac{pd\,(1+g)}{g-i}$.
- $i>g$: any primary deficit leads to an ever-rising ratio. Holding $d$ steady takes a primary *surplus* of about $(i-g)\,d$.

*In words:* when growth beats interest, a country can run a modest primary deficit forever. When interest beats growth, it must eventually run surpluses.

Neither regime is guaranteed to last. $i$ is set partly by lenders, who watch $d$.

## Picture

![Three paths for debt starting at 100 percent of GDP, with a primary deficit of 3 percent and growth of 5. With interest at 3 percent it drifts up to 125 after 30 years. At 5 percent it reaches 190. At 7 percent it reaches 296 and is accelerating.](assets/05-02-fig1.svg)

## Worked examples

**Example 1 (stabilizers).** Take $c_1 = 0.5$, and investment falls by 20.

*Lump-sum taxes:* multiplier 2, output falls 40, and the deficit does not change.

*Tax rate $t = 0.2$:* multiplier $1/(1-0.4) = 1.67$, output falls $33.3$, and tax receipts fall by $0.2\times33.3 = 6.7$. The deficit rises by 6.7 and output has been spared 6.7. Forcing the budget back into balance at that moment would undo the cushion and make the slump deeper. A deficit that appears in a recession is partly a symptom.

**Example 2 (why you'd care): the arithmetic of a debt.** Debt is 100 percent of GDP, $i = 4$, $g = 5$, $pd = 3$. Next year:

$$d = \frac{1.04}{1.05}(100) + 3 = 99.05 + 3 = 102.05\%.$$

Growth took off almost a point and new borrowing added three. Held forever, this leads to $d^* = 3(1.05)/0.01 = 315$ percent. Convergence exists and is no comfort: no one knows if lenders would still accept 4 percent at 300.

*A shortcut for the United States.* The federal deficit *including* interest was 5.75 percent of GDP in 2025. If the total deficit stays at a share $\delta_T$ of GDP and nominal GDP grows at $g$, the ratio converges to $\delta_T(1+g)/g$. With $g = 4.5$ percent that is $5.75\times1.045/0.045 = 134$ percent. The calculation is mechanical and depends heavily on $g$; at $g = 3.5$ it would be 170.

**Putting the two halves together.** A stimulus of 1 percent of GDP with a multiplier of 1.5 and tax rate 0.3 brings back $0.3\times1.5 = 0.45$ in taxes, so the debt rises by 0.55. With a multiplier of 0.6 it brings back 0.18 and the debt rises by 0.82. The multiplier matters twice: for what you get, and for what it costs. Since it is largest in a deep slump with interest rates at zero ([4.4](04-04-is-lm-and-the-policy-rate.md)), that is when stimulus is cheapest.

## Watch out

- **You might think** a government is like a household. A household retires and must clear its debts. A government rolls over debt indefinitely, and what must be sustainable is the ratio.
- **You might think** $i<g$ makes deficits free. It lets a *limited* primary deficit continue. Borrowing can raise $i$ or crowd out investment, and $i-g$ can change sign.
- **You might think** a balanced budget in every year is prudent. It means raising taxes or cutting spending in recessions, switching the stabilizers off when they are needed most.

## One-liner

> Deficits cushion slumps by themselves; whether the debt they leave behind fades or snowballs depends on interest against growth.

## Problems

**P1 (🟢)** Debt is 60 percent of GDP, $i = 3$, $g = 4$, and the primary deficit is 1 percent of GDP. Find next year's ratio. What primary deficit would keep it at 60?

**P2 (🟡)** A government considers two versions of a stimulus of 1 percent of GDP, with tax rate 0.3. In a deep slump at the lower bound the multiplier is 1.5. In normal times, when the central bank offsets part of it, 0.6. For each, find the change in output, the rise in debt, and the extra output per unit of extra debt.

**P3 (🔴, optional)** A country has debt of 120 percent of GDP with $g = 4$. Lenders become nervous and $i$ rises from 3 to 5 percent. Find the primary balance that stabilizes the debt before and after. Explain how nervousness can turn out to be self-justifying, and why the maturity of the debt matters.

<details>
<summary>Solutions</summary>

**P1.** $d = \frac{1.03}{1.04}(60) + 1 = 59.42 + 1 = 60.42$ percent. To hold at 60: $pd = 60(1 - 1.03/1.04) = 0.58$ percent of GDP.

**P2.** *Slump:* output $+1.5$; taxes return $0.45$; debt $+0.55$; output per unit of debt $1.5/0.55 = 2.7$.

*Normal:* output $+0.6$; taxes return $0.18$; debt $+0.82$; output per unit of debt $0.6/0.82 = 0.73$.

The same policy is nearly four times better value in the slump. (This leaves out the value of what is bought. A good bridge may be worth building in normal times too, for its own sake.)

**P3.** Stabilizing primary *deficit* is $d\,(g-i)/(1+g)$.

*Before:* $120(0.01)/1.04 = 1.15$ percent: it can run a primary deficit of 1.15.

*After:* $120(-0.01)/1.04 = -1.15$: it needs a primary **surplus** of 1.15. The budget must improve by 2.3 percent of GDP, just because lenders worried.

If the government cannot or will not do that, the ratio climbs and default becomes more likely, which justifies the higher rate. With calm lenders, the low rate would have kept the debt stable and justified the calm. Two outcomes fit the same fundamentals ([`economics-of-debt` 6.5](../../economics-of-debt/lessons/06-05-self-fulfilling-debt-crises.md)).

Maturity: only debt that is being refinanced pays the new rate. With an average maturity of fifteen years, a scare raises the average $i$ slowly and there is time to respond. If it must all be rolled over this year, the new rate applies at once.

</details>

## Flashback

**From [Lesson 4.4](04-04-is-lm-and-the-policy-rate.md) (IS–LM and the policy rate):** IS is $Y = 900 - 20i$ and money demand is $M/P = 0.4Y - 10i$. The real money supply is 306. Find $i$ and $Y$. What real money supply would give $i = 2$?

<details>
<summary>Solution</summary>

$0.4(900 - 20i) - 10i = 360 - 18i = 306$, so $i = 3$ and $Y = 840$.

At $i = 2$: $Y = 860$ and $M/P = 0.4(860) - 20 = 324$. A central bank that announces "2 percent" is committing to supply exactly this much, whether it says so or not.

</details>

## Connections

- **Backward:** stabilizers are the leakage $t$ in [4.2](04-02-the-keynesian-cross-and-the-multiplier.md)'s multiplier, and the box divides a budget identity by GDP using [1.2](01-02-real-nominal-and-growth-rates.md)'s growth arithmetic.
- **Forward:** [`economics-of-debt`](../../economics-of-debt/syllabus.md) devotes a module to this equation: [5.1](../../economics-of-debt/lessons/05-01-the-government-budget-constraint.md) derives it, [5.2](../../economics-of-debt/lessons/05-02-when-r-is-less-than-g.md) asks when $r<g$ is safe, and [5.4](../../economics-of-debt/lessons/05-04-fiscal-limits-and-unpleasant-arithmetic.md) what happens at the limit.
- **Sideways:** $d_{t+1} = \rho\,d_t + pd$ with $\rho = \frac{1+i}{1+g}$ is a linear difference equation, stable when $\rho<1$. It is [1.4](01-04-unemployment-stocks-and-flows.md)'s unemployment model again, with $i<g$ playing the part of $s+f>0$.
