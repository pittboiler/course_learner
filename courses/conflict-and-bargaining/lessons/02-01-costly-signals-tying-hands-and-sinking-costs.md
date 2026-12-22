# Conflict and Bargaining · Lesson 2.1: Costly signals: tying hands and sinking costs

> ⏱ ~15 min · Module 2: Signalling resolve and crisis bargaining · Builds on: [1.2](01-02-private-information-and-the-risk-return-trade-off.md), [1.3](01-03-incentives-to-misrepresent.md), [`grad-game-theory` 4.5](../../grad-game-theory/lessons/04-05-signaling-games-refinements.md), [`game-theory-refresher` 3.3](../../game-theory-refresher/lessons/03-03-signaling-pbe.md) · Unlocks: [2.2](02-02-audience-costs.md), [2.3](02-03-brinkmanship-and-the-threat-that-leaves-something-to-chance.md), [5.1](05-01-the-security-dilemma-formally-trust-and-reassurance.md)

## Why this matters

On 22 October 1962 John F. Kennedy told a television audience that any nuclear missile launched from Cuba against a country in the Western Hemisphere would be treated as a Soviet attack on the United States, and answered as one. ([`international-relations` 2.5](../../international-relations/lessons/02-05-nuclear-deterrence.md) goes through the address.) Saying so cost almost nothing. Going back on it might have cost a great deal. Can a price that falls only on a broken promise tell an opponent anything? This lesson works out when it can. Whether it did in 1962 is a question about evidence, for [2.5](02-05-do-audience-costs-exist.md).

## The idea

[1.3](01-03-incentives-to-misrepresent.md) showed that free words sort nobody: whatever a state willing to fight would say, a bluffer would say too. A message carries news only if the bluffer would rather *not* send it. So it needs a price, and there are two places to put one.

