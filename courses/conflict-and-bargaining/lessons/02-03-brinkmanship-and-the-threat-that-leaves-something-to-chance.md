# Conflict and Bargaining · Lesson 2.3: Brinkmanship and the threat that leaves something to chance

> ⏱ ~15 min · Module 2: Signalling resolve and crisis bargaining · Builds on: [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md), [2.2](02-02-audience-costs.md), [`international-relations` 2.5](../../international-relations/lessons/02-05-nuclear-deterrence.md), [`game-theory-refresher` 2.1](../../game-theory-refresher/lessons/02-01-extensive-form-backward-induction.md) · Unlocks: [2.4](02-04-deterrence-and-selection-effects.md), [3.2](03-02-the-war-of-attrition.md)

## Why this matters

Warships of two invented states, Caffrenza and Palvorin, hold station in the strait of Farthingsund, a little closer each day. Each state can destroy the other and would be destroyed in return, so neither government will order an attack, and both know it. Yet in the end one fleet will leave and the other will have the strait. What decides which?

## The idea

A threat to bring on a disaster that would ruin you too is [not credible](../../game-theory-refresher/reference.md#non-credible-threat): when the moment came, you would rather give way. Thomas Schelling's answer (*The Strategy of Conflict*, 1960; *Arms and Influence*, 1966) was "the threat that leaves something to chance". Do not threaten the disaster. Threaten a *risk* of it that neither side fully controls. [`international-relations` 2.5](../../international-relations/lessons/02-05-nuclear-deterrence.md) told that story, with Cuba as its case, and left two questions open: how much risk is enough, and whose nerve fails first?

This lesson computes both. [Brinkmanship](../reference.md#brinkmanship) is, in Schelling's phrase, a competition in risk-taking: each side asks how large a chance of ruin the prize is worth. If both answers are known, the contest ends almost before it starts, because the side that would stop first has no reason to begin. Crises climb when somebody is unsure.

## The model

**Critical risk.** A side gets $W$ if it wins, $S$ if it gives way and $D$ if disaster comes, with $W > S > D$. Suppose holding on means a risk $r$ of disaster, and a win if disaster does not come. That is at least as good as giving way if and only if $(1-r)W + rD \ge S$, that is,

$$r \ \le\ \hat r = \frac{W-S}{W-D}.$$

This $\hat r$ is the side's [critical risk](../reference.md#critical-risk). With winning worth 1, giving way 0 and disaster $-d$, it is $1/(1+d)$.

Here [resolve means $\hat r$](../reference.md#resolve-as-willingness-to-run-risk), the largest risk a side would run to win. It is not 2.1's resolve, a type for whom war beats giving way: here disaster is the worst outcome for everybody. Resolve rises with the prize and with the pain of giving way, and falls with the pain of disaster. Military strength is not in the formula, unless it changes one of the three payoffs.

**One step.** *Players and timing.* A gives way or takes a step, which sets off disaster there and then with probability $r$. If nothing happens, B gives way or answers with a step just as dangerous. If that passes off quietly too, A has no step left and B has the good. Payoffs are common knowledge. The chance is nature's: nobody randomizes here.

Solve backwards. B answers if $r < \hat r_B$ and gives way if $r > \hat r_B$. If B is going to answer, a step brings A only danger. If B is going to give way, A steps when $r < \hat r_A$.

**Result 1 ([the window](../reference.md#one-step-threat-of-risk)).** A steps and B then gives way if and only if $\hat r_B < r < \hat r_A$, so some step works if and only if A has the higher critical risk. *In words:* the risk must be too much for them and not too much for you.

With $d_A = 3$ and $d_B = 7$ the window is $(1/8,\ 1/4)$. Certain disaster, $r = 1$, lies outside every window: carrying it out would give A $-3$, and giving way gives it 0. That is why the threat has to leave something to chance.

**A ladder.** *Players and timing.* Now the sides move in turn up an [escalation ladder](../reference.md#escalation-ladder). At rung $n$ the mover gives way, and the other side gets the good, or holds on, which sets off disaster with probability $r_n$. The risks rise from rung to rung. A side that holds on at the last rung gets the good if no disaster comes. All of this is common knowledge, and nobody is ever indifferent at our numbers. Call the side with the lower critical risk L and the other H.

**Result 2 ([no doubt, no crisis](../reference.md#no-doubt-no-crisis)).** Suppose the first rung is below both critical risks, each rise is smaller than the gap between them, and at some rung where L moves the risk exceeds $\hat r_L$. Then L gives way at its first move, so at most one rung is climbed. *In words:* the side that can see it will have to stop does not start.

*Why.* Take the first rung at which L faces more than its critical risk. There it gives way. One rung earlier the danger is still below H's limit and H is about to win, so H holds on. One rung before that, L would run two risks only to give way after them, so it gives way now. The same argument runs down the ladder to L's first move.

On a ladder too short to reach L's limit, though, whoever holds the [last rung](../reference.md#last-rung-advantage) can win with *less* resolve (Problem 2). "The more resolved side wins" is a result about long ladders and known payoffs.

**Doubt.** *Information.* Now B is *tough* (small $d$) with probability $q$ or *weak* (large $d$), and only B knows which. There are three rungs: B moves, then A, then B. The third risk lies between the two types' critical risks, so only a tough B would climb it.

**Result 3 ([a crisis with hidden resolve](../reference.md#crisis-with-hidden-resolve)).** Let the first risk be below the weak type's critical risk and the second below A's. If $q$ is below a cut-off, there is an equilibrium in which the weak type sometimes holds on at the first rung, A sometimes holds on at the second, and disaster comes with positive probability although nobody ever chooses it. *In words:* a bluff is worth trying only because it may be believed, and worth calling only because it may be a bluff.

This [semi-separating equilibrium](../reference.md#semi-separating-equilibrium), the only one if a tough B gains even when always called (as in Example 2), has the [cross-wired indifferences](../reference.md#cross-wired-indifference) of [2.2](02-02-audience-costs.md): the weak type bluffs at the rate that leaves A indifferent, and A gives way at the rate that leaves the weak type indifferent. Here, though, bluffing is dangerous.

**Comparative statics.** At Example 2's payoffs the probability of disaster, seen from the outset, is $0.264\,q$ for $q < 5/12$. It climbs to 0.11, then drops to 0.04, because above the cut-off A gives way at once. So a growing reputation for toughness makes the crisis more dangerous at first, and then safer.

**Whose results are these?** The three-rung game is a classroom version. [Robert Powell's models](../reference.md#powell-on-brinkmanship) are richer and differ, so name the one you cite. In his 2003 article ("Nuclear Deterrence Theory, Nuclear Proliferation, and National Missile Defense", *International Security*) both sides are in doubt. If it is clear who is more resolved, there is no crisis. A side that is in fact more resolved, with the other's beliefs held fixed, holds on longer and makes the crisis more dangerous. As a side is *thought* more resolved it does better, and the danger first rises, then falls. In his 1987 model the less resolved side sometimes prevails; in his 1988 model more resolve can lower a state's chance of prevailing.

**Where the model runs out.** The assumption doing the work is that a crisis is nothing but a danger both sides can read.

- *Strength.* Powell (2015) gives it a place: using more force improves the odds on the ground and raises the risk of losing control. Strength then buys leverage at the price of danger.
- *First strikes.* Nobody here gains by striking first. Where somebody could, [1.5](01-05-first-strikes-and-reciprocal-fear.md)'s [reciprocal fear](../reference.md#reciprocal-fear-of-surprise-attack) adds another danger.
- *[Does nuclear superiority win crises?](../reference.md#nuclear-superiority-dispute)* If it lowers $d$, the model says it should help. Matthew Kroenig (2013), with 52 pairs of states in nuclear crises, finds that the superior side is likelier to win. Todd Sechser and Matthew Fuhrmann (2013), with demands backed by a threat of force, 1918–2001, find that nuclear-armed challengers do no better than others. One counts crises and the other demands, and they define success differently.

Such threats need no settled intention to strike. Whether that matters morally is [`catholic-social-teaching` 5.4](../../catholic-social-teaching/lessons/05-04-deterrence-and-the-challenge-to-just-war.md)'s question.

## Picture

![Probability of disaster against q, the chance that B is tough. With B's type hidden it climbs in a straight line to 0.11 at q = 5/12, then drops to a flat 0.04. With the type public, a dashed line climbs slowly from 0 to 0.04.](assets/02-03-fig1.svg)

*The gap between the lines is the danger that doubt adds; it is widest where A can only just bring itself to call.*

## Worked examples

**Example 1 (clean): the strait in daylight.** Winning is worth 1, giving way 0. Disaster costs Caffrenza (A) 3 and Palvorin (B) 7, so $\hat r_A = 0.25$ and $\hat r_B = 0.125$. Caffrenza moves first. Read the table from the bottom up:

| Rung | Risk | Mover | Holding on is worth | So the mover |
|---|---|---|---|---|
| 1 | 0.02 | A | $0.98 - 0.02 \times 3 = 0.92$ | holds on |
| 2 | 0.05 | B | $-0.35 + 0.95 \times (-0.70) = -1.015$ | gives way |
| 3 | 0.10 | A | $0.90 - 0.10 \times 3 = 0.60$ | holds on |
| 4 | 0.15 | B | $-1.05 + 0.85 \times (-1.40) = -2.24$ | gives way |
| 5 | 0.20 | A | $0.80 - 0.20 \times 3 = 0.20$ | holds on |

Caffrenza holds on once, Palvorin leaves, and disaster has probability 0.02. If Palvorin moved first it would give way at once and the danger would be 0. Rungs 3 to 5 are never climbed, yet they decide everything.

**Example 2 (hard): the strait in the dark.** Caffrenza still has $d = 3$. But Palvorin is tough ($d = 2$, critical risk $1/3$) with probability $q = 0.3$, or weak ($d = 7$, $1/8$). The rungs are 0.04 (Palvorin), 0.10 (Caffrenza), 0.20 (Palvorin).

*Last rung.* Tough: $0.80 - 0.40 > 0$, holds on. Weak: $0.80 - 1.40 < 0$, gives way.

*Caffrenza.* If it believes Palvorin is tough with probability $q'$, holding on is worth $-0.30 + 0.90\,[(1-q') - 0.60\,q']$. That is zero at $q' = 5/12$.

*The bluff.* A tough Palvorin always holds on. If the weak type always gave way, holding on would prove toughness, Caffrenza would give way, and bluffing would pay. If it always held on, $q'$ would stay at 0.3, Caffrenza would hold on too, and bluffing would lose. So it bluffs with the probability that lifts $q'$ to exactly $5/12$. That is $3/5$, since $0.3/(0.3 + 0.7 \times 0.6) = 5/12$.

*The call.* Caffrenza gives way with the probability $b$ that leaves the weak type indifferent: $-0.28 + 0.96\,[b - 0.70(1-b)] = 0$, so $b = 7/12$.

A crisis starts with probability 0.72. Disaster has probability 0.0792 at the outset and 0.11 once a crisis has started. With Palvorin's type public it would be $0.3 \times 0.04 = 0.012$. And a weak Palvorin that bluffs gets the strait with probability $0.96 \times 7/12 = 0.56$, with half of Caffrenza's resolve.

**Where it flips.** Raise the first rung from 0.04 to 0.13, just above the weak type's limit. Now only a tough Palvorin holds on, Caffrenza believes it and gives way whatever the next rung, and the danger *falls* to $0.3 \times 0.13 = 0.039$. A riskier first step can make a safer crisis. **Where it stops:** the model takes the rungs as given, and cannot say who sets them.

## Watch out

- **You might think a brinkman threatens to start the disaster, but actually** the threat is to go on running a risk of it. If it comes, nobody chose it.
- **You might think this is chicken's crash, but actually** in [`grad-game-theory` 2.5](../../grad-game-theory/lessons/02-05-correlated-equilibrium.md) drivers crash because they randomize separately. Here the risk is one both can see.
- **You might think openness always makes crises safer, but actually** that depends on the model. It does in Example 2; in Powell (1988) clearing up a misperception can make a crisis less stable.

## One-liner

> Nobody can credibly threaten a shared disaster, but a side can threaten a shared risk of one: if all know who will bear more risk the crisis ends at once, and if not, the doubt is the danger.

## Problems

**P1 (🟢)** *(Formal.)* Caffrenza (A) values winning the strait at 10, giving way at 4 and disaster at −30. Palvorin (B) values them at 6, 0 and −18. All of this is common knowledge, and they play the lesson's one-step game: Caffrenza steps or gives way, then Palvorin gives way or answers with a step of the same risk $r$.

(a) Find both critical risks. Who is more resolved? Is there any step that would win Caffrenza the strait?

(b) Before the crisis Caffrenza's government promises in public to hold the strait, so that giving way would now be worth −2 to it. Nothing else changes. Find its critical risk again, and name the device from [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md).

(c) Give one risk $r$ at which a step by Caffrenza works now, and check both sides' choices at it.

**P2 (🟡)** *(Formal.)* Winning is worth 1 to each side and giving way 0. Disaster costs Caffrenza (A) 5 and Palvorin (B) 11. The sides climb a ladder in turn, Palvorin first; a side that gives way hands over the strait, and a side that holds on at the last rung gets it if no disaster comes. Everything is common knowledge.

(a) Find both critical risks.

(b) The ladder has three rungs, with risks 0.03 (Palvorin), 0.05 (Caffrenza) and 0.07 (Palvorin). Solve it backwards. Who gets the strait, and how likely is disaster?

(c) Add two rungs, 0.10 (Caffrenza) and 0.13 (Palvorin), and solve again.

(d) In one sentence: why does adding more dangerous rungs make this crisis safer?

**P3 (🔴)** *(Formal (a) · Formal and Exegetical (b): Diagnose · Evaluative (c).)* An **invented** memo by the naval adviser Stavridge, written for Caffrenza's cabinet: "Our navy is twice the size of theirs. In a contest of nerves over the strait the stronger side holds out longer. They will blink first."

The strait is worth 1 to each side and giving way 0. Disaster is worth −8 to Caffrenza, whose ports lie on the strait, and −5 to Palvorin. The sides climb a ladder in turn, Caffrenza first, on which the risk rises by one percentage point a rung, from 1 to 40 percent. Both sides know all this.

(a) Who gives way, and when?

(b) Which claim in the memo does the model reject, and why? Then say which payoffs the bigger navy could change to make Caffrenza the more resolved side, with the threshold for each if the other stays as it is. 80 words or fewer, besides the arithmetic.

(c) In 100 words or fewer, give the strongest reply on Stavridge's side that keeps the logic of a contest in risk, and say which assumption of the model it changes.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) $\hat r_A = \frac{10-4}{10-(-30)} = \frac{6}{40} = 0.15$ and $\hat r_B = \frac{6-0}{6-(-18)} = \frac{6}{24} = 0.25$. Palvorin is more resolved.

No step works. To make Palvorin give way the risk must exceed 0.25, and Caffrenza will run at most 0.15. Below 0.25 Palvorin answers, and Caffrenza has run a risk for nothing.

(b) $\hat r_A = \frac{10-(-2)}{40} = \frac{12}{40} = 0.30$. The device is [tying hands](../reference.md#tying-hands): a cost paid only by giving way. Caffrenza will now run more risk, not because winning got better or disaster milder, but because giving way got worse.

(c) Any $r$ strictly between 0.25 and 0.30, for instance 0.28.

Palvorin, asked to answer: $0.72 \times 6 - 0.28 \times 18 = 4.32 - 5.04 = -0.72 < 0$, so it gives way.

Caffrenza, expecting that: $0.72 \times 10 - 0.28 \times 30 = 7.2 - 8.4 = -1.2$, which beats $-2$, so it steps.

**Must hit, strict:**

- Subtract the value of *giving way* in the numerator: $10 - 4$, not 10.

- In (c), compare Caffrenza's $-1.2$ with $-2$, not with 0.

- Resolve is a ratio of payoffs in this dispute, not a trait of the state: one speech moved it from 0.15 to 0.30.

**Wrong turns:** calling Caffrenza more resolved because it values the prize at 10 and Palvorin at 6; calling the promise a sunk cost, though nothing is paid if Caffrenza never gives way.

---

**P2** *(Formal)*

(a) $\hat r_A = \frac{1}{1+5} = \frac16 \approx 0.167$ and $\hat r_B = \frac{1}{1+11} = \frac1{12} \approx 0.083$. Caffrenza is more resolved.

(b) *Rung 3, Palvorin:* $0.93 - 0.07 \times 11 = 0.16 > 0$. It holds on.

*Rung 2, Caffrenza:* it knows that Palvorin will hold on next, so holding on is worth $-0.05 \times 5 + 0.95 \times (-0.07 \times 5) = -0.5825 < 0$. It gives way.

*Rung 1, Palvorin:* $0.97 - 0.03 \times 11 = 0.64 > 0$. It holds on.

Palvorin gets the strait although it is the *less* resolved side, and disaster has probability 0.03. The last rung is Palvorin's, and its risk of 0.07 is below Palvorin's limit of 0.083. Both sides know that Palvorin would climb it, so Caffrenza is the one that has to stop.

(c) *Rung 5, Palvorin:* $0.87 - 0.13 \times 11 = -0.56 < 0$. It gives way.

*Rung 4, Caffrenza:* $0.90 - 0.10 \times 5 = 0.40 > 0$. It holds on.

*Rung 3, Palvorin:* $-0.77 + 0.93 \times (-1.10) = -1.793 < 0$. It gives way.

*Rung 2, Caffrenza:* $0.95 - 0.05 \times 5 = 0.70 > 0$. It holds on.

*Rung 1, Palvorin:* $-0.33 + 0.97 \times (-0.55) = -0.8635 < 0$. It gives way at once.

Caffrenza gets the strait and the probability of disaster is 0.

(d) The new rungs are never climbed, but they show at the start which side would have to stop, so that side does not begin.

**Must hit, strict:**

- Both ladders solved from the last rung down, with the next mover's reply inside each payoff.

- (b) goes to the less resolved side; (c) reverses it.

- (d) says that the new rungs work without being reached.

**Wrong turns:** comparing critical risks and stopping there, which gets (b) wrong; adding up the rungs' risks, when a rung that is never climbed carries no risk.

---

**P3** *(Formal (a) · Formal and Exegetical (b) · Evaluative (c))*

(a) $\hat r_A = \frac19 \approx 0.111$ and $\hat r_B = \frac16 \approx 0.167$. The first rung (0.01) is below both, each rise (0.01) is smaller than the gap (0.056), and the ladder goes past Caffrenza's limit: its first rung above 0.111 is the one at 13 percent. So Result 2 applies with Caffrenza as L. Caffrenza gives way at its first move, and no risk is run.

(b) Caffrenza has the higher critical risk if

- disaster costs it less than Palvorin's 5: $\frac{1}{1+d} > \frac16$ gives $d < 5$, down from 8; or

- the strait is worth more than 1.6 to it: $\frac{W}{W+8} > \frac16$ gives $W > 1.6$, up from 1.

**Must hit, strict (a):**

- Caffrenza, at its first move, by backward induction and not "when the risk reaches 11 percent".

**Must hit, strict (b):**

- The rejected claim is the second sentence: strength is not in $\hat r$, so a stronger side need not hold out longer. The size of the navy may be true and changes nothing by itself.

- Both thresholds, $d < 5$ and $W > 1.6$.

**Must hit, any verdict (c):**

- Name one assumption that changes, and say how strength then enters the contest.

- Keep the contest one of risk. "We would win the battle" is not a reply by itself: this model has no battle short of the disaster.

- Say what the reply costs or needs, such as more danger, or doubt on Palvorin's side.

**Wrong turns:** agreeing with the memo because a navy "shows resolve"; reading (a) as saying that small navies win; answering (c) that Caffrenza should simply stand firm, which is what (a) shows it will not do.

**Model answer (b):** The model rejects "the stronger side holds out longer". How long a side holds out depends on what it stands to win, to give up and to lose in a disaster, and here a disaster would cost Caffrenza more. The bigger navy matters only if it changes a payoff: if it shields the ports, so that disaster costs less than 5, or if it makes holding the strait worth more than 1.6.

**Model answer (c), one of several:** The model says holding on brings only a risk of disaster and never a gain on the water. Suppose instead that using more force also improves the odds of simply taking the strait, as in Powell (2015). Then a bigger navy gets more from each unit of danger, and Caffrenza may do better to press. The price is that pressing raises the risk, and Caffrenza bears disaster worse, so strength helps only as far as it will run that extra risk. (Another reply: Palvorin may not know how much Caffrenza would lose, and then Example 2's logic applies.)

</details>

## Flashback

**From Lesson [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md) (Costly signals: tying hands and sinking costs):** *(Formal (a)–(b) · Exegetical (c): diagnose.)* Invented Feldovia (D) signals or stays silent; Dunnesse (C) presses or backs down; a pressed D fights or gives way. Each knows only its own type. C is determined with probability 0.3 and presses whatever it sees; otherwise it presses only after silence. The prize is worth 1 to a resolved D and 0.3 to an unresolved one, war 0.4 and $-0.9$, giving way 0. The signal is a package: a sum $s$ spent at once, and a pledge that costs 0.4 if D gives way.

(a) Find the smallest $s$ at which only a resolved D signals (if indifferent, D stays silent). Would the pledge do alone?

(b) What does a resolved D then get, and what with the cheapest sunk cost alone?

(c) A Feldovian paper: "Nobody ever paid on the pledge, so it did nothing. Next time, just spend the money." Two sentences: what does the model reply?

<details>
<summary>Solution</summary>

(a) A mimic keeps the prize with probability 0.7. Pressed, it gives way, since $-0.4 > -0.9$. So copying is worth

$$0.7(0.3) - 0.3(0.4) - s = 0.21 - 0.12 - s = 0.09 - s$$

against 0 from silence. With $s = 0$ that is positive, so the pledge alone is copied. The smallest sum is $s = 0.09$. A resolved D is willing: it gets $0.7(1) + 0.3(0.4) - 0.09 = 0.73$, against 0.4 from silence.

(b) With the package, 0.73. Alone, a sunk cost must be at least 0.21, which leaves $0.82 - 0.21 = 0.61$.

**Must hit, strict (a)–(b):**

- The two prices add up in the *mimic's* sum, the pledge weighted by the chance of being pressed.

- The resolved D pays $s$ and never the pledge.

**Must hit, strict (c):**

- It went unpaid because it helped to keep the unresolved from signalling: a mimic would have expected to lose 0.12 by it.

- Without it the sum must rise from 0.09 to 0.21, and a resolved Feldovia pays that every time.

**Wrong turns:** Stopping at $a_{\min} = 0.21/0.3 = 0.7$. That shows that a pledge of 0.4 is too small *alone*, not that it is useless.

**Model answer (c):** Nobody paid because the pledge, together with the sum, kept bluffers out, which is what it was for. Drop it and a believable signal costs 0.21 instead of 0.09, paid by a resolved government whatever happens.

</details>

## Connections

- **Backward:** [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md) signalled resolve with a price; here the price is a risk both sides run. [2.2](02-02-audience-costs.md)'s two indifferences reappear in Example 2, with a real danger in place of an audience. The answer to who gives way first is [backward induction](../../game-theory-refresher/reference.md#backward-induction), as in [`game-theory-refresher` 2.1](../../game-theory-refresher/lessons/02-01-extensive-form-backward-induction.md).
- **Forward:** [2.4](02-04-deterrence-and-selection-effects.md) asks which crises we get to see at all. The [war of attrition](../reference.md#war-of-attrition) in [3.2](03-02-the-war-of-attrition.md) is the same contest with time and cost in place of risk. [5.5](05-05-alliances-credibility-entrapment-and-abandonment.md) asks what an ally's promise is worth.
- **Sideways:** [`international-relations` 2.5](../../international-relations/lessons/02-05-nuclear-deterrence.md) has the idea in words, Cuba, and [crisis stability](../../international-relations/reference.md#crisis-stability); its [1.6](../../international-relations/lessons/01-06-the-cold-war.md) has the history. [`grad-game-theory` 2.5](../../grad-game-theory/lessons/02-05-correlated-equilibrium.md) has chicken. [`catholic-social-teaching` 5.4](../../catholic-social-teaching/lessons/05-04-deterrence-and-the-challenge-to-just-war.md) asks whether such threats may be made.
