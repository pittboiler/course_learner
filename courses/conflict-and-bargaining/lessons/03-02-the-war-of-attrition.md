# Conflict and Bargaining · Lesson 3.2: The war of attrition

> ⏱ ~15 min · Module 3: Fighting and ending wars · Builds on: [3.1](03-01-fighting-as-information.md), [`game-theory-refresher` 1.3](../../game-theory-refresher/lessons/01-03-mixed-strategies.md), [`prob-stat-refresher` 2.3](../../prob-stat-refresher/lessons/02-03-continuous-distributions.md), [`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md) · Unlocks: [3.3](03-03-holding-out-against-an-unknown-opponent.md), [4.4](04-04-terrorism-as-costly-signalling.md)

## Why this matters

Two invented states, Dacovy and Pontrevane, hold opposite sides of the harbour of Ivelmouth. Neither garrison can storm the other. Each month costs both sides the same as the last. No battle is fought, so nothing is learned, and still neither goes home. Is that stupidity? This lesson shows that two governments that know each other's stakes exactly can end up there without an error of reasoning, and that on average they burn as much as the port is worth to the one that gets it.

## The idea

In [3.1](03-01-fighting-as-information.md) fighting taught something, and a war could stop once its lesson was learned. Here there is no lesson. Each side knows what the port is worth to the other and what a month costs it. The one thing neither knows is when the other will go.

If Dacovy were sure that Pontrevane would leave tomorrow, it would stay. If it were sure that Pontrevane would never leave, it would go today. So a predictable opponent ends the war at once, one way or the other. What can keep both there is uncertainty of their own making: each leaves at a steady random rate, just high enough to make one more day worth its price to the other. That is a mixed equilibrium, and the rule for finding it is [`game-theory-refresher` 1.3](../../game-theory-refresher/lessons/01-03-mixed-strategies.md)'s: my mix is set by *your* [indifference](../../game-theory-refresher/reference.md#indifference-principle).

The game is the [war of attrition](../reference.md#war-of-attrition). It goes back to John Maynard Smith's "The Theory of Games and the Evolution of Animal Conflicts" (*Journal of Theoretical Biology*, 1974), where two animals settle a dispute by display and the one that keeps it up longer wins. His prize was worth the same to both. Ours may not be, and the letters and numbers below are this course's. It is not the hawk–dove game of [`grad-game-theory` 6.4](../../grad-game-theory/lessons/06-04-evolutionary-game-theory.md): there the cost is an injury suffered once, here a price per unit of time.

## The model

**Players and timing.** Time is continuous and nobody discounts. A and B each choose when to quit. While both stay, A pays $c_A$ and B pays $c_B$ *per unit of time* (3.1's costs were paid once). When one quits, the other takes the whole prize and both stop paying. If both quit at the same instant, a coin decides.

**Payoffs.** The prize is worth $V_A$ to A and $V_B$ to B. If the war ends after a time $t$, the side that quit gets $-ct$ and the other $V - ct$, each with its own $V$ and $c$.

**Information.** Complete: all four numbers are common knowledge.

**Step 1: the rates.** Let $\lambda_B$ be B's [quit rate](../reference.md#quit-rate): given that B is still there, it goes in the next short interval $dt$ with probability $\lambda_B\,dt$. Should A stay for that interval? Staying costs $c_A\,dt$ and wins $V_A$ with probability $\lambda_B\,dt$. If $\lambda_B V_A > c_A$, A would rather stay; if it is less, A would rather be gone. A is willing to leave at a random moment only if the two are equal. We are looking for an equilibrium in which A might leave at any moment, so they must always be equal, and B's rate is constant. By the same argument, so is A's.

**Result 1 ([equilibrium rates](../reference.md#attrition-equilibrium-rates)).**

$$\lambda_B = \frac{c_A}{V_A}, \qquad \lambda_A = \frac{c_B}{V_B}.$$

*In words:* each side's quit rate is set by the *other* side's cost and prize.

A constant rate means an exponential quitting time: A is still there at time $t$ with probability $e^{-\lambda_A t}$. The exponential is [memoryless](../../prob-stat-refresher/reference.md#memorylessness). A war that has lasted a year has the same future as one that began this morning, so the reasoning is the same every day.

**Step 2: the [race of two clocks](../reference.md#race-of-two-clocks).** Each side carries a clock that rings at its own rate, and the war ends at the first ring. Both clocks are still silent at $t$ with probability $e^{-\lambda_A t}\,e^{-\lambda_B t} = e^{-(\lambda_A+\lambda_B)t}$, so the length of the war is exponential too, with the two rates added. In any short interval a clock rings with probability $(\lambda_A+\lambda_B)\,dt$, of which $\lambda_B\,dt$ is B's. So whenever the war ends, B is the one that quits with the same probability, and

$$\Pr(\text{A wins}) = \frac{\lambda_B}{\lambda_A+\lambda_B}, \qquad E[\text{length}] = \frac{1}{\lambda_A+\lambda_B}.$$

**Result 2 ([dissipation in expectation](../reference.md#dissipation-in-expectation)).** Each side's expected payoff is zero, so expected total cost equals the expected value of the prize to its winner:

$$\frac{c_A+c_B}{\lambda_A+\lambda_B} = \Pr(\text{A wins})\,V_A + \Pr(\text{B wins})\,V_B .$$

*In words:* on average, the fight consumes what it is about. To see why, note that A is willing to leave at any moment, the very start included, and leaving at the start pays 0. So every plan A might follow pays 0: what it expects to spend is what it expects to win. The same holds for B; add the two. This is full [rent dissipation](../../political-economy/reference.md#rent-dissipation), but only on average.

**Which equilibrium is this?** It is the equilibrium in which [neither side quits at the start with positive probability](../reference.md#no-quitting-at-the-start), and every number above belongs to it. There are others. Ken Hendricks, Andrew Weiss and Charles Wilson characterize them all ("The War of Attrition in Continuous Time with Complete Information", *International Economic Review*, 1988).

- *[Pure](../reference.md#pure-attrition-equilibria).* One side quits at once because the other is ready to hold out until the quitter's bill would equal its prize: for at least $V_A/c_A$ if A is to go, $V_B/c_B$ if B is. There is no fighting, and either side can be the one that goes.
- *[In between](../reference.md#quitting-at-the-start).* One side quits at the very start with some probability $\alpha$; if it does not, the rates above take over. The other side then expects $\alpha$ times its prize instead of zero. It is never both: if each might go at the start, each would rather wait an instant and see, which costs nothing.

**Comparative statics.** A side's own cost and prize do not appear in its own rate. They set its opponent's. In this equilibrium, then,

$$\Pr(\text{A wins}) = \frac{c_A/V_A}{c_A/V_A + c_B/V_B}.$$

- *[Who wins](../reference.md#attrition-winner-paradox).* The side with the *higher* cost per unit of prize wins more often. With equal costs that is the side that values the prize *less*: $\Pr(\text{A wins}) = V_B/(V_A+V_B)$. It does not fight harder. If the prize means a great deal to B, even a small chance of A's going keeps B paying, so A seldom goes. A has less to win, so B must go often to keep A in the field. The raffle of [`political-economy` 4.5](../../political-economy/reference.md#asymmetric-contests) says the reverse: there the side with more at stake spends more and wins more often.
- *Dearer is shorter, not cheaper.* Double both costs and both rates double. The war is half as long on average and costs the same.

**Where the model runs out.** Two assumptions do the work: everything is known, and *this* equilibrium is played. The odd winner is a property of the second, and later work asks [which equilibrium to expect](../reference.md#attrition-equilibrium-selection). Lewis Kornhauser, Ariel Rubinstein and Charles Wilson ("Reputation and Patience in the 'War of Attrition'", *Economica*, 1989) found the odd winner troubling. Let each side, with a small chance, be an irrational kind, for instance one that never quits. That can leave one equilibrium, in which the weaker side gives way at once. (For them *weaker* can mean less patient; in our game it means a higher cost per unit of prize, not a smaller army.) George Georgiadis, Youngsoo Kim and H. Dharma Kwon ("The Absence of Attrition in a War of Attrition under Complete Information", *Games and Economic Behavior*, 2022) let the payoffs from fighting move at random and the two sides' payoffs from leaving differ. Then, among strategies that depend only on current conditions, no mixed equilibrium survives, though which side goes can stay open. Private information, [3.3](03-03-holding-out-against-an-unknown-opponent.md)'s subject, brings the fighting back.

The game also has no offers. If the prize could be divided, any division that gave each side something would beat this fight for both, since each expects nothing from fighting: [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md)'s [waste that both would undo](../reference.md#ex-post-inefficiency). What might stop them from agreeing on one is [3.4](03-04-why-wars-go-on-when-both-sides-agree-about-the-odds.md)'s question.

On evidence: Alberto Alesina and Allan Drazen ("Why Are Stabilizations Delayed?", *American Economic Review*, 1991) used the game for budget crises, with each group waiting for another to accept the larger share of the tax. Catherine and Jean-Pierre Langlois ("Does Attrition Behavior Help Explain the Duration of Interstate Wars?", *International Studies Quarterly*, 2009) model sides that fight on without serious offers, each hoping the other will give in, and report signs of it in interstate wars. Neither is a test of the odd winner.

## Picture

![Three falling curves over the months since the start, from 0 to 12. The highest, for Dacovy still being in, falls slowest. The middle one is for Pontrevane still being in. The lowest, for both still being in and the war going on, reaches 0.368 at the mean length of 2.4 months.](assets/03-02-fig1.svg)

*The slower-falling curve belongs to the side with the smaller prize. (Numbers from Example 1.)*

## Worked examples

**Example 1 (clean): Ivelmouth.** The port is worth 4 to Dacovy (A) and 6 to Pontrevane (B). Each pays 1 a month, and neither quits at the start with positive probability.

- *Rates.* $\lambda_A = 1/6$ a month (set by Pontrevane's 6) and $\lambda_B = 1/4$ (set by Dacovy's 4). They add to $5/12$.
- *Who wins.* Dacovy, with probability $\frac{1/4}{5/12} = 0.6$.
- *How long.* $12/5 = 2.4$ months on average. Half of all such wars end within 1.66 months ($2.4\ln 2$).
- *What it costs.* Each side expects to pay 2.4 and to win 2.4: $0.6 \times 4 = 0.4 \times 6 = 2.4$. Together they burn 4.8.
- *How bad it gets.* By three months the two have spent 6, the most the port is worth to anyone. The war outlasts that with probability $e^{-3 \times 5/12} = e^{-1.25} \approx 0.287$.

In the raffle of `political-economy` 4.5 with the same two values, Dacovy would win with probability 0.4 and the two would spend 2.4 between them, half as much.

**Example 2 (hard): the same port, other answers.** Nothing changes except what each side expects of the other.

- *Pure.* Pontrevane is ready to hold out for four months or more, and Dacovy leaves at once. Or Dacovy is ready for six or more, and Pontrevane does. Either way nobody pays anything.
- *In between.* Dacovy quits at the very start with probability $1/4$; otherwise the rates of Example 1 apply. Dacovy now wins with probability $\frac34 \times 0.6 = 0.45$, the war lasts $\frac34 \times 2.4 = 1.8$ months on average, and Pontrevane expects $0.55 \times 6 - 1.8 = 1.5$, which is $\frac14 \times 6$. Dacovy still expects $0.45 \times 4 - 1.8 = 0$. At a starting chance of $1/6$ the two would win equally often.

**Where it stops.** To "who wins Ivelmouth?" the model gives a continuum of answers, and nothing inside it picks one. A shared expectation could: Maynard Smith showed that a visible label, such as who arrived first, can settle a contest at once though it has no bearing on who would last longer. So could a small doubt. If each side had one chance in a thousand of being the kind that never quits, then Dacovy, the likelier winner of Example 1, would go at the very start with probability 0.9, and a smaller doubt makes it surer still.

## Watch out

- **You might think** a side that cares more quits more slowly, but actually in this equilibrium its stake slows the *other* side down. Its own rate depends on the other's stake and bill.
- **You might think** the war of attrition has one mixed equilibrium, but actually it has a family, so always say which one. The odd winner can vanish as soon as one side may quit at the very start (Example 2).
- **You might think** the prize is always burned up, but actually that is an average. Half the wars in Example 1 cost 3.3 or less, and more than a quarter cost more than the port is worth to anyone.

## One-liner

> Two sides that know everything except when the other will go can both rationally keep paying: each quits at a rate set by the other's cost and prize, and on average the fight costs what the prize is worth.

## Problems

**P1 (🟢)** *(Formal.)* Two sides fight a war of attrition in continuous time without discounting. The prize is worth 10 to A and 8 to B. While both stay, A pays 2 a month and B pays 1. When one quits, the other takes the prize and both stop paying (if both quit at once, a coin decides). All this is common knowledge. Take the equilibrium in which neither side quits at the start with positive probability.

(a) Find the two quit rates, the probability that A wins, and the expected length.

(b) Show that expected total cost equals the expected value of the prize to its winner.

**P2 (🟡)** *(Exegetical (a)–(c): Diagnose · Formal (d).)* The same game with other numbers: the prize is worth 9 to Dacovy and 12 to Pontrevane, each pays 1.5 a year, and neither side quits at the start with positive probability. The war is three years old. Four **invented** members of Pontrevane's assembly speak. For each, say whether the statement is true or false *in this model*, and why. One line each; for (d), show the computation.

(a) "It has lasted three years, so it must be near its end."

(b) "We must stay, because of what we have already spent."

(c) "A side whose expected gain from fighting is zero is irrational to fight."

(d) "The chance that it ends within the next year is about one in four."

**P3 (🔴)** *(Formal (a)–(b) · Exegetical (c): Diagnose.)* The same game again. The prize is worth 8 to Dacovy (A) and 10 to Pontrevane (B), and each pays 1 a month. Before the war begins, an ally offers to pay half of Pontrevane's running costs for as long as it lasts, and Dacovy knows it.

(a) In the equilibrium in which neither side quits at the start with positive probability, find the two rates, Dacovy's chance of winning, the expected length, and what each side expects to spend out of its own pocket, before and after the offer.

(b) For each of the two pure equilibria, find the shortest time the side that stays must be ready to hold out, before and after.

(c) An **invented** memo by Fosterby, of Pontrevane's treasury: "Halve our costs and they will give up sooner." In 80 words or fewer: which of the equilibria in (a) and (b) comes closest to the one Fosterby has in mind, and what does the memo get wrong in the equilibrium of (a)?

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) Each side's rate makes the *other* willing to stay or go. B's rate must satisfy $\lambda_B \times 10 = 2$, and A's must satisfy $\lambda_A \times 8 = 1$:

$$\lambda_B = \tfrac{2}{10} = \tfrac15, \qquad \lambda_A = \tfrac18 .$$

They add to $\frac{13}{40}$, so

$$\Pr(\text{A wins}) = \frac{1/5}{13/40} = \frac{8}{13} \approx 0.615, \qquad E[\text{length}] = \frac{40}{13} \approx 3.08 \text{ months}.$$

(b) The two sides together pay 3 a month, so expected total cost is $3 \times \frac{40}{13} = \frac{120}{13} \approx 9.23$. The expected value of the prize to its winner is

$$\tfrac{8}{13} \times 10 + \tfrac{5}{13} \times 8 = \tfrac{80}{13} + \tfrac{40}{13} = \tfrac{120}{13} .$$

They agree. Side by side: A expects to pay $2 \times \frac{40}{13} = \frac{80}{13}$ and to win $\frac{80}{13}$; B expects to pay $\frac{40}{13}$ and to win $\frac{40}{13}$. Each nets zero.

**Must hit, strict:**

- $\lambda_B$ uses A's numbers and $\lambda_A$ uses B's.

- A wins when *B's* clock rings first, so $\lambda_B$ is in the numerator.

- The value of the prize is weighted by who wins it. It is not 9, the average of 10 and 8.

**Wrong turns:** Writing $\lambda_A = c_A/V_A$. That makes A leave at $1/5$ and win with probability $5/13$, and it leaves neither side willing to do what it does: against B's supposed $1/8$, A would gain $10/8$ a month from staying and pay 2, so it would quit at once.

---

**P2** *(Exegetical (a)–(c) · Formal (d))*

Here $\lambda_A = 1.5/12 = 1/8$ and $\lambda_B = 1.5/9 = 1/6$ a year, which add to $7/24$.

**Must hit, strict (a):**

- False. The rates are constant and the clocks are memoryless, so the expected *further* length is $24/7 \approx 3.43$ years, exactly what it was on the first day.

**Must hit, strict (b):**

- False as a reason. What has been spent is gone whether Pontrevane stays or leaves, so it can count for neither. (Staying is not a mistake, though. From today staying and leaving are both worth zero.)

**Must hit, strict (c):**

- False. Quitting is also worth zero, so staying is a best reply. Rational means that no other choice does better, not that the choice makes a profit.

**Must hit, strict (d):**

- True: $1 - e^{-7/24} \approx 0.253$. It is the same at any age, so the three years do not enter.

**Wrong turns:** Marking (a) true because "all wars end": this one ends with probability 1, yet it is [never nearer its end](../reference.md#pitfall-the-war-must-be-nearly-over). Reading (b)'s falsity as advice to leave. In (d), using $7/24 \approx 0.292$, which is a rate and not the chance over a whole year. All four verdicts hold in *this* model: once each side's stake is hidden, as in [3.3](03-03-holding-out-against-an-unknown-opponent.md), (a) needs a new answer.

---

**P3** *(Formal (a)–(b) · Exegetical (c))*

(a) Halving B's cost changes $c_B$ from 1 to $\frac12$. It enters only $\lambda_A = c_B/V_B$.

| | Before | After |
|---|---|---|
| $\lambda_A = c_B/10$ | $1/10$ | $1/20$ |
| $\lambda_B = c_A/8$ | $1/8$ | $1/8$ |
| Dacovy wins | $5/9 \approx 0.556$ | $5/7 \approx 0.714$ |
| Expected length (months) | $40/9 \approx 4.44$ | $40/7 \approx 5.71$ |
| Dacovy spends | $4.44$ | $5.71$ |
| Pontrevane spends | $4.44$ | $\frac12 \times \frac{40}{7} \approx 2.86$ |

Check: each side's spending equals what it expects to win. After the offer that is $\frac57 \times 8 = \frac{40}{7}$ for Dacovy and $\frac27 \times 10 = \frac{20}{7}$ for Pontrevane.

(b) *Dacovy leaves at once:* Pontrevane must be ready to stay at least $V_A/c_A = 8$ months, before and after. *Pontrevane leaves at once:* Dacovy must be ready to stay at least $V_B/c_B$, which rises from 10 months to 20.

**Must hit, strict (a)–(b):**

- $\lambda_B$ does not depend on $c_B$. The only rate that moves is Dacovy's, and it falls.

- Pontrevane spends less although the war is longer, and it wins less often: $4/9$ before, $2/7$ after.

- The hold-out that drives a side away is that side's own prize over its own cost, so the subsidy changes only the time Dacovy would need.

**Must hit, strict (c):**

- Fosterby's picture is the pure equilibrium in which Dacovy goes at once because Pontrevane is expected to outlast it.

- In (a)'s equilibrium Dacovy goes *later*: its rate halves. With a smaller bill Pontrevane needs less hope to keep paying, so Dacovy leaves less often.

**Wrong turns:** Halving $\lambda_B$: that treats a side's cost as the cause of its own quitting. Concluding that the subsidy hurts Pontrevane. In (a) it expects zero before and after, and in the pure equilibrium Fosterby has in mind it never pays a bill at all. Saying that the subsidy makes Dacovy's exit easier to bring about in (b): the time needed is 8 months either way. What it does is make the *other* pure equilibrium harder to support, 20 months instead of 10, and that may be why people come to expect Pontrevane to outlast.

**Model answer (c):** The pure equilibrium in which Dacovy leaves at once because it expects Pontrevane to outlast it. Cheaper fighting makes that expectation look natural, since Dacovy would now have to threaten 20 months to drive Pontrevane out. But in the equilibrium of (a) only Dacovy's rate moves, and it falls from 1/10 to 1/20. Pontrevane, paying less, stays willing on slimmer hopes. So Dacovy gives up later, and it wins more often.

</details>

## Flashback

**From Lesson [2.5](02-05-do-audience-costs-exist.md) (Do audience costs exist?):** *(Formal (a) · Exegetical (b).)* An **invented** data set of 300 disputes sorts challengers by whether colleagues at home can remove the leader. It counts how often the target answered with a militarized act of its own:

| Challenger's leader | Challenger made a public threat | Challenger acted without a threat (a raid, a seizure) |
|---|---|---|
| can be removed | 20 of 40 | 56 of 160 |
| cannot | 10 of 20 | 48 of 80 |

(a) Find the gap between the two groups' rates, overall and in each column.

(b) An invented commentator sees only the overall rates: "Targets hold back against leaders who can be removed, because they know what backing down from a threat would cost such a leader at home." In 100 words or fewer: which premise of the lesson's chain is this, does it explain the gap, and why does the table not show that it is false?

<details>
<summary>Solution</summary>

(a) Overall: $\frac{76}{200} = 38$ percent against $\frac{58}{100} = 58$ percent, a gap of 20 points. After a threat: 50 against 50, no gap. Without one: 35 against 60, a gap of 25. A fifth of each group's disputes contain a threat, so $\frac15 \times 0 + \frac45 \times 25 = 20$: the second column supplies the whole gap.

**Must hit, strict (b):**

- It is P4: the target believes a public threat more *because* retreat would cost the leader at home.

- P4 is about threats, and the gap appears only [where none was made](../reference.md#threats-in-the-data), so P4 does not explain it. Something else must, for example that the two kinds of leader pick different quarrels.

- Equal rates after threats do not refute P4. One reason is enough: there are only 60 threats (the margin is about 27 points either way), or removable leaders may demand more, which would hide an advantage in being believed.

**Wrong turns:** calling it P1 or P2, which concern the audience and the leader, not the target; "so audience costs do not exist"; reading the invented figures as a finding about real disputes.

**Model answer (b):** This is P4: targets believe a threat because retreat would cost the leader at home. But after threats the two groups fare alike, 50 percent each. The whole gap comes from raids and seizures, where there was no threat to back down from, so P4 does not explain it; perhaps removable leaders pick quarrels that targets care less about. Still, P4 may be true. Sixty threats are few, and if removable leaders demand more when they threaten, equal rates could hide the fact that they are believed more.

</details>

## Connections

- **Backward:** [3.1](03-01-fighting-as-information.md) had wars that end by [convergence of expectations](../reference.md#convergence-of-expectations), when fighting has little left to teach. Here there was nothing to learn from the start and the fight can still go on. The waste is [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md)'s, reached without any offer being made.
- **Forward:** [3.3](03-03-holding-out-against-an-unknown-opponent.md) hides each side's stake, so that staying in becomes news about it. [3.4](03-04-why-wars-go-on-when-both-sides-agree-about-the-odds.md) asks why a war goes on when a division is on offer. [4.4](04-04-terrorism-as-costly-signalling.md) uses *attrition* for something else, a strategy of threatening costs still to come.
- **Sideways:** the mix is [`game-theory-refresher` 1.3](../../game-theory-refresher/lessons/01-03-mixed-strategies.md)'s and the clocks are [`prob-stat-refresher` 2.3](../../prob-stat-refresher/lessons/02-03-continuous-distributions.md)'s. [`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md) burns a prize through a [contest success function](../../political-economy/reference.md#contest-success-function), where spending buys odds; here time buys them. A nucleus with two ways to decay is a race of two clocks as well ([`intro-nuclear-engineering` 1.3](../../intro-nuclear-engineering/lessons/01-03-radioactivity-decay-law.md), Problem 3). The one-shot relative is the [volunteer's dilemma](../../political-economy/reference.md#volunteers-dilemma): everyone would rather someone else gave in.
