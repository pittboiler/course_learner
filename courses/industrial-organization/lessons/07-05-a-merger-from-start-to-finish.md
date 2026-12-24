# Industrial Organization · Lesson 7.5: A merger from start to finish

> ⏱ ~15 min · Module 7: Market power in data · Builds on: [5.1 What a merger does](05-01-what-a-merger-does.md), [5.2 Predicting the price rise](05-02-predicting-the-price-rise.md), [7.3 From demand to costs](07-03-from-demand-to-costs.md), [7.4 Are markups rising?](07-04-are-markups-rising.md)

## Why this matters

On June 5, 2008 the United States Department of Justice closed its file on a merger. The second and the third largest brewers in the country, Miller and Coors, would run their American business together. The department had looked for eight months. It said that the savings were real and large, and let the deal through. Then we could all watch. Beer had been getting cheaper, after inflation, for years. That autumn the price went up, and it stayed up. Was the department wrong? Everything you need to answer has been in this course. Here is how the pieces go together.

## The idea

A merger can do three things to prices.

1. **It removes a rival.** Coors no longer minds losing a drinker to Miller. Prices go up ([5.1](05-01-what-a-merger-does.md), [5.2](05-02-predicting-the-price-rise.md)).
2. **It saves money.** Much of the Coors beer came from one huge brewery in Colorado and was driven across a continent. Now it could be brewed in Miller's plants, near the drinkers. Prices go down.
3. **It changes the game.** With two giants left where there were three, each finds it easier to watch and to trust the other ([4.1](04-01-when-a-cartel-holds.md), [4.2](04-02-secret-cuts-and-price-wars.md)). Prices go up, *also at the firm that did not merge*.

The authorities usually compare 1 and 2. The third is hard to put a number on, and in this case it seems to have been the one that mattered.

## The formal version

Take the pricing rule of [7.3](07-03-from-demand-to-costs.md) and put a dial into it. Write $m_k = p_k - c_k$ for the profit on a unit:

$$\boxed{\ m_j = \frac{p_j}{\varepsilon_j} + \sum_{k\ \text{own}} D_{jk}\,m_k + \kappa\sum_{k\ \text{rival}} D_{jk}\,m_k\ }$$

