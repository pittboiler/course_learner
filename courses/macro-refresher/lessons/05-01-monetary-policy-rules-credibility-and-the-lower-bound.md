# Macroeconomics · Lesson 5.1: Monetary policy: rules, credibility, and the lower bound

> ⏱ ~15 min · Module 5: Policy and the open economy · Builds on: [3.4 From the policy rate to the rates that matter](03-04-from-the-policy-rate-to-the-rates-that-matter.md), [4.5 The Phillips curve](04-05-the-phillips-curve.md), [4.6 The three-equation model](04-06-the-three-equation-model.md) · Unlocks: [5.5 Reading two episodes](05-05-reading-two-episodes-2008-and-2021-23.md), [`grad-macro` 6.2](../../grad-macro/lessons/06-02-policy-rules-taylor-principle.md)

## Why this matters

Eight times a year a committee announces an interest rate, and within minutes people declare it too high or too low. Compared with what? In 1993 John Taylor offered a formula that has been the yardstick ever since. This lesson computes it with current numbers, shows how much the answer depends on things nobody can observe, and then takes the two situations where following a formula is not enough: when the public does not believe you, and when the formula asks for a rate below zero.

## The idea

A thermostat does not wonder what mood it is in. It compares the room with the setting and responds. A policy rule asks a central bank to do likewise: raise the rate when inflation is above target or the economy is running hot, lower it in the opposite cases, by known amounts.

Why tie your hands? Because of a temptation. Once people have set prices expecting 2 percent inflation, a central bank could give the economy a little extra push and enjoy lower unemployment. People know that, so they will not expect 2 percent in the first place, and the result is higher inflation *with no* extra jobs. A bank that can convincingly promise not to be tempted does better than one with its hands free.

And one wall: cash pays zero. If interest rates went far below zero, people would hold cash instead. A thermostat whose heater has a maximum setting may not warm the room on a very cold night.

## The formal version

