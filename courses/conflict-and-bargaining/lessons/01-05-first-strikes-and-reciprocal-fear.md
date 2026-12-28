# Conflict and Bargaining · Lesson 1.5: First strikes and reciprocal fear

> ⏱ ~15 min · Module 1: The bargaining model of war · Builds on: [1.4](01-04-power-shifts-and-preventive-war.md), [`international-relations` 2.5](../../international-relations/lessons/02-05-nuclear-deterrence.md), [`history-of-political-thought` 3.3](../../history-of-political-thought/lessons/03-03-hobbes-matter-motion-and-the-state-of-nature.md) · Unlocks: [1.6](01-06-indivisible-stakes-and-war-as-a-commitment-problem.md), [2.3](02-03-brinkmanship-and-the-threat-that-leaves-something-to-chance.md)

## Why this matters

Two air forces sit within minutes of each other. Both commanders would rather go home. Both also know that whoever flies first tonight will catch the other's aircraft on the ground. For a man in that position, Hobbes wrote in *Leviathan* (1651, ch. XIII), there is no way to secure himself "so reasonable, as Anticipation". When is that true of two states that could both live with the peace they have? And can the mere thought that the other side believes it be enough to start the war?

## The idea

In [1.4](01-04-power-shifts-and-preventive-war.md) the odds of winning moved with time. Here they move with *who attacks first*. A division of the stake must then pass a harder test than [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md)'s. It is not enough that both sides like it better than war. Neither may do better by tearing it up tonight. There can be a wide range of deals that beat war and not one that is safe.

That problem needs no secret and no mistake. A second one does need doubt: I may strike only because I think you might, and you might only because you think I might. This lesson solves one model of each. [`international-relations` 2.4](../../international-relations/lessons/02-04-the-security-dilemma.md) told how two states that want only safety can frighten each other into arming. Here is the last step from there, to war.

