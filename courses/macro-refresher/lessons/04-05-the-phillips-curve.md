# Macroeconomics · Lesson 4.5: The Phillips curve

> ⏱ ~15 min · Module 4: The short run · Builds on: [1.3 Inflation and the price index](01-03-inflation-and-the-price-index.md), [3.2 The quantity theory and inflation](03-02-the-quantity-theory-and-inflation.md), [4.1 Business cycles](04-01-business-cycles-the-output-gap-and-okuns-law.md) · Unlocks: [4.6 The three-equation model](04-06-the-three-equation-model.md), [`grad-macro` 4.5](../../grad-macro/lessons/04-05-nk-phillips-curve.md)

## Why this matters

In the 1960s economists saw a neat downward-sloping scatter, low unemployment with high inflation and the reverse, and some governments read it as a menu. In the 1970s they ordered from it and got high unemployment *and* high inflation. What they had missed was one term, expectations, and putting it in changed how every central bank operates. It also explains why the disinflation of the 1980s cost millions of jobs and the one of 2022–24 did not.

## The idea

You run a café and set prices once a year. You ask two things. What will everyone else's prices and wages do? If you expect costs to rise 3 percent, you raise prices 3 percent just to stand still. And how busy am I? If there is a queue out of the door, you go a bit higher; if tables are empty, a bit lower.

Add up all the cafés. Inflation equals *what people expect it to be*, plus something for how busy the economy is, plus shocks such as a jump in the price of oil.

Now suppose a government keeps the economy running hot. Prices rise faster than expected, by a bit. Next year people expect that, and the busy-ness adds a bit on top. To keep the economy hot, inflation has to keep *rising*. There is a trade-off between unemployment and inflation only as long as people are surprised.

## The formal version

