# Macroeconomics · Lesson 1.4: Unemployment: stocks and flows

> ⏱ ~15 min · Module 1: Measuring an economy · Builds on: [1.2 Real, nominal, and growth rates](01-02-real-nominal-and-growth-rates.md) · Unlocks: [2.1 Production and who gets what](02-01-production-and-who-gets-what.md), [4.1 Business cycles](04-01-business-cycles-the-output-gap-and-okuns-law.md)

## Why this matters

In November 2026 the US unemployment rate was 4.0 percent, and 6.9 million people were looking for work. It is easy to picture the same 6.9 million, month after month. In fact, in that single month about 3 million people left unemployment and nearly as many entered it. An unemployment rate is the water level in a bath with both taps running, and you cannot understand the level without the taps. The flow view also tells you when a falling rate is bad news.

## The idea

Picture 1,000 workers. Every month 12 in every 1,000 jobs end, and 288 in every 1,000 unemployed people find work. If few are unemployed, more people lose jobs than find them, and the pool fills. If many are, the finders outnumber the losers and it drains. Somewhere the two flows match, and unemployment settles there. That level depends only on the two rates.

So there are two very different ways to have 5 percent unemployment. In one country jobs end often and new ones come quickly: many people have a short spell. In another jobs rarely end, but whoever loses one waits most of a year. The rate is the same. The lives are not.

## The formal version

Everyone aged 16 and over is in one of three states. **Employed** ($E$): did any paid work in the survey week. **Unemployed** ($U$): had no job, wanted one, *and looked in the past four weeks*. **Out of the labor force** ($N$): everyone else, such as students, retirees, carers, and people who have stopped looking. Then

$$u = \frac{U}{E+U}, \qquad \text{participation rate} = \frac{E+U}{E+U+N}.$$

The employment rate is $E/(E+U+N)$.

