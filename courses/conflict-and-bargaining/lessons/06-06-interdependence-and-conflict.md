# Conflict and Bargaining · Lesson 6.6: Interdependence and conflict

> ⏱ ~15 min · Module 6: Domestic politics and the international economy · Builds on: [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md), [1.2](01-02-private-information-and-the-risk-return-trade-off.md), [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md), [2.2](02-02-audience-costs.md), [5.6](05-06-economic-sanctions-as-coercive-bargaining.md), [6.5](06-05-escape-clauses-cooperation-under-noise.md), [`international-relations` 1.4](../../international-relations/lessons/01-04-1914-the-july-crisis-and-the-costly-war-puzzle.md), [3.3](../../international-relations/lessons/03-03-explaining-the-democratic-peace.md), [5.6](../../international-relations/lessons/05-06-sanctions-and-economic-coercion.md) · Unlocks: Boss problem 6 ([syllabus](../syllabus.md)); the course ends here

## Why this matters

Jubrenne and Vermelane (both invented) are each other's best customers, and both claim the seabed between them. War would empty order books on both shores, so commerce ought to keep the peace: the [commercial peace](../../international-relations/reference.md#commercial-peace), which [`international-relations` 3.3](../../international-relations/lessons/03-03-explaining-the-democratic-peace.md) follows from Montesquieu to Norman Angell. But war is *already* ruinous, and happens. What does one more cost add?

## The idea

