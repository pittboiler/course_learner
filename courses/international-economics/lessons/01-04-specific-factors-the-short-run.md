# International Economics · Lesson 1.4: Specific factors: the short run

> ⏱ ~15 min · Module 1: Why countries trade, and who gains · Builds on: [1.1 Comparative advantage](01-01-comparative-advantage.md), [1.3 The terms of trade](01-03-the-terms-of-trade.md) · Unlocks: [1.5 Stolper–Samuelson: the long run](01-05-stolper-samuelson-the-long-run.md), [3.6 Import shocks and adjustment](03-06-import-shocks-and-adjustment.md)

## Why this matters

In [1.1](01-01-comparative-advantage.md) nobody lost, because every worker could do either job and nothing else was needed. Real industries have things that cannot move: a steel mill, a vineyard, a coal seam, twenty years of knowing how to weld ships. When prices change, the owners of those things are stuck. This lesson works out who gains, who loses, and by how much, including the case that surprises people: the ordinary worker, whose outcome depends on their shopping.

## The idea

A country makes cars and food. Car plants are useless for growing food, and farmland is useless for cars. Workers can do either.

Now the price of cars rises, because the border opened and foreigners want them. Car firms compete for workers and bid up the wage. Workers leave the farms until farm work pays as well as car work. The movement is what limits the wage rise: as workers pour into the car plants, each machine has more hands and the next hand is worth less.

So the wage rises, but by *less* than the price of cars. The owner of a car plant gets the higher price *and* more workers per machine, so they gain more than the price rise. The landowner pays a higher wage, gets no higher price, and loses. The worker can buy more food than before and fewer cars. Whether they are better off depends on which they buy more of.

## The formal version