*In words:* a firm counts in full the buyers that its own products would catch, and counts a fraction $\kappa$ of those that the rival would catch. At $\kappa = 0$ it is plain price competition. At $\kappa = 1$ it is a cartel. This is a [**conduct parameter**](../reference.md#conduct-parameter).

**The steps of a merger study.**

1. Estimate demand: $\varepsilon$ and $D$.
2. Invert the rule *before* the merger to get costs.
3. Change the owner, lower the costs by the promised savings, and solve for new prices. This is a [**merger simulation**](../reference.md#merger-simulation).
4. Afterwards, compare with what happened. If prices are above the simulation, either the savings failed or $\kappa$ rose.

**How to tell which?** Look at the rival. If the savings had simply failed, prices would rise at the merged firm, and the rival would follow a little. If $\kappa$ rose, the *rival* rises about as much, though nothing happened to its own costs.

## Picture

![Prices for a pack of twelve in 2011. Anheuser-Busch: 9.43 with no merger, 9.38 after a merger without a truce, 10.03 in fact. Miller: 8.19, 8.28, 8.94. Coors: 9.26, 9.56, 10.18.](assets/07-05-fig1.svg)

## Worked examples

**Example 1: a trial run.** Three equal firms sell at $1.00$ with a cost of $0.70$. Each has 20 percent of buyers, and 40 percent buy nothing. Demand is a plain logit. Two firms merge. (Miller and Weinberg, whose study comes next, start with the same example.)

| | The merged pair | The rival |
|---|---|---|
| Merger alone | $1.06$ | $1.01$ |
| Merger, and cost falls to $0.60$ | $1.00$ | $1.00$ |
| Merger, and $\kappa$ goes to $0.5$ | $1.10$ | $1.07$ |

The rival's column is the test. It moves by 1 cent if somebody else has merged, and by 7 if it has joined in.

**Example 2 (why you'd care): the beer.** *The screen.* Before the deal the index stood at $1{,}853$. Miller had 18 percent of sales and Coors 11. The change is $2\times18\times11 = 396$, giving about $2{,}250$. Under the guidelines of that time, and again under those of 2023, a market above $1{,}800$ and a change of more than 100 is a reason for concern ([1.4](01-04-counting-firms.md)).

*The defense.* The savings were easy to check. The beer would travel fewer miles. Later research found just what was promised: in places where the distance fell most, prices rose least. By itself the merger's effect on concentration would raise prices by about 2 percent on average, and the savings would take nearly all of it away.

*The outcome.* Nathan Miller and Matthew Weinberg studied 39 regions from 2001 to 2011. After the deal the prices of Miller and Coors rose by 6 or 7 percent. So did those of Bud Light, *whose maker was no part of the deal*. Imported beer did not follow. Look at the picture. With no truce, Anheuser-Busch would have answered a cheaper rival by going down by 5 cents. It went up by 60.

If there was no truce before the merger, they estimate, $\kappa$ rose from 0 to $0.26$. Prices ended 6 to 8 percent above those of plain competition. Buyers lost $3.7$ percent of their surplus. Without the truce the loss would have been $0.2$ percent. The brewers gained 22 percent.

*Was the department wrong?* About the savings, no. Coors cost less to make, and *total* surplus even rose by $1.3$ percent, so by one standard of [5.1](05-01-what-a-merger-does.md) the deal was good. About competition, probably. The evidence fits a truce, although the authors say that they cannot prove that the merger caused it. A deep recession was under way in the same months. In 2013 the government sued to stop the next beer merger, and its complaint quoted a pricing plan of Anheuser-Busch that aimed to be so clear and consistent that rivals would follow.

## Watch out

- **You might think** that $\kappa$ was measured. It was inferred. The authors assume that Anheuser-Busch's costs did not jump against those of the importers in that autumn. If they did, part of the truce is cost. And they had reason to change: that same autumn Anheuser-Busch was itself bought, by the Belgian firm InBev. The authors argue that this hardly changed the cost of one more pack.
- **You might think** the truce was a crime. Nobody showed an agreement. Following a leader's price is legal, and a merger review is the one moment at which the law can prevent it ([4.3](04-03-catching-a-cartel.md)).
- **You might think** one bad outcome condemns mergers. Studies of finished mergers find some that raised prices, some that did not, and a few that lowered them. They also see only those that were allowed.

## One-liner

> A merger should be judged by three numbers: what it removes, what it saves, and what it does to the firm that stayed outside.

## Problems

**P1 (🟢)** In a town, bakeries have shares of 40, 25, 20 and 15 percent. The second and third want to merge. (a) Find the index before and the change. (b) Is it a concern under the 2023 thresholds? (c) After the merger the merged firm's price rises by 1 percent and that of the largest by 6. Which of the three effects do you suspect?

**P2 (🟡)** Use the numbers in the picture. (a) For Coors, how much of the total rise comes from removing a rival net of savings, and how much from the truce? (b) Do the same for Miller. (c) The markup on Coors rose from $2.68$ to $4.25$. What happened to the rest of its price, which covers costs and the shops? (d) Who got the savings?

**P3 (🔴, optional)** You advise on a deal between two makers of baby food. Margins are 40 percent, and 30 percent of those who leave either go to the other. A third firm holds the rest. They promise savings of 5 percent of cost. (a) Use the rule of [5.2](05-02-predicting-the-price-rise.md): the saving that keeps prices down is $\frac{D}{1 - D}\cdot\frac{m}{1 - m}$ of cost. Is the promise enough? (b) Which two facts would you ask for about the third firm? (c) Write your advice in three sentences.

<details>
<summary>Solutions</summary>

**P1.** (a) $1600 + 625 + 400 + 225 = 2{,}850$. The change is $2\times25\times20 = 1{,}000$. (b) Yes, both are far over. (c) The third. The rival's price moved more than the merged firm's own.

**P2.** (a) $9.56 - 9.26 = 0.30$ and $10.18 - 9.56 = 0.62$. Two thirds is the truce. (b) $0.09$ and $0.66$. Nearly all is the truce. (c) $9.26 - 2.68 = 6.58$ before and $10.18 - 4.25 = 5.93$ after. It fell by $0.65$. (d) The brewers. The costs went down and the price went up.

**P3.** (a) $\frac{0.3}{0.7}\times\frac{0.4}{0.6} = 0.286$, or 29 percent of cost. A saving of 5 percent is nowhere near. (b) How its prices moved with those of the other two in the past, and whether it has spare capacity and could take their customers. Also whether prices are easy for it to watch. (c) For example: "Each of the two is the other's main rival, and nothing like enough is saved to make up for it. With only one other firm left, a truce is likely too. Block the deal, or let them sell one of the brands to a newcomer."

</details>

## Flashback

**From [7.4](07-04-are-markups-rising.md):** A firm has sales of 200 and spends 120 on adjustable inputs. $\theta = 0.9$. Find its markup. What must its other costs be for a profit of zero?

<details>
<summary>Solution</summary>

$0.9\times\frac{200}{120} = 1.5$. Other costs of 80.

</details>

## Connections

- **Backward:** The index is [1.4](01-04-counting-firms.md), the trade-off [5.1](05-01-what-a-merger-does.md), the pressure [5.2](05-02-predicting-the-price-rise.md), the truce [4.1](04-01-when-a-cartel-holds.md), the elasticities [7.2](07-02-demand-for-many-products.md) and the costs [7.3](07-03-from-demand-to-costs.md).
- **Sideways:** Comparing beer brewed at home with imported beer, before and after, is a difference in differences, as in [`econometrics` 4.3](../../econometrics/lessons/04-03-difference-in-differences.md).
- **From here:** [`grad-game-theory` 3.3](../../grad-game-theory/lessons/03-03-repeated-games-finite-infinite.md) has the full theory of how a truce is kept, and [`empirical-political-economy` 1.1](../../empirical-political-economy/lessons/01-01-what-an-empirical-political-economy-paper-claims.md) begins to use the same tools on governments.
