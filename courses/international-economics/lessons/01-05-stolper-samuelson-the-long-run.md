# International Economics · Lesson 1.5: Stolper–Samuelson: the long run

> ⏱ ~15 min · Module 1: Why countries trade, and who gains · Builds on: [1.4 Specific factors: the short run](01-04-specific-factors-the-short-run.md) · Unlocks: [1.6 Heckscher–Ohlin and the evidence](01-06-heckscher-ohlin-and-the-evidence.md), [2.5 Value chains and multinationals](02-05-value-chains-and-multinationals.md)

## Why this matters

Give it ten years. The car plant that could not grow food wears out, and its owner builds something else. Once capital can move too, "which industry are you in?" stops mattering, and "what do you own?" takes over. The result, from Wolfgang Stolper and Paul Samuelson in 1941, is stronger than anything in the short run: one group of people loses in terms of *every* good, no matter how they shop.

## The idea

Cloth needs a lot of labor. Chemicals need a lot of machines. The price of chemicals rises, and the country shifts from cloth to chemicals.

Every bolt of cloth no longer made releases many workers and few machines. Every barrel of chemicals added wants few workers and many machines. So the shift throws workers onto the market and leaves machines scarce. Wages fall. The return to capital rises. Workers cannot escape by moving to chemicals, because the wage is falling *everywhere*: chemicals is the industry that does not need them.

There is a second way to see it, and it makes the numbers easy. In the long run every industry just breaks even. If the price of cloth has not changed and cloth still breaks even, then a rise in the cost of capital must be matched by a fall in wages. Something had to pay for the machines' raise, and it was the workers.

## The formal version

