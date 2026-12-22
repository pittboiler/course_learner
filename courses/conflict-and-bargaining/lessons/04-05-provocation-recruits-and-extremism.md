# Conflict and Bargaining · Lesson 4.5: Provocation, recruits and extremism

> ⏱ ~15 min · Module 4: Civil war and terrorism · Builds on: [2.2](02-02-audience-costs.md), [2.4](02-04-deterrence-and-selection-effects.md), [4.3](04-03-peace-between-armed-sides-power-sharing-and-spoilers.md), [4.4](04-04-terrorism-as-costly-signalling.md), [`comparative-politics` 6.5](../../comparative-politics/lessons/06-05-when-uprisings-win-nonviolence-defection-and-2011.md) · Unlocks: [5.1](05-01-the-security-dilemma-formally-trust-and-reassurance.md)

## Why this matters

A small group attacks a government that could crush it, and what it hopes for is the crushing. The audience is neither the government nor the victims. It is the people the group claims to speak for, most of whom have not taken a side. What they think of their government may depend on what it does next, and that is the group's opening.

## The idea

[4.4](04-04-terrorism-as-costly-signalling.md) asked of any campaign: whose belief is it meant to move, and about what? In [provocation](../reference.md#provocation) the belief is held by the group's **own** population, and it is about the government: does this state care whether we get hurt? People who are unsure will learn from how it answers an attack. If it answers by harming them, some will join the group. If it answers with care, the group has paid to make the government look good. So an attack is a bet on which kind of government this is.

The mechanism is Andrew Kydd and Barbara Walter's ("The Strategies of Terrorism", 2006) and Ethan Bueno de Mesquita and Eric Dickson's ("The Propaganda of the Deed", 2007). The second paper gives two channels by which a crackdown can win recruits, the economic harm it does and what it reveals about the government's motives, and shows that it may win none. The [model below](../reference.md#provocation-model) is this course's own teaching version, not theirs. Two shorter questions follow it: who the recruits are, and what "rational" means when it is said of extremists.

## The model

**Players and timing.** A group E, a government G, and a moderate bloc in the group's own population.

1. E attacks, at cost $k$, or does not. If it does not, the bloc decides at once whether to join E.
2. After an attack G gives a *measured* or a *harsh* answer.
3. The bloc sees the answer, then joins E or stays out.

**Information.** G is *indifferent* to civilian harm with probability $q$ and *restrained* otherwise. Only G knows which; everything else is common knowledge.

**Payoffs.**

- *G.* A measured answer is worth 0. A harsh one is worth $e - w$: the security gain $e$ less the weight $w$ this type puts on the harm. We assume $w_I < e < w_R$, so, the bloc aside, only the indifferent type would choose harshness. If the bloc joins E, G loses $L$.
- *The bloc.* Staying out is worth 0. Joining is worth $q'B - m$, plus $\gamma$ if the answer was harsh. Here $q'$ is its belief that G is indifferent, $B$ what it gains by resisting such a government, $\gamma$ the direct grievance from harm suffered, and $m$ the cost of joining. So harshness can recruit through [information or through grievance](../reference.md#information-and-grievance-channels).
- *E.* A joining bloc is worth $v$.

Assume no ties, and one restriction on beliefs: a harsh answer never makes the bloc think *better* of the government. (Letters start afresh: $k$ and $q$ are not 4.4's, and $w_R$ is not Module 2's war payoff.)

**Solving it.** Work backwards.

- The restrained type is never harsh: harshness costs it $w_R - e$ and can only push the bloc towards E.
- So a harsh answer proves indifference, $q' = 1$, and the bloc then joins if and only if $B + \gamma > m$.
- The indifferent type is sure to be harsh all the same if and only if $e - w_I > L$. When it is, a measured answer proves restraint, $q' = 0$, and the bloc stays out.
- E therefore wins the bloc with probability $q$, and an attack is worth $qv - k$. But if the bloc would join unprovoked ($qB > m$), E already has $v$, and attacking can only lose it.

**Result.** Suppose $B + \gamma > m$ and $L < e - w_I$. Then the types separate: only the indifferent type is harsh, and after an attack the bloc joins only if the answer was harsh. No other equilibrium satisfies the restriction on beliefs. Attacking pays exactly when $q$ lies in the [provocation window](../reference.md#provocation-window)

$$\frac{k}{v} \;<\; q \;<\; \frac{m}{B}.$$

*In words:* provocation works against a government people are unsure about. A widely trusted one will probably answer with care and win them over; a widely distrusted one has already done the recruiting.

**Comparative statics.** A cheaper attack or a more valuable bloc (lower $k/v$) lowers the bottom of the window. A higher cost of joining (higher $m/B$) raises the top, because a bloc that already distrusts the government still does not move until it is provoked.

**The [response dilemma](../reference.md#response-dilemma).** A harsh answer buys $e$ and loses the bloc. If the bloc matters enough, $L > e - w_I$, and is not already lost ($qB < m$), even the indifferent type holds back; the answer then reveals nothing, nobody joins, and the attack is not worth making. If the bloc matters less, a measured answer is still not weakness here. It is the one thing a restrained government can do that an indifferent one will not copy, which makes it [reassurance](../reference.md#measured-response-as-reassurance). This describes incentives. It is not advice, and it judges no real government's response.

**Two kinds of middle.** Kydd and Walter's favourable condition is a government *capable of* middling brutality: not so bound by law that it cannot be provoked, not so ruthless that it destroys the group's own constituency. The window above is a middle range of *belief*. The two are related, not the same.

**Not backfire.** In [`comparative-politics` 6.5](../../comparative-politics/lessons/06-05-when-uprisings-win-nonviolence-defection-and-2011.md), repression can [backfire](../../comparative-politics/reference.md#backfire) when it falls on a disciplined *unarmed* crowd that did not seek it. Here the harsh answer is what the attackers want. The recoil is the same; [its author is different](../reference.md#provocation-against-backfire).

**Who the attackers are.** Alan Krueger and Jitka Malečková ("Education, Poverty and Terrorism", 2003) found, tentatively, that people who take part in terrorism are not especially poor or unschooled. Bueno de Mesquita ("The Quality of Terror", 2005) shows that this can be true while hard times still feed recruitment. In his model people with little ability or schooling are the likeliest to *volunteer*, but the organization [screens its volunteers](../reference.md#screened-recruits). So the operatives we observe are neither poor nor unschooled, even though a recession enlarges the pool they are drawn from. *In words:* a profile of operatives shows whom the group accepts, not who wants to join; it is [selection bias](../../econometrics/reference.md#selection-bias), as with the crises of [2.4](02-04-deterrence-and-selection-effects.md). Crackdowns pull two ways in his model: they weaken the group and they raise opposition to the government. It is a model, not a finding that poverty causes terrorism.

**What extremists want.** David Lake ("Rational Extremism", 2002), who says he presents no formal model, describes extremists as people whose aims few in their own society share and [no bargain can meet at today's balance of power](../reference.md#rational-extremism). So they fight to change the balance, by drawing a response that radicalizes moderates. In this course's notation, let $p_1$ be their chance of winning now, $p_2$ their chance once moderates have been radicalized, and $c_T, c_E$ the costs of fighting to the target and to them. The best deal they could get today is $p_1 + c_T$, so violence pays on its own terms if

$$p_2 > p_1 + c_T + c_E .$$

*In words:* tomorrow's strength must beat today's best deal by more than the violence costs. In [1.4](01-04-power-shifts-and-preventive-war.md) a [shift in power](../reference.md#power-shift-threshold) arrived from outside and could cause a war; here the shift is what the violence is for.

**What "rational" claims.** [Only this](../reference.md#what-rational-claims): the means are fitted to the ends, given the beliefs. It does not say that the ends are reasonable, that the means are permitted (a moral question, taken up in [`catholic-social-teaching` 5.3](../../catholic-social-teaching/lessons/05-03-war-and-peace.md)), that the plan works, or that every member shares it.

**Where the model runs out.** The assumption doing the work is that the bloc sees the answer cleanly and reads it as a choice; Example 2 relaxes it. The model also gives G two types and one move, while real governments are many agencies, and it leaves out rival groups competing for the same supporters ([outbidding](../reference.md#outbidding-between-armed-groups)). On evidence, whether harsh force recruits for its targets is disputed. Matthew Kocher, Thomas Pepinsky and Stathis Kalyvas ("Aerial Bombing and Counterinsurgency in the Vietnam War", 2011) find that bombing civilians shifted local control towards the insurgents; Jason Lyall ("Does Indiscriminate Violence Incite Insurgent Attacks?", 2009) finds that shelled villages in Chechnya saw fewer insurgent attacks afterwards than similar villages that were not shelled. Neither outcome shows what people came to believe.

## Picture

![The group's gain from attacking, plotted against the bloc's prior belief that the government is indifferent. A straight line rises from minus 2 at a belief of 0, crosses zero at 0.2 and reaches 3 at 0.5, where it stops. The band from 0.2 to 0.5 is shaded and labelled provocation pays. To its left the government is trusted and will probably give a measured answer. To its right the bloc would join without an attack. Frostavel sits inside the band at a belief of 0.3 and a gain of 1.](assets/04-05-fig1.svg)

The danger lies in the middle: in the model neither the most trusted nor the most distrusted government is worth provoking.

## Worked examples

**Example 1 (clean): the invented Ommervale League.** Its bloc is the people of Ommervale, a province of Frostavel. Take $q = 0.3$; $e = 3$, $w_R = 4$, $w_I = 0.5$, $L = 1.5$; $B = 4$, $\gamma = 0.5$, $m = 2$; $v = 10$, $k = 2$.

- *Bloc, unprovoked:* $0.3 \times 4 - 2 = -0.8$. It stays out. *After a harsh answer:* $4 + 0.5 - 2 = 2.5$. It joins.
- *Restrained type, if harsh:* $3 - 4 - 1.5 = -2.5 < 0$, so it is measured.
- *Indifferent type, if harsh:* $3 - 0.5 - 1.5 = 1 > 0$, so it is harsh.
- *The League:* $0.3 \times 10 - 2 = 1 > 0$. It attacks.

The window is $\frac{2}{10} < q < \frac{2}{4}$, and 0.3 is inside it. Had the province mattered more to the government, $L = 3$, harshness would have been worth $-0.5$ even to the indifferent type, and the League would not have attacked.

**Example 2 (hard): harm by accident.** Same numbers, but a measured answer now harms civilians anyway with probability $\varepsilon = 0.2$, and the bloc sees only whether people were harmed (harm brings $\gamma$ either way). Each type answers as before: harshness is worth 1 to the indifferent and $-2.5$ to the restrained, against $-1.5 \times 0.2 = -0.3$ for a measured answer.

- Harm occurs with probability $0.3 + 0.7 \times 0.2 = 0.44$.
- After harm the bloc's belief is $q' = \frac{0.3}{0.44} = \frac{15}{22} \approx 0.682$, and joining is worth $\frac{15}{22} \times 4 + 0.5 - 2 = \frac{27}{22} \approx 1.23$. It joins.
- An attack is now worth $10 \times 0.44 - 2 = 2.4$, *more* than before. One time in five a restrained government is misread, and it cannot prevent it.

The bloc needs a belief of $\frac{m - \gamma}{B} = 0.375$ to join. So harm stops recruiting only when accidents are so common, $\varepsilon > \frac57 \approx 0.714$, that harm says little about intent ([the threshold](../reference.md#harm-by-accident)). **Where it stops:** a real population would look for further evidence, such as an inquiry, compensation or a trial. Those are costly signals a restrained type can send, and this model has no move for them; [5.1](05-01-the-security-dilemma-formally-trust-and-reassurance.md) takes them up.

## Watch out

- **You might think provocation is aimed at the enemy's opinion, but actually** its audience is the attackers' own population. The enemy's answer is the message, not the addressee.
- **You might think the most brutal government is the best target, but actually** in the model a government already known to be indifferent is not worth provoking, because its opponents have joined without an attack.
- **You might think "terrorists are educated, so poverty is irrelevant", but actually** a screened sample cannot show that. It cannot show that poverty is a cause either.
- **You might think calling a strategy "rational" excuses it, but actually** it says only that the means fit the ends.

## One-liner

> Provocation pays when people are unsure what their government is and its answer will tell them, so what the attackers want from their target is a harsh one.

## Problems

**P1 (🟢)** *(Formal.)* The lesson's game, with the same timing and information, in invented Sombrevane: $q = 0.25$; $e = 4$, $w_R = 5$, $w_I = 1$, $L = 2$; $B = 6$, $\gamma = 1$, $m = 3$; $v = 12$, $k = 2.5$. A harsh answer never makes the bloc think better of the government.

(a) Find each type's answer, the bloc's choice unprovoked and after each answer, and whether the group attacks.

(b) Find the range of $q$ in which an attack pays.

(c) The bloc becomes more important to the government: $L = 3.5$. What changes?

**P2 (🟡)** *(Exegetical.)* An invented memo by the analyst Rushenden contains this table. The group takes 100 people a year and takes those who finished school first. Two-fifths of the country's adults finished school.

| | Volunteers | Of whom finished school | Taken | Of whom finished school |
|---|---|---|---|---|
| Good year | 1,000 | 150 | 100 | 100 |
| Recession | 2,000 | 200 | 100 | 100 |

The memo looks only at those taken and concludes: "[1] Schooling makes people volunteer. [2] Hard times make no difference, since the recruits look the same." In 130 words or fewer, say what is wrong with each conclusion, using the table, and name one thing the table does not show about hard times.

**P3 (🔴)** *(Exegetical (a) · Evaluative (b).)* After a harsh answer, support for an armed group rises. *Reading one:* people learned what their government is. *Reading two:* people were harmed, and resent it.

(a) Which term of the bloc's payoff does each reading move? In two sentences, say why the rise in support alone cannot separate them.

(b) In 150 words or fewer, name two observations that would help to separate them, and say what each reading predicts for each. You need not say which reading is right.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) *Bloc, unprovoked:* $0.25 \times 6 - 3 = -1.5 < 0$. It stays out.

*Bloc, after a harsh answer:* the restrained type is never harsh (shown next), so $q' = 1$, and joining is worth $6 + 1 - 3 = 4 > 0$. It joins.

*Restrained type:* harshness is worth $4 - 5 - 2 = -3$ against 0. It is measured. Even if the bloc stayed out, harshness would be worth $-1$.

*Indifferent type:* harshness is worth $4 - 1 - 2 = 1 > 0$. It is harsh.

*Bloc, after a measured answer:* $q' = 0$, and joining is worth $-3$. It stays out.

*Group:* the bloc joins with probability 0.25, so an attack is worth $0.25 \times 12 - 2.5 = 0.5 > 0$. It attacks.

(b) An attack must be worth its cost, $12q > 2.5$, so $q > \frac{5}{24} \approx 0.208$. The bloc must not be ready to join unprovoked, $6q < 3$, so $q < \frac12$. The window is $\frac{5}{24} < q < \frac12$, and $q = 0.25$ is inside it.

(c) For the indifferent type, harshness is now worth $4 - 1 - 3.5 = -0.5 < 0$. The threshold is $e - w_I = 3$, and $3.5 > 3$. Neither type is harsh, so the answer reveals nothing and the bloc's belief stays at 0.25. It stays out, an attack is worth $-2.5$, and the group does not attack.

What holds the indifferent type back is that the bloc *would* join after harshness. If it would not, that type would be harsh, and the bloc would then know what it was facing.

**Must hit, strict:**

- Beliefs come from the types' strategies: $q' = 1$ after a harsh answer and $q' = 0$ after a measured one in (a), not 0.25 after both.

- The group's gain uses $q$, the chance of facing the indifferent type, and not 1.

- The window has two ends for two different reasons: the attack is worth its cost, and it is needed.

- In (c) the deterrent is a response that is never seen.

**Wrong turns:** stopping at $q > \frac{5}{24}$; saying that in (c) the bloc joins after a measured answer because it "still suspects" the government (its belief is 0.25, and it needs 0.5).

---

**P2** *(Exegetical)*

**Must hit, strict:**

- *On [1]:* those taken are all school-finishers because the group picks finishers first and has more than 100 to pick from. The screen produces the pattern, so it says nothing about who volunteers.

- The right comparison is volunteers against the population. Finishers are 15 percent and then 10 percent of volunteers, but 40 percent of adults. They are *under*-represented, so the table points against [1].

- *On [2]:* the number of volunteers doubled. Those taken look the same because the number of places and the screen did not change.

- *Not shown:* that the recession *caused* the rise. There are two years and no comparison group; anything else that changed between them could be responsible.

**Wrong turns:** replacing [1] with "lack of schooling causes volunteering", which the table does not show either; saying recruits are "really" unschooled (those taken are not); answering that the sample is too small, which misses how it was selected.

**Model answer:** [1] reads the group's taste as the volunteers'. It takes finishers first and always has at least 100, so those taken would be all finishers whoever volunteers. Among volunteers finishers are only 15 percent, then 10, against 40 percent of adults: they volunteer less than others. [2] fails for the same reason. Volunteers doubled, from 1,000 to 2,000; the recruits look alike because the places and the screen stayed fixed. Operatives are a selected sample. The table does not show that the recession caused the rise: it has two years, and something else may have changed between them.

**Check:** in the good year finishers volunteered at about a quarter of the others' rate: $\frac{150/40}{850/60} \approx 0.26$. In the recession it was about a sixth.

---

**P3** *(Exegetical (a) · Evaluative (b))*

(a) Reading one moves $q'B$: the harsh answer raises the belief $q'$ that the government is indifferent. Reading two moves $\gamma$, the grievance from harm, with belief unchanged.

Both arrive with the same event, and the bloc's choice depends only on their sum, $q'B + \gamma - m$. In Example 1 joining rose from $-0.8$ to $2.5$, of which $2.8$ was belief and $0.5$ grievance; a split of $0.5$ and $2.8$ would have looked the same.

**Must hit, strict (a):**

- Belief is $q'B$ and grievance is $\gamma$, assigned the right way round.

- Harshness raises both at once, and support reflects only the total.

**Must hit, any verdict (b):**

- Two observations, each with a prediction from *both* readings.

- The predictions differ. An observation that both readings predict fails: for example, "support rose most where the harm was worst", since worse harm is also more revealing.

- Each observation varies one channel while holding the other roughly fixed.

**Credit:** noting that both channels can work at once (Lake describes both, resentment at harm and learning about the government; Bueno de Mesquita and Dickson pair learning with economic harm); noting what would blur a test.

**Wrong turns:** declaring one reading right; proposing to ask people why they joined, without saying how an answer given afterwards would be checked.

**Model answer, one of several (b):** First, compare people in the same bloc who were not harmed, and have no close ties to anyone who was, but who saw the harsh answer. Reading one predicts that their support rises too, because they learned the same thing. Reading two predicts little change. The test blurs if they feel the harm as their own. Second, compare places where the government's character was already well known with places where it was in doubt, for similar harm. Reading one predicts a rise only where there was something to learn. Reading two predicts a similar rise in both. If support rises among the unharmed *and* where nothing was learned, both channels are at work, and the question becomes how much each contributes.

</details>

## Flashback

**From Lesson [4.3](04-03-peace-between-armed-sides-power-sharing-and-spoilers.md) (Peace between armed sides: power-sharing and spoilers):** *(Formal (a)–(b) · Exegetical (c).)* In invented Garzande a government G and rebels R divide a pie worth 1 every period, for ever; $\delta = 0.95$. R would win a war now with probability 0.6. The winner takes every pie from then on; R pays 2 and G pays 4, once. An accord nobody enforces would set R's chance in any later war at $p'$, costs unchanged, and pay R its war flow at $p'$ plus two-thirds of what peace saves, G the rest. Ties favour the accord.

(a) Which balances $p'$ do both sides accept?

(b) G's frontier command, which can restart the war, gets two-fifths of G's war value but one-fifth of G's accord value. Which of those balances does it accept too?

(c) So far it has only denounced the accord on the radio. Is it a spoiler in Stedman's sense? One sentence.

<details>
<summary>Solution</summary>

(a) Peace saves $D = 0.05 \times (2 + 4) = 0.3$ a period, and $\sigma = \frac23$. The band is

$$0.6 - \tfrac23(0.3) \;\le\; p' \;\le\; 0.6 + \tfrac13(0.3), \qquad\text{that is}\qquad [0.4,\ 0.7].$$

(b) War now is worth $W_G = \frac{0.4}{0.05} - 4 = 4$ to G, so the command gets $\frac25 \times 4 = 1.6$ from it.

R's share under the accord is $s(p') = p' - 0.05 \times 2 + \frac23(0.3) = p' + 0.1$. The accord is worth $20(0.9 - p')$ to G and a fifth of that, $4(0.9 - p')$, to the command.

It accepts if $4(0.9 - p') \ge 1.6$, that is $p' \le 0.5$. All three accept only $[0.4,\ 0.5]$. Today's balance, 0.6, is no longer safe: the command would get 1.2 there.

**Must hit, strict (a)–(b):**

- $\sigma$ belongs to R: it sets how deep a cut R will accept, $\sigma D$, and leaves $(1-\sigma)D$ above today's balance.

- The command's two shares apply to two different totals, G's war value and G's accord value.

**Must hit, strict (c):**

- Not yet: the term is for those who *use violence* to undermine a peace. Which side they belong to does not matter.

**Wrong turns:** taking an even split in (a); saying in (b) that $p' = 0.6$ must hold because it leaves the balance alone, which is true of G as a whole and not of a faction inside it; answering (c) "no, because it is on the government's side".

**Model answer (c):** Not yet, because Stedman's spoilers use violence against a peace and the command has only spoken, though the arithmetic in (b) shows why it might.

</details>

## Connections

- **Backward:** [4.4](04-04-terrorism-as-costly-signalling.md) placed provocation among [five strategies](../reference.md#five-strategies-of-terrorism) and solved [spoiling](../reference.md#spoiling), where the belief at stake is the *enemy's*. [2.2](02-02-audience-costs.md)'s equilibrium was [semi-separating](../reference.md#semi-separating-equilibrium) because one type gained by copying the other; here neither does. Bueno de Mesquita's other 2005 article ("Conciliation, Counterterrorism, and Patterns of Terrorist Violence") belongs with the [spoilers](../reference.md#spoiler) of [4.3](04-03-peace-between-armed-sides-power-sharing-and-spoilers.md): violence can rise after concessions, because moderates accept them and leave the extremists in control.
- **Forward:** [5.1](05-01-the-security-dilemma-formally-trust-and-reassurance.md) turns the problem round and asks how a restrained type can show that it is one, by [costly reassurance](../reference.md#costly-reassurance).
- **Sideways:** the tools are signalling games ([`grad-game-theory` 4.5](../../grad-game-theory/lessons/04-05-signaling-games-refinements.md)) with an unusual sender: a government that would often rather not send a message at all. [`comparative-politics` 6.5](../../comparative-politics/lessons/06-05-when-uprisings-win-nonviolence-defection-and-2011.md) studies the recoil when nobody sought it; [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md) is where selection bias is written down exactly. The morality of terrorism is argued in [`catholic-social-teaching` 5.3](../../catholic-social-teaching/lessons/05-03-war-and-peace.md), and double effect in [`ethics` 3.2](../../ethics/lessons/03-02-the-doctrine-of-double-effect.md).
