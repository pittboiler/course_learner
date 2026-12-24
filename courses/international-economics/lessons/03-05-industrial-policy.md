# International Economics · Lesson 3.5: Industrial policy

> ⏱ ~15 min · Module 3: Trade policy · Builds on: [3.1 Tariffs and quotas in a small country](03-01-tariffs-and-quotas-in-a-small-country.md), [2.1 Scale and variety](02-01-scale-and-variety.md), [`micro-refresher` 5.2](../../micro-refresher/lessons/05-02-externalities-public-goods.md) · Unlocks: [5.6 Reading an episode: the US tariffs since 2025](05-06-reading-an-episode-the-us-tariffs-since-2025.md)

## Why this matters

South Korea protected its steel and ships in the 1970s and became rich. Argentina protected its factories for decades and did not. Governments are now spending hundreds of billions on chips, batteries and ships, and each side of the argument has its favorite story. This lesson gives you the questions that separate a case for industrial policy from a case for somebody's industry.

## The idea

Markets do many things well, so an argument for steering them must say *what the market gets wrong*. "This industry is important" is not such an argument. Important industries attract investors.

Here is one that is. The first firm to grow a new crop in a country finds out whether it works there. If it does, everyone copies it. If it does not, the firm pays alone. So too few firms try. The market failure has a name (knowledge leaks to rivals), and the name points to the remedy: help the ones who try first.

Then a second question: is a *tariff* the right remedy? A tariff helps every producer in the industry, pioneers or not, and taxes every buyer. A subsidy to pioneers does the job without the tax. Usually there is some policy that goes straight to the problem, and a tariff rarely is that policy, because few market failures happen at the border.

## The formal version