The [**Phillips curve**](../reference.md#phillips-curve), with $x$ the output gap in percent:

$$\boxed{\,\pi = \pi^e + \kappa\,x + v\,}$$

*In words:* inflation is expected inflation $\pi^e$, plus $\kappa$ (kappa) points for each point of output gap, plus supply shocks $v$. With Okun's law $x = -(u-u^n)/b$ it reads $\pi = \pi^e - \frac{\kappa}{b}(u-u^n) + v$, the version with unemployment.

**In the long run** people are not fooled forever, so $\pi = \pi^e$, and with no shocks $x = 0$. *In words:* the long-run Phillips curve is vertical. Any steady inflation is compatible with output at potential and unemployment at the [**natural rate**](../reference.md#natural-rate-of-unemployment) $u^n$, and none of them buys more output. Milton Friedman and Edmund Phelps argued this in 1967–68, before the 1970s made the point.

**Where do expectations come from?** Two polar cases.

- *Adaptive:* $\pi^e = \pi_{-1}$, last year's inflation. Then $\pi - \pi_{-1} = \kappa x + v$: the gap drives the *change* in inflation. This is the **accelerationist** curve.
- *[Anchored](../reference.md#anchored-expectations):* $\pi^e = \pi^*$, the central bank's target, whatever happened last year. Then a shock comes and goes, and leaves nothing behind.

**The [sacrifice ratio](../reference.md#sacrifice-ratio)** is the output lost to lower inflation by one point, in percent of a year's output. With adaptive expectations, each point needs $\sum x = -1/\kappa$. With anchored ones, it can be close to zero.

## Picture

![Two short-run Phillips curves, one for expected inflation of 2 and a higher one for 4, and a vertical long-run line at a gap of zero. A boom moves the economy along the lower curve to a gap of 2 with inflation 3. Once 4 is expected, a gap of zero gives inflation 4.](assets/04-05-fig1.svg)

## Worked examples

**Example 1 (the menu that isn't).** Let $\kappa = 0.5$ with adaptive expectations, starting at $\pi = 2$ and $x = 0$. A government runs the economy 1 percent above potential for four years.

Inflation: $2.5$, $3.0$, $3.5$, $4.0$. Each year's 0.5 is added to a base that has moved up. In the fifth year it returns to $x = 0$, and inflation *stays* at 4. Four extra points of output, once, bought two points of inflation forever.

Getting back to 2 needs $0.5\sum x = -2$, so $\sum x = -4$: the whole gain has to be returned. The sacrifice ratio is $1/\kappa = 2$.

**Example 2 (why you'd care): two disinflations.**

*The 1980s.* US CPI inflation was 13.5 percent in 1980 and 3.2 in 1983. Paul Volcker's Federal Reserve pushed the overnight rate to nearly 20 percent. Unemployment averaged 7.6, 9.7 and 9.6 percent over 1981–83. Taking 6 percent as the natural rate, the excess is $1.6 + 3.7 + 3.6 = 8.9$ point-years, for a fall of 10.3 points. That is 0.86 point-years of unemployment per point of inflation, or by Okun's law about 1.7 percent of a year's output. (Published estimates for the period vary widely, with Gregory Mankiw's textbook giving 2.8.)

*The 2020s.* Inflation fell from 8.0 percent in 2022 to 2.9 in 2024, and unemployment averaged 3.6, 3.6 and 4.0. There was hardly any excess at all.

The accelerationist curve cannot produce the second case, unless the shocks went into reverse by just enough. The curve with anchored expectations can: long-run expectations stayed near 2 throughout, so when the supply shocks faded, inflation fell without a slump. The best evidence for the 1980s points the same way. Jonathon Hazell and co-authors, using differences between US states, find that the slope was small even then, so that most of the fall came from people changing their minds about where inflation was heading. What Volcker's recession bought was mainly belief.

## Watch out

- **You might think** low unemployment causes inflation. In this equation it raises inflation *above what is expected*. With expectations anchored and a flat curve, a hot economy may barely show.
- **You might think** the curve "broke" whenever inflation and unemployment rise together. A supply shock $v$ does exactly that, shifting the whole curve up.
- **You might think** expectations are anchored as a fact of nature. They were not in the 1970s. They are a reputation, earned slowly and spent quickly.

## One-liner

> Inflation is what people expect plus how hot the economy runs plus luck, so you can beat the natural rate only by surprising people, and only for a while.

## Problems

**P1 (🟢)** Expected inflation is 2 percent, $\kappa = 0.5$, the output gap is $-1$ percent and a rise in energy prices adds 1 point. Find inflation.

**P2 (🟡)** Inflation is stuck at 6 percent with adaptive expectations and $\kappa = 0.5$. A government wants 2 percent. How many point-years of output must be lost? Give two paths, one quick and one gradual. Using Okun's law with $b=0.5$, how many point-years of extra unemployment? What would make the bill smaller?

**P3 (🔴, optional)** Suppose expectations are *partly* anchored: $\pi^e = 2 + \lambda(\pi_{-1} - 2)$ with $0\le\lambda\le1$. A one-time shock $v = 4$ hits when $\pi = 2$, and the output gap is held at zero throughout. Find inflation over the next four years for $\lambda = 0.4$ and for $\lambda = 1$. If you could observe only inflation after such shocks, how would you estimate $\lambda$?

<details>
<summary>Solutions</summary>

**P1.** $\pi = 2 + 0.5(-1) + 1 = 2.5$ percent.

**P2.** Need $0.5\sum x = -4$, so $\sum x = -8$: eight point-years. Quick: $x = -4$ for two years (inflation 4, then 2). Gradual: $x = -1$ for eight years, or $-2$ for four. In this linear model the total is the same. Unemployment: $0.5\times8 = 4$ point-years, for example two points above normal for two years.

Smaller bill: anything that moves expectations directly. A credible, announced and independent commitment to 2 percent lowers $\pi^e$ without needing a gap. That is the argument for doing it quickly and visibly, and against promises nobody believes.

**P3.** Write $d = \pi - 2$. With $x = 0$ and no further shocks, $d_t = \lambda d_{t-1}$, starting from $d = 4$.

$\lambda = 0.4$: $d = 4, 1.6, 0.64, 0.26$, so inflation is $6, 3.6, 2.6, 2.3$ percent. $\lambda = 1$: inflation is 6 forever, until someone engineers a slump.

To estimate $\lambda$, regress this year's inflation on last year's, holding the gap fixed: the coefficient is $\lambda$. In US data that coefficient was near one in the 1970s and much lower after the 1990s. A warning: the coefficient reflects how policy behaved. If the central bank stopped defending the target, $\lambda$ would not stay low. (That is the Lucas critique, [`grad-macro`](../../grad-macro/syllabus.md)'s founding worry.)

</details>

## Flashback

**From [Lesson 1.4](01-04-unemployment-stocks-and-flows.md) (Unemployment: stocks and flows):** An economy has a monthly separation rate of 0.9 percent and a job-finding rate of 17.1 percent. What is its natural rate of unemployment, taken as the steady state? The central bank stimulates demand and gets unemployment to 4 percent. What would lower the natural rate itself to 4 percent?

<details>
<summary>Solution</summary>

$u^n = 0.009/(0.009+0.171) = 5.0$ percent.

At 4 percent, unemployment is below the natural rate, so by the Phillips curve inflation runs above expectations and, if expectations adapt, climbs. Demand cannot hold it there.

To lower $u^n$, change the flows: $0.009/(0.009+f) = 0.04$ gives $f = 0.216$, so job-finding must rise from 17.1 to 21.6 percent a month, through better matching, training, or fewer barriers to hiring. That is supply-side policy, with no inflation cost.

</details>

## Connections

- **Backward:** the gap comes from [4.1](04-01-business-cycles-the-output-gap-and-okuns-law.md), and the vertical long run is [3.2](03-02-the-quantity-theory-and-inflation.md)'s claim that money determines prices and not output.
- **Forward:** [4.6](04-06-the-three-equation-model.md) joins this curve to the IS curve and a policy rule. [`grad-macro` 4.5](../../grad-macro/lessons/04-05-nk-phillips-curve.md) derives it from firms that reset prices only occasionally, which replaces last year's inflation with *next* year's expected inflation. [5.5](05-05-reading-two-episodes-2008-and-2021-23.md) returns to the 2020s in detail.
- **Sideways:** why a government would be tempted by the menu before an election, and how that spoils expectations, is [`political-economy` 4.6](../../political-economy/lessons/04-06-political-budget-cycles.md).