There are two serious answers. *[Opportunity cost](../reference.md#opportunity-cost-of-war)*: trade is something more to lose, so states that trade fight less. *[Costly signalling](../reference.md#costly-signal-of-resolve)*: open markets let a state prove that it is serious without firing a shot. The first is about what war costs, the second about what each side knows.

[1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md) warns about the first: a cost explains the terms of a bargain, but the fight needs something more, such as hidden information. So we put trade into the model with costs known, then with a cost hidden, then ask what visible ties can signal and lopsided ties extort. The formulas are this course's reduced forms; the mechanisms are the named authors'.

## The model

**Players and timing.** Jubrenne demands a share $x$ of a stake worth 1, once. Vermelane accepts (also when indifferent) and keeps $1-x$, or fights.

**Payoffs.** Jubrenne wins a war with probability $p$. Fighting costs the two sides $c_A$ and $c_B$ and destroys trade worth $k$ to each, so war pays $p-c_A-k$ and $1-p-c_B-k$.

**Result 1 ([costs known](../reference.md#trade-widens-the-range)).** The [bargaining range](../reference.md#bargaining-range) is $[\,p - c_A - k,\ p + c_B + k\,]$, wider by $2k$. Jubrenne demands the top, $p + c_B + k$, and there is no war at any $k$. *In words:* when costs and odds are known, trade changes the price of peace and not the chance of it, and whoever faces the demand pays for what it could lose.

At $p=0.5$, $c_A=0.05$, $c_B=0.2$, trade worth 0.1 to each side stretches the range from $[0.45, 0.70]$ to $[0.35, 0.80]$.

**Information.** Now only Vermelane knows $c_B$; Jubrenne knows that it is uniform on $[0, C]$. This is [1.2](01-02-private-information-and-the-risk-return-trade-off.md)'s [risk-return trade-off](../reference.md#risk-return-trade-off) with trade in it. The [safe demand](../reference.md#safe-demand), which no type refuses, is $p + k$; let $y = x - p - k$ be the excess over it. Vermelane fights iff $c_B < y$. A slightly larger demand gains that much from every type that still accepts, a mass proportional to $C - y$, and loses $x-(p-c_A-k) = y+2k+c_A$ on the type that switches to war. Setting the two equal gives $y = (C-2k-c_A)/2$.

**Result 2 ([costs private](../reference.md#trade-and-war-risk)).**

$$\Pr(\text{war}) = \max\left(0,\ \frac{C - 2k - c_A}{2C}\right),$$

and until the risk is gone the best demand is $x^* = p + \frac{C - c_A}{2}$, whatever $k$ is. *In words:* trade makes the gamble dearer for Jubrenne and refusal dearer for Vermelane, and here all of that shows up as less war, none of it in the demand. (In 1.2's formula the demand depends on the *difference* between the two sides' costs, and both rise by $k$.)

**Comparative statics.** Give the sides different losses, $k_A$ and $k_B$. The risk depends only on their sum, while the demand moves by $(k_B - k_A)/2$. At $p=0.5$, $c_A=0.05$, $C=0.4$ the demand without trade is 0.675 and the risk 0.4375. If one side alone stands to lose 0.1, the risk falls to 0.3125 whichever it is, but the demand becomes 0.625 if it is Jubrenne and 0.725 if it is Vermelane. [Dependence invites larger demands](../reference.md#dependence-raises-demands).

**Trade as a signal.** A threat is evidence only if a leader who does not mean it would hesitate to make it ([2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md), [2.2](02-02-audience-costs.md)). Erik Gartzke, Quan Li and Charles Boehmer ("Investing in the Peace", *International Organization*, 2001) find such a price in economic ties. Jubrenne's leader is resolved with probability $q$; an unresolved one values a concession at $v$ and backs down if resisted, at no further cost; a resolved one fights, and prefers a concession to war by more than $v$. If she threatens, her markets fall at once by $\ell$ (not 2.2's $\ell$), a [sunk cost](../reference.md#sinking-costs). Vermelane gains 1 by resisting a bluffer and loses $c_B$, now known, in a war. Let $q c_B < 1 - q$, so that it resists a costless threat and war has probability $q$. For $\ell < v$ the equilibrium is [semi-separating](../reference.md#semi-separating-equilibrium), like 2.2's: bluffers threaten just often enough to keep Vermelane indifferent, and Vermelane concedes with probability $\ell/v$, which makes a bluff worth exactly its price.

**Result 3 ([the market signal](../reference.md#market-signal)).** War comes with probability $q(1 - \ell/v)$. Once $\ell > v$ nobody bluffs, and if the resolved leader will still pay $\ell$ there is no war. *In words:* a market that punishes threats makes those still made more believable. At $q=0.3$, $v=0.5$, $\ell=0.2$ the risk falls from 0.30 to 0.18. The key assumption: foreigners see the fall and read it as *her* cost.

**Trade as leverage.** [Lopsided dependence](../reference.md#asymmetric-dependence) is a weapon. Jubrenne can cut a flow worth $d_A$ a period to itself and $d_B$ to Vermelane, and demands $x$ a period for good; both discount at $\delta$. One period of cutting, if it then gets its way, repays Jubrenne iff $x \ge d_A\frac{1-\delta}{\delta}$. Vermelane yields iff $x \le d_B$. If another source costs $F$ once and leaves a dependence of $d'$, Vermelane builds it iff $x > d' + \frac{(1-\delta)F}{\delta}$. *In words:* leverage needs lopsided dependence, and using it hard teaches the other side to need you less. Henry Farrell and Abraham Newman's [weaponized interdependence](../reference.md#weaponized-interdependence) (*International Security*, 2019) is narrower: a state with authority over the *hub* of a network can watch what passes (the "panopticon effect") or shut others out (the "chokepoint effect").

**Where the model runs out.** *What $k$ is.* Goods that can be bought elsewhere are a small $k$, whatever the trade figure. *Fixed power.* [Preventive war](../reference.md#preventive-war) ([1.4](01-04-power-shifts-and-preventive-war.md)) survives among trading states; it only takes a bigger shift. *One actor.* Those who decide may not bear $k$ ([3.5](03-05-the-leaders-gamble.md)).

## The evidence

**P1.** War destroys trade that both sides value. *[empirical]* *In words:* $k$ is real.

**P2.** A challenger with more to lose gambles less, and a target with more to lose refuses less. *[theoretical]* *In words:* a dearer war, fewer gambles (Result 2).

**P3.** Pairs that trade more do not differ in some other way that also keeps the peace. *[identifying]* *In words:* no hidden third factor, and peace did not bring the trade.

**∴ C.** Trade lowers the risk of war.

| Study | Compared | Reported |
|---|---|---|
| Solomon Polachek, *Journal of Conflict Resolution*, 1980 | 30 countries over ten years, by trade | twice the trade, about 20 percent less *hostility* (events, not wars) |
| Katherine Barbieri, *Journal of Peace Research*, 1996 | pairs of states, 1870–1938, holding contiguity, democracy, relative power and alliance fixed | extensive ties, *more* militarized disputes; no detectable effect on war |
| Gartzke, Li and Boehmer, 2001 | neighbours and pairs with a major power, 1951–85 | open capital, fewer disputes; trade measures weak or insignificant |
| Philippe Martin, Thierry Mayer and Mathias Thoenig, *Review of Economic Studies*, 2008 | conflicts of 1950–2000, by trade with each other and with everyone | [trade between two states](../reference.md#bilateral-and-multilateral-trade) lowers the chance of escalation; openness to everyone raises it |

Each needs P3. Pairs that expect to fight may trade less to begin with, the problem the 2008 paper's [instruments](../../econometrics/reference.md#instrumental-variable) are aimed at. Critics (Gartzke's team included) suspect that Barbieri's measure of dependence drives her result. In the model, openness to all lowers $k$ for the pair: any one partner is missed less.

The usual test case is 1914. The western powers that fought were [closely tied by trade and credit](../../international-relations/reference.md#pre-1914-interdependence), and many read the war as the commercial peace's failure. Gartzke and Yonatan Lupu ("Trading on Preconceptions", *International Security*, 2012) answer that it began in Europe's *weakly* integrated east (in the model, where $k$ was small) and reached the integrated west through alliances; earlier crises among the highly interdependent powers had generally ended without bloodshed. That is one reading; `international-relations` 3.3 weighs Angell's own thesis.

**The rival denies P2.** Gartzke, Li and Boehmer accept the correlation and reject the mechanism. A known loss, they argue, is priced into the demand and normally leaves the risk alone; ties keep the peace by letting states signal, capital more than trade. James Morrow (*Journal of Peace Research*, 1999) adds that trade seen in advance makes the initiator warier but the target softer, which tempts the initiator: the net effect is indeterminate, unless trade adds to the signals available.

So does Result 2 contradict them? The two models set the demand differently. In theirs the challenger's demand rises by the whole of the target's loss, and the same types refuse as before. In ours Jubrenne maximizes its expected payoff and adds only half of Vermelane's loss, because a refusal now costs it more. Algebra cannot say which describes real challengers.

**The crux.** Whether losing trade changes the gamble a challenger takes, or only the price in the bargain, so that peace has to come from what ties let states *show* ([the dispute](../reference.md#commercial-peace-dispute)).

**What would move it.** Evidence on demands, not only on wars: if rivals ask more of a partner that depends on them, and crises are no rarer, P2 is embarrassed. Disputes in which markets fell sharply, beside equally costly ones whose losses no foreigner saw: if they end alike, signalling is embarrassed. Each side already claims the record. The 2001 paper says that signalling predicts fewer disputes among tied states and opportunity cost, properly modelled, does not; the 2008 paper, that opportunity cost predicts both its signs.

## Picture

![Two panels against the trade each side loses in a war, from 0 to 0.2. Left, costs known: the demand rises from 0.70 to 0.90 and the risk of war stays at zero. Right, costs private: the demand stays at 0.675 while the risk falls from 0.4375 to zero at 0.175, after which the demand starts to rise.](assets/06-06-fig1.svg)

Example 1's numbers, with $c_B = 0.2$ known on the left. There trade moves only the terms; on the right, only the risk, until none is left.

## Worked examples

**Example 1 (clean): trade on both sides.** $p = 0.5$, $c_A = 0.05$, $C = 0.4$.

| $k$ | Vermelane fights iff $c_B <$ | Risk of war | Demand |
|---|---|---|---|
| 0 | 0.175 | 0.4375 | 0.675 |
| 0.05 | 0.125 | 0.3125 | 0.675 |
| 0.10 | 0.075 | 0.1875 | 0.675 |

*Check the last row:* $y = (0.4-0.2-0.05)/2 = 0.075$, so the demand is $0.5 + 0.1 + 0.075 = 0.675$ and the risk $0.075/0.4$. The risk is gone at $k = 0.175$; beyond that Jubrenne makes the safe demand, $0.5 + k$.

**Example 2 (hard): more trade, more risk.** Now only Vermelane knows how much it depends on the trade. Take $p = 0.4$ and $c_A = 0.1$; Jubrenne itself loses no trade. Vermelane's total cost of war is uniform on $[0, 0.4]$ without trade and on $[0, 0.5]$ with it.

- *Without trade:* $y = (0.4-0.1)/2 = 0.15$. The demand is 0.55 and the risk $0.15/0.4 = 0.375$.
- *With trade:* $y = (0.5-0.1)/2 = 0.2$. The demand is 0.60 and the risk $0.2/0.5 = 0.40$.

The average Vermelane has *more* to lose, and war is likelier. Trade has added to [what Jubrenne does not know](../reference.md#uncertain-dependence), and it reaches for the larger prize. (Gartzke, Li and Boehmer's appendix makes a similar point.) Were that average loss (0.05) known, the risk would fall to $(0.4-0.05-0.1)/0.8 = 0.3125$. "Does trade pacify?" has no answer here until you say who can see the dependence.

## Watch out

- **You might think** a wider bargaining range means a lower chance of war, **but actually** with costs known there was no war to prevent, and when the width itself is hidden the risk can rise.
- **You might think** Polachek found 20 percent fewer *wars*, **but actually** he counted hostile events.
- **You might think** heavy trade is a hold over the partner, **but actually** a hold is worth only what the partner could not replace.

## One-liner

> With nothing hidden, trade moves the terms of peace and not its odds; with something hidden it can cut the risk, prove resolve or, if the dependence itself is hidden, raise the risk.

## Problems

**P1 (🟢)** *(Formal.)* Jubrenne demands a share $x$ of a stake worth 1, once. Vermelane accepts, also when indifferent, or fights. Jubrenne would win a war with probability $p = 0.55$, at a cost of $c_A = 0.04$. Vermelane's cost $c_B$ is uniform on $[0, 0.24]$; Vermelane knows it, and Jubrenne knows only the distribution.

(a) With no trade between them, find Jubrenne's best demand and the risk of war.

(b) Now a war would also destroy trade worth 0.05 to each side, as both know. Find both again.

(c) At what loss $k$ to each side does the risk vanish? What does Jubrenne demand at $k = 0.15$?

**P2 (🟡)** *(Exegetical; Diagnose.)* Jubrenne has drilled in the disputed seabed, and it also wants Vermelane to hand over a lighthouse. An invented, unsigned memo to its cabinet says of Vermelane:

> "[1] They would lose half their exports in a war, so they will not fight over the seabed. [2] When we closed our own stock exchange for a week and let the losses run, they understood that we meant it. [3] They buy all their fuel through our port, so they will also give way on the lighthouse."

In 120 words or fewer: for each sentence, name the mechanism from this lesson and one thing the sentence takes for granted.

**P3 (🔴)** *(Formal (a)–(b) · Exegetical (c).)* Jubrenne can cut off a fuel route. Each period of cutting costs Jubrenne 0.6 and Vermelane 3. Both discount at $\delta = 0.75$. Vermelane could build a new route at a one-time cost of 4, after which a cut would cost it only 0.5 a period. Jubrenne demands a payment of $x$ a period, for good, and threatens to cut the route if refused. The lesson's three conditions apply. When indifferent, Jubrenne carries out its threat, and Vermelane pays and does not build.

(a) What is the smallest demand worth threatening for? What is the largest Vermelane would yield to if no other route could be built?

(b) The new route can be built. What is the most Jubrenne can ask for without causing Vermelane to build it? Compare the present value of asking for that much for good with the present value of asking for 3. (Asked for 3, Vermelane pays once while it builds; from the next period on it can be made to pay 0.5 a period and no more.)

(c) In 60 words or fewer: why might a state with the strongest hold over another use it least?

<details>
<summary>Solutions</summary>

**P1** *(Formal.)*

Let $k$ be the trade each side loses. Vermelane compares $1 - x$ with $1 - p - c_B - k$, so it fights iff $c_B < y$, where $y = x - p - k$. Jubrenne maximizes

$$\left(1 - \frac{y}{C}\right)(p + k + y) + \frac{y}{C}\,(p - c_A - k).$$

The derivative is zero where $C - y = y + 2k + c_A$, so $y = \frac{C - 2k - c_A}{2}$ if that is positive, and $y = 0$ otherwise. The objective is concave in $y$, so this is the maximum.

(a) With $k = 0$: $y = (0.24 - 0.04)/2 = 0.10$. The demand is $0.55 + 0.10 = 0.65$ and the risk of war $0.10/0.24 = 5/12 \approx 0.417$.

(b) With $k = 0.05$: $y = (0.24 - 0.10 - 0.04)/2 = 0.05$. The demand is $0.55 + 0.05 + 0.05 = 0.65$, unchanged. The risk is $0.05/0.24 = 5/24 \approx 0.208$, exactly half.

(c) The risk vanishes when $C - 2k - c_A = 0$, that is at $k = 0.10$. At $k = 0.15$ Jubrenne makes the safe demand, $p + k = 0.70$.

**Must hit, strict:**

- War costs *Jubrenne* the trade too: its war payoff is $p - c_A - k$, which is where the 2 in $2k$ comes from.

- Below $k = 0.10$ trade moves the risk and not the demand; above it the demand rises one for one with $k$, as when costs are known.

**Wrong turns:** Using $c_A + k$ for Jubrenne and forgetting $k$ for Vermelane, which gives a demand of 0.625 in (b) and a risk of 0.3125. Leaving the demand at 0.65 in (c): there $y = 0$, and the formula for $x^*$ no longer applies.

---

**P2** *(Exegetical, strict.)*

**Must hit, strict:**

- [1] Opportunity cost. One assumption: that the loss is large *net* of the new buyers Vermelane could find; or that Jubrenne will not simply ask for more because of it, in which case the terms move and the risk need not; or that Jubrenne knows how large the loss is.

- [2] A costly signal, the market kind. One assumption: that Vermelane saw the losses; or that it read them as Jubrenne's own; or that a government that was bluffing would not have paid that price.

- [3] Leverage from lopsided dependence. One assumption: that no other port or supplier is worth building for a demand of this size; or that cutting the fuel costs Jubrenne less than the lighthouse is worth to it.

**Wrong turns:** Calling [2] an audience cost: that is paid only by a leader who backs down, while these losses are already sunk. Reading [3] as a claim about the cost of *war*: nobody fights in it, and the threat is to cut a flow. Answering whether the memo's advice is wise.

**Model answer:** [1] is opportunity cost: Vermelane has more to lose from war. It takes for granted that lost exports could not be sold elsewhere, and that Jubrenne will not raise its demand because of them. [2] is a costly signal: Jubrenne accepted a loss to show that it was serious. It takes for granted that Vermelane saw the loss, and that a bluffer would have found it too dear. [3] is leverage: dependence on one port gives Jubrenne something to threaten short of war. It takes for granted that Vermelane cannot cheaply arrange another route, and that cutting the fuel would hurt Jubrenne less than the lighthouse is worth.

---

**P3** *(Formal (a)–(b) · Exegetical (c).)*

(a) A period of cutting costs Jubrenne 0.6 now and brings $x$ in every later period, worth $\frac{\delta x}{1-\delta} = 3x$ today. So $3x \ge 0.6$, and the smallest demand worth threatening for is $x = 0.2$. With no other route Vermelane yields as long as paying costs no more than a cut: up to $x = 3$.

(b) Building costs 4 once and saves $x - 0.5$ in every later period, worth $3(x - 0.5)$ today. Vermelane builds iff $3(x - 0.5) > 4$, that is iff $x > 0.5 + \frac43 = \frac{11}{6} \approx 1.83$. So Jubrenne can ask for at most about **1.83**.

- Asking for $\frac{11}{6}$ for good is worth $\frac{11/6}{1 - 0.75} = \frac{22}{3} \approx 7.33$.

- Asking for 3 brings 3 once and then 0.5 a period: $3 + 3 \times 0.5 = 4.5$.

The smaller demand is worth far more. (Once the route is built, 0.5 is still a credible demand, since it exceeds 0.2.)

**Must hit, strict (c):**

- The hold is worth having as a threat, and each large demand pays for the way round it.

- Afterwards the dependence that is left is the small one: here a hold worth 0.5 a period, not 3.

**Wrong turns:** In (b), stopping at 3 because Vermelane yields to it: it does, once, while it builds. In (a), discounting as if the first payment arrived in the same period as the cut, which gives $4x \ge 0.6$. In (c), explaining restraint by goodwill or by the cost of cutting alone.

**Model answer (c):** Because the hold works as a threat, and using it hard pays the other side to escape. Demands up to 1.83 leave Vermelane dependent for good. A demand for 3 makes a new route worth building, and once it exists Jubrenne can extract only 0.5 a period. Restraint keeps the lever.

</details>

## Flashback

**From Lesson [6.4](06-04-trade-agreements-as-repeated-games.md) (Trade agreements as repeated games):** *(Formal (a) · Exegetical (b).)* Invented Caldrith and Hestwarra can sign one of two trade agreements. Per period, tariffs on both sides give each 3. Otherwise:

| Agreement | Both keep it | One breaks it: breaker, victim |
|---|---|---|
| Shallow | 6 each | 9, 1 |
| Deep | 9 each | 17, 0 |

Choices are simultaneous, seen at the end of the period, and repeated for ever, with $\delta = 0.7$. After a breach come $T$ periods of tariffs on both sides, then the agreement resumes; a new breach starts them afresh. An indifferent government keeps its word.

(a) The treaty caps retaliation at $T = 2$. Which agreements hold? For any that does not, find the shortest cap that would do.

(b) Hestwarra's negotiator says: "The deep agreement gives each of us more to lose, so it is the easier promise to keep." What is right in this, and what does it leave out? Two sentences.

<details>
<summary>Solution</summary>

(a) Under [capped retaliation](../reference.md#capped-retaliation) an agreement holds if and only if $\delta + \dots + \delta^T$ reaches the [punishment ratio](../reference.md#punishment-ratio), the gain from a breach over the loss per period of retaliation. At $\delta = 0.7$ the sum is $1.19$ for $T = 2$ and $1.533$ for $T = 3$.

- *Shallow:* $\frac{9-6}{6-3} = 1 \le 1.19$. It holds.

- *Deep:* $\frac{17-9}{9-3} = \frac43 \approx 1.333 > 1.19$. It fails. Three periods would do, since $1.533 \ge 1.333$.

**Must hit, strict (a):**

- Ratios $1$ and $\frac43$, each set against $1.19$; the deep agreement needs $T = 3$.

- The first period of retaliation is already discounted once.

**Must hit, strict (b):**

- Right: a period of retaliation costs 6 under the deep agreement and 3 under the shallow one.

- Left out: the gain from a breach grows faster, from 3 to 8. The *ratio* decides, and it has risen.

**Wrong turns:** starting the sum at 1 ($1 + 0.7 = 1.7$), which makes both agreements look safe; noting that both would survive endless retaliation (they need $\delta \ge \frac12$ and $\delta \ge \frac47$) and stopping there, which shows only that *some* cap works; using the victim's payoff, which plays no part when both sides have tariffs.

**Model answer (b):** It is right that each period of retaliation would cost twice as much under the deep agreement, 6 against 3. It leaves out that a breach also gains more, 8 against 3, so the temptation has grown faster than the penalty and the deep agreement needs the longer cap.

</details>

## Connections

- **Backward:** the range is [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md)'s and the gamble [1.2](01-02-private-information-and-the-risk-return-trade-off.md)'s, with trade added to the costs of war. The market signal is [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md)'s sunk cost in [2.2](02-02-audience-costs.md)'s kind of equilibrium. Leverage is [5.6](05-06-economic-sanctions-as-coercive-bargaining.md)'s sanctions seen from the side of the dependence that makes them bite. [6.4](06-04-trade-agreements-as-repeated-games.md) and [6.5](06-05-escape-clauses-cooperation-under-noise.md) asked how trade is kept open; this lesson asked what it does once it is.
- **Forward:** Boss problem 6(d) in the [syllabus](../syllabus.md) asks for your own argument about interdependence and war. How to question a premise like P3, by asking who chose the treatment and what they knew, is [`empirical-political-economy` 1.2](../../empirical-political-economy/lessons/01-02-why-political-treatments-are-never-assigned.md)'s subject, though that course leaves conflict data aside.
- **Sideways:** [`international-relations` 3.3](../../international-relations/lessons/03-03-explaining-the-democratic-peace.md) has Angell and the commercial peace in words, [1.4](../../international-relations/lessons/01-04-1914-the-july-crisis-and-the-costly-war-puzzle.md) the July Crisis, and [5.6](../../international-relations/lessons/05-06-sanctions-and-economic-coercion.md) hubs and chokepoints. [`history-of-political-thought` 5.1](../../history-of-political-thought/lessons/05-01-montesquieu-the-spirit-of-the-laws.md) has Montesquieu's gentle commerce. In [`economics-of-debt` 6.3](../../economics-of-debt/lessons/06-03-bulow-rogoff-and-sanctions.md) a threat to trade does another job: it makes a sovereign's promise to repay believable. Premise P3 is the assumption that [`econometrics` 3.4](../../econometrics/lessons/03-04-omitted-variable-bias.md) teaches you to distrust: that nothing left out moves with both trade and peace.

## Closing the course

The course began with a puzzle: a war burns part of what the two sides could have divided, so why fight? Module 1 gave three answers: something is hidden, a promise will be undone by a shift in power, or (this one is disputed) the stake cannot be shared. Module 2 asked how a state makes its word believable and what that costs, and Module 3 how fighting itself carries information, and why some wars go on after there is nothing left to learn. Module 4 found the same problems inside one state, where neither side can safely be the first to hand over its guns; Module 5 in the company of rivals, allies and targets whose aims cannot be seen; and Module 6 opened the state up, to its opposition, its coalition, its legislature and its trade. One idea kept returning: a cost explains the *terms* of a bargain, and it takes hidden information or a promise nobody can keep to explain the *fight* ([1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md), [1.4](01-04-power-shifts-and-preventive-war.md), [4.2](04-02-settling-civil-wars-disarmament-and-guarantees.md), and this lesson). None of this says whether a war is just or a threat permissible; those questions are argued in [`catholic-social-teaching` 5.3](../../catholic-social-teaching/lessons/05-03-war-and-peace.md) and [5.4](../../catholic-social-teaching/lessons/05-04-deterrence-and-the-challenge-to-just-war.md), with double effect in [`ethics` 3.2](../../ethics/lessons/03-02-the-doctrine-of-double-effect.md). And four questions stay open on purpose: whether indivisible stakes are a separate cause of war ([1.6](01-06-indivisible-stakes-and-war-as-a-commitment-problem.md)), whether audience costs exist ([2.5](02-05-do-audience-costs-exist.md)), what, if anything, explains the peace between democracies ([6.1](06-01-the-democratic-peace-formally-what-an-opposition-reveals.md), [6.2](06-02-winnable-wars-selection-and-the-selectorate.md)), and whether trade pacifies.
