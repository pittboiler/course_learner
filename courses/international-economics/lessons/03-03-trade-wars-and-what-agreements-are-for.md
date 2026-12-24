# International Economics · Lesson 3.3: Trade wars and what agreements are for

> ⏱ ~15 min · Module 3: Trade policy · Builds on: [3.2 The optimal tariff, and who pays](03-02-the-optimal-tariff-and-who-pays.md), [`game-theory-refresher` 1.2](../../game-theory-refresher/lessons/01-02-nash-equilibrium.md) · Unlocks: [3.4 Preferential deals: creation and diversion](03-04-preferential-deals-creation-and-diversion.md), [5.6 Reading an episode: the US tariffs since 2025](05-06-reading-an-episode-the-us-tariffs-since-2025.md)

## Why this matters

Economists say trade deals are good because free trade is good for each country. If that were the whole story there would be no need for deals: every country would cut its own tariffs tomorrow. The fact that governments *bargain*, and call their own tariff cuts "concessions", needs explaining. The best explanation comes straight out of the last lesson. It also explains why the World Trade Organization has the two strange rules it has.

## The idea

A tariff by a large country works like pollution. Part of its cost lands on someone else: foreign sellers get a lower price. Whoever sets the tariff does not count that cost, so sets it too high. The other country reasons the same way.

When both do it, each loses more on its exports than it gains on its imports. Each would drop its tariff if the other did, and neither will go first. An agreement is how they go together. What it fixes is one particular thing: the price effect each has on the other. It is not a favor and not a lesson in economics.

## The formal version

Take two countries that are mirror images. Home imports good 1 from Foreign with the demand and supply of [3.2](03-02-the-optimal-tariff-and-who-pays.md), and Foreign imports good 2 from Home with the same numbers. If a country charges tariff $T$ on its imports, then compared with free trade

$$\text{it gains } g(T) = 30T - \tfrac34T^2, \qquad \text{its partner loses } \ell(T) = 30T - \tfrac14T^2.$$

(The second is $\frac T2\cdot\frac12\,(60 + 60 - T)$, the price fall times average exports.) So Home's payoff is

$$W_H(T_H, T_F) = g(T_H) - \ell(T_F).$$

*In words:* your tariff decides what you gain on imports, and theirs decides what you lose on exports. Your best choice does not depend on theirs.

So $T = 20$ is a **dominant strategy** for each. With only the two natural choices, the game is:

| Home, Foreign | Foreign: 0 | Foreign: 20 |
|---|---|---|
| **Home: 0** | $0,\ 0$ | $-500,\ +300$ |
| **Home: 20** | $+300,\ -500$ | $-200,\ -200$ |

