# Conflict and Bargaining · Lesson 5.4: Arming under the shadow of a bargain

> ⏱ ~15 min · Module 5: Security, arming, alliances and coercion · Builds on: [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md), [1.4](01-04-power-shifts-and-preventive-war.md), [5.3](05-03-arms-races-the-richardson-model.md), [`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md), [`grad-game-theory` 3.3](../../grad-game-theory/lessons/03-03-repeated-games-finite-infinite.md), [`international-relations` 2.6](../../international-relations/lessons/02-06-nuclear-proliferation-and-arms-control.md) · Unlocks: [5.5](05-05-alliances-credibility-entrapment-and-abandonment.md), [6.4](06-04-trade-agreements-as-repeated-games.md), [6.5](06-05-escape-clauses-cooperation-under-noise.md)

## Why this matters

Habriven and Tilvandra, two invented states, share the river Ullenwater and have never fought over it. Every spring they meet, divide the year's wealth, and sign. Every winter, before the meeting, each spends more than a third of all it has on an army that will not be used. Neither is irrational, and neither is planning an attack. What are they paying for, and could the bill grow until war was the cheaper course?

## The idea

[1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md) took the odds of winning as given. States buy them. Even when nobody wants a war, your share of a peaceful deal depends on what would happen if the talks broke down, so weapons raise your share without being fired: you buy [arms as an outside option](../reference.md#arms-as-outside-option). Your rival reasons the same way, the two purchases cancel, and both end up poorer. Peace has a price, and it falls due every year.

[5.3](05-03-arms-races-the-richardson-model.md)'s states reacted to each other by habit. Here they choose, weighing [guns against butter](../reference.md#guns-versus-butter). The model asks how much they arm, whether a treaty can stop them, and when armed peace costs more than war.

## The model

This is a teaching version in the guns-and-butter tradition of Stergios Skaperdas ("Cooperation, Conflict, and Power in the Absence of Property Rights", *American Economic Review*, 1992), Robert Powell ("Guns, Butter, and Anarchy", *American Political Science Review*, 1993), Jack Hirshleifer ("Anarchy and Its Breakdown", *Journal of Political Economy*, 1995) and James Fearon ("Cooperation, Conflict, and the Costs of Anarchy", *International Organization*, 2018). The closed forms are ours.

**Players and timing.** A and B each have resources $R$. (1) At the same moment each buys arms, $m_A$ and $m_B$. The rest becomes output, $Y = 2R - m_A - m_B$, and all of it is open to dispute. (2) Both see the arms. War would destroy a fraction $\varphi$ of $Y$ and give the winner everything left; A would win with probability $p = m_A/(m_A+m_B)$, or one half if nobody is armed. (3) They bargain instead, and split equally what war would have destroyed.

The formula for $p$ is the [contest success function](../../political-economy/reference.md#contest-success-function) of [`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md), with decisiveness 1 (there $R$ was the prize; here it is what each side starts with). What is new is that the prize shrinks as the two compete for it.

**Payoffs.** War would give A $Y(1-\varphi)p$. The bargain adds half of the $\varphi Y$ saved:

$$u_A = Y\left[(1-\varphi)p + \tfrac{\varphi}{2}\right].$$

The bracket is the midpoint of 1.1's [bargaining range](../reference.md#bargaining-range), with war costs $\varphi p$ and $\varphi(1-p)$. B's payoff is the same with $1-p$.

