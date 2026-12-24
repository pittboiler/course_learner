# International Economics · Lesson 1.6: Heckscher–Ohlin and the evidence

> ⏱ ~15 min · Module 1: Why countries trade, and who gains · Builds on: [1.2 Wages, many goods, and trade costs](01-02-wages-many-goods-and-trade-costs.md), [1.5 Stolper–Samuelson: the long run](01-05-stolper-samuelson-the-long-run.md) · Unlocks: [2.1 Scale and variety](02-01-scale-and-variety.md), [2.3 Gravity](02-03-gravity.md)

## Why this matters

[1.1](01-01-comparative-advantage.md) says countries trade because they are different. Different how? The most influential answer of the twentieth century is that they own different things: Australia has land, Bangladesh has workers, Germany has machines and engineers. It is an elegant theory with four theorems. It was tested on the best data in the world in 1953 and got the sign wrong. This lesson gives you both halves, because the way the theory failed taught economists more than its success would have.

## The idea

Suppose every country has the same recipes. A country with a lot of land and few people will find land cheap, and so will find wheat cheap. It exports wheat. In effect it exports its land, folded into grain, and imports other people's labor, folded into shirts.

That is why the previous lesson could say trade helps the abundant factor: exporting the goods it makes is a way for that factor to find more customers.

The theory also makes a strange prediction. If trade equalizes the prices of goods, and prices of goods pin down wages, then wages should be equal in every country that trades. They are obviously not. Something in the list of assumptions is badly wrong, and it turns out to be "the same recipes".

## The formal version

Two goods, two factors, same technology everywhere. Using [1.5](01-05-stolper-samuelson-the-long-run.md)'s coefficients, with $c$ for cloth and $m$ for chemicals, both factors are fully employed when

$$a_{Lc}Q_c + a_{Lm}Q_m = L, \qquad a_{Kc}Q_c + a_{Km}Q_m = K.$$

*In words:* the workers used in the two industries add up to the workers there are, and the same for machines.