This is the [**terms-of-trade prisoner's dilemma**](../reference.md#terms-of-trade-prisoners-dilemma). *In words:* whatever the other does, charging 20 is better by 300; when both do it, both are 200 worse off than if neither had.

**What an agreement must do.** The outsider's cost is the lost price on exports. Two rules go straight at it:

- [**Reciprocity**](../reference.md#reciprocity): each side cuts by an amount that opens as much new trade for the other as it gets. The price effects cancel, and each government then compares only the costs and benefits inside its own economy.
- [**Most-favored-nation treatment**](../reference.md#most-favored-nation-treatment) (MFN): any tariff cut offered to one member goes to all. *In words:* I cannot sell you a concession today and make it worthless tomorrow by giving your competitor a better one.

Kyle Bagwell and Robert Staiger showed that in this setting the two rules together bring governments to an efficient outcome, *even if the governments care about lobbies as well as welfare*. The agreement does not cure them of politics. It removes the part of their tariffs that was aimed at each other.

## Picture

![Home's payoff against its own tariff. The curve peaks at +300 when Foreign is open and at −200 when Foreign charges 20. Both peak at a tariff of 20.](assets/03-03-fig1.svg)

## Worked examples

**Example 1 (halfway).** Suppose both agree on $T = 10$. Each gets $g(10) - \ell(10) = 225 - 275 = -50$. That is better than $-200$ and worse than 0, so further cuts help both. But each side is tempted at every step: from $(10, 10)$, going alone to 20 gives $300 - 275 = +25$. The gain from cheating is $25 - (-50) = 75$, much smaller than the 300 at free trade. A modest agreement is easier to keep than an ambitious one.

*Can it be kept?* If the game repeats and any cheating ends cooperation for good, free trade survives when the future matters enough. Cheating brings 300 once and then $-200$ a year instead of 0. With discount factor $\delta$, cooperation holds if $300 \le 200\,\dfrac{\delta}{1-\delta}$, or $\delta \ge 0.6$. [`conflict-and-bargaining` 6.4](../../conflict-and-bargaining/lessons/06-04-trade-agreements-as-repeated-games.md) takes over from here, and [`conflict-and-bargaining` 6.5](../../conflict-and-bargaining/lessons/06-05-escape-clauses-cooperation-under-noise.md) adds what happens when nobody can be sure who cheated.

**Example 2 (why you'd care): two trade wars.** *The 1930s.* The United States raised tariffs in 1930, and others answered with tariffs, quotas and blocs. World trade shrank by more than the fall in income alone would explain, and most historians count the trade war as one of several causes. When 23 countries met in Geneva in 1947 to undo it, average tariffs stood at about 22 percent. Each cut its own only in return for others' cuts, and extended the cuts to all.

*April 2025.* The United States and China raised tariffs on each other within days until both were above 100 percent. The model says two things about this. First, [3.2](03-02-the-optimal-tariff-and-who-pays.md)'s evidence points to a best rate of a few percent, and past about twice the best rate even the country setting the tariff loses. At 100 percent neither side was maximizing national income. They were bargaining, with trade as the hostage, which is [a different game](../../conflict-and-bargaining/lessons/05-06-economic-sanctions-as-coercive-bargaining.md). Second, the exit, when it came, had the form the model says it must: a mutual pause in May, extended in the autumn, with matched reductions on both sides.

Most countries did not retaliate against the United States in 2025. The dilemma assumes mirror images. For a country with little market power, $1/\omega$ is near zero, and retaliation costs it more than it costs its target (P3).

## Watch out

- **You might think** the prisoner's dilemma proves countries should drop tariffs whatever others do. For a *small* country that is right, because its best tariff is zero. For a large one the model says the reverse: going first alone costs it another 300, from $-200$ to $-500$.
- **You might think** the WTO exists to promote free trade. Its rules allow tariffs, safeguards and trade blocs. On this theory it exists to stop countries from shifting costs onto each other, and freer trade is what follows.
- **You might think** trade wars have a winner. A big enough country facing a small one can be better off in a trade war than under free trade (Harry Johnson showed this in 1953). So the big one must be offered something to sign. Look for that in the rest of the treaty.

## One-liner

> Each large country's best tariff ignores what it costs the other, so both end up poorer; a trade agreement is a mutual promise to stop, and reciprocity and MFN are what make the promise worth something.

## Problems

**P1 (🟢)** Compute both payoffs when Home charges 20 and Foreign charges 10. Is Foreign choosing its best reply?

**P2 (🟡)** Three countries. Avon and Brisk both sell steel to Castor. Castor promises Avon a cut in its steel tariff from 20 to 10 in return for better access to Avon's market. A year later it gives Brisk a tariff of zero. (a) What happens to Avon's steel sales? (b) How does MFN prevent this? (c) MFN also creates a problem: when Castor and Avon bargain, what does Brisk do?

**P3 (🔴, optional)** Foreign is small in world markets. It cannot affect the price of what it imports from Home, so $g_F(T) = -T^2$ for some units and Home loses nothing from Foreign's tariffs. Home is large as before, with $g(20) = 300$ and $\ell(20) = 500$. (a) Find each side's best tariff and the outcome without an agreement. (b) Is this a prisoner's dilemma? (c) What kind of agreement could still improve on it, and what does that suggest about the contents of real agreements between large and small countries?

<details>
<summary>Solutions</summary>

**P1.** Home: $g(20) - \ell(10) = 300 - 275 = +25$. Foreign: $g(10) - \ell(20) = 225 - 500 = -275$. Not a best reply: at 20 it would have $300 - 500 = -200$.

**P2.** (a) Brisk's steel now enters 10 cheaper than Avon's, and buyers switch. Avon's concession has lost its value. (b) Under MFN, the zero tariff offered to Brisk must go to Avon as well. (c) Brisk waits and lets Avon pay for the cut, then enjoys it for free. This free-riding slows negotiations. In practice countries negotiate mainly with their principal suppliers, and offer little on goods sold mostly by those who are holding back.

**P3.** (a) Foreign's best tariff is 0. Home's is 20. The outcome is $+300$ for Home and $-500$ for Foreign.

(b) No. Home is better off here than under free trade, so it has no reason to sign a deal that only sets tariffs to zero. One side is simply being squeezed.

(c) Free trade is worth 500 to Foreign and costs Home 300, so there is a surplus of 200 to divide. Foreign must pay between 300 and 500 in some other form: rules on patents, access for Home's service companies and investors, military bases, cooperation on migration or drugs. Agreements between large and small countries are full of such things. The model explains why, and does not say they are good policy for the small country.

</details>

## Flashback

**From [3.1](03-01-tariffs-and-quotas-in-a-small-country.md) (Tariffs and quotas in a small country):** Demand is $D = 90 - P$, home supply $S = P - 10$, and the world price is 20. The government sets a quota of 40. Find the home price and the quota rent, and the loss to the country if the licenses go to foreigners.

<details>
<summary>Solution</summary>

$(90 - P) - (P - 10) = 40$ gives $100 - 2P = 40$, so $P = 30$. The rent is $10\times40 = 400$. Free-trade imports were $70 - 10 = 60$, so the triangles are $\frac12\times10\times20 = 100$. With licenses held abroad the country loses $400 + 100 = 500$.

</details>

## Connections

- **Backward:** The payoffs are areas from [3.2](03-02-the-optimal-tariff-and-who-pays.md), so nothing in this game is assumed except that the countries are mirror images.
- **Forward:** [3.4](03-04-preferential-deals-creation-and-diversion.md) is about the big exception to MFN. (By the World Trade Organization's estimate, about 72 percent of world goods trade still moved on MFN terms in July 2026.) [5.6](05-06-reading-an-episode-the-us-tariffs-since-2025.md) returns to 2025.
- **Sideways:** This is [the prisoner's dilemma](../../game-theory-refresher/lessons/01-02-nash-equilibrium.md) with an externality inside it, so [corrective taxes and Coase bargains](../../micro-refresher/lessons/05-02-externalities-public-goods.md) are the general theory. [`international-relations` 5.5](../../international-relations/lessons/05-05-the-imf-world-bank-and-wto-as-organizations.md) describes the WTO as an organization, with judges, members and a frozen appeals court.
