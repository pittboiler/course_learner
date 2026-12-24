# International Economics · Lesson 1.1: Comparative advantage

> ⏱ ~15 min · Module 1: Why countries trade, and who gains · Builds on: [`micro-refresher` 1.2](../../micro-refresher/lessons/01-02-utility-maximization-marshallian-demand.md) · Unlocks: [1.2 Wages, many goods, and trade costs](01-02-wages-many-goods-and-trade-costs.md), [1.3 The terms of trade](01-03-the-terms-of-trade.md), [2.3 Gravity](02-03-gravity.md)

## Why this matters

"We can't compete with them, they're better at everything." "We can't compete with them, their wages are too low." Both sentences are about trade, both sound like common sense, and one idea from 1817 answers both. This lesson is that idea. The rest of the course either builds on it or explains what it leaves out.

## The idea

A country makes shirts and medicine. Its workers' hours are limited, so every box of medicine it makes costs it some shirts. That cost, in shirts given up, is the only cost that matters for deciding whether to make medicine or buy it.

Suppose making a box at home costs you 4 shirts, and a neighbor will sell you a box for 3. You should make shirts and buy medicine. It does not matter whether the neighbor's workers are faster than yours or slower, better paid or worse. You are not racing the neighbor. You are choosing between two ways of getting medicine for yourself: make it, or make shirts and swap them.

The neighbor would agree only if a box costs *them* fewer than 3 shirts to make. So a deal exists whenever the two countries' costs *in terms of the other good* differ. And unless those costs are exactly equal, each country must be the cheaper source of one of the two goods. Nobody can be the worse source of everything.

## The formal version

