# Conflict and Bargaining · Lesson 3.1: Fighting as information

> ⏱ ~15 min · Module 3: Fighting and ending wars · Builds on: [1.2](01-02-private-information-and-the-risk-return-trade-off.md), [1.3](01-03-incentives-to-misrepresent.md), [`philosophical-method` 2.4](../../philosophical-method/lessons/02-04-weighing-evidence-in-odds-form.md), [`prob-stat-refresher` 1.2](../../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md) · Unlocks: [3.2](03-02-the-war-of-attrition.md), [3.4](03-04-why-wars-go-on-when-both-sides-agree-about-the-odds.md), [6.2](06-02-winnable-wars-selection-and-the-selectorate.md)

## Why this matters

The army of invented Plavendia has lost another battle for the province of Ashmerrin. It still has its capital, its treasury and most of its regiments. Yet within a week its envoys offer the enemy twice the share they had offered all year. Real conflicts, too, mostly stop without a victor: of 72 interstate episodes that ended in 1946–2023, only 21 ended in victory for either side (UCDP Conflict Termination Dataset, v4-2024). So what did Plavendia lose in that battle that made it change its terms?

## The idea

One answer: an opinion. [1.3](01-03-incentives-to-misrepresent.md) left a side that knows it is strong unable to say so, because a weak one [would say the same](../reference.md#cheap-talk-in-a-crisis). A battle can say it. A weak army cannot win as often as a strong one, however much its government would like to pretend. So each result moves the other side's estimate, the estimate moves the offer, and the war can end when the offer reaches what the side with the secret will take.

On this view [fighting is part of the bargaining](../reference.md#war-as-bargaining-process), not what happens after bargaining has failed. R. Harrison Wagner ("Bargaining and War", *American Journal of Political Science*, 2000) starts from the premise that nearly all wars end by agreement, not because one side can no longer fight. The thought is older: Clausewitz called war "a continuation of political commerce, a carrying out of the same by other means" (*On War*, Book I, ch. I, in Graham's translation, Maude's revised edition).

## The model

Module 1 treated war as one costly lottery. Now put battles before the lottery. This is the course's own teaching version: the mechanism belongs to the authors named below, the formulas do not.

**Players and timing.** Chisendra (A) and Plavendia (B) dispute a stake worth 1; A's share is $x$.

1. Nature makes A *strong* with probability $q$ and *weak* otherwise. A learns which; B does not. (In 1.2, $q$ was the chance that *B* was resolved.)
2. They fight $n$ battles. Both see every result.
3. B makes one final offer $x$.
4. A accepts (also when indifferent), or refuses, and they fight to the finish.

**Information.** Everything except A's type is common knowledge. Given the type, battles are independent. [A battle is not the war](../reference.md#pitfall-battle-chance-and-war-chance), so each has its own letter:

| Chance that A wins | if strong | if weak |
|---|---|---|
| one battle | $b_S$ | $b_W < b_S$ |
| the fight to the finish | $p_S$ | $p_W < p_S$ |

**Payoffs.** A deal pays A $x$ and B $1-x$. In a fight to the finish the winner takes the stake, and the sides pay $c_A$ and $c_B$, once. (Assume $c_A \le p_W$.) The battles cost something too, but by step 3 that is spent whatever happens next, so it drops out.

Three simplifications: battles inform but change nobody's strength; their number is given, not chosen; and only B makes an offer, once.

**Step 1: the belief.** By the [odds rule](../../philosophical-method/reference.md#the-odds-rule), evidence multiplies the odds by its [likelihood ratio](../reference.md#battle-likelihood-ratio). A victory multiplies the odds that A is strong by $b_S/b_W$, which is above 1; a defeat multiplies them by $(1-b_S)/(1-b_W)$, which is below 1. After $k$ victories in $n$ battles, B's belief $q'$ satisfies

$$\frac{q'}{1-q'} = \frac{q}{1-q}\left(\frac{b_S}{b_W}\right)^{k}\left(\frac{1-b_S}{1-b_W}\right)^{n-k}.$$

Only the count matters, not the order. And a battle is evidence, not proof: weak armies win some too.

**Step 2: the offer.** This is 1.2's [two-type problem](../reference.md#two-type-demand-cutoff) with the letters exchanged: B makes the offer, A holds the secret, and the secret is about [power](../reference.md#private-information-about-power). A strong A accepts any $x \ge p_S - c_A$, a weak one any $x \ge p_W - c_A$. So only two offers make sense: the *generous* $p_S - c_A$, which both types take, and the *tough* $p_W - c_A$, which the strong type refuses. Going from generous to tough saves B $p_S - p_W$ if A is weak, and wastes $c_A + c_B$ on a fight if A is strong. Generous is better when

$$(1-q')(p_S - p_W) < q'(c_A + c_B).$$

**Result 1 ([the belief that moves the offer](../reference.md#belief-that-moves-the-offer)).** B makes the generous offer if

$$q' > q^* = \frac{p_S - p_W}{p_S - p_W + c_A + c_B},$$

and the tough one if $q' < q^*$, in which case the fight to the finish comes with probability $q'$. *In words:* battles do not wear B down, they persuade it; and its terms do not drift with the news but jump, when its belief crosses a line. (At exactly $q^*$, B is indifferent.)

**Comparative statics.**

- *Costs.* Dearer fighting, for either side, lowers $q^*$: B needs less convincing.
- *[The lead needed](../reference.md#lead-needed-to-persuade).* If $q < q^*$, an unbroken run of victories persuades B once its length exceeds $\ln\!\big(\tfrac{q^*/(1-q^*)}{q/(1-q)}\big)\big/\ln\tfrac{b_S}{b_W}$. Battles that strong and weak armies win almost equally often teach little, so it takes many.
- *Risk.* Below the line, the risk of the final fight is $q'$ itself. So A's victories make that fight *more* likely until one of them carries $q'$ over the line. As in [1.2](01-02-private-information-and-the-risk-return-trade-off.md), the danger peaks just short of the switch.

**When both sides are guessing.** Now drop the secret. Nobody, A included, knows whether A is strong, and the two staffs start from different estimates, $q_A > q_B$, that it is. This is an assumption, [different priors](../reference.md#different-priors). Alastair Smith and Allan Stam ("Bargaining and the Nature of War", *Journal of Conflict Resolution*, 2004) build a model of war on it; others object that it leaves the disagreement itself unexplained.

Every battle multiplies both staffs' odds by the same factor, so [the ratio of their odds never changes](../reference.md#constant-odds-ratio). What shrinks in the end is the *gap* between the two probabilities, because enough battles push both towards 1 (if A is strong) or 0 (if it is weak). Put it into 1.3's [optimism condition](../reference.md#mutual-optimism):

**Result 2 ([convergence](../reference.md#convergence-of-expectations)).** After any number of battles, a division that both sides accept exists if and only if

$$(q_A' - q_B')(p_S - p_W) \le c_A + c_B,$$

and with enough battles this is almost certain to hold. *In words:* the sides need not come to agree. They need only disagree by less than the rest of the war would cost them.

On this view a war stops being useful once it has little left to teach, perhaps long before anyone is disarmed. Branislav Slantchev ("The Principle of Convergence in Wartime Negotiations", *American Political Science Review*, 2003) shows this in a richer model, where both sides also make offers as they fight. News comes from [two sources](../reference.md#battlefield-and-offers-as-news): battles, which nobody can fake, and offers, which can be made for effect. In his equilibrium the offers teach more than the battles do, and the war ends before military victory, without either side having to expect defeat. Darren Filson and Suzanne Werner ("A Bargaining Model of War and Peace", *American Journal of Political Science*, 2002) combine the two as well. Robert Powell ("Bargaining and Learning While Fighting", same journal, 2004) separates [two doubts](../reference.md#learning-about-power-or-cost). Doubt about the other side's *costs* can be settled by a quick series of offers, with little fighting; doubt about its *power* takes battles.

**Where the model runs out.** The assumption doing the work is that strength is fixed, and that the only thing in doubt is a fact battles reveal.

- If battles also use up armies or take ground, a victory changes $p$ itself, not only beliefs about it.
- If B can offer again and again, refusals teach as well.
- Once nothing is left to learn, the model says the war is over. What to make of wars that are not is [3.4](03-04-why-wars-go-on-when-both-sides-agree-about-the-odds.md)'s subject.

Alex Weisiger ("Learning from the Battlefield", *International Organization*, 2016) finds settlement likelier after more extensive fighting, with concessions from the side whose results have worsened. Short bursts of intense fighting show no such effect. The pattern fits learning; by itself it does not exclude the wearing-down this model leaves out.

## Picture

![A step graph of Plavendia's belief that Chisendra is strong. Over a win, a loss and three more wins it runs 0.40, 0.50, 0.40, 0.50, 0.60, 0.69. A dashed line marks 0.652. Below the line the offer is 0.30; above it, after battle five, 0.60.](assets/03-01-fig1.svg)

Every battle moves the belief; only the one that crosses the line moves the terms. (Numbers from Example 1.)

## Worked examples

**Example 1 (clean): the battle that doubled the offer.** Plavendia gives Chisendra a 0.4 chance of being strong. A strong Chisendra wins a battle with probability 0.6 and the finish with 0.65; a weak one, 0.4 and 0.35. The final fight would cost Chisendra 0.05 and Plavendia 0.11.

- *Offers:* generous $0.65 - 0.05 = 0.60$, tough $0.35 - 0.05 = 0.30$.
- *Line:* $q^* = 0.30/(0.30 + 0.16) = 15/23 \approx 0.652$, or odds of $15/8$.
- *Evidence:* a victory multiplies the odds by $0.6/0.4 = 3/2$, a defeat by $0.4/0.6 = 2/3$.

Chisendra wins, loses, then wins three times. The table shows what Plavendia would offer if the battles stopped there. The generous offer always leaves it 0.40.

| After battle | Odds | Belief $q'$ | Tough offer is worth | Offer |
|---|---|---|---|---|
| none | $2/3$ | 0.400 | 0.516 | 0.30 |
| 1, won | $1$ | 0.500 | 0.470 | 0.30 |
| 2, lost | $2/3$ | 0.400 | 0.516 | 0.30 |
| 3, won | $1$ | 0.500 | 0.470 | 0.30 |
| 4, won | $3/2$ | 0.600 | 0.424 | 0.30 |
| 5, won | $9/4$ | 0.692 | 0.382 | **0.60** |

*Check one cell:* at 0.6, tough is worth $0.4(1 - 0.30) + 0.6(1 - 0.65 - 0.11) = 0.424$.

Chisendra needed a net lead of three: $\ln\frac{15/8}{2/3}\big/\ln\frac32 \approx 2.55$. A win and a loss cancel only because $3/2$ and $2/3$ happen to be reciprocals. And after battle four, with Chisendra well ahead, the risk of a fight to the finish is 0.6, the highest in the table.

**Example 2 (hard): two staffs.** The same numbers, but now nobody knows Chisendra's type. Its own staff puts the chance that it is strong at 0.8, Plavendia's at 0.1. A division needs a gap of at most $0.16/0.30 \approx 0.533$. If Chisendra wins every battle:

| Victories | Chisendra's estimate | Plavendia's | Gap |
|---|---|---|---|
| 0 | 0.800 | 0.100 | 0.700 |
| 1 | 0.857 | 0.143 | **0.714** |
| 2 | 0.900 | 0.200 | 0.700 |
| 3 | 0.931 | 0.273 | 0.658 |
| 4 | 0.953 | 0.360 | 0.593 |
| 5 | 0.968 | 0.458 | 0.511 |

A deal first becomes possible after the fifth victory, on terms between 0.590 and 0.597. The staffs still disagree badly: one is nearly sure that Chisendra is strong, the other thinks it more likely weak. But fighting on would now cost more than that disagreement is worth. (After straight defeats a deal opens sooner, at the third.)

Both staffs saw the first victory, and it drove them *apart*. The ratio of their odds is 36 throughout, but the gap is widest when the two odds multiply to 1, as $6$ and $1/6$ do.

**Where it stops.** The model says how a disagreement shrinks, not where it came from. Why the staffs start at 0.8 and 0.1 is 1.3's question about priors, still open here.

## Watch out

- **You might think** the loser of a battle gives way because it has been weakened, but actually nobody in this model is weakened. The loser has learned something that was true all along.
- **You might think** each victory brings peace nearer, but actually one that leaves the belief short of the line raises the risk of a fight to the finish.
- **You might think** convergence means agreement about who will win, but actually it means disagreeing by less than the war costs.
- **You might think** the chance of winning a battle is the chance of winning the war, but actually $b$ sets how fast B learns and $p$ sets what there is to learn.

## One-liner

> A battle says what words cannot, because a weak army cannot win as often as a strong one; and a war has taught enough once the two sides disagree by less than the rest of it would cost.

## Problems

**P1 (🟢)** *(Formal.)* Plavendia gives Chisendra a 0.6 chance of being strong. A strong Chisendra wins any battle with probability 0.75 and a fight to the finish with probability 0.6; a weak one, 0.5 and 0.3. Chisendra knows its type; everything else is common knowledge. After the battles, Plavendia makes one final offer of a share of a stake worth 1. Chisendra accepts (also when indifferent) or fights to the finish, which costs it 0.1 and Plavendia 0.15.

(a) Find $q^*$ and the offer Plavendia would make before any battle.

(b) Chisendra *loses* the first battle, and the offer is made at once. Find Plavendia's new belief, its new offer and the chance of a fight to the finish.

(c) Suppose Chisendra had won that battle instead. Find the belief and the offer. What has the victory won it at the table?

**P2 (🟡)** *(Exegetical, close reading.)* Two passages from one chapter of Clausewitz, *On War*, Book I, ch. II (Graham's translation, Maude's revised edition):

> There are two considerations which as motives may practically take the place of inability to continue the contest. The first is the improbability, the second is the excessive price, of success.

> We see, therefore, that in Wars where one side cannot completely disarm the other, the motives to peace on both sides will rise or fall on each side according to the probability of future success and the required outlay. If these motives were equally strong on both sides, they would meet in the centre of their political difference. Where they are strong on one side, they might be weak on the other. If their amount is only sufficient, peace will follow, but naturally to the advantage of that side which has the weakest motive for its conclusion.

In 120 words or fewer for the three parts together:

(a) Which quantities in this lesson's model do "improbability" and "excessive price" name?

(b) What does the last sentence claim about the *terms* of peace, and which side do they favour?

(c) Which step of this lesson's model is missing from the passages?

**P3 (🔴)** *(Formal (a)–(b) · Exegetical (c), diagnose.)* Now strength is not the secret. Both governments know that Chisendra wins any battle, and a fight to the finish, with probability 0.5. What Plavendia does not know is whether Chisendra's government is *steady*, so that a fight to the finish would cost it 0.05, or *weary*, so that it would cost it 0.25. Plavendia gives "steady" a probability of 0.4. Its own cost would be 0.15. One battle will be fought, and neither side can break it off. Then Plavendia makes one final offer, which Chisendra accepts (also when indifferent) or refuses by fighting to the finish.

(a) Suppose the offer had to be made before the battle. Find the two offers worth considering, the belief in "steady" at which Plavendia switches between them, and its choice.

(b) Chisendra wins the battle. Find Plavendia's belief and its offer.

(c) Before the battle, an invented memo by Yarborne, of Plavendia's staff, had said: "One more offensive will show us whether their government can bear another winter. Then we shall know what to offer." In 80 words or fewer: what is wrong with the memo in this model, and what kind of evidence would do the job?

<details>
<summary>Solutions</summary>

**P1** *(Formal.)*

(a) A strong Chisendra accepts $x \ge 0.6 - 0.1 = 0.5$, a weak one $x \ge 0.3 - 0.1 = 0.2$. The line is

$$q^* = \frac{0.6 - 0.3}{0.6 - 0.3 + 0.1 + 0.15} = \frac{0.30}{0.55} = \frac{6}{11} \approx 0.545 .$$

The prior, 0.6, is above it, so Plavendia offers **0.5**, which both types accept. There is no fight to the finish.

(b) The prior odds are $0.6/0.4 = 3/2$. A defeat multiplies them by $(1 - 0.75)/(1 - 0.5) = 1/2$, giving $3/4$, so

$$q' = \frac{3/4}{1 + 3/4} = \frac37 \approx 0.429 < \frac{6}{11} .$$

Plavendia now offers **0.2**. A strong Chisendra refuses it, so the fight to the finish comes with probability $3/7 \approx 0.429$, as Plavendia sees it.

*Check:* the tough offer is worth $\tfrac47(0.8) + \tfrac37(1 - 0.6 - 0.15) = \tfrac47(0.8) + \tfrac37(0.25) \approx 0.564$, more than the 0.5 that the generous offer leaves.

(c) A victory multiplies the odds by $0.75/0.5 = 3/2$, giving $9/4$ and $q' = 9/13 \approx 0.692$. The offer stays at **0.5**. At the table the victory has won Chisendra nothing: Plavendia was already convinced enough to make the generous offer, and nothing better is on offer.

**Must hit, strict:**

- A defeat multiplies the odds by $(1-b_S)/(1-b_W) = 1/2$, not by the reciprocal of the victory factor.
- The generous offer is *withdrawn*: one defeat takes the risk of a fight to the finish from 0 to $3/7$.
- News moves the terms only if it carries the belief across the line. The defeat does; the victory does not.

**Wrong turns:** Dividing the odds by $3/2$ after the defeat. That gives odds of 1 and a belief of 0.5: the right offer by luck, but the wrong risk. Valuing the refused offer at 0 for Plavendia instead of at $1 - 0.6 - 0.15 = 0.25$. In (c), raising the offer a little because the news was good.

---

**P2** *(Exegetical.)*

**Must hit, strict:**

- (a) "Improbability" is a low chance of winning the war: $p$, or a side's estimate of it. It is not the chance of winning the next battle, $b$. "Excessive price" is the cost of fighting on, $c$.

- (b) The terms favour the side whose motive for peace is *weaker*, the one that wants peace less, because its chances are better or its costs lower. Peace needs the two motives to be sufficient; it does not need one side to be beaten.

- (c) What is missing is the updating step. The passages say that motives follow the probability of success. They do not say how either side finds out what that probability is, which is the job battles do in Step 1.

**Accept also:** For (b), [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md)'s [bargaining range](../reference.md#bargaining-range): its middle, $p + \tfrac12(c_B - c_A)$, moves towards the side that suffers less. With equal chances and equal costs it is one half, "the centre". For (c), adding that the offer rule of Step 2 is not there either.

**Wrong turns:** Reading "the weakest motive" as the weaker army: the sentence is about who wants peace less. Finding Bayesian learning in the text because it mentions probability: a probability that matters is not yet a probability that is revised.

**Model answer:** (a) "Improbability" is a low chance of winning the war, $p$, or a side's estimate of it; "excessive price" is the cost of fighting on, $c$. (b) Peace comes once the two sides' motives for it are together sufficient, without either being disarmed. The terms then lean towards the side with the weaker motive: the one that needs peace less, because its prospects are better or its costs lower. That is not the weaker army. (c) The learning step. The passages take each side's view of its chances as given and say what follows from it. They do not say how a side discovers its chances. In the model battles do that, by moving the belief that sets the offer.

---

**P3** *(Formal (a)–(b) · Exegetical (c).)*

(a) A steady Chisendra accepts $x \ge 0.5 - 0.05 = 0.45$, a weary one $x \ge 0.5 - 0.25 = 0.25$. So the offers worth considering are **0.45**, which both accept, and **0.25**, which the steady type refuses. Let $\pi$ be the belief in "steady".

- 0.45 leaves Plavendia 0.55 for certain.
- 0.25 leaves it 0.75 if Chisendra is weary and $1 - 0.5 - 0.15 = 0.35$ if it is steady: $0.75 - 0.40\pi$.

The generous offer is better if and only if $0.55 > 0.75 - 0.40\pi$, that is $\pi > 0.5$. At $\pi = 0.4$ the tough offer is worth 0.59 against 0.55, so Plavendia offers **0.25** and runs a 0.4 risk of a fight to the finish.

(b) Both types win a battle with probability 0.5, so the likelihood ratio is $0.5/0.5 = 1$. The odds stay at $2/3$, the belief at **0.4** and the offer at **0.25**. A defeat would have changed nothing either.

**Must hit, strict (a)–(b):**

- The two offers come from the types' costs, since $p$ is the same for both.
- The likelihood ratio is 1 because the types win equally often. The number 0.5 itself is not the point: with 0.7 for both types the ratio would still be 1.

**Must hit, strict (c):**

- The result of an offensive separates two types only if they *win* at different rates. Here the doubt is about cost, and a steady and a weary Chisendra win equally often.
- Evidence about cost has to be something the two types would *do* differently: turn down an offer that a weary government would take, or pay a price that a weary government would not.

**Accept also:** If Chisendra could stop fighting when it liked, its *staying in* would be evidence, whatever the results. Here it cannot.

**Wrong turns:** "Battles always inform": they inform about whatever changes the chance of winning them, and nothing else. Saying that the memo is wrong because the offensive might fail: success would teach no more.

**Model answer (c):** The memo asks a battle a question it cannot answer. Steady and weary governments win equally often here, so the result leaves Plavendia's belief at 0.4 and its offer at 0.25. Battles reveal strength; the doubt is about cost. What would help is conduct that differs between the types, such as refusing a middling offer that a weary government would accept, or [paying a price](../reference.md#sinking-costs) that a weary government would not. This is Powell's contrast between the two doubts.

</details>

## Flashback

**From Lesson [2.4](02-04-deterrence-and-selection-effects.md) (Deterrence and selection effects):** *(Formal (a) · Exegetical (b).)* Invented Rosholme holds a strait. Calnesse's stake $g$ in it is private, uniform on $[0,1]$. Rosholme is resolved with probability $\pi = 0.5$, known to both. Calnesse stays out (0) or challenges. An unresolved Rosholme gives way (Calnesse gets $g$); a resolved one threatens, and Calnesse climbs down ($-0.1$) or fights ($pg - 0.5$). If indifferent, it stays out or climbs down. A new Rosholme fleet cuts $p$, Calnesse's chance of winning, from 0.8 to 0.5.

(a) Find general success, immediate success and the chance of war at the outset, before and after.

(b) A columnist: "Calnesse starts as many crises as ever. The fleet deters nobody." In 80 words or fewer: what is right, what is wrong, and how would the list of crises have changed had $\pi$ risen instead?

<details>
<summary>Solution</summary>

(a) After a threat Calnesse presses on if and only if $pg - 0.5 > -0.1$, that is $g > \bar g = 0.4/p$: 0.5 before, 0.8 after. A Calnesse that would climb down challenges if and only if $0.5g > 0.5 \times 0.1$. So $g^* = 0.1$ both times, below $\bar g$.

| | Before | After |
|---|---|---|
| General success, $g^*$ | 0.1 | 0.1 |
| Immediate success, $\frac{\bar g - g^*}{1 - g^*}$ | $\frac{0.4}{0.9} = \frac49$ | $\frac{0.7}{0.9} = \frac79$ |
| War at the outset, $\pi(1 - \bar g)$ | 0.25 | 0.10 |

**Must hit, strict (a):**

- The six numbers, comparing war with climbing down ($-0.1$), not with 0.

**Must hit, strict (b):**

- Right: the number of crises does not move, because $g^*$ does not contain $p$. The marginal challenger means to climb down, not to fight.

- Wrong: the fleet deters *inside* the crisis. Threats work seven times in nine, not four, and war falls from 25 to 10 in 100 occasions.

- A higher $\pi$: fewer crises, and a smaller share of threats that work.

**Wrong turns:** expecting a stronger defender to be challenged less; not dividing by $1 - g^*$.

**Model answer (b):** The count is right: the marginal challenger never planned to fight. The conclusion is wrong. The fleet works after the threat, which now succeeds seven times in nine instead of four, and war is less than half as likely. Had Rosholme's known resolve risen instead, the list would hold fewer crises, and a smaller share of its threats would have worked. [Interest and strength leave different marks](../reference.md#interests-and-strength-in-crises).

</details>

## Connections

- **Backward:** [1.2](01-02-private-information-and-the-risk-return-trade-off.md) supplied the offer and its [risk-return trade-off](../reference.md#risk-return-trade-off); [1.3](01-03-incentives-to-misrepresent.md) showed why talk leaves the belief where it was and gave the condition that Result 2 tracks through the war. The belief step is the [odds rule](../../philosophical-method/reference.md#the-odds-rule) of [`philosophical-method` 2.4](../../philosophical-method/lessons/02-04-weighing-evidence-in-odds-form.md), a form of [Bayes' theorem](../../prob-stat-refresher/reference.md#bayes-theorem).
- **Forward:** [3.2](03-02-the-war-of-attrition.md) turns to fighting that teaches nothing and can still be rational. [3.4](03-04-why-wars-go-on-when-both-sides-agree-about-the-odds.md) takes up wars that outlast the lesson. [6.2](06-02-winnable-wars-selection-and-the-selectorate.md) asks who goes to war only when victory looks likely, and [which wars](../reference.md#winnable-war-selection) we therefore see.
- **Sideways:** In logarithms, each battle adds a fixed amount to the log-odds, and the terms change when the sum crosses a bound. That is the evidence accumulator of [`neuroscience` 4.3](../../neuroscience/lessons/04-03-attention-decision-making.md), whose [drift–diffusion model](../../neuroscience/reference.md#driftdiffusion-model) does the same for a single choice. In [`grad-game-theory` 3.5](../../grad-game-theory/lessons/03-05-bargaining.md) two fully informed bargainers agree at once; a war that lasts needs something more, and here it is a secret. [`international-relations` 1.4](../../international-relations/lessons/01-04-1914-the-july-crisis-and-the-costly-war-puzzle.md) sets out the [costly-war puzzle](../../international-relations/reference.md#costly-war-puzzle) that this module carries on from the start of a war to its end.
