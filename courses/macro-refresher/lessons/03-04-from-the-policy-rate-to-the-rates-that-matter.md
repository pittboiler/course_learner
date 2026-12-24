# Macroeconomics · Lesson 3.4: From the policy rate to the rates that matter

> ⏱ ~15 min · Module 3: Money and interest rates · Builds on: [1.3 Inflation and the price index](01-03-inflation-and-the-price-index.md), [3.3 How a central bank sets the interest rate](03-03-how-a-central-bank-sets-the-interest-rate.md) · Unlocks: [4.3 The IS curve](04-03-the-is-curve.md), [5.3 Exchange rates and parity](05-03-exchange-rates-and-parity.md)

## Why this matters

A firm deciding on a factory does not care about the overnight rate between banks. It cares what a ten-year loan costs *it*, after inflation. That rate can rise while the central bank is cutting, as firms learned in late 2008. Between the policy rate and the borrower there are three gaps: time, inflation and risk. This lesson measures each, and explains why a central bank's *words* about next year can matter more than what it does today.

## The idea

You can lend for two years, or lend for one year and then lend again. If both are open to you, they had better pay about the same. So the two-year rate must be roughly the average of today's one-year rate and the one people *expect* next year. Long rates are averages of expected short rates.

That already explains a lot. If markets expect cuts, long rates fall today, before anything is done. A central bank that can shape expectations moves the rates that matter without touching the one it controls.

Then add two charges. Locking money away for ten years is risky if you may need to sell early, so lenders usually want a little extra: a term premium. And a firm may not pay back, so its lender wants cover for that: a credit spread. Finally take off expected inflation, because the firm repays in money that buys less.

## The formal version

Let $i_{1}$ be today's one-year rate, $i_{1}^{e}$ the one expected next year, and $i_{2}$ the two-year rate, all per year.

