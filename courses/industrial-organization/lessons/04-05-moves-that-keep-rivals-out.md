# Industrial Organization · Lesson 4.5: Moves that keep rivals out

> ⏱ ~15 min · Module 4: Collusion and entry · Builds on: [3.3 Capacity first, prices later](03-03-capacity-first-prices-later.md), [4.4 How many firms fit?](04-04-how-many-firms-fit.md), [`game-theory-refresher` 2.2](../../game-theory-refresher/lessons/02-02-subgame-perfection-commitment.md) · Unlocks: [4.6 Predatory pricing](04-06-predatory-pricing.md), [5.5 Shutting rivals out](05-05-shutting-rivals-out.md), [6.1 Network effects](06-01-network-effects.md)

## Why this matters

When Southwest Airlines began to fly from a new airport, other airlines did something odd. Take two cities where Southwest now had a base at each end but no flight between them. It *could* start one next month. The other airlines had still lost nothing. Yet they cut their fares on that route by 17 percent, before a single Southwest plane had flown it. Why give up money before you have to? This lesson is about moves that are made for the eyes of a rival who is not there yet.

## The idea

A threat works only if you will carry it out. "If you come in, I will start a price war" is not worth much. Once the rival is in, a price war hurts you too, and the rival knows it.

So do something *now* that changes what you will want to do *later*. Build a plant twice as big as you need. The money is gone whether the rival comes or not. With the plant standing there, you *will* sell a lot. Now fighting is not a threat. It is just what you will do. The rival does the sum and stays at home.

The strange thing is that the plant looks foolish. It is too big. That is the point: you have burned the bridge behind you.

## The formal version

Demand is $P = 100 - Q$ and a unit of capacity costs 10. Once built, a plant must run full, like a smelter that cannot be turned down. The first firm builds $K$. A rival then decides whether to pay a fixed cost $F$ and come in.

If it comes, its best size is $\frac{90 - K}{2}$, and it earns $\left(\frac{90 - K}{2}\right)^2 - F$. It stays out if

$$\boxed{\ K \ge K_d = 90 - 2\sqrt F\ }$$

