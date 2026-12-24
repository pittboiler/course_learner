# Macroeconomics · Lesson 5.5: Reading two episodes: 2008 and 2021–23

> ⏱ ~15 min · Module 5: Policy and the open economy · Builds on: [3.4 From the policy rate to the rates that matter](03-04-from-the-policy-rate-to-the-rates-that-matter.md), [4.5 The Phillips curve](04-05-the-phillips-curve.md), [4.6 The three-equation model](04-06-the-three-equation-model.md), [5.1 Monetary policy](05-01-monetary-policy-rules-credibility-and-the-lower-bound.md), [5.2 Fiscal policy and the debt](05-02-fiscal-policy-and-the-debt.md) · Unlocks: [`grad-macro`](../../grad-macro/syllabus.md)

## Why this matters

Within fifteen years the United States had its longest recession since the 1930s, with inflation that dipped for a year and came straight back, and then its worst inflation since the 1980s, which came down with hardly any rise in unemployment. A model that is any use should read both. This last lesson adds no new equations. It gives you an order in which to ask questions, runs it on the two episodes with real numbers, and marks plainly where the evidence stops and argument begins.

## The idea

A doctor does not start with a cure. Blood pressure, temperature, then a list of what could cause that combination.

For an economy the two readings are *output* and *inflation*, and the first question is whether they moved together or apart. Together points to demand. Apart points to supply. Then: what did borrowing really cost, once spreads and expected inflation are counted? What were people expecting? What had policy done, and what was it still able to do?

The hard part is honesty about what is left over. Two shocks can hit at once, and the parts of the story you cannot measure are the ones people argue about loudest.

## The formal version

**The checklist.** Five questions, each tied to one equation.

| Ask | Tool | Lesson |
|---|---|---|
| 1. Did $x$ and $\pi$ move together or apart? | $\pi = \pi^e + \kappa x + v$ | [4.5](04-05-the-phillips-curve.md) |
| 2. What was the real rate for borrowers? | $r_{\text{firm}} =$ policy path + term premium + spread $- \pi^e$ | [3.4](03-04-from-the-policy-rate-to-the-rates-that-matter.md) |
| 3. Where was that against $r^n$? | $x = -a(r - r^n)$ | [4.3](04-03-the-is-curve.md) |
| 4. Were expectations anchored? | $\pi^e = \pi^*$ or $\pi_{-1}$ | [4.5](04-05-the-phillips-curve.md) |
| 5. What room did policy have? | Taylor rule, bound, $i-g$ | [5.1](05-01-monetary-policy-rules-credibility-and-the-lower-bound.md), [5.2](05-02-fiscal-policy-and-the-debt.md) |

*In words:* sort the shock, price the borrowing, compare with neutral, check beliefs, then judge the policy.

**Signs of the common shocks**, with the safe real rate held where it was:

| Shock | $x$ | $\pi$ | $r^n$ |
|---|---|---|---|
| Spending falls | $-$ | $-$ | falls |
| Credit spread widens | $-$ | $-$ | falls (safe rate) |
| Supply disrupted ($v>0$) | $0$ or $-$ | $+$ | little change |
| Expectations drift up | $0$ | $+$ | none |

## Picture

![Unemployment against inflation for two disinflations. From 1980 to 1983 inflation falls from 13.5 to 3.2 percent while unemployment rises from 7.1 to 9.6. From 2022 to 2025 inflation falls from 8.0 to 2.6 while unemployment rises only from 3.6 to 4.3.](assets/05-05-fig1.svg)

## Worked examples

**Example 1 (2008).** House prices fell, mortgages went bad, and banks and funds that had borrowed heavily against them lost their thin equity ([3.1](03-01-money-and-the-banks-that-make-it.md), P3).

1. *Together.* GDP fell 4.3 percent and unemployment went from 5.0 to 10.0 percent. CPI inflation went from 3.8 percent in 2008 to $-0.4$ in 2009. Demand.
2. *Borrowers' rate.* The policy rate fell to 0–0.25 percent in December 2008 while spreads soared. Safe rates fell; many firms' rates rose.
3. *Against neutral.* $r^n$, measured by the safe rate, dropped well below zero.
4. *Expectations.* Anchored. With accelerationist expectations and $\kappa = 0.5$, a gap near $-9$ (Okun, unemployment 9.6 against a natural 5) would lower inflation by more than 4 points *each year*. It was $1.6$ percent in 2010. This "missing deflation" is good evidence for anchoring and a flat curve.
5. *Room.* The Taylor rule for 2010 gives $2 + 1.6 - 0.2 - 4.6 = -1.2$ percent. The bound was in the way, for years: the first rise came in December 2015. Hence bond purchases, forward guidance, and a fiscal stimulus of about 800 billion dollars passed in February 2009, at a time when the multiplier should have been at its largest.