- **Pay whatever happens.** Burn money, in effect. This is [sinking costs](../reference.md#sinking-costs).
- **Pay only if you back down.** Stake something you lose by retreating. This is [tying hands](../reference.md#tying-hands).

Either can be a [costly signal of resolve](../reference.md#costly-signal-of-resolve), one that a bluffer would not copy. They differ in who ends up paying, and in what happens to a state that is caught out.

The machinery, [separating and pooling](../../game-theory-refresher/reference.md#separating-and-pooling) equilibria and [single-crossing](../../game-theory-refresher/reference.md#single-crossing), is used here, not re-taught. The distinction is James Fearon's ("Signaling Foreign Policy Interests: Tying Hands versus Sinking Costs", *Journal of Conflict Resolution*, 1997). The small game and its formulas are this course's.

## The model

**Players, information and timing.** Bovrendis (D, the defender) holds the forts on the strait of Jorrocksund. Orchavel (C, the challenger) wants them. (Both are invented.)

1. Nature makes D *resolved* with probability $q$ and *unresolved* otherwise. Only D learns which.
2. Independently, Nature makes C [*determined*](../reference.md#determined-challenger) with probability $r$, where $0 < r < 1$: it presses whatever it sees. Otherwise C is *ordinary*, and chooses. Only C learns which.
3. D sends a signal or stays silent.
4. C presses or backs down.
5. A pressed D fights or gives way.

**Payoffs.** If C backs down, D keeps the forts, worth $v_R$ to a resolved D and $v_U < v_R$ to an unresolved one. War is worth $w_R$ or $w_U$, with $w_U < 0 < w_R < v_R$. Giving way is worth 0. So [resolved](../reference.md#resolved-and-unresolved-types) means here that war beats giving way (in 1.2 it meant that war was cheap). An ordinary C gets 1 if a pressed D gives way, $-1$ if it fights, and 0 if C backs down. The signal is one of two kinds:

- *Sunk:* D pays $s$ the moment it signals, whatever follows.
- *Tied:* D pays $a$ only if it signalled, was pressed and gave way.

Everything except the two types is common knowledge. A D that is indifferent about signalling keeps to the plan being tested; at later moves nobody is indifferent at the numbers used.

Why the determined type? If nobody ever pressed, a cost paid only on retreat would never be felt.

**The last move.** A silent D, if pressed, fights when resolved and gives way when not. Sinking $s$ leaves that choice alone, because the money is gone either way. A pledge does not: an unresolved D that has pledged gives way only if $-a \ge w_U$. If the penalty is worse than war, it fights.

**Without a signal,** an ordinary C presses if $q < 1/2$. Then everyone presses, a resolved D fights, and war has probability $q$.

**The plan to test.** A resolved D signals, an unresolved D is silent, and an ordinary C backs down after the signal and presses after silence. C's part is a best reply, since the signal reveals the type. A silent D is pressed for certain, so it gets $w_R$ if resolved and 0 if not. What remains is whether either type of D would switch.

*Sunk.* A mimic keeps the forts when C is ordinary, and pays in any case: $(1-r)v_U - s$ against 0. A resolved D compares $(1-r)v_R + r w_R - s$ with $w_R$.

**Result 1 (sinking costs).** The types separate if and only if

$$(1-r)\,v_U \ \le\ s \ \le\ (1-r)(v_R - w_R).$$

*In words:* the price must eat up everything a bluffer could hope to win (the [no-mimic condition](../reference.md#no-mimic-condition)), yet be worth paying for a state that would otherwise have to fight for certain.

Such a price exists only if $v_U \le v_R - w_R$. This is the inequality of [informational lobbying](../../political-economy/reference.md#informational-lobbying) ([`political-economy` 4.3](../../political-economy/lessons/04-03-lobbying-protection-for-sale.md)), $b_L \le c \le b_H$: the signal costs both types the same, and they differ in what they stand to gain.

*Tied.* Take $a \le -w_U$ first. A mimic wins the forts with probability $1-r$ and pays $a$ with probability $r$, so it stays silent if $(1-r)v_U \le ra$. A larger pledge cannot hurt it more than war does, because it can always fight. And a resolved D always gains by pledging: it never gives way, so it never pays.

**Result 2 (tying hands).** The types separate if and only if

$$a \ \ge\ a_{\min} = \frac{(1-r)\,v_U}{r} \qquad\text{and}\qquad -w_U \ \ge\ a_{\min}.$$

*In words:* a [public commitment](../reference.md#public-commitment) is believed if breaking it would hurt enough, and if war is bad enough for a bluffer that it would not simply fight instead.

If the second condition fails, no pledge separates, and one with $a > -w_U$ causes [lock-in](../reference.md#lock-in): an unresolved D makes it, and then fights if pressed. With $q < 1/2$ both types pledge, an ordinary C backs down because everyone would now fight, and war has probability $r$. (A smaller pledge brings back bluffing, which is [2.2](02-02-audience-costs.md).)

**Result 3 (same news, different bill).** Where both kinds separate, C learns the same thing and war has the same probability, $qr$. But a sunk cost is paid every time, and a tied one never, since nobody who pledged gives way. A resolved D is better off with the pledge by the whole of $s$, which is at least $(1-r)v_U$. *In words:* a penalty that is never paid can do the work of one that always is.

If $q < 1/2$, silence by everyone can be an equilibrium too, held up by the belief that whoever signals is bluffing. Where a signal could separate the types, the [intuitive criterion](../../grad-game-theory/reference.md#signaling-how-to-solve-one-and-how-to-refine-it) removes it; if D can choose $s$, the criterion picks the cheapest that separates.

**Comparative statics.** A tied hand works only if somebody tests it. With $v_U = 0.4$ and $v_R - w_R = 0.7$:

| Chance $r$ that C is determined | Sunk costs that separate | Smallest pledge, $a_{\min}$ |
|---|---|---|
| 0.2 | 0.32 to 0.56 | 1.60 |
| 0.4 | 0.24 to 0.42 | 0.60 |
| 0.6 | 0.16 to 0.28 | 0.27 |

As $r$ falls a mimic is rarely caught, so both prices rise, and the pledge without limit. The prior $q$ appears in neither result: it sets how often war comes, not what a believable signal costs.

**Where the model runs out.**

- *Two types and one size of signal.* In Fearon's model both sides have a continuum of types and D chooses the signal's size. There nobody bluffs with either kind (with sunk costs, after implausible equilibria are set aside), and D does better on average with tied hands. But they carry a *higher* risk of war at the outset: a pledge is cheap, so less resolved types make it too, and are locked in if pressed. Our equal risks come from having only two types.
- *Penalties without limit.* His no-bluffing result needs leaders able to make the cost of retreat as large as they like, an assumption he calls too strong. Cap it and bluffing can return (2.2). That real leaders make half-threats and abandon them is, to him, a puzzle.
- *Money with no military use.* Mobilization is paid for whatever happens *and* makes fighting more attractive, so it does [both jobs](../reference.md#mobilization-as-a-signal). In Branislav Slantchev's model of that case ("Military Coercion in Interstate Crises", *American Political Science Review*, 2005) bluffing is possible again, and peace may take larger forces than war would.
- *Evidence.* Fearon expected tied hands in crises, and sunk costs more often in long-run policy such as troops stationed abroad. One test (Matthew Fuhrmann and Todd Sechser, "Signaling Alliance Commitments", *American Journal of Political Science*, 2014) finds, for 1950–2000, that a formal alliance with a nuclear state goes with less risk of attack, and that stationing nuclear weapons on the ally's soil adds nothing detectable.

## Picture

![What signalling gains each type. Left, against a sunk cost: both lines fall, crossing zero at 0.24 (unresolved) and 0.42 (resolved), with the band between shaded. Right, against a pledge: resolved flat at 0.42; unresolved falling through zero at 0.60, then flat at minus 0.04 from 0.70; shaded from 0.60 on.](assets/02-01-fig1.svg)

The types separate where the resolved line is above zero and the unresolved line below it: a window on the left, a threshold on the right. (Numbers from Example 1.)

## Worked examples

**Example 1 (clean): the forts at Jorrocksund.** $v_R = 1$, $v_U = 0.4$, $w_R = 0.3$, $w_U = -0.7$, $r = 0.4$, $q = 0.3$.

- *No signal.* $q < 1/2$, so Orchavel presses. War has probability 0.30, and a resolved Bovrendis gets 0.30.
- *Sunk.* The bounds are $0.6(0.4) = 0.24$ and $0.6(1 - 0.3) = 0.42$. At $s = 0.20$ a mimic would net $0.24 - 0.20 = 0.04$: too cheap.
- *Tied.* $a_{\min} = 0.24/0.4 = 0.60$, and $-w_U = 0.70$ is larger, so every pledge of 0.60 or more separates. At $a = 0.65$ a mimic would net $0.24 - 0.4(0.65) = -0.02$.
- *Outcome.* War falls to $qr = 0.12$ either way. A resolved Bovrendis gets $0.6(1) + 0.4(0.3) = 0.72$ with the pledge, and $0.72 - 0.24 = 0.48$ with the cheapest sunk signal.

The second condition was close: with $r$ below $4/11 \approx 0.36$, no pledge would separate.

**Example 2 (hard): a squadron is not a bonfire.** Same stakes, except that war is now worth $-0.2$ to an unresolved Bovrendis. (That changes nothing in Result 1.) Bovrendis can send a squadron to the forts. It costs 0.30 whatever happens, and it raises the sender's war payoff by $k$. As a pure sunk cost it separates, since 0.30 lies between 0.24 and 0.42. With the military effect, a mimic nets

$$0.24 + 0.4\,\max(-0.2 + k,\ 0) - 0.30 .$$

- *A weak squadron, $k = 0.1$.* The mimic nets $-0.06$ and stays home. War has probability 0.12, and a resolved Bovrendis gets 0.46.
- *A strong one, $k = 0.5$.* With the ships in place even an unresolved Bovrendis would fight (war is now worth 0.3 to it), and sending nets $+0.06$. Both types send. Orchavel learns nothing about which it faces. An ordinary Orchavel still backs down, because whoever sent the ships would use them. War has probability 0.40, *more* than the 0.30 with no signal at all.

The switch comes at $k = 0.35$. To separate at $k = 0.5$ the squadron would have to cost between 0.36 and 0.62. A signal that also strengthens you must be dearer to show resolve. If it is not, it can calm an ordinary opponent and still raise the risk of war.

**Where it stops.** At exactly $k = 0.35$ both outcomes are equilibria. And the size of the squadron is given here; choosing it is the harder problem Slantchev solves.

## Watch out

- **You might think** a signal must be expensive to be believed, but actually it must be expensive *for the wrong type*. A pledge costs a resolved state nothing.
- **You might think** a penalty nobody paid played no part, but actually nobody paid it because it kept the bluffers out.
- **You might think** tying hands is the safer choice because it is free, but actually it is only better for the signaller. In Fearon's model it carries more risk of war at the outset than sinking costs do, and so does lock-in here ($r$ against $qr$).

## One-liner

> A signal shows resolve only if the unresolved would rather not send it: sink a cost and every sender pays, tie your hands and only a caught bluffer would, unless the knot is so tight that the bluffer fights too.

## Problems

**P1 (🟢)** *(Exegetical.)* Four invented governments, each before a crisis over a border district.

(a) To show how seriously it takes the matter, the first cancels its yearly trade fair and refunds 30 million crowns in fees it had already banked.

(b) The second deposits 30 million crowns with a neutral bank. The money is forfeited if it ever gives up the district under pressure, and returned otherwise.

(c) The third's ambassador says in a private meeting that it will never give up the district.

(d) The fourth passes a law that any war will be paid for by a special tax on its ministers' own estates.

For each, **one or two sentences**: when is the cost paid, and what would copying the act cost an *unresolved* government, one that would give way if pressed? Then say which acts, if any, tie hands and which sink costs.

**P2 (🟡)** *(Formal.)* The game of this lesson: D learns whether it is resolved, C learns whether it is determined, D signals or not, C presses or backs down, and a pressed D fights or gives way. Both chances are common knowledge. The good is worth 1 to a resolved D and 0.24 to an unresolved one; war is worth 0.4 and $-1$; giving way is worth 0. D is resolved with probability $q = 0.2$. C is determined, and presses whatever it sees, with probability $r = 0.25$. An ordinary C gets 1 if a pressed D gives way, $-1$ if it fights, and 0 if it backs down. A signal *separates* the types if there is an equilibrium in which only a resolved D sends it, and an ordinary C backs down after it and presses after silence. (A D that is indifferent about signalling keeps to that plan.)

(a) Find every sunk cost $s$ that separates the types.

(b) Find every pledge $a$ (paid only by a D that signalled, was pressed and gave way) that separates them.

(c) Give a resolved D's expected payoff with the cheapest separating signal of each kind, and the probability of war with a separating signal and with no signal available.

**P3 (🔴)** *(Formal (a)–(b), (d) · Exegetical (c): diagnose.)* The same game with other numbers: $v_R = 1$, $v_U = 0.4$, $w_R = 0.2$, $w_U = -0.3$, $r = 0.5$, $q = 0.1$. Peverelle, an invented adviser, writes to the cabinet of Bovrendis: "Tie our hands as tightly as we can. If we are never going to break the pledge, it costs us nothing, and Orchavel will know that we mean it."

(a) Show that no pledge separates the types.

(b) Bovrendis can make a pledge with $a = 0.8$, or stay silent. Orchavel takes silence as a sign of an unresolved Bovrendis. Find what each type of Bovrendis does, what an ordinary Orchavel does, and the probability of war. Compare it with the probability of war when no signal is available.

(c) In 80 words or fewer: are the two claims in the memo's second sentence true in the model, and what does the memo leave out?

(d) Find the sunk costs that separate the types, and the probability of war with one of them. Which would a resolved Bovrendis rather have available, a sunk cost of 0.25 or the pledge?

<details>
<summary>Solutions</summary>

**P1** *(Exegetical)*

**Must hit, strict:**

- (a) Paid at once, whatever follows. Copying costs an unresolved government the full 30 million. **Sinks costs.**

- (b) Paid only on giving way under pressure. Copying is free if nobody presses and costs 30 million if somebody does. **Ties hands.**

- (c) Never paid. Copying costs nothing: [cheap talk](../reference.md#cheap-talk-in-a-crisis), and in private there is not even an audience.

- (d) Paid only if the government *fights*. One that means to give way copies it for nothing, whatever the other side does. It neither ties hands nor sinks costs in this lesson's sense.

**Wrong turns:** Thinking that any cost shows resolve. To sort the types, a cost must fall on giving way or on every sender. The tax in (d) falls on fighting, so it makes war worth *less* to a resolved government: it weakens the threat. Calling (b) sunk because the money leaves the treasury today: what matters is whether it comes back.

**Model answer:** (a) Paid at once; a bluffer pays all 30 million: sunk. (b) Paid only if it gives way under pressure; a bluffer pays nothing unless it is pressed, then 30 million: tied hands. (c) Never paid; copying is free: cheap talk. (d) Paid only in war; a government that will give way never pays, so copying is free. It is neither, and it makes fighting less attractive to those who meant to.

---

**P2** *(Formal)*

Test the plan: resolved signals, unresolved is silent, an ordinary C backs down after the signal and presses after silence. A silent D gets 0.4 if resolved and 0 if not.

(a) A mimic would get $0.75(0.24) - s$ against 0, so it stays silent if $s \ge 0.18$. A resolved D gets $0.75(1) + 0.25(0.4) - s = 0.85 - s$ against 0.4, so it signals if $s \le 0.45$. Hence $0.18 \le s \le 0.45$.

(b) A mimic that would give way if pressed gets $0.18 - 0.25a$, so it stays silent if $a \ge 0.18/0.25 = 0.72$. Above $a = 1$ it would fight instead, and get $0.18 - 0.25(1) = -0.07$: still not worth it. A resolved D gets 0.85, more than 0.4. So every $a \ge 0.72$ separates.

(c) Cheapest sunk cost: $0.85 - 0.18 = 0.67$. Pledge: $0.85$. With either signal war needs a resolved D and a determined C: $0.2 \times 0.25 = 0.05$. With no signal $q = 0.2 < 1/2$, so C always presses, and war has probability 0.20.

**Must hit, strict:**

- The lower bound on $s$ uses the *unresolved* type's stake, 0.24; the upper bound uses $v_R - w_R = 0.6$.

- $a_{\min}$ divides by $r$, the chance of being pressed, not by $1 - r$.

- Pledges above 1 are checked too: war is bad enough for a mimic that no pledge locks it in.

- The resolved type does not pay $a$.

**Wrong turns:** Comparing a resolved D's payoff from signalling with 0. If it is silent it fights and gets 0.4. Reporting $q = 0.2$ as the risk of war with a signal: an ordinary C now backs down.

---

**P3** *(Formal (a)–(b), (d) · Exegetical (c))*

(a) $a_{\min} = 0.5(0.4)/0.5 = 0.4$, so a pledge below 0.4 is worth copying. But an unresolved D gives way only if $-a \ge -0.3$, that is $a \le 0.3$. Having made a larger pledge it would fight if pressed, and copying then pays

$$0.5(0.4) + 0.5(-0.3) = 0.05 > 0 .$$

So it copies every pledge, small or large. In the terms of Result 2, $-w_U = 0.3 < 0.4 = a_{\min}$.

(b) At $a = 0.8$ either type fights if it has pledged and is pressed ($0.2 > -0.8$ and $-0.3 > -0.8$). An ordinary Orchavel therefore backs down after a pledge: pressing would bring $-1$. Pledging pays a resolved D $0.5(1) + 0.5(0.2) = 0.6$ against 0.2 from silence, and an unresolved one $0.05$ against 0. Both pledge. War comes whenever Orchavel is determined: probability **0.50**. With no signal, $q = 0.1 < 1/2$, so Orchavel presses and only a resolved Bovrendis fights: probability **0.10**.

(d) From Result 1, $0.5(0.4) = 0.2 \le s \le 0.5(1 - 0.2) = 0.4$. War then has probability $qr = 0.05$. At $s = 0.25$ a resolved Bovrendis gets $0.6 - 0.25 = 0.35$; with the pledge it gets 0.6. It would rather have the pledge, which carries ten times the risk of war at the outset.

**Must hit, strict (a), (b), (d):**

- In (a), both cases: too small to deter copying, and too large to be paid. Showing only that $a_{\min} = 0.4$ is not enough.

- In (b), an ordinary Orchavel backs down because a pledged Bovrendis *will* fight, not because it has learned that Bovrendis is resolved.

- War at 0.50 against 0.10, then 0.05 with a sunk cost.

- In (d), the ranking comes from the sender's payoff (0.6 against 0.35), and it runs opposite to the ranking by risk of war.

**Must hit, strict (c):**

- Both claims are true at a pledge of 0.8: it is never broken, so the penalty is never paid, and Orchavel knows it would be honoured.

- Left out: the pledge does not show that Bovrendis is resolved. It makes an unresolved Bovrendis fight.

- Left out: a determined Orchavel presses anyway, so the price is paid in war, half the time.

**Wrong turns:** Calling the memo's claims false because the outcome is dangerous. Saying that the pledge "failed": it keeps the forts whenever Orchavel is ordinary.

**Model answer (c):** Both are true. Nobody breaks the pledge, so the penalty is never paid, and Orchavel knows that a pressed Bovrendis will fight. But it knows this because the pledge forces Bovrendis's hand, not because Bovrendis was resolved. The cost has moved. A determined Orchavel presses anyway, so there is war half the time, and in nine such wars out of ten Bovrendis fights over forts it would rather have given up.

</details>

## Flashback

**From Lesson [1.5](01-05-first-strikes-and-reciprocal-fear.md) (First strikes and reciprocal fear):** *(Formal (a) · Exegetical (b).)* Sarskarn and Fengrevia (invented) choose at once, Attack or Wait. If both wait, each gets 0. Attacking a side that waits costs the attacker $k$, known only to itself; the two $k$'s are independent and uniform on $[-0.06,\ 0.94]$. Being struck while waiting costs $s$ more than a war both start. From calm, where only types with $k < 0$ attack, each side responds to the other's last level of attack.

(a) Aircraft shelters would lower $s$. How low must it be for the chance of attack to settle at 10 percent or less?

(b) Inspectors could instead prove to both, in public, that neither has $k < 0$. Two sentences: what would that do here, and what where no division is [safe](../reference.md#safe-division) because $p_f - p_s > c_A + c_B$?

<details>
<summary>Solution</summary>

(a) Facing a chance $\alpha$ of attack, a type attacks if $k < s\alpha/(1-\alpha)$, so the share attacking is $0.06 + s\alpha/(1-\alpha)$. The climb settles where this equals $\alpha$. At $\alpha = 0.10$,

$$0.10 = 0.06 + \frac{s}{9} \quad\Longrightarrow\quad s = 0.36 .$$

This is the right root: at $s = 0.36$ the condition is $\alpha^2 - 0.70\,\alpha + 0.06 = 0$, with roots 0.10 and 0.60, and a climb from 0.06 stops at the first. A smaller $s$ stops it sooner, so the answer is $s \le 0.36$.

**Must hit, strict (a):**

- The fixed point, solved for $s$; the smaller root.

**Must hit, strict (b):**

- *Here:* no type attacks in cold blood, so from calm nobody strikes and the climb never starts.

- *There:* nothing. That peace fails with everything known: whatever the division, at least one side does better by striking first. It takes a smaller edge, or a costlier war.

**Accept also (b):** "everyone attacks" is still an equilibrium here, so the proof protects only a crisis that begins calm.

**Wrong turns:** Answering (a) with the critical value, $(1 - \sqrt{0.06})^2 \approx 0.57$. That only keeps fear from climbing to certainty; just below it the climb settles at about 24 percent.

**Model answer (b):** Here it removes the few real aggressors whom everyone else was reacting to, so from calm nobody attacks. In the other case it changes nothing, because neither side was in doubt: the edge from striking first is worth more than the war costs, and only shrinking the edge (shelters again) or a costlier war would leave a division both would keep.

</details>

## Connections

- **Backward:** [1.3](01-03-incentives-to-misrepresent.md) ended with the [cost of being believed](../reference.md#cost-of-being-believed); this lesson says where such a cost can be put. [1.2](01-02-private-information-and-the-risk-return-trade-off.md) hid the cost of war, and here what is hidden is whether war beats giving way.
- **Forward:** [2.2](02-02-audience-costs.md) fixes the size of the penalty, calls it an [audience cost](../reference.md#audience-cost), and finds bluffing. [2.3](02-03-brinkmanship-and-the-threat-that-leaves-something-to-chance.md) turns to threats that neither sink money nor bind anyone, but create a shared risk. [2.5](02-05-do-audience-costs-exist.md) weighs the evidence. [5.1](05-01-the-security-dilemma-formally-trust-and-reassurance.md) is the mirror image, [costly reassurance](../reference.md#costly-reassurance): a signal of peaceful aims that a predator would not copy. [5.5](05-05-alliances-credibility-entrapment-and-abandonment.md) reads an alliance as a tied hand. The tied hands of [6.3](06-03-two-level-games.md) are different: a negotiator bound by a parliament.
- **Sideways:** a sunk cost here is a lobby's spending in [`political-economy` 4.3](../../political-economy/lessons/04-03-lobbying-protection-for-sale.md). A pledge gives up an option in order to move a rival, which is [commitment](../../game-theory-refresher/reference.md#commitment) in [`game-theory-refresher` 2.2](../../game-theory-refresher/lessons/02-02-subgame-perfection-commitment.md)'s sense. And it restores the condition Michael Spence's job-market signal needs ([`grad-game-theory` 4.5](../../grad-game-theory/lessons/04-05-signaling-games-refinements.md)): the same act is cheaper for the type worth revealing, because only the other type expects to pay. Robert Jervis (*The Logic of Images in International Relations*, 1970) drew an older line, between [signals and indices](../reference.md#signals-and-indices): what a sender can manipulate, against evidence thought too closely tied to its capabilities or intentions to be faked. [`international-relations` 2.5](../../international-relations/lessons/02-05-nuclear-deterrence.md) called Kennedy's declaration a public commitment; Result 2 is what that phrase needs in order to be a signal.