**The [Taylor rule](../reference.md#taylor-rule)** (all in percent):

$$\boxed{\,i = r^n + \pi + 0.5\,(\pi - \pi^*) + 0.5\,x\,}$$

with $r^n = 2$ and $\pi^* = 2$ in the original.

*In words:* start from the neutral nominal rate, natural rate plus inflation; add half a point for each point that inflation exceeds target, and half a point for each point of output gap. Inflation enters with a total weight of $1.5>1$, so the [Taylor principle](../reference.md#taylor-principle) holds. This is [4.6](04-06-the-three-equation-model.md)'s rule with $\theta_\pi = 0.5$ and an output term added.

**Time inconsistency.** A policy is [**time-inconsistent**](../reference.md#time-inconsistency) if it is the best plan to announce and not the best to carry out once people have acted on it. Finn Kydland and Edward Prescott showed in 1977 that such a plan is not believed. With $\pi = \pi^e + \kappa x$, a bank known to want $x>0$ gets $\pi^e$ high enough that it no longer wants to push further, and ends with $x = 0$ and too much inflation. Remedies are a public target, independence from elected politicians, and a reputation.

**The [effective lower bound](../reference.md#effective-lower-bound).** The rule can be followed only if it gives a rate the bank can set:

$$i = \max\{0,\; r^n + \pi + 0.5(\pi - \pi^*) + 0.5x\}.$$

(A few central banks have gone slightly below zero, so the bound is "effective", not exactly 0.) At the bound, $r = 0 - \pi^e$. If inflation falls further, the real rate *rises*, which deepens the slump and lowers inflation again. The stabilizer has become a destabilizer.

What is left at zero is everything in [3.4](03-04-from-the-policy-rate-to-the-rates-that-matter.md) other than today's rate: promises about future rates (forward guidance), buying long bonds to compress the term premium (quantitative easing), and fiscal policy.

## Picture

![The policy rule is flat at zero for low inflation and then rises with slope 1.5. The Fisher line, 2 plus inflation, has slope 1. They cross at inflation 2 with a rate of 4, and at inflation minus 2 with a rate of zero.](assets/05-01-fig1.svg)

A long-run resting point needs $x = 0$, so the real rate must equal $r^n = 2$: that is the Fisher line $i = 2+\pi$. It meets the rule twice. The second crossing, at 2 percent deflation with the rate stuck at zero, is a trap Japan spent years near.

## Worked examples

**Example 1 (using the rule).**

| $\pi$ | $x$ | Rule says | Reading |
|---|---|---|---|
| 2 | 0 | $2+2+0+0 = 4.0$ | neutral |
| 4 | 1 | $2+4+1+0.5 = 7.5$ | overheating |
| 1 | $-4$ | $2+1-0.5-2 = 0.5$ | recession, just feasible |
| 1 | $-6$ | $2+1-0.5-3 = -0.5$ | deep recession, not feasible |

**Example 2 (why you'd care): December 2026.** Consumer prices were 3.7 percent higher than a year earlier in November, and Federal Reserve officials expected the same figure for their own index over 2026. Unemployment was 4.0 percent, against the 4.2 they see as normal, so by Okun's law $x \approx 0.2/0.5 = 0.4$. The Fed had just set a range of 4.00 to 4.25.

- *Original rule:* $2 + 3.7 + 0.85 + 0.2 = 6.75$.
- *With $r^n = 1.4$*, the figure implied by officials' own long-run rate of 3.4 less the 2 percent target: $6.15$.
- *Same, using core CPI inflation of 2.9:* $1.4 + 2.9 + 0.45 + 0.2 = 4.95$.

The same formula, the same day, and answers spread over nearly two points. All three exceed the actual rate, which someone could cite as evidence that policy was too loose. Someone else could reply that a supply shock was passing and expectations were anchored, so the rule reacts too much to it. The rule does not settle that argument. It makes both sides say which number they disagree about: which inflation, which natural rate, how fast to respond.

## Watch out

- **You might think** the Fed follows the Taylor rule. It consults several rules and follows none. Taylor proposed it as a description that fitted 1987–92 and a guide, not a formula to be obeyed.
- **You might think** independence means a central bank chooses its own goals. Usually elected governments set the goal, such as stable prices or maximum employment, and the bank chooses how to reach it.
- **You might think** a higher inflation target is just more inflation. It also gives room: a 4 percent target would mean normal rates near 6, and two more points to cut in a slump. The cost is living with 4 percent, and the doubt about whether a target once moved will move again.

## One-liner

> A rule turns "too high or too low?" into a question about three numbers; belief makes the rule cheap to follow, and zero is where it stops working.

## Problems

**P1 (🟢)** Inflation is 3 percent and the output gap is $-1$. What does the original Taylor rule say? What would it say if inflation were 1 point higher? By how much did the real rate change?

**P2 (🟡)** In the 1970s output was often thought to be well below potential when, with better data later, it was not. Suppose the true gap is $+1$ but officials believe $-3$. By how much does the rule set the rate too low? If the error lasts, what happens to inflation under adaptive expectations with $\kappa = 0.5$? What does this suggest about the output term?

**P3 (🔴, optional)** Show that with $r^n = 2$, $\pi^* = 2$ and a bound at zero there are exactly two inflation rates with $x = 0$, $\pi=\pi^e$ and the rule satisfied. Explain why the lower one is hard to leave using interest rates alone, and name one thing that could move the economy out.

<details>
<summary>Solutions</summary>

**P1.** $2 + 3 + 0.5(1) + 0.5(-1) = 5.0$ percent. At $\pi = 4$: $2 + 4 + 1 - 0.5 = 6.5$. The nominal rate rises 1.5 for 1 point of inflation, so the real rate rises 0.5. That is the Taylor principle at work.

**P2.** The gap term is $0.5(-3) = -1.5$ instead of $0.5(1) = +0.5$: the rate is set 2 points too low. With the true gap held around $+1$, inflation rises by $\kappa x = 0.5$ point *each year*, for as long as the mistake lasts. After a decade that is 5 points. Athanasios Orphanides argued that errors of this kind explain much of the 1970s, with policy that looked sensible on the data of the day.

It suggests giving less weight to the *level* of a gap you cannot measure and more to what you can: inflation itself, and changes in unemployment.

**P3.** With $x = 0$ and $\pi = \pi^e$, IS requires $r = r^n$, so $i = 2 + \pi$. The rule is $i = \max\{0, 1 + 1.5\pi\}$.

*Off the bound:* $2 + \pi = 1 + 1.5\pi$ gives $\pi = 2$, $i = 4$.

*On the bound:* $2 + \pi = 0$ gives $\pi = -2$, and the rule there would ask for $1 - 3 = -2<0$, so the bound does bind ✓. Two solutions, one from each piece.

At the lower point the rate is already zero. To raise inflation the bank must make $x>0$, which needs $r<2$, and with $\pi^e = -2$ the lowest real rate is exactly 2. Nothing is left to cut. Ways out: a rise in demand that does not come from interest rates (fiscal policy, which raises $r^n$), or a change in expectations, through a promise of future inflation that people believe. The better a central bank's reputation for hating inflation, the harder that promise is to make.

</details>

## Flashback

**From [Lesson 4.5](04-05-the-phillips-curve.md) (The Phillips curve):** Expectations are adaptive and $\kappa = 0.4$. How many point-years of output gap does it take to bring inflation from 5 percent to 3? With Okun's coefficient $b = 0.5$, how much extra unemployment? What is the sacrifice ratio?

<details>
<summary>Solution</summary>

$\pi - \pi_{-1} = 0.4x$, so $0.4\sum x = -2$ and $\sum x = -5$: five point-years of lost output. Unemployment: $0.5\times5 = 2.5$ point-years. Sacrifice ratio: $5/2 = 2.5 = 1/\kappa$.

</details>

## Connections

- **Backward:** Example 1 is [4.6](04-06-the-three-equation-model.md)'s rule with numbers in it, and the menu of tools at zero is the boxed formula of [3.4](03-04-from-the-policy-rate-to-the-rates-that-matter.md) read term by term.
- **Forward:** [5.2](05-02-fiscal-policy-and-the-debt.md) takes up the tool that still works at the bound, and [5.5](05-05-reading-two-episodes-2008-and-2021-23.md) applies the rule to 2010 and 2022.
- **Sideways:** delegating to an agent whose preferences differ from yours *because* yours would lead you astray is the subject of [`political-institutions` 6.2](../../political-institutions/lessons/06-02-delegation-and-oversight.md). The commitment problem is the same one that makes sovereign debt possible or impossible in [`economics-of-debt` 6.2](../../economics-of-debt/lessons/06-02-reputation-and-eaton-gersovitz.md).
