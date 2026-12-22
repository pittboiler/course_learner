# Conflict and Bargaining · Lesson 3.3: Holding out against an unknown opponent

> ⏱ ~15 min · Module 3: Fighting and ending wars · Builds on: [3.1](03-01-fighting-as-information.md), [3.2](03-02-the-war-of-attrition.md), [`grad-game-theory` 4.1](../../grad-game-theory/lessons/04-01-bayesian-games-bayes-nash.md), [`grad-game-theory` 4.3](../../grad-game-theory/lessons/04-03-revenue-equivalence-theorem.md) · Unlocks: [3.4](03-04-why-wars-go-on-when-both-sides-agree-about-the-odds.md), [3.5](03-05-the-leaders-gamble.md)

## Why this matters

When the war began, ministers in Delphorin, an invented state, told each other that Radovinth would give up within weeks. Three months in, Radovinth is still there. What should they make of that? In [3.2](03-02-the-war-of-attrition.md)'s war, nothing: the clock had no memory, and the third month said no more than the first. But suppose Delphorin never knew what the prize was worth to Radovinth. Then every month Radovinth stays says that it is not one of the opponents who would have left by now.

## The idea

Each side knows its own stake, and only the range in which the other's lies. A side with little at stake leaves early; a side with much holds on. So staying is evidence of caring, and nobody can fake it cheaply, because it is a [sunk cost](../reference.md#sinking-costs) paid by the day.