*Contested:* whether that stimulus was too small, how much bond purchases did, and whether rescuing banks' creditors was necessary or a gift.

**Example 2 (2021–23).** After the pandemic, factories and ports were disrupted, households had savings from relief payments, and in 2022 Russia's invasion of Ukraine raised energy and food prices.

1. *Both.* Inflation went from 1.2 percent in 2020 to 8.0 in 2022. Unemployment fell to 3.6. Demand was strong: against a natural rate of 4.2, $x \approx 0.6/0.5 = 1.2$. But with $\pi^e = 2$ and $\kappa = 0.5$ that gives only $2 + 0.6 = 2.6$ percent. The other **5.4 points** must be shocks $v$, a steeper curve than usual, or expectations. Demand alone, with a flat curve, does not get there.
2. *Borrowers' rate.* The policy rate stayed at 0–0.25 percent until March 2022. With expected inflation of 2 or more, real rates were deeply negative.
3. *Against neutral:* clearly loose.
4. *Expectations.* The test came on the way down. An accelerationist curve with $\kappa = 0.5$ needs $5.1/0.5 = 10.2$ point-years of slack to bring inflation from 8.0 to 2.9. That is 5.1 point-years of extra unemployment. Actual unemployment was 3.6 in 2023 and 4.0 in 2024: none. Either the shocks went sharply into reverse, or long-run expectations had held. Surveys of long-run expectations point to the second, and falling energy prices helped.
5. *Room.* Plenty. The rate went from zero to 5.25–5.50 by July 2023.

Ben Bernanke and Olivier Blanchard, in a detailed decomposition, attribute most of the surge to shocks to prices *given* wages: energy, food, and shortages of particular goods. They find that tight labor markets mattered little at first and more, and more persistently, later.

*Contested:* how much of the shortages was itself strong demand hitting limited supply, since an excess of orders and a lack of ships look alike in prices; whether the 1.9 trillion dollar package of March 2021 was the main demand push; and whether earlier rate rises would have helped much or merely cost jobs.

## Watch out

- **You might think** the figure proves that the 2020s Fed was more skilful. It shows that disinflation was *cheaper*. Much of the shock seems to have faded by itself, and expectations had been anchored by the expensive work of the 1980s.
- **You might think** "transitory" was right because inflation fell. It fell while rates were being raised by five points. How much each contributed cannot be read off the chart, because we do not see the path without the rate rises.
- **You might think** a good story is a proof. With two shocks and one inflation rate, several mixtures fit. Prefer evidence that can tell them apart, such as differences across regions, industries or countries.

## One-liner

> Sort the shock, price the borrowing, compare with neutral, check beliefs, and only then judge the policy.

## Problems

**P1 (🟢)** Name the likeliest single shock for each.

(a) Output down 2 percent, inflation down from 2 to 1, corporate spreads unchanged.

(b) Output down 1 percent, inflation up from 2 to 5.

(c) Output down 3 percent, inflation down, the policy rate cut 2 points, and firms' borrowing rates up.

(d) Output at potential, inflation rising from 2 to 4 over several years, with surveys showing people expecting it to continue.

**P2 (🟡)** In 2022 inflation averaged 8.0 percent and we estimated $x = 1.2$. What does the original Taylor rule give? The policy rate ended that year at 4.25–4.50. Give the best argument that policy was far behind, and the best argument that following the rule would have been a mistake.

**P3 (🔴, optional)** In November 2026 CPI inflation over twelve months was 3.7 percent and core inflation 2.9, with unemployment at 4.0 percent against a presumed natural rate of 4.2. The Fed had raised rates in September and December, to 4.00–4.25. Run the checklist as far as these numbers allow. How much of the overshoot of the 2 percent target does the output gap explain, with $\kappa = 0.5$ and $\pi^e = 2$? List two pieces of data you would ask for before giving a verdict, and what each would tell you.

