# Conflict and Bargaining · Lesson 2.2: Audience costs

> ⏱ ~15 min · Module 2: Signalling resolve and crisis bargaining · Builds on: [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md), [1.3](01-03-incentives-to-misrepresent.md), [`game-theory-refresher` 1.3](../../game-theory-refresher/lessons/01-03-mixed-strategies.md), [`grad-game-theory` 4.4](../../grad-game-theory/lessons/04-04-perfect-bayesian-sequential-equilibrium.md), [`prob-stat-refresher` 1.2](../../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md) · Unlocks: [2.4](02-04-deterrence-and-selection-effects.md), [2.5](02-05-do-audience-costs-exist.md), [6.1](06-01-the-democratic-peace-formally-what-an-opposition-reveals.md)

## Why this matters

The president of invented Brulanth goes on national television and says that if Oxmarrel moves into the border towns there will be war. Her own party is watching. If she climbs down now, it may finish her. In Oxmarrel the council asks the natural question: would she have said that if she did not mean it? Sometimes, yes. This lesson works out how often, and what the council should do about it.

## The idea

In [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md) a leader could make her pledge as large as she liked, so a resolved one could often find a pledge that no bluffer would copy. Real leaders do not choose the size of the penalty. Voters, parties or colleagues do, and it may be modest. Then a public threat is a gamble that a leader who does not mean it will sometimes take. If nobody bluffed, every threat would be believed, and a bluff would win for free. If everybody bluffed, no threat would be believed, and a bluff would lose. The answer lies in between: some bluffing, some belief, and two rates that hold each other in place.