Two things follow. Less is wasted than in 3.2: a side with little at stake goes early, and the prize ends up with the side that values it more. And the longer the war has lasted, the longer it should be expected to last. In [3.1](03-01-fighting-as-information.md) battles revealed strength, and beliefs [converged](../reference.md#convergence-of-expectations) until a deal was in reach. Here time reveals determination, and beliefs harden.

## The model

This is a [war of attrition](../reference.md#war-of-attrition) with [private stakes](../reference.md#private-stake-attrition). Biologists had it early: D. T. Bishop, C. Cannings and John Maynard Smith, "The War of Attrition with Random Rewards" (*Journal of Theoretical Biology*, 1978). The formulas below are worked out here for one simple distribution.

**Players and timing.** As in 3.2: two sides, continuous time, no discounting. While both stay, each pays $c$ per unit of time. When one quits, the other takes the prize and both stop paying. (Ties will have probability zero.)

**Information.** The prize is worth something different to each side. The two stakes are drawn independently from the uniform distribution on $[0, \bar V]$; each side sees only its own. Everything else is common knowledge. This is a Bayesian game ([`grad-game-theory` 4.1](../../grad-game-theory/lessons/04-01-bayesian-games-bayes-nash.md)) in which a side's *type* is its stake, not its strength as in 3.1.

**Payoffs.** In a war that lasts $T$, the side that quits nets $-cT$ and the side that stays nets its stake minus $cT$.

A strategy is now a whole schedule: a quitting time $t(v)$ for each stake $v$ a side might have. We look for the symmetric equilibrium, in which both sides use the same schedule and it rises with $v$.

**Solving it.** Take a side with stake $v$ at the moment it is about to go. One more instant $dt$ costs it $c\,dt$, and wins it $v$ if the other side leaves in that instant. The other is still there, so its stake is above $v$. Given that, the chance that it lies in the next sliver $dv$ is $dv/(\bar V - v)$, and that sliver takes $dt = t'(v)\,dv$ to leave. The [marginal condition](../reference.md#marginal-condition-for-quitting) sets the cost equal to the gain:

$$c\,t'(v) = v \cdot \frac{1}{\bar V - v}, \qquad t(0) = 0 .$$

**Result (the [quitting schedule](../reference.md#quit-time-uniform)).** Integrating,

$$t(v) = \frac{1}{c}\left[\bar V \ln\frac{\bar V}{\bar V - v} - v\right].$$

*In words:* patience rises with the stake, slowly at first and without bound near the top. With $\bar V = c = 1$ it is $t(v) = -v - \ln(1-v)$: 0.19 for a stake of 0.5, 1.40 for a stake of 0.9.

No side gains by leaving at another time. At $t(y)$ the next instant is just worth its price to a stake of $y$; to a larger stake it is worth more, to a smaller one less. So each stake stays exactly until its own time.

**The shortcut.** The game is an [auction in disguise](../reference.md#attrition-as-an-auction). The bid is the time you will hold out, the higher bid wins, and both sides pay the *lower* one. By [revenue equivalence](../../grad-game-theory/reference.md#revenue-equivalence-and-the-envelope-characterization) ([`grad-game-theory` 4.3](../../grad-game-theory/lessons/04-03-revenue-equivalence-theorem.md)), expected payments depend only on who wins and on a side with no stake netting nothing. A stake of $v$ wins with probability $v/\bar V$, so it expects to pay $v^2/(2\bar V)$ and to net the same. In that lesson's sealed all-pay auction each side pays its *own* bid, and the expected payment is identical.

**Second result ([waste is partial](../reference.md#partial-dissipation)).** Averaged over stakes, each side pays $\bar V/6$. Together they spend $\bar V/3$, so the war lasts $\bar V/(6c)$ on average. That $\bar V/3$ is the average of the smaller stake, and the winner's stake, the larger, averages $2\bar V/3$ ([order statistics](../../grad-game-theory/reference.md#order-statistics-you-need-for-auctions)). *In words:* on average the war burns as much as the prize was worth to the loser, half of what it is worth to the winner. In 3.2's main equilibrium it burned [all of it](../reference.md#dissipation-in-expectation): the two sides knew each other too well for either to come out ahead.

**Third result ([the end recedes](../reference.md#the-end-recedes)).** Suppose both are still in at time $t(w)$, when every stake below $w$ would have gone. Each side now [believes](../reference.md#staying-as-evidence) that the other's stake is uniform on $[w, \bar V]$. The other's [quit rate](../reference.md#quit-rate) at that moment is $c/w$: 3.2's formula, with the stake of the side just about to go in place of a known prize. It falls as the war lasts, because $w$ rises. And to an onlooker who knows neither stake, the expected *remaining* length is

$$\frac1c\int_w^{\bar V}\left(\frac{\bar V - x}{\bar V - w}\right)^2 \frac{x}{\bar V - x}\,dx \;=\; \frac{\bar V + 2w}{6c} .$$

The square is the chance that both stakes exceed $x$; the fraction beside it, over $c$, is the time that stakes near $x$ take to leave. The answer rises from $\bar V/(6c)$ at the start towards $\bar V/(2c)$. (A side itself can say more, since it knows its own date.) *In words:* each week survived is news that both sides are determined. In 3.2 this number never moved. Yet nobody has made a mistake, and nobody changes a plan: the schedule was drawn up on day one with this news allowed for.

**Comparative statics.** Double the daily cost and every quitting time halves, but $v^2/(2\bar V)$ does not contain $c$. Dearer wars are [shorter, not cheaper](../reference.md#pitfall-dearer-is-shorter-not-cheaper). Double $\bar V$ and lengths and spending both double.

**Where the model runs out.** Two assumptions do the work: every stake has a price at which it leaves, and both sides settle on the symmetric schedule. As in 3.2, that is [one equilibrium among several](../reference.md#attrition-equilibrium-selection): one side may leave at once, whatever its stake, because it expects the other never to.

Suppose instead that with a small probability $\theta$ the other side really would [never leave](../reference.md#never-quit-types). Then the last ordinary side goes by a *finite* date, and whoever remains is known to be of the other kind (Example 2). The idea is in Drew Fudenberg and Jean Tirole's study of firms with private costs ("A Theory of Exit in Duopoly", *Econometrica*, 1986): each firm grows more pessimistic as its rival stays, and the chance of a rival who would never go is what leaves a single equilibrium. It need not favour the side that cares more. In David Myatt's analysis ("Instant Exit from the Asymmetric War of Attrition", Oxford working paper, 2005), when the two sides' stakes come from different ranges and the chance of never leaving is vanishingly small, the side *believed* to care less leaves at once, even if its true stake is the larger.

The evidence is a [puzzle, not a test](../reference.md#falling-end-rate-puzzle). Of the 95 interstate wars of 1816–2007 in the Correlates of War list (v4.0, lengths computed from its dates), 52 had ended within six months. Of the 43 left, 14 outlasted two years, and of those 5 outlasted five. As a share ending per half-year, that is 55 percent, then about 31, then about 16. A falling rate is what this lesson predicts. It is also what a list mixing short wars and long ones would show if nobody in them learned anything (Problem 3).

## Picture

![Expected time still to run, plotted against the time a war has already lasted, with the highest stake and the cost both equal to 1. With private stakes the curve starts at 0.167 and climbs, steeply at first, through 0.333 when 0.193 has passed, to 0.467 when 1.40 has passed. A flat dashed line at 0.167 shows a war of lesson 3.2 with the same expected length at the start.](assets/03-03-fig1.svg)

With private stakes, the longer the war has lasted, the more of it is still to come; with 3.2's memoryless clocks, the end is always equally far away.

## Worked examples

**Example 1 (clean): Delphorin and Radovinth.** Stakes are uniform on $[0, 10]$, and the war costs each side 1 a month. Delphorin's stake is 6, Radovinth's 8.

- *Schedules:* $t(6) = 10\ln 2.5 - 6 \approx 3.16$ and $t(8) = 10\ln 5 - 8 \approx 8.09$ months.
- *Outcome:* Delphorin leaves after 3.16 months. Each has paid 3.16, and Radovinth nets $8 - 3.16 = 4.84$. It was ready to stay for 8.09 months and never had to show it.
- *Before the war* Delphorin expected to win with probability 0.6, to pay $36/20 = 1.8$ and to net 1.8. It lost 3.16 instead. That is bad luck, not a bad plan.
- *All such wars, on average:* 1.67 months, a joint cost of 3.33, and a winner's stake of 6.67.
- *What staying teaches:* just before Delphorin goes, it knows that Radovinth's stake is uniform on $[6, 10]$, and that Radovinth's quit rate has fallen to $1/6$ a month, from 1 a month when stakes near 1 were leaving. To an onlooker, a war still going then has $(10 + 12)/6 \approx 3.67$ months to run, against 1.67 at the start.

**Example 2 (hard): an opponent who may never leave.** Take $\bar V = c = 1$, but let each side be, with probability $\theta = 0.1$, one that stays for ever, whatever the cost. Otherwise its stake is uniform on $[0,1]$ as before. Write $k = 1 - \theta = 0.9$.

When stakes below $v$ have gone, the other side is still in with probability $1 - kv$, so the chance that it is in the next sliver is $k\,dv/(1 - kv)$. The marginal condition becomes $t'(v) = kv/(1-kv)$, and

$$t(v) = -v - \frac{\ln(1 - kv)}{k} .$$

- *A last date.* The highest ordinary stake leaves at $t(1) = -1 + \ln(10)/0.9 \approx 1.56$. Without the stubborn type there was no last date.
- *Ordinary sides leave sooner.* A stake of 0.9 now goes at 0.95, not 1.40: some of the opponents it was waiting out will never go.
- *Beliefs.* The chance that the other side is the stubborn type is $\theta/(1 - kw)$ once stakes below $w$ have gone: 0.10 at the start, 0.18 at $w = 0.5$, 0.53 at $w = 0.9$, and 1 after the last date.

**Where it stops.** With probability $\theta^2 = 0.01$ both sides are stubborn, and the model says that the war never ends. That is a gap in the model, not a claim about the world: by then each side knows exactly whom it faces, and the only moves it has are to stay or to go. A *settlement* is not a move in this game. Why two sides with nothing left to learn might still fail to reach one is [3.4](03-04-why-wars-go-on-when-both-sides-agree-about-the-odds.md)'s question.

## Watch out

- **You might think** a war that has gone on this long must be nearly over, but actually, in this model, the wars between sides that care little are the ones that have ended. What survives is a pair of determined sides.
- **You might think** the news that your opponent is determined should make you leave sooner, but actually your quitting time already allows for it. You planned for the case in which it is still there.
- **You might think** raising the cost of a war reduces what is spent on it, but actually it shortens the war and leaves expected spending where it was.
- **You might think** the side that wins was the stronger, but actually nothing here measures strength. It cared more.

## One-liner

> When neither side knows what the prize is worth to the other, staying is the evidence, so the war wastes less than one between open books, and every week it survives puts its expected end further off.

## Problems

In P1 and P2, two sides fight a war of attrition: when one quits, the other takes the prize and both stop paying. There is no discounting, and ties have probability zero.

**P1 (🟢)** *(Formal.)* Each side knows only its own stake; both stakes were drawn independently from the uniform distribution on $[0, 20]$, and both sides know that. While both stay, each pays 2 a month. The true stakes are 10 and 15. In the symmetric equilibrium:

(a) find the quitting time for a stake $v$, and say when the war ends, who wins, and what each side nets;

(b) before the war began, what did the side with stake 10 expect to pay, and to net?

**P2 (🟡)** *(Formal.)* Change the distribution. Each stake is now drawn independently from the exponential distribution with mean 1 (density $e^{-v}$ for $v \ge 0$), and each side pays 1 per unit of time. Again take the symmetric equilibrium in which a side with no stake leaves at once.

(a) Use the marginal condition to find $t(v)$.

(b) Find the opponent's quit rate when the war has lasted a time $t$. Then say in one sentence what is exponentially distributed here, and what was in [3.2](03-02-the-war-of-attrition.md).

(c) On average the two sides together spend $\tfrac12$, and the winner's stake averages $\tfrac32$. Check the first figure from your $t(v)$. What share of the winner's stake is burned, against one half in the uniform case? (The smaller of two such stakes is exponential with mean $\tfrac12$, so its square averages $\tfrac12$.)

**P3 (🔴)** *(Formal (a) · Exegetical (b).)* An **invented** report by the analyst Gildenhall:

> In our list, 63 percent of wars end in their first year, but only 48 percent of the survivors end in their second. The longer they fight, the more determined each side finds the other to be.

(a) Suppose that half the wars on a list end at a constant rate of 2 a year and the other half at a constant rate of $\tfrac12$ a year, and that nobody in either kind learns anything. Find the share of all wars that end in year one, the share of the survivors that end in year two, and the share of the slow kind among the survivors of year one.

(b) In 120 words or fewer: what does (a) do to Gildenhall's inference, and what evidence would separate the two readings?

<details>
<summary>Solutions</summary>

**P1** *(Formal.)*

(a) The marginal condition is $2\,t'(v) = \dfrac{v}{20 - v}$ with $t(0) = 0$, so

$$t(v) = \frac12\left[20\ln\frac{20}{20 - v} - v\right].$$

- $t(10) = 10\ln 2 - 5 \approx 1.93$ months.
- $t(15) = 10\ln 4 - 7.5 \approx 6.36$ months.

The war ends when the first side leaves, after 1.93 months, and the side with stake 15 wins. Each has paid $2 \times 1.93 \approx 3.86$. The loser nets $-3.86$; the winner nets $15 - 3.86 \approx 11.14$.

(b) It wins if the other's stake is below 10, which has probability $\tfrac12$. By revenue equivalence it expects to pay

$$\frac{v^2}{2\bar V} = \frac{100}{40} = 2.5, \qquad\text{and to net}\qquad \tfrac12(10) - 2.5 = 2.5 .$$

**Must hit, strict:**

- The war ends at the *smaller* quitting time, and both sides' bills stop there.

- The cost of 2 enters twice: it halves the schedule, and it multiplies the time to give the bill.

- (b) is an average over opponents, fixed before the war. It does not contain the cost per month, and it is not what this side ends up paying.

**Wrong turns:** charging the winner for 6.36 months, which it was ready to pay but never did; using $c$ in $t(v)$ and then forgetting it in the bill, which gives 1.93 instead of 3.86.

---

**P2** *(Formal.)*

(a) Given that the other side is still in, its stake is above $v$. The chance that it lies in the next sliver $dv$ is

$$\frac{e^{-v}\,dv}{e^{-v}} = dv ,$$

whatever $v$ is: this is [memorylessness](../../prob-stat-refresher/reference.md#memorylessness), of the *stake*. Setting cost equal to gain, $t'(v)\,dv = v\,dv$. With $t(0) = 0$,

$$t(v) = \frac{v^2}{2}.$$

(b) In a time $dt = t'(v)\,dv = v\,dv$ the other side leaves with probability $dv$, so its quit rate is $1/v$. At time $t$ the stake about to leave is $v = \sqrt{2t}$, so the rate is

$$\frac{1}{\sqrt{2t}},$$

which falls as the war lasts. Here the *stakes* are exponential and the quitting times are not; in 3.2 the *quitting times* were exponential, and so the rate was constant.

(c) The war ends at $t(m) = m^2/2$, where $m$ is the smaller stake. Since $m^2$ averages $\tfrac12$, the war lasts $\tfrac14$ on average, and two sides paying 1 each spend $2 \times \tfrac14 = \tfrac12$. The share burned is $\tfrac12 \big/ \tfrac32 = \tfrac13$, less than the uniform case's one half.

**Must hit, strict:**

- The chance that a stake above $v$ lies in the next $dv$ is $dv$, not $e^{-v}\,dv$: the calculation is conditional on the other side's still being there.

- The quit rate is the chance per unit of *time*, so the $dv$ must be divided by $t'(v)\,dv$.

- The rate falls even though the stakes are memoryless.

- One third, and a duration of $\tfrac14$ behind it.

**Wrong turns:** concluding "exponential, so constant rate"; forgetting that both sides pay, which gives $\tfrac14$ for the total.

---

**P3** *(Formal (a) · Exegetical (b).)*

(a) The share still going after $s$ years is $S(s) = \tfrac12 e^{-2s} + \tfrac12 e^{-s/2}$.

- $S(1) = \tfrac12(0.1353) + \tfrac12(0.6065) \approx 0.3709$, so 62.9 percent end in year one.
- $S(2) = \tfrac12(0.0183) + \tfrac12(0.3679) \approx 0.1931$. Of the survivors, a share $1 - 0.1931/0.3709 \approx 0.479$ ends in year two.
- Slow wars among the survivors of year one: $\tfrac12(0.6065)/0.3709 \approx 0.818$, up from one half.

**Must hit, strict (a):**

- 0.629, 0.479 and 0.818.

- The second share is taken over the survivors, not over all wars on the list.

**Must hit, strict (b):**

- The mixture reproduces Gildenhall's two figures with no learning at all, so the figures cannot show that learning took place. The survivors are a [selected sample](../../econometrics/lessons/05-04-censoring-truncation-sample-selection.md): about four in five are of the slow kind.

- Nor do they show that learning is absent. Both readings predict a falling rate.

- A test has to look inside wars, or compare wars that are alike in whatever makes some long. For instance: as a given war lasts, do the two sides' own forecasts, offers or war aims change, and does the other's staying move them?

**Wrong turns:** calling the report's figures wrong (they are the very shares in (a), rounded); concluding that no one in these wars learned anything; asking for a longer list, which would only measure the same falling rate more precisely.

**Model answer (b):** The figures are right and settle nothing. A list mixing quick wars with slow ones gives the same 63 and 48 percent with nobody learning: the quick wars drop out, and after a year about four survivors in five are slow. What changed is the list, not anyone's mind. Learning would also produce a falling rate, so it is not ruled out. To tell them apart, look inside wars. If the sides are finding each other determined, their private forecasts, offers or aims should shift as the same war goes on, and because the other is still there. If the list is only a mixture, those forecasts should stay put, and slow wars should look slow from the first month.

</details>

## Flashback

**From Lesson [3.1](03-01-fighting-as-information.md) (Fighting as information):** *(Formal (a)–(b) · Exegetical (c).)* Invented Garlisk knows whether its army is strong; Caldovia gives "strong" probability $\tfrac13$. A strong Garlisk wins any battle with probability 0.9 and a fight to the finish with 0.7; a weak one, 0.6 and 0.4. The finish would cost Garlisk 0.05 and Caldovia 0.15. Both know all these numbers. After the battles Caldovia makes one final offer of a share of a stake worth 1. Garlisk accepts (also when indifferent) or fights to the finish.

(a) Garlisk wins three battles. Find Caldovia's belief, and its offer if the battles stop there.

(b) Garlisk loses a fourth. Find the belief, the offer and the chance of a fight to the finish.

(c) Garlisk's staff: "Three victories in four. Caldovia must think us stronger than on the first day." What is wrong? Two sentences.

<details>
<summary>Solution</summary>

The offers worth considering are $0.7 - 0.05 = 0.65$ (generous) and $0.4 - 0.05 = 0.35$ (tough). The line is $q^* = \dfrac{0.3}{0.3 + 0.2} = 0.6$.

(a) A victory multiplies the odds by $0.9/0.6 = \frac32$. From $\frac12$ they go to $\frac12 \times \frac{27}{8} = \frac{27}{16}$, so $q' = \frac{27}{43} \approx 0.628 > 0.6$. The offer is **0.65**.

(b) A defeat multiplies the odds by $0.1/0.4 = \frac14$. They fall to $\frac{27}{64}$, so $q' = \frac{27}{91} \approx 0.297$. The offer is **0.35**. A strong Garlisk refuses it, so the fight to the finish comes with probability 0.297, as Caldovia sees it.

**Must hit, strict (a)–(b):**

- The [likelihood ratio](../reference.md#battle-likelihood-ratio) of a defeat is $\frac{1 - b_S}{1 - b_W} = \frac14$, not $\frac23$.

- One defeat carries the belief back across the line, and the generous offer is gone.

**Must hit, strict (c):**

- The belief is now *below* the prior: $0.297 < \frac13$.

- The tally is not what counts. The question is how much likelier each result is from a strong army than from a weak one, and here one defeat outweighs three victories: $\frac{27}{8} \times \frac14 = \frac{27}{32} < 1$.

**Wrong turns:** cancelling the defeat against one victory, which works only when the two factors are reciprocals, as in 3.1's Example 1; blaming the *order* of the results, which never matters.

**Model answer (c):** A strong army would lose only one battle in ten and a weak one four in ten, so a single defeat tells against Garlisk by more than three victories tell for it. Caldovia now thinks Garlisk *less* likely to be strong than at the start: 0.297, against 0.333.

</details>

## Connections

- **Backward:** [3.2](03-02-the-war-of-attrition.md) had the same game with the stakes in the open. There each side left at random to keep the other willing to stay; here nobody randomizes, and the uncertainty is about who the opponent is. [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md)'s sunk cost was paid once, up front; here it is paid by the day, and a side signals more simply by staying longer.
- **Forward:** [3.4](03-04-why-wars-go-on-when-both-sides-agree-about-the-odds.md) puts settlement back among the moves and asks why a war might continue when nothing is left to learn. [3.5](03-05-the-leaders-gamble.md) asks whose stake $v$ is: the country's, or that of the leader who decides. [4.4](04-04-terrorism-as-costly-signalling.md) uses "attrition" for something else, a strategy of threatening future costs.
- **Sideways:** the war of attrition is the pay-the-loser's-bid cousin of the all-pay auction in [`grad-game-theory` 4.3](../../grad-game-theory/lessons/04-03-revenue-equivalence-theorem.md), and [`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md) treats the raffle version, in which the bigger spender is likelier to win but not certain to. Alberto Alesina and Allan Drazen ("Why Are Stabilizations Delayed?", *American Economic Review*, 1991) treat a budget crisis as a war of attrition, in which groups wait for each other to accept the larger share of a tax. The falling rate of Problem 3 is the sorting that [`econometrics` 5.4](../../econometrics/lessons/05-04-censoring-truncation-sample-selection.md) warns about, with time as the filter.
