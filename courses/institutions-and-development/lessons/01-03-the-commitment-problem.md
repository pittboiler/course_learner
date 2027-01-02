# Institutions & Development · Lesson 1.3: The commitment problem

> ⏱ ~15 min · Module 1: Institutions as a cause · Builds on: [1.2](01-02-the-predatory-state-rulers-bandits-and-property-rights.md), [`grad-game-theory` 3.3](../../grad-game-theory/lessons/03-03-repeated-games-finite-infinite.md), [`political-economy` 5.3](../../political-economy/lessons/05-03-the-meltzer-richard-model.md), [`public-economics` 6.2](../../public-economics/lessons/06-02-chamley-judd-and-the-exploding-wedge.md), [`history-of-debt` 3.2](../../history-of-debt/lessons/03-02-did-1688-make-britain-creditworthy.md) · Unlocks: [1.4](01-04-colonial-origins-and-the-argument-about-it.md), [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md), [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md)

## Why this matters

In spring the ruler of Dovrenhal, an invented country, promises to tax the harvest at four tenths. The farmers believe him and plant. By autumn the barns hold 5.4 units of grain, and the promise entitles him to 2.16 of them. The ploughing and sowing are over, so if he takes all 5.4, this harvest will not be one sack smaller. Every farmer could have worked that out in spring. This lesson asks what farmers who do work it out will plant, and what can change their answer.

## The idea