The penalty is called an [audience cost](../reference.md#audience-cost): what a leader loses *at home* for threatening in public and then backing down. James Fearon put it at the centre of crisis bargaining in "Domestic Political Audiences and the Escalation of International Disputes" (*American Political Science Review*, 1994). The small game below, with its formulas and numbers, is this course's and not his.

Its solution is a [semi-separating equilibrium](../reference.md#semi-separating-equilibrium): one type's move is fixed and the other's is random, so the move is evidence but not proof. [`grad-game-theory` 4.5](../../grad-game-theory/lessons/04-05-signaling-games-refinements.md) names this kind without solving one. Here is one solved slowly.

## The model

**Players and timing.** This is our [audience-cost crisis game](../reference.md#audience-cost-crisis-game). Oxmarrel, the challenger C, has demanded something that Brulanth, the defender D, holds.

1. Nature makes D *resolved* with probability $q$, and otherwise *unresolved*.
2. D concedes quietly or threatens in public.
3. After a threat, C backs down or stands firm.
4. If C stands firm, D fights or backs down.

**Information.** Only D knows its type. Everything else is common knowledge. ([Resolved](../reference.md#resolved-and-unresolved-types) here means that D would rather fight than give way. In 1.2 it meant a low cost of war.)

**Payoffs.** Let $a > 0$ be D's audience cost and $\ell > 0$ what a war costs C.

| Outcome | D gets | C gets |
|---|---|---|
| D concedes quietly | 0 | 1 |
| D threatens, C backs down | 1 | 0 |
| C stands firm, D fights | $w_R$ if resolved, $w_U$ if not | $-\ell$ |
| C stands firm, D backs down | $-a$ | 1 |

with $w_U < 0 < w_R < 1$. No tie-break is needed: nobody is indifferent at the last move (unless $a = -w_U$ exactly), and a player who mixes is indifferent by construction.

**The last move.** A resolved D fights, since $w_R > 0 > -a$. An unresolved D backs down if and only if $-a > w_U$, that is, if the penalty hurts less than the war. Suppose so for now: $a < -w_U$.

**Why nobody can play it straight.** A resolved D always threatens: however a threat ends, it gets more than 0. What should an unresolved D do?

- *Never threaten?* Then a threat proves resolve, C backs down, and an unresolved D would win 1 by threatening.
- *Always threaten?* Then a threat is no news. C keeps its prior $q$ and, if $q$ is low, stands firm. The bluff loses $a$, and conceding would have been better.

So it bluffs some of the time. A player mixes only when its options are worth the same (the [indifference principle](../../game-theory-refresher/reference.md#indifference-principle), applied here to one *type* of a player). What makes a bluffer indifferent is how often C backs down. So C must mix too, and what makes C indifferent is how often D bluffs. The two conditions are [cross-wired](../reference.md#cross-wired-indifference): each side's rate is fixed by the *other* side's payoffs.

**Step 1: C's indifference fixes the bluffing rate.** Let $q'$ be C's belief, after a threat, that D is resolved. Standing firm wins 1 from a bluffer and loses $\ell$ to a resolved D. Backing down is worth 0. C is indifferent when

$$(1-q')\cdot 1 + q'\cdot(-\ell) = 0 \quad\Longleftrightarrow\quad q' = \frac{1}{1+\ell}.$$

Now let an unresolved D threaten with probability $\sigma_U$. [Bayes' rule](../../prob-stat-refresher/reference.md#bayes-theorem) says what C believes after a threat, and it has to be that value:

$$\frac{q}{q + (1-q)\,\sigma_U} = \frac{1}{1+\ell} \quad\Longrightarrow\quad \sigma_U = \frac{\ell q}{1-q}.$$

*In words:* calling a bluff wins 1 and calling a real threat loses $\ell$, so C is torn when there are exactly $\ell$ bluffs for every real threat. This [bluffing rate](../reference.md#bluffing-rate) is a proper probability, below 1, when $q < \frac{1}{1+\ell}$. That is what "if $q$ is low" meant above.

**Step 2: the bluffer's indifference fixes C's retreat rate.** Let C back down with probability $\sigma_C$. To an unresolved D a threat is worth 1 if C backs down and $-a$ if it does not; conceding is worth 0. So

$$\sigma_C\cdot 1 + (1-\sigma_C)(-a) = 0 \quad\Longrightarrow\quad \sigma_C = \frac{a}{1+a}.$$

**Step 3: check those who do not mix.** A resolved D gets $\sigma_C + (1-\sigma_C)w_R > 0$ from a threat, so it strictly prefers to make one. A bluffer who is called backs down, since $-a > w_U$. Beliefs come from Bayes' rule and every move is a best reply, so this is a [perfect Bayesian equilibrium](../../game-theory-refresher/reference.md#perfect-bayesian-equilibrium). It is the only one: the two bullets above ruled out the alternatives.

**Result (semi-separating equilibrium).** If $q < \frac{1}{1+\ell}$ and $a < -w_U$, there is exactly one equilibrium. A resolved D always threatens, an unresolved D threatens with probability $\frac{\ell q}{1-q}$, and C backs down with probability $\frac{a}{1+a}$. A threat is made with probability $q(1+\ell)$. War needs a resolved D and a C that stands firm, so its [probability](../reference.md#war-at-the-outset-and-after-a-threat) is

$$\frac{q}{1+a}\ \text{ at the outset}, \qquad \frac{1}{(1+\ell)(1+a)}\ \text{ once a threat has been made.}$$

*In words:* a threat lifts [C's belief](../reference.md#belief-after-a-threat) from $q$ to $\frac{1}{1+\ell}$ and no further. C sometimes gives way to a bluff and sometimes stands firm against a leader who means it. The second mistake is the war.

**Comparative statics.**

- *Raise $a$.* C backs down more often, and war becomes less likely. The bluffing rate does not move, because C's payoffs set it.
- *Raise $\ell$.* C is easier to scare, so it takes *more* bluffing to keep it in two minds. War at the outset does not move.
- *Raise $w_R$.* Only the resolved type's own payoff changes.

**The change of form.** The equilibrium [changes form](../reference.md#change-of-form) if $a > -w_U$: an unresolved D whose threat is called would now rather fight than pay, so every threat is meant. Both types threaten, C backs down for certain, and there is no war. This is 2.1's [lock-in](../reference.md#lock-in). (If instead $q > \frac{1}{1+\ell}$, C backs down on its prior alone and, again, both types threaten.)

**Where the model runs out.**

- *Nobody tests a side that is locked in.* Drop that, as Example 2 does, and the comforting zero goes.
- *One threat, one reply.* In [Fearon's own model](../reference.md#fearon-1994-crisis-model) a crisis is a public [war of attrition](../reference.md#war-of-attrition) in which each side's audience cost grows until neither will back down. The side whose costs rise faster is less likely to give way. But if both sides' costs rise at the same rate, that rate does not affect the risk of war once a crisis has begun. That democratic leaders create such costs more easily is, in the article, a working hypothesis.
- *The penalty is assumed.* Why should anyone punish? A called bluff may reveal a poor leader, but voters who are [choosing the next government](../../political-economy/reference.md#sanctioning-and-selection), rather than settling a score, may spare one they would still prefer. Jessica Weeks ("Autocratic Audience Costs", *International Organization*, 2008) looks for the punishers among the elites of some autocracies.
- *[Reputation is a different cost](../reference.md#reputation-versus-audience-cost).* It is paid in *later* disputes, because foreign governments now believe less; an audience cost is paid at home. Fearon's article counts both and stresses the domestic one; this course keeps the word for that one. Reputation needs a [repeated game](../../institutions-and-development/reference.md#reputation-as-a-repeated-game), and ours is played once.
- *Is it real?* Whether this mechanism was at work in actual crises is disputed, and is [2.5](02-05-do-audience-costs-exist.md)'s question.

## Picture

![Two panels over the audience cost from 0 to 1.5. Top: Oxmarrel's retreat rate climbs from 0 to one half as the cost rises to 1, while the bluffing rate stays flat at one half; at 1 both jump to 1. Bottom: the risk of war falls from 0.20 to 0.10 and drops to 0 past 1. A dashed line, for a rival who may not listen, jumps up to 0.15 instead.](assets/02-02-fig1.svg)

At Example 1's numbers: a bigger penalty changes how often C gives way, not how often D bluffs, until the form changes at $a = 1$. The dashed line is Example 2.

## Worked examples

**Example 1 (clean): how often is she bluffing?** Let $q = 0.2$, $w_R = 0.3$, $w_U = -1$, $\ell = 2$ and $a = 0.6$. Both conditions hold: $0.2 < \frac13$ and $0.6 < 1$.

- *Bluffing.* C is indifferent at $q' = \frac13$, two bluffs for each real threat. So $\sigma_U = \frac{2(0.2)}{0.8} = \frac12$.
- *Retreat.* $\sigma_C = \frac{0.6}{1.6} = \frac38$.
- *In ten such crises,* expect two real threats, four bluffs and four quiet concessions.
- *War.* At the outset $0.2 \times \frac58 = \frac18$. Once a threat has been made, $\frac13 \times \frac58 = \frac{5}{24} \approx 0.208$.

Now check it as an examiner would, from the proposed rates back to the players.

- *C:* the rate $\frac12$ gives $q' = \frac{0.2}{0.2 + 0.4} = \frac13$, so standing firm is worth $\frac23 - \frac23 = 0$, the same as backing down.
- *The bluffer:* a threat is worth $\frac38 - \frac58(0.6) = 0$, the same as conceding.
- *The resolved D:* a threat is worth $\frac38 + \frac58(0.3) = 0.5625 > 0$.
- *The last move:* $-0.6 > -1$, so a called bluffer backs down.

**Example 2 (hard): a rival who may not listen.** Add 2.1's [determined challenger](../reference.md#determined-challenger): with probability $r = 0.15$ Oxmarrel stands firm whatever it hears, and only Oxmarrel knows it.

*At $a = 0.6$ nothing visible changes.* The bluffer still needs a total chance of retreat of $\frac38$, so an ordinary C backs down more often, with probability $0.375/0.85 \approx 0.441$. Its own indifference is untouched, so bluffing stays at $\frac12$ and war at $\frac18$.

*At $a = 1.2$ the form has changed.* A called bluffer now fights, because $-1 > -1.2$. An ordinary C backs down; a determined one does not. An unresolved D still prefers to threaten, since $0.85(1) + 0.15(-1) = 0.70 > 0$. So both types threaten, and war comes with probability **0.15**.

Doubling the penalty *raised* the risk of war, from 0.125 to 0.15, and four in five of those wars are fought by an unresolved leader, who would have lost less by conceding at the start. "A large enough audience cost makes war impossible" is true only of a rival who is certain to be listening and free to retreat. The model does not say how likely that is.

## Watch out

- **You might think** an audience cost is the price of an unpopular concession, but actually it is the *extra* price of conceding after a public threat. A quiet concession is the zero it is measured from.
- **You might think** a leader who bluffs has miscalculated, but actually a bluff here is worth exactly as much to her as conceding.
- **You might think** you find C's rate from C's own indifference, but actually that equation contains only D's rate. Solve each player's condition for the *other's* rate.

## One-liner

> When the price of an empty threat is limited, leaders bluff just often enough to keep the rival guessing, and the rival gives way just often enough to keep the bluffer guessing.

## Problems

**P1 (🟢)** *(Formal.)* In the lesson's crisis game D learns privately whether it is resolved, then concedes quietly or threatens in public; after a threat C backs down or stands firm; if C stands firm, D fights or backs down. Players who mix are indifferent, so no tie-break is needed. Let $q = 0.1$, $w_R = 0.4$, $w_U = -1.6$, $\ell = 3$ and $a = 1$. Someone proposes this equilibrium: a resolved D always threatens, an unresolved D threatens with probability $\frac13$, and C backs down with probability $\frac12$.

(a) Verify that it is an equilibrium. Check C, the unresolved D and the resolved D, and do not forget the last move.

(b) Find the probability of war at the outset, and once a threat has been made.

**P2 (🟡)** *(Formal.)* The same game. Start from Example 1 ($q = 0.2$, $w_R = 0.3$, $w_U = -1$, $\ell = 2$, $a = 0.6$) and change one thing at a time. For each change find the bluffing rate, C's retreat rate and the probability of war at the outset, and say in half a sentence whose indifference condition moved.

(a) War costs C 3 instead of 2.

(b) The prior $q$ falls to 0.1.

(c) The good is worth 1.4 to D instead of 1, so D gets 1.4 if C backs down. Its other payoffs are unchanged, and so are C's.

(d) A resolved D gets 0.5 from war instead of 0.3.

**P3 (🔴)** *(Formal (a), (d) · Exegetical (b)–(c).)* The same game, with $q = 0.25$, $w_R = 0.3$, $w_U = -0.9$, $\ell = 1.5$ and $a = 0.7$, all known to both governments. Brulanth's president has threatened on national television. The adviser Rothmayne, who is **invented**, tells Oxmarrel's council:

> "Her whole country heard her. Her party will not forgive a retreat. So she is not bluffing. So we must give way."

(a) In equilibrium, what should the council believe about her resolve?

(b) Which step of the advice fails, and why? 60 words or fewer.

(c) Would giving way be a mistake? What if the council were known to *always* give way? 60 words or fewer.

(d) How large would the penalty have to be for Rothmayne's conclusion to be right for certain? Would the reason given then be right too?

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) Four checks.

*C.* After a threat $q' = \frac{0.1}{0.1 + 0.9 \times \frac13} = \frac{0.1}{0.4} = \frac14$. Standing firm is worth $\frac34(1) + \frac14(-3) = 0$, the same as backing down. So C may mix.

*The unresolved D.* A threat is worth $\frac12(1) + \frac12(-1) = 0$, the same as conceding. So it may mix.

*The resolved D.* A threat is worth $\frac12(1) + \frac12(0.4) = 0.7 > 0$. So it threatens for certain.

*The last move.* A called unresolved D compares $-1$ (back down) with $-1.6$ (fight), and backs down. A resolved D compares $0.4$ (fight) with $-1$, and fights.

(b) War needs a resolved D and a C that stands firm: $0.1 \times \frac12 = 0.05$ at the outset. A threat is made with probability $0.1 + 0.9 \times \frac13 = 0.4$, so once one has been made the risk is $0.05/0.4 = 0.125$.

**Must hit, strict (a):**

- C's indifference is computed from the *posterior* $\frac14$, not from the prior 0.1.

- The bluffer's indifference is computed from C's rate, not from its own.

- The resolved type strictly prefers to threaten, and $-1 > -1.6$ at the last move.

**Must hit, strict (b):**

- 0.05 and 0.125, each with the right label.

**Wrong turns:** solving for the rates again in place of checking the ones proposed (acceptable, but then say why they are best replies); leaving out the last move, without which "C wins 1 from a bluffer" has no support; counting a called bluff as a war.

---

**P2** *(Formal)*

The bluffing rate comes from C's condition, $\sigma_U = \frac{\ell q}{1-q}$. For the retreat rate, let the good be worth $V$ to D. The bluffer's condition is $\sigma_C V - (1-\sigma_C)a = 0$, so $\sigma_C = \frac{a}{V+a}$. War at the outset is $q(1-\sigma_C)$. In every case $q < \frac{1}{1+\ell}$ and $a < 1 = -w_U$, so the form is unchanged.

| Change | Bluffing rate | C's retreat rate | War at the outset | What moved |
|---|---|---|---|---|
| Example 1 | $\frac12$ | $\frac38$ | $0.125$ | |
| (a) $\ell = 3$ | $\frac{3(0.2)}{0.8} = \frac34$ | $\frac38$ | $0.125$ | C's condition: C is easier to scare, so it takes more bluffs to keep it in two minds |
| (b) $q = 0.1$ | $\frac{2(0.1)}{0.9} = \frac29$ | $\frac38$ | $0.0625$ | C's belief starts lower, so fewer bluffs bring it to $\frac13$ |
| (c) $V = 1.4$ | $\frac12$ | $\frac{0.6}{2.0} = 0.3$ | $0.2 \times 0.7 = 0.14$ | the bluffer's condition: a richer prize must be offset by a firmer C |
| (d) $w_R = 0.5$ | $\frac12$ | $\frac38$ | $0.125$ | nobody's: a resolved D is not indifferent, so its payoff sets no rate |

**Must hit, strict:**

- A change in *C's* payoff or belief moves *D's* rate, and a change in the bluffer's payoff moves *C's* rate.

- In (c) the retreat rate is worked out afresh from the bluffer's condition, and war becomes *more* likely.

- In (d) nothing moves except the resolved D's own payoff.

**Wrong turns:** in (a), expecting a costlier war to make war rarer: the extra bluffs exactly offset C's extra caution. In (c), using $\frac{a}{1+a}$, which was derived for a good worth 1, or expecting a keener D to bluff more. In (d), expecting a fiercer resolved type to be believed more readily: C cannot see the type, and its belief depends only on $q$ and on how often bluffs are made.

---

**P3** *(Formal (a), (d) · Exegetical (b)–(c))*

(a) The conditions hold: $0.25 < \frac{1}{2.5} = 0.4$ and $0.7 < 0.9$. So $\sigma_U = \frac{1.5(0.25)}{0.75} = \frac12$ and

$$q' = \frac{0.25}{0.25 + 0.75 \times \frac12} = \frac{0.25}{0.625} = 0.4 .$$

She is resolved with probability 0.4, up from 0.25. Three threats in five are bluffs.

(d) Above 0.9, since then $-a < w_U = -0.9$. An unresolved president whose threat was called would fight, so standing firm would mean war for certain ($-1.5$ against 0), and the council should give way. But the reason would still be wrong. The threat would not show that she is *resolved*: both types would threaten, and the council's belief would stay at 0.25. It would show only that she can no longer afford to back down.

**Must hit, strict (a):**

- The posterior 0.4, from the bluffing rate $\frac12$ and Bayes' rule.

**Must hit, strict (b):**

- The failing step is "her party will not forgive a retreat, so she is not bluffing".

- A penalty of 0.7 is paid only if the bluff is called. The advice looks at its size and ignores the chance of escaping it.

**Must hit, strict (c):**

- Not a mistake: at $q' = 0.4$ standing firm is worth $0.6(1) - 0.4(1.5) = 0$, the same as giving way.

- As a *known rule* it fails: every unresolved leader would then threaten, a threat would be no news, and at $q' = 0.25$ standing firm would be worth $0.75 - 0.375 = 0.375 > 0$.

**Must hit, strict (d):**

- The threshold 0.9, from comparing $-a$ with $w_U$.

- The conclusion becomes right and the inference stays wrong: she would fight, but not because she is resolved.

**Wrong turns:** answering only that "she might be bluffing", without the posterior (partial credit); saying that a public threat proves nothing (it moves the belief from 0.25 to 0.4); saying that the council should stand firm because most threats are bluffs (it stands to lose 1.5 against a gain of 1, which offsets the odds exactly).

**Model answer (b):** The third sentence does not follow from the second. A retreat would cost her 0.7, but only if the council stands firm. A leader who does not mean it weighs that against the chance that the council gives way, and in equilibrium the gamble is worth exactly what conceding is. A real penalty is consistent with a bluff.

**Model answer (c):** No. At a belief of 0.4, giving way and standing firm are worth the same to the council. But giving way cannot be its known rule. Every unresolved leader would then threaten, threats would carry no news, and at the prior of 0.25 the council would do better to stand firm.

</details>

## Flashback

**From Lesson [1.6](01-06-indivisible-stakes-and-war-as-a-commitment-problem.md) (Indivisible stakes and war as a commitment problem):** *(Formal (a)–(b) · Exegetical (c).)* A royal seal that cannot be shared is worth 1 a year to whichever of Quinwarra and Ulvetha (invented) holds it. Both discount by $\delta$ a year; measure streams as shares of holding it for ever. They agree to draw lots *every* year: Quinwarra gets the seal for that year with probability $\ell$. Before or after any draw either side may fight, if it strictly prefers to. War gives the seal, from that year on, to Quinwarra with probability 0.58, and costs each side 0.10 in the same units.

(a) For which $\delta$ does the agreement hold with a fair coin?

(b) Which $\ell$ makes it hold at the smallest $\delta$, and what is that $\delta$?

(c) After a *single* draw for ever, no $\ell$ sends the loser home. One sentence: why do the odds matter here?

<details>
<summary>Solution</summary>

War is worth $0.58 - 0.10 = 0.48$ to Quinwarra and $0.42 - 0.10 = 0.32$ to Ulvetha.

(a) The side to watch is the one that has just lost a draw. It has nothing this year and its usual chance in every later one: $\delta\ell$ for Quinwarra, $\delta(1-\ell)$ for Ulvetha. With a fair coin peace needs $0.5\,\delta \ge 0.48$ and $0.5\,\delta \ge 0.32$, so $\delta \ge 0.96$. (Before a draw, or after winning one, a side expects more.)

(b) Peace needs $\delta\ell \ge 0.48$ and $\delta(1-\ell) \ge 0.32$. Adding them gives $\delta \ge 0.80$. That is reached only when both hold exactly: $\ell = 0.48/0.80 = 0.6$.

**Must hit, strict (a)–(b):**

- The test is applied to the loser, after the draw.

- $\delta \ge 0.96$; then $\ell = 0.6$ with $\delta = 0.80$, which is 1 less the two costs of war.

**Must hit, strict (c):**

- The loser of a yearly draw still holds its chance in all later draws, and fighting would forfeit it. The odds set the size of that stake. After a single draw the loser holds 0, whatever $\ell$ was.

**Wrong turns:** Testing only before the draw, where $0.5 > 0.48$ makes a fair coin look safe at any $\delta$. Using war's own odds, $\ell = 0.58$: Quinwarra then needs $\delta \ge 0.83$. The best odds follow the war *payoffs*, 0.48 to 0.32.

**Model answer (c):** Because a side that loses this year still has next year's draw to lose, and the better its odds, the more it would throw away by fighting.

</details>

## Connections

- **Backward:** [1.3](01-03-incentives-to-misrepresent.md) showed that [talk without a cost](../reference.md#cheap-talk-in-a-crisis) sorts nothing; [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md) showed that [tied hands](../reference.md#tying-hands) sort the types completely if the pledge can be made large enough without locking the bluffer in. A penalty of limited size falls between the two. The method is [`game-theory-refresher` 1.3](../../game-theory-refresher/lessons/01-03-mixed-strategies.md)'s mixing and [`grad-game-theory` 4.4](../../grad-game-theory/lessons/04-04-perfect-bayesian-sequential-equilibrium.md)'s beliefs, used together.
- **Forward:** [2.3](02-03-brinkmanship-and-the-threat-that-leaves-something-to-chance.md) turns to threats that nobody would carry out on purpose, and gives *resolve* a second meaning. [2.4](02-04-deterrence-and-selection-effects.md) lets C choose whether to start this crisis, which produces a [selection effect](../reference.md#selection-effect-in-crises). [2.5](02-05-do-audience-costs-exist.md) weighs the evidence. [3.3](03-03-holding-out-against-an-unknown-opponent.md) lets the wait itself do the signalling. [6.1](06-01-the-democratic-peace-formally-what-an-opposition-reveals.md) adds a second speaker, whose [support or opposition](../reference.md#opposition-signal) makes bluffs riskier.
- **Sideways:** [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md) asks when voters can be relied on to punish, which is where $a$ would have to come from. [`international-relations` 3.4](../../international-relations/lessons/03-04-constructivism.md) sends its readers here: audience costs are one way a rationalist explains why a state keeps its word without appeal to shared norms, and reputation, in [`institutions-and-development` 1.3](../../institutions-and-development/lessons/01-03-the-commitment-problem.md), is another. (The *audience* of an act of terrorism in [4.4](04-04-terrorism-as-costly-signalling.md) is a different thing: whoever is meant to see it.)
