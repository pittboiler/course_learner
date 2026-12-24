# International Economics · Lesson 2.2: Which firms export

> ⏱ ~15 min · Module 2: Firms, distance, and the size of the gains · Builds on: [2.1 Scale and variety](02-01-scale-and-variety.md) · Unlocks: [2.3 Gravity](02-03-gravity.md), [2.5 Value chains and multinationals](02-05-value-chains-and-multinationals.md)

## Why this matters

In the year 2000 about 4 percent of American firms exported anything at all. Of those, the top tenth shipped 96 percent of the total. "American exports" are really the exports of some 22,000 companies out of 5.5 million. Once you see that, a new source of gains from trade appears, one that has nothing to do with what a country is good at: trade moves business from its worse firms to its better ones.

## The idea

Selling abroad costs money before you sell anything. You must learn another country's rules, find a distributor, redesign the plug. A small firm cannot earn that back. A big one can. And big firms are big because they are productive.

So exporters are the best firms before they ever export. That is **selection**, and it explains most of why exporters look so good.

Now open trade. The best firms get a second market and grow. To grow they hire, and they bid workers away from everybody else. They also face the best firms from abroad, arriving in their own market. The ordinary firm sees its costs rise and its customers thin out. The weakest close. Nobody became better at their job, yet the *average* firm is now better, because the average is being taken over a different set of firms.

## The formal version

A firm has productivity $\varphi$: one worker makes $\varphi$ units. With [2.1](02-01-scale-and-variety.md)'s constant-elasticity demand, its operating profit at home is proportional to $\varphi^{\sigma-1}$. Write it as $B\varphi^{\sigma-1}$, where $B$ measures how good the market is for any firm: how much buyers spend, and how fierce the competition is. Selling at home costs a fixed $f$ per year. Selling abroad costs a fixed $f_x$, and only a fraction $d = \tau^{1-\sigma}$ of the business survives the trade cost $\tau$. With an identical country abroad,

$$\pi_{\text{home}} = B\varphi^{\sigma-1} - f, \qquad \pi_{\text{export}} = d\,B\varphi^{\sigma-1} - f_x.$$

*In words:* each market has an entry fee, and what you earn in it rises steeply with how productive you are.

