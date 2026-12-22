# Conflict and Bargaining · Lesson 1.3: Incentives to misrepresent

> ⏱ ~15 min · Module 1: The bargaining model of war · Builds on: [1.2](01-02-private-information-and-the-risk-return-trade-off.md), [`political-economy` 1.4](../../political-economy/lessons/01-04-persuasion-and-the-media.md) · Unlocks: [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md), [3.1](03-01-fighting-as-information.md)

## Why this matters

Cadwinter, foreign minister of invented Balderanne, has a sensible-sounding plan. Before naming a demand, send Mendrasa a questionnaire: what would a war cost you? "Answer frankly," says the covering note, "so that our demand can be fair." In [1.2](01-02-private-information-and-the-risk-return-trade-off.md) war came only because one side did not know that number, and here a true answer could save a war. What will Mendrasa write, and what should Balderanne make of the reply?

## The idea

A war fought out of ignorance is a waste that both sides would rather avoid. So why does the side that knows not simply say? James Fearon ("Rationalist Explanations for War", *International Organization*, 1995) argued that private information explains a war only together with an [incentive to misrepresent](../reference.md#incentive-to-misrepresent) it. States exaggerate their will or their strength to win concessions or to deter. They hide capabilities when showing them would leave them exposed or spoil a first strike, and a willingness to fight so as not to look like the aggressor. [`international-relations` 1.4](../../international-relations/lessons/01-04-1914-the-july-crisis-and-the-costly-war-puzzle.md) said of 1914 that everyone had reasons to bluff; here is that remark as a model.

[`political-economy` 1.4](../../political-economy/lessons/01-04-persuasion-and-the-media.md) proved the key lemma: a speaker who wants the same response whatever the facts is not believed. This lesson puts it inside the bargaining model, then asks how much disagreement about who would *win* a peace can survive.

## The model

**Players and timing.** Balderanne (A) and Mendrasa (B) dispute a stake worth 1. As before, $x$ is A's share, $p$ its chance of winning a war and $c_A$ its cost of war.

1. Nature draws B's cost of war: $c_L$ with probability $q$ (B is [resolved](../reference.md#resolved-and-unresolved-types)), $c_H > c_L$ otherwise (unresolved), with $p + c_H \le 1$. Only B learns which; the rest is common knowledge.
2. B sends any message it likes. The message is free and binds nobody.
3. A demands a share $x$, once.
4. B accepts (also when indifferent) or fights.

**Payoffs.** A deal pays A $x$ and B $1-x$. War pays A $p - c_A$ and B $1-p$ minus its cost.

Without step 2 this is 1.2's two-type game. A chooses between the [safe demand](../reference.md#safe-demand) $p + c_L$, which nobody refuses, and the risky demand $p + c_H$, which the resolved type refuses. It takes the risk if and only if $q$ is below the [cut-off](../reference.md#two-type-demand-cutoff) $q^* = \frac{c_H - c_L}{c_H + c_A}$.

**What each type wants to be taken for.** Read B's payoff off A's belief:

| | A believes "resolved", demands $p + c_L$ | A believes "unresolved", demands $p + c_H$ |
|---|---|---|
| Resolved B gets | $1 - p - c_L$ | $1 - p - c_L$ (it fights) |
| Unresolved B gets | $1 - p - c_L$ | $1 - p - c_H$ |

The unresolved type gains $c_H - c_L$ by passing as resolved. No type ever gains by being taken for unresolved.

**Result 1 ([talk does not move the demand](../reference.md#cheap-talk-in-a-crisis)).** Let $q \ne q^*$. In every equilibrium A makes the demand it would have made without step 2, and the risk of war is what it was. *In words:* whatever a resolved state would say, an unresolved one would say too, so nothing said for free is evidence.

*Proof.* Take $q < q^*$. As in that lemma, the unresolved type sends only messages with the best chance of bringing the safe demand. Together those messages carry all of the unresolved type's probability and at most all of the resolved type's, so on average they leave A believing "resolved" with probability at most $q$. After at least one of them, then, A's belief is below $q^*$ and it makes the risky demand for certain. That message was among the best, so no message does better: A makes the risky demand whatever it hears. If $q > q^*$, beliefs average $q$ over all messages, so some message leaves A's belief above $q^*$ and brings the safe demand for certain. The unresolved type then sends only such messages. Any other can come only from the resolved type, so it too brings the safe demand. ∎

This is [babbling](../../political-economy/reference.md#cheap-talk). Fearon proves the same for a finite list of possible costs, provided that A does not randomize between demands, and adds that costly announcements change the conclusion. True answers *would* save the whole waste of war, but since A makes the demand, A would pocket the saving.

A [bluff](../reference.md#bluff) is the unresolved type's claim to be resolved. In equilibrium it is not a lie that is believed: A discounts the claim from everyone, and a state that would really fight has no free words to prove it.

**When talk works.** Suppose an unresolved state that has been treated as resolved then loses $k$. Pretending now gains it $c_H - c_L - k$, so the types can separate once $k \ge c_H - c_L$: the [cost of being believed](../reference.md#cost-of-being-believed). [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md) asks where such a cost comes from. And when speaker and listener want partly the *same* thing, even free talk can carry some information (Vincent Crawford and Joel Sobel, "Strategic Information Transmission", *Econometrica*, 1982). Result 1 is about opponents.

**A second ignorance: the odds.** Now let both costs be known, and let the sides disagree about $p$. A puts its own chance of winning at $p_A$. B puts *A's* chance at $p_B$ (not its own, which it puts at $1 - p_B$). A accepts any $x \ge p_A - c_A$, and B any $x \le p_B + c_B$.

**Result 2 ([mutual optimism](../reference.md#mutual-optimism)).** A division that both accept exists if and only if

$$p_A - p_B \le c_A + c_B .$$

*In words:* the sides may disagree about the odds by as much as war would cost them together, and no more. (With $p_A = p_B$ this is 1.1's [bargaining range](../reference.md#bargaining-range), never empty.)

The historian [Geoffrey Blainey](../reference.md#blainey-on-optimism) argued in *The Causes of War* (1973) that most wars start from a disagreement over who is stronger. Fearon has two objections. Blainey traces the optimism to moods and national feeling, which does not explain war between *rational* states. And disagreement is not necessary: 1.2 has war with $p$ agreed.

**Comparative statics.** Costlier war tolerates wider disagreement. Only the *difference* $p_A - p_B$ matters, not who is right. For talk, the more a bluffer stands to gain, the dearer proof must be.

**Where can different estimates come from?** If both sides start from a [common prior](../../game-theory-refresher/reference.md#common-prior), only from private evidence. Even then, Robert Aumann proved ("Agreeing to Disagree", *The Annals of Statistics*, 1976), two people with the same prior cannot hold [different estimates that are common knowledge](../reference.md#agreeing-to-disagree) between them. So a disagreement in the open needs [different priors](../reference.md#different-priors), as in Alastair Smith and Allan Stam's model ("Bargaining and the Nature of War", *Journal of Conflict Resolution*, 2004); others object that this assumes the disagreement instead of explaining it. With a common prior it lasts only while the estimates are not common knowledge, for instance because neither side's claims are believed: Result 1 again.

**Where the model runs out.** Result 1 assumes that B wants the same response whatever its type, and pays nothing to ask for it. Result 2 takes the estimates as given. Whether rational states would still hold them on the eve of war is disputed.

- Mark Fey and Kristopher Ramsay ("Mutual Optimism and War", *American Journal of Political Science*, 2007) [prove that they would not](../reference.md#fey-ramsay-result) in any game with a common prior where war is known to be wasteful, happens only if *both* sides choose it over a settlement that either can always have, and finds both aware, on its eve, that both are willing. The enemy's readiness is itself bad news about your chances.
- Branislav Slantchev and Ahmer Tarar ("Mutual Optimism as a Rationalist Explanation of War", same journal, 2011) [reply](../reference.md#slantchev-tarar-reply) that in a crisis one side can start a war alone. An optimistic state then makes a stingy offer, a strong opponent refuses it, and in their model war comes exactly when optimism is mutual.

Each result holds for its own games. The dispute turns on one question: [is war a mutual act or a unilateral one?](../reference.md#war-as-mutual-or-unilateral) Alexandre Debs (same journal, 2022) adds that readiness to fight may reveal high stakes rather than strength, so optimism can survive it, and applies this to July 1914.

## Picture

![Two number lines showing Balderanne's share. With separate reports, Mendrasa gives up to 0.47 and Balderanne wants at least 0.55, which leaves a gap of 0.08. With pooled reports, every share from 0.40 to 0.62 suits both sides.](assets/01-03-fig1.svg)

Example 2's quarrel before and after the staffs share their reports: nothing about the armies has changed.

## Worked examples

**Example 1 (clean): the questionnaire.** $p = 0.45$, $c_A = 0.05$, $c_L = 0.10$, $c_H = 0.25$, $q = 0.4$.

*Without it.* $q^* = 0.15/0.30 = 0.5 > 0.4$, so Balderanne makes the risky demand, $0.45 + 0.25 = 0.70$. War comes with probability 0.4, and Balderanne expects $0.6(0.70) + 0.4(0.40) = 0.58$.

*With it.* Mendrasa's payoffs:

| | believed resolved (demand 0.55) | believed unresolved (demand 0.70) |
|---|---|---|
| Resolved | 0.45 | 0.45 |
| Unresolved | 0.45 | 0.30 |

An unresolved Mendrasa gains 0.15 by ticking "a war would cost us little". So the box is ticked whatever the truth, the form carries no news, and demand and risk stay at 0.70 and 0.4. True answers would have given Balderanne $0.4(0.55) + 0.6(0.70) = 0.64$ and no war. The gain of 0.06 is the whole expected waste, $0.4 \times 0.15$, and would all have gone to the author of the form.

**Example 2 (hard): where optimism comes from.** Costs are 0.10 and 0.12, and known. Balderanne is strong (it wins with probability 0.8) or weak (0.2), equally likely. Each side's staff privately gets one report, independently right three times in four. Balderanne's says "strong", so $p_A = \frac34(0.8) + \frac14(0.2) = 0.65$. Mendrasa's says "weak", so $p_B = 0.35$. The gap, 0.30, exceeds 0.22. Balderanne wants at least 0.55, Mendrasa will give at most 0.47, and the range is closed by 0.08.

Pool the reports and they cancel: both sides put the odds at 0.5, and the range is $[0.40, 0.62]$. The war would rest on evidence that, if shared, would end the quarrel. But each staff would claim good news whatever its report said.

Now let each side see that the other is ready to fight. What follows depends on the rules.

- *War needs both.* An even split stands unless both choose war. War looks worth 0.55 to Balderanne and $1 - 0.35 - 0.12 = 0.53$ to Mendrasa, so both seem ready. But with the opposite report Mendrasa would value war at only 0.23 and take the split. Its readiness gives its report away. Balderanne's odds fall to 0.5, its war is worth 0.40, and it takes the split: Fey and Ramsay's logic.
- *War needs one.* Suppose instead that Balderanne's report is public, Mendrasa's is not, and refusing Balderanne's one demand means war. A Mendrasa with bad news accepts up to 0.86, one with good news only 0.62. Balderanne gives bad news probability $\frac58$, so demanding 0.86 is worth $\frac58(0.86) + \frac38(0.40) = 0.6875$, more than a safe 0.62. War comes with probability $\frac38$, exactly when both reports are good news to their owners: Slantchev and Tarar's logic.

Same reports, same costs: Result 2's inequality cannot say which kind of crisis this is.

## Watch out

- **You might think** private information explains a war, but actually it needs a partner: a reason not to reveal it truthfully.
- **You might think** Result 1 makes all talk worthless, but actually it covers free words between opponents. A cost of pretending, or a shared interest, lets words inform.
- **You might think** mutual optimism means that both sides expect to win, but actually only the gap counts. With $p_A = 0.45$, $p_B = 0.10$ and total costs of 0.30 there is no deal, though Balderanne expects to lose.
- **You might think** Fey and Ramsay proved that optimism cannot cause war, but actually they proved it for games in which either side can stop the war alone.

## One-liner

> Nothing said for free can prove resolve, because the unresolved would say it too; and disagreement about the odds closes the range only when it exceeds what war would cost both sides together.

## Problems

**P1 (🟢)** *(Formal.)* Balderanne will demand a share $x$ of a stake worth 1, once. Mendrasa then accepts (also when indifferent) or fights. Balderanne would win a war with probability $p = 0.55$, at a cost to itself of $c_A = 0.05$. Mendrasa's cost of war is 0.08 with probability 0.3 (resolved) and 0.20 otherwise (unresolved). Mendrasa knows which; Balderanne knows only the probabilities. Before the demand, Mendrasa's parliament may pass any resolution it likes, free of charge. A Mendrasa that is indifferent between two resolutions passes the true one.

(a) Find Balderanne's demand, the risk of war and Balderanne's expected payoff if no resolution is passed.

(b) The resolution on the table reads "we would sooner fight than give way". If it made Balderanne take Mendrasa for resolved, what would each type gain by passing it? Conclude what it is worth as evidence.

(c) Suppose now that an unresolved Mendrasa which has been taken for resolved afterwards suffers a loss $k$. Find the smallest $k$ at which the resolution separates the types, and Balderanne's expected payoff when it does.

**P2 (🟡)** *(Exegetical, strict.)* Four extracts from invented staff papers that Cadwinter keeps in a drawer in Balderanne:

> (i) "Our war games take the pass in three weeks. Mendrasa's, we hear, never lose it."

> (ii) "Their radar has a gap. If we showed them, they would see how badly a war would go for them, and they would close the gap by spring."

> (iii) "Our speeches should say that we will fight for every village. We would not, but they cannot know that."

> (iv) "They would keep any treaty this year. In five years they will be twice our size and will not need to."

Label each one *mutual optimism*, *a bluff*, *private information with a reason to hide it*, or *not about information at all*. Then, for each, name the assumption that must hold for it to lead towards war. 30 words or fewer for each extract.

**P3 (🔴)** *(Formal (a) · Exegetical (b), find the crux.)* Balderanne puts its own chance of winning at 0.7. Mendrasa puts Balderanne's chance at 0.4. War costs each side 0.1, as both know. The two governments started from the same prior; their estimates differ because each has a private report.

(a) Show that no division satisfies both. By how much must the gap in estimates shrink before one does? If only Mendrasa revises its estimate, at what value does a deal first become possible, and at what division?

(b) Two invented rulebooks for the crisis.

*The Long Fuse.* Either government may mobilize when it likes, in full view of the other, but no shot may be fired for a week. At any moment in that week either government, acting alone, can end the crisis by accepting an arbitrator's award that both already know: 0.55 to Balderanne. War starts only if the week ends and neither has.

*The Long Talk.* Ministers confer for a month and may say whatever they please. Then Balderanne names one demand. Mendrasa agrees to it, or the armies move that day.

In 150 words or fewer: under which rulebook does Fey and Ramsay's result apply, and why? Under which would Slantchev and Tarar say that optimism can bring war, and how? What single feature of a crisis divides the two articles?

<details>
<summary>Solutions</summary>

**P1** *(Formal.)*

(a) Two demands are worth considering: the safe one, $0.55 + 0.08 = 0.63$, and the risky one, $0.55 + 0.20 = 0.75$, which a resolved Mendrasa refuses. The cut-off is

$$q^* = \frac{0.20 - 0.08}{0.20 + 0.05} = 0.48 > 0.3,$$

so Balderanne takes the risk. It demands **0.75**, war comes with probability **0.3**, and it expects

$$0.7(0.75) + 0.3(0.55 - 0.05) = 0.525 + 0.15 = \mathbf{0.675},$$

against 0.63 from the safe demand.

(b) Taken for resolved, Mendrasa faces the demand 0.63; otherwise it faces 0.75.

- *Unresolved:* it gets $1 - 0.63 = 0.37$ if believed resolved and $1 - 0.75 = 0.25$ if not. It would gain **0.12**, which is $c_H - c_L$.
- *Resolved:* it gets 0.37 if believed (it accepts 0.63) and $1 - 0.55 - 0.08 = 0.37$ if not (it fights). It would gain **nothing**, and being indifferent it passes the resolution, which is true of it.

Both types pass it, so the belief stays at 0.3, the demand at 0.75 and the risk of war at 0.3. As evidence the resolution is worth nothing.

(c) An unresolved Mendrasa now gains $0.12 - k$ by passing it. It refrains once $k \ge 0.12$, and at $k = 0.12$ it is indifferent and tells the truth. So the smallest $k$ is **0.12**. Balderanne then demands 0.63 after the resolution and 0.75 without it, both are accepted, and it expects

$$0.3(0.63) + 0.7(0.75) = \mathbf{0.714}.$$

The gain over (a), 0.039, is the waste no longer risked: $0.3 \times (0.05 + 0.08)$.

**Must hit, strict:**

- The war branch pays Balderanne $p - c_A = 0.50$, not 0.
- The resolved type gets 0.37 either way: being believed does not help it here, because Balderanne makes the demand.
- The no-evidence conclusion comes from *both* types passing the resolution, not from anyone's dishonesty.

**Wrong turns:** Letting the resolution move the belief a little ("it must count for something"). If it did, unresolved Mendrasas would pass it for exactly that reason. In (c), setting $k$ equal to the unresolved type's whole cost of war, 0.20: what has to be taken away is the *gain* from pretending.

---

**P2** *(Exegetical.)*

**Must hit, strict:**

- (i) *Mutual optimism.* Each side rates its own chances above the rival's rating of them. It closes the range only if the gap in estimates exceeds the two costs of war together, and if hearing of the other's confidence leads neither to revise.

- (ii) *Private information with a reason to hide it.* Balderanne is stronger than Mendrasa knows. The assumption: showing the evidence destroys the advantage it proves, so Balderanne cannot correct Mendrasa's estimate without losing what makes it wrong.

- (iii) *A bluff.* The assumption: Mendrasa cannot tell this speech from the speech of a state that means it. For the same reason the speech should not move Mendrasa. It leaves Mendrasa in doubt, and a state in doubt may gamble.

- (iv) *Not about information at all.* Nothing is hidden: everyone knows who will be stronger and what that will mean. The assumption: nothing can bind Mendrasa to keep the treaty in five years. That is a commitment problem, [1.4](01-04-power-shifts-and-preventive-war.md)'s subject.

**Wrong turns:** Calling (ii) a bluff because something is concealed: a bluff claims more than one has, and here Balderanne has more than it can afford to claim. Calling (iv) optimism or distrust of Mendrasa's character: the paper grants that Mendrasa is sincere this year. In (i), stopping at "they disagree": disagreement smaller than the total cost of war leaves a deal.

**Model answer:**

(i) Mutual optimism. It leads to war only if the two estimates differ by more than war's total cost, and neither side revises on learning how confident the other is.

(ii) Private information with a reason to hide it. The proof of strength must destroy the strength, so Mendrasa goes on underestimating Balderanne.

(iii) A bluff. Mendrasa must be unable to tell it from a sincere threat; so it learns nothing, stays uncertain, and may take a risky line.

(iv) Not about information. Nobody can bind Mendrasa to the treaty once it is stronger, and both know that now.

---

**P3** *(Formal (a) · Exegetical (b).)*

(a) Balderanne accepts $x \ge 0.7 - 0.1 = 0.6$. Mendrasa accepts $x \le 0.4 + 0.1 = 0.5$. No $x$ does both. A deal needs $p_A - p_B \le 0.1 + 0.1 = 0.2$, and the gap is 0.3, so it must shrink by **0.1**. If only Mendrasa revises, it must raise its estimate of Balderanne's chance to **0.5**. The only division both then accept is **0.6** to Balderanne, and each is exactly indifferent between it and war.

**Must hit, strict (b):**

- *The Long Fuse* is Fey and Ramsay's kind of game. War is wasteful, it needs both governments to let the week run out, either can have the known award instead, and each sees that the other is holding out. Holding out is therefore bad news about one's own chances, and at least one side should prefer the award.

- *The Long Talk* is Slantchev and Tarar's. Refusal *is* war, and nothing guarantees a settlement to a side that wants one. An optimistic Balderanne demands too much, and a Mendrasa with good news refuses.

- The dividing feature: whether each side can, by itself, stop the war after seeing that the other is ready for it.

- Neither result refutes the other: they hold for different games.

**Wrong turns:** Sorting by the surface. The Fuse has mobilizations and the Talk has ministers, but a month of free talk between opponents teaches nothing (Result 1), while a week in which either side can call a halt changes everything. Writing "Fey and Ramsay show that private information does not cause war": they rule out one route, in one class of games.

**Model answer (b):** Fey and Ramsay's result applies to the Long Fuse. War there comes only if both governments let the week run out, and either can have the known award instead. At the outset both prefer war (0.6 against 0.55; 0.5 against 0.45). But each sees the other holding out, infers that its report is good, and lowers its own hopes, until at least one takes the award. Under the Long Talk, Slantchev and Tarar would say that optimism can bring war. The month of talk is free, so it reveals nothing. A Balderanne confident that its rival is weak demands too much; a Mendrasa with good news refuses, and refusal is war. What divides the articles is whether each side can stop the war alone once it has seen that the other is ready. Neither refutes the other; they describe different crises.

</details>

## Flashback

**From Lesson [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md) (The puzzle of costly war and the bargaining range):** *(Formal (a)–(b) · Exegetical (c).)* Two invented states share a river basin worth 1 to each: an old treaty gives Cormenth $0.40$ of it and Zeltolia the rest. War would cost Cormenth $0.15$ and Zeltolia $0.05$, whoever wins. Both are risk neutral, everything is common knowledge, and an indifferent side does not fight.

(a) Let $p$ be Cormenth's chance of winning. For which $p$ would neither side rather fight than keep the treaty?

(b) Cormenth rearms, and $p$ is now $0.70$. A Cormenth minister says: "The treaty gives us less than a war would. So there is nothing left to negotiate." Is the first sentence true? Find the bargaining range and the even split.

(c) What does the second sentence overlook, and what about the range did rearming change and not change? 50 words or fewer.

<details>
<summary>Solution</summary>

(a) Cormenth keeps the treaty if $0.40 \ge p - 0.15$, that is $p \le 0.55$. Zeltolia keeps it if $0.60 \ge 1 - p - 0.05$, that is $p \ge 0.35$. So the treaty is safe for $0.35 \le p \le 0.55$.

(b) True: war is worth $0.70 - 0.15 = 0.55$ to Cormenth, more than $0.40$. It is worth $0.30 - 0.05 = 0.25$ to Zeltolia, which can therefore leave Cormenth up to $0.75$. The range is $[0.55,\ 0.75]$. Peace saves $0.20$; half each gives Cormenth $0.55 + 0.10 = 0.65$ and Zeltolia $0.35$.

**Must hit, strict (a)–(b):**

- Each side compares its *own* treaty share with its *own* war payoff. The treaty survives a rise in $p$ up to $c_A$ above $0.40$, and a fall up to $c_B$ below it.

- The even split is $0.65$, not $0.70$, because the costs are unequal.

**Must hit, strict (c):**

- It takes a [status quo](../reference.md#status-quo-and-the-range) outside the range for an empty range.

- Rearming moved the range. Its width is still $0.20$, the total cost of war.

**Wrong turns:** Swapping the costs in (a), which gives $0.25$ to $0.45$. Reading the first sentence as a reason for war: it is a reason for a new line.

**Model answer (c):** The treaty is only one division. It no longer beats war for Cormenth, but every division strictly between 0.55 and 0.75 beats war for both sides. Rearming moved the range towards Cormenth. It did not narrow it: the width is still 0.20, what war would burn.

</details>

## Connections

- **Backward:** [1.2](01-02-private-information-and-the-risk-return-trade-off.md)'s two-type game gained a first move and lost nothing: the [risk-return trade-off](../reference.md#risk-return-trade-off) survives any amount of free talk. [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md)'s range reappears with two estimates of the odds in place of one. The lemma under Result 1 is [`political-economy` 1.4](../../political-economy/lessons/01-04-persuasion-and-the-media.md)'s, and [`grad-game-theory` 4.5](../../grad-game-theory/lessons/04-05-signaling-games-refinements.md) names cheap talk as the costless extreme of signalling.
- **Forward:** [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md) builds the missing $k$ out of [sunk costs](../reference.md#sinking-costs) and [tied hands](../reference.md#tying-hands). [3.1](03-01-fighting-as-information.md) finds a statement that nobody can fake, the result of a battle, and watches estimates [converge](../reference.md#convergence-of-expectations). [6.1](06-01-the-democratic-peace-formally-what-an-opposition-reveals.md) adds a second speaker with reasons of her own. [1.4](01-04-power-shifts-and-preventive-war.md) turns to wars in which nobody is ignorant of anything.
- **Sideways:** A vote for war that counts only if the enemy votes the same way should be cast as if the enemy had done so. That is the reasoning of the swing voter in [`political-economy` 1.3](../../political-economy/lessons/01-03-rational-ignorance-and-the-swing-voters-curse.md), who [conditions on being pivotal](../../political-economy/reference.md#conditioning-on-pivotality). [`epistemology` 4.5](../../epistemology/lessons/04-05-peer-disagreement.md) asks what you *ought* to believe when an [epistemic peer](../../epistemology/reference.md#epistemic-peer) disagrees; a peer there has the same evidence as you, the opposite of private information.