[1.2](01-02-the-predatory-state-rulers-bandits-and-property-rights.md) let the ruler announce a tax rate and then held him to it. Remove the second half. Before producers invest, a high tax costs him, because they invest less. Once their effort is sunk (spent, and not recoverable) the same tax costs him nothing. So the low rate that was his best plan in spring is not his best move in autumn. That is [time inconsistency](../reference.md#time-inconsistency), the general problem in Finn Kydland and Edward Prescott's "Rules Rather than Discretion: The Inconsistency of Optimal Plans" (*Journal of Political Economy*, 1977), taught in [`grad-macro` 6.2](../../grad-macro/lessons/06-02-policy-rules-taylor-principle.md). Producers foresee it, and he ends up with nothing. This is the [commitment problem](../reference.md#commitment-problem): someone who would gain from being believed cannot bind his own future self.

It does not take a villain. Sibling courses find the same problem in a well-meaning planner (the [capital levy](../../public-economics/reference.md#capital-levy), the [inflation bias](../../grad-macro/reference.md#time-inconsistency-and-inflation-bias), [debt relief](../../economics-of-debt/reference.md#time-inconsistency-of-relief)), between a buyer and a seller ([hold-up](../../game-theory-refresher/lessons/02-02-subgame-perfection-commitment.md)), and in a democracy: in [`political-economy` 5.3](../../political-economy/lessons/05-03-the-meltzer-richard-model.md)'s Example 2, a majority that cannot bind itself votes to expropriate work already done. What is new here is an agent who keeps the revenue. The loss from not being believed is his own, so he has a reason to want his hands tied.

An [announcement](../reference.md#announcement-vs-commitment) is not a commitment. It becomes one only if something makes breaking it impossible or unprofitable. The model takes the two remedies in turn. ([`game-theory-refresher`](../../game-theory-refresher/reference.md#commitment)'s "commitment" gives up an option to move a rival; this one restrains one's own later self.)

## The model

**Players and timing.** A ruler faces a continuum (mass 1) of identical producers: [1.2](01-02-the-predatory-state-rulers-bandits-and-property-rights.md)'s economy without the spending on order, so productivity is a fixed $A > 0$. Each producer chooses effort $x \ge 0$ and produces $Ax$. The ruler taxes output at a rate $t \in [0,1]$. There are two orders of play:

- *Commitment:* the ruler fixes $t$; producers choose effort; output is taxed at $t$.
- *No commitment:* producers choose effort; the ruler picks $t$; output is taxed at $t$.

**Information.** Everything is common knowledge, including what the ruler will want once effort is sunk.

**Payoffs.** A producer gets $(1-t)Ax - x^2/2$. The ruler gets revenue $tAX$, where $X$ is aggregate effort. Each producer is too small to move $X$, so she takes the rate she expects as given.

**The benchmark.** Under commitment a producer sets $(1-t)A - x = 0$, so $x(t) = A(1-t)$ and revenue is

$$R(t) = A^2\,t(1-t).$$

This is the hump of [`political-economy` 5.3](../../political-economy/reference.md#laffer-curve), with its peak at $t = 1/2$ ([`public-economics`](../../public-economics/reference.md#revenue-maximizing-rate)'s revenue-maximizing rate at an elasticity of 1). The ruler announces the peak rate and collects $A^2/4$.

**Result 1 ([holdup](../reference.md#holdup-with-sunk-investment)).** Without commitment the only equilibrium outcome is $t = 1$ and $x = 0$, with zero revenue, output and surplus. *In words:* a ruler who cannot promise not to take everything is left with nothing to take.

Work backward. For any effort $X > 0$ already sunk, revenue $tAX$ rises in $t$ and nothing pulls the other way, so he takes $t = 1$. Producers expect that, and their best effort is $A(1-1) = 0$. Announcing a low rate changes nothing, because it alters neither what he *can* do in autumn nor what he will *want* to do. A remedy has to alter one or the other.

**Result 2 ([a constraint that binds ex post](../reference.md#constraint-binding-ex-post)).** Suppose a rule the ruler cannot change caps the rate at $\bar t \in (0,1)$, and still holds after effort is sunk. Then he sets $t = \bar t$, producers choose $x = A(1-\bar t)$, and he collects $A^2\,\bar t(1-\bar t) > 0$. *In words:* [tying his hands](../reference.md#tying-hands) makes him richer, because now there is something to tax.

So does he want a constitution? Against no commitment, any cap in $(0,1)$ is a gain. But his revenue under a cap is the hump $R(\bar t)$: he would write the cap at his own revenue peak, and he loses from any other, tighter or looser. Total surplus, $A^2(1-\bar t^2)/2$, rises all the way as the cap tightens (revenue buys nothing here; [1.2](01-02-the-predatory-state-rulers-bandits-and-property-rights.md)'s order would need some). Below his peak, then, each further tightening makes the country richer and him poorer. He welcomes a constitution, and resists one tighter than his own.

**Result 3 ([reputation](../reference.md#reputation-as-a-repeated-game)).** Now play the no-commitment game every period, forever, with the ruler discounting at $\delta \in (0,1)$ per period. Producers use a grim trigger. As long as he has never taxed above a tolerated rate $\hat t$, they choose $x(\hat t)$. After any period in which he has, they expect $t = 1$ and choose zero effort from the next period on, forever: an [investment strike](../reference.md#investment-strike). In the letters of [`grad-game-theory` 3.3](../../grad-game-theory/reference.md#repeated-games-discounting-algebra-and-the-cooperation-threshold), his payoffs per period are

- cooperation $c = \hat t A\,x(\hat t)$, the promised tax;
- temptation $T = A\,x(\hat t)$, since a ruler who breaks the promise may as well take everything;
- punishment $p = 0$, from next period on.

The promise is kept if and only if $\delta \ge (T-c)/(T-p)$, which gives the [ruler's critical discount factor](../reference.md#critical-discount-factor-for-a-ruler)

$$\delta^*(\hat t) = \frac{(1-\hat t)\,A\,x(\hat t)}{A\,x(\hat t)} = 1 - \hat t .$$

*In words:* a promise to leave producers a share $1-\hat t$ is believed only if the ruler weighs next period at least that heavily against this one.

The threat is [credible](../reference.md#credible-punishment): the strike is Result 1's equilibrium repeated, and a producer who expects $t = 1$ does best by staying idle. And since no punishment can push him below zero, none supports $\hat t$ at a lower $\delta$. The sovereign borrower of [`economics-of-debt` 6.2](../../economics-of-debt/reference.md#critical-discount-factor) faces the same inequality: that lesson writes $\beta$ for $\delta$, with $G = T-c$ and $I = c-p$.

**Comparative statics.**

- *Lower taxes need more patience.* A lower $\hat t$ leaves a larger share of the harvest to grab and pays a smaller share for restraint, so $\delta^*$ rises one for one as $\hat t$ falls. A ruler with patience $\delta$ can be believed only about rates of $1-\delta$ and above: nobody trusts a low tax from a ruler in a hurry.
- *Insecurity works like impatience.* $\delta$ also carries the chance that he is still ruling next period, which is why [1.2](01-02-the-predatory-state-rulers-bandits-and-property-rights.md)'s short-lived ruler confiscates. If his last period is known, reputation unravels from the end.
- *Productivity drops out.* A larger $A$ scales the temptation and the loss alike.
- *A shorter strike needs more patience.* If producers return after $L$ periods, the condition becomes $\delta + \dots + \delta^L \ge (1-\hat t)/\hat t$ (Example 2).

**Where the model runs out.** Result 3 assumes that tomorrow's ruler is today's, and that producers share one belief about what counts as a breach and what follows it. Nobody has to be organized to strike, since each stays idle in her own interest; but if some read the seizure as a one-off emergency levy, or all accept his offer to start afresh, the punishment shrinks. (Where punishing costs the punisher, it is [`political-economy` 3.2](../../political-economy/lessons/03-02-olsons-logic-of-collective-action.md)'s collective-action problem.) Nor does the model pick the belief: confiscation in every period is also an equilibrium, at every $\delta$ ([folk theorems](../../grad-game-theory/reference.md#folk-theorems-which-threat-which-equilibrium-concept)).

Result 2 assumes an enforcer who can hold the cap *after* effort is sunk. The model does not say who that is, or what restrains them. Douglass North and Barry Weingast ("Constitutions and Commitment", *Journal of Economic History*, 1989) argue that the winners of 1688 in England built institutions that did this job, so that the government could credibly commit to upholding property rights. Critics (Clark; Sussman and Yafeh; Stasavage) dispute when lenders came to believe it, or whether the rules or the coalition in Parliament did the work; [`history-of-debt` 3.2](../../history-of-debt/lessons/03-02-did-1688-make-britain-creditworthy.md) sets out both sides. The model shows what an enforcer would achieve, not that England had one.

## The order of moves

```mermaid
flowchart LR
  A0["COMMITMENT"] --- A1["Ruler fixes the rate"] --> A2["Producers invest"] --> A3["Harvest taxed<br/>at the fixed rate"]
  B0["NO COMMITMENT"] --- B1["Producers invest"] --> B2["Ruler picks the rate<br/>and takes everything"] --> B3["Foreseen, so<br/>nothing is planted"]
  C0["REPEATED, with<br/>no commitment"] --- C1["Producers invest"] --> C2["Ruler picks the rate"] -->|takes more| C3["Strike from the<br/>next period on"]
  C2 -->|keeps the promise| C1
```

*Between the first two lanes only the order changes; the third keeps the bad order and adds a tomorrow.*

## Worked examples

**Example 1 (clean): Dovrenhal at $A = 3$.** Now $x(t) = 3(1-t)$ and $R(t) = 9t(1-t)$.

| Regime | Tax | Effort | Ruler's revenue | Producer surplus | Total surplus |
|---|---|---|---|---|---|
| No tax, for reference | 0 | 3 | 0 | 4.5 | 4.5 |
| Commitment | 0.5 | 1.5 | 2.25 | 1.125 | 3.375 |
| No commitment | 1 | 0 | 0 | 0 | 0 |
| Cap of 0.3, binding ex post | 0.3 | 2.1 | 1.89 | 2.205 | 4.095 |
| Cap of 0.6, binding ex post | 0.6 | 1.2 | 2.16 | 0.72 | 2.88 |

*Check the 0.3 row:* output is $3 \times 2.1 = 6.3$, the ruler takes $0.3 \times 6.3 = 1.89$, and a producer nets $0.7 \times 6.3 - 2.1^2/2 = 2.205$.

- *Does the cap of 0.3 cost him?* Against no commitment he gains 1.89; against commitment at his own rate he loses 0.36.
- *Which cap would he sign?* Of the two, 0.6, which pays him 2.16. The country as a whole does better by 1.215 under 0.3.
- *Can reputation hold the opening's promise, $\hat t = 0.4$?* Effort is 1.8 and output 5.4. Keeping the promise pays 2.16 every season; breaking it pays 5.4 once and nothing after. So $\delta^* = (5.4 - 2.16)/5.4 = 0.6$. At exactly 0.6 he is indifferent: $2.16/(1 - 0.6) = 5.4$.

**Example 2 (hard): a strike that ends.** Farmers have to eat. Suppose that after a breach they stay idle for $L$ seasons and then trust him with 0.4 again. Breaking the promise gains $5.4 - 2.16 = 3.24$ now and costs 2.16 in each strike season, so it is kept if and only if

$$\delta + \delta^2 + \dots + \delta^L \ \ge\ \frac{3.24}{2.16} = 1.5 .$$

- $L = 1$ would need $\delta \ge 1.5$. No ruler is patient enough.
- $L = 2$ needs $\delta \ge (\sqrt 7 - 1)/2 \approx 0.823$.
- $L = 3$ needs $\delta \ge 0.691$; a permanent strike, $0.6$.

Here the model stops. It says how patient he must be for each strike, not which strike he faces: for a patient ruler, the two-season strike, the permanent one and never planting at all are all equilibria. After a breach, moreover, everyone would gain by starting again at once, and if he expects that, the threat is empty. What is missing is a theory of the punisher. One candidate is a standing body of the people he could expropriate, the [parliament of creditors](../reference.md#parliament-of-creditors) of [`economics-of-debt` 6.3](../../economics-of-debt/lessons/06-03-bulow-rogoff-and-sanctions.md), which replaces a scattered strike with a veto.

## Watch out

- **You might think** a commitment is a solemn enough announcement, but actually solemnity stops nobody. Ask who stops him, or what he loses, on the day the harvest is in.
- **You might think** a ruler must lose by being bound, but actually an unbound ruler whom nobody trusts collects nothing. A cap is a loss only against a better arrangement he already has.
- **You might think** any punishment you can describe will restrain him, but actually the punishers must want to carry it out. Zero effort passes here only because robbed producers expect a rate of 1.

## One-liner

> Once effort is sunk a ruler who can take everything will, so nobody produces unless someone else can stop him, or he values the next period at least as much as the share he has promised to leave.

## Problems

**P1 (🟢)** *(Formal.)* Dovrenhal again: output $3x$, effort cost $x^2/2$, effort sunk before the ruler picks the rate, and the game repeated forever. This time farmers tolerate rates up to $\hat t = 0.3$. After any breach they choose zero effort from the next season on. A ruler who breaks the promise takes the whole of that season's harvest.

(a) Find the smallest $\delta$ that sustains $\hat t = 0.3$ when the strike is permanent.

(b) Suppose instead that the strike lasts two seasons, after which farmers trust him with 0.3 again. Show that no $\delta < 1$ sustains the rate.

(c) Find, to two decimals, the smallest $\delta$ that sustains it when the strike lasts three seasons.

**P2 (🟡)** *(Exegetical.)* An invented note to investors, signed by an analyst named Jaskovy, on the invented country of Galdreth:

> "Galdreth's new government has announced that the royalty on all new mines will stay at 10 percent for twenty years. With the announcement on the record, the political risk to a 30-year investment is now negligible."

In 150 words or fewer: which of this lesson's results describes the investor's position, which assumption is the note's conclusion resting on, and what would have to be true of Galdreth for the conclusion to follow? Give two different routes.

**P3 (🔴)** *(Formal (a)–(b) · Exegetical (c).)* Dovrenhal's farmers dig cellars. From now on the ruler can take at most three quarters of any harvest, however hard he tries; rates of $3/4$ or below are collected in full. Output is still $3x$, effort cost $x^2/2$, and effort is sunk before he picks the rate.

(a) Suppose the season is played once, without commitment. Find the tax rate, effort, revenue and producer surplus.

(b) Now it is repeated forever. Farmers tolerate $\hat t = 0.4$; after any breach, every later season is played as in (a). Find the smallest $\delta$ that sustains $0.4$.

(c) Without cellars the answer to (b) was 0.6. In 100 words or fewer: why does being able to hide part of the harvest *raise* the patience that reputation needs, and why can the farmers not simply threaten zero effort forever, as before?

<details>
<summary>Solutions</summary>

**P1** *(Formal.)*

(a) Effort is $x = 3(1 - 0.3) = 2.1$ and output 6.3. Per season, keeping the promise pays $c = 0.3 \times 6.3 = 1.89$; breaking it pays $T = 6.3$ once; the strike pays $p = 0$. So

$$\delta^* = \frac{6.3 - 1.89}{6.3 - 0} = \frac{4.41}{6.3} = 0.7 = 1 - \hat t .$$

(b) Breaking the promise gains $4.41$ now and costs $1.89$ in each of the next two seasons, so it is deterred if and only if

$$\delta + \delta^2 \ \ge\ \frac{4.41}{1.89} = \frac{7}{3} .$$

For $\delta < 1$ the left side is below 2, and $7/3 > 2$. No such $\delta$ exists.

(c) Now $\delta + \delta^2 + \delta^3 \ge 7/3$ is needed. The left side rises in $\delta$. At $0.87$ it is $2.285$, too small; at $0.88$ it is $2.336$, enough. The root is $\delta^* \approx 0.8795$, so **0.88**.

In general a strike of $L$ seasons can work only if $L\hat t > 1 - \hat t$, that is $\hat t > 1/(L+1)$. For $L = 2$ that means rates above one third, and 0.3 falls just short.

**Must hit, strict:**

- The temptation is the whole of the *sunk* harvest, 6.3, not the harvest farmers would grow if they expected a rate of 1.
- The strike starts next season, so its first cost is discounted once.

**Wrong turns:** Counting the season of the breach as a strike season, which gives $1 + \delta + \delta^2 \ge 7/3$ and about 0.76 in (c). Treating the two-season strike as "almost permanent" because the ruler is patient: more patience cannot help once the total undiscounted loss, $2 \times 1.89 = 3.78$, is below the gain of 4.41.

---

**P2** *(Exegetical.)*

**Must hit, strict:**

- The result: holdup (Result 1). A mine is sunk once dug, and the royalty is chosen, and can be changed, afterwards.
- The assumption: that the announcement binds the government after the investment is sunk. The note reasons in the commitment order of moves; the investor lives in the no-commitment one.
- Route one, a constraint that binds ex post (Result 2): someone the government cannot overrule holds the royalty at 10 percent once the mine is built.
- Route two, reputation (Result 3): the government expects to be in power long enough, and values later investment enough, and later investors would see a breach and stay away.

**Accept also:** The announcement covers twenty years and the investment thirty. In this lesson's economy reputation would need $\delta \ge 1 - 0.1 = 0.9$, so a low royalty is the hardest kind to support that way.

**Wrong turns:** Calling the government dishonest: the problem arises even if the announcement was sincere. Proposing a more solemn or more public promise as the remedy. Publicity can help route two, by making a breach easy to recognize, but only if somebody then acts on it.

**Model answer:** The investor faces holdup. Once the mine is dug its cost is sunk, and a government free to choose the royalty then gains by raising it, whatever it said before. The note's conclusion rests on the assumption that the announcement binds the government after the investment is made, which an announcement alone does not do. Two things could make the conclusion follow. First, a constraint that holds ex post: a body the government cannot overrule or replace enforces the 10 percent after the mine is built. Second, reputation: the government expects to stay in office and wants later mines enough that losing them outweighs one seizure, and later investors would notice a breach and stay away. The note offers evidence of neither. It also covers only twenty of the thirty years.

---

**P3** *(Formal (a)–(b) · Exegetical (c).)*

(a) Once effort is sunk revenue rises in $t$, so the ruler takes the most he can: $t = 3/4$. Farmers foresee it and choose $x = 3(1 - 3/4) = 0.75$. Output is $2.25$, revenue is $0.75 \times 2.25 = 1.6875$, and producer surplus is $0.25 \times 2.25 - 0.75^2/2 = 0.28125$.

(b) At $\hat t = 0.4$ effort is 1.8 and output 5.4. Per season:

- cooperation pays $c = 0.4 \times 5.4 = 2.16$;
- the breach pays $T = 0.75 \times 5.4 = 4.05$;
- every later season pays $p = 1.6875$, from (a).

$$\delta^* = \frac{T - c}{T - p} = \frac{4.05 - 2.16}{4.05 - 1.6875} = \frac{1.89}{2.3625} = 0.8 .$$

Check at $\delta = 0.8$: keeping the promise is worth $2.16/0.2 = 10.8$; breaking it is worth $4.05 + 0.8 \times 1.6875/0.2 = 10.8$. (In general $\delta^* = (1 - \hat t)/t_{dev}$, where $t_{dev}$ is the most he can take. With $t_{dev} = 1$ this is the lesson's formula.)

**Must hit, strict (c):**

- Two effects, compared: the breach gains less (1.89 instead of 3.24), but the punishment costs much less (0.4725 a season instead of 2.16), because the ruler still collects 1.6875 a season after trust is gone.
- Zero effort is no longer credible: a farmer who expects a rate of $3/4$ keeps a quarter of her output, so her best effort is 0.75, not 0. The strike was believable only while she expected to lose everything.

**Wrong turns:** Pairing the smaller breach with a zero punishment, which gives $1.89/4.05 \approx 0.47$ and the opposite conclusion. Saying that cellars protect farmers and so must make cooperation easier: they protect farmers from the worst outcome, and the fear of the worst outcome was what held the ruler back.

**Model answer (c):** Cellars shrink the ruler's gain from a breach, from 3.24 to 1.89. They shrink its cost far more, from 2.16 a season to 0.4725, because he can still collect 1.6875 a season from farmers who no longer trust him. The temptation is now worth four seasons of punishment, not one and a half, so he must be more patient. Zero effort forever is an empty threat: a farmer who expects to keep a quarter of her harvest does best with effort 0.75, so when the time came each would plant, whatever they had all said.

</details>

## Flashback

**From Lesson [1.1](01-01-what-an-institution-is-and-the-deep-determinants-claim.md) (What an institution is, and the deep-determinants claim):** *(Exegetical.)* In invented Garnavel, districts near the sea trade more, because carriage is cheap there; they got land courts first, because the surveyors came by ship; and they are richer. Two invented studies use one variable, distance from the sea. Study T concludes that trade makes a district rich, Study C that secure title does.

(a) What must each study assume about distance? One line each.

(b) One port silts up: its trade and income fall, its court works as before. Later, courts open in inland districts drawn by lot: incomes there rise, trade does not change. At face value, whose assumption does each fact break? One line each.

(c) An invented editor: "The lottery proves Study C's estimate right." Correct this in 60 words or fewer.

<details>
<summary>Solution</summary>

**Must hit, strict (a):**

- Study T: distance reaches income only through trade.

- Study C: distance reaches income only through the courts.

**Must hit, strict (b):**

- The port breaks Study C's: income moved while the court stood still, so trade is a second route from distance to income.

- The lottery breaks Study T's: income moved while trade stood still, so courts are a second route.

**Must hit, strict (c):**

- The lottery supports C's *conclusion*, that title raises income: the rules changed, and neither wealth nor location chose where.

- It does not support C's *estimate*, which credits courts with everything distance does, trade's part included, and so is too large.

**Wrong turns:** in (b), matching each fact to the study it seems to favour (the port "supports T"). It does favour T's conclusion, but the question is whose [exclusion restriction](../reference.md#exclusion-restriction) fails. In (c), concluding that trade does not matter: the port says it does.

**Model answer (c):** The lottery shows that courts raise income, which is Study C's conclusion. It does not rescue the estimate. Districts near the sea also trade more, and the port shows that trade raises income by itself, so Study C credits courts with trade's share as well. Its figure is too large. Comparing drawn with undrawn districts would give a cleaner one.

</details>

## Connections

- **Backward:** [1.2](01-02-the-predatory-state-rulers-bandits-and-property-rights.md) solved the problem of a ruler who is held to his announcement; this lesson drops that assumption. The trigger strategy is [`grad-game-theory` 3.3](../../grad-game-theory/lessons/03-03-repeated-games-finite-infinite.md)'s, and [`political-economy` 5.3](../../political-economy/lessons/05-03-the-meltzer-richard-model.md)'s Example 2 is the democratic twin, with a majority in the ruler's place.
- **Forward:** [1.4](01-04-colonial-origins-and-the-argument-about-it.md) asks whether protection against expropriation can be shown to cause prosperity. [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md) gives an elite the same problem with citizens who can revolt, and a different remedy. [3.2](03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md) turns to a ruler whose promises to his own allies no court can enforce, the difficulty [`comparative-politics` 3.6](../../comparative-politics/lessons/03-06-how-dictators-survive-coercion-and-the-palace.md) describes. [4.3](04-03-judges-guilds-and-registries-what-legal-capacity-adds.md) models an organized punisher, the merchant guild. [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md) asks why bad institutions survive.
- **Sideways:** Sovereign debt is this lesson with a foreign lender in the producer's place: [`economics-of-debt` 6.2](../../economics-of-debt/lessons/06-02-reputation-and-eaton-gersovitz.md) has the reputation result, and [6.3](../../economics-of-debt/lessons/06-03-bulow-rogoff-and-sanctions.md) shows the threat failing for a borrower who can still save abroad. Between states the same logic makes a rising power unable to promise restraint: [`conflict-and-bargaining`](../../conflict-and-bargaining/syllabus.md) [1.4](../../conflict-and-bargaining/lessons/01-04-power-shifts-and-preventive-war.md), with civil war in its 4.1–4.2. Delegating the choice to someone who does not share the temptation is a further device, as in [central bank independence](../../political-institutions/reference.md#central-bank-independence). An army that had promised to pay for far more men than came is the subject of [`crusades` 5.4](../../crusades/lessons/05-04-the-contract.md).