Two words to keep apart. A [pre-emptive war](../reference.md#pre-emptive-war) answers an attack believed to be coming now; a [preventive war](../reference.md#preventive-war), 1.4's subject, answers a decline feared over years. What makes a war pre-emptive is what the attacker believed, not whether it was right (Jack Levy, "Preemptive and Preventive War", 2014). The legal question is separate, and turns on imminence: see [anticipatory self-defence](../../international-relations/reference.md#anticipatory-self-defence) in [`international-relations` 4.2](../../international-relations/lessons/04-02-the-law-of-force.md).

## The model

**Players and timing.** Belquore (A) and Oddervane (B) dispute a territory worth 1. A division gives A a share $x$ and B the rest, $1-x$. Once it is in place, either side can keep it or attack.

**Information.** Everything is known to both.

**Payoffs.** War gives the winner the whole territory and costs the sides $c_A$ and $c_B$. If A attacks first it wins with probability $p_f$. If B attacks first, A wins with probability $p_s < p_f$. Both are *A's* chances: $f$ for A first, $s$ for A struck. The gap $p_f - p_s$ is the [first-strike advantage](../reference.md#first-strike-advantage). So attacking first is worth $p_f - c_A$ to A and $1 - p_s - c_B$ to B. A side that does equally well either way keeps the division. Call a division [safe](../reference.md#safe-division) if neither side would rather attack first.

**Result 1 (safe divisions).** A must get at least $p_f - c_A$, and B at least $1 - p_s - c_B$. So the safe divisions are $[\,p_f - c_A,\ p_s + c_B\,]$, and there are some if and only if

$$p_f - p_s \;\le\; c_A + c_B .$$

*In words:* peace is safe only while the edge from striking first is worth no more than the whole cost of the war.

This is James Fearon's condition ("Rationalist Explanations for War", 1995, pp. 403–4). 1.1's [bargaining range](../reference.md#bargaining-range) is the case $p_f = p_s$. An edge eats into it from both ends, because each side must now be paid not to use its own first strike. If the advantage lies with the *defender*, he adds, the range widens.

**Why this is a commitment problem.** Say A strikes. The two war payoffs, $p_f - c_A$ and $1 - p_f - c_B$, add up to less than 1, so some division would have given both sides more. The same holds if B strikes. What is missing is not a deal but a [promise not to strike first](../reference.md#promise-not-to-strike-first), which nobody can enforce. It is 1.4's [commitment problem](../reference.md#commitment-problem), with the temptation tonight instead of years away.

**Comparative statics.** The safe range has width $(c_A + c_B) - (p_f - p_s)$. Costlier war widens it. Weapons that reward surprise narrow it; shelters, warning and dispersal widen it, by raising $p_s$ or lowering $p_f$. The [crisis stability](../../international-relations/reference.md#crisis-stability) of [`international-relations` 2.5](../../international-relations/lessons/02-05-nuclear-deterrence.md) is the extreme case: when each side's forces survive a first strike, the edge is close to zero and the cost of war enormous.

**Fear of fear.** So far each side knows what the other wants. Thomas Schelling, in "The Reciprocal Fear of Surprise Attack" (a chapter of *The Strategy of Conflict*, 1960), described something else, a [fear that feeds on itself](../reference.md#reciprocal-fear-of-surprise-attack). The small game below is this course's own, not his.

*Players, moves, information.* Two sides choose at once, Attack or Wait. Each knows its own $k$ (below), but not the other's.

*Payoffs.* If both wait, each gets 0. Attacking a side that waits costs the attacker $k$, the value of the peace it throws away (not 1.3's $k$). A war that both start costs each side $M$. Being struck while waiting costs $M + s$, so $s$ is what striking first saves (a number, not the label in $p_s$). The two $k$'s are independent and uniform on $[-\alpha_0,\ 1-\alpha_0]$. A small share $\alpha_0$ of types therefore has $k < 0$ and would [attack in cold blood](../reference.md#cold-blooded-types). All the rest want peace.

*Solution.* Suppose the other side attacks with chance $\alpha$. Attacking is worth $-\alpha M - (1-\alpha)k$, waiting $-\alpha(M+s)$. So attack if $(1-\alpha)k < \alpha s$, that is, if $k < s\alpha/(1-\alpha)$. The share of types below that cut-off is $\alpha_0 + s\alpha/(1-\alpha)$, or 1 if that is smaller. In a symmetric Bayes–Nash equilibrium it must equal $\alpha$ itself:

$$\alpha = \alpha_0 + \frac{s\,\alpha}{1-\alpha} \quad\Longleftrightarrow\quad \alpha^2 - (1+\alpha_0-s)\,\alpha + \alpha_0 = 0 .$$

**Result 2 (reciprocal fear).** Start from calm, where only the cold-blooded types attack, and let each side respond to the other's last level. If $s < (1-\sqrt{\alpha_0})^2$, the chance of attack climbs to the smaller root and stops there. The excess over $\alpha_0$ is [attack from fear alone](../reference.md#attack-from-fear-alone). If $s$ is larger than that [critical value](../reference.md#critical-value-of-striking-first), nothing stops the climb, and every type attacks. *In words:* a few real aggressors can make peaceful sides strike, and past a certain value of striking first, everybody does.

The critical value is where the roots vanish: there are any between 0 and 1 only while $1+\alpha_0-s \ge 2\sqrt{\alpha_0}$. And "everyone attacks" is an equilibrium at *every* $s > 0$, since nobody wants to wait for a certain blow. It is the bad equilibrium of the [assurance game](../../international-relations/reference.md#assurance-game).

**Two results, two stories.** Result 1 turns on the size of the edge and involves no doubt about what anyone wants. In Result 2 the climb starts from doubt. When an account of a crisis says that "each side feared the other's first strike", ask which it means.

**Where the model runs out.** *How big is the edge?* Fearon doubts that it closes the range outright, even in July 1914. He thinks it more plausible that it *narrows* the range, and so makes [1.2](01-02-private-information-and-the-risk-return-trade-off.md)'s bargaining failures likelier.

*How often does it happen?* Dan Reiter ("Exploding the Powder Keg Myth", *International Security*, 1995) searched the record since the Congress of Vienna and found [three pre-emptive wars](../reference.md#rarity-of-pre-emptive-war): Germany's in 1914, China's entry into the Korean War in 1950 and Israel's in 1967. Levy thinks even that list may be too long, and gives 1914 as his reason. But a danger that states see and pay to avoid leaves few wars to count. The three cannot show how much spending on shelters and warning, or how many concessions, the fear explains.

*Does fear really spiral?* Robert Powell ("Crisis Stability in the Nuclear Age", *American Political Science Review*, 1989) studied games that stay stable although striking first has an advantage; Fearon reports him as arguing that rational adversaries do not spiral. Result 2 shows what the spiral in this game needs: some type that would attack in cold blood. With $\alpha_0 = 0$ it never starts from calm.

*The assumption doing the work* in both models is that the edge is simply given. States also choose it, when they decide where to base their forces, so it too can be bargained over.

## Picture

![Two panels. Left: the share of my types that attack, plotted against the chance the other side attacks, with a straight line where the two are equal. A solid curve for a first-strike value of 0.54 starts at 0.04 and crosses the line at 0.10 and again at 0.40. A dashed curve for 0.70 starts at the same point and stays above the line throughout. Right: a close-up near zero, where a staircase between the solid curve and the line climbs from 0.04 in shrinking steps to 0.10, and the gap from 0.04 to 0.10 is marked as attacks from fear alone.](assets/01-05-fig1.svg)

Fear climbs the staircase until the curve meets the line; if the curve never meets it, fear climbs to certainty.

## Worked examples

**Example 1 (clean): an edge that eats the range.** War costs Belquore 0.12 and Oddervane 0.13.

- *No edge.* If Belquore wins with 0.55 whoever attacks, the range is $[0.55 - 0.12,\ 0.55 + 0.13] = [0.43,\ 0.68]$, of width 0.25.
- *An edge of 0.20.* Belquore now wins with 0.65 if it strikes first and 0.45 if struck. The safe divisions are $[0.53,\ 0.58]$. The edge has eaten 0.20 of the 0.25.
- *New missiles* raise 0.65 to 0.72. The edge is $0.27 > 0.25$, and $[0.60,\ 0.58]$ is empty.

Peace has not stopped being better than war. If Belquore strikes, it gets 0.60 and Oddervane $1 - 0.72 - 0.13 = 0.15$, and any division between 0.60 and 0.85 would have been better for both. If Oddervane strikes, the payoffs are 0.33 and 0.42, and any division between 0.33 and 0.58 would have been. But no single division answers both threats: at 0.59, say, *each* side does better by striking.

**Example 2 (hard): fear feeding on itself.** Let $\alpha_0 = 0.04$ and $s = 0.54$. Four types in a hundred would attack in cold blood.

- A side facing a 4 percent chance of attack strikes if $k < 0.54 \times 0.04/0.96 = 0.0225$. That makes $0.04 + 0.0225 = 0.0625$, or 6.25 percent.
- Facing 6.25 percent, 7.6 percent strike; then 8.4; and so on.
- The climb stops where $\alpha^2 - 0.5\alpha + 0.04 = 0$: at $\alpha = 0.10$.

So ten types in a hundred attack, and six of those ten want peace and would keep it if they were sure of the other side. The critical value is $(1 - 0.2)^2 = 0.64$. At $s = 0.60$ the chance of attack is about 13 percent; at $s = 0.70$ it is certain.

**Where it stops.** All this took a climb from calm as its story. The quadratic's other root, 0.40, is an equilibrium too, and so is "everyone attacks", at the same $s = 0.54$. Which one a crisis lands in depends on what each side expects of the other, and the game does not say.

## Watch out

- **You might think** a wide range of deals better than war makes peace safe, but actually safety is a different test. In Example 1 every division between 0.60 and 0.85 beats the war Belquore starts, and none is safe.
- **You might think** that if only 4 sides in 100 want war, the risk of attack is 4 percent, but actually the peaceful 96 respond to that risk, and to each other's response.
- **You might think** *pre-emptive* and *preventive* are two words for one thing, but actually the first answers an attack expected now, the second a decline feared over years. Reiter's count of three is of pre-emptive wars only.

## One-liner

> A large enough edge from striking first leaves no peace that both sides would keep, even with nothing hidden; and where motives are hidden, a few real aggressors can make those who want peace strike first.

## Problems

**P1 (🟢)** *(Formal.)* War costs Belquore 0.07 and Oddervane 0.06, in units of the territory they dispute. Belquore wins with probability 0.55 if it strikes first and 0.47 if Oddervane does. Everything is known to both, and a side that does equally well either way keeps the division.

(a) Find the safe divisions, as shares for Belquore.

(b) Belquore buys rockets that raise 0.55 to 0.62; the 0.47 does not change. Show that no division is safe.

(c) With the rockets in place, a warning system would raise Belquore's chance *when struck*. How high must that chance be for a safe division to exist again, and what is the division? Then, in one or two sentences: the system spoils Oddervane's own first strike. Compared with what can Oddervane still be better off, and compared with what is it not?

**P2 (🟡)** *(Exegetical.)* Hobbes, *Leviathan* (1651), ch. XIII, original spelling. *Diffidence* means distrust.

> And from this diffidence of one another, there is no way for any man to secure himselfe, so reasonable, as Anticipation; that is, by force, or wiles, to master the persons of all men he can, so long, till he see no other power great enough to endanger him: And this is no more than his own conservation requireth, and is generally allowed. Also because there be some, that taking pleasure in contemplating their own power in the acts of conquest, which they pursue farther than their security requires; if others, that otherwise would be glad to be at ease within modest bounds, should not by invasion increase their power, they would not be able, long time, by standing only on their defence, to subsist.

Three mechanisms are on the table: an *edge* from striking first, with everything known (Result 1); *doubt* about the other side, feeding on itself (Result 2); and odds that worsen with *time* (1.4).

(a) For each, quote the words that come nearest to it, or say that there are none.

(b) Which mechanism do the words "others, that otherwise would be glad to be at ease within modest bounds" matter most for? Who are Hobbes's "some" and "others" in this lesson's second model?

(c) In the first model, what must be true for one side or the other to gain from "Anticipation" *whatever* the division? Does the passage say it?

150 words or fewer in all, not counting quoted words.

**P3 (🔴)** *(Formal (a)–(b) · Exegetical (c).)* Belquore and Oddervane choose at once, Attack or Wait. If both wait, each gets 0. Attacking a side that waits costs the attacker $k$, which each side knows only for itself; the two $k$'s are independent and uniform on $[-0.09,\ 0.91]$. Being struck while waiting costs $s$ more than a war both start. Begin from calm, where only the types with $k < 0$ attack, and let each side respond to the other's last level of attack.

(a) For $s = 0.34$, find the chance of attack at which this settles, and say how much of it is due to fear alone.

(b) Find the value of $s$ beyond which every type attacks, and check directly that at $s = 0.55$ nothing stops the climb.

(c) The **invented** minister Grimthorne tells Belquore's cabinet: "Intelligence has shown that not one in ten of their possible governments wants war. So there is nothing to fear." In 60 words or fewer: what does the model say is missing from this?

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) Belquore must get at least $0.55 - 0.07 = 0.48$. Oddervane must get at least $1 - 0.47 - 0.06 = 0.47$, so Belquore gets at most $0.53$. The safe divisions are $[0.48,\ 0.53]$. Check: the width is $0.13 - 0.08 = 0.05$.

(b) Belquore now needs $0.62 - 0.07 = 0.55$, and Oddervane still leaves it at most $0.53$. The interval $[0.55,\ 0.53]$ is empty: the edge, $0.62 - 0.47 = 0.15$, exceeds the total cost of war, $0.13$.

(c) A safe division exists if $0.62 - p_s \le 0.13$, so $p_s \ge 0.49$. At exactly $0.49$ the bounds are $0.62 - 0.07 = 0.55$ and $0.49 + 0.06 = 0.55$, so the only safe division gives Belquore $0.55$ and Oddervane $0.45$.

Oddervane is better off than in the war in which Belquore strikes first, which pays it $1 - 0.62 - 0.06 = 0.32$. It is not better off than if it had struck first itself before the system was built: that was worth $1 - 0.47 - 0.06 = 0.47$.

**Must hit, strict:**

- Both probabilities are *Belquore's* chances, so Oddervane's first strike is worth $1 - p_s - c_B$.

- The test in (b) compares the edge with the *sum* of the costs, or shows that the two bounds cross.

- In (c), $p_s \ge 0.49$, with the single division $0.55$.

- The two comparisons: $0.45$ against $0.32$ when struck, and against $0.47$ when striking first.

**Wrong turns:** using $1 - p_f$ for Oddervane's chance when Oddervane strikes; asking for $p_s \ge 0.62$, as if the whole edge had to go; concluding that a better defence for one side can only threaten the other. Here it is what lets both keep a peace.

---

**P2** *(Exegetical)*

**Must hit, strict (a):**

- *Edge:* "no way for any man to secure himselfe, so reasonable, as Anticipation" comes nearest, since moving first is the best protection. "None" is also right if the reason is given: Hobbes does not say that striking first improves the odds.

- *Doubt:* "from this diffidence of one another", or "there be some, that taking pleasure in contemplating their own power".

- *Time:* "they would not be able, long time, by standing only on their defence, to subsist".

**Must hit, strict (b):**

- Doubt. These people want peace and attack only because of what others may be.

- "Some" are the types with $k < 0$, who attack in cold blood. "Others" are types with $k > 0$, who attack from fear alone.

- Also right: time as the mechanism, if "long time … to subsist" is given as the reason. The identification of "some" and "others" is required either way.

**Must hit, strict (c):**

- The edge must exceed the *joint* cost of fighting, $p_f - p_s > c_A + c_B$.

- The passage does not say so. It gives neither the size of the edge nor the cost of fighting; it says only that anticipation is the most reasonable way to be secure.

**Wrong turns:** "Hobbes says that people are aggressive" (only "some" are); reconstructing the whole argument instead of matching words to mechanisms; answering (c) with "$p_f > p_s$", since an edge smaller than the joint cost leaves safe divisions.

**Model answer:** (a) Edge: "no way … so reasonable, as Anticipation", though he never says that striking first improves the odds. Doubt: "from this diffidence of one another". Time: "not be able, long time, by standing only on their defence, to subsist". (b) Doubt. The "others" would keep the peace if they could count on their neighbours. In the second model, "some" are the types with negative $k$, who attack in cold blood; "others" have positive $k$ and attack from fear alone. (c) The edge from striking first must be worth more than both sides' costs of war added together. The passage does not say so. It ranks anticipation above other ways of being secure, and never says how much moving first gains or what fighting costs.

---

**P3** *(Formal (a)–(b) · Exegetical (c))*

(a) If the other side attacks with chance $\alpha$, a type attacks when $(1-\alpha)k < s\alpha$, so the share attacking is $0.09 + 0.34\,\alpha/(1-\alpha)$. Setting it equal to $\alpha$ and multiplying by $1-\alpha$,

$$\alpha^2 - (1 + 0.09 - 0.34)\,\alpha + 0.09 = \alpha^2 - 0.75\,\alpha + 0.09 = 0,$$

$$\alpha = \frac{0.75 \pm \sqrt{0.5625 - 0.36}}{2} = \frac{0.75 \pm 0.45}{2} = 0.15 \ \text{ or } \ 0.60 .$$

The climb starts at $0.09$ and stops at the first root it meets, $0.15$. Check: $0.09 + 0.34 \times 0.15/0.85 = 0.09 + 0.06 = 0.15$. Of the 15 percent, 9 are cold-blooded and 6 attack from fear alone.

(b) The critical value is $(1 - \sqrt{0.09})^2 = 0.7^2 = 0.49$. At $s = 0.55$ the equation is $\alpha^2 - 0.54\,\alpha + 0.09 = 0$, with discriminant $0.2916 - 0.36 < 0$. It has no root, so the response always lies above the last level, and the climb ends only when every type attacks.

**Must hit, strict (a)–(b):**

- The cut-off $k < s\alpha/(1-\alpha)$, and the fixed point it gives.

- The smaller root, $0.15$, because the climb begins below it; $0.06$ of it from fear.

- The critical value $0.49$, and a negative discriminant at $0.55$ (or iterates that keep growing past every level).

**Must hit, strict (c):**

- The chance that *they* attack also depends on what they think *we* may do, and so on how much striking first would save.

- A number from the model: with 9 percent wanting war, the chance of attack is 15 percent at $s = 0.34$, and certainty at $s = 0.55$.

**Wrong turns:** taking the larger root; stopping after one round of responses; answering (c) by doubting the intelligence, which the model accepts.

**Model answer (c):** The figure counts the governments that want war, not those that would attack. A government that wants peace may still strike if it fears that we will, and ours may do the same. With 9 percent wanting war, the chance of attack is 15 percent when striking first saves 0.34, and certain when it saves 0.55.

</details>

## Flashback

**From Lesson [1.3](01-03-incentives-to-misrepresent.md) (Incentives to misrepresent):** *(Formal (a) · Exegetical (b).)* Gardovia and Tamholme (invented) dispute a port worth 1 to each. War would cost Gardovia $0.08$ and Tamholme $0.12$, as both know. Gardovia has broken Tamholme's army code and puts its own chance of winning at $0.75$. Tamholme knows nothing of this and puts Gardovia's chance at $0.45$. Gardovia will make one demand; Tamholme accepts (also when indifferent) or fights.

(a) Take the estimates as given and show that no division suits both. If Gardovia first showed the decoded messages, Tamholme would change its code, and both would put Gardovia's chance at $0.50$. Does Gardovia show them? Above what figure, in place of $0.50$, would it?

(b) A minister suggests telling Tamholme only that Gardovia has "a decisive secret advantage". What does 1.3 predict, and why? 60 words or fewer.

<details>
<summary>Solution</summary>

(a) Gardovia wants at least $0.75 - 0.08 = 0.67$. Tamholme gives at most $0.45 + 0.12 = 0.57$. No division suits both: the estimates differ by $0.30$, and war costs the two together only $0.20$.

If the messages are shown, Tamholme gives up to $0.50 + 0.12 = 0.62$, and Gardovia demands that. But it expects $0.67$ from keeping the secret and fighting. So it does not show them.

If showing them left the chance at $p$, the demand would be $p + 0.12$, which beats $0.67$ if and only if $p > 0.55$. Gardovia can afford to lose up to $0.20$ of its chance by proving its case: again the total cost of war.

**Must hit, strict (a):**

- The gap in estimates, $0.30$, against the *sum* of the costs, $0.20$.

- $0.62$ is compared with $0.67$, the value of fighting with the secret kept, and the cut-off is $0.55$.

**Must hit, strict (b):**

- Nothing changes. A Gardovia with no advantage would say the same, since Tamholme concedes more the higher it puts Gardovia's chance. [Free words](../reference.md#cheap-talk-in-a-crisis) are no evidence.

- Being true does not help the claim.

**Wrong turns:** Comparing $0.62$ with $0.42$, the value of war once the code is changed. Calling the claim a bluff: it is true, and it fails because a bluffer would make it too.

**Model answer (b):** Nothing changes. A Gardovia without any advantage would say the same, because Tamholme gives up more when it thinks Gardovia likelier to win. So the claim, though true, is no evidence: Tamholme stays at 0.45, and there is still no deal. The messages would be evidence, but showing them destroys the advantage they prove.

</details>

## Connections

- **Backward:** [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md)'s range is the case with no edge, and [1.4](01-04-power-shifts-and-preventive-war.md)'s missing promise returns here with a deadline of tonight. [`history-of-political-thought` 3.3](../../history-of-political-thought/lessons/03-03-hobbes-matter-motion-and-the-state-of-nature.md) sets out Hobbes's argument from distrust, step by step; Problem 2 matches [his words on anticipation](../reference.md#hobbes-on-anticipation) to this module's mechanisms.
- **Forward:** [1.6](01-06-indivisible-stakes-and-war-as-a-commitment-problem.md) asks whether 1.4's problem and this one are a single problem. [2.3](02-03-brinkmanship-and-the-threat-that-leaves-something-to-chance.md) turns the shared danger of a crisis into a bargaining tool ([brinkmanship](../reference.md#brinkmanship)), [4.1](04-01-civil-war-as-bargaining-with-the-state.md) moves inside a state, and [5.1](05-01-the-security-dilemma-formally-trust-and-reassurance.md) asks how a side that wants only peace can prove it.
- **Sideways:** [`international-relations` 2.4](../../international-relations/lessons/02-04-the-security-dilemma.md)'s offense-defense balance and [2.5](../../international-relations/lessons/02-05-nuclear-deterrence.md)'s second-strike forces are ways of asking how large the edge is. Barry Posen applies the same worry to neighbours whose state has collapsed, in [`comparative-politics` 5.3](../../comparative-politics/lessons/05-03-explaining-ethnic-conflict.md) ([ethnic security dilemma](../../comparative-politics/reference.md#ethnic-security-dilemma)). The [pre-emptive coup](../../institutions-and-development/reference.md#pre-emptive-coup) of `institutions-and-development` is a different use of the word: allies who strike at a ruler while they still can. What mobilization really meant in each army of 1914 is worked out in [`road-to-1914` 7.1](../../road-to-1914/lessons/07-01-the-timetable.md).