<details>
<summary>Solutions</summary>

**P1.** (a) A fall in spending: both down, with normal credit conditions. (b) A supply shock: they moved apart. (c) A financial shock: the spread rose by more than the policy cut. (d) Expectations drifting up, unanchored: no gap and no shock is needed for inflation to continue.

**P2.** $2 + 8.0 + 0.5(6.0) + 0.5(1.2) = 13.6$ percent, about nine points above the actual rate.

*Far behind:* with inflation at 8 and a rate near zero for the first part of the year, the real rate was very negative in an economy already above potential. That feeds demand and risks loosening expectations, and rebuilding them is the most expensive thing a central bank does.

*A mistake:* the rule uses current inflation, but the real rate that matters uses *expected* inflation, which stayed near 2 to 3 over longer horizons. If most of the 8 was a one-time shock with anchored expectations, inflation would return by itself, as in [4.6](04-06-the-three-equation-model.md)'s P3, and a 13.6 percent rate would have caused a deep slump for little gain.

Both arguments turn on one question: how firmly were expectations anchored? In 2022 nobody could be sure. That inflation later fell without a slump favors the second, though it fell *while* rates were being raised.

**P3.** *1.* Both somewhat high: inflation above target and unemployment slightly below normal. $x \approx 0.2/0.5 = 0.4$, which explains $0.5\times0.4 = 0.2$ points. The overshoot is 1.7 on the full index and 0.9 on core. So the gap explains a small part of either. The difference between the two, 0.8, comes from food and energy.

*2–3.* With $\pi^e = 2$ the real policy rate is about 2.1. Against $r^n = 1.4$ (officials' long-run rate of 3.4 less 2) that is mildly tight; against 2, about neutral.

*5.* Room exists in both directions.

Worth asking for: **expected inflation** over five to ten years, from surveys and from bond markets. If it is still near 2, the remaining overshoot looks like shocks that will pass; if it has moved to 3, the real rate is only about 1.1 and policy is looser than it appears. **Wage growth** relative to productivity: if wages are growing 3.5 to 4 percent with productivity at 2, labor costs are consistent with roughly 2 percent inflation and the pressure is coming from elsewhere. Also useful: which prices are rising (a few or most), and credit spreads. Without these the numbers fit several stories, and an honest answer says so.

</details>

## Flashback

**From [Lesson 5.3](05-03-exchange-rates-and-parity.md) (Exchange rates and parity):** A sandwich costs 7.5 at home and 5 abroad in foreign currency, and $e = 1.35$. Find the PPP exchange rate and the real exchange rate. Is the home currency over- or undervalued by this measure? One-year rates are 4 percent at home and 1.5 abroad. What change does UIP say the market expects, and does it go in the direction PPP suggests?

<details>
<summary>Solution</summary>

PPP: $e = 7.5/5 = 1.5$. Real rate: $q = 1.35\times5/7.5 = 0.9$, so foreign goods are 10 percent cheaper and the home currency is **overvalued**.

UIP: $1.04/1.015 - 1 = 2.5$ percent expected depreciation. That raises $e$ toward 1.5, the same direction as PPP. At that pace the gap of 11 percent would close in four years or so, faster than PPP deviations have faded in practice (about half in three to five years).

</details>

## Connections

- **Backward:** every row of the checklist is one lesson of this course. If one of them felt hollow, that is the lesson to reread.
- **Forward:** [`grad-macro`](../../grad-macro/syllabus.md) rebuilds all of this from households and firms that plan ahead. It asks what a model must contain so that its predictions survive a change of policy.
- **Sideways:** the financial side of 2008 is worked out in [`economics-of-debt` 3.3](../../economics-of-debt/lessons/03-03-the-financial-accelerator.md) and [3.5](../../economics-of-debt/lessons/03-05-the-leverage-cycle.md). How to separate causes when you cannot rerun history is the business of [`econometrics`](../../econometrics/syllabus.md). Estimating what a rate rise does from the historical record is the subject of [`time-series` 6.2](../../time-series/lessons/06-02-shocks-and-impulse-responses.md) and [6.3](../../time-series/lessons/06-03-local-projections.md). The 1930s, read with the same questions, are [`economic-history` 6.3](../../economic-history/lessons/06-03-leaving-gold.md) and [`economic-history` 6.4](../../economic-history/lessons/06-04-what-ended-it.md).
