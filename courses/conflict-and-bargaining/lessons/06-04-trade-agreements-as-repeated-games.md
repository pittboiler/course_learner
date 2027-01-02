# Conflict and Bargaining · Lesson 6.4: Trade agreements as repeated games

> ⏱ ~15 min · Module 6: Domestic politics and the international economy · Builds on: [6.3](06-03-two-level-games.md), [`grad-game-theory` 3.3](../../grad-game-theory/lessons/03-03-repeated-games-finite-infinite.md), [`institutions-and-development` 1.3](../../institutions-and-development/lessons/01-03-the-commitment-problem.md), [`international-relations` 3.1](../../international-relations/lessons/03-01-liberal-institutionalism.md), [`international-relations` 5.5](../../international-relations/lessons/05-05-the-imf-world-bank-and-wto-as-organizations.md), [`political-economy` 4.3](../../political-economy/lessons/04-03-lobbying-protection-for-sale.md) · Unlocks: [6.5](06-05-escape-clauses-cooperation-under-noise.md)

## Why this matters

On 25 September 1997 the members of the World Trade Organization (WTO) adopted reports finding that the European Communities' rules for importing bananas broke WTO law. On 19 April 1999 they authorized the United States to hit back, on trade worth up to 191.4 million dollars a year. There was no fine and no bailiff, only a licence to retaliate, this much and no more, almost nineteen months later. When is a threat that is capped, and late, enough to make governments keep their word?

## The idea