[**The targeting principle**](../reference.md#targeting-principle) (Jagdish Bhagwati, Harry Johnson). *To correct a market failure at least cost, use the policy that acts directly on the margin where the failure is.* In order, for a spillover from producing: a production subsidy beats a tariff, because a tariff adds a tax on consumption. For a spillover from research: a research subsidy beats a production subsidy.

**The infant industry.** Costs start above the world price and fall with experience. Protection passes the [**Mill–Bastable test**](../reference.md#mill-bastable-test) if later gains, discounted, repay the early losses:

$$\sum_{t=1}^{N}\frac{c_t - P^*}{(1+r)^t} \;<\; \sum_{t=N+1}^{\infty}\frac{P^* - c_t}{(1+r)^t}.$$

*In words:* growing up is not enough. It must earn back its upbringing, with interest.

But if the test is passed, why doesn't a private investor pay? This is the question that infant-industry arguments usually skip. There are good answers: lenders cannot judge the project; workers trained by one firm leave for the next; the knowledge leaks. Each is a market failure with its own remedy. If there is no answer, there is no case.

**External economies.** Sometimes each firm's costs fall when the *whole local industry* grows, through suppliers, skilled workers and shared know-how. Then a place can be stuck: it would be the cheapest producer if it were already large, and it is not large. These [**external economies**](../reference.md#external-economies) give two outcomes and a real case for a push. They also make it easy to push in the wrong place, because every town with a science park claims to have one.

**Strategic trade.** In an industry with a few large firms and big profits, a subsidy can win profits from a foreign rival. This is [**rent shifting**](../reference.md#strategic-trade-policy), from James Brander and Barbara Spencer. Two firms, one from each country, sell only in a third market. Inverse demand less cost is $A - q_1 - q_2$. If Home subsidizes its firm by $s$ per unit, the [Cournot](../../micro-refresher/lessons/04-03-oligopoly.md) outcome is

$$q_1 = \frac{A + 2s}{3}, \qquad q_2 = \frac{A - s}{3}.$$

*In words:* the subsidy makes the home firm aggressive, and the rival backs off.

## Picture

![An infant industry's unit cost: 130 for five years against a world price of 100, then 90. Thirty a year is lost, then ten a year is saved.](assets/03-05-fig1.svg)

## Worked examples

**Example 1 (the test).** An industry costs 130 per unit for five years and 90 afterwards. The world price is 100. At an interest rate of 5 percent, per unit of annual output:

- Early cost: $30$ a year for 5 years, worth $30\times4.329 = 129.9$.
- Later saving: $10$ a year forever from year 6, worth $\dfrac{10/0.05}{1.05^5} = 156.7$.

It passes, by 27. At 8 percent the figures are $119.8$ and $85.1$, and it fails. The same industry is a triumph or a mistake depending on the interest rate, before asking whether costs really will fall, which nobody knows in year 1.

**Example 2 (why you'd care): the tempting game.** Let $A = 90$. Without subsidies each firm sells 30 at a margin of 30 and earns 900.

Home subsidizes by $s = 22.5$. Then $q_1 = 45$, $q_2 = 22.5$, and the margin before subsidy is $90 - 67.5 = 22.5$. Home's firm earns $22.5\times45 = 1{,}012.5$ from its customers, and the subsidy itself only moves money from taxpayer to shareholder. Home is up by 112.5. The rival falls from 900 to 506.

It worked. But the margins are thin: Home paid out $22.5\times45 = 1{,}012.5$ in subsidies to gain 112.5. If raising taxes wastes more than 11 cents per dollar, the gain is gone. And if both governments do it, each choosing its best reply ($s = 18$), each firm sells 36 at a margin of 18, and each country nets 648 instead of 900. The winner is the third market, which buys at a lower price. It is [3.3](03-03-trade-wars-and-what-agreements-are-for.md)'s dilemma again.

**What the evidence says.** Good evidence is recent, and it is more favorable than it used to be.

- *France, 1803–1815.* Réka Juhász used the Napoleonic Wars. British yarn was cut off from northern France more than from the south. Regions that were better shielded took up mechanized cotton spinning, and kept it after the wars.
- *South Korea, 1973–1979.* Nathan Lane found that the targeted heavy industries grew more than 100 percent more than other manufacturing, and that industries using their output also gained. The main tool was cheap credit, less so trade protection.
- *China's shipyards, 2006–2013.* Panle Jia Barwick, Myrto Kalouptsidi and Nahim Zahur found that subsidies raised investment and China's world market share by large amounts. Much of the money drew in inefficient firms, and whether the country gained is much less clear than that the industry did.

Notice what the first two show: protection or cheap credit can *move* an industry. Whether the move was worth its cost is a different calculation, and usually the harder one. Failures are also studied less.

## Watch out

- **You might think** a successful industry proves its protection worked. It might have grown anyway, or somewhere better. Compare with similar industries or regions that were not protected, as the studies above do.
- **You might think** national security belongs outside this framework. It fits well: the market failure is that no firm is paid for being available in a war. Targeting then says pay for *that* (stockpiles, spare capacity, allied suppliers), and compare the price.
- **You might think** the case for industrial policy fails because governments cannot pick winners. The stronger worry is that losers pick governments: protection meant for five years acquires employees, owners and a lobby ([`political-economy` 4.4](../../political-economy/lessons/04-04-regulatory-capture.md)).

## One-liner

> Name the market failure, find the tool that acts on it directly, check that the later gains repay the early cost with interest, and ask who will be able to end it.

## Problems

**P1 (🟢)** An infant battery industry costs 160 for 4 years, then 80. The world price is 100. Does it pass the test at 6 percent? (The present value of 1 a year for 4 years at 6 percent is 3.465.)

**P2 (🟡)** For each argument, name the market failure (if any) and a better-targeted policy than a tariff. (a) "Welders trained in our shipyards are hired away by others, so nobody trains them." (b) "Foreign solar panels are too cheap, because their government subsidizes them." (c) "This plant employs half the town."

**P3 (🔴, optional)** In Example 2, suppose the firms compete in *prices* with differentiated products instead of quantities. A tax on the home firm's exports, rather than a subsidy, now raises Home's income. Explain why in words. What does it mean for a government that does not know which kind of competition it faces?

<details>
<summary>Solutions</summary>

**P1.** Early cost $60\times3.465 = 207.9$. Later saving $\dfrac{20/0.06}{1.06^4} = \dfrac{333.3}{1.2625} = 264.0$. It passes, by 56.

**P2.** (a) Training spills over to other employers. Subsidize training directly, or let firms and trainees share the cost through contracts. A tariff on ships pays for output, whether or not anyone is trained.

(b) As stated, none at home: a foreign government is selling you panels below cost, which is a gift to your buyers. There may be a failure underneath, such as the risk of depending on one supplier, or lost learning. Then stockpiles, diverse sourcing or support for research are closer to it. (The WTO does allow duties against subsidies, as part of [3.3](03-03-trade-wars-and-what-agreements-are-for.md)'s bargain, not because they help the importer.)

(c) No failure in the market for the good. The problem is that people cannot move easily and local losses are concentrated. Policies for places and workers are better targeted ([3.6](03-06-import-shocks-and-adjustment.md)).

**P3.** With price competition, if one firm raises its price the other finds it worthwhile to raise its own. A home export tax commits the home firm to a higher price; the rival follows; the margins of both rise at the expense of the third market. With quantities, aggression makes the rival retreat. With prices, softness makes the rival soften. So the best policy has *opposite signs* in the two cases (Jonathan Eaton and Gene Grossman, 1986), and a government that guesses wrong pays to make itself poorer.

</details>

## Flashback

**From [3.3](03-03-trade-wars-and-what-agreements-are-for.md) (Trade wars):** Using $g(T) = 30T - \frac34T^2$ and $\ell(T) = 30T - \frac14T^2$, find each country's payoff if both charge 12. Is there a symmetric tariff at which both do better than under free trade?

<details>
<summary>Solution</summary>

$g(12) = 360 - 108 = 252$. $\ell(12) = 360 - 36 = 324$. Each gets $-72$. In general $g - \ell = -\frac12T^2$, which is negative for every $T > 0$, so no.

</details>

## Connections

- **Backward:** The ranking of subsidy over tariff is [3.1](03-01-tariffs-and-quotas-in-a-small-country.md)'s 50 against 100. External economies and the [home-market effect](02-01-scale-and-variety.md) are why location can be up for grabs at all.
- **Forward:** [5.6](05-06-reading-an-episode-the-us-tariffs-since-2025.md) asks which of these arguments the 2025 tariffs could rest on.
- **Sideways:** Targeting is [Pigou](../../micro-refresher/lessons/05-02-externalities-public-goods.md) applied to trade. How a state gets the capacity to run such a policy, and to end it, is the subject of [`institutions-and-development` 4.4](../../institutions-and-development/lessons/04-04-bureaucrats-selection-wages-and-the-honest-official.md). How latecomers such as Germany and Japan caught up, with tariffs and without, is [`economic-history` 5.4](../../economic-history/lessons/05-04-how-to-catch-up.md) and [`economic-history` 5.5](../../economic-history/lessons/05-05-japan-opens.md).