Labor is the only input. Let $a_{LM}$ be the hours it takes to make one box of medicine at home and $a_{LS}$ the hours for one shirt; foreign requirements carry a star. The [**opportunity cost**](../reference.md#opportunity-cost) of a box of medicine is

$$\frac{a_{LM}}{a_{LS}} \ \text{shirts}.$$

*In words:* the hours in one box, divided by the hours in one shirt, is how many shirts those hours would have made.

A country has a [**comparative advantage**](../reference.md#comparative-advantage) in medicine if its opportunity cost of medicine is lower than the other country's:

$$\frac{a_{LM}}{a_{LS}} < \frac{a_{LM}^*}{a_{LS}^*}.$$

It has an [**absolute advantage**](../reference.md#absolute-advantage) in medicine if it simply needs fewer hours, $a_{LM} < a_{LM}^*$. Comparative advantage decides who exports what. Absolute advantage decides who is richer ([1.2](01-02-wages-many-goods-and-trade-costs.md)).

Let $p$ be the price of a box of medicine in shirts. Without trade (in [**autarky**](../reference.md#autarky)), competition makes $p$ equal to the country's own opportunity cost, because at any other price everyone would switch to making one good. With trade there is one price for both countries, and

$$\boxed{\ \frac{a_{LM}}{a_{LS}} \ \le\ p\ \le\ \frac{a_{LM}^*}{a_{LS}^*}\ }$$

*In words:* the world price lies between the two countries' own prices, because outside that range both would want to make the same good and nobody would supply the other.

**Why both gain.** One hour of Home labor makes $1/a_{LM}$ boxes, which trade for $p/a_{LM}$ shirts. Making shirts directly gives $1/a_{LS}$. The first is larger exactly when $p > a_{LM}/a_{LS}$. The same argument run abroad needs $p < a_{LM}^*/a_{LS}^*$. A price strictly inside the range satisfies both.

## Picture

![Two production lines. Home can make 800 shirts or 400 boxes; at 3 shirts a box its trading line reaches 1,200 shirts. Foreign can make 1,200 shirts or 300 boxes; its trading line reaches 400 boxes. Each consumes at 200 boxes and 600 shirts.](assets/01-01-fig1.svg)

## Worked examples

**Example 1.** Hours needed per unit:

| | Shirt | Box of medicine | Cost of a box, in shirts | Hours available |
|---|---|---|---|---|
| Home | 2 | 4 | $4/2 = 2$ | 1,600 |
| Foreign | 3 | 12 | $12/3 = 4$ | 3,600 |

Home is faster at *both*. It still has a comparative advantage in only one, medicine, because a box costs it 2 shirts instead of 4. Foreign has the comparative advantage in shirts: a shirt costs it a quarter of a box, against half a box in Home. The world price lies between 2 and 4 shirts a box. Take $p = 3$ ([1.3](01-03-the-terms-of-trade.md) derives it).

*Alone.* Let each country split its hours evenly. Home makes 400 shirts and 200 boxes. Foreign makes 600 shirts and 150 boxes.

*Trading.* Home makes only medicine, 400 boxes. It keeps 200 and sells 200 for 600 shirts. Foreign makes only shirts, 1,200. It keeps 600 and buys 200 boxes.

| | Alone | Trading | Extra |
|---|---|---|---|
| Home | 400 shirts, 200 boxes | 600 shirts, 200 boxes | 200 shirts |
| Foreign | 600 shirts, 150 boxes | 600 shirts, 200 boxes | 50 boxes |

The world has 200 more shirts and 50 more boxes from the same hours. Nobody worked harder or learned anything. The hours moved to where each good costs least in terms of the other.

**Example 2 (why you'd care): who gets the bigger share?** In Home an hour spent on medicine now buys $3/4$ of a shirt instead of $1/2$: shirts are 50 percent cheaper to get. In Foreign an hour spent on shirts buys $1/9$ of a box instead of $1/12$: 33 percent more.

If the price were 2.2, just above Home's own cost, Home's hour would gain only 10 percent and Foreign's 82 percent. *A country gains more the further the world price is from its own.* That is why small countries often gain most from trade: they face a price set by somebody else.

One real case comes close to an experiment. Japan was almost closed to trade until the 1850s, then opened quickly. Daniel Bernhofen and John Brown used its prices from before the opening to bound the gain: at most 8 to 9 percent of its income. That is large for one policy, and small beside the idea that trade is what makes countries rich.

## Watch out

- **You might think** a country that is worse at everything has nothing to sell. It always has something: the good in which it is *least* worse. Foreign needs 1.5 times Home's hours for a shirt and 3 times for medicine, so it sells shirts.
- **You might think** a country can have a comparative advantage in both goods. If medicine costs you fewer shirts than it costs me, then shirts must cost you more medicine. One inequality is the other turned upside down.
- **You might think** "the country gains" means everyone in it gains. Here there is only one kind of worker, who can do either job, so it does. [1.4](01-04-specific-factors-the-short-run.md) and [1.5](01-05-stolper-samuelson-the-long-run.md) drop that assumption, and people inside each country lose.

## One-liner

> Make what costs you least *in terms of what you give up*, and swap it for the rest; how good the other side is at making things does not matter.

## Problems

**P1 (🟢)** Hours per unit: in Avila, a chair takes 6 and a tonne of rice takes 3. In Bruma, a chair takes 4 and a tonne of rice takes 1. Who has the absolute advantage in each good, who has the comparative advantage in each, and what is the range for the world price of a chair in tonnes of rice?

**P2 (🟡)** In Example 1, suppose the world price settles at $p = 2.5$. Home still wants to consume 200 boxes. How many shirts does it consume, and how does that compare with autarky? What does Foreign get if it again keeps 600 shirts?

**P3 (🔴, optional)** A technology report announces that Home has halved its hours for *both* goods, to 1 and 2. A Foreign newspaper concludes that Foreign has now lost its advantage in shirts. (a) Is it right? (b) Home instead halves only the hours for shirts, to 1. What happens to trade?

<details>
<summary>Solutions</summary>

**P1.** Bruma needs fewer hours for both, so it has the absolute advantage in both. Opportunity cost of a chair: Avila $6/3 = 2$ tonnes, Bruma $4/1 = 4$ tonnes. Avila has the comparative advantage in chairs and Bruma in rice. The world price of a chair lies between 2 and 4 tonnes of rice.

**P2.** Home makes 400 boxes, keeps 200 and sells 200 at 2.5, for 500 shirts. It has 500 shirts and 200 boxes, which is 100 shirts better than alone (instead of 200 better at $p = 3$). Foreign gives up 600 shirts and gets $600/2.5 = 240$ boxes, against 150 alone and 200 at $p = 3$. The lower price moves gains from the seller of medicine to the buyer. Both still beat autarky.

(At $p=2.5$ Home's planned sale of 200 and Foreign's planned purchase of 240 do not match, so this cannot be the final price. [1.3](01-03-the-terms-of-trade.md) finds the one that clears.)

**P3.** (a) No. Home's opportunity cost of a box is still $2/1 = 2$ shirts and Foreign's is still 4. Comparative advantage is unchanged, and so is the range for the price. Home is richer, though probably not twice as rich. With more boxes on offer, their price is likely to fall within that range, which passes part of the gain to Foreign's workers.

(b) Home's cost of a box is now $4/1 = 4$ shirts, the same as Foreign's. The range has shrunk to the single price 4, and there is no gain from trade for anyone. Trade depends on being *different*, and Home has improved exactly the good that made the two countries different. Foreign is worse off than before, because it used to buy medicine at 3 shirts and now must pay 4. Progress abroad can hurt you when it happens in the good you sell.

</details>

## Connections

- **Backward:** The boundary of what a country can make is [a budget line](../../micro-refresher/lessons/01-02-utility-maximization-marshallian-demand.md) in hours, and the world price gives it a better one.
- **Forward:** [1.2](01-02-wages-many-goods-and-trade-costs.md) turns hours into wages and adds many goods. [1.3](01-03-the-terms-of-trade.md) finds the price. [2.3](02-03-gravity.md) shows that the same logic, with thousands of goods and random productivity, predicts how much countries trade.
- **Sideways:** [`international-relations` 5.4](../../international-relations/lessons/05-04-the-politics-of-trade.md) uses Ricardo's own numbers for England and Portugal, then asks the political question: if both countries gain, why is there so much protection? The same logic decides who should do what inside a household, an office or a firm. The nearest thing to an experiment on gains from trade, Japan's opening in 1859, is [`economic-history` 5.5](../../economic-history/lessons/05-05-japan-opens.md).
