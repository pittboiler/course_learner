# Macroeconomics · Reference Card

> Open book. This card is meant to be open while you work — including during
> quizzes. Nothing here is something you're expected to recall cold.

Macro has two time scales. In the long run, output is set by workers, capital and
know-how, and money sets only prices. In the short run, spending moves output, and
a central bank steers spending with an interest rate. This card has the accounting,
the formulas for both, and the numbers of the course's running economy.

## Notation

Rates and gaps are in percent unless a formula says otherwise.

| Symbol | Means | First used |
|---|---|---|
| $Y$; $C, I, G, NX$ | output (GDP), and who buys it: households, investment, government, foreigners on net | [1.1](lessons/01-01-gdp-three-ways.md) |
| $X$, $M$ | exports and imports (in 1.1). $M$ is money from Module 3 on | [1.1](lessons/01-01-gdp-three-ways.md) |
| $P$ | the price level: GDP deflator or CPI | [1.2](lessons/01-02-real-nominal-and-growth-rates.md) |
| $g_Z$ | growth rate of $Z$ | [1.2](lessons/01-02-real-nominal-and-growth-rates.md) |
| $\pi$, $\pi^e$, $\pi^*$ | inflation: actual, expected, the central bank's target | [1.3](lessons/01-03-inflation-and-the-price-index.md) |
| $i$, $r$ | nominal and real interest rate | [1.3](lessons/01-03-inflation-and-the-price-index.md) |
| $u$, $u^n$ | unemployment rate; its natural rate | [1.4](lessons/01-04-unemployment-stocks-and-flows.md) |
| $s$, $f$ | in 1.4: monthly separation and job-finding rates. In 2.4, $s$ is the saving rate and $f(k)$ is output per worker | [1.4](lessons/01-04-unemployment-stocks-and-flows.md) |
| $A, K, L$ | productivity, capital, labor | [2.1](lessons/02-01-production-and-who-gets-what.md) |
| $\alpha$, $\delta$, $n$ | capital's share; depreciation rate; labor-force growth | [2.1](lessons/02-01-production-and-who-gets-what.md) |
| $w$, $R$ | real wage; rental rate of capital ($R = r + \delta$) | [2.1](lessons/02-01-production-and-who-gets-what.md) |
| $\beta$, $W$ | patience; lifetime wealth (in 1.3, $W$ is a money wage) | [2.2](lessons/02-02-consumption-and-saving-in-two-periods.md) |
| $T$ | taxes net of transfers | [2.3](lessons/02-03-saving-investment-and-the-real-interest-rate.md) |
| $r^n$, $r^*$ | natural real rate; world real rate | [2.3](lessons/02-03-saving-investment-and-the-real-interest-rate.md) |
| $k$, $y$ | capital and output per worker. In 4.4, $k$ is money demand's response to income | [2.4](lessons/02-04-the-solow-model.md) |
| $B$, $m$ | monetary base; money multiplier. In 4.2, $m$ is the share of income spent on imports | [3.1](lessons/03-01-money-and-the-banks-that-make-it.md) |
| $c$, $\rho$ | currency and reserves, each per unit of deposits | [3.1](lessons/03-01-money-and-the-banks-that-make-it.md) |
| $V$ | velocity of money | [3.2](lessons/03-02-the-quantity-theory-and-inflation.md) |
| $\tau_n$; $p$, $\ell$ | term premium; chance of default, share lost if it happens | [3.4](lessons/03-04-from-the-policy-rate-to-the-rates-that-matter.md) |
| $x$, $Y^n$ | output gap; potential output | [4.1](lessons/04-01-business-cycles-the-output-gap-and-okuns-law.md) |
| $b$ | Okun's coefficient, about 0.5 | [4.1](lessons/04-01-business-cycles-the-output-gap-and-okuns-law.md) |
| $c_0$, $c_1$ | consumption that does not depend on income; the marginal propensity to consume. In 2.2, $c_1$ and $c_2$ are consumption now and later | [4.2](lessons/04-02-the-keynesian-cross-and-the-multiplier.md) |
| $\phi$, $a$ | fall in investment, and in the output gap, per point of the real rate | [4.3](lessons/04-03-the-is-curve.md) |
| $h$ | fall in money demand per point of the interest rate | [4.4](lessons/04-04-is-lm-and-the-policy-rate.md) |
| $\kappa$, $v$ | Phillips-curve slope; supply shock | [4.5](lessons/04-05-the-phillips-curve.md) |
| $\theta_\pi$, $g_t$ | how hard policy leans on inflation; the inflation gap $\pi-\pi^*$ (4.6 only) | [4.6](lessons/04-06-the-three-equation-model.md) |
| $t$ | share of income taken by taxes, net of transfers (as a subscript, time) | [4.2](lessons/04-02-the-keynesian-cross-and-the-multiplier.md) |
| $d$, $pd$, $g$ | debt ratio; primary deficit ratio; nominal GDP growth | [5.2](lessons/05-02-fiscal-policy-and-the-debt.md) |
| $e$, $q$ | home price of foreign currency (up = depreciation); real exchange rate. In 1.2, $q$ is a quantity or a quarterly growth rate | [5.3](lessons/05-03-exchange-rates-and-parity.md) |