This is [**entry deterrence**](../reference.md#entry-deterrence). *In words:* the first firm fills enough of the market that what is left does not cover the rival's fixed cost. (If the plant could stand half idle, the rival would ask whether you would really run it, and the threat would be weaker.)

Three cases follow.

- **Blockaded:** if $F$ is high, the best size of an unworried monopolist, 45, already keeps rivals out.
- **Deterred:** the firm builds $K_d > 45$ on purpose.
- **Accommodated:** if $F$ is small, $K_d$ is so large that keeping the rival out costs more than sharing.

**Tough or soft?** To keep a rival out, look tough. If you mean to live with it, it depends on how it will react ([3.3](03-03-capacity-first-prices-later.md)). If more from you means less from the rival, look *tough*: build, cut costs. If your low price would only bring a low price back, look *soft*: stay small, keep your prices up, and you both live better. This is the [taxonomy](../reference.md#taxonomy-of-commitment) of Drew Fudenberg and Jean Tirole, who called the two "top dog" and "puppy dog".

## Picture

![Profit of the first firm against its capacity. With the rival in the market it is at most 1,012 at a capacity of 45. At a capacity of 70 the rival stays out and profit jumps to 1,400.](assets/04-05-fig1.svg)

## Worked examples

**Example 1: to share or to deter?** Let the rival's fixed cost be $F = 100$.

*Alone and not worried:* $K = 45$, price 55, profit $2{,}025$.

*Would the rival come?* At $K = 45$ it would earn $22.5^2 - 100 = 406$. It comes.

*Share.* The best the first firm can do with the rival in is $K = 45$: the rival adds $22.5$, the price is $32.50$, and the first firm earns $22.5\times45 = 1{,}012.50$.

*Deter.* $K_d = 90 - 2\times10 = 70$. The price is 30 and the profit $20\times70 = 1{,}400$. Better.

Look at it from the buyers' side. They have one seller and not two. But they pay 30, and with two sellers they would have paid $32.50$. Here the monopoly that keeps rivals out is *cheaper* than the shared market. A judge who counts sellers would get this wrong.

**Example 2 (why you'd care): why cut fares early?** Return to the airlines. Austan Goolsbee and Chad Syverson compared routes that Southwest suddenly threatened with others. Fares fell 17 percent under the threat, and were 29 percent below by the time that Southwest had been flying for a while. More than half of the fall came before it arrived.

Does this *deter*? A low fare today is not a plant. It can be raised tomorrow, so by the logic above it should scare nobody. The authors offer another reading. The low fares fill the planes with regular travelers and their frequent-flyer accounts. Those customers will be costly to win later. That is an investment, made in [switching costs](03-05-locked-in-customers.md). The evidence on whether it was meant to keep Southwest out or to prepare for its arrival was mixed, and they say so.

## Watch out

- **You might think** every large plant is a threat. Most are large because demand is. Deterrence means that the firm would *not* have built it without the rival in mind.
- **You might think** it is always best to look tough. A hotel that announces a permanent price cut will be answered with a price cut. In that game weakness pays.
- **You might think** entry deterrence and predation are the same. Here nobody loses money. The firm earns less than it could and more than it would by sharing. In [4.6](04-06-predatory-pricing.md) it takes a real loss.

## One-liner

> A threat scares nobody until you have paid for it, so build the wall first and mention it afterward.

## Problems

**P1 (🟢)** Use the model with $F = 400$. (a) Find $K_d$. (b) Find the price and the first firm's profit. (c) Compare with sharing.

**P2 (🟡)** Now $F = 25$. (a) Find $K_d$ and the profit from deterring. (b) Should the firm deter? (c) What happens to buyers if a new license fee raises $F$ from 25 to 100?

**P3 (🔴, optional)** (a) For what $F$ is entry blockaded? (b) Find the $F$ at which deterring and sharing are equally good. (Solve $(90 - K)K = 1{,}012.5$ for the larger $K$.) (c) Suppose that capacity could be resold at its full cost. What happens to the deterrence, and why?

<details>
<summary>Solutions</summary>

**P1.** (a) $90 - 2\times20 = 50$. (b) Price 50, profit $40\times50 = 2{,}000$. (c) Sharing gives $1{,}012.50$. Deterring is nearly free here: only 25 below the full monopoly profit.

**P2.** (a) $90 - 10 = 80$, price 20, profit $10\times80 = 800$. (b) No, $800 < 1{,}012.50$. It lets the rival in. (c) Before, the price was $32.50$. With $F = 100$ the firm deters and the price is 30. Buyers gain a little, the rival disappears, and the first firm is better off by almost 400.

**P3.** (a) $K_d \le 45$ when $\sqrt F \ge 22.5$, so $F \ge 506.25$. (b) $K = \frac{90 + \sqrt{8{,}100 - 4{,}050}}{2} = 76.8$, so $\sqrt F = \frac{90 - 76.8}{2} = 6.59$ and $F = 43.4$. (c) It vanishes. After entry the firm would sell what it did not need and shrink to its Cournot size. The rival knows this. The plant deters only because the money cannot be recovered.

</details>

## Flashback

**From [4.4](04-04-how-many-firms-fit.md):** In a trade, towns need $2.0$ thousand people for one firm, $4.2$ for two and $6.4$ for three. Find the ratios of customers per firm. What do they say?

<details>
<summary>Solution</summary>

Per firm: $2.0$, $2.1$, $2.13$. Ratios $1.05$ and $1.02$. Entry barely lowers margins: either there was competition from the start, or the firms do not compete at all.

</details>

## Connections

- **Backward:** Commitment comes from [`game-theory-refresher` 2.2](../../game-theory-refresher/lessons/02-02-subgame-perfection-commitment.md), and the durable-goods seller of [1.5](01-05-goods-that-last.md) was short of it.
- **Forward:** [5.5](05-05-shutting-rivals-out.md) shows contracts that fill the market in the way that this plant does. [6.1](06-01-network-effects.md) shows customers doing it by themselves.
- **Sideways:** Sinking costs to be believed is the subject of [`conflict-and-bargaining` 2.1](../../conflict-and-bargaining/lessons/02-01-costly-signals-tying-hands-and-sinking-costs.md), where the sunk cost is an army at the border.
