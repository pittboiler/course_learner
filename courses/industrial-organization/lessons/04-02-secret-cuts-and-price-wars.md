# Industrial Organization · Lesson 4.2: Secret cuts and price wars

> ⏱ ~15 min · Module 4: Collusion and entry · Builds on: [4.1 When a cartel holds](04-01-when-a-cartel-holds.md) · Unlocks: [4.3 Catching a cartel](04-03-catching-a-cartel.md)

## Why this matters

In the 1880s the railways that carried grain from Chicago to the Atlantic had a cartel, quite openly. It was legal. A committee published weekly figures, and we still have them. For 328 weeks, 1880 to 1886, we know the price, the grain shipped and whether the trade press thought that the cartel was working. It broke down eleven times and came back every time. Were these failures? A clever theory says that they were not. The price wars were the cartel's way of *working*.

## The idea

You are in a cartel and one week your sales drop. Did a rival cut its price in secret, or was it just a slow week? You cannot tell.

If you shrug, your rivals learn that a secret cut goes unpunished, and they will all make one. If you punish each drop for ever, a run of bad luck ends the cartel. So the sensible rule is in between: when sales drop, everybody fights for a while, and then all go back to the high price.

The strange part is that nobody has cheated. Everyone knows that nobody has cheated. They must fight anyway, because if they did not, somebody *would*.

## The formal version