## Definitions

### Gross domestic product

The market value of everything finished that was made in the country this period.

$$Y = C + I + G + NX$$

Equal to the sum of value added, and to the sum of incomes. Transfers, resales and
financial trades are not in it.

*Introduced:* [1.1](lessons/01-01-gdp-three-ways.md)

### Nominal and real GDP

Nominal values output at each year's own prices; real holds prices fixed, so only
quantities move.

*Introduced:* [1.2](lessons/01-02-real-nominal-and-growth-rates.md)

### Chain weighting

Measure growth at old prices and at new prices, take the geometric mean, and link
the years together. It avoids favoring either year's prices.

*Introduced:* [1.2](lessons/01-02-real-nominal-and-growth-rates.md)

### GDP deflator

The price level implied by GDP: what is left of nominal GDP after quantities.

$$P = \frac{\text{nominal GDP}}{\text{real GDP}}\times 100$$

*Introduced:* [1.2](lessons/01-02-real-nominal-and-growth-rates.md)

### Price index

The cost of a fixed shopping list now, relative to its cost in a base year. Laspeyres
uses the old list, Paasche the new one, Fisher the geometric mean of the two.

*Introduced:* [1.3](lessons/01-03-inflation-and-the-price-index.md)

### Substitution bias

A fixed list ignores that people switch away from what got dearer, so it overstates
the rise in the cost of living.

*Introduced:* [1.3](lessons/01-03-inflation-and-the-price-index.md)

### Consumer price index

The US index of what urban households pay out of pocket (CPI). Close to Laspeyres.

*Introduced:* [1.3](lessons/01-03-inflation-and-the-price-index.md)

### PCE price index

A Fisher-type index covering all household consumption, including care paid for by
insurers. The Federal Reserve's 2 percent goal is stated in it. Usually runs a
little below the CPI.

*Introduced:* [1.3](lessons/01-03-inflation-and-the-price-index.md)

### Core inflation

Inflation leaving out food and energy. A better forecaster of overall inflation, not
a better measure of living costs.

*Introduced:* [1.3](lessons/01-03-inflation-and-the-price-index.md)

### Real interest rate

What a loan pays in goods.

$$1+r = \frac{1+i}{1+\pi}, \qquad r \approx i - \pi$$

*Ex ante* uses expected inflation and guides decisions; *ex post* uses the actual
rate and settles who gained.

*Introduced:* [1.3](lessons/01-03-inflation-and-the-price-index.md)

### Fisher equation

The nominal rate is the real rate plus expected inflation: $i = r + \pi^e$. The
**Fisher effect** is the long-run claim that higher money growth raises $i$ one for
one.

*Introduced:* [1.3](lessons/01-03-inflation-and-the-price-index.md), [3.2](lessons/03-02-the-quantity-theory-and-inflation.md)

### Unemployment rate

The share of the *labor force* (employed plus unemployed) without a job. To count as
unemployed you must have looked in the past four weeks.

$$u = \frac{U}{E+U}$$

*Introduced:* [1.4](lessons/01-04-unemployment-stocks-and-flows.md)

### Labor force participation rate

The share of the adult population that is employed or looking. The *employment rate*
is the share employed.

*Introduced:* [1.4](lessons/01-04-unemployment-stocks-and-flows.md)

### Steady-state unemployment

The level at which job losses equal job finds.

$$u^* = \frac{s}{s+f}$$

*Introduced:* [1.4](lessons/01-04-unemployment-stocks-and-flows.md)

### Aggregate production function

Output from capital, labor and productivity.

$$Y = AK^{\alpha}L^{1-\alpha}$$

*Introduced:* [2.1](lessons/02-01-production-and-who-gets-what.md)

### Marginal product

The extra output from one more unit of an input, others fixed. Competitive firms pay
each input its marginal product.

*Introduced:* [2.1](lessons/02-01-production-and-who-gets-what.md)

### Intertemporal budget constraint (household)

The present value of spending equals the present value of income.

$$c_1 + \frac{c_2}{1+r} = y_1 + \frac{y_2}{1+r}$$

*Introduced:* [2.2](lessons/02-02-consumption-and-saving-in-two-periods.md)

### Euler equation

At the best plan, a unit spent now is worth as much as a unit saved.

