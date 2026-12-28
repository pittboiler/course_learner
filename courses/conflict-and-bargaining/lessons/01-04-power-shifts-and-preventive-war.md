# Conflict and Bargaining · Lesson 1.4: Power shifts and preventive war

> ⏱ ~15 min · Module 1: The bargaining model of war · Builds on: [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md), [`institutions-and-development` 1.3](../../institutions-and-development/lessons/01-03-the-commitment-problem.md), [`international-relations` 1.8](../../international-relations/lessons/01-08-after-unipolarity-terror-iraq-china-and-ukraine.md) · Unlocks: [1.5](01-05-first-strikes-and-reciprocal-fear.md), [3.4](03-04-why-wars-go-on-when-both-sides-agree-about-the-odds.md), [4.1](04-01-civil-war-as-bargaining-with-the-state.md)

## Why this matters

The war minister of Bastrivel, an invented state, puts two numbers before the cabinet. If war with Nyvarin starts this year, Bastrivel wins it with probability 0.7. From next year on the figure is 0.5, for good. Nyvarin's envoy is waiting outside with an offer: all of this year's revenue from the disputed ore fields, and half of it in every year after. Nobody in the room doubts the numbers, and nobody doubts that the envoy is sincere. Kept to the letter, the offer is worth more to Bastrivel than war. Minister Dunthorpe advises the cabinet to refuse it and attack.

## The idea

