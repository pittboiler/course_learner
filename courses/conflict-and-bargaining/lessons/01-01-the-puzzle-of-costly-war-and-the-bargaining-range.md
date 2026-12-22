# Conflict and Bargaining · Lesson 1.1: The puzzle of costly war and the bargaining range

> ⏱ ~15 min · Module 1: The bargaining model of war · Builds on: [`international-relations` 1.4](../../international-relations/lessons/01-04-1914-the-july-crisis-and-the-costly-war-puzzle.md), [`grad-game-theory` 3.5](../../grad-game-theory/lessons/03-05-bargaining.md) · Unlocks: [1.2](01-02-private-information-and-the-risk-return-trade-off.md), [1.4](01-04-power-shifts-and-preventive-war.md), [1.6](01-06-indivisible-stakes-and-war-as-a-commitment-problem.md)

## Why this matters

Aubrentia and Madrivelle, two invented states, both claim the province of Ellowick. Their general staffs agree about everything: Aubrentia would win a war seven times in ten, and the fighting would burn three tenths of what the province is worth. Suppose they fight anyway. Both governments could have worked out beforehand that some line on the map was worth more to each of them than the war. What stopped them from drawing it?

## The idea

[`international-relations` 1.4](../../international-relations/lessons/01-04-1914-the-july-crisis-and-the-costly-war-puzzle.md) asks this about July 1914, names it the [costly-war puzzle](../../international-relations/reference.md#costly-war-puzzle), and computes nothing. This lesson does the computing. War is a lottery with a bill attached: the odds decide who gets the prize, and the fighting destroys part of its value. Now offer each side a share of the prize equal to its odds, and skip the fighting. On average each gets what the war would have brought it, plus the bill it never paid. Both prefer that. So whenever war is costly there is a peaceful deal both sides like better, and around it a whole range of them.

Taken literally, the model predicts no war at all. That is its use. Wars happen, so every war must break at least one of the model's assumptions, and to explain a war is to say which one. The rest of this course is a list of the ways to break them.

The argument is James Fearon's, in "Rationalist Explanations for War" (*International Organization*, 1995). He does not conclude that war is irrational. He asks how leaders who weigh the risks and costs can still end up in one.

## The model

The set-up below is the [bargaining model of war](../reference.md#bargaining-model-of-war), and every later lesson starts from it.

**Players and timing.** Two states, A and B, dispute an issue worth 1 to each of them. A division gives A a share $x \in [0,1]$ and B the rest, $1-x$. Once a division is on the table, either state can refuse it and go to war, whether or not the other wants to. War gives the whole issue to A with probability $p$ and to B with probability $1-p$, and it costs A $c_A > 0$ and B $c_B > 0$ whoever wins. ($p$ is always a chance of winning, never the price or mixing probability it is in other courses.) Each side maximizes its expected payoff, and a side that is indifferent does not fight.

**Information.** The odds, the costs and the payoffs are common knowledge.

**Payoffs.** Peace at $x$ pays $x$ and $1-x$. The [war payoffs](../reference.md#war-payoff) are

$$\text{A: } \ p - c_A, \qquad\qquad \text{B: } \ 1 - p - c_B,$$

which add up to $1 - c_A - c_B < 1$. Costs are measured relative to the value of the issue (Fearon 1995, p. 387), so a small $c$ can mean cheap fighting or a prize so great that heavy losses look small beside it.

**Solving it.** A would rather fight than accept $x$ if and only if $x < p - c_A$. B would rather fight if and only if $1 - x < 1 - p - c_B$, that is $x > p + c_B$.

**Result 1 (the [bargaining range](../reference.md#bargaining-range)).** The divisions that neither side would rather fight over are those with

$$p - c_A \ \le\ x\ \le\ p + c_B .$$

Before any cut at 0 or 1 the range is $c_A + c_B$ wide, whatever $p$ is, and it is never empty, because the division $x = p$ always lies in it. *In words:* peaceful deals open up around the odds of war by exactly what war would burn.

Strictly inside the range both sides beat war: A by $x - (p - c_A)$, B by $(p + c_B) - x$. The two gains always sum to $c_A + c_B$, so moving $x$ only decides who gets how much of the saving. (At an end, one side is just indifferent.)

**Result 2 ([ex post inefficiency](../reference.md#ex-post-inefficiency)).** Whoever wins, both sides would have done better to hand the winner the issue without the war. If A wins, war leaves the two sides with $1 - c_A$ and $-c_B$, where a peaceful transfer leaves them $1$ and $0$; if B wins, the mirror image. *In words:* after the fact there is always a deal both sides wish they had signed.

Keep the two wastes apart. Result 1 is *ex ante*: it compares a division with the gamble, before anyone knows who would win. Result 2 is *ex post*: it compares outcomes once the winner is known.

**Which point?** The range does not say; [the point selected](../reference.md#selecting-a-point-in-the-range) depends on who can propose what. If A makes a take-it-or-leave-it demand it asks for $p + c_B$, the most B will concede; if B makes the offer, A gets $p - c_A$. An even split of the surplus gives

$$x = p + \tfrac12(c_B - c_A),$$

which is the [Nash solution](../../grad-game-theory/reference.md#bargaining-two-routes-to-one-split) with war as the disagreement point. (Rubinstein's alternating offers, derived beside it in [`grad-game-theory` 3.5](../../grad-game-theory/lessons/03-05-bargaining.md), are another selector.) The crisis models in this course use take-it-or-leave-it offers. War is then what the [reversion point](../../political-economy/reference.md#reversion-point) is to a voter facing an agenda setter: the worse it is for you, the more you can be made to give up.

**Comparative statics.**

- *Power sets the terms.* A rise in $p$ slides the whole range one for one and, before any cut, leaves its width alone. It changes the terms, not whether a deal exists.
- *Your cost is your opponent's opening.* A higher $c_B$ raises the most A can get; a higher $c_A$ lowers the least A will take. With everything known, a higher cost of war changes which deals are acceptable, not whether one exists.
- *A [status quo](../reference.md#status-quo-and-the-range) is safe while it fits the odds.* A division already in place is left alone if it lies inside the range, and challenged by the side it short-changes if it lies outside. So a crisis needs something to have drifted: the division, the odds or the costs. [1.4](01-04-power-shifts-and-preventive-war.md) moves the odds.

**When a threat is empty.** If $p + c_B > 1$, B's war payoff is negative: B would rather give up everything than fight. The range is cut at 1, and B has no [credible threat to fight](../reference.md#credible-threat-to-fight) ([`game-theory-refresher`](../../game-theory-refresher/reference.md#non-credible-threat)'s sense: it would not be carried out). A is in the same position when $p < c_A$.

**Where the model runs out.** Fearon states three assumptions. There is one true probability $p$ that A would win. (Here both sides know it, and each other's costs; [1.2](01-02-private-information-and-the-risk-return-trade-off.md) and [1.3](01-03-incentives-to-misrepresent.md) take such knowledge away.) Neither side likes risk for its own sake (Example 2). And the issue can be divided anywhere ([1.6](01-06-indivisible-stakes-and-war-as-a-commitment-problem.md)). The set-up holds two more: a division, once agreed, is kept ([1.4](01-04-power-shifts-and-preventive-war.md), [1.5](01-05-first-strikes-and-reciprocal-fear.md)), and each state is a [unitary actor](../../international-relations/reference.md#unitary-actor). Drop any of the five and the range can close, or stay open with nobody able to find a deal in it or trust one.

A [rationalist explanation](../reference.md#rationalist-explanation), in Fearon's sense, says why rational states, taken as unitary actors, missed a deal both preferred. Several familiar accounts, he argues, never get that far (Problem 3). He defends three: private information that a side has reason to misrepresent, [commitment problems](../reference.md#commitment-problem), and [indivisible issues](../reference.md#issue-indivisibility), which he finds less compelling than the other two. That sorts the four families of `international-relations` 1.4. *Uncertainty about resolve* is the first and [*prevention*](../reference.md#preventive-war) the second; *misperception* explains a war between rational states only if it rests on private information that someone will not share. [*Leaders' private gains*](../reference.md#leaders-private-gains) leave the unitary actor behind: Fearon sets them aside, though he thinks them important in practice, and Matthew Jackson and Massimo Morelli ("Political Bias and War", *American Economic Review*, 2007) model them ([3.5](03-05-the-leaders-gamble.md) and [6.2](06-02-winnable-wars-selection-and-the-selectorate.md) return to it).

As a description, "no war" is false but not absurd. In the Correlates of War project's record of militarized disputes (version 5.0), 106 of 2,436 between 1816 and 2014 reached war, about 4 percent. Those had already become militarized, so they are a [selected sample](../reference.md#selection-effect-in-crises) ([2.4](02-04-deterrence-and-selection-effects.md)).

## Picture

![A line from 0 to 1 showing Aubrentia's share of Ellowick. The odds of war, 0.7, are marked on it. A shaded band runs from 0.5 to 0.8, the bargaining range: its left part, 0.2 wide, is Aubrentia's cost of war and its right part, 0.1 wide, is Madrivelle's. Left of the band Aubrentia would rather fight, right of it Madrivelle would. Three dots mark Madrivelle's offer at 0.5, the even split at 0.65 and Aubrentia's demand at 0.8.](assets/01-01-fig1.svg)

The range reaches $c_A$ to the left of the odds and $c_B$ to the right; you will redraw this line in most later lessons.

## Worked examples

**Example 1 (clean): Ellowick.** Aubrentia is A and Madrivelle is B, with $p = 0.7$, $c_A = 0.2$ and $c_B = 0.1$.

- *War* is worth $0.7 - 0.2 = 0.5$ to Aubrentia and $0.3 - 0.1 = 0.2$ to Madrivelle. Together that is 0.7: the war burns 0.3.
- *The range* is $[0.5,\ 0.8]$, and its width is that same 0.3.
- *Which point:* Aubrentia would demand 0.8, Madrivelle would offer 0.5, and an even split of the surplus gives 0.65, where each side beats war by 0.15.
- *After the fact:* if Aubrentia wins, the two sides end with 0.8 and $-0.1$; handing over the province would have left them 1 and 0. If Madrivelle wins they end with $-0.2$ and 0.9, against 0 and 1.
- *Status quo:* if Aubrentia holds 0.4 of the province today, it will challenge that. If it holds 0.6, nobody will. If it holds 0.9, Madrivelle will.

**Example 2 (hard): a taste for risk.** Now let the odds be even, $p = 0.5$, and let war cost each side 0.1, measured in utility. A share $y$ is worth $u(y)$, with $u(0) = 0$ and $u(1) = 1$, so war is worth $0.5 - 0.1 = 0.4$ to each side whatever the shape of $u$. The shape decides [how large a share](../reference.md#risk-attitudes-and-the-range) is as good as war:

| Attitude to risk | $u(y)$ | Smallest share as good as war | Range |
|---|---|---|---|
| Neutral | $y$ | $0.4$ | $[0.4,\ 0.6]$ |
| Averse | $\sqrt{y}$ | $0.4^2 = 0.16$ | $[0.16,\ 0.84]$ |
| Loving | $y^2$ | $\sqrt{0.4} \approx 0.632$ | none |

Caution widens the range, since a sure share now beats a gamble with the same average. A love of risk closes it: the two smallest shares add up to about 1.265, more than there is to divide.

Has war then become efficient? No. Toss a coin for the whole province in peacetime and each side expects 0.5, against 0.4 from war. What fails is *division*, not agreement. And here the model stops. Whether the loser of the toss would hand over the province is a question it cannot ask, because it takes for granted that agreements are kept. That question is [1.6](01-06-indivisible-stakes-and-war-as-a-commitment-problem.md)'s.

## Watch out

- **You might think** the result says that war is irrational, but actually it says only that a deal both sides preferred existed. Rational leaders can miss it, and the next five lessons show how.
- **You might think** that when talks fail there was nothing to agree on, but actually the range can be wide open while the two sides fail to find a deal in it, or to trust one.
- **You might think** a low $c$ means a small war, but actually it means a cost that is small next to the prize. A ruinous war has a low $c$ too, if the prize is great enough.

## One-liner

> War burns value, so around the odds of war there is always a band of deals, as wide as the total cost, that neither side would rather fight over; to explain a war is to say why both sides missed it.

## Problems

**P1 (🟢)** *(Formal.)* Ellowick again, now in money. The province is worth 40 million crowns to each side, and either side values any part of it in proportion. Aubrentia would win a war, and with it the whole province, with probability $0.35$. War costs Aubrentia 4 million crowns and Madrivelle 8 million, whoever wins. Both sides are risk neutral and know all this, and a side that is indifferent does not fight.

(a) Find each side's war payoff, and the bargaining range, first in crowns and then as shares of the province.

(b) Three proposals would give Aubrentia land worth 9, 16 or 25 million, and Madrivelle the rest. For each, who, if anyone, would rather fight, and by how much does each side gain or lose compared with war?

**P2 (🟡)** *(Formal.)* Aubrentia is A and Madrivelle is B, as in Example 1, but with general $p$, $c_A$ and $c_B$. Madrivelle's cost of war rises from $c_B$ to $c_B + d$, with $d > 0$. Everything else stays fixed, everything is common knowledge, and a side that is indifferent accepts.

(a) Suppose neither end of the range is cut at 0 or 1, before or after the rise. Show how the settlement moves in three cases: Aubrentia makes a take-it-or-leave-it demand; Madrivelle makes a take-it-or-leave-it offer; the two split the surplus evenly.

(b) Now let $p = 0.85$ and $c_A = 0.05$, and let $c_B$ rise from $0.10$ to $0.25$. What is the most Aubrentia can get, before and after? What does Madrivelle's war payoff after the rise say about its threat to fight?

**P3 (🔴)** *(Exegetical; Diagnose.)* Four sentences from an invented history of the war over Ellowick by Ablestone, an invented historian:

> (a) "Each government expected to win more from the war than the war would cost it."
>
> (b) "There was no higher authority to stop them."
>
> (c) "Aubrentia was so much the stronger that it had no reason to bargain."
>
> (d) "The chancellor who took Aubrentia to war owned its arsenals, and the war enriched the chancellor's family while it impoverished the country."

Take the facts each sentence reports as true, one sentence at a time, and keep every assumption of the model that it does not deny. Can it close the bargaining range between those who decide? If not, say what remains to be explained. If so, name the assumption it denies. 40 words or fewer each.

<details>
<summary>Solutions</summary>

**P1** *(Formal.)*

(a) *War payoffs.* Aubrentia: $0.35 \times 40 - 4 = 10$ million. Madrivelle: $0.65 \times 40 - 8 = 18$ million. Together 28 of the 40, because the war burns 12.

*Range in crowns.* Aubrentia needs at least 10. Madrivelle needs at least 18, so it can leave Aubrentia at most $40 - 18 = 22$. The range runs from 10 to 22 million, and it is $4 + 8 = 12$ wide.

*Range as shares.* Divide by the stake: $c_A = 4/40 = 0.1$ and $c_B = 8/40 = 0.2$, so the range is $[0.35 - 0.1,\ 0.35 + 0.2] = [0.25,\ 0.55]$. Check: $0.25 \times 40 = 10$ and $0.55 \times 40 = 22$.

(b) Compare each side's part with its war payoff.

| Aubrentia gets | Madrivelle gets | Aubrentia against war | Madrivelle against war | Who would rather fight |
|---|---|---|---|---|
| 9 | 31 | $-1$ | $+13$ | Aubrentia |
| 16 | 24 | $+6$ | $+6$ | nobody |
| 25 | 15 | $+15$ | $-3$ | Madrivelle |

In every row the two gains add up to 12, the cost of the war. The middle row is the even split.

**Must hit, strict:**

- Costs become shares only after dividing by the value of the stake.

- Madrivelle's condition is read on what *it* keeps, $40$ minus Aubrentia's part, against 18.

- One side's refusal is enough for war: at 9 and at 25 the other side would be delighted with the deal.

**Wrong turns:** Using $p - c_A = 0.35 - 4$, which mixes shares with crowns. Comparing 25 with 18 and concluding that Madrivelle accepts: 25 is Aubrentia's part. Saying that at 9 million the total gain is still positive, so there will be peace; each side looks only at its own payoff.

---

**P2** *(Formal.)*

(a) Before the rise the range is $[p - c_A,\ p + c_B]$; after it, $[p - c_A,\ p + c_B + d]$. Only the upper end moves.

- *Aubrentia demands.* It asks for the most Madrivelle will accept, the upper end: from $p + c_B$ to $p + c_B + d$. The settlement moves by $+d$.

- *Madrivelle offers.* It gives the least Aubrentia will accept, the lower end $p - c_A$, which contains no $c_B$. The settlement does not move.

- *Even split.* From $p + \tfrac12(c_B - c_A)$ to $p + \tfrac12(c_B + d - c_A)$. The settlement moves by $+\tfrac12 d$.

So the rise pays Aubrentia only to the extent that Aubrentia has the power to propose.

(b) *Before:* $p + c_B = 0.95$, below 1, so the most Aubrentia can get is $0.95$. Madrivelle's war payoff is $0.15 - 0.10 = 0.05$, and it keeps exactly that.

*After:* $p + c_B = 1.10$, but no share exceeds 1. The most Aubrentia can get is $1$: a gain of $0.05$, although Madrivelle's cost rose by $0.15$.

Madrivelle's war payoff is now $0.15 - 0.25 = -0.10$. Giving up everything pays 0, which is better, so a threat to fight is not credible. Nothing Aubrentia can ask for would make Madrivelle carry it out.

**Must hit, strict:**

- (a) $+d$, $0$ and $+\tfrac12 d$, each tied to who proposes.

- (b) The cut at 1, and the comparison of $-0.10$ with 0.

**Wrong turns:** Letting $x$ reach $1.10$. Saying that a higher cost for Madrivelle helps Aubrentia whoever proposes: when Madrivelle makes the offer, it keeps the whole saving. Reading the negative war payoff as "Madrivelle loses the war": it would still win 15 percent of the time.

---

**P3** *(Exegetical.)*

**Must hit, strict:**

- (a) No. The sentence is true in Example 1, where war is worth $0.5$ and $0.2$, and the range there is $0.3$ wide. It compares war with nothing, not with a deal. Still to be explained: why both missed a division that paid each of them more than war.

- (b) No. It says why war was *possible*. Every division inside the range beats war for both sides whether or not anyone stands above them. Still to be explained: why they did not settle. (It starts to explain only once joined to a promise that nobody can enforce: [1.4](01-04-power-shifts-and-preventive-war.md).)

- (c) No. A high $p$ moves the range towards Aubrentia and never closes it: its width is $c_A + c_B$, or less if the top is cut at 1. Aubrentia has a reason to bargain: every division above $p - c_A$ pays it more than war does. Still to be explained: why it did not get one, when Madrivelle would have conceded anything up to $p + c_B$ (everything, if that exceeds 1).

- (d) Yes, it could. It denies that Aubrentia is a unitary actor: whoever decides gains from the war that the country loses by.

**Source:** (a) and (b) are two of the commonest explanations of war, and Fearon (1995) argues that neither, as usually stated, addresses the puzzle.

**Accept (a):** "It could, if the two governments also disagreed about the odds", provided the answer says that this is a further claim, which the sentence does not make ([1.3](01-03-incentives-to-misrepresent.md)).

**Going further on (d), not required:** Suppose the chancellor values land as the country does, but gains $k$ from a war where the country would lose $c_A$. The divisions that satisfy both the chancellor and Madrivelle are $[p + k,\ p + c_B]$, and there are none once $k > c_B$; in Example 1, once $k > 0.1$. If $k$ is smaller, the deal is only dearer. Between the two *countries* the range is as wide as ever.

**Wrong turns:** Grading the sentences as good or bad history: the facts in all four may be true. Accepting (a) because "both expected to gain", when the question is what they compared war with. Answering (c) with "the strong always fight". Calling (d) irrational: the chancellor may be calculating perfectly well.

**Model answer:** (a) No. Both war payoffs can be positive while the range is open, as in Example 1. What remains is why they passed up a division that paid both of them more. (b) No. It explains why nobody prevented the war, not why two governments that both preferred a settlement failed to reach one. (c) No. Strength moves the range in Aubrentia's favour and never closes it. What remains is why Aubrentia did not simply take the better terms. (d) Yes, possibly. It denies that the state is a unitary actor: the chancellor's gain from war can exceed what any division Madrivelle would accept can offer.

</details>

## Connections

- **Backward:** [`international-relations` 1.4](../../international-relations/lessons/01-04-1914-the-july-crisis-and-the-costly-war-puzzle.md) posed the puzzle in words, and its four families of answer are sorted above. The even split and the disagreement point are [`grad-game-theory` 3.5](../../grad-game-theory/lessons/03-05-bargaining.md)'s and [`game-theory-refresher` 4.1](../../game-theory-refresher/lessons/04-01-bargaining.md)'s. War here is simply what happens if there is no deal, not the option to walk out halfway through a long negotiation that `grad-game-theory` 3.5 calls an outside option.
- **Forward:** each later lesson of the module drops one assumption. [1.2](01-02-private-information-and-the-risk-return-trade-off.md) hides one side's cost of war, and [1.3](01-03-incentives-to-misrepresent.md) asks why it cannot simply announce it. [1.4](01-04-power-shifts-and-preventive-war.md) lets the odds move and [1.5](01-05-first-strikes-and-reciprocal-fear.md) lets them depend on who strikes first, so that promises cannot be kept. [1.6](01-06-indivisible-stakes-and-war-as-a-commitment-problem.md) makes the prize impossible to cut.
- **Sideways:** this is the [Coase theorem](../../grad-micro/reference.md#coase-theorem) of [`grad-micro` 6.3](../../grad-micro/lessons/06-03-externalities-coase-theorem.md) with armies: if bargaining is costless and deals are kept, the wasteful outcome is bargained away. [`institutions-and-development` 6.5](../../institutions-and-development/lessons/06-05-why-bad-institutions-survive-and-when-they-change.md) asks why that fails inside a state. Creditors facing a defaulting country are in the same position, since carrying out the sanction destroys what they could share: [`economics-of-debt` 6.3](../../economics-of-debt/lessons/06-03-bulow-rogoff-and-sanctions.md). [`political-economy` 3.5](../../political-economy/lessons/03-05-agenda-setters-and-veto-players.md) has the same take-it-or-leave-it logic with a budget in place of a province.