$$u'(c_1) = \beta(1+r)\,u'(c_2)$$

*Introduced:* [2.2](lessons/02-02-consumption-and-saving-in-two-periods.md)

### Marginal propensity to consume

The share of an extra unit of current income that is spent now. Small for a windfall
if you can smooth, near 1 for a lasting raise, exactly 1 if you want to borrow and
cannot.

*Introduced:* [2.2](lessons/02-02-consumption-and-saving-in-two-periods.md)

### National saving

Output not consumed by households or government.

$$S = Y - C - G = (Y-T-C) + (T-G)$$

*Introduced:* [2.3](lessons/02-03-saving-investment-and-the-real-interest-rate.md)

### Crowding out

Government borrowing takes saving that would have financed investment, or raises the
rate until investment gives way. Complete when output cannot rise; absent when there
is slack and the interest rate is held.

*Introduced:* [2.3](lessons/02-03-saving-investment-and-the-real-interest-rate.md)

### Natural rate of interest

The real rate at which output equals potential, $r^n$. It moves with every demand
shock and can only be estimated.

*Introduced:* [2.3](lessons/02-03-saving-investment-and-the-real-interest-rate.md), [4.3](lessons/04-03-the-is-curve.md)

### Steady state

The capital per worker at which new investment only just replaces what wears out and
equips new workers.

$$s f(k^*) = (n+\delta)k^*$$

*Introduced:* [2.4](lessons/02-04-the-solow-model.md)

### Break-even investment

The investment per worker needed to keep capital per worker constant, $(n+\delta)k$.

*Introduced:* [2.4](lessons/02-04-the-solow-model.md)

### Golden rule

The steady state with the most consumption: $f'(k) = n+\delta$. For Cobb–Douglas, a
saving rate equal to $\alpha$. Above it an economy is *dynamically inefficient*:
everyone gains from saving less.

*Introduced:* [2.4](lessons/02-04-the-solow-model.md)

### Solow residual

Growth not explained by inputs, also called total factor productivity growth. Found
by subtraction, so it holds measurement error as well as technology.

$$g_A = g_Y - \alpha g_K - (1-\alpha)g_L$$

*Introduced:* [2.5](lessons/02-05-growth-accounting-and-why-countries-differ.md)

### Monetary base

What the central bank issues: currency held by the public plus bank reserves.

*Introduced:* [3.1](lessons/03-01-money-and-the-banks-that-make-it.md)

### Money supply

Currency held by the public plus deposits, $M = \text{Cu} + D$. **M1** counts the
most liquid deposits; **M2** adds small time deposits and retail money funds. Most of
it is created by banks when they lend.

*Introduced:* [3.1](lessons/03-01-money-and-the-banks-that-make-it.md)

### Bank capital

A bank's assets minus its debts: the owners' stake, and the first thing to absorb
losses. The *capital ratio* is capital over assets.

*Introduced:* [3.1](lessons/03-01-money-and-the-banks-that-make-it.md)

### Velocity

How many times a unit of money is spent on final output in a year, $V = PY/M$.

*Introduced:* [3.2](lessons/03-02-the-quantity-theory-and-inflation.md)

### Quantity equation

$$MV = PY, \qquad \pi \approx g_M + g_V - g_Y$$

True by definition. It becomes a theory of inflation only if velocity is stable and
output does not depend on money.

*Introduced:* [3.2](lessons/03-02-the-quantity-theory-and-inflation.md)

### Seigniorage

The real resources a government gets by creating money: inflation (the tax rate)
times holdings of the money it issues (the base).

*Introduced:* [3.2](lessons/03-02-the-quantity-theory-and-inflation.md)

### Reserves