In [1.2](01-02-private-information-and-the-risk-return-trade-off.md) and [1.3](01-03-incentives-to-misrepresent.md) war came from something one side did not know. Here nobody is ignorant and nobody errs. Both sides know the odds, the costs, and exactly how the odds will move. War can still come, because the deal that would prevent it contains a promise about the future, and the side that has to keep the promise will be the stronger one when it falls due. This is the [commitment problem](../reference.md#commitment-problem) of [`institutions-and-development` 1.3](../../institutions-and-development/lessons/01-03-the-commitment-problem.md), placed between two armed states with no court above them.

So the side that attacks is the one losing ground. That is [preventive war](../reference.md#preventive-war): fighting now for fear of a worse position later. [`international-relations` 1.1](../../international-relations/lessons/01-01-anarchy-and-the-levels-of-analysis.md) told such a story without numbers (its Example 2). This lesson finds how large the expected loss must be.

## The model

The game is James Fearon's ("Rationalist Explanations for War", *International Organization*, 1995), retold from the declining side.

**Players and timing.** A is [declining and B is rising](../reference.md#declining-and-rising-state). A pie worth 1 is divided in every period, for ever, and both sides discount by $\delta \in (0,1)$. Each period B offers A a share of *that period's* pie, from none of it to all of it. A accepts (also when indifferent) and play moves on, or A fights. War ends the game: the winner takes the whole pie in that period and in every later one, and each side pays a one-time cost at once, $c_A > 0$ or $c_B > 0$.

**Information.** A wins with probability $p_1$ if war starts now, and with probability $p_2 < p_1$ if it starts in any later period. Both sides know this and everything else. (As in 1.1, $p$ is a chance of winning, not a share of [capabilities](../../international-relations/lessons/02-03-measuring-power-and-polarity.md).)

**Payoffs.** War is worth to A

$$W_1 = \frac{p_1}{1-\delta} - c_A \ \text{ now}, \qquad W_2 = \frac{p_2}{1-\delta} - c_A \ \text{ later}.$$

Take $W_2 \ge 0$, so that A can still credibly threaten to fight after the fall.

**Solve the future first.** From the next period on nothing changes again. B makes the offers, so it pays A just enough to keep the peace, $(1-\delta)W_2$ a period, and A's future is worth exactly $W_2$. That is not malice. It is what B will want then, whatever it says today. So the most A can get from peace is [the whole of today's pie](../reference.md#limit-of-todays-pie) plus $\delta W_2$.

**Result (the [power-shift threshold](../reference.md#power-shift-threshold)).** Peace survives if and only if $W_1 \le 1 + \delta W_2$, that is,

$$p_1 - p_2 \;\le\; \frac{(1-\delta)\,\bigl[\,1 - p_1 + c_A(1-\delta)\,\bigr]}{\delta}.$$

If so, in the only subgame-perfect outcome B concedes $x_1 = W_1 - \delta W_2$ today and $(1-\delta)W_2$ in every later period. If not, A attacks now. *In words:* a declining state can be bought off only as far as today's pie reaches; when it expects to lose more than that, no offer is big enough, and it fights while it still can.

Split off today's pie and the condition reads

$$\frac{\delta\,(p_1 - p_2)}{1-\delta} \;\le\; (1 - p_1) + (1-\delta)\,c_A .$$

On the left is what the fall takes from A in all later periods. On the right is what today's whole pie adds to the share $p_1$ of it that A could expect by fighting, plus what A saves by putting off the cost of war for a period. (In the *riser's* odds, $P = 1 - p$, war comes when $\delta P_2 - P_1 > c_A(1-\delta)^2$, which is Fearon's condition, p. 406.)

**Why the promise fails.** The war is waste, and it happens [with complete information](../reference.md#war-with-complete-information). A constant share of $(1-\delta)W_1$ in every period would match war for A and leave B better off than war by $c_A + c_B$, everything the war burns. B would gladly sign. But from the next period on it can keep the peace for less, and nothing makes it pay more. A knows that today. The same inequality, with a coup in place of a war, is the [coup constraint](../../institutions-and-development/reference.md#coup-constraint) of [`institutions-and-development` 2.5](../../institutions-and-development/lessons/02-05-coups-and-consolidation.md).

**Comparative statics.** The right-hand side of the Result is the [largest survivable fall](../reference.md#largest-survivable-fall) in A's odds.

- *Cost of war.* It rises with $c_A$. It does not contain $c_B$: B makes the offers, so A gets no share of what peace saves B.
- *Strength now.* It falls as $p_1$ rises. The likelier A is to win everything, the less today's pie adds.
- *Patience.* It falls as $\delta$ rises, towards 0. At $p_1 = 0.7$ and $c_A = 1$ it is 0.257 at $\delta = 0.7$, 0.125 at 0.8 and 0.044 at 0.9. One period's pie makes up for less when the future weighs more.
- *[Speed](../reference.md#speed-of-a-power-shift), not only size.* At $\delta = 0.8$ and $c_A = 1$ a fall from 0.7 to 0.4 in one step means war, and the same fall in steps of 0.1 does not, because each period's pie has only that period's step to make up for.

**What A fears.** Not an attack: in this model B never attacks anyone. A fights because it expects [a worse peace](../reference.md#fear-of-a-worse-peace), a point Fearon makes against the usual telling (p. 406). Nor does A doubt B's motives, which are known. So keep two words apart. A *preventive* war answers a decline feared over years; a [*pre-emptive*](../reference.md#pre-emptive-war) one answers an attack expected now ([1.5](01-05-first-strikes-and-reciprocal-fear.md)). The legal debate turns on imminence too ([`international-relations` 4.2](../../international-relations/lessons/04-02-the-law-of-force.md)).

**Where the model runs out.** What does the work is that B can hand over only today's pie, and that nobody can enforce the rest. Beyond that:

- *[Who makes the offers](../reference.md#who-makes-the-offers).* The threshold belongs to a game in which the riser proposes (Example 2 changes that). Robert Powell ("War as a Commitment Problem", *International Organization*, 2006) asks when *every* equilibrium must fail, and that takes a larger shift.
- *Where the shift comes from.* Here it falls from the sky. If it comes from a weapons programme, the programme itself can be [bargained over](../reference.md#bargaining-over-an-arms-programme) (Problem 3).
- *How fast.* The fall must be large within one period. A rival's slow growth is not enough. One reading, offered only as a reading: the Soviet Union of the 1980s declined without attacking ([`international-relations` 1.7](../../international-relations/lessons/01-07-the-end-of-the-cold-war-and-the-unipolar-moment.md)), and in this model a slow decline, or a war too costly to gain from, is what keeps a decliner at peace.
- *[Who starts it](../reference.md#who-starts-it-decliner-or-challenger).* Here, the decliner. Dale Copeland (*The Origins of Major War*, 2000) argues that dominant powers expecting steep decline are the likeliest to start major wars. [Power-transition](../../international-relations/reference.md#power-transition) theorists (A. F. K. Organski and Jacek Kugler, *The War Ledger*, 1980) expect a *dissatisfied challenger* to. The model has nothing that corresponds to dissatisfaction, so it cannot referee.

**[Reading Thucydides](../reference.md#thucydides-on-the-real-cause).** In his own voice, on the war between Athens and Sparta (Lacedaemon):

> The real cause I consider to be the one which was formally most kept out of sight. The growth of the power of Athens, and the alarm which this inspired in Lacedaemon, made war inevitable.

(I.23, Richard Crawley's translation, in the wording of the Everyman printing and Project Gutenberg. An 1876 printing has "terror" for "alarm", and "made war a necessity".) "Growth of the power" is the shift. "Alarm" is Sparta's state of mind, and the sentence does not say what Sparta feared: a worse bargain later, as here, or an attack, which is 1.5's worry. (At I.88 he adds that the Spartans voted for war less because their allies had persuaded them than from fear of Athens's growing power. That still does not say what they expected the power to do.) The premise that does the work in the model, that Athens could not bind itself to restraint, is nowhere in the sentence. We supply it. "Inevitable" is his judgement (or his translator's), and the model grants it only past the threshold. "Thucydides's Trap" is Graham Allison's phrase (*Destined for War*, 2017), not his.

## Picture

![Bastrivel's payoff against its later chance of winning, p2, from 0.3 to 0.7. A flat line at 2.5 marks war now. A rising line marks the best peace B can offer, from 1.4 at p2 of 0.3 to 3.0 at p2 of 0.7. They cross at p2 of 0.575; the region to the left is shaded as war now, the region to the right is peace. Dots on the rising line mark Example 1, 2.6 at p2 of 0.6, above the flat line, and Example 2, 2.2 at p2 of 0.5, below it.](assets/01-04-fig1.svg)

War comes where the best peace on offer lies below the value of attacking now. ($\delta = 0.8$, $c_A = 1$, $p_1 = 0.7$.)

## Worked examples

**Example 1 (clean): a fall that can be paid for.** $\delta = 0.8$, $c_A = c_B = 1$, $p_1 = 0.7$, $p_2 = 0.6$. The pie for ever is worth $1/(1-0.8) = 5$.

- *War now:* $W_1 = 0.7 \times 5 - 1 = 2.5$. *War later:* $W_2 = 0.6 \times 5 - 1 = 2$.
- *Best peace:* $1 + 0.8 \times 2 = 2.6 \ge 2.5$. Peace.
- *Terms:* Nyvarin concedes $2.5 - 1.6 = 0.9$ of the first pie, then $0.2 \times 2 = 0.4$ a period for ever.
- *Threshold:* the largest survivable fall is $0.2\,(0.3 + 0.2)/0.8 = 0.125$, so peace holds down to $p_2 = 0.575$.

**Example 2 (hard): Dunthorpe's numbers.** The same, with $p_2 = 0.5$. Now $W_2 = 1.5$, and even the whole first pie leaves Bastrivel with $1 + 0.8 \times 1.5 = 2.2 < 2.5$. War, though it burns 2 and nobody is misinformed. Two repairs:

- *A promise.* Half of every pie for ever is worth 2.5 to Bastrivel, as much as war, and leaves Nyvarin 2.5 against 0.5 from war. (The envoy offered more still.) But from the second period on Nyvarin need pay only $0.2 \times 1.5 = 0.3$, so neither promise is believed.
- *A different proposer.* Suppose *Bastrivel* makes the offers from the second period on. It can hold Nyvarin to its war value, $0.5 \times 5 - 1 = 1.5$, and keep 3.5. Peace today is then worth up to $1 + 0.8 \times 3.5 = 3.8$, and it survives; it would survive any fall down to $p_2 = 0.175$.

Here the model stops giving an answer. Whether a fall from 0.7 to 0.5 means war depends on who will hold the bargaining power afterwards, and the model takes that as given.

## Watch out

- **You might think** a large gap in power is what is dangerous, but actually a gap that stays put is safe here: with $p_2 = p_1$ the condition always holds. The danger is in the *change*.
- **You might think** B could save the peace by promising more, but actually A is not holding out for a larger promise. No promise about later periods is worth more to A than $\delta W_2$.
- **You might think** any rise in a rival means war, but actually the fall must exceed what one period's pie can cover.
- **You might think** the decliner attacks because it will be attacked, but actually that is pre-emption, [1.5](01-05-first-strikes-and-reciprocal-fear.md)'s subject. Here it attacks to avoid a peace.

## One-liner

> A declining state attacks when even the whole of today's pie cannot make up for the worse bargain it expects tomorrow, because the rising state cannot bind itself not to use its new strength.

## Problems

**P1 (🟢)** *(Formal.)* The lesson's game with new numbers: $\delta = 0.5$, $c_A = c_B = 0.5$, $p_1 = 0.8$. Each period Nyvarin offers Bastrivel a share of that period's pie, between 0 and 1. Bastrivel accepts (also when indifferent) or fights. The winner of a war takes the pie of that period and of every later one, and war costs are paid once, at the start. Everything is common knowledge.

(a) Find $W_1$, the lowest $p_2$ at which peace survives, and the largest survivable fall.

(b) For $p_2 = 0.6$, find Nyvarin's first concession and its later ones.

(c) For $p_2 = 0.3$, show that no offer prevents war.

**P2 (🟡)** *(Exegetical: close reading.)* Thucydides gives this speech to Sthenelaidas, a Spartan ephor (one of the city's senior magistrates), before the vote for war (I.86, Crawley's translation; two sentences, with a gap between them):

> "We meanwhile are the same then and now, and shall not, if we are wise, disregard the wrongs of our allies, or put off till to-morrow the duty of assisting those who must suffer to-day. … Vote therefore, Lacedaemonians, for war, as the honour of Sparta demands, and neither allow the further aggrandizement of Athens, nor betray our allies to ruin, but with the gods let us advance against the aggressors."

In 120 words or fewer in all:

(a) Which phrase comes nearest to this lesson's mechanism?

(b) Why does he say Sparta should act *now*? Quote the words. Is it the model's reason?

(c) Suppose honour makes the stake itself worth more to Sparta, however it is obtained, while a war costs it what it did before. Which quantity in the model changes? Could that alone cause war if the odds were never going to move?

**P3 (🔴)** *(Formal (a)–(b) · Exegetical (c).)* The same game with $\delta = 0.75$, $c_A = c_B = 1$ and $p_1 = 0.65$. Nyvarin is building a weapon that will cut Bastrivel's chance of winning to 0.35 from the next period on.

(a) Show that if the programme goes ahead there is war now.

(b) Suppose Nyvarin can scrap the programme in plain view, so that the odds stay at 0.65. Find the smallest constant share Bastrivel accepts in every period, and Nyvarin's gain compared with the war in (a).

(c) With the programme going ahead, a promise to pay (b)'s share for ever would not be believed. In 60 words or fewer: why is the same promise believed once the programme is scrapped, and what must Bastrivel be able to see?

<details>
<summary>Solutions</summary>

**P1** *(Formal.)*

(a) $W_1 = \dfrac{0.8}{0.5} - 0.5 = 1.1$. From the next period on Nyvarin pays Bastrivel just its war value, $W_2 = 2p_2 - 0.5$. The best peace on offer today is therefore the whole pie plus $0.5\,W_2$, and peace needs

$$1.1 \le 1 + 0.5\,(2p_2 - 0.5) \iff W_2 \ge 0.2 \iff p_2 \ge 0.35 .$$

The largest survivable fall is $0.8 - 0.35 = 0.45$. The formula agrees: $0.5\,(0.2 + 0.5 \times 0.5)/0.5 = 0.45$.

(b) $W_2 = 1.2 - 0.5 = 0.7$. The first concession is $x_1 = 1.1 - 0.5 \times 0.7 = 0.75$. Each later one is $(1-\delta)W_2 = 0.35$. Check: $0.75 + 0.5 \times 0.7 = 1.1 = W_1$.

(c) $W_2 = 0.6 - 0.5 = 0.1$. Even if Nyvarin hands over the whole first pie, peace is worth $1 + 0.5 \times 0.1 = 1.05 < 1.1$. No offer is larger than the whole pie, and a promise of more later would not be kept, so Bastrivel attacks.

**Must hit, strict:**

- The most that can be conceded today is today's whole pie, 1.

- The winner takes the pie of the war period too, so $W_1$ uses $1/(1-\delta) = 2$ full periods.

- Next period's value is discounted once.

**Wrong turns:** Adding $W_2$ undiscounted, which gives a threshold of 0.3 and makes (c) look like peace. Letting Nyvarin promise a larger share later in (c): from the next period on it would pay 0.05 a period, whatever it had said.

---

**P2** *(Exegetical.)*

**Must hit, strict (a):**

- "neither allow the further aggrandizement of Athens": war to stop a rival's growth.

**Must hit, strict (b):**

- The words are "put off till to-morrow the duty of assisting those who must suffer to-day".

- It is not the model's reason. The urgency comes from a harm being done to allies now, not from odds that will be worse later.

**Must hit, strict (c):**

- $c_A$ falls, because costs are measured in units of the stake. (So $W_1$ rises.)

- No. With $p_2 = p_1$ peace needs only $(1-\delta)W_1 = p_1 - (1-\delta)c_A \le 1$, which always holds. Sparta's price rises, and Athens can still pay it in every period.

**Accept also (c):** where the odds *are* falling, a smaller $c_A$ shrinks the largest survivable fall, so honour can tip a case that was close. Also accept the remark that a Sparta which *enjoyed* fighting (a negative $c_A$) would be another matter: that drops the assumption that war is costly. So would honour that attaches only to winning *by force*: no share carries that bonus, and a large one could put Sparta's price above the whole pie.

**Wrong turns:** Reading I.23 into I.86: "aggrandizement" names the growth, but nothing here says that waiting would worsen Sparta's odds. Treating the speech as Thucydides' own view: Sthenelaidas is a speaker with a vote to win, and Thucydides says (I.22) that he gave his speakers what he thought the occasion called for, keeping to the general sense of what was said.

**Model answer:** (a) "Neither allow the further aggrandizement of Athens": it calls for war to stop a rival's growth. (b) Because delay would "put off till to-morrow the duty of assisting those who must suffer to-day". That is not the model's reason. The allies are being harmed now; he does not say that Sparta will be weaker later. (c) $c_A$, the cost of war relative to the stake, gets smaller, so Sparta's war value rises and it demands better terms. With constant odds that cannot cause war by itself: the share that matches war is below the whole pie, and Athens has the same reason to pay it next year as this year.

---

**P3** *(Formal (a)–(b) · Exegetical (c).)*

(a) The pie for ever is worth $1/(1 - 0.75) = 4$. So $W_1 = 0.65 \times 4 - 1 = 1.6$ and $W_2 = 0.35 \times 4 - 1 = 0.4$. The best peace is $1 + 0.75 \times 0.4 = 1.3 < 1.6$. War. (The threshold is $p_2 = 0.45$.)

(b) With the odds fixed at 0.65, war is worth 1.6 to Bastrivel in every period. A constant share $x$ is worth $x/(1 - 0.75) = 4x$, so it accepts if and only if $4x \ge 1.6$: the smallest share is $x = 0.40$. Nyvarin then gets $0.60 \times 4 = 2.4$. War in (a) gives it $0.35 \times 4 - 1 = 0.4$. The gain is 2, everything the war would have burned.

**Must hit, strict (c):**

- Bastrivel's threat no longer fades. War is worth 1.6 to it next period as well, so if Nyvarin ever paid less than 0.40, Bastrivel would fight. In (a) Nyvarin could keep the peace for 0.10 from the next period on.

- What must be visible is a restart, early enough for Bastrivel to act before the odds move.

**Wrong turns:** "Nyvarin has become trustworthy": its motives are the same in both cases, and only what it would pay to do has changed. Scoring (b) from Bastrivel's side: Bastrivel gets 1.6 either way, and the gain goes to the side that gives up the weapon.

**Model answer (c):** Scrapping the programme keeps Bastrivel as dangerous next period as today. War is always worth 1.6 to it, so any share below 0.40 would be refused by force, and Nyvarin prefers paying. The promise enforces itself. Bastrivel must be able to see a restart before the weapon is ready, while it can still act on its present odds.

Fearon (1995, pp. 406–7) makes the general point: a rising state may gain by limiting the sources of its own new strength, because that can save it from being attacked.

</details>

## Flashback

**From Lesson [1.2](01-02-private-information-and-the-risk-return-trade-off.md) (Private information and the risk-return trade-off):** *(Formal.)* Two invented states dispute a strait worth 1 to each. Ulmenth makes one demand, a share $x$ for itself. Kesvenska accepts (also when indifferent) or fights. Ulmenth would win a war with probability $0.3$, at a cost to itself of $0.1$. War costs Kesvenska $0.10$, $0.15$ or $0.40$, with probabilities $0.3$, $0.2$ and $0.5$. Kesvenska knows which; Ulmenth knows only the probabilities.

(a) Only three demands can be optimal. Which, and why? Find the best one and its risk of war.

(b) Suppose Ulmenth's chance of winning had been $0.3 + d$ instead, with $0 < d \le 0.3$. Show that its best demand is higher by $d$ and the risk of war is the same.

(c) Back at $0.3$: how costly must war be for Ulmenth before it makes the demand nobody refuses?

<details>
<summary>Solution</summary>

(a) A type with cost $c_B$ accepts up to $x = 0.3 + c_B$. So the candidates are $0.40$, $0.45$ and $0.70$: any other demand is refused by the same types as the next one up and wins less, and above $0.70$ every type fights. War pays Ulmenth $0.3 - 0.1 = 0.2$.

| Demand | Who fights | Risk | Ulmenth expects |
|---|---|---|---|
| $0.40$ | nobody | $0$ | $0.40$ |
| $0.45$ | cost $0.10$ | $0.3$ | $0.7(0.45) + 0.3(0.2) = 0.375$ |
| $0.70$ | costs $0.10$, $0.15$ | $0.5$ | $0.5(0.70) + 0.5(0.2) = 0.45$ |

It demands $0.70$ and runs a risk of $0.5$.

(b) Write $p$ for the chance of winning. Demanding $p + c$ at risk $r$ pays

$$(1-r)(p + c) + r(p - 0.1) = p + (1-r)c - 0.1r .$$

The type with cost $c_B$ still accepts up to $p + c_B$, so $r$ does not depend on $p$. Each payoff is $p$ plus a fixed number ($0.10$, $0.075$, $0.15$), and the ranking never changes. The best demand is $p + 0.40 \le 1$, at risk $0.5$.

(c) With own cost $c_A$, demanding $0.70$ pays $0.35 + 0.5(0.3 - c_A) = 0.5 - 0.5c_A$. That is below $0.40$ once $c_A > 0.2$ (at $0.2$ the two tie). Demanding $0.45$ pays $0.405 - 0.3c_A$, which is below $0.40$ too.

**Must hit, strict:**

- The low-cost types refuse, and a refusal pays Ulmenth $0.2$, not 0.

- All three are compared: a small step up from $0.40$ loses, the large one wins.

- In (b), $p$ raises the demand and Kesvenska's limit together.

**Wrong turns:** Stopping at $0.40$ because $0.45$ is worse. Expecting a stronger Ulmenth to be refused less often.

</details>

## Connections

- **Backward:** [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md)'s [bargaining range](../reference.md#bargaining-range) is still there in every period. What is missing is a way to hold B to a point in it once the odds have moved. The [war payoff](../reference.md#war-payoff) is 1.1's, summed over all periods. The broken promise is [`institutions-and-development` 1.3](../../institutions-and-development/lessons/01-03-the-commitment-problem.md)'s, and [2.2](../../institutions-and-development/lessons/02-02-why-promises-fail-and-the-franchise-does-not.md) there has it between an elite and citizens whose power to revolt comes and goes; here the shift is permanent.
- **Forward:** [1.5](01-05-first-strikes-and-reciprocal-fear.md) lets the odds depend on who attacks first, and [1.6](01-06-indivisible-stakes-and-war-as-a-commitment-problem.md) asks how much of this list is one mechanism. [3.4](03-04-why-wars-go-on-when-both-sides-agree-about-the-odds.md) puts today's inequality at the peace table, [4.1](04-01-civil-war-as-bargaining-with-the-state.md) inside a country whose government is recovering, and [5.2](05-02-relative-gains-and-the-cost-of-force.md) into trade, where today's gains move tomorrow's odds.
- **Sideways:** [`international-relations` 1.8](../../international-relations/lessons/01-08-after-unipolarity-terror-iraq-china-and-ukraine.md) has the power-transition debate in words, and [4.2](../../international-relations/lessons/04-02-the-law-of-force.md) there the law of [preventive war](../../international-relations/reference.md#preventive-war); the model says when a decliner *would* attack, not when it may. Whether any war can be just is [`catholic-social-teaching` 5.3](../../catholic-social-teaching/lessons/05-03-war-and-peace.md)'s question. Working backward from the last change in the odds is [`grad-game-theory` 3.2](../../grad-game-theory/lessons/03-02-backward-induction-subgame-perfection.md)'s method. An ancient case, Rome and a recovering Carthage, is in [`roman-republic` 3.2](../../roman-republic/lessons/03-02-hannibal-in-italy.md). Whether Sparta really went to war out of fear of a rising Athens is weighed, quarrel by quarrel, in [`ancient-greece` 5.1](../../ancient-greece/lessons/05-01-why-the-war-came.md). What the German and Russian staffs wrote about 1917, before the war, is in [`road-to-1914` 7.2](../../road-to-1914/lessons/07-02-soldiers-and-taxes.md). A government that thought its oil was running out, and chose war while it still had some, is in [`world-war-2` 4.1](../../world-war-2/lessons/04-01-pearl-harbor.md).