Setting each to zero gives two [**cutoffs**](../reference.md#productivity-cutoffs):

$$\boxed{\ \varphi_d^{\,\sigma-1} = \frac fB, \qquad \varphi_x^{\,\sigma-1} = \frac{f_x}{dB}\ }$$

*In words:* firms below $\varphi_d$ close, firms between the two sell only at home, and firms above $\varphi_x$ sell in both. If $f_x/d > f$, there is a middle group, which is what the data show.

**What opening does.** $B$ is the same for every firm but it is not fixed. Before a founder knows how good their firm will be, they pay a cost to find out, and founders keep coming until the *expected* profit just covers it. Opening gives the best firms an extra profit. If expected profit is to stay the same, something must fall for everyone: $B$ falls. A lower $B$ raises $\varphi_d$. This is [**selection**](../reference.md#selection-effect-of-trade) by trade, the main result of Marc Melitz's 2003 model.

*In words:* exporting is a prize for the best firms, and competition for the prize taxes all the rest.

## Picture

![Profit against productivity squared. The home line crosses zero at 4 and the export line at 9, splitting firms into those that close, sell at home only, and sell in both.](assets/02-02-fig1.svg)

## Worked examples

**Example 1 (find the cutoffs).** Let $\sigma = 3$, so everything runs on $\varphi^2$. Let $f = f_x = 4$, $\tau = 1.5$ and, with trade, $B = 1$. Then $d = 1.5^{-2} = 1/2.25$, and

$$\varphi_d^2 = 4 \Rightarrow \varphi_d = 2, \qquad \varphi_x^2 = 4\times2.25 = 9 \Rightarrow \varphi_x = 3.$$

Suppose the number of firms above any productivity level falls with its fourth power (a Pareto distribution, a good description of the upper end of real firm sizes). The share of surviving firms that export is $(\varphi_d/\varphi_x)^4 = (2/3)^4 = 20$ percent.

**Example 2 (why you'd care): the same economy before and after.** For this distribution the free-entry condition can be solved: closed, the economy had $B = 1.094$ and a cutoff of $\varphi_d = 1.912$. Follow three firms.

| Productivity | Profit, closed | Profit, open | What happened |
|---|---|---|---|
| 1.95 | $1.094(3.80) - 4 = 0.16$ | $3.80 - 4 < 0$ | closes |
| 2.5 | $1.094(6.25) - 4 = 2.84$ | $6.25 - 4 = 2.25$ | shrinks, home only |
| 3.5 | $1.094(12.25) - 4 = 9.41$ | $8.25 + 1.44 = 9.69$ | grows, exports |

(For the last, $12.25/2.25 - 4 = 1.44$ from exporting.) Not one of them changed its productivity. But weight each by its sales, and average productivity among the three rises by nearly 10 percent, because the business moved.

In this model the real wage rises in proportion to the cutoff $\varphi_d$, so workers gain $2/1.912 - 1 = 4.6$ percent. Keep that number: [2.4](02-04-how-big-are-the-gains.md) gets it again in one line.

*Is it real?* Daniel Trefler studied Canadian manufacturing after the 1989 free-trade agreement with the United States. In the Canadian industries whose own protection was cut most, employment fell 12 percent and labor productivity rose 15 percent, as low-productivity plants contracted. In plants whose *American* tariffs were cut most, productivity rose 14 percent, partly because access to a big market made it worth investing. Both halves are in one country at one time: a gain in the average, and people who lost their jobs to produce it.

## Watch out

- **You might think** exporting makes firms productive, so governments should push small firms to export. Most of the gap between exporters and others is there *before* they export. A subsidy that lifts a firm with $\varphi = 2.5$ over the export threshold pays for sales that cost more than they earn. (Some learning does happen, as in Trefler's second finding.)
- **You might think** every exporter gains from an opening. A firm just above the cutoff can lose: $\varphi = 3.1$ earned 6.52 in the closed economy and earns 5.88 now. It exports because that is better than not exporting, in a market that has become harder.
- **You might think** the closures are a cost to set against the gains. In this model they *are* the gains, seen from the other side. The cost is what happens to workers while they move, which the model leaves out and [3.6](03-06-import-shocks-and-adjustment.md) puts back.

## One-liner

> Only the best firms can afford to export, so opening trade gives them more of the economy, and the average improves without anyone improving.

## Problems

**P1 (🟢)** In Example 1 with $B = 1$, find the profit at home, the profit from exporting, and the decision of firms with $\varphi = 2.8$ and $\varphi = 4$.

**P2 (🟡)** Trade costs fall from $\tau = 1.5$ to $1.25$. (a) Holding $B = 1$, find the new export cutoff and the share of firms that export. (b) $B$ will not stay at 1. Which way does it move, and what does that do to $\varphi_d$ and to firms that sell only at home?

**P3 (🔴, optional)** Two reforms each raise exports by the same amount. Reform A cuts the variable trade cost $\tau$. Reform B cuts the fixed cost $f_x$. Which margin does each work through (existing exporters selling more, or new firms starting to export)? A government reports proudly that its reform "created 10,000 new exporters" and that total exports barely moved. Which reform was it, and why are both statements true?

<details>
<summary>Solutions</summary>

**P1.** $\varphi = 2.8$: $\varphi^2 = 7.84$. Home profit $3.84$. Exporting $7.84/2.25 - 4 = -0.52$. Sells at home only. $\varphi = 4$: $\varphi^2 = 16$. Home profit 12. Exporting $16/2.25 - 4 = 3.11$. Exports, for a total of 15.11.

**P2.** (a) $d = 1.25^{-2} = 0.64$. $\varphi_x^2 = 4/0.64 = 6.25$, so $\varphi_x = 2.5$. Share: $(2/2.5)^4 = 41$ percent, up from 20.

(b) Exporting is now a bigger prize, so more founders enter and expected profit is pushed back down: $B$ falls below 1. Then $\varphi_d^2 = 4/B$ rises above 4 and the weakest survivors close. Home-only firms earn $B\varphi^2 - 4$, less than before. (The export cutoff also ends a little above 2.5.)

**P3.** A lower $\tau$ raises $d$, so every existing exporter sells more *and* the cutoff falls. A lower $f_x$ does nothing to the sales of a firm that already exports, because a fixed cost does not affect the price it charges. It only lets in new firms, and those are the smallest exporters. So the government used Reform B. Ten thousand firms just above the threshold can add very little when a tenth of exporters ship nearly everything.

</details>

## Flashback

**From [1.6](01-06-heckscher-ohlin-and-the-evidence.md) (Heckscher–Ohlin):** A country with 3 percent of world spending owns 2 percent of the world's capital and 8 percent of its arable land. What does the theory predict about its trade in the services of each, and which group gains from opening?

<details>
<summary>Solution</summary>

Capital: $2 - 3 = -1$ percent of the world's stock, so it imports capital services. Land: $8 - 3 = +5$, so it exports land services (as food). Landowners, who own the abundant factor, gain in real terms. Capital owners lose.

</details>

## Connections

- **Backward:** [2.1](02-01-scale-and-variety.md) said some firms close when markets join but could not say which. Now we know: the least productive.
- **Forward:** [2.4](02-04-how-big-are-the-gains.md) shows that for all this machinery, the gain from trade is still given by one formula. [2.5](02-05-value-chains-and-multinationals.md) adds a third choice for the very best firms: build a plant abroad.
- **Sideways:** The step from "exporters are better" to "exporting makes firms better" is the selection problem of [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md).