**[Expectations hypothesis](../reference.md#expectations-hypothesis).** Two years at $i_2$ must match rolling over one-year loans:

$$(1+i_2)^2 = (1+i_1)(1+i_1^e) \quad\Longrightarrow\quad i_2 \approx \frac{i_1 + i_1^e}{2}.$$

*In words:* the long rate is about the average of expected short rates. Adding a [**term premium**](../reference.md#term-premium) $\tau_n$ for an $n$-year bond, and writing $i_1^e(j)$ for the one-year rate expected $j$ years from now,

$$i_n \approx \underbrace{\frac{i_{1} + i_{1}^{e}(1) + \dots + i_{1}^{e}(n-1)}{n}}_{\text{average expected short rate}} + \tau_n.$$

**[Forward rate](../reference.md#forward-rate).** Turn it around: the one-year rate a year from now implied by today's prices is $f$ with $1+f = (1+i_2)^2/(1+i_1)$. *In words:* what the market would lock in today for next year. It equals the expected rate only if there is no term premium.

**[Credit spread](../reference.md#credit-spread).** A borrower defaults with probability $p$ per year, and lenders then lose a fraction $\ell$. A lender who only wants to break even on average against a safe rate $i$ charges $i_b$ with

$$(1+i_b)(1 - p\,\ell) = 1+i \quad\Longrightarrow\quad i_b - i \approx p\,\ell.$$

*In words:* the spread covers the expected loss. Real spreads are larger, because losses tend to come in bad times when they hurt most.

**The rate that matters.** Putting it together, the real rate a firm faces is

$$\boxed{\begin{aligned} r_{\text{firm}} \approx {}& \text{average expected policy rate}\\ &+ \text{term premium} + \text{credit spread} - \pi^e \end{aligned}}$$

The central bank sets one number in this, today's policy rate, and influences the others.

## Picture

![Three yield curves starting from the same one-year rate of 3 percent. When hikes are expected the curve rises above 5 percent at ten years. When no change is expected it rises slightly. When cuts are expected it falls toward 2 percent.](assets/03-04-fig1.svg)

A curve that slopes *down* is called **inverted**. It says markets expect cuts, usually because they expect a weak economy, which is why inversions have often come before US recessions.

## Worked examples

**Example 1 (reading a curve).** The policy rate is expected to be 4, then 3, then 2 percent over three years, with no term premium. The two-year rate satisfies $(1+i_2)^2 = 1.04\times1.03$, so $i_2 = 3.50$. The three-year rate is $(1.04\times1.03\times1.02)^{1/3} - 1 = 3.00$. The curve runs 4.0, 3.5, 3.0: inverted, because cuts are coming.

*A risky borrower:* with $p = 3$ percent and $\ell = 60$ percent, a one-year loan against the safe 4 percent costs $1.04/(1-0.018) - 1 = 5.9$ percent.

**Example 2 (why you'd care): a cut that tightened.** Here is a stylized firm before and during a financial crisis.

| Percent | Before | Crisis |
|---|---|---|
| Average expected policy rate | 4.0 | 1.0 |
| Term premium | 0.5 | 0.5 |
| Credit spread | 1.5 | 5.0 |
| minus expected inflation | 2.0 | 1.5 |
| **Real rate the firm pays** | **4.0** | **5.0** |

The central bank cut by three points and borrowing got dearer. That is the shape of late 2008: the federal funds rate went to nearly zero in December while spreads on corporate bonds jumped to their highest in decades. Watching the policy rate alone, you would have called policy very loose. It explains why the Fed then bought long bonds and mortgage securities, to work on the second and third rows directly.

## Watch out

- **You might think** a steep yield curve means the central bank will certainly raise rates. The slope mixes expected changes with a term premium, and only their sum is visible.
- **You might think** bond prices rise with interest rates. A bond's payments are fixed, so when market rates rise, its price falls until its yield matches (P2).
- **You might think** a credit spread of 2 percent means a 2 percent chance of default. With $\ell = 0.6$, break-even $p$ would be 3.3 percent; and since part of the spread is payment for bearing risk, the true chance is usually lower.

## One-liner

> The rate that matters is the expected path of policy, plus charges for time and risk, minus expected inflation, and the central bank controls only the first number in the path.

## Problems

**P1 (🟢)** The one-year rate is 5.0 percent and the two-year rate 4.5 percent. Find the implied forward rate for next year. What does the market seem to expect?

**P2 (🟡)** A bond pays 100 in ten years and nothing before. Find its price at a yield of 4 percent and at 5 percent. By what percentage does it fall? A bank bought many of these using deposits it must repay on demand. What can go wrong, even though the bond is perfectly safe?

**P3 (🔴, optional)** The policy rate is at zero and cannot go lower. Markets expect 0, 1, 2, 3 and 3 percent over the next five years. The central bank persuades them it will hold back: 0, 0, 0, 1 and 2. What happens to the five-year rate (no term premium)? Why might markets not believe the promise?

<details>
<summary>Solutions</summary>

**P1.** $1+f = 1.045^2/1.05 = 1.0400$, so $f = 4.0$ percent. The approximation agrees: $2(4.5) - 5 = 4$. With no term premium, the market expects a cut of a full point. With a positive term premium, it expects an even bigger cut.

**P2.** At 4 percent: $100/1.04^{10} = 67.56$. At 5 percent: $100/1.05^{10} = 61.39$. Fall: $9.1$ percent. (Rule of thumb: maturity times the change in yield.)

If depositors ask for their money, the bank must sell at 61.39 what it bought at 67.56. A bank whose equity is 8 percent of assets and which holds almost nothing but such bonds has lost more than its equity. The bond will pay in full in ten years, and the depositors want their money on Thursday. Silicon Valley Bank failed in March 2023 in much this way. The risk is **maturity mismatch**, not default.

**P3.** Before: $(0+1+2+3+3)/5 = 1.8$ percent. After: $(0+0+0+1+2)/5 = 0.6$. The five-year rate falls 1.2 points today with the policy rate unchanged. This is [**forward guidance**](../reference.md#forward-guidance).

The trouble is credibility. The promise is to keep rates low *even after* the economy recovers and inflation picks up. When that day comes, a central bank that dislikes inflation will want to raise them. Markets know this now, so the promise is believed only if the bank is willing to bind itself or to stake its reputation. [5.1](05-01-monetary-policy-rules-credibility-and-the-lower-bound.md) takes up this problem.

</details>

## Flashback

**From [Lesson 3.2](03-02-the-quantity-theory-and-inflation.md) (The quantity theory and inflation):** Money grows 7 percent, velocity falls 1 percent and real output grows 2 percent. Find inflation. If this has gone on for years and the real rate is 1.5 percent, what nominal rate would you expect?

<details>
<summary>Solution</summary>

$\pi = g_M + g_V - g_Y = 7 - 1 - 2 = 4$ percent.

After years of it, people expect 4 percent, so by the Fisher effect $i = 1.5 + 4 = 5.5$ percent.

</details>

## Connections

- **Backward:** the last term, $-\pi^e$, is [1.3](01-03-inflation-and-the-price-index.md)'s Fisher equation, and the policy rate is [3.3](03-03-how-a-central-bank-sets-the-interest-rate.md)'s.
- **Forward:** $r_{\text{firm}}$ is what belongs in the investment function of [4.3](04-03-the-is-curve.md), so a jump in the credit spread shifts output just as a rate rise would ([5.5](05-05-reading-two-episodes-2008-and-2021-23.md)). [5.3](05-03-exchange-rates-and-parity.md) applies the same no-arbitrage argument across countries.
- **Sideways:** "two routes to the same payoff must cost the same" is the founding principle of [`mathematical-finance`](../../mathematical-finance/syllabus.md). [`economics-of-debt`](../../economics-of-debt/syllabus.md) prices default risk properly in [1.4](../../economics-of-debt/lessons/01-04-the-price-of-a-loan.md) and models P2's run on a sound bank in [3.1](../../economics-of-debt/lessons/03-01-diamond-dybvig.md). What a firm must pay for its money, debt and shares together, is [`accounting-and-finance` 4.3](../../accounting-and-finance/lessons/04-03-what-capital-costs.md).
