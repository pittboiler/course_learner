# Conflict and Bargaining · Lesson 2.4: Deterrence and selection effects

> ⏱ ~15 min · Module 2: Signalling resolve and crisis bargaining · Builds on: [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md), [2.2](02-02-audience-costs.md), [1.2](01-02-private-information-and-the-risk-return-trade-off.md), [`international-relations` 2.5](../../international-relations/lessons/02-05-nuclear-deterrence.md), [`econometrics` 5.4](../../econometrics/lessons/05-04-censoring-truncation-sample-selection.md) · Unlocks: [2.5](02-05-do-audience-costs-exist.md), [5.5](05-05-alliances-credibility-entrapment-and-abandonment.md), [5.6](05-06-economic-sanctions-as-coercive-bargaining.md)

## Why this matters

Invented Peldrassa has bound itself by treaty to defend some of its border provinces and not others. A historian lists the crises in which its neighbour Calistrane moved against a province and Peldrassa warned it off. Where there was no treaty the warning worked three times in four. Where there was one it worked half the time. Did the treaties weaken the warnings? This lesson builds a world in which every treaty does its job and that table comes out anyway.

## The idea

[`international-relations` 2.5](../../international-relations/lessons/02-05-nuclear-deterrence.md) left a warning: [deterrence](../../international-relations/reference.md#deterrence-and-compellence) that works leaves nothing to observe. Here it becomes a prediction.

A challenger chooses whether to start a crisis. The surer it is that the defender will fight, the more it must want the prize to try. So a well-known commitment does two things. It keeps most challengers at home, which leaves no record. And it lets through only the most determined, who are the whole record. A list of crises can therefore make the best commitments look worst. This is the [selection effect in crises](../reference.md#selection-effect-in-crises).

There are [two kinds of success](../reference.md#general-and-immediate-deterrence). **General deterrence** succeeds when no challenge is made. **Immediate deterrence** succeeds when a challenge is made, the defender threatens, and the challenger climbs down. (James Fearon credits the distinction to Patrick Morgan, 1977. The criminal lawyer's [general deterrence](../../philosophy-of-law/reference.md#general-and-special-deterrence) is something else, and so is the [deterrence model](../../international-relations/reference.md#deterrence-model), a belief about what the adversary wants.) When the threat protects an ally, deterrence is [extended](../reference.md#extended-deterrence), and [5.5](05-05-alliances-credibility-entrapment-and-abandonment.md) takes it up.

The argument is Fearon's ("Selection Effects and Deterrence", *International Interactions*, 2002). The game and its numbers are our own teaching version.

## The model

The [game](../reference.md#deterrence-with-a-chooser) is [2.2](02-02-audience-costs.md)'s crisis with a move in front: the challenger decides whether there will be a crisis at all.

**Players and information.** A challenger C wants something that a defender D holds. It is worth $g$ to C, where $g$ is uniform on $[0,1]$ and known only to C. D is [resolved](../reference.md#resolved-and-unresolved-types) (it would rather fight than give way) with probability $\pi$. Both sides know $\pi$; only D knows which type it is.

**Timing.**

1. C challenges or stays out.
2. If challenged, an unresolved D gives way at once. A resolved D issues a threat that an unresolved D would not send, [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md)'s [costly signal](../reference.md#costly-signal-of-resolve).
3. C, now sure that D will fight, climbs down or presses on. Pressing on means war.

In 2.2 some threats were bluffs. Here none are, so that nothing but selection is at work.

**Payoffs to C.** Staying out: 0. D gives way: $g$. Climbing down: $-k$. War: $pg - c$. Here $p$ is *C's* chance of winning, $c$ its cost of war, and $k$ the price of a retreat, with $0 < k < c$. A C that is indifferent stays out, and after a threat climbs down.

**Solving it backwards.** After a threat C presses on if and only if $pg - c > -k$, that is, above the [press-on cut-off](../reference.md#press-on-cut-off)

$$g > \bar g = \frac{c-k}{p}.$$

Take $\bar g < 1$, so that some challengers would fight. Now the first move. A C that would climb down expects $(1-\pi)g - \pi k$ from a challenge. So it comes if and only if its stake is above the [challenge cut-off](../reference.md#challenge-cut-off)

$$g^* = \frac{\pi k}{1-\pi}.$$

If $g^* < \bar g$, every C above $\bar g$ comes too. Challenging and then climbing down would already pay it, and pressing on pays more.

**Result 1.** When $g^* < \bar g$,

$$\text{general success} = g^*, \qquad \text{immediate success} = \frac{\bar g - g^*}{1 - g^*}.$$

The first rises in $\pi$; the second falls. *In words:* the better known your resolve, the fewer challengers you see and the more determined they are, so the threats you make *in crises* fail more often.

*Why:* raise $\pi$ a little and the challengers who drop out are those just above $g^*$. Every one of them would have climbed down. Those above $\bar g$ all still come. The list loses its successes and keeps its failures.

**Result 2 ([when threats never work](../reference.md#when-threats-never-work)).** Once $\pi \ge \bar g/(k+\bar g)$, nobody comes who would climb down. The cut-off becomes $g^* = \dfrac{\pi c}{1-\pi+\pi p}$, and no immediate threat ever succeeds. If $c > p$, then from $\pi = \dfrac{1}{1+c-p}$ on nobody comes at all. *In words:* a commitment few doubt leaves only the crises no threat can stop, or none.

**What the results do not say.** They do not say that credible threats work badly. Fix the challenger, and let it doubt the threat. If it thinks D will fight with probability $\varphi$, pressing on is worth $(1-\varphi)g + \varphi(pg - c)$, which falls as $\varphi$ rises. At Example 1's numbers a C with $g = 0.7$ presses on at $\varphi = 0.6$ and climbs down only above 0.947. *On the same challenger a more credible threat never works worse, and often works better.*

The reversal is a correlation across cases, made by who shows up. In the language of `econometrics`, a crisis is a [collider](../../econometrics/reference.md#collider-bias): D's known resolve makes one less likely, and C's hidden stake makes one more likely. In the model the two are unrelated among all possible challengers, but among crises they go together. (The cases that never start are missing altogether, as in a [truncated sample](../../econometrics/lessons/05-04-censoring-truncation-sample-selection.md).)

**Comparative statics.** [Interest and strength leave different marks](../reference.md#interests-and-strength-in-crises).

- *Known interest* (anything that shows in advance that D cares) raises $\pi$. General success rises and immediate success falls. The chance of war at the outset, $\pi(1-\bar g)$, rises too while $g^* < \bar g$: a D that used to give way now fights.
- *Strength.* A stronger D means a lower $p$. That raises $\bar g$, so more challengers climb down. But $g^*$ does not move, because the challenger at the margin never planned to fight. In Example 1, weakening D so that $p$ goes from 0.5 to 0.625 leaves general success at 0.20 and cuts immediate success from 0.75 to 0.55.

So the *balance of interests* and the *balance of power* leave opposite marks on a list of crises. A defender's known interest should go with the failure of its threats, and its strength with their success. Fearon ("Signaling versus the Balance of Power and Interests", *Journal of Conflict Resolution*, 1994) found that pattern in 58 crises collected by Paul Huth and Bruce Russett (1988). An alliance with the threatened state and, less surely, nearness to it went with failure (trade with it did not fit). Strength went with success: where a minor power challenged a major-power defender, the threat worked in 18 cases of 20; in the other 34 with data, in 16. (His route is subtler than ours. The weak challenge the strong only where the strong side's interest is in real doubt, and there a costly signal can still change minds.)

**Why the balance of power predicts so poorly [who wins observed crises](../reference.md#balance-of-power-and-crisis-outcomes).** In his other article of that year ("Domestic Political Audiences and the Escalation of International Disputes", *American Political Science Review*, 1994), power and interests that everybody can see affect who gives way *without* a crisis. Once both sides have chosen to escalate, they have no direct effect on who backs down. A weak state in a crisis knew that it was weak and came anyway. This is a result about his model, and it does not say that the weak usually win: in the 20 cases above they mostly lost. (For a model in which the less resolved side can win, see [2.3](02-03-brinkmanship-and-the-threat-that-leaves-something-to-chance.md).)

**Where the model runs out.** The assumption doing the work is that challengers *know* $\pi$. If they misjudge it, a crisis may show a mistake and not determination. That is one side of a real dispute, in which [two teams read the same crises](../reference.md#huth-russett-and-lebow-stein).

- *The counts.* Huth and Russett find 34 successes in their 58 cases. Richard Ned Lebow and Janice Gross Stein ("Deterrence: The Elusive Dependent Variable", *World Politics*, 1990) used the same definition but asked for evidence that attack and defence were seriously intended. Of Huth and Russett's cases they accepted ten, with at most two successes.
- *The readings.* Fearon (2002) points out that selection predicts just this: keep only the cases of serious intent, and the failure rate rises. Lebow and Stein read the failures otherwise: leaders strongly driven to challenge misjudge the warnings they are sent. Huth and Russett (1990) replied to them that judging intent from documents has grave difficulties of its own.
- *The wider list.* [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md)'s 2,436 militarized disputes, 106 of which reached war, are selected too: each began where general deterrence had failed.

## Picture

![Two panels, one above the other, share a horizontal axis: the known chance that the defender is resolved, from 0 to 0.9. Top panel, marked as leaving no record: general success rises from 0 to 0.20 at 0.5, 0.60 at 0.75 and 0.89 at 0.85. Bottom panel, shaded and marked as all that a list of crises shows: immediate success falls from 0.80 to 0.75 at 0.5 and 0.50 at 0.75, drops to zero at 0.8 and stays there. A dashed vertical line marks 0.8 in both.](assets/02-04-fig1.svg)

Example 1's numbers: the top curve is made of events that did not happen, so a list of crises holds only the bottom one.

## Worked examples

**Example 1 (clean): the historian's table.** Let $p = 0.5$, $c = 0.6$, $k = 0.2$, so $\bar g = 0.4/0.5 = 0.8$. Suppose Calistrane thinks Peldrassa resolved with probability 0.5 where there is no treaty and 0.75 where there is one. The challenge cut-offs are

$$\frac{0.5 \times 0.2}{0.5} = 0.2 \qquad\text{and}\qquad \frac{0.75 \times 0.2}{0.25} = 0.6 .$$

Take 1,000 occasions of each kind on which Calistrane might challenge.

| | No treaty | Treaty |
|---|---|---|
| Never start | 200 | 600 |
| Challenges | 800 | 400 |
| … Peldrassa gives way | 400 | 100 |
| … Peldrassa threatens | 400 | 300 |
| …… Calistrane climbs down | 300 | 150 |
| …… war | 100 | 150 |
| **Peldrassa keeps the province in peace** | **500** | **750** |

- *What the historian sees:* warnings that worked 300 times in 400, then 150 in 300.
- *Why:* the average stake of a Calistrane that comes is 0.6 without a treaty and 0.8 with one. The treaty kept the half-hearted at home.
- *What the historian misses:* the first row. General success went from 0.20 to 0.60, and 250 more occasions ended with the province kept in peace.
- *What the treaty cost:* war rose from 100 to 150, because a Peldrassa that used to give way now fights.

**Example 2 (hard): a commitment few doubt.** Now $\pi = 0.85$, past Result 2's point $0.8/(0.2+0.8) = 0.8$. The cut-off is $g^* = 0.51/0.575 \approx 0.887$. Of 1,000 occasions 113 bring a challenge and about 96 a threat, and *none* of the threats works.

Two explanations fit that record exactly. Threats do nothing; or the commitment did all its work before any crisis began. No study of those 96 crises, however careful, can tell them apart. The 887 occasions when nothing happened could. Compare how often similar provinces with and without the commitment are challenged, or watch what happens to challenges after a change in $\pi$ that Calistrane could see. Here the model stops. It says only where the evidence must lie: among events that did not occur.

## Watch out

- **You might think** the model shows that credible threats make deterrence fail, **but actually** on any one challenger they work at least as well. The threats that fail more often are those made to challengers who came *in spite of* a known commitment.
- **You might think** a failed threat in the data was a weak threat, **but actually** it may have been a strong one, aimed at somebody no threat could move.
- **You might think** Example 1 is evidence that real treaties deter, **but actually** that went in as an assumption: a treaty raises $\pi$. What comes out is that a list of crises cannot show otherwise.

## One-liner

> Known resolve keeps the half-hearted at home, so the crises that remain are the ones its threats were least likely to win.

## Problems

**P1 (🟢)** *(Exegetical.)* Five one-line histories of Calistrane and Peldrassa, all invented:

(a) Calistrane's staff drafts a plan to seize an island, notes the garrison and shelves it. Nobody outside ever learns of the plan.

(b) Calistrane masses troops, Peldrassa warns it, and the troops go home.

(c) Calistrane masses troops, Peldrassa warns it, and Calistrane attacks.

(d) Calistrane has never wanted the island.

(e) Calistrane seizes the island and Peldrassa does nothing.

For each, one line: did general deterrence succeed, was there an immediate threat, did the threat succeed, and would a list of crises contain the case? Then say which two look the same from outside.

**P2 (🟡)** *(Formal.)* Use the lesson's game: C's stake $g$ is uniform on $[0,1]$ and private; D is resolved with probability $\pi$, known to both; C challenges or stays out (0); an unresolved D gives way (C gets $g$); a resolved D threatens, and C then climbs down ($-k$) or fights ($pg - c$). An indifferent C stays out or climbs down. Let $p = 0.5$, $c = 0.4$, $k = 0.1$.

(a) Which challengers press on after a threat?

(b) Find general and immediate success at $\pi = 0.5$ and at $\pi = 0.8$.

(c) From which $\pi$ on does no threat ever work?

**P3 (🔴)** *(Formal (a) · Exegetical (b)–(d).)* An **invented** report to Peldrassa's parliament, by the analyst Whistlecroft:

> "We studied 180 crises in which a defender issued a warning. Where a treaty covered the territory, the warning worked in 30 cases of 90. Where none did, it worked in 50 of 90. Treaties weaken warnings. Cancel ours."

(a) Show that Problem 2's model produces exactly these rates if a treaty raises $\pi$ from 0.5 to 0.8. Then find, per 100 occasions of each kind, how often the territory is kept in peace, given up, and fought over.

Answer (b)–(d) in 150 words or fewer in all.

(b) What is missing from the sample, and what does the model say it would show?

(c) Name one finding that would support the report.

(d) Suppose you compared how often territories with and without a treaty are challenged. What could still go wrong?

<details>
<summary>Solutions</summary>

**P1** *(Exegetical)*

| | General deterrence | Immediate threat? | Did it succeed? | In a list of crises? |
|---|---|---|---|---|
| (a) | succeeded | no | no threat to judge | no |
| (b) | failed | yes | yes | yes |
| (c) | failed | yes | no | yes |
| (d) | nothing to deter | no | no threat to judge | no |
| (e) | failed | no | no threat to judge | probably as a dispute, not as a test of a threat |

(a) and (d) look the same from outside: no challenge, no crisis.

**Must hit, strict:**

- (a) is a success of general deterrence, and it leaves no record.

- (b) is a failure of general deterrence *and* a success of immediate deterrence. The two are judged at different moments.

- (d) is not a success. Deterrence needs somebody who would otherwise have acted.

- (e) says nothing about whether threats work, because none was made.

- The pair is (a) and (d), so an uneventful record can mean a strong commitment or no wish to challenge.

**Accept also:** for (b), the doubt Lebow and Stein would raise: did Calistrane seriously mean to attack? On the lesson's definition it is a success; on a stricter reading of the evidence it might not be counted at all.

**Wrong turns:** calling (b) a plain success (a challenge was made, so something had already failed); scoring (e) as a failed threat.

---

**P2** *(Formal)*

(a) C presses on if and only if $0.5g - 0.4 > -0.1$, that is $g > 0.6$. So $\bar g = 0.6$.

(b) A C that would climb down challenges if and only if $(1-\pi)g > 0.1\pi$.

- At $\pi = 0.5$: $g^* = 0.05/0.5 = 0.1$, which is below 0.6. General success is $0.1$. Immediate success is $\dfrac{0.6 - 0.1}{1 - 0.1} = \dfrac59 \approx 0.56$.

- At $\pi = 0.8$: $g^* = 0.08/0.2 = 0.4$, still below 0.6. General success is $0.4$. Immediate success is $\dfrac{0.6 - 0.4}{1 - 0.4} = \dfrac13$.

(c) No threat works once $g^* \ge \bar g$: $\dfrac{0.1\pi}{1-\pi} \ge 0.6$, so $\pi \ge \dfrac{0.6}{0.7} = \dfrac67 \approx 0.857$.

**Must hit, strict:**

- The last move first: the comparison after a threat is $pg - c$ against $-k$, not against 0. The troops are already out, and going home costs $k$.

- Immediate success is a share of those who *come*, so divide by $1 - g^*$.

- The check that $g^* < \bar g$ before using the formula.

**Wrong turns:** comparing war with 0, which gives $g > 0.8$; reporting $\bar g - g^*$ (0.5 and 0.2) as the success rate; multiplying by $\pi$ (all threats come from resolved defenders, so $\pi$ cancels from the rate).

---

**P3** *(Formal (a) · Exegetical (b)–(d))*

(a) From Problem 2, immediate success is $\frac13 = \frac{30}{90}$ at $\pi = 0.8$ and $\frac59 = \frac{50}{90}$ at $\pi = 0.5$. Per 100 occasions:

| | No treaty, $\pi = 0.5$ | Treaty, $\pi = 0.8$ |
|---|---|---|
| Never start | 10 | 40 |
| Challenges | 90 | 60 |
| Given up without a threat | $90 \times 0.5 = 45$ | $60 \times 0.2 = 12$ |
| Threats | 45 | 48 |
| … work | $45 \times \frac59 = 25$ | $48 \times \frac13 = 16$ |
| … war | 20 | 32 |
| **Kept in peace** | $10 + 25 = 35$ | $40 + 16 = 56$ |

So the territory is kept in peace 35 times without a treaty and 56 with one, given up 45 times against 12, and fought over 20 times against 32.

(b)–(d) See the model answer.

**Must hit, strict (a):**

- $\frac13$ and $\frac59$ from the model, and 35, 45, 20 against 56, 12, 32. Each column adds to 100.

**Must hit, strict (b):**

- The occasions when nobody challenged: 40 in 100 with a treaty, 10 without. That is where the treaty does its work.

**Must hit, strict (c):**

- A finding that the model with a working treaty does *not* produce: treaty territories are challenged as often as similar ones without a treaty; or the same kind of challenger yields less to a warning backed by a treaty.

**Must hit, strict (d):**

- Treaties are not handed out at random. If they are signed where danger is greatest, the two groups differed before any treaty ([selection bias](../../econometrics/reference.md#selection-bias)).

**Accept also:** in (b), the challenges conceded without a warning, 12 in 100 against 45, which the report leaves out as well. In (d), that a treaty may be signed where the defender was already known to care.

**Wrong turns:** "the report proves nothing, so the treaties work." The record fits treaties that keep challengers away and treaties that do weaken warnings; the report's error is to claim that it settles which. Also: hiding the rise in war from 20 to 32. Parliament does face a trade-off, only not the one the report describes.

**Model answer (b)–(d):** (b) The sample has only disputes that reached a warning. It lacks those that never began. In the model they are 40 occasions in 100 with a treaty and 10 without, so the treaty works where the report does not look. (c) It would support the report if territories with a treaty were challenged as often as similar ones without, or if the same kind of challenger gave way less often when a treaty stood behind the warning. (d) Treaties may be signed where an attack is most feared. Then treaty territories would be challenged often even if every treaty deterred, and a plain comparison would make treaties look useless or harmful. The two groups must have been alike before the treaties were signed.

</details>

## Flashback

**From Lesson [2.2](02-02-audience-costs.md) (Audience costs):** *(Formal.)* D learns whether it is resolved, then concedes quietly (D 0, C 1) or threatens. After a threat C backs down (D 1, C 0) or stands firm; then D fights, which costs C $\ell$, or backs down (D $-a$, C 1). Invented data: Fenskarn (C) made 800 demands of Lormenth (D), each a fresh play with the same numbers. Lormenth conceded quietly 450 times and threatened 350 times. Fenskarn backed down 140 times and stood firm 210 times, which led to 60 wars and 150 retreats by Lormenth. Assume that the counts match the [semi-separating equilibrium](../reference.md#semi-separating-equilibrium) exactly.

(a) Find $\ell$, $a$, and the chance $q$ that Lormenth is resolved.

(b) How many of the 350 threats were bluffs, and what did a bluff earn on average? One sentence: why is that no accident?

<details>
<summary>Solution</summary>

(a) *War cost.* When Fenskarn stands firm, a resolved Lormenth fights and an unresolved one retreats. So a threat is real with probability $60/210 = 2/7$. In equilibrium that is $\frac{1}{1+\ell}$, so $\ell = 2.5$: two and a half bluffs for every real threat, as $150/60$ says directly.

*Audience cost.* Fenskarn backs down with probability $140/350 = 0.4 = \frac{a}{1+a}$, so $a = 2/3$.

*Prior.* Fenskarn cannot see the type, so the threats it backed down from were real in the same proportion, $2/7$. That makes $350 \times 2/7 = 100$ real threats. A resolved Lormenth always threatens, so $q = 100/800 = 1/8$. (This is below $2/7$, as the equilibrium needs.)

(b) $350 - 100 = 250$ bluffs. Of these 100 worked and 150 were called, so the average is $\frac{100(1) - 150(2/3)}{250} = 0$, the same as a quiet concession. If bluffs paid more, every unresolved leader would threaten and Fenskarn would stop believing it; if they paid less, none would, and Fenskarn would always give way.

**Must hit, strict:**

- *Lormenth's* conduct when called reveals Fenskarn's payoff $\ell$; *Fenskarn's* rate of retreat reveals Lormenth's $a$.

- The share $2/7$ applies to all 350 threats.

- 250 bluffs, worth 0 on average, because a side that mixes must be indifferent.

**Wrong turns:** $q = 60/800$. That is the chance of war at the outset: it leaves out the 40 real threats from which Fenskarn backed down.

</details>

## Connections

- **Backward:** the threat is [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md)'s separating signal and the crisis is [2.2](02-02-audience-costs.md)'s, with the challenger's choice to start it put in front. In [1.2](01-02-private-information-and-the-risk-return-trade-off.md) the side with the secret waited for an offer, and the other side ran [a risk](../reference.md#risk-return-trade-off) to get more; here the side with the secret decides whether anything happens at all.
- **Forward:** [2.5](02-05-do-audience-costs-exist.md) needs this result before it can weigh its evidence. [5.5](05-05-alliances-credibility-entrapment-and-abandonment.md) finds the effect in the alliances that get tested, and [5.6](05-06-economic-sanctions-as-coercive-bargaining.md) in sanctions, where the threat does the work and the imposed cases are what is left.
- **Sideways:** [`institutions-and-development` 3.2](../../institutions-and-development/lessons/03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md) has the domestic twin: a coup threat that works is never carried out, so quiet years can mean a strong threat or none. The nearest relative in game theory is the entrant facing an incumbent who may be tough, in [`game-theory-refresher` 3.1](../../game-theory-refresher/lessons/03-01-bayesian-games.md). Choosing cases by how they turned out is [`comparative-politics`](../../comparative-politics/reference.md#selection-on-the-dependent-variable)'s warning; here the cases choose themselves. Whether such threats may be made at all is [`catholic-social-teaching` 5.4](../../catholic-social-teaching/lessons/05-04-deterrence-and-the-challenge-to-just-war.md)'s question. This model does not judge.