Good 1 (cars) uses capital $K$ and good 2 (food) uses land $T$; each is a [**specific factor**](../reference.md#specific-and-mobile-factors), stuck in its industry. Labor is the **mobile factor**, with $L_1 + L_2 = L$. Firms hire until the wage equals the value of what one more worker makes ([`macro-refresher` 2.1](../../macro-refresher/lessons/02-01-production-and-who-gets-what.md)):

$$w = P_1\, MPL_1(L_1) = P_2\, MPL_2(L_2).$$

*In words:* workers move until both industries pay the same.

The marginal product falls as an industry hires more. So if $P_1$ rises by 10 percent with $P_2$ fixed, $L_1$ rises, $MPL_1$ falls, and

$$\boxed{\ 0 < \%\Delta w < \%\Delta P_1\ }$$

*In words:* the wage goes up in terms of food and down in terms of cars. The [real wage is **ambiguous**](../reference.md#ambiguous-real-wage).

The owner of the specific factor gets what is left after wages. With more labor per machine, each machine produces more at the margin, so its return rises by *more* than $P_1$. The land has fewer workers, so its return falls. Putting the three together:

$$\%\Delta r_T \;<\; 0 \;<\; \%\Delta w \;<\; \%\Delta P_1 \;<\; \%\Delta r_K.$$

*In words:* the return to a stuck factor moves with the fortunes of its industry, and more than proportionally. The mobile factor is in between.

## Picture

![Labor split between cars and food. The value of a car worker rises by a third; the crossing moves from 50 to 64 workers in cars, and the wage from 1.00 to 1.18.](assets/01-04-fig1.svg)

## Worked examples

**Example 1.** Let $Q_1 = \sqrt{K L_1}$ and $Q_2 = \sqrt{T L_2}$ with $K = T = 200$ and $L = 100$. The marginal product of labor is $\frac12\sqrt{K/L_1}$ in cars and $\frac12\sqrt{T/L_2}$ in food. Setting $P_1\cdot\frac12\sqrt{200/L_1} = P_2\cdot\frac12\sqrt{200/L_2}$ and squaring gives

$$\frac{L_1}{L_2} = \left(\frac{P_1}{P_2}\right)^2.$$

*Before.* $P_1 = P_2 = 1$: 50 workers in each, $w = \frac12\sqrt{200/50} = 1$. By the same formula with the roles swapped, each unit of capital or land earns $\frac12\sqrt{50/200} = 0.25$.

*After.* $P_1 = 4/3$. Then $L_1/L_2 = 16/9$: 64 workers in cars and 36 in food.

| | Before | After | Change |
|---|---|---|---|
| Wage $w = \frac12\sqrt{200/36}$ | 1.000 | 1.179 | $+17.9\%$ |
| Wage in cars, $w/P_1$ | 1.000 | 0.884 | $-11.6\%$ |
| Return to capital $\frac43\cdot\frac12\sqrt{64/200}$ | 0.250 | 0.377 | $+50.8\%$ |
| Return to land $\frac12\sqrt{36/200}$ | 0.250 | 0.212 | $-15.1\%$ |

The order is the one in the formula: $-15 < 0 < 18 < 33 < 51$.

*Is the worker better off?* If a share $s$ of their spending goes to cars, their cost of living rises by the factor $(4/3)^{s}$. They gain when $1.179 > (4/3)^{s}$, that is, when $s < 0.57$. A worker who spends less than 57 percent on the good that got dearer gains.

**Example 2 (why you'd care): can the winners pay the losers?** Everybody splits spending equally, so the price index rises by $\sqrt{4/3} = 1.155$. Total real incomes:

| | Before | After | Change |
|---|---|---|---|
| Workers | 100 | 102.1 | $+2.1$ |
| Capital owners | 50 | 65.3 | $+15.3$ |
| Landowners | 50 | 36.7 | $-13.3$ |
| Country | 200 | 204.1 | $+4.1$ |

The gain to the country is 2.1 percent (the number [1.3](01-03-the-terms-of-trade.md)'s formula gives at $p = 4/3$; this is the same economy). It is small beside what changed hands. For each unit of net gain, about three units were transferred from landowners.

Capital owners could hand over 13.3, leaving landowners exactly where they were, and still be 2.1 ahead (before rounding, 15.32 less 13.26). That is what "trade makes the country better off" means here: a [**compensation**](../reference.md#compensation) exists that would leave everyone ahead. It does not say that anyone pays it.

## Watch out

- **You might think** the car worker gains and the farm worker loses. In this model they earn the same wage, because either can switch. The dividing line runs between owners of stuck factors and everyone else. In reality a worker's own skill may be the stuck factor, and then the welder is like the vineyard.
- **You might think** "the wage rose" settles it. Wages rose 18 percent and car prices 33. Always ask: in terms of what?
- **You might think** the losers are the poor. The theory says only that they own what the shrinking industry needs. It could be a family farm or a mining company.

## One-liner

> When a price changes, whatever is stuck in that industry gains or loses more than the price did, and the worker who can leave ends up somewhere in between.

## Problems

**P1 (🟢)** In Example 1's economy, import competition lowers the price of *food* instead, with $P_1 = 1$ and $P_2 = 3/4$. Without recomputing the allocation, say what happens to $L_1$. Then find the percent change in the wage and in the wage measured in food.

**P2 (🟡)** Let $P_1$ rise to $1.5$ in Example 1. Find the allocation, the wage, and the critical spending share $s$ below which a worker gains.

**P3 (🔴, optional)** The government wants to use a tax on capital owners to leave landowners exactly as well off as before in Example 2, and to share what remains equally between workers and capital owners. How much must capital owners pay in total? Name two practical reasons why such a payment is hard to arrange.

<details>
<summary>Solutions</summary>

**P1.** Only the ratio $P_1/P_2 = 4/3$ matters for the allocation, so again $L_1 = 64$ and $L_2 = 36$. The wage is $P_1\cdot\frac12\sqrt{200/64} = 0.884$, down 11.6 percent. In food it is $0.884/0.75 = 1.179$, up 17.9 percent. This is the same real outcome as in Example 1, because only relative prices are real: everything in the table is divided by $4/3$.

**P2.** $L_1/L_2 = 2.25$, so $L_1 = 69.2$ and $L_2 = 30.8$. $w = \frac12\sqrt{200/30.8} = 1.275$. The worker gains if $1.275 > 1.5^s$, so $s < \ln 1.275/\ln 1.5 = 0.243/0.405 = 0.60$.

**P3.** Landowners need 13.26 back. Capital owners have gained 15.32 and workers 2.06, so 17.38 in all; after paying 13.26 there is 4.12 left, or 2.06 each. Workers already have exactly that, so nobody needs to touch them: capital owners pay the 13.26 and keep 2.06.

Two reasons: (1) nobody can observe the "before" incomes that would have been, so every landowner has a reason to exaggerate, and a payment tied to staying on the land keeps people in the shrinking industry; (2) the promise is made before the opening and must be kept after it, when the winners no longer need the losers' consent. [3.6](03-06-import-shocks-and-adjustment.md) looks at the schemes that exist.

</details>

## Flashback

**From [1.1](01-01-comparative-advantage.md) (Comparative advantage):** Hours per unit: in Corso, a bicycle takes 8 and a coat takes 4. In Delia, a bicycle takes 9 and a coat takes 3. Who exports bicycles, and does either country lose if the world price is 2.4 coats per bicycle?

<details>
<summary>Solution</summary>

A bicycle costs Corso 2 coats and Delia 3 coats, so Corso exports bicycles. At 2.4 both gain. Corso's hour making bicycles buys $2.4/8 = 0.30$ coats instead of $0.25$ (up 20 percent). Delia's hour making coats buys $1/(3\times2.4) = 0.139$ bicycles instead of $0.111$ (up 25 percent).

</details>

## Connections

- **Backward:** The boundary of what this economy can make is $Q_1^2 + Q_2^2 = 20{,}000$, [1.3](01-03-the-terms-of-trade.md)'s curve with a larger radius. That lesson measured the country; this one opens it up.
- **Forward:** [1.5](01-05-stolper-samuelson-the-long-run.md) waits until the capital can move too, and the sides change. [3.6](03-06-import-shocks-and-adjustment.md) puts regions in place of industries.
- **Sideways:** [`international-relations` 5.4](../../international-relations/lessons/05-04-the-politics-of-trade.md) and [`political-economy` 4.3](../../political-economy/lessons/04-03-lobbying-protection-for-sale.md) take the losers this model identifies and ask who organizes, who lobbies, and who wins. Compensation tests come from [the welfare theorems](../../micro-refresher/lessons/05-01-general-equilibrium-welfare-theorems.md). American wheat and English landlords in the 1880s are this model at work: [`economic-history` 5.2](../../economic-history/lessons/05-02-cheap-wheat.md).