Let one unit of good $j$ use $a_{Lj}$ workers and $a_{Kj}$ units of capital, both free to move between industries. With competition, price equals unit cost in every industry that operates. These are the [**zero-profit conditions**](../reference.md#zero-profit-conditions):

Write $c$ for cloth and $m$ for chemicals, the machine-heavy good:

$$P_c = a_{Lc}\,w + a_{Kc}\,r_K, \qquad P_m = a_{Lm}\,w + a_{Km}\,r_K.$$

*In words:* two prices, two unknowns. World prices alone pin down the wage and the return to capital; how many workers the country has does not appear.

Cloth is **labor-intensive** if it uses more labor per machine: $a_{Lc}/a_{Kc} > a_{Lm}/a_{Km}$. Let $\theta_{Lj}$ and $\theta_{Kj}$ be labor's and capital's shares of the cost of good $j$, which add to 1. For small changes,

$$\%\Delta P_j = \theta_{Lj}\,\%\Delta w + \theta_{Kj}\,\%\Delta r_K.$$

*In words:* each price change is a weighted average of the two factor-price changes. (If firms switch techniques as $w$ and $r_K$ move, this still holds for small changes, because the technique was cost-minimizing to begin with.)

An average lies between the things averaged. So both goods' price changes lie *between* $\%\Delta w$ and $\%\Delta r_K$. If the price of the capital-intensive good rises more:

$$\boxed{\ \%\Delta w \;<\; \%\Delta P_c \;<\; \%\Delta P_m \;<\; \%\Delta r_K\ }$$

This is the **[Stolper–Samuelson theorem](../reference.md#stolper-samuelson-theorem)**, and the way the factor prices spread out beyond the goods prices is the [**magnification effect**](../reference.md#magnification-effect). *In words:* the factor used intensively in the good whose price rose gains in terms of both goods. The other factor loses in terms of both.

**Applied to trade.** A country exports goods that use its plentiful factor ([1.6](01-06-heckscher-ohlin-and-the-evidence.md) shows why), and opening raises their price. So trade helps the **abundant** factor and hurts the **scarce** one.

## Picture

![Two break-even lines in wage and capital-return space. Raising the chemicals price from 50 to 55 shifts its line out; the crossing slides up the cloth line from (10, 5) to (9.5, 6).](assets/01-05-fig1.svg)

## Worked examples

**Example 1.** A unit of cloth uses 4 workers and 2 machines. A unit of chemicals uses 2 workers and 6 machines. Both sell for 50.

$$4w + 2r_K = 50, \qquad 2w + 6r_K = 50 \quad\Rightarrow\quad w = 10,\ r_K = 5.$$

Now $P_m$ rises 10 percent, to 55. Double the second equation and subtract the first: $10 r_K = 110 - 50$, so $r_K = 6$ and $w = (50 - 12)/4 = 9.5$.

| | Change | In cloth | In chemicals |
|---|---|---|---|
| Wage | $-5\%$ | $-5\%$ | $-13.6\%$ |
| Return to capital | $+20\%$ | $+20\%$ | $+9.1\%$ |

($9.5/55$ against $10/50$ is a fall of 13.6 percent.) A 10 percent price change moved the return to capital by 20 percent and the wage the other way. Check with cost shares: capital is $30/50 = 0.6$ of the cost of chemicals and $10/50 = 0.2$ of the cost of cloth. For cloth to break even, $0.8(-5) + 0.2(20) = 0$ ✓. For chemicals, $0.4(-5) + 0.6(20) = 10$ ✓.

**Example 2 (why you'd care): the same person, twice.** You own a cloth mill in a country where chemicals just got dearer.

*This year* ([1.4](01-04-specific-factors-the-short-run.md)): your mill is stuck making cloth. Workers leave for chemicals, and your return falls. You oppose the opening.

*In ten years*: you have rebuilt your mill as a chemical plant, or sold it to somebody who did. Capital is scarce everywhere and your return is up 20 percent. You favor the opening.

Workers go the other way. In the short run they were in between. In the long run they lose, in whichever industry they work. So short-run politics should pit industry against industry, and long-run politics worker against owner. [`international-relations` 5.4](../../international-relations/lessons/05-04-the-politics-of-trade.md) reports what the votes show.

This logic was applied to the United States in the 1980s and 1990s: skilled labor is its abundant factor, unskilled labor its scarce one, so trade with poorer countries should have widened the wage gap. The gap did widen. But the theorem also says that every industry should then have shifted toward the workers who had become cheap, and most shifted the other way. Most economists concluded that technology did more of it than trade did. Work on imports from China after 2000 found bigger effects than expected, mostly through *places* rather than skills ([3.6](03-06-import-shocks-and-adjustment.md)).

## Watch out

- **You might think** compensation is hopeless if a whole class loses. The country still gains in total, by [1.3](01-03-the-terms-of-trade.md)'s argument. The gain is just small relative to what moves.
- **You might think** a smaller labor force would raise wages. With both goods produced at world prices, wages come from the zero-profit conditions, and $L$ is not in them. The country would make less cloth instead ([1.6](01-06-heckscher-ohlin-and-the-evidence.md)). That is a strong claim of a simple model, and it fails if the country is large or makes only one of the goods.
- **You might think** factor intensity is about which industry has more workers. It is about workers *per machine*. A huge, highly automated industry is capital-intensive.

## One-liner

> When everything can move, a price rise overpays the factor its industry leans on, and the other factor covers the difference, whatever job it holds and whatever it buys.

## Problems

**P1 (🟢)** In Example 1, start again from $P_c = P_m = 50$ and let the price of *cloth* fall to 45, because cheap imports arrive. Find $w$ and $r_K$ and their percent changes. Who would lobby for a tariff on cloth in the long run?

**P2 (🟡)** A country's two sectors have these cost shares: software is 70 percent skilled and 30 percent unskilled labor, apparel is 20 percent skilled and 80 percent unskilled. Trade lowers the price of apparel by 4 percent and leaves software's price alone. Use the averaging formula to find the percent changes in both wages. Check that they lie outside the range of the price changes.

**P3 (🔴, optional)** Show that with two goods and two factors the change in *relative* factor prices is $\%\Delta r_K - \%\Delta w = \dfrac{\%\Delta P_m - \%\Delta P_c}{\theta_{Km} - \theta_{Kc}}$. What happens as the two industries become more alike in their factor use, and why does that make sense?

<details>
<summary>Solutions</summary>

**P1.** $4w + 2r_K = 45$ and $2w + 6r_K = 50$. Double the second and subtract the first: $10r_K = 55$, so $r_K = 5.5$ ($+10$ percent) and $w = (50 - 33)/2 = 8.5$ ($-15$ percent). Workers lose more than cloth's 10 percent fall in price, so they are worse off in both goods. *All* workers would want the tariff, including those in chemicals. All capital owners would oppose it, including those in cloth.

**P2.** Let $s$ and $u$ be the percent changes in skilled and unskilled wages. Software: $0.7s + 0.3u = 0$. Apparel: $0.2s + 0.8u = -4$. From the first, $s = -\frac37u$. Then $-\frac{0.6}{7}u + 0.8u = -4$, so $0.7143u = -4$ and $u = -5.6$. Then $s = +2.4$. Prices changed by 0 and $-4$; wages by $+2.4$ and $-5.6$, outside on both sides ✓.

**P3.** Subtract the two averaging equations, using $\theta_{Lj} = 1 - \theta_{Kj}$:

$\%\Delta P_m - \%\Delta P_c = (\theta_{Lm} - \theta_{Lc})\,\%\Delta w + (\theta_{Km} - \theta_{Kc})\,\%\Delta r_K = (\theta_{Km} - \theta_{Kc})(\%\Delta r_K - \%\Delta w)$. Divide. Check with Example 1: $10/(0.6 - 0.2) = 25 = 20 - (-5)$ ✓.

As the industries become alike the denominator shrinks and the effect of a given price change on relative incomes grows without bound. If two industries use nearly the same mix, both can break even at *different* prices only if factor prices are very far from where they were. (In practice one of the industries would shut down first, and then the formula no longer applies.)

</details>

## Flashback

**From [1.3](01-03-the-terms-of-trade.md) (The terms of trade):** A country exports copper worth 25 percent of its income. The price of copper falls 12 percent and import prices rise 3 percent. Estimate the change in real income.

<details>
<summary>Solution</summary>

The terms of trade fall by about $12 + 3 = 15$ percent. Real income changes by about $0.25\times(-15) = -3.75$ percent. (With trade balanced, imports are also 25 percent of income, so the import-price rise costs $0.25\times3$ and the copper fall $0.25\times12$.)

</details>

## Connections

- **Backward:** [1.4](01-04-specific-factors-the-short-run.md) is the same economy with one factor stuck. Let capital move and the owner's fortune detaches from the industry.
- **Forward:** [1.6](01-06-heckscher-ohlin-and-the-evidence.md) uses the same two-by-two table to say who exports what. [2.5](02-05-value-chains-and-multinationals.md) applies cost shares to tariffs on inputs.
- **Sideways:** [`public-economics` 2.2](../../public-economics/lessons/02-02-general-equilibrium-incidence-the-harberger-model.md) uses these equations to ask who pays the corporate tax: Harberger's model is Stolper–Samuelson with a tax wedge. [`international-relations` 5.4](../../international-relations/lessons/05-04-the-politics-of-trade.md) uses the theorem to predict coalitions. What mass migration before 1914 did to wages on both sides of the Atlantic is [`economic-history` 5.3](../../economic-history/lessons/05-03-crossing-the-ocean.md).