**[Rybczynski effect](../reference.md#rybczynski-effect).** At fixed goods prices, a rise in $K$ alone raises output of the capital-intensive good *more than* proportionally and *lowers* output of the other. *In words:* new machines need workers, and the only place to get them is the other industry.

**[Heckscher–Ohlin theorem](../reference.md#heckscher-ohlin-theorem).** A country exports the good that uses its abundant factor intensively. *Why:* by the effect above, a country with relatively more capital makes relatively more chemicals at any price. If tastes are the same everywhere, it has some left to sell.

**[Factor-price equalization](../reference.md#factor-price-equalization).** If two countries share technology, face the same goods prices and both make both goods, they have the same $w$ and $r_K$. *Why:* the zero-profit conditions are the same two equations in both places.

**What can be tested.** With many goods and factors, the prediction that survives is about factors, not goods. Let a country have a share $s$ of world spending. For each factor $f$,

$$\boxed{\ \text{net exports of } f\text{, embodied in trade} \;=\; V_f - s\,V_f^{\text{world}}\ }$$

*In words:* a country owns $V_f$ of a factor and consumes its fair share of the world's; it exports the rest inside its goods. Measure the left side from trade and input–output tables, and the right side from endowments. Then compare.

## Picture

![Labor and capital constraints in output space. Raising capital from 900 to 990 slides the full-employment point from (150 cloth, 100 chemicals) to (141, 118).](assets/01-06-fig1.svg)

## Worked examples

**Example 1 (Rybczynski).** Cloth uses 4 workers and 2 machines, chemicals 2 workers and 6 machines. A country has $L = 800$, $K = 900$:

$$4Q_c + 2Q_m = 800, \quad 2Q_c + 6Q_m = 900 \quad\Rightarrow\quad Q_c = 150,\ Q_m = 100.$$

Capital grows 10 percent, to 990. Double the second equation and subtract the first: $10Q_m = 1{,}180$, so $Q_m = 118$ and $Q_c = (800 - 236)/4 = 141$. Chemicals rise 18 percent and cloth falls 6 percent. Wages do not move, because prices have not: the country absorbs the new machines by *changing what it makes*.

Notice the symmetry with [1.5](01-05-stolper-samuelson-the-long-run.md). There, 10 percent on a price moved incomes by $+20$ and $-5$. Here, 10 percent on an endowment moves outputs by $+18$ and $-6$. It is the same table of coefficients, read by columns instead of rows.

**Example 2 (why you'd care): Leontief's test.** In 1953 Wassily Leontief took the first full input–output table of the United States and computed the capital and labor needed for a million dollars of exports, and for a million dollars of goods that competed with imports (1947 data). The United States was the most capital-rich country on earth.

| | Exports | Import replacements |
|---|---|---|
| Capital per worker-year (dollars) | 14,010 | 18,180 |

US exports used *less* capital per worker than the American-made goods that competed with its imports. This is [**Leontief's paradox**](../reference.md#leontief-paradox).

What was wrong? Partly the test: "labor" lumped engineers with laborers, and US exports were rich in skill. Natural resources were left out, too. But the general version does badly on better data as well. For many countries and factors, Daniel Trefler found in 1995 that the boxed equation predicted the *direction* of factor trade about half the time, which is what a coin does. And the measured trade in factors was tiny next to the prediction. He called it "the case of the missing trade".

The repair that helps most is to drop "the same recipes". If an American worker produces as much as several workers elsewhere, the United States is not short of labor when labor is counted in effective units. Allow technology to differ, and let methods depend on local wages, and the equation starts to fit. So the evidence puts [productivity differences](01-02-wages-many-goods-and-trade-costs.md) back at the center, with endowments working inside them. Where countries' endowments differ enormously, as between rich and poor countries, the old prediction does show up clearly.

## Watch out

- **You might think** "abundant" means "a lot of". It means a lot *relative to other factors*, compared with the world. Luxembourg has little capital in total and is very capital-abundant.
- **You might think** immigration or investment must change wages. In this model, at given world prices, new workers change the mix of output and leave wages alone. Whether that holds in a real city or country is an empirical question, and one this course leaves out.
- **You might think** a failed test means a useless theory. Its Stolper–Samuelson half is still the standard way to think about who loses, and its failure measured how large productivity differences between countries are.

## One-liner

> Countries sell what they have plenty of, folded into goods, but only once you count how much better some of them are at using it.

## Problems

**P1 (🟢)** In Example 1, start from $L = 800$, $K = 900$ and let the *labor force* rise 10 percent, to 880. Find both outputs and their percent changes. What happens to the wage?

**P2 (🟡)** A country has 5 percent of world spending. It owns 4 percent of the world's unskilled labor, 9 percent of its skilled labor and 5 percent of its land. What does the boxed equation predict about its trade in each factor? What might its exports look like, and which group would gain from more trade?

**P3 (🔴, optional)** The country in P2 is found to be a net *exporter* of unskilled labor's services. (a) Show that this is consistent with the theory if its unskilled workers are 50 percent more productive than the world average. (b) A critic says that choosing productivity numbers to make the equation fit proves nothing. What would answer the critic?

<details>
<summary>Solutions</summary>

**P1.** $4Q_c + 2Q_m = 880$ and $2Q_c + 6Q_m = 900$. Double the second and subtract the first: $10Q_m = 920$, so $Q_m = 92$ ($-8$ percent) and $Q_c = (880 - 184)/4 = 174$ ($+16$ percent). The labor-intensive good expands by more than 10 percent. The wage does not change, as long as world prices do not and both goods are still made.

**P2.** Unskilled labor: $4 - 5 = -1$ percent of the world's stock, so it imports unskilled labor's services. Skilled: $9 - 5 = +4$, an exporter. Land: $5 - 5 = 0$. It would export aircraft, software and medicines, and import clothing. By Stolper–Samuelson, skilled workers gain from more trade and unskilled workers lose.

**P3.** (a) In effective units the country owns $4\times1.5 = 6$ percent of the world's unskilled labor (treating the world total as roughly unchanged). $6 - 5 = +1$: an exporter.

(b) Productivity numbers taken from somewhere *else*. If unskilled workers there are 50 percent more productive, that should show up in their wages, or in output per hour, and those can be measured without looking at trade. The repair is convincing to the extent that productivities chosen to fit trade match the ones seen in wages. That is the check Trefler made in earlier work, and they line up reasonably well.

</details>

## Flashback

**From [1.4](01-04-specific-factors-the-short-run.md) (Specific factors):** In a two-industry economy the price of timber rises 20 percent and the price of fish is unchanged. The wage rises 8 percent. A worker spends 30 percent on timber products and 70 percent on fish. Are they better off? What can you say about the owners of forests and of fishing boats?

<details>
<summary>Solution</summary>

Their cost of living rises about $0.3\times20 = 6$ percent and the wage 8 percent, so they are about 2 percent better off. Forest owners gain by more than 20 percent. Boat owners lose: they pay 8 percent more for labor and their price has not moved.

</details>

## Connections

- **Backward:** Same coefficients as [1.5](01-05-stolper-samuelson-the-long-run.md), read the other way. Productivity differences are [1.2](01-02-wages-many-goods-and-trade-costs.md)'s.
- **Forward:** Module 1 predicts that *different* countries trade *different* goods. Most trade is between similar countries in similar goods. [2.1](02-01-scale-and-variety.md) starts there.
- **Sideways:** [`macro-refresher` 2.5](../../macro-refresher/lessons/02-05-growth-accounting-and-why-countries-differ.md) finds the same thing from another direction: differences in capital and schooling explain only part of the gap in income between countries, and productivity explains most of the rest.
