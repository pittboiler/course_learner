# Macroeconomics — Syllabus

> Economics & Finance · Tier 0 · 24 lessons · Prereqs: [`calc-refresher`](../calc-refresher/syllabus.md), [`micro-refresher`](../micro-refresher/syllabus.md) · Roadmap id: `macro-refresher`

## Goal

Undergraduate macroeconomics at the intermediate level, taught fast: how an economy is measured, what sets its income in the long run, what money and central banks do, why output and jobs fluctuate, and what policy can and cannot fix. By the end you can read a GDP, inflation, jobs or central-bank release and say which model it speaks to, and you hold the ideas that [`grad-macro`](../grad-macro/syllabus.md) starts by assuming.

The models here are the static or one-step versions, solved by hand with algebra and one derivative. Deliberately skipped: dynamic programming, rational-expectations systems and micro-founded cycles ([`grad-macro`](../grad-macro/syllabus.md)); the theory of credit, bank runs, default and debt sustainability ([`economics-of-debt`](../economics-of-debt/syllabus.md)); tax design ([`public-economics`](../public-economics/syllabus.md)); trade theory and the finer points of exchange rates and currency crises ([`international-economics`](../international-economics/syllabus.md)); and estimation ([`econometrics`](../econometrics/syllabus.md)).

US data are used throughout and dated wherever they appear. The statistics were checked at the source in December 2026 and will be revised.

## Dangerous Checklist

When you finish, you can:

- [ ] Compute GDP by expenditure, income and value added, and say what a given transaction adds to it
- [ ] Split nominal growth into real growth and inflation, and explain why the answer depends on whose prices you use
- [ ] Turn labour-market flows into an unemployment rate, and say when a falling rate is bad news
- [ ] Derive the wage, the rental rate and factor shares from a Cobb–Douglas economy
- [ ] Solve a two-period consumption problem and predict who spends a windfall
- [ ] Find a Solow steady state, trace a transition, and account for growth by source
- [ ] Explain how banks create money and how a central bank sets an interest rate when reserves are ample
- [ ] Get from the policy rate to the real rate a borrower pays, through expectations, term and credit premiums
- [ ] Derive the multiplier and the IS curve, and say why the multiplier depends on the central bank
- [ ] Run a demand shock and a supply shock through the IS–Phillips–policy-rule model, period by period
- [ ] Compute a Taylor-rule rate, a debt-ratio path and an interest-parity forecast
- [ ] Say which two of the trilemma's three a country has picked, and what a peg costs it in a shock

## Modules

### Module 1: Measuring an economy

Four statistics carry most of the news. Each is a definition with choices buried in it.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 1.1 | GDP, measured three ways | Compute GDP three ways and classify any transaction | value added, expenditure identity, income side, imports, what GDP leaves out |
| 1.2 | Real, nominal, and growth rates | Separate quantities from prices and handle growth-rate arithmetic | base-year prices, deflator, chain weighting, log approximation, rule of 70, annualizing |
| 1.3 | Inflation and the price index | Build a price index and use it on wages and interest rates | Laspeyres and Paasche, substitution bias, CPI vs PCE, core, the Fisher equation |
| 1.4 | Unemployment: stocks and flows | Get from job-finding and separation rates to an unemployment rate | participation, the three states, steady-state rate, duration, discouraged workers |

**Boss problem 1:** A two-good island reports nominal GDP up 24.5 percent. Compute real growth at both years' prices, the deflator and the CPI, the real wage, and the unemployment rate its monthly flows imply; then write the two-sentence press release the numbers support.

### Module 2: The long run

What an economy can produce, how the proceeds are split, and why some grow.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 2.1 | Production and who gets what | Derive factor prices and shares from a production function | constant returns, marginal products, factor shares, wage growth and productivity |
| 2.2 | Consumption and saving in two periods | Solve the saving problem and predict responses to income and interest rates | intertemporal budget, Euler equation, smoothing, MPC, borrowing constraints |
| 2.3 | Saving, investment, and the real interest rate | Find the real rate that clears the capital market, closed and open | national saving, crowding out, natural rate, NX = S − I |
| 2.4 | The Solow model | Compute a steady state and trace the transition to it | capital accumulation, diminishing returns, steady state, golden rule |
| 2.5 | Growth accounting and why countries differ | Attribute growth and income gaps to inputs and productivity | Solow residual, capital deepening, conditional convergence, level accounting |

**Boss problem 2:** An economy at its Solow steady state raises its saving rate from 20 to 31.25 percent. Find the old and new steady states, the growth rate at the start of the transition, what happens to the wage, the real interest rate and labour's share, and what a growth accountant would report over the whole transition.

### Module 3: Money and interest rates

