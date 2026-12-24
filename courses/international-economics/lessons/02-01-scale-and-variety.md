# International Economics · Lesson 2.1: Scale and variety

> ⏱ ~15 min · Module 2: Firms, distance, and the size of the gains · Builds on: [1.6 Heckscher–Ohlin and the evidence](01-06-heckscher-ohlin-and-the-evidence.md), [`micro-refresher` 4.2](../../micro-refresher/lessons/04-02-monopoly-price-discrimination.md) · Unlocks: [2.2 Which firms export](02-02-which-firms-export.md), [2.3 Gravity](02-03-gravity.md)

## Why this matters

Germany sells cars to France, and France sells cars to Germany. Neither is short of engineers, land or steel, and their workers earn similar wages. Everything in Module 1 says these two should barely trade. They are among the largest trading partners in the world. The missing ingredient is that making something once is expensive and making the ten-thousandth copy is cheap. It gives a reason to trade with someone exactly like you.

## The idea

Designing a car costs a fortune whether you sell one or a million. So a small country faces an ugly choice: a few models made in long, cheap runs, or many models made in short, expensive ones.

Now join two such markets. Each model can be sold to everybody, so runs get longer and cost per car falls. There is also room for more models than either country had alone. Some of the old ones close, because the joined market does not need seven firms, but every buyer can choose from more than they could before. Cars are cheaper *and* there is more choice, which is impossible in either country alone.

Notice what decided who exports. Nothing about the countries. Germany makes some models and France others, and people in both want some of each.

## The formal version

