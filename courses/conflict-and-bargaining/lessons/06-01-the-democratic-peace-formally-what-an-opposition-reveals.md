# Conflict and Bargaining · Lesson 6.1: The democratic peace formally: what an opposition reveals

> ⏱ ~15 min · Module 6: Domestic politics and the international economy · Builds on: [2.2](02-02-audience-costs.md), [1.3](01-03-incentives-to-misrepresent.md), [`international-relations` 3.2](../../international-relations/lessons/03-02-kants-peace-and-the-democratic-peace.md), [`international-relations` 3.3](../../international-relations/lessons/03-03-explaining-the-democratic-peace.md) · Unlocks: [6.2](06-02-winnable-wars-selection-and-the-selectorate.md)

## Why this matters

A prime minister threatens a neighbour with war. Then the leader of the opposition stands up. Nobody would gain more from a humiliating climb-down, and she backs the threat. In the neighbour's foreign ministry they had shrugged at the first speech, because every government says it is serious. It is the second speech they are reading twice. What did it tell them, and how much safer does it make the crisis?

## The idea

[`international-relations` 3.3](../../international-relations/lessons/03-03-explaining-the-democratic-peace.md) explained the [democratic peace](../../international-relations/reference.md#democratic-peace-finding) by [institutions that make going to war slow and public](../../international-relations/reference.md#institutional-explanation), and one of its premises added, in passing, that "the other side watches". This lesson turns that clause into a model. The finding itself, that democratic pairs have rarely if ever fought each other, belongs to [3.2](../../international-relations/lessons/03-02-kants-peace-and-the-democratic-peace.md) there and is not retold.

Three accounts start from the same institutions. On the [constraint account](../reference.md#constraint-account), democratic leaders are slowed down and can be refused. On the [audience-cost](../reference.md#audience-cost) account of [2.2](02-02-audience-costs.md), a leader pays at home for backing down. On Kenneth Schultz's [informational account](../reference.md#informational-democratic-peace), a democracy has a *second* public speaker, with her own reasons, who confirms the threat or undercuts it. The last two both work through what the other side learns.

Why listen to the second speaker? [1.3](01-03-incentives-to-misrepresent.md) showed why a government's own word is not enough: resolved or not, it would say the same thing. The opposition is no more honest by nature, but it wants the government's job, so it has little reason to help a bluff along. That makes bluffing riskier, so fewer bluffs are tried, and the threats that are made are believed more readily.

## The model

The mechanism is Schultz's ("Domestic Opposition and Signaling in International Crises", *American Political Science Review*, 1998; *Democracy and Coercive Diplomacy*, 2001). The game and its formulas are this course's own reduced form, not his.

**Players and timing.** Invented Huxavar, a democracy, wants a good worth 1 that Ulquarin holds.

1. Huxavar's government threatens or does nothing.
2. After a threat, Huxavar's opposition publicly supports or opposes it: the [opposition signal](../reference.md#opposition-signal).
3. Ulquarin concedes or stands firm.
4. If Ulquarin stands firm, the government fights or backs down.

**Information.** The government is [resolved](../reference.md#resolved-and-unresolved-types) with probability $q$ and otherwise *unresolved*. Government and opposition both know which. Ulquarin does not, and party politics is noisy: it reads the opposition's message rightly, whichever it is, only with probability $\theta$, where $\frac12 < \theta \le 1$. Call $\theta$ the [signal accuracy](../reference.md#signal-accuracy). The rest is common knowledge.

**Payoffs.** With no threat the government gets 0 and Ulquarin keeps its 1. A concession gives the government 1 and Ulquarin 0. Backing down costs the government its audience cost $a > 0$, and Ulquarin keeps its 1. War costs Ulquarin $c_B > 0$ and is worth $w_R > 0$ to a resolved government, $w_U < -a$ to an unresolved one. So if Ulquarin stands firm, a resolved government fights and an unresolved one backs down: its threat was a bluff. No tie-break is needed: nobody is indifferent at the last move, and a player who mixes is indifferent by construction. For now the opposition is *honest*: it supports a resolved threat and opposes a bluff.

**Without an opposition** this is [2.2](02-02-audience-costs.md)'s game. A resolved government always threatens, since the worst it can get is $w_R > 0$. Let unresolved governments bluff at rate $\beta$ and let Ulquarin concede with probability $y$. Ulquarin is indifferent when $(1-q)\beta = q c_B$, the bluffer when $y - a(1-y) = 0$. Hence the [semi-separating equilibrium](../reference.md#semi-separating-equilibrium), for $q c_B < 1-q$:

$$\beta_0 = \frac{q c_B}{1-q}, \qquad y_0 = \frac{a}{1+a}, \qquad \Pr(\text{war}) = q(1-y_0) = \frac{q}{1+a}.$$

War risk here is always measured at the outset, before any threat.

**With one: a first try.** Suppose Ulquarin gave way to every supported threat and stood firm against every opposed one. A bluff would then work only if the opposition's "no" were misread, which happens with probability $1-\theta$. It would be worth $(1-\theta) - \theta a$, which is negative exactly when

$$1-\theta < \frac{a}{1+a}.$$

Call such an opposition *legible*. Nobody would bluff against these replies. But then the replies are no longer Ulquarin's best: with no bluffs about, a threat that sounds opposed can only be a resolved one misread, and resisting it means war.

**The equilibrium.** So some bluffing survives, just enough to leave Ulquarin in two minds when it hears "opposed". That reading comes from a bluff with probability $(1-q)\beta\theta$ and from a misread resolved threat with probability $q(1-\theta)$. Standing firm gains 1 against the first and loses $c_B$ against the second, so

$$(1-q)\beta\theta = q(1-\theta)c_B \quad\Longrightarrow\quad \beta = \beta_0\,\frac{1-\theta}{\theta}.$$

After "supported", a bluff is too unlikely to be worth calling, and Ulquarin concedes. After "opposed" it concedes with a probability $y_o$ that keeps the bluffer indifferent. Bluffs must work as often as before, so $(1-\theta) + \theta y_o = y_0$. A resolved government is then resisted only if it is misread *and* Ulquarin stands firm, with probability $(1-\theta)(1-y_o) = (1-\theta)\frac{1-y_0}{\theta}$.

**Result.** With an honest, legible opposition ($0 < 1-\theta < \frac{a}{1+a}$), and $q c_B < 1-q$ as before, there is exactly one [equilibrium](../../grad-game-theory/lessons/04-04-perfect-bayesian-sequential-equilibrium.md). Ulquarin concedes to every supported threat, and to an opposed one with probability $y_o = \frac1\theta\big(\frac{a}{1+a} - (1-\theta)\big)$. Bluffing and war both shrink by one factor:

$$\beta = \beta_0\cdot\frac{1-\theta}{\theta}, \qquad \Pr(\text{war}) = \frac{q}{1+a}\cdot\frac{1-\theta}{\theta}.$$

*In words:* an honest opposition cuts bluffs and wars by the same factor, the odds that its message is misread.

Schultz names the two halves the "restraining" effect (fewer bluffs) and the "confirmatory" effect (real threats believed).

**Comparative statics.**

- *Accuracy.* As $\theta \to 1$, bluffs and wars both vanish.
- *Audience costs.* A higher $a$ still lowers war risk, through $\frac{1}{1+a}$: the two channels stack. It also lowers the accuracy a legible opposition needs, which is $\theta > \frac{1}{1+a}$. Below that cut-off the equilibrium changes form (Example 2).
- *What an outsider would see.* Threats, made with probability $q + (1-q)\beta$, become *rarer*, and those that are made are *resisted less*.

**Why honest?** The model asks for no public spirit, only for [office payoffs](../reference.md#opposition-honesty). Say supporting a threat is worth 0 to the opposition. Opposing one earns it $\gamma > 0$ if the government then climbs down, and costs it $\lambda > 0$ if the threat works or ends in a war the government meant to fight. It never opposes a resolved threat, since that can only cost it. It opposes a bluff only when a climb-down pays enough, relative to the risk of having opposed a success. P3 finds how much is enough.

**Where the model runs out.**

- *Knowing, and not echoing.* The assumption doing the work is that the opposition knows the government's type *and* has a reason not to echo it. Schultz argues that turnover in office and access to legislatures keep opposition parties informed; the model just assumes it. An opposition that always supports, or always opposes, is [babbling](../reference.md#cheap-talk-in-a-crisis) (1.3), and we are back in 2.2's game.
- *The prediction is [monadic](../../international-relations/reference.md#monadic-and-dyadic).* Nothing in it [mentions Ulquarin's regime](../reference.md#monadic-prediction-of-signalling): Huxavar's threats become more selective and more credible against anybody. The finding is dyadic. Getting from one to the other takes a further step (say, two governments that can both be read), which must be argued, not assumed. Nor is the monadic claim settled: `international-relations` 3.2's sources find democracies, taken singly, about as conflict-prone as other states, while Schultz's data show them starting fewer crises that escalate.
- *The evidence is disputed.* Schultz ("Do Democratic Institutions Constrain or Inform?", *International Organization*, 1999) sets constraint against information. If democracy mainly constrains, targets should resist its challenges more; if it mainly informs, less. He finds less: in his 2001 book's data, targets answered democracies' challenges with [military action](../reference.md#threat-reciprocation) roughly 30 percent less often than nondemocracies'. Alexander Downes and Todd Sechser ("The Illusion of Democratic Credibility", *International Organization*, 2012) [object](../reference.md#democratic-credibility-dispute) that the usual dispute data contain few real threats. In data built from compellent threats, they find, democracies' threats succeed no more often than others'.

## Picture

![Bluffing rate and war risk in Huxavar's crisis plotted against the accuracy with which the opposition's message is read, from 0.5 to 1. Two dashed horizontal lines mark the values with no opposition: bluffing 0.43 and war 0.20. The bluffing curve starts at 0.43, climbs to 0.86 as accuracy approaches two thirds, drops there to 0.21 and then falls to 0 at perfect accuracy. The war-risk curve falls without a break from 0.20 to 0. Dots mark the two worked examples at accuracy 0.6 and 0.8.](assets/06-01-fig1.svg)

War risk falls all the way, but bluffing first rises above its old level and collapses only once the opposition is legible.

## Worked examples

**Example 1 (clean): a legible opposition.** $q = 0.3$, $w_R = 0.1$, $w_U = -0.8$, $a = 0.5$, $c_B = 1$, $\theta = 0.8$.

- *Without an opposition.* $\beta_0 = 0.3/0.7 = 3/7 \approx 0.43$ and $y_0 = 0.5/1.5 = 1/3$, so war risk is $0.3 \times \frac23 = 0.20$.
- *With one.* It is legible, since $0.2 < 1/3$. The factor is $0.2/0.8 = 1/4$: bluffing falls to $3/28 \approx 0.107$ and war risk to $0.05$. Ulquarin concedes to an opposed threat with probability $(1/3 - 0.2)/0.8 = 1/6$.
- *Check the bluffer.* A bluff works with probability $0.2 + 0.8 \times \frac16 = \frac13$, so it is worth $\frac13 - 0.5 \times \frac23 = 0$.
- *Check Ulquarin.* "Opposed" comes from a bluff with probability $0.7 \times \frac{3}{28} \times 0.8 = 0.06$ and from a misread resolved threat with probability $0.3 \times 0.2 = 0.06$. With $c_B = 1$ it is indifferent.

An outsider would see threats fall from $0.60$ of crises to $0.375$, and the share of threats resisted from $2/3$ to $4/15 \approx 0.27$.

**Example 2 (hard): a noisy opposition emboldens the bluffer.** Same numbers, but $\theta = 0.6$, so $1-\theta = 0.4 > 1/3$. If Ulquarin trusted every supported threat, a bluff would be worth $0.4 - 0.5 \times 0.6 = 0.1 > 0$, and everyone would bluff. So bluffing rises until even a *supported* threat leaves Ulquarin indifferent: $(1-q)\beta(1-\theta) = q\theta c_B$, or $\beta = 0.18/0.28 = 9/14 \approx 0.64$. It concedes to a supported threat with probability $\frac13/0.4 = \frac56$ and always resists an opposed one. War risk is $0.3\,(0.4 + 0.6 \times \frac16) = 0.15$.

| | No opposition | $\theta = 0.6$ | $\theta = 0.8$ |
|---|---|---|---|
| Bluffing rate | 0.43 | 0.64 | 0.11 |
| A threat is made | 0.60 | 0.75 | 0.375 |
| A threat, once made, is resisted | 0.67 | 0.60 | 0.27 |
| War | 0.20 | 0.15 | 0.05 |

What survives the noise: war risk still falls, and threats are still resisted less. What flips: threats become *more* frequent, because a murky endorsement gives a bluff cover. "Democracies threaten less" needs a legible opposition, not just an opposition. **Where it stops:** at exactly $\theta = 2/3$ any bluffing rate from $3/14$ to $6/7$ is an equilibrium (war risk is $0.10$ in all of them), so there the model picks none. Nor does it say what makes an opposition legible.

## Watch out

- **You might think** a vocal opposition weakens a government's hand, **but actually** a legible one weakens bluffs and strengthens the threats that are meant.
- **You might think** the opposition's support is one more audience cost, **but actually** an audience cost is a price the government pays for backing down; this is information from someone else, and it works through what Ulquarin believes.
- **You might think** Schultz's figure says democracies' threats succeed 30 percent more often, **but actually** it says targets answered with force about 30 percent less often than they answered other states.
- **You might think** the model proves the democratic peace, **but actually** it gives a claim about one state's threats, and the finding is about pairs.

## One-liner

> A rival party that would profit from a climb-down and backs the threat anyway says what the government's own word cannot: bluffs and wars both shrink by the odds that its message is misread.

## Problems

**P1 (🟢)** *(Formal.)* Huxavar and Ulquarin play the lesson's game: the government threatens or does nothing; its opposition, which knows whether the threat is a bluff, supports or opposes; Ulquarin concedes or stands firm; the government fights or backs down. Players who mix are indifferent, so no tie-break is needed. Now $q = 0.25$, $w_R = 0.2$, $w_U = -1.5$, $a = 1$ and $c_B = 2$.

(a) Suppose first that there is no opposition. Find the bluffing rate, the probability that Ulquarin concedes to a threat, and the probability of war at the outset.

(b) Now there is an honest opposition whose message is read rightly with probability $0.75$. Check that it is legible, and find the new bluffing rate and probability of war.

**P2 (🟡)** *(Exegetical.)* An **invented** memo by Zanderhof, an adviser to Ulquarin's cabinet:

> [1] Huxavar's government must win two votes before it can move a soldier, so we can stand firm against its threats longer than against a general's. [2] Its opposition has just endorsed this threat, four months before an election in which a climb-down would have been its best card. [3] So nothing has changed: stand firm.

In 120 words or fewer: which account of democracy's effect does [1] rest on, and what does that account predict about how targets answer democracies' threats? What should [2] do to Ulquarin's beliefs, and why does the election matter? Does [3] follow?

**P3 (🔴)** *(Formal (a)–(b) · Exegetical (c).)* In the lesson's game Huxavar's government is unresolved: war is worse for it than backing down. Everyone expects the opposition, which knows the government's type, to oppose any bluff. Backing down costs the government $a$, a concession is worth 1 to it, and it is indifferent between bluffing and doing nothing. For the opposition, supporting a threat is worth 0. Opposing one is worth $\gamma = 3$ if the government then backs down and $-\lambda = -4$ if Ulquarin concedes. If indifferent, the opposition supports.

(a) Show that a bluff succeeds with probability $\frac{a}{1+a}$, however accurately Ulquarin reads the opposition's messages.

(b) Show that the opposition does what everyone expects, and opposes a bluff, if and only if $\gamma/\lambda > a$. Apply this at $a = 0.5$ and at $a = 0.9$.

(c) In [2.2](02-02-audience-costs.md) a larger audience cost helped credibility: the threatened side gave way more often. In one or two sentences, why does it work against an honest opposition here?

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) Ulquarin is indifferent when the bluffs it would call balance the wars it would walk into: $(1-q)\beta_0 = q c_B$, so $\beta_0 = \frac{0.25 \times 2}{0.75} = \frac23$. (This is below 1, so some unresolved governments stay quiet.)

The bluffer is indifferent when $y_0 - a(1-y_0) = 0$, so $y_0 = \frac{1}{1+1} = \frac12$.

War needs a resolved government and a firm answer: $0.25 \times \frac12 = \frac18$.

(b) A "no" is misread with probability $1 - 0.75 = 0.25 < \frac12 = \frac{a}{1+a}$, so the opposition is legible.

The factor is $\frac{1-\theta}{\theta} = \frac{0.25}{0.75} = \frac13$. Bluffing falls to $\frac23 \times \frac13 = \frac29$, and the probability of war to $\frac18 \times \frac13 = \frac{1}{24} \approx 0.042$.

Check: Ulquarin concedes to an opposed threat with probability $\frac{0.5 - 0.25}{0.75} = \frac13$. War needs a resolved government that is misread and then resisted: $0.25 \times 0.25 \times \frac23 = \frac{1}{24}$.

**Must hit, strict:**

- (a) The bluffing rate comes from *Ulquarin's* indifference ($q$ and $c_B$), the concession rate from the *bluffer's* ($a$).

- (b) The legibility check compares $1-\theta$ with $\frac{a}{1+a}$ before the formula is used.

- Both quantities fall by the same factor, $\frac13$.

**Wrong turns:** multiplying by $1-\theta = \frac14$ instead of the odds $\frac{1-\theta}{\theta} = \frac13$; using $w_R$ or $w_U$, which fix what each type does at the last move but enter neither rate.

---

**P2** *(Exegetical)*

**Must hit, strict:**

- [1] rests on the constraint account: institutions slow a democratic government and can refuse it. It predicts that targets resist democracies' threats *more*.

- [2] is evidence of the informational kind. It should raise Ulquarin's belief that the government is resolved, because support came from a party that would have gained by dissent.

- The election is what makes the endorsement informative: it raises what the party gives up by not opposing a bluff.

- [3] does not follow. Something has changed: standing firm now carries a higher chance of a fight. [2] also bears on [1]'s own premise, since an opposition in favour makes the two votes easier to win.

**Accept:** "standing firm might still be right", if the answer says what it would take (a very low prior, or a cheap war), and that this needs an argument [3] does not give.

**Wrong turns:** calling [2] an audience cost (nobody has backed down, and the speaker is not the one who would pay); reading "two votes" as "therefore a bluff"; concluding that Ulquarin *must* concede, which the memo's premises do not settle.

**Model answer:** [1] uses the constraint account: a government that needs votes can be delayed or refused, so targets should resist democracies' threats more. [2] is information. A party that would profit from a climb-down has backed the threat, which is likelier if the threat is real, so Ulquarin should think Huxavar more probably resolved. The election raises the price of staying quiet about a bluff: the party has just given up its best card. [3] does not follow. The endorsement raises the chance that standing firm means war, and it weakens [1] too, since the votes are now easier to win. Standing firm may still be defensible, but not because nothing has changed.

---

**P3** *(Formal (a)–(b) · Exegetical (c))*

(a) Let $y$ be the overall probability that Ulquarin concedes to a bluff, over all the ways the opposition's message might be read. If Ulquarin stands firm, the unresolved government backs down and gets $-a$. So bluffing is worth $y - a(1-y)$. Doing nothing is worth 0. Indifference gives $y(1+a) = a$, so $y = \frac{a}{1+a}$.

The accuracy $\theta$ never enters. It affects *how* Ulquarin reaches this total (which messages it trusts, and how often), not the total.

(b) The opposition is expected to oppose, so if it does oppose, the bluff succeeds with the probability in (a) and is abandoned with probability $1 - y = \frac{1}{1+a}$. Opposing is worth

$$\gamma\,\frac{1}{1+a} - \lambda\,\frac{a}{1+a} = \frac{\gamma - \lambda a}{1+a}.$$

Supporting is worth 0, so it opposes if and only if $\gamma > \lambda a$, that is, $\gamma/\lambda > a$.

Here $\gamma/\lambda = 0.75$. At $a = 0.5$, $0.75 > 0.5$: opposing is worth $1/1.5 \approx 0.67$, and the opposition is honest. At $a = 0.9$, $0.75 < 0.9$: opposing is worth $-0.6/1.9 \approx -0.32$, so an opposition expected to oppose every bluff would rather support this one. The lesson's equilibrium, which assumed an honest opposition, fails.

**Must hit, strict (a):**

- The indifference condition is the government's, and $y$ is the total over all readings of the message.

**Must hit, strict (b):**

- The opposition weighs a climb-down (probability $\frac{1}{1+a}$) against a success ($\frac{a}{1+a}$), not $\gamma$ against $\lambda$ alone.

- Honest at $a = 0.5$, not at $a = 0.9$.

**Must hit, strict (c):**

- With a higher $a$, bluffs must succeed *more often* in equilibrium, so opposing one more often means having opposed a success.

**Wrong turns:** "a higher $a$ deters bluffs, so there is less to oppose" (the question is about the bluffs that are made, and in 2.2 the bluffing rate does not depend on $a$); concluding at $a = 0.9$ that the opposition's word must now be worthless. Only *complete* honesty has been ruled out: an equilibrium in which it opposes most bluffs and lets some pass is still possible.

**Model answer (c):** A larger $a$ makes a called bluff more painful, so for bluffing to stay just worthwhile Ulquarin must give way more often. An opposition that speaks out against a bluff is then more often on the wrong side of a success, and has less reason to speak.

</details>

## Flashback

**From Lesson [5.5](05-05-alliances-credibility-entrapment-and-abandonment.md) (Alliances: credibility, entrapment and abandonment):** *(Formal (a)–(b) · Exegetical (c).)* The lesson's game, with invented states. Dunvenska first stays moderate or turns bold. The adversary sees which, then attacks or not. If it attacks, Dunvenska's patron Fensund comes with probability $\pi = 0.6$. A successful attack is worth $t_0 = 0.2$ to the adversary if Dunvenska is moderate, $t_1 = 0.7$ if it is bold. It succeeds for certain if Fensund stays out, with probability $r$ if it comes. The adversary's war cost is uniform on $[0, 1]$. A bold Dunvenska gains $b = 0.2$ if left in peace; an abandoned one loses $K = 1$, a defended one nothing. Fensund now modernizes its army: $r$ falls from 0.5 to 0.1, while $\pi$ stays at 0.6.

(a) Before and after: is Dunvenska moderate or bold, and what is the chance of attack?

(b) How likely is Fensund to end up fighting, before and after? Which of Glenn Snyder's two fears does the change feed?

(c) An invented Fensund deputy: "Attacks have become likelier since the reform, so our new army does not impress the adversary." Two sentences: what is wrong?

<details>
<summary>Solution</summary>

(a) The chance of attack is $t\,[1 - \pi(1-r)]$, with $t = t_0$ or $t_1$.

| | $r = 0.5$ | $r = 0.1$ |
|---|---|---|
| Bracket | 0.7 | 0.46 |
| $P_0$, $P_1$ | 0.14, 0.49 | 0.092, 0.322 |
| Gain from boldness, $0.2(1 - P_1)$ | 0.102 | 0.1356 |
| Extra risk, $(P_1 - P_0) \times 0.4 \times 1$ | 0.14 | 0.092 |
| Dunvenska | moderate | bold |
| Chance of attack | **0.14** | **0.322** |

(b) Fensund fights if there is an attack and it comes: $0.14 \times 0.6 = 0.084$ before, $0.322 \times 0.6 \approx 0.193$ after. This feeds Fensund's fear of [entrapment](../reference.md#entrapment-and-abandonment): the added risk comes from Dunvenska's own claim.

**Must hit, strict (a)–(b):**

- $P_0$ before, $P_1$ after: the chance that matches the ally's conduct.

- Not abandonment: once attacked, Dunvenska is left alone with probability 0.4 both times.

**Must hit, strict (c):**

- For given conduct the adversary *is* deterred more: 0.14 falls to 0.092, and 0.49 to 0.322.

- The rise comes from the ally, which the better army made bold.

**Wrong turns:** Reporting 0.092 as the new chance of attack. Saying that the reform made Fensund likelier to come: $\pi$ has not moved.

**Model answer (c):** The adversary is impressed: against an ally of unchanged conduct it would now attack about a third less often. Attacks are likelier because Dunvenska, better covered, has turned bold, so the deputy is comparing attacks on two differently behaved allies.

</details>

## Connections

- **Backward:** the game, the audience cost and both indifference conditions are [2.2](02-02-audience-costs.md)'s, with a second speaker added; [1.3](01-03-incentives-to-misrepresent.md) showed why the first speaker is not enough; [2.4](02-04-deterrence-and-selection-effects.md)'s [selection effect](../reference.md#selection-effect-in-crises) is a caution for any count of threats that worked, since the threats we observe are not a random sample.
- **Forward:** [6.2](06-02-winnable-wars-selection-and-the-selectorate.md) turns from threats to wars, and asks which ones a leader with a large coalition starts ([winnable wars](../reference.md#winnable-war-selection)) and how hard she fights them; [6.3](06-03-two-level-games.md) lets home politics constrain a deal instead of a threat.
- **Sideways:** [`international-relations` 3.3](../../international-relations/lessons/03-03-explaining-the-democratic-peace.md) sets this account's rivals side by side in words, and [3.2](../../international-relations/lessons/03-02-kants-peace-and-the-democratic-peace.md) owns the finding they compete to explain; [`political-economy` 1.4](../../political-economy/lessons/01-04-persuasion-and-the-media.md) proves that a lone speaker who wants the same thing whatever the facts is not believed, the gap that a second speaker with other interests can fill; [`grad-game-theory` 4.4](../../grad-game-theory/lessons/04-04-perfect-bayesian-sequential-equilibrium.md) defines the equilibrium used here; [`institutions-and-development` 3.5](../../institutions-and-development/lessons/03-05-co-optation-and-the-rulers-sensors-legislatures-media-and-protest.md) asks what legislatures and media reveal to an autocrat about his own country.