Who makes money, what it does to prices, and how one overnight rate reaches a mortgage.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 3.1 | Money and the banks that make it | Track money creation on balance sheets | monetary base, M1 and M2, loans create deposits, the money multiplier and its limits, bank capital |
| 3.2 | The quantity theory and inflation | Link money growth, velocity, inflation and nominal interest rates | MV = PY, Fisher effect, seigniorage, hyperinflation, who pays for surprises |
| 3.3 | How a central bank sets the interest rate | Explain rate control with scarce and with ample reserves | open-market operations, interest on reserves, floor system, balance sheet, quantitative easing |
| 3.4 | From the policy rate to the rates that matter | Build a borrower's real rate from the policy path and premiums | expectations hypothesis, term premium, credit spread, forward rates, forward guidance |

**Boss problem 3:** A panic raises currency holdings and bank reserves. Find how much base money keeps the money stock steady, the money growth that would deliver the inflation target afterwards, and the real rate a firm pays once the expected policy path, the term premium and its credit spread are added.

### Module 4: The short run

Prices are slow, so spending decides output. This module builds the model central banks argue with.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 4.1 | Business cycles, the output gap, and Okun's law | Describe a recession and translate a gap into unemployment | potential output, sticky prices, recession dating, Okun's law |
| 4.2 | The Keynesian cross and the multiplier | Derive the spending and tax multipliers | planned expenditure, MPC, rounds of spending, leakages, balanced-budget multiplier |
| 4.3 | The IS curve | Derive how the real rate moves output, and find the natural rate | interest-sensitive investment, IS slope and shifts, output-gap form, natural rate |
| 4.4 | IS–LM and the policy rate | Solve for output and the interest rate under a money target and a rate target | money demand, LM curve, crowding out, rate targeting, Poole's result, liquidity trap |
| 4.5 | The Phillips curve | Link inflation to slack and expectations, and price a disinflation | natural rate of unemployment, expectations-augmented curve, adaptive vs anchored, sacrifice ratio |
| 4.6 | Putting it together: the three-equation model | Trace demand and supply shocks through IS, Phillips curve and policy rule | aggregate demand in gap form, policy rule, Taylor principle, persistence |

**Boss problem 4:** In the module's running economy, investment demand slumps while expected inflation is zero. Find the natural rate, show the policy rate cannot reach it, compute two years of output and inflation if people expect last year's inflation to continue, and find the fiscal expansion that would have closed the gap.

### Module 5: Policy and the open economy

Rules, credibility, debts and exchange rates; then two episodes to test the whole kit.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 5.1 | Monetary policy: rules, credibility, and the lower bound | Compute a rule-based rate and say why commitment and the zero bound matter | Taylor rule, inflation targeting, time inconsistency, effective lower bound |
| 5.2 | Fiscal policy and the debt | Judge a stimulus and project a debt ratio | automatic stabilizers, state-dependent multipliers, primary deficit, debt-ratio arithmetic |
| 5.3 | Exchange rates and parity | Use real exchange rates and the parity conditions | real exchange rate, purchasing power parity, uncovered interest parity, overshooting |
| 5.4 | Open-economy policy and the trilemma | Solve for policy effects under floating and fixed rates | Mundell–Fleming, capital mobility, defending a peg, the trilemma |
| 5.5 | Reading two episodes: 2008 and 2021–23 | Test the model on a slump and an inflation, and see where it breaks | lower bound, missing disinflation, supply shocks, anchored expectations, the Lucas critique |

**Boss problem 5:** A small country pegs its currency with open capital markets when the foreign interest rate rises a point. Compute output under the peg and under a float, the fiscal expansion that would hold output under the peg, and what the rate rise and that expansion do to its debt ratio; then say which leg of the trilemma you would give up and what that costs.

## Sources of truth

- Blanchard, *Macroeconomics* (the IS, policy-rate and Phillips-curve treatment of the short run)
- Mankiw, *Macroeconomics* (measurement, the classical long run, the open economy)
- Jones, *Macroeconomics* (growth, and the gap form of the short-run model)
- Data: Bureau of Economic Analysis and FRED (GDP), Bureau of Labor Statistics (prices, jobs, productivity), Federal Reserve (policy rates, balance sheet, money)

## Notes

- **Why 24 lessons.** [`micro-refresher`](../micro-refresher/syllabus.md) runs to 15. Macro needs more because measurement, money and the open economy are each a subject of their own, and no other course in the library teaches them.
- **Ownership.** This course owns GDP and price measurement, unemployment flows, money creation and rate control, the Keynesian cross, IS–LM, the textbook Phillips curve and Mundell–Fleming. [`grad-macro`](../grad-macro/syllabus.md) owns the Solow model in continuous time, growth theory, permanent income, search unemployment and the New Keynesian model; 2.2, 2.4, 2.5, 4.5 and 4.6 are first passes that point there. [`economics-of-debt`](../economics-of-debt/syllabus.md) owns debt dynamics, runs and default; 5.2 does the one-line arithmetic. [`international-relations` 5.3](../international-relations/lessons/05-03-hegemonic-stability-and-the-liberal-economic-order.md) uses the trilemma in politics; 5.4 derives it.
- **Symbols** follow [`grad-macro`](../grad-macro/reference.md#notation) wherever the two overlap, so $x$ is the output gap and $r^n$ the natural rate in both.