A trade agreement has no police. It is a [self-enforcing agreement](../reference.md#self-enforcing-agreement): each side keeps it only because breaking it would cost more later than it gains now. [`international-relations` 3.1](../../international-relations/lessons/03-01-liberal-institutionalism.md) made that argument in words, and [`grad-game-theory` 3.3](../../grad-game-theory/lessons/03-03-repeated-games-finite-infinite.md) found how patient players must be when a breach is punished for ever.

Treaties do not threaten "for ever". They say that if you break your word your partner may hit back, but only this hard and for so long. A cap is sensible, since nobody wants one quarrel to end trade, but it weakens the threat. By how much? Three things matter: how *long* the partner may hit back, how *hard*, and how *soon*. The last is easily overlooked: while the lawyers argue, the cheat is still cheating.

## The model

**Players and timing.** In every period, for ever, the governments of two countries, Itharne and Uvelline, choose at the same time between free trade and a tariff. Each sees the other's choice at the end of the period. Both discount the next period by $\delta \in (0,1)$. An indifferent government keeps the agreement.

**Payoffs.** Per period, Itharne's first:

| | Uvelline: free trade | Uvelline: tariff |
|---|---|---|
| **Itharne: free trade** | 7, 7 | 1, 12 |
| **Itharne: tariff** | 12, 1 | 5, 5 |

Played once, a tariff is best whatever the other side does (12 beats 7, 5 beats 1), and both end up at 5. The numbers are ours; the mechanism is Kyle Bagwell and Robert Staiger's ("An Economic Theory of GATT", *American Economic Review*, 1999). Both countries are *large*: each buys so much that its tariff pushes down the price foreigners receive, so they bear part of the cost. Escaping this [terms-of-trade dilemma](../reference.md#terms-of-trade-dilemma) is, on their account, what trade agreements are for. We assume it here; [`international-economics` 3.2](../../international-economics/lessons/03-02-the-optimal-tariff-and-who-pays.md) derives the optimal tariff behind it and [3.3](../../international-economics/lessons/03-03-trade-wars-and-what-agreements-are-for.md) the dilemma. ([`political-economy` 4.3](../../political-economy/lessons/04-03-lobbying-protection-for-sale.md) explains why governments want tariffs, but its country is too small to move world prices.)

**The benchmark.** If one breach brings tariffs on both sides for ever ([grim trigger](../../grad-game-theory/reference.md#repeated-games-discounting-algebra-and-the-cooperation-threshold)), a breach gains $12 - 7 = 5$ once and then costs $7 - 5 = 2$ a period. Free trade holds if and only if $\delta \ge 5/(12-5) = 5/7 \approx 0.714$, the [critical discount factor](../../political-economy/reference.md#critical-discount-factor).

**The cap.** Now the treaty allows only $T$ periods of retaliation, with tariffs on both sides. Then free trade resumes, and any new breach starts the $T$ periods afresh. ($T$ is a length in this lesson, never a payoff.) Compare the breach period and the $T$ periods after it; beyond them the paths are the same.

- *Keep the agreement:* 7 in every period.
- *Breach:* 12 now, then 5 in each of $T$ periods.

One breach at a time is all we need to check, by the [one-shot deviation principle](../../grad-game-theory/reference.md#trees-credibility-and-the-one-shot-deviation-principle), and nobody gains by stepping out of the retaliation, because a tariff is the best reply to a tariff.

**Result 1 ([capped retaliation](../reference.md#capped-retaliation)).** Free trade holds if and only if

$$\delta + \delta^2 + \dots + \delta^T \ \ge\ \frac{12-7}{7-5} = 2.5 .$$

*In words:* count the periods of retaliation, each shrunk by the wait for it; the total must reach the [punishment ratio](../reference.md#punishment-ratio), the gain from a breach divided by the loss per period of retaliation. [`institutions-and-development` 1.3](../../institutions-and-development/lessons/01-03-the-commitment-problem.md) found the same condition for an investment strike that ends; here a treaty fixes the length.

**Comparative statics.**

- *Some caps are too short for anyone.* The sum is always below $T$, so at $T \le 2$ no patience is enough. $T = 3$ needs $\delta \ge 0.912$.
- *Length and patience substitute, down to a floor.* The shortest cap that works is 4 periods at $\delta = 0.9$, 5 at $0.8$ and 7 at $0.75$. A longer cap lowers the patience required, but never below the benchmark's $5/7$.
- *A stronger lobby needs a longer cap.* If pressure at home raises the value of a one-sided tariff from 12 to 13, the ratio becomes 3, and at $\delta = 0.8$ the cap must grow from 5 periods to 7.

**Authorized retaliation.** The WTO punishes no one. After a ruling, its Dispute Settlement Body (all the members) can authorize the winner to "suspend concessions", that is, to raise its own tariffs, while the loser is meant to keep its market open. So the organization changes who may hit back, and when. [Authorized retaliation](../reference.md#authorized-retaliation) is one-sided, so each period of it bites harder: the violator drops from 7 to 1, losing 6 instead of 2.

But it comes late. Suppose the case takes $n$ periods beyond that of the breach. Meanwhile the violator keeps its tariff (12 beats 7) and the victim keeps its market open, since unauthorized retaliation would itself be a breach. Then come $T$ periods of one-sided retaliation, then free trade.

**Result 2 ([delay](../reference.md#retaliation-delay)).** If the violator sits through the retaliation, a breach is deterred if and only if

$$\underbrace{5\,(1 + \delta + \dots + \delta^{n})}_{\text{gained while the case is heard}} \ \le\ \underbrace{6\,(\delta^{n+1} + \dots + \delta^{n+T})}_{\text{lost to retaliation}} ,$$

and it does sit through it if and only if $\delta^T \ge 2/3$. *In words:* a court case is a spell of free cheating, and too long a punishment will not be put up with.

The second condition: the violator can always answer with a tariff of its own, which pays 5 instead of 1 but restarts the $T$ periods. Sitting still pays 1 for $T$ periods and 7 ever after, a discounted average of $1 + 6\delta^T$ a period, and that must be at least 5. If $\delta^T < 2/3$ it fights back every time, and the tariff war never ends.

**Equal to the harm.** WTO rules also cap the level. Retaliation "shall be equivalent to the level of the nullification or impairment" (Dispute Settlement Understanding, DSU, Art. 22.4): it may match the harm, not exceed it. Here a period of breach costs the victim 6, and a period of retaliation costs the violator 6. Read the rule, generously, as one period of retaliation for each of the $j = n+1$ periods of breach. Then $1 + \dots + \delta^{j-1}$ cancels from both sides of Result 2, leaving $5 \le 6\delta^j$. At $\delta = 0.9$ [equivalent retaliation](../reference.md#equivalent-retaliation) deters only if $j = 1$; at $0.95$, up to $j = 3$. *In words:* a bill equal to the harm deters only if it comes quickly.

**Where the model runs out.**

- *The bill for the past.* The actual rule is weaker. Retaliation lasts only until the offending measure is removed or the dispute settled (Art. 22.8): it is a [prospective remedy](../reference.md#prospective-remedy). A government that withdraws its tariff just before retaliation starts has gained 5 a period and pays nothing. In the model such a rule ends breaches (once retaliation is on, withdrawing pays 7 and holding out at most 5) but cannot deter the first one. Whatever does must lie outside this game: the violator's exporters, its other partners, its record. Peter Rosendorff ("Stability and Rigidity", *American Political Science Review*, 2005) reads the softness as design: some cooperation is given up for a lower risk of breakdown.
- *Getting the licence.* Authorization is granted unless there is a consensus to refuse it (Art. 22.6; [negative consensus](../../international-relations/reference.md#negative-consensus)). But the [Appellate Body](../../international-relations/reference.md#appellate-body) has had no members since 30 November 2020, and still had none in December 2026, so a losing party can block the adoption of a panel report by appealing it. Panels still sit, and 61 members had joined an [interim appeal arrangement](../../international-relations/reference.md#mpia) by 28 March 2026. In the model, a case that never ends means $n$ without limit, and authorized retaliation deters nothing.
- *Where the 12 comes from.* Christian Broda, Nuno Limão and David Weinstein ("Optimal Tariffs and Market Power: The Evidence", *American Economic Review*, 2008) report that, before joining the WTO, countries set higher tariffs on goods where they had more power over the price. Donald Regan ("What Are Trade Agreements For?", *Journal of International Economic Law*, 2006) argues that countries do not exploit such power, and that agreements restrain protectionism. Our results use only the payoffs, whichever story is behind them.
- *Seeing.* Everyone sees who cheated. [6.5](06-05-escape-clauses-cooperation-under-noise.md) drops that.

## Picture

![Discounted sum of retaliation periods against the cap T, from 1 to 10, for three discount factors. A horizontal line marks the 2.5 needed. The curve for 0.9 first clears it at T = 4, for 0.8 at 5, for 0.75 at 7. At T = 1 and 2 every curve, and a dashed line for no discounting, lies below it.](assets/06-04-fig1.svg)

With a cap of one or two periods even a government that did not discount at all would cheat.

## Worked examples

**Example 1 (clean): how long a cap?** Let $\delta = 0.8$. The running sums are

| $T$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $\delta + \dots + \delta^T$ | 0.8 | 1.44 | 1.952 | 2.362 | 2.689 |

The first to reach 2.5 is $T = 5$. In payoffs, over six periods: keeping the agreement is worth $7 \times 3.689 = 25.82$, a breach $12 + 5 \times 2.689 = 25.45$.

Now the treaty caps retaliation at 4 periods. Over five periods, keeping is worth $7 \times 3.362 = 23.53$ and a breach $12 + 5 \times 2.362 = 23.81$. Free trade fails, although both are patient enough for the benchmark ($0.8 > 0.714$). A cap of 4 needs $\delta \ge 0.821$.

**Example 2 (hard): the same punishment, one period late.** Let $\delta = 0.9$, with authorized, one-sided retaliation for $T = 2$ periods. (A two-sided tariff war that short deters nobody.)

- *No delay, $n = 0$.* A breach gains 5 and costs $6(0.9 + 0.81) = 10.26$. Deterred.
- *One period in court, $n = 1$.* A breach gains $5 + 4.5 = 9.5$ and costs $6(0.81 + 0.729) = 9.234$. Free trade fails.
- *Repair by length.* With $T = 3$ the cost rises to $13.17$. Deterred, and the violator sits through it: $0.9^3 = 0.729 \ge 2/3$.
- *Two periods in court, $n = 2$.* A breach gains $13.55$. $T = 3$ costs only $11.85$. $T = 4$ would cost $15.04$, but $0.9^4 = 0.656 < 2/3$: the violator would sooner raise its tariff again every period, restarting the clock.

In the last case no retaliation that would be *served* is long enough to deter. At $T = 4$ the breach is still deterred, but by the endless tariff war that defiance brings, costing $2 \times 0.729/0.1 = 14.58$. That is the benchmark's threat again, which the cap was meant to rule out. The model cannot say whether two governments would let such a war run.

## Watch out

- **You might think** a government patient enough for grim trigger will keep a capped treaty, **but actually** every cap raises the bar, and some raise it out of reach.
- **You might think** the WTO enforces its rulings, or that retaliation needs a consensus, **but actually** it issues a licence that another member uses, and the consensus is needed to *refuse* it.
- **You might think** one-sided retaliation is the milder kind, **but actually** here it costs the violator three times as much per period (6 against 2). Its weak points: it comes late, and it must be put up with.
- **You might think** a breach here is [6.3](06-03-two-level-games.md)'s [involuntary defection](../reference.md#involuntary-defection), **but actually** this one is chosen. There a signed deal fails at home; here the signer decides to cheat.

## One-liner

> A capped threat holds a trade agreement together only if it lasts longer than the gain from cheating divided by the loss per period of retaliation, and every period of waiting for a ruling works for the cheat.

## Problems

**P1 (🟢)** *(Formal.)* Itharne and Uvelline sign a second agreement, on services. Per period, free trade on both sides pays each 8, tariffs on both sides pay each 5, and a one-sided tariff pays the imposer 13 and the victim 1. Choices are simultaneous and seen at the end of the period. A breach is followed by $T$ periods of tariffs on both sides, then free trade. An indifferent government keeps the agreement. Without a cap, free trade would hold for $\delta \ge 5/8$.

(a) Write the condition on $\delta$ and $T$, and find the smallest $T$ that works at $\delta = 0.7$.

(b) A minister wants the shortest cap that could work for *some* government with $\delta < 1$, however patient. Is it one period? If not, what is it, and what $\delta$ does it need (two decimals)?

**P2 (🟡)** *(Exegetical.)* An **invented** note from Uvelline's trade ministry, written after Itharne has raised a tariff in breach of their agreement:

> [1] Retaliation must equal the harm done, so a breach will in the end cost the violator what it cost the victim. [2] A breach is therefore deterred whenever it gains the violator no more than it costs the victim. [3] That our case will take three years, with Itharne's tariff in place throughout, changes only when the bill arrives, not its size.

A period is a year. Take the rule as the lesson gives it: retaliation is equal in level to the harm, and lasts only until the offending tariff is removed. In 120 words or fewer, find the two places where the reasoning fails, and say what would have to be true for [2] to follow.

**P3 (🔴)** *(Formal (a)–(b) · Exegetical (c).)* The payoffs of P1 again, with $\delta = 0.9$. Now retaliation is authorized and one-sided: a breach is followed by $n$ further periods in court, with the violator's tariff still in place and the victim's market open, then by $T = 3$ periods in which the victim alone has a tariff, then by free trade. A violator that answers the retaliation with a tariff of its own gets 5 that period and starts the three periods afresh.

(a) Write the condition for a breach to be deterred, and check that the violator would sit through the three periods.

(b) Find the longest delay $n$ the agreement can bear.

(c) The court now takes $n = 3$. A reformer says: "One more period of retaliation or one period less in court, it comes to the same thing." Test both reforms. Then, in 60 words or fewer, say why they differ.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) A breach gains $13 - 8 = 5$ now and costs $8 - 5 = 3$ in each of the next $T$ periods. So free trade holds if and only if

$$\delta + \delta^2 + \dots + \delta^T \ \ge\ \frac{5}{3} \approx 1.667 .$$

At $\delta = 0.7$ the running sums are $0.7$, $1.19$, $1.533$, $1.773$. The first to reach $1.667$ is **$T = 4$**.

(b) Not one period: the sum is then $\delta < 1 < 5/3$. With two periods, $\delta + \delta^2 \ge 5/3$ gives

$$\delta \ \ge\ \frac{-1 + \sqrt{1 + 20/3}}{2} \approx 0.884 ,$$

which is below 1. So the shortest cap that can work is **two periods**, for a government with $\delta \ge 0.884$ (0.88 or 0.89 passes).

**Must hit, strict:**

- The loss per period of retaliation is $8 - 5 = 3$. The victim's payoff of 1 plays no part when both sides have tariffs.

- The first period of retaliation is already discounted once.

- In (b), the reason one period fails: the sum cannot reach 1, let alone $5/3$, at any $\delta < 1$.

**Wrong turns:** starting the sum at 1, as if retaliation began in the period of the breach, which gives $T = 2$ in (a). Using the threshold $5/8$: it says only that *some* length works at $\delta = 0.7$, not which.

---

**P2** *(Exegetical)*

**Must hit, strict:**

- *Sentence [3] fails.* To a government that discounts, the date is part of the size. The gains come first, and each year's share of the bill arrives three years after the year of breach it answers. Even a full bill is worth only $\delta^3$ of the harm when the choice is made, so the condition is gain $\le \delta^3 \times$ harm.

- *The "so" in sentence [1] fails.* Equal in *level* does not mean the whole past harm is billed. Retaliation stops when the tariff is removed, so a violator that withdraws just before it starts pays nothing for the three years.

- *What [2] needs:* that the bill cover every period of the breach, past ones included, and that it arrive with no wait to discount (or that the gain be no more than the discounted bill).

**Wrong turns:** "The WTO cannot make anyone pay": nobody has to, since the partner raises its own tariff. "The violator will ignore the ruling": that is the point about sitting still, and the note does not rest on it. Calling either government dishonest.

**Model answer:** Sentence [3] is wrong because the bill is judged today. Three years of gains come first and the bill follows, so even full repayment is worth only $\delta^3$ of the harm. A breach pays whenever its gain lies above that, even if below the harm. Sentence [1] slips from "equal in level" to "repaid in full". Retaliation lasts only while the tariff does. If Itharne removes it the day before retaliation begins, three years of gains cost it nothing. For [2] to follow, the violator would have to be billed for the whole breach, including the past, with no delay that matters to it.

---

**P3** *(Formal (a)–(b) · Exegetical (c))*

(a) In each period of breach the violator gains $13 - 8 = 5$; in each period of retaliation it loses $8 - 1 = 7$. A breach is deterred if and only if

$$5\,(1 + \delta + \dots + \delta^n) \ \le\ 7\,(\delta^{n+1} + \delta^{n+2} + \delta^{n+3}) .$$

Sitting still pays 1 for three periods and 8 ever after, a discounted average of $1 + 7\delta^3$. Answering with a tariff pays 5 and restarts the clock, so sitting still needs $1 + 7\delta^3 \ge 5$, that is $\delta^3 \ge 4/7 \approx 0.571$. Here $0.9^3 = 0.729$, so it does.

(b)

| $n$ | gain | cost | deterred? |
|---|---|---|---|
| 1 | 9.5 | 15.37 | yes |
| 2 | 13.55 | 13.83 | yes, just |
| 3 | 17.20 | 12.45 | no |

The gain rises with $n$ and the cost falls, so the longest delay is **$n = 2$**.

(c) *One period less in court:* $n = 2$, $T = 3$. From (b), $13.55 \le 13.83$: free trade is restored. *One more period of retaliation:* $n = 3$, $T = 4$. The cost is $7(0.9^4 + 0.9^5 + 0.9^6 + 0.9^7) = 15.79$, still below the gain of $17.20$: it is not. (Five periods would do it, at $18.81$, and the violator would still sit through them, since $0.9^5 = 0.590 \ge 0.571$.)

**Must hit, strict (a)–(b):**

- The loss is measured from 8 down to 1, not down to 5: the violator's market is open during retaliation.

- The court's $n$ periods come on top of the period of the breach, so there are $n + 1$ periods of gain.

**Must hit, strict (c):**

- Both tests, with their verdicts: a shorter case restores free trade, a fourth period of retaliation does not.

- The extra period of retaliation comes last, so it is the most discounted of all. The shorter case removes a whole period of cheating *and* brings every period of retaliation forward.

**Wrong turns:** starting the clock in court, with only $n$ periods of gain and retaliation from period $n$ on, which makes a delay of 3 look bearable. In (c), comparing 7 with 5 and choosing the longer retaliation because it "bites harder": the 7 is worth only $7 \times 0.9^7 \approx 3.35$ by the time it comes.

**Model answer (c):** They differ in timing. An extra period of retaliation is added at the far end, where 7 is worth only 3.35 today. A shorter case works twice: it removes the last period of free cheating, worth 3.65, and brings all three periods of retaliation one period closer, adding 1.38. Only the second is enough.

</details>

## Flashback

**From Lesson [6.2](06-02-winnable-wars-selection-and-the-selectorate.md) (Winnable wars: selection and the selectorate):** *(Formal (a) · Exegetical (b).)* Invented Duncarrow and Ingtolia each meet 100 crises with other states. In each crisis the leader learns her chance $p$ of winning, then fights or declines (worth 0). For both, $p$ is spread evenly over $[0,1]$. To either leader victory is worth $V = 20$ and any war costs $c = 2$, whoever wins. Defeat costs a further $D$: 25 for Duncarrow's leader, who faces voters, and 10 for Ingtolia's, who need only please her generals.

(a) Find each leader's threshold. On average, how many wars does each start, and how many does each win and lose?

(b) One almanac counts victories and ranks Ingtolia first. Another takes the share of wars won and ranks Duncarrow first. What makes them disagree, and does either rank the two armies? 60 words or fewer.

<details>
<summary>Solution</summary>

(a) The [war threshold](../reference.md#war-threshold) is $p^* = \frac{D+c}{V+D}$. Above it $p$ is still spread evenly, so the average chance of winning a war she starts is $\frac{1+p^*}{2}$.

| | $p^*$ | Wars | Share won | Won | Lost |
|---|---|---|---|---|---|
| Duncarrow | $\frac{27}{45} = 0.6$ | 40 | 0.8 | 32 | 8 |
| Ingtolia | $\frac{12}{30} = 0.4$ | 60 | 0.7 | 42 | 18 |

**Must hit, strict (a):**

- Thresholds 0.6 and 0.4. The share won is the average of $p$ *above* the threshold, not the threshold itself.

**Must hit, strict (b):**

- The gap is 20 wars at odds between 0.4 and 0.6, which Ingtolia fights and Duncarrow declines. Half are won. Declining them costs Duncarrow 10 victories and raises its share.

- Neither ranks the armies. Both states draw their odds from the same spread, so the whole difference is choice, a [selection effect](../reference.md#selection-effect-in-crises).

**Wrong turns:** calling one almanac mistaken, when both count correctly; explaining the 80 percent by Duncarrow *trying harder*. That mechanism would raise $p$ itself, and here $p$ is the same for both.

**Model answer (b):** Ingtolia fights twenty wars at middling odds that Duncarrow declines. Half are victories, so they lift Ingtolia's count and lower its share. Neither table ranks the armies: both leaders face the same spread of odds, and only their standards differ. A better army would show in the odds themselves, across all crises, including those declined.

</details>

## Connections

- **Backward:** [6.3](06-03-two-level-games.md) asked which deals can be ratified; here the deal is signed, and the question is whether it is kept. The threat is [`grad-game-theory` 3.3](../../grad-game-theory/lessons/03-03-repeated-games-finite-infinite.md)'s trigger strategy, and its shortened form is the investment strike of [`institutions-and-development` 1.3](../../institutions-and-development/lessons/01-03-the-commitment-problem.md), now with its length and strength written down in advance.
- **Forward:** [6.5](06-05-escape-clauses-cooperation-under-noise.md) keeps this stage game and blurs it: when bad news can come without a breach, retaliation falls on the innocent ([imperfect monitoring](../reference.md#imperfect-monitoring)), and a priced [escape clause](../reference.md#escape-clause) can do better than a ban. [6.6](06-06-interdependence-and-conflict.md) asks what trade itself does to the chance of war.
- **Sideways:** [`international-relations` 3.1](../../international-relations/lessons/03-01-liberal-institutionalism.md) is the institutionalist case for this lesson in words, and [5.5](../../international-relations/lessons/05-05-the-imf-world-bank-and-wto-as-organizations.md) the organization that issues the licence. [`political-economy` 4.3](../../political-economy/lessons/04-03-lobbying-protection-for-sale.md) says where a government's taste for tariffs comes from. [5.6](05-06-economic-sanctions-as-coercive-bargaining.md) uses the same instrument, a cut in trade, to win a concession; here it protects a promise. A sovereign borrower weighs the same things, one gain now against a stream of losses, in [`economics-of-debt` 6.2](../../economics-of-debt/lessons/06-02-reputation-and-eaton-gersovitz.md). The payoffs come from supply and demand curves in [`international-economics` 3.3](../../international-economics/lessons/03-03-trade-wars-and-what-agreements-are-for.md), which stops where this lesson starts. Kings who lived for two generations on their neighbors' tribute are the subject of [`crusades` 6.1](../../crusades/lessons/06-01-the-cross-in-spain.md).