Banks' deposits at the central bank, used to pay each other. Banks cannot change the
total among themselves; the table [Who changes reserves](reference.md#who-changes-reserves) lists
what does.

*Introduced:* [3.3](lessons/03-03-how-a-central-bank-sets-the-interest-rate.md)

### Open-market operations

The central bank buying or selling bonds, paid for by creating or destroying
reserves.

*Introduced:* [3.3](lessons/03-03-how-a-central-bank-sets-the-interest-rate.md)

### Interest on reserves

What the central bank pays banks on reserves. No bank lends for less, so it anchors
the overnight rate. The rate can sit slightly below it, because some lenders cannot
earn it.

*Introduced:* [3.3](lessons/03-03-how-a-central-bank-sets-the-interest-rate.md)

### Ample reserves

A regime with so many reserves that demand is flat at the floor, so the central bank
sets the rate by naming it and the quantity hardly matters.

*Introduced:* [3.3](lessons/03-03-how-a-central-bank-sets-the-interest-rate.md)

### Quantitative easing

Buying long-term bonds with new reserves to lower long rates. An asset swap, not a
gift.

*Introduced:* [3.3](lessons/03-03-how-a-central-bank-sets-the-interest-rate.md)

### Expectations hypothesis

A long rate is about the average of the short rates expected over its life.

$$(1+i_2)^2 = (1+i_1)(1+i_1^e)$$

*Introduced:* [3.4](lessons/03-04-from-the-policy-rate-to-the-rates-that-matter.md)

### Term premium

The extra yield lenders usually want for locking money away, on top of expected short
rates.

*Introduced:* [3.4](lessons/03-04-from-the-policy-rate-to-the-rates-that-matter.md)

### Forward rate

The future short rate implied by today's yields, $1+f = (1+i_2)^2/(1+i_1)$. Equal to
the expected rate only if there is no term premium.

*Introduced:* [3.4](lessons/03-04-from-the-policy-rate-to-the-rates-that-matter.md)

### Credit spread

What a risky borrower pays above a safe one: about $p\,\ell$ to cover expected losses,
plus a charge for bearing the risk.

*Introduced:* [3.4](lessons/03-04-from-the-policy-rate-to-the-rates-that-matter.md)

### Forward guidance

Moving long rates today by saying what the policy rate will do later. Works only as
far as it is believed.

*Introduced:* [3.4](lessons/03-04-from-the-policy-rate-to-the-rates-that-matter.md)

### Potential output

What the economy produces with normal use of labor and capital, $Y^n$. Estimated,
never observed.

*Introduced:* [4.1](lessons/04-01-business-cycles-the-output-gap-and-okuns-law.md)

### Output gap

How far output is from potential.

$$x = \frac{Y-Y^n}{Y^n}$$

*Introduced:* [4.1](lessons/04-01-business-cycles-the-output-gap-and-okuns-law.md)

### Okun's law

Each point of output gap goes with about half a point of unemployment.

$$u - u^n = -b\,x, \qquad \Delta u \approx -b\,(g_Y - g_{Y^n})$$

*Introduced:* [4.1](lessons/04-01-business-cycles-the-output-gap-and-okuns-law.md)

### Recession

The stretch from a peak in activity to the next trough. In the United States a
committee dates it from several series; "two falling quarters" is only a rule of
thumb.

*Introduced:* [4.1](lessons/04-01-business-cycles-the-output-gap-and-okuns-law.md)

### Multiplier

The rise in output per unit of extra spending, once each round of income has been
partly re-spent. Assumes slack and an unchanged interest rate.

$$\frac{\Delta Y}{\Delta G} = \frac{1}{1-c_1}$$

*Introduced:* [4.2](lessons/04-02-the-keynesian-cross-and-the-multiplier.md)

### IS curve

The output consistent with each real interest rate. In gap form:

$$x = -a\,(r - r^n)$$

*Introduced:* [4.3](lessons/04-03-the-is-curve.md)

### Money demand

How much money people want to hold: more with higher income, less with a higher
nominal rate. $M/P = kY - hi$.

*Introduced:* [4.4](lessons/04-04-is-lm-and-the-policy-rate.md)

### LM curve

The pairs of output and interest rate at which money demand equals a *fixed* money
supply. If the central bank sets the rate instead, it is replaced by a horizontal
line.

*Introduced:* [4.4](lessons/04-04-is-lm-and-the-policy-rate.md)

### Phillips curve

Inflation is what people expect, plus how hot the economy runs, plus shocks.

$$\pi = \pi^e + \kappa x + v$$

*Introduced:* [4.5](lessons/04-05-the-phillips-curve.md)

### Natural rate of unemployment

The rate at which inflation has no tendency to rise or fall, $u^n$. Demand cannot
lower it; changes in job-finding and separation can.

*Introduced:* [4.5](lessons/04-05-the-phillips-curve.md)

### Anchored expectations

People expect the target whatever inflation did last year ($\pi^e = \pi^*$), so shocks
pass through once. The opposite, *adaptive*, is $\pi^e = \pi_{-1}$: shocks persist.

*Introduced:* [4.5](lessons/04-05-the-phillips-curve.md)

### Sacrifice ratio

Output lost, in percent of a year's GDP, to lower inflation by one point: $1/\kappa$
with adaptive expectations, near zero with anchored ones.

*Introduced:* [4.5](lessons/04-05-the-phillips-curve.md)

### Taylor principle

Raise the nominal rate by *more* than inflation has risen, so that the real rate goes
up. Otherwise inflation feeds itself.

*Introduced:* [4.6](lessons/04-06-the-three-equation-model.md)

### Taylor rule

$$i = r^n + \pi + 0.5(\pi - \pi^*) + 0.5x$$

The original has $r^n = \pi^* = 2$. A yardstick, not a formula any central bank obeys.

*Introduced:* [5.1](lessons/05-01-monetary-policy-rules-credibility-and-the-lower-bound.md)

### Time inconsistency

The best plan to announce is not the best to carry out once people have acted on it,
so it is not believed.

*Introduced:* [5.1](lessons/05-01-monetary-policy-rules-credibility-and-the-lower-bound.md)

### Effective lower bound

The policy rate cannot go much below zero, because cash pays zero. At the bound
$r = -\pi^e$, so falling inflation tightens policy.

*Introduced:* [5.1](lessons/05-01-monetary-policy-rules-credibility-and-the-lower-bound.md)

### Automatic stabilizers

Taxes and benefits that respond to income without a vote, shrinking every shock and
widening the deficit in slumps.

*Introduced:* [5.2](lessons/05-02-fiscal-policy-and-the-debt.md)

### Primary deficit

Government spending other than interest, minus taxes.

*Introduced:* [5.2](lessons/05-02-fiscal-policy-and-the-debt.md)

### Debt dynamics

The debt ratio grows with the interest–growth gap and with the primary deficit.

$$d_{t+1} = \frac{1+i}{1+g}\,d_t + pd$$

*Introduced:* [5.2](lessons/05-02-fiscal-policy-and-the-debt.md)

### Exchange rate

Here $e$ is the home price of one unit of foreign currency, so **a rise in $e$ is a
depreciation** of the home currency. Check which way up any quoted rate is.

*Introduced:* [5.3](lessons/05-03-exchange-rates-and-parity.md)

### Real exchange rate

The price of foreign goods relative to home goods. Higher $q$ means home goods are
relatively cheap.

$$q = \frac{eP^*}{P}$$

*Introduced:* [5.3](lessons/05-03-exchange-rates-and-parity.md)

### Purchasing-power parity

Goods should cost about the same everywhere, so currencies move with inflation
differences. A force over years: gaps halve in three to five.

$$\frac{\Delta e}{e} \approx \pi - \pi^*$$

*Introduced:* [5.3](lessons/05-03-exchange-rates-and-parity.md)

### Uncovered interest parity

The high-interest currency is expected to depreciate by enough to cancel its
advantage. Poor at predicting in the data. *Covered* parity, with a forward contract,
holds closely.

$$i - i^* \approx \text{expected depreciation}$$

*Introduced:* [5.3](lessons/05-03-exchange-rates-and-parity.md)

### Trilemma

A fixed exchange rate, free movement of capital, and your own interest rate: any two,
never three.

*Introduced:* [5.4](lessons/05-04-open-economy-policy-and-the-trilemma.md)

### Mundell-Fleming model

IS–LM for an open economy with $i = i^*$. Floating: money sets output and $q$ adjusts.
Fixed: spending sets output and $M$ adjusts.

*Introduced:* [5.4](lessons/05-04-open-economy-policy-and-the-trilemma.md)

## Formulas and rules

### Growth rates

| For | Growth is about |
|---|---|
| a product $PY$ | $g_P + g_Y$ |
| a ratio $Y/L$ | $g_Y - g_L$ |
| a power $Y^a$ | $a\,g_Y$ |
| a quarterly rate, annualized | $(1+q)^4 - 1$ |
| the average rate over $T$ years | $(Z_T/Z_0)^{1/T} - 1$ |

*From* [1.2](lessons/01-02-real-nominal-and-growth-rates.md)

### Rule of 70

Years to double $\approx 70\,/$ (growth rate in percent). Exactly, $\ln 2/\ln(1+g)$.

*From* [1.2](lessons/01-02-real-nominal-and-growth-rates.md)

### Price indexes

| Index | Formula |
|---|---|
| Laspeyres (old list) | $\sum p^1q^0 \big/ \sum p^0q^0$ |
| Paasche (new list) | $\sum p^1q^1 \big/ \sum p^0q^1$ |
| Fisher | $\sqrt{P_L P_P}$ |

A wage that keeps up: new wage $=$ old wage $\times$ new index $/$ old index.

*From* [1.3](lessons/01-03-inflation-and-the-price-index.md)

### Unemployment flows

$$u_{t+1} - u^* = (1-s-f)(u_t - u^*)$$

Average spell: $1/f$ months.

*From* [1.4](lessons/01-04-unemployment-stocks-and-flows.md)

### Factor prices (Cobb–Douglas)

| Object | Formula |
|---|---|
| real wage | $w = (1-\alpha)\,Y/L$ |
| rental rate | $R = \alpha\,Y/K$ |
| real interest rate | $r = R - \delta$ |
| shares of income | labor $1-\alpha$, capital $\alpha$ |

*From* [2.1](lessons/02-01-production-and-who-gets-what.md)

### Two-period consumption

With log utility, $c_1 = W/(1+\beta)$ and $c_2 = \beta(1+r)c_1$. If $\beta(1+r)=1$,
$c_1 = c_2 = \frac{1+r}{2+r}W$. If borrowing is impossible and the plan needs it,
$c_1 = y_1$.

*From* [2.2](lessons/02-02-consumption-and-saving-in-two-periods.md)

### Saving, investment and trade

| Economy | What adjusts |
|---|---|
| any | $S - I = NX$ |
| closed, output fixed | $r$ moves until $S = I(r)$ |
| small and open | $NX = S - I(r^*)$ |

*From* [2.3](lessons/02-03-saving-investment-and-the-real-interest-rate.md)

### Solow steady state

With $f(k) = k^{\alpha}$:

$$k^* = \left(\frac{s}{n+\delta}\right)^{\frac{1}{1-\alpha}}, \qquad y^* = \left(\frac{s}{n+\delta}\right)^{\frac{\alpha}{1-\alpha}}$$

Consumption is $(1-s)y^*$. Off the steady state, $\Delta k = sf(k) - (n+\delta)k$.

*From* [2.4](lessons/02-04-the-solow-model.md)

### Growth accounting

$$g_Y = g_A + \alpha g_K + (1-\alpha)g_L, \qquad g_y = g_A + \alpha g_k$$

Levels: $y = A^{\frac{1}{1-\alpha}}(K/Y)^{\frac{\alpha}{1-\alpha}}$.

*From* [2.5](lessons/02-05-growth-accounting-and-why-countries-differ.md)

### Money multiplier

$$M = \frac{1+c}{c+\rho}\,B$$

Deposits $= M/(1+c)$, currency $= cD$, reserves $= \rho D$. The ratios are choices, not
constants.

*From* [3.1](lessons/03-01-money-and-the-banks-that-make-it.md)

### Who changes reserves

| Event | Total reserves |
|---|---|
| central bank buys bonds | up |
| Treasury spends from its account | up |
| taxes paid into the Treasury's account | down |
| reverse repos rise | down |
| public withdraws cash | down |
| one bank pays or lends to another | no change |

*From* [3.3](lessons/03-03-how-a-central-bank-sets-the-interest-rate.md)

### The rate a borrower pays

$$\begin{aligned} r_{\text{firm}} \approx {}& \text{average expected policy rate}\\ &+ \text{term premium} + \text{credit spread} - \pi^e \end{aligned}$$

A bond paying 100 in $n$ years is worth $100/(1+i)^n$: price down when yields go up.

*From* [3.4](lessons/03-04-from-the-policy-rate-to-the-rates-that-matter.md)

### Multipliers

| Change | Effect on $Y$ |
|---|---|
| $G$, rate held | $\dfrac{1}{1-c_1}$ |
| $T$, rate held | $-\dfrac{c_1}{1-c_1}$ |
| $G$ and $T$ together | $1$ |
| $G$, with taxes $t$, imports $m$ | $\dfrac{1}{1-c_1(1-t)+m}$ |
| $G$, money supply held | $\dfrac{1}{(1-c_1)+\phi k/h}$ |
| $G$, output gap held | $0$ |

*From* [4.2](lessons/04-02-the-keynesian-cross-and-the-multiplier.md), [4.4](lessons/04-04-is-lm-and-the-policy-rate.md)

### The running economy

| Piece | Equation |
|---|---|
| consumption | $C = 200 + 0.5(Y-T)$ |
| policy | $G = 220$, $T = 200$ |
| investment | $I = 190 - 5r$ |
| IS | $Y = 1{,}020 - 10r$ |
| potential, natural rate | $Y^n = 1{,}000$, $r^n = 2$ |
| money demand | $M/P = 0.5Y - 20i$ (460 at rest) |
| net exports, in 5.4 | $NX = 100(q-1)$ |

*From* [4.2](lessons/04-02-the-keynesian-cross-and-the-multiplier.md), [4.3](lessons/04-03-the-is-curve.md), [4.4](lessons/04-04-is-lm-and-the-policy-rate.md), [5.4](lessons/05-04-open-economy-policy-and-the-trilemma.md)

### The three equations

| Block | Equation |
|---|---|
| demand | $x = -a(r-r^n)$ |
| inflation | $\pi = \pi^e + \kappa x + v$ |
| policy | $r = r^n + \theta_\pi(\pi-\pi^*)$ |

With adaptive expectations the inflation gap decays:

$$g_t = \frac{g_{t-1}+v_t}{1+\kappa a\theta_\pi}, \qquad x_t = -a\theta_\pi g_t, \qquad \sum x = -\frac{v}{\kappa}$$

The nominal rate is $i = r + \pi$.

*From* [4.6](lessons/04-06-the-three-equation-model.md)

### Debt arithmetic

| Question | Answer |
|---|---|
| primary deficit that holds $d$ steady | $d\,\dfrac{g-i}{1+g}$ |
| where $d$ settles, constant $pd$, $i<g$ | $\dfrac{pd\,(1+g)}{g-i}$ |
| where $d$ settles, constant *total* deficit $\delta_T$ | $\dfrac{\delta_T(1+g)}{g}$ |
| net debt cost of 1 of stimulus | $1 - t\times$ multiplier |

*From* [5.2](lessons/05-02-fiscal-policy-and-the-debt.md)

### Fixed or floating

| Capital mobile, prices fixed | Float | Fixed |
|---|---|---|
| what sets $Y$ | LM, given $i^*$ | IS, given $i^*$ and $q$ |
| what adjusts | $q$ | $M$ |
| fiscal policy | weak | strong |
| monetary policy | strong | none |

*From* [5.4](lessons/05-04-open-economy-policy-and-the-trilemma.md)

### Diagnosing a shock

With the safe real rate held where it was:

| Shock | $x$ | $\pi$ |
|---|---|---|
| spending falls | down | down |
| credit spread widens | down | down |
| supply disrupted | flat or down | up |
| expectations drift up | flat | up |

Then ask: what did borrowers pay, where was that against $r^n$, were expectations
anchored, what room did policy have?

*From* [5.5](lessons/05-05-reading-two-episodes-2008-and-2021-23.md)

### Useful US magnitudes

| Quantity | Value | As of |
|---|---|---|
| shares of GDP: $C$, $I$, $G$, $NX$ | 67.6, 18.0, 17.4, $-3.0$ percent | 2025 |
| nominal GDP | 30.9 trillion dollars | 2025 |
| unemployment, participation | 4.0, 61.8 percent | Nov 2026 |
| monthly separation, job-finding | about 0.7, 21 percent | Nov 2026 |
| federal funds target range | 4.00–4.25 percent | Dec 2026 |
| productivity growth per hour | 2.0 percent a year | 1987–2025 |
| federal deficit | 5.75 percent of GDP | 2025 |

*From* [1.1](lessons/01-01-gdp-three-ways.md), [1.4](lessons/01-04-unemployment-stocks-and-flows.md), [2.5](lessons/02-05-growth-accounting-and-why-countries-differ.md), [3.3](lessons/03-03-how-a-central-bank-sets-the-interest-rate.md), [5.2](lessons/05-02-fiscal-policy-and-the-debt.md)

## Assumed, not taught here

| Fact | Where it's taught |
|---|---|
| $\ln(1+g) \approx g$ for small $g$ | [calc-refresher 1.3](../calc-refresher/lessons/01-03-linearization-and-taylor.md) |
| Power rule, and $\frac{d}{dx}e^{ax} = ae^{ax}$ | [calc-refresher 1.2](../calc-refresher/lessons/01-02-differentiation-rules.md) |
| At an interior maximum the derivative is zero | [calc-refresher 1.4](../calc-refresher/lessons/01-04-optimization.md) |
| $1 + z + z^2 + \dots = \frac{1}{1-z}$ for $\lvert z\rvert<1$ | [calc-refresher 3.1](../calc-refresher/lessons/03-01-series-convergence-tests.md) |
| Partial derivatives; total differential | [calc-refresher 4.1](../calc-refresher/lessons/04-01-partial-derivatives-and-gradient.md) |
| Best choice where the budget line touches an indifference curve | [micro-refresher 1.2](../micro-refresher/lessons/01-02-utility-maximization-marshallian-demand.md) |
| Substitution and income effects | [micro-refresher 1.4](../micro-refresher/lessons/01-04-slutsky-comparative-statics.md) |
| Constant returns; inputs paid their marginal products exhaust output | [micro-refresher 3.1](../micro-refresher/lessons/03-01-technology-production.md) |
| A competitive firm hires until marginal product equals the real wage | [micro-refresher 3.3](../micro-refresher/lessons/03-03-profit-maximization-supply.md) |
| Supply and demand equilibrium | [micro-refresher 4.1](../micro-refresher/lessons/04-01-competition-welfare.md) |
| Mean wait is $1/f$ when each period succeeds with chance $f$ | [prob-stat-refresher 2.2](../prob-stat-refresher/lessons/02-02-discrete-distributions.md) |

## Pitfalls

### Accounting

- "Imports lower GDP." The minus sign removes foreign goods already counted in $C$, $I$ or $G$. *([1.1](lessons/01-01-gdp-three-ways.md))*
- "Pensions and share purchases are in GDP." Transfers and financial trades produce nothing new. *([1.1](lessons/01-01-gdp-three-ways.md))*
- "Investment means buying shares." In macro it is newly produced equipment, structures, housing and inventories. *([1.1](lessons/01-01-gdp-three-ways.md), [2.3](lessons/02-03-saving-investment-and-the-real-interest-rate.md))*
- "$S - I = NX$ and $MV = PY$ prove causes." Both are identities; the cause has to come from a model. *([2.3](lessons/02-03-saving-investment-and-the-real-interest-rate.md), [3.2](lessons/03-02-the-quantity-theory-and-inflation.md))*

### Rates, levels and percentages

- "Lower inflation means lower prices." It means prices rise more slowly. *([1.3](lessons/01-03-inflation-and-the-price-index.md))*
- "GDP fell 8 percent." Check whether that is one quarter, annualized. *([1.2](lessons/01-02-real-nominal-and-growth-rates.md))*
- "A 2 percent fall is undone by a 2 percent rise." Different bases. *([1.2](lessons/01-02-real-nominal-and-growth-rates.md))*
- "Growth is positive, so unemployment falls." Only if it beats potential growth. *([4.1](lessons/04-01-business-cycles-the-output-gap-and-okuns-law.md))*
- "The recession is over, so things are normal." The end of a recession is the *bottom*. *([4.1](lessons/04-01-business-cycles-the-output-gap-and-okuns-law.md))*

### Work and wages

- "Falling unemployment means more jobs." People may have stopped looking; read the employment rate. *([1.4](lessons/01-04-unemployment-stocks-and-flows.md))*
- "More machines cut labor's share." Not under Cobb–Douglas, where the return per machine falls to offset the extra machines. *([2.1](lessons/02-01-production-and-who-gets-what.md))*
- "The MPC is a fixed number." It depends on whether the income lasts and whether you can borrow. *([2.2](lessons/02-02-consumption-and-saving-in-two-periods.md))*

### Growth

- "High saving means fast growth." It means a higher level; growth fades. *([2.4](lessons/02-04-the-solow-model.md))*
- "Poor countries must catch up." Each heads for its own steady state. *([2.4](lessons/02-04-the-solow-model.md))*
- "The residual is technology." It is everything the measured inputs miss. *([2.5](lessons/02-05-growth-accounting-and-why-countries-differ.md))*

### Money and interest rates

- "Banks lend out deposits, or reserves." A loan creates a deposit; reserves only move between banks. *([3.1](lessons/03-01-money-and-the-banks-that-make-it.md))*
- "Low rates mean loose policy." Compare with $r^n$, and use the real rate borrowers pay. *([3.2](lessons/03-02-the-quantity-theory-and-inflation.md), [3.4](lessons/03-04-from-the-policy-rate-to-the-rates-that-matter.md), [4.3](lessons/04-03-the-is-curve.md))*
- "Quantitative easing gives money away." The seller hands over a bond of equal value. *([3.3](lessons/03-03-how-a-central-bank-sets-the-interest-rate.md))*
- "The nominal rate rose, so policy tightened." Not if inflation rose more. *([4.6](lessons/04-06-the-three-equation-model.md))*

### Policy

- "The multiplier is a number." It depends on slack and on what the central bank does. *([4.2](lessons/04-02-the-keynesian-cross-and-the-multiplier.md), [4.4](lessons/04-04-is-lm-and-the-policy-rate.md))*
- "Low unemployment can be bought with inflation." Only while people are surprised. *([4.5](lessons/04-05-the-phillips-curve.md))*
- "A central bank should cancel every shock." It can cancel demand shocks; supply shocks it can only spread out. *([4.6](lessons/04-06-the-three-equation-model.md))*
- "The Fed follows the Taylor rule." It is a yardstick whose inputs are disputed. *([5.1](lessons/05-01-monetary-policy-rules-credibility-and-the-lower-bound.md))*
- "A government is like a household." It rolls debt over; what must be sustainable is the ratio. *([5.2](lessons/05-02-fiscal-policy-and-the-debt.md))*
- "$i<g$ makes deficits free." It allows a limited one, for as long as it lasts. *([5.2](lessons/05-02-fiscal-policy-and-the-debt.md))*

### The open economy

- "A rate rise makes the currency climb." It jumps on the news; parity then says it falls. *([5.3](lessons/05-03-exchange-rates-and-parity.md))*
- "A depreciation helps exporters." Only if it beats the inflation difference: watch $q$, not $e$. *([5.3](lessons/05-03-exchange-rates-and-parity.md))*
- "A peg gives stability." It moves the instability into output, interest rates and reserves. *([5.4](lessons/05-04-open-economy-policy-and-the-trilemma.md))*
- "Inflation fell, so the policy worked, or was not needed." The chart does not show the path without it. *([5.5](lessons/05-05-reading-two-episodes-2008-and-2021-23.md))*