*In words:* the [unemployment rate](../reference.md#unemployment-rate) $u$ is the share of the *labor force* without work; [participation](../reference.md#labor-force-participation-rate) is the share of the adult population in the labor force; the employment rate is the share with jobs.

**The flow model.** Ignore $N$ for now and fix the labor force. Each month a fraction $s$ of the employed lose their jobs (the **separation rate**) and a fraction $f$ of the unemployed find one (the **job-finding rate**). Unemployment changes by inflow minus outflow:

$$u_{t+1} - u_t = s\,(1-u_t) - f\,u_t.$$

Set the change to zero:

$$\boxed{\,u^* = \frac{s}{s+f}\,}$$

*In words:* [steady-state unemployment](../reference.md#steady-state-unemployment) is the job-losing rate as a share of total turnover.

**How fast it gets there.** Subtract $u^*$ from both sides of the law of motion:

$$u_{t+1} - u^* = (1 - s - f)\,(u_t - u^*).$$

*In words:* each month a fraction $s+f$ of the gap closes. With US-sized rates most of a gap is gone in a few months, so the rate you see is usually near the $u^*$ implied by current flows.

**Duration.** With a constant chance $f$ of finding work each month, the average spell lasts $1/f$ months (the mean of a [geometric distribution](../../prob-stat-refresher/lessons/02-02-discrete-distributions.md)).

## Picture

![Three boxes, employed 163.6 million, unemployed 6.9 million, and out of the labor force 105.3 million, joined by six arrows. Employed to unemployed 1.17 million, back 1.48; employed to out of the labor force 4.64, back 4.35; unemployed to out of the labor force 1.61, back 1.70.](assets/01-04-fig1.svg)

The biggest arrows do not touch unemployment at all: most people who take a job in a given month were not counted as unemployed the month before.

## Worked examples

**Example 1 (the bath).** Let $s = 0.012$ and $f = 0.288$. Then

$$u^* = \frac{0.012}{0.012+0.288} = \frac{0.012}{0.300} = 4.0\%,$$

with average spell $1/0.288 = 3.5$ months. Now a recession: firms cut back hiring and $f$ falls to $0.168$, with $s$ unchanged. The new steady state is $0.012/0.180 = 6.7$ percent, and the average spell is 6.0 months. The gap shrinks by a factor $1 - 0.180 = 0.82$ each month, so from 4.0 the rate goes to 4.5, 4.9, 5.2, and is at 5.9 after six months. No extra layoffs were needed. Slower hiring alone does this.

**Example 2 (why you'd care): the real numbers.** From the November 2026 survey, in thousands: $E = 163{,}637$, $U = 6{,}868$, $N = 105{,}294$.

$$u = \frac{6{,}868}{170{,}505} = 4.0\%, \qquad \text{participation} = \frac{170{,}505}{275{,}799} = 61.8\%,$$

and the employment rate is $163{,}637/275{,}799 = 59.3$ percent.

Now the flows from October. Of 163,575 employed, 1,170 became unemployed: $s = 0.72$ percent. Of 7,066 unemployed, 1,484 found work: $f = 21.0$ percent. The two-state formula predicts $0.0072/(0.0072+0.2100) = 3.3$ percent, below the actual 4.0. The reason is in the picture: 1.70 million people entered unemployment from *outside* the labor force, more than came from jobs. The two-state model gives the right logic and leaves out one of the taps.

## Watch out

- **You might think** a falling unemployment rate means more people working. It also falls when job-seekers give up and leave the labor force (P1). Read it beside the employment rate.
- **You might think** everyone without a job is unemployed. A retiree, a student and a discouraged worker who stopped searching are all in $N$.
- **You might think** full employment means zero unemployment. As long as jobs end and searching takes time, $u^* > 0$. Economists call the rate consistent with stable inflation the **natural rate** ([4.5](04-05-the-phillips-curve.md)).

## One-liner

> Unemployment is a bath with the taps running: the level settles where job losses equal job finds, at $s/(s+f)$.

## Problems

**P1 (🟢)** An adult population of 1,000 has 570 employed and 30 unemployed. Compute the unemployment, participation and employment rates. Then 10 of the unemployed give up looking. Recompute, and say which rate told the truth.

**P2 (🟡)** Country A has $s = 2$ percent and $f = 38$ percent a month. Country B has $s = 0.5$ percent and $f = 9.5$ percent. Find the unemployment rate and the average spell in each. Which would you rather lose your job in, and which policy question does each face?

**P3 (🔴, optional)** A shock pushes unemployment above $u^*$ in both countries. How many months until half the gap is gone in each? Use the answer to say why a recession leaves longer scars in B.

<details>
<summary>Solutions</summary>

**P1.** Before: $u = 30/600 = 5.0$ percent; participation $600/1{,}000 = 60$ percent; employment $57$ percent. After: $u = 20/590 = 3.4$ percent; participation $59$ percent; employment $57$ percent. Unemployment "improved" by more than a point with nobody hired. The employment rate, unchanged, told the truth.

**P2.** A: $u^* = 0.02/0.40 = 5.0$ percent, spell $1/0.38 = 2.6$ months. B: $0.005/0.100 = 5.0$ percent, spell $1/0.095 = 10.5$ months. Same rate; you would rather lose a job in A. A's question is why jobs end so often. B's is why hiring is so slow: long spells erode skills and savings, and the burden falls on fewer people for longer.

**P3.** The gap is multiplied by $1-s-f$ each month: $0.60$ in A, $0.90$ in B. Half-life solves $(1-s-f)^t = 0.5$: in A, $\ln 0.5/\ln 0.60 = 1.4$ months; in B, $\ln 0.5/\ln 0.90 = 6.6$ months. The same shock that is a bad quarter in A is a bad year in B, because low turnover drains the pool slowly. Those who are unemployed longest are also the ones whose skills fade, which can lower $f$ further.

</details>

## Flashback

**From [Lesson 1.2](01-02-real-nominal-and-growth-rates.md) (Real, nominal, and growth rates):** Nominal GDP rises from 800 to 874 while the deflator goes from 125 to 130 (base year = 100). Find real GDP in both years, real growth, and check it against the shortcut.

<details>
<summary>Solution</summary>

Real GDP is nominal GDP divided by the deflator over 100: $800/1.25 = 640$ and $874/1.30 = 672.3$. Real growth: $672.3/640 - 1 = 5.0$ percent.

Shortcut: nominal growth $874/800 - 1 = 9.25$ percent; inflation $130/125 - 1 = 4.0$ percent; difference $5.25$ percent. The shortcut is about a fifth of a point high because it drops the cross term.

</details>

## Connections

- **Backward:** the law of motion is a linear difference equation, the discrete cousin of the relaxation equation in [`ode-refresher` 1.3](../../ode-refresher/lessons/01-03-first-order-models.md): a gap that decays at a constant proportional rate.
- **Forward:** [4.1](04-01-business-cycles-the-output-gap-and-okuns-law.md) ties unemployment to output with Okun's law, and [4.5](04-05-the-phillips-curve.md) ties it to inflation. [`grad-macro` 6.3](../../grad-macro/lessons/06-03-search-matching-dmp.md) keeps $u^* = s/(s+f)$ and explains where $f$ comes from.
- **Sideways:** a two-state system with constant switching rates is a Markov chain, and $u^*$ is its stationary distribution, the kind of object [`grad-macro` 1.5](../../grad-macro/lessons/01-05-stochastic-dynamic-programming.md) works with.