This is a simple form of the [**Green–Porter model**](../reference.md#green-porter) (1984). Two firms share a profit $\pi$ in good periods. With chance $\alpha$ demand vanishes for a period. A firm that sells nothing cannot tell this from being undercut. After any period with no sales, both charge cost for $T$ periods and then go back.

Let $V$ be the value of being in the good phase. A price war is worth $\delta^T V$. So

$$V = (1 - \alpha)\left(\tfrac{\pi}{2} + \delta V\right) + \alpha\,\delta^{\,T+1} V.$$

Cheating wins the other half of the market now, and surely starts a war. It does not pay if

$$\boxed{\ \delta V\left(1 - \delta^T\right) \ge \frac{\pi}{2}\ }$$

*In words:* the war must be long enough that starting one costs more than half a period's profit. It should not be longer than that, because bad luck will start wars too.

**What follows from it.**

- Price wars happen although no one cheats.
- They begin when demand is *weak* or its signal is lost. (In [4.1](04-01-when-a-cartel-holds.md) the danger was a boom.)
- The harder it is to see what others do, the more often there is war, and the less collusion is worth.

## Picture

![Weekly price of shipping grain from 1880 to 1886, between 40 and 12.5 cents per hundred pounds. Shaded price wars, the longest lasting 33 and 37 weeks, are periods of low prices.](assets/04-02-fig1.svg)

## Worked examples

**Example 1: how long a war?** Let $\pi = 100$ and $\delta = 0.9$. We look for the shortest war that keeps both honest.

| Chance of a dead period, $\alpha$ | War length $T$ | Value $V$ |
|---|---|---|
| 0.10 | 2 | 384 |
| 0.25 | 3 | 233 |
| 0.40 | 8 | 98 |
| 0.45 | none is long enough | |

Check the second row. $V(1 - 0.75\times0.9 - 0.25\times0.9^4) = 0.75\times50$ gives $V = 233$. The cost of a war is $0.9\times233\times(1 - 0.729) = 57$, more than 50. With $T = 2$ the cost would fall short.

As the signal gets worse, wars grow longer and the cartel is worth less. Past some point there is no cartel to have.

**Example 2 (why you'd care): the railways.** In the 203 weeks when the cartel was reported to be working, the price averaged $27.7$ cents per hundred pounds. In the other 125 it averaged $19.8$. After allowing for the season and for whether ships could sail on the Great Lakes, the cartel raised the price by about 43 percent.

Now a puzzle. The same data show that a price rise of 1 percent cut shipments by only $0.6$ to $0.9$ percent. With so little lost, a perfect cartel would have raised the price further ([1.1](01-01-the-markup.md)). Why did it not? The theory has an answer. A higher price makes cheating sweeter, so it needs longer wars. Firms that cannot see each other clearly have to settle for less than the monopoly price.

## Watch out

- **You might think** a price war shows that an industry is competitive. It may be the punishment phase of a cartel. Look at the quiet years in between.
- **You might think** publishing prices always helps buyers. In 1993 Denmark's competition authority began to print the actual prices that each firm charged for ready-mixed concrete, to help customers bargain. Within a year they had risen 15 to 20 percent. It had given the sellers a perfect way to watch each other.
- **You might think** a promise to match any lower price is a sign of fierce competition. It turns every customer into a detective who reports discounts. That makes cheating useless.

## One-liner

> When cheats cannot be told from bad luck, the cartel has to punish bad luck, and the price war is the bill for keeping everyone honest.

## Problems

**P1 (🟢)** For each fact, say whether it makes secret price cuts easier to detect. (a) Sales of each member are published every week by a trade association. (b) Demand swings wildly from month to month. (c) Every buyer negotiates in private. (d) There are only two sellers and total demand is known.

**P2 (🟡)** Use $\pi = 100$, $\delta = 0.9$ and $\alpha = 0.1$. (a) With $T = 1$, find $V$ and check whether cheating pays. (b) Do the same with $T = 2$. (c) Suppose that wars last for ever. Find $V$. Why would no cartel choose this?

**P3 (🔴, optional)** (a) Derive from the two formulas the condition $2(1 - \alpha)\delta - (1 - 2\alpha)\delta^{T+1} \ge 1$. (b) Show that with $\delta = 0.9$ no war is long enough if $\alpha > \frac49$. (c) What happens to this limit as $\delta \to 1$?

<details>
<summary>Solutions</summary>

**P1.** (a) Easier. (b) Harder: a drop in sales could be anything. (c) Harder. (d) Easier: what I did not sell, you did.

**P2.** (a) $V(1 - 0.81 - 0.1\times0.81) = 45$, so $V = 45/0.109 = 412.8$. The war costs $0.9\times412.8\times0.1 = 37 < 50$. Cheating pays. (b) $V = 45/(0.19 - 0.0729) = 384.3$. The war costs $0.9\times384.3\times0.19 = 65.7 > 50$. Honest. (c) $V = 45/0.19 = 236.8$. Bad luck, which comes one period in ten, would end the cartel for good. A two-period war is enough to keep order and wastes much less.

**P3.** (a) $V = \frac{(1 - \alpha)\pi/2}{1 - (1 - \alpha)\delta - \alpha\delta^{T+1}}$. Put it into the box and multiply out: $(1 - \alpha)(\delta - \delta^{T+1}) \ge 1 - (1 - \alpha)\delta - \alpha\delta^{T+1}$. Collect terms. (b) For $\alpha < \frac12$ the left side is largest as $T \to \infty$, where it is $2(1 - \alpha)0.9$. This is at least 1 only if $1 - \alpha \ge \frac59$. For $\alpha \ge \frac12$ it is largest at $T = 0$, where it is $0.9 < 1$. (c) $2(1 - \alpha) \ge 1$: the limit is $\alpha = \frac12$. However patient the firms are, a signal that fails half of the time cannot hold a cartel together.

</details>

## Flashback

**From [4.1](04-01-when-a-cartel-holds.md):** Six firms collude. Interest is 5 percent per year. How many years can cheating stay hidden before the deal fails?

<details>
<summary>Solution</summary>

They need $\delta \ge \frac56 = 0.833$. $1.05^{-3} = 0.864$ and $1.05^{-4} = 0.823$. Three years is fine and four is too many.

</details>

## Connections

- **Backward:** In [4.1](04-01-when-a-cartel-holds.md) punishment was a threat that never had to be used. Here it is used all the time.
- **Forward:** [4.3](04-03-catching-a-cartel.md) looks at the traces that such behavior leaves in prices.
- **Sideways:** Trade treaties face the same trouble, and [`conflict-and-bargaining` 6.5](../../conflict-and-bargaining/lessons/06-05-escape-clauses-cooperation-under-noise.md) solves it with escape clauses. The grain data are an ideal place for the instrument of [`econometrics` 3.6](../../econometrics/lessons/03-06-instrumental-variables.md): whether the cartel is on moves the price and does not shift demand. [7.1](07-01-estimating-demand.md) does this with fish.