Making $q$ units of any model costs $F + cq$: a fixed cost $F$ and a constant marginal cost $c$. Average cost is $c + F/q$, which falls with output. This is an [**economy of scale**](../reference.md#economies-of-scale).

There are $n$ firms, each with its own variety, in a market that buys $S$ units a year. If all charge the same price, each sells $q = S/n$, so

$$AC = c + \frac{nF}{S}.$$

*In words:* more firms means shorter runs and a higher average cost; a bigger market means longer runs and a lower one.

A firm that raises its price loses some customers to the others, not all of them, because its variety is a little different. This is [**monopolistic competition**](../reference.md#monopolistic-competition). Let each firm lose $S\,b$ units of sales for every dollar it charges above its rivals. Setting marginal revenue equal to $c$ ([`micro-refresher` 4.2](../../micro-refresher/lessons/04-02-monopoly-price-discrimination.md)) gives

$$P = c + \frac{1}{b\,n}.$$

*In words:* the more rivals, the smaller the markup.

Firms enter while there is profit and leave when there is a loss, so in the long run $P = AC$:

$$\boxed{\ n = \sqrt{\frac{S}{bF}}\ }$$

*In words:* the number of varieties grows with the size of the market, but more slowly, because part of a bigger market goes into longer runs.

**What variety is worth.** In the version most of this field uses, buyers have a constant [**elasticity of substitution**](../reference.md#elasticity-of-substitution) $\sigma > 1$ between varieties. Then the amount of satisfaction one dollar buys is proportional to

$$\frac{n^{1/(\sigma - 1)}}{P}.$$

*In words:* doubling the number of varieties is as good as a price cut, and the less replaceable varieties are ($\sigma$ close to 1), the bigger the cut it is worth. ([`grad-macro` 4.4](../../grad-macro/lessons/04-04-nominal-rigidities-new-keynesian.md) uses the same demand system.)

**Measuring it.** For one industry, with exports $X$ and imports $M$, the share of trade that is two-way, or [**intra-industry trade**](../reference.md#intra-industry-trade), is the Grubel–Lloyd index $1 - \dfrac{|X - M|}{X + M}$. It is 0 when a country only exports or only imports the good, and 1 when the two flows are equal.

## Picture

![Price falls and average cost rises with the number of firms. Home alone settles at 3 firms and 18,300 dollars; the joined market settles at 5 firms and 15,000.](assets/02-01-fig1.svg)

## Worked examples

**Example 1.** A car costs $c = 10{,}000$ dollars at the margin and $F = 400$ million a year to design and tool. Demand has $b = 1/25{,}000$. So $bF = 16{,}000$ and $n = \sqrt{S/16{,}000}$.

| | Home alone | Foreign alone | Joined |
|---|---|---|---|
| Market $S$ | 144,000 | 256,000 | 400,000 |
| Firms $n$ | 3 | 4 | 5 |
| Cars per firm | 48,000 | 64,000 | 80,000 |
| Price | 18,333 | 16,250 | 15,000 |

*Check the last column:* $P = 10{,}000 + 25{,}000/5 = 15{,}000$ and $AC = 10{,}000 + 400{,}000{,}000/80{,}000 = 15{,}000$ ✓.

Seven firms became five, so two closed. Yet a Home buyer went from 3 models to 5 and pays 18 percent less. The smaller country gained more, because it was furthest from an efficient scale.

**Example 2 (why you'd care): who loses?** In [1.4](01-04-specific-factors-the-short-run.md) and [1.5](01-05-stolper-samuelson-the-long-run.md) the gain came with losers inside the country. Here the factor mix in the industry does not change: cars were made with engineers and machines before, and are made with engineers and machines now. Workers at the two closed firms must move, but to a firm that does the same work. That is why opening trade between *similar* countries, as Western Europe did after 1957, caused much less political trouble than opening to very different ones. Most European trade growth in those years was two-way trade within industries.

**Where do the firms go?** The model says five firms and not where they are. Add trade costs, and the answer is: disproportionately to the bigger market. A firm that locates there ships less of what it makes. So a country with somewhat more than half the buyers ends up with much more than half the producers, and *exports* the good it buys most of. This is the [**home-market effect**](../reference.md#home-market-effect), and it reverses ordinary supply-and-demand logic, in which strong demand at home makes a country an importer. P3 puts numbers on it.

## Watch out

- **You might think** more firms in the world is the sign of a healthy opening. The number of firms *fell* from seven to five. What rose was the number each buyer can reach.
- **You might think** fixed costs are bad for competition, so trade that makes firms bigger gives them more power. Firms got bigger and markups got *smaller* (from 8,333 to 5,000 dollars), because each now has four rivals instead of two.
- **You might think** a country that both exports and imports cars is wasting freight. It is buying variety. Two-way trade in a truly identical good would be waste, and there is little of it apart from convenience at borders.

## One-liner

> When every product carries a fixed cost, a bigger market means longer runs, lower prices and more choice at once, and trade is a way of having a bigger market.

## Problems

**P1 (🟢)** Four identical countries, each with a market of 144,000 cars, form one market in Example 1's industry. Find the number of firms, the output of each, and the price. How many firms existed before in total?

**P2 (🟡)** Compute the Grubel–Lloyd index for (a) a country that exports 60 of cars and imports 40, (b) one that exports 90 of oil and imports 10. (c) A statistician merges cars and oil into one category, "transport and energy", for a country that exports 60 of cars and imports 90 of oil. What index do they get, and what is wrong with it?

**P3 (🔴, optional)** Two countries share an industry with elasticity $\sigma = 5$. Trade costs are such that $d = \tau^{1-\sigma} = 0.25$ (each firm's sales to a foreign buyer are a quarter of its sales to an identical home one). If the larger country has a share $\theta$ of buyers, its share of firms is $s = \dfrac{(1+d)\theta - d}{1 - d}$, as long as this lies between 0 and 1. (a) Find $\tau$. (b) Find $s$ for $\theta = 0.5$, $0.6$ and $0.75$. (c) At what $\theta$ does the smaller country lose the industry entirely, and what happens to that threshold as trade gets cheaper?

<details>
<summary>Solutions</summary>

**P1.** $S = 576{,}000$, so $n = \sqrt{576{,}000/16{,}000} = \sqrt{36} = 6$. Each makes 96,000, and $P = 10{,}000 + 25{,}000/6 = 14{,}167$. (Check: $AC = 10{,}000 + 400{,}000/96 = 14{,}167$ ✓.) Before there were $4\times3 = 12$ firms. Half close, and each buyer goes from 3 models to 6.

**P2.** (a) $1 - 20/100 = 0.8$. (b) $1 - 80/100 = 0.2$. (c) $1 - |60 - 90|/150 = 0.8$. It looks like two-way trade and is nothing of the kind: the country sells cars for oil, which is [1.1](01-01-comparative-advantage.md)'s trade in different goods. The index depends on how finely industries are defined, and broad categories exaggerate it.

**P3.** (a) $\tau^{-4} = 0.25$, so $\tau = 4^{1/4} = 1.41$. (b) $\theta = 0.5$: $s = (0.625 - 0.25)/0.75 = 0.5$. $\theta = 0.6$: $s = (0.75 - 0.25)/0.75 = 0.67$. $\theta = 0.75$: $s = (0.9375 - 0.25)/0.75 = 0.92$. The larger country's share of firms runs ahead of its share of buyers, so it is a net exporter.

(c) $s = 1$ when $(1 + d)\theta = 1$, so $\theta = 1/(1 + d) = 0.8$. As trade gets cheaper $d$ rises toward 1 and the threshold falls toward 0.5: a slight size advantage is enough to take everything. Cheap trade can empty small places of industry, which is one starting point for the arguments in [3.5](03-05-industrial-policy.md).

</details>

## Flashback

**From [1.5](01-05-stolper-samuelson-the-long-run.md) (Stolper–Samuelson):** A unit of toys uses 3 workers and 1 machine; a unit of engines uses 1 worker and 2 machines. Both sell for 40. Find $w$ and $r_K$. Then the price of toys rises to 50. Find the new values and check the magnification effect.

<details>
<summary>Solution</summary>

$3w + r_K = 40$ and $w + 2r_K = 40$: $r_K = 40 - 3w$, so $w + 80 - 6w = 40$ and $w = 8$, $r_K = 16$.

At 50: $r_K = 50 - 3w$, so $w + 100 - 6w = 40$ and $w = 12$, $r_K = 14$. The wage rises 50 percent and the return to capital falls 12.5 percent, around price changes of 25 and 0: $-12.5 < 0 < 25 < 50$ ✓.

</details>

## Connections

- **Backward:** Module 1's trade needs countries to differ. This trade is largest when they are alike, and the two add up.
- **Forward:** All firms here are identical, so all export. In [2.2](02-02-which-firms-export.md) they differ, and most do not. [2.3](02-03-gravity.md) turns this demand system into a prediction for every pair of countries.
- **Sideways:** Paul Krugman's 1979 paper started this; the demand system is the Dixit–Stiglitz one behind [New Keynesian price setting](../../grad-macro/lessons/04-04-nominal-rigidities-new-keynesian.md). Entry until profit is zero is [monopoly pricing](../../micro-refresher/lessons/04-02-monopoly-price-discrimination.md) with the monopoly rent competed away. Whether free entry gives too much variety or too little is [`industrial-organization` 3.2](../../industrial-organization/lessons/03-02-location-and-variety.md).