**Solution.** Suppose both hold $m$. One more weapon costs A half a unit of output, since half is its share. It raises $p$ by $m_B/(m_A+m_B)^2 = 1/(4m)$, worth $(1-\varphi)/(4m)$ of an output of $2R-2m$. A stops where the two are equal (each payoff is concave in one's own arms):

$$\frac{(1-\varphi)(2R-2m)}{4m} = \frac12 .$$

**Result 1 ([arming in the shadow of a bargain](../reference.md#arming-in-the-shadow-of-a-bargain)).** With a bargain ahead, each side buys

$$m^* = \frac{(1-\varphi)R}{2-\varphi}$$

and ends with $R - m^* = R/(2-\varphi)$. No other pair of purchases is an equilibrium, and no war occurs. If both expected to fight, each would buy $R/2$. *In words:* nobody fights and both pay; the arms are the premium each pays on its outside option. The waste that 1.1 found in [war](../reference.md#ex-post-inefficiency) has moved into the peace.

**Comparative statics.**

- *Destruction.* $m^*$ [falls as $\varphi$ rises](../reference.md#destructiveness-effect), because winning is worth less of what is on the table. In this model, a more destructive war buys a cheaper peace.
- *Resources.* Double $R$ for both and arms double: a richer pair spends more, but the same fraction.

**Can they agree not to?** Both would prefer a ban, worth $R$ each. In a single round it fails: against no arms at all, a token force lifts $p$ from one half to one. Year after year, a treaty can hold because a breach would end it ([the grim-trigger comparison](../../grad-game-theory/reference.md#repeated-games-discounting-algebra-and-the-cooperation-threshold)). Let $g$ be what a breach gains in its year (a gain here, not a guarantor's strength), and $V$ what the treaty is worth to each side per year, over no treaty. Suppose a breach is proved by the year's end with probability $d$; proof ends the treaty for good, and an unproved breach changes nothing.

**Result 2 ([minimum detection rate](../reference.md#minimum-detection-rate)).** With discount factor $\delta$, each side complies while the other does if and only if $g \le d\,\delta V/(1-\delta)$, that is

$$d \ \ge\ d_{\min} = \frac{g(1-\delta)}{\delta V} .$$

*In words:* the more a breach pays and the less the treaty is worth, the surer proof has to be. ([`political-economy` 3.3](../../political-economy/lessons/03-03-the-commons-and-common-pool-resources.md)'s P2 does this for a commons.) So verification has a price, and [a treaty that asks for less can be easier to keep](../reference.md#limits-easier-than-bans) than one that asks for more: Example 1.

**Why arms control is rare.** Andrew Coe and Jane Vaynman ("Why Arms Control Is So Rare", *American Political Science Review*, 2020) argue that the main obstacle lies in monitoring itself. Inspection must show enough to prove compliance, yet not so much that it endangers the state inspected; where nothing does both, control fails though both would gain. This is the [transparency–security trade-off](../reference.md#transparency-security-trade-off). Intrusive inspection has sometimes been accepted. The INF Treaty, signed on 8 December 1987, allowed each side 20 short-notice inspections a year at first; 2,692 missiles were eliminated, and the treaty ended on 2 August 2019. New START [expired](../../international-relations/reference.md#new-start-expiry) on 5 February 2026 with no successor as of December 2026 ([the record](../../international-relations/reference.md#arms-control-record)). World military spending in 2025 was 2,887 billion US dollars at current prices, 2.5 percent of world GDP (SIPRI, April 2026).

**When armed peace costs more than war.** Now put arms into [1.4](01-04-power-shifts-and-preventive-war.md)'s world. A pie of 1 is divided every year for ever. The odds stay at $p$, but only because the two sides spend $m_A$ and $m_B$ every year to hold them there (this year's is already spent). War costs $c_A$ and $c_B$ once; its winner takes every pie from this year on and never needs the arms again. A accepts a yearly share $x$ if and only if

$$\frac{x - \delta m_A}{1-\delta} \ \ge\ \frac{p}{1-\delta} - c_A ,$$

and B's condition is the mirror image.

**Result 3 ([armed peace dearer than war](../reference.md#armed-peace-dearer-than-war)).** The peaceful divisions are

$$\left[\,p - (1-\delta)c_A + \delta m_A,\ \ p + (1-\delta)c_B - \delta m_B\,\right],$$

and there are none if and only if

$$\frac{\delta(m_A+m_B)}{1-\delta} > c_A + c_B .$$

*In words:* no deal exists once the discounted bill for all future arms exceeds the one-time cost of war. Uneven shares over time cannot help, because it is the joint total that falls short. Nothing is hidden, unlike in [1.2](01-02-private-information-and-the-risk-return-trade-off.md), and power does not shift past 1.4's [threshold](../reference.md#power-shift-threshold): this is a third route to war. Fearon (2018) has a relative of it, also with no doubt about the other side's type: arming to deter lowers what a state gets from the status quo, which makes attack more tempting and obliges its rival to arm more.

**Where the model runs out.** In Results 1 and 2 the assumption doing the work is the *ratio* contest: against nobody, a token force is as good as an army. That makes a total ban look hopeless and a small cap look good; where a handful of weapons decides nothing, a ban is easier. Arms are also bought once and seen: if purchases could be hidden, the bargain would be 1.2's. Result 2's doubt about proof is therefore an addition to the model, with $g$ taken as given. Result 3 fixes the arms bill. If both could believably promise to cut it, a range could reopen, so the treaty problem stands behind the third route too. As for evidence, Coe and Vaynman test their account on Iraq after the Gulf War, the great powers between the world wars, and the Cold War: together, by their count, almost 40 percent of all global arming in two centuries. That is evidence about why arms control fails, not a test of the formulas here.

## Picture

![A state's yearly payoff plotted against its own arms, from 0 to 16, when each state has 16 to spend and war would destroy two fifths of output. The solid curve, with the rival holding 6 and a bargain ahead, starts at 5.2, peaks at a payoff of 10 when own arms are also 6, and then falls. The lower dashed curve, with the rival holding 8 and war ahead, peaks at a payoff of 4.8 at 8. A horizontal line at 16 marks the payoff if both disarmed.](assets/05-04-fig1.svg)

Each hump peaks where a state's arms equal its rival's, and both peaks lie well below the line that both would reach unarmed.

## Worked examples

**Example 1 (clean): the Ullenwater.** $R = 16$ each, $\varphi = 0.4$. Then $m^* = 0.6 \times 16/1.6 = 6$. Output is 20, and each ends with 10. Unarmed, each would have 16; expecting war, each would buy 8 and could expect $16 \times 0.6 \times 0.5 = 4.8$.

*Treaties.* Under a total ban a token force takes a share of nearly $0.6 + 0.2 = 0.8$ of the 32. Under a cap of 2 each, complying pays half of 28. The best breach maximizes $(30-m)\left(\frac{0.6m}{m+2} + 0.2\right)$, which gives $m = \sqrt{48} - 2 \approx 4.93$.

| | Total ban | Cap of 2 each |
|---|---|---|
| Complying pays | 16 | 14 |
| The best breach pays | nearly 25.6 | 15.71 |
| $g$ | 9.6 | 1.71 |
| $V$ (over 10 with no treaty) | 6 | 4 |
| Lowest $\delta$ if every breach is proved, $g/(g+V)$ | 0.615 | 0.30 |
| Lowest $d$ at $\delta = 0.8$, $g/(4V)$ | 0.40 | 0.107 |

The ban is worth more, but a breach of it pays over five times as much. At $\delta = 0.8$, monitors who prove one breach in five can hold the cap and not the ban.

**Example 2 (hard): armed peace dearer than war.** $p = 0.6$, $c_A = c_B = 0.4$, $\delta = 0.9$, and each side spends 0.06 a year.

- A takes no less than $0.6 - 0.04 + 0.054 = 0.614$ a year; B gives no more than $0.6 + 0.04 - 0.054 = 0.586$. No deal exists, though both know everything and the odds never move.
- The bill: $0.12 \times 0.9/0.1 = 1.08$ for all future arms, against 0.8 for the war.
- At 0.03 each the range is back: $[0.587, 0.613]$. The switch comes at joint arms of $0.08/0.9 \approx 0.089$ a year.

Here the model strains. It assumes that victory ends the arms bill. Suppose the winner had to keep spending $o$ a year from next year on, to hold what it won. War then saves only $0.12 - o$ a year, and the range reopens once $o$ passes $0.12 - 0.089 = 0.031$. So the answer turns on what victory costs to keep, which the model takes as zero. Nor does it say who attacks, only that no division satisfies both.

## Watch out

- **You might think** arming is cheap because it costs only money, but actually [one year of arms](../reference.md#pitfall-one-year-of-arms) is the wrong thing to set against a whole war. Add up the years first.
- **You might think** unused weapons achieved nothing, but actually each side's share rests on them: drop yours alone and you get 5.2 in Example 1, not 10. What they cannot do is raise the *joint* total; they lower it.
- **You might think** Result 1 recommends more destructive weapons, but actually it says that arming pays less when war destroys more, in a model where war never happens by accident.
- **You might think** an empty range makes war the sensible policy, but actually it says that no division beats war for both *at this arms bill*. A lower bill brings the deals back.

## One-liner

> Weapons that are never fired still buy a share of the peace, so rivals pay for them every year, and if the bill for all those years outgrows the cost of one war, no peaceful division is left.

## Problems

**P1 (🟢)** *(Formal (a) · Exegetical (b).)* Two states each have resources of 21. At the same moment each buys arms; what is left of the 42 is output. Both see the arms. War would destroy a fraction $\varphi$ of output and give the rest to the winner, and A would win with probability $m_A/(m_A+m_B)$, or one half if nobody is armed. They bargain instead, and split equally what war would have destroyed.

(a) Find each side's arms and final payoff at $\varphi = 0.25$, and again at $\varphi = 0.6$.

(b) In one sentence: why does the more destructive war leave both better off in this model?

**P2 (🟡)** *(Formal (a)–(c) · Exegetical (d).)* A cap on arms pays each of two states 12 a year. With no treaty each gets 9 a year. A state that breaches the cap gets 15 in that year instead of 12. The discount factor is $\delta = 0.8$. A breach is proved at the end of its year with probability $d$, and proof ends the treaty for good; an unproved breach changes nothing. An indifferent state complies.

(a) Find $d_{\min}$.

(b) Satellites give $d = 0.15$. Does the treaty hold?

(c) On-site inspectors give $d = 0.4$, but they also learn where each side's defences are weak. That exposure costs each state $e$ in every year the treaty is in force, a year of breach included. For which $e$ does the treaty hold?

(d) Let $e = 1.5$. In 60 words or fewer: would both states prefer the inspected treaty to no treaty, does it hold, and which obstacle to arms control does this show?

**P3 (🔴)** *(Formal (a)–(c) · Exegetical (d).)* From an invented memo by Montescar, Tilvandra's defence minister:

> "Arming costs us only money; war costs lives and money. So however long this goes on, arming is the cheaper course."

Measure everything in units of one year's pie, lives included. The pie is divided every year for ever, and $\delta = 0.95$. Each side would win a war with probability 0.5, but only while each spends 0.05 a year on arms; this year's spending is already made. War costs each side 0.6, once. Its winner takes every pie from this year on and never arms again. A side accepts a division when indifferent.

(a) Find the smallest yearly share Habriven accepts and the largest Tilvandra would let it have. Is there a deal?

(b) Compare the discounted bill for both sides' future arms with the joint cost of war.

(c) Above what joint yearly arms bill does the range disappear?

(d) In 80 words or fewer: which step of the memo fails, and does your answer to (a) recommend war?

<details>
<summary>Solutions</summary>

**P1** *(Formal (a) · Exegetical (b))*

(a) In equilibrium both hold the same $m$. One more unit of arms costs half a unit of output and raises the odds by $1/(4m)$, worth $1-\varphi$ of the output that is left, $42 - 2m$:

$$\frac{(1-\varphi)(42-2m)}{4m} = \frac12 \quad\Longrightarrow\quad (1-\varphi)(42 - 2m) = 2m .$$

At $\varphi = 0.25$: $31.5 - 1.5m = 2m$, so $m = 9$. Output is $42 - 18 = 24$ and each gets **12**.

At $\varphi = 0.6$: $16.8 - 0.8m = 2m$, so $m = 6$. Output is $42 - 12 = 30$ and each gets **15**.

Check with Result 1: $0.75 \times 21/1.75 = 9$ and $0.4 \times 21/1.4 = 6$. Unarmed, each would get 21.

(b) See the model answer.

**Must hit, strict (a):**

- The cost of a unit of arms is half a unit of output, because output is shared, and the prize is $42 - 2m$, not 42.

- The payoff is half of what is left *after* arming, with nothing destroyed, since no war occurs.

**Must hit, strict (b):**

- The odds of winning now govern a smaller part of the bargain, so each side spends less on them and more is left to divide.

**Wrong turns:** Multiplying the final payoff by $1-\varphi$, as if the war had been fought. Reading (b) as advice to build more destructive weapons: the model has no accidents and no war, so it cannot weigh what such a war would do.

**Model answer (b):** When war would destroy more, less of the output depends on who would win it, so each side buys less of the odds and more output survives to be shared.

---

**P2** *(Formal (a)–(c) · Exegetical (d))*

(a) A breach gains $g = 15 - 12 = 3$ in its year, and the treaty is worth $V = 12 - 9 = 3$ a year. So

$$d_{\min} = \frac{3 \times 0.2}{0.8 \times 3} = 0.25 .$$

Check: complying is worth $12/0.2 = 60$. One breach at $d = 0.25$ is worth $15 + 0.8\,(0.25 \times 45 + 0.75 \times 60) = 15 + 45 = 60$.

(b) No: $0.15 < 0.25$. One breach is worth $15 + 0.8\,(0.15 \times 45 + 0.85 \times 60) = 61.2$, more than 60.

(c) The treaty now pays $12 - e$ a year, and a year of breach pays $15 - e$. The gain is still 3, but the treaty's yearly value falls to $3 - e$. Compliance needs

$$0.4 \ \ge\ \frac{3 \times 0.2}{0.8\,(3 - e)} \quad\Longleftrightarrow\quad 3 - e \ \ge\ 1.875 \quad\Longleftrightarrow\quad e \le 1.125 .$$

(d) See the model answer. Check at $e = 1.5$: complying is worth $10.5/0.2 = 52.5$, and one breach $13.5 + 0.8\,(0.4 \times 45 + 0.6 \times 52.5) = 53.1$.

**Must hit, strict (a)–(c):**

- The punishment starts next year, so it is discounted once and multiplied by $d$.

- The exposure cost lowers the value of the treaty and leaves the gain from a breach alone.

**Must hit, strict (d):**

- Both prefer the inspected treaty (10.5 against 9), and it still fails.

- The obstacle is Coe and Vaynman's trade-off between transparency and security: satellites show too little to deter a breach, and inspectors expose so much that the treaty is no longer worth keeping.

**Wrong turns:** Concluding in (c) that any $e < 3$ will do, because the treaty then still beats no treaty: being worth having is not the same as being worth keeping when a breach pays 3. Answering (d) with "the two sides distrust each other": the calculation takes each side's temptation as known.

**Model answer (d):** Both prefer it: 10.5 a year beats 9. It fails all the same, because a treaty worth only 1.5 a year is too little to lose. This is the trade-off between transparency and security that Coe and Vaynman describe: monitoring that exposes little proves too little, and monitoring that proves enough exposes too much.

---

**P3** *(Formal (a)–(c) · Exegetical (d))*

(a) If Habriven accepts a share $x$, it gets $x$ every year and pays 0.05 from next year on: $(x - 0.95 \times 0.05)/0.05$. War is worth $0.5/0.05 - 0.6$. Multiply through by $1 - \delta = 0.05$:

$$x \ \ge\ 0.5 - 0.05 \times 0.6 + 0.95 \times 0.05 = 0.5175 .$$

By the same steps Tilvandra lets Habriven have at most $0.5 + 0.03 - 0.0475 = 0.4825$. The least one side takes exceeds the most the other gives by 0.035. There is **no deal**.

(b) The two sides together spend 0.10 a year from next year on: $0.10 \times 0.95/0.05 = 1.9$. War costs $0.6 + 0.6 = 1.2$, once. The arms cost more.

(c) The range disappears when the bill $M$ satisfies $0.95M/0.05 > 1.2$, that is

$$M > \frac{0.05 \times 1.2}{0.95} = \frac{0.06}{0.95} \approx 0.063 \text{ a year.}$$

(d) See the model answer.

**Must hit, strict (a)–(c):**

- This year's arms are already paid for, so the bill starts next year and is discounted once: 1.9, not 2.

- The winner's freedom from later arms belongs to the value of war, and is why arms enter the range at all.

**Must hit, strict (d):**

- The failing step is "however long this goes on". Each premise may be true of a single year, but a cost paid every year has to be added up before it is set against a cost paid once.

- The result says that no division satisfies both at this arms bill. It recommends nothing, and at 0.03 each a deal exists again.

**Wrong turns:** Replying that war is costlier than the memo thinks: its costs are already counted, lives included, in the 0.6. Saying that the two sides must be misinformed about each other: everything here is known to both.

**Model answer (d):** The memo compares one year of arms with a whole war, then says "however long". Arms are paid for every year, and over time the bill comes to 1.9 against 1.2 for war, so the conclusion does not follow from the premises. That does not recommend war. It says that at this arms bill no division of the pie satisfies both sides. If each cut its arms to 0.03 a year, any share between 0.4985 and 0.5015 would.

</details>

## Flashback

**From Lesson [5.2](05-02-relative-gains-and-the-cost-of-force.md) (Relative gains and the cost of force):** *(Formal (a)–(b) · Exegetical (c).)* A treaty needs the signatures of two invented states and would bring Torvenska $g_A = 0.22$ and Brasombry $g_B = 0.12$. Then a stake worth 1, split half and half, comes up again. Torvenska would win a war for it with probability $\tfrac12 + 1.5\,(g_A - g_B)$, at a cost to itself of $c_A = 0.06$. Brasombry may offer it a larger share; Torvenska fights only if that is strictly best. A proposed clause would add 0.20 to $g_A$ and 0.10 to $g_B$.

(a) Does Brasombry sign without the clause? With it?

(b) For which $c_A$ would Brasombry rather have the treaty with the clause than without it?

(c) Brasombry learns that a war would cost it twice what it had thought. One sentence: does (a) change, and why?

<details>
<summary>Solution</summary>

(a) Torvenska (A) gains either way, so Brasombry (B) decides. *Without:* the gap is 0.10, so $p = 0.65$ and war is worth $0.59$ to A. B raises A's share from 0.50 to 0.59 and nets $0.12 - 0.09 = +0.03$. It signs.

*With:* gains 0.42 and 0.22, gap 0.20, $p = 0.80$, war worth 0.74. B nets $0.22 - 0.24 = -0.02$. It refuses.

(b) B nets $0.12 - \max\{0,\ 0.15 - c_A\}$ without the clause and $0.22 - \max\{0,\ 0.30 - c_A\}$ with it.

- $c_A < 0.15$: $c_A - 0.03$ against $c_A - 0.08$. Without is better.
- $0.15 \le c_A < 0.30$: $0.12$ against $c_A - 0.08$. With is better once $c_A > 0.20$.
- $c_A \ge 0.30$: $0.12$ against $0.22$. With is better.

So for $c_A > 0.20$ (at 0.20 it is indifferent).

**Must hit, strict (a)–(b):**

- B offers A just its war payoff, $p - c_A$, and only when that exceeds one half.

- The clause pays B 0.10 and still leaves it worse off, because it doubles the gap.

- Between 0.15 and 0.30 there is a threat with the clause and none without it.

**Must hit, strict (c):**

- No. B buys A off instead of fighting, so what counts is the war's cost to A; $c_B$ is not in B's net gain.

**Wrong turns:** Approving any clause that adds to B's own gain. Answering (b) with 0.30, where the threat disappears: above 0.20 the clause already pays.

**Model answer (c):** No: Brasombry pays Torvenska just enough to prevent a war, and that amount depends on what war would cost Torvenska, not on what it would cost Brasombry.

</details>

## Connections

- **Backward:** [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md) took the odds as given; here they are bought, and its waste turns up in peacetime. [1.4](01-04-power-shifts-and-preventive-war.md) supplied the yearly pie and the range that can come out empty, there because power moves and here because holding it still is expensive. [5.3](05-03-arms-races-the-richardson-model.md) described arms by rules of reaction; this lesson derives them from choice.
- **Forward:** [5.5](05-05-alliances-credibility-entrapment-and-abandonment.md) turns to another way of improving the odds, an ally's promise. [6.4](06-04-trade-agreements-as-repeated-games.md) sets the comparison behind Result 2 to work on trade treaties whose punishments are capped, and [6.5](06-05-escape-clauses-cooperation-under-noise.md) asks what happens when a breach is seen only through noise ([imperfect monitoring](../reference.md#imperfect-monitoring)).
- **Sideways:** [`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md) has the same contest with lobbyists for soldiers; its [rent dissipation](../../political-economy/reference.md#rent-dissipation) is the counterpart of the output lost to arms here. The detection rate $d$ does the job of $\pi$ in [`institutions-and-development` 3.2](../../institutions-and-development/lessons/03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md), where allies may miss a ruler's power grab. [`international-relations` 2.6](../../international-relations/lessons/02-06-nuclear-proliferation-and-arms-control.md) gives the history of the treaties, and [`catholic-social-teaching` 5.4](../../catholic-social-teaching/lessons/05-04-deterrence-and-the-challenge-to-just-war.md) asks the moral questions about deterrence that this lesson leaves alone.
