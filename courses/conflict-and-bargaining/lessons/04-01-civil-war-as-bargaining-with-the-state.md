# Conflict and Bargaining · Lesson 4.1: Civil war as bargaining with the state

> ⏱ ~15 min · Module 4: Civil war and terrorism · Builds on: [1.4](01-04-power-shifts-and-preventive-war.md), [3.4](03-04-why-wars-go-on-when-both-sides-agree-about-the-odds.md), [`comparative-politics` 5.3](../../comparative-politics/lessons/05-03-explaining-ethnic-conflict.md), [2.4](../../comparative-politics/lessons/02-04-weak-fragile-and-failed-states.md), [`institutions-and-development` 2.2](../../institutions-and-development/lessons/02-02-why-promises-fail-and-the-franchise-does-not.md) · Unlocks: [4.2](04-02-settling-civil-wars-disarmament-and-guarantees.md), [4.3](04-03-peace-between-armed-sides-power-sharing-and-spoilers.md)

## Why this matters

In Dulmarine, an invented country, the army has mutinied and the treasury is nearly empty. The Carnavesh Front, which speaks for one province, has never been stronger. The government makes a generous offer: every coin the country raises this year, and a fair share in every year after. The Front goes to war anyway, and it has miscounted nobody's soldiers. [`comparative-politics` 5.3](../../comparative-politics/lessons/05-03-explaining-ethnic-conflict.md) left the question open: if a weak state cannot win cheaply, why does it not simply pay the rebels to stay home?

## The idea

Weakness lets a rebellion pay, but the prospect of recovery is what makes the state's money no good. The rebels are strong *this year*. They want to be paid for all the years to come, but only this year's money can be put in their hands. The rest is a promise, and it falls due after the state has rebuilt its army.

[1.4](01-04-power-shifts-and-preventive-war.md) solved this [commitment problem](../../institutions-and-development/reference.md#commitment-problem) between two states: a declining side attacks when today's concession cannot make up for tomorrow's weakness. [Civil war as bargaining](../reference.md#civil-war-as-bargaining) changes two things. The shift in power is the state's recovery: new battalions, a treasury, police posts in the province. And inside a country the body that normally makes people keep their promises is the state, which here is the party making the promise.

James Fearon applied the idea to minorities in "Commitment Problems and the Spread of Ethnic Conflict" (1998). As he later summarized it, a minority that foresees military power shifting toward the state cannot believe the centre's promises of autonomy ([the minority's commitment problem](../reference.md#minority-commitment-problem)). What counts as a civil war, and where such wars begin, is [`comparative-politics`](../../comparative-politics/reference.md#ethnicity-insurgency-and-civil-war)'s material. The model below is this course's own teaching version: its formulas and numbers are not Fearon's.

## The model

**Players and timing.** A government G and a minority M (a group outnumbered in the country, not a losing side in a vote) divide a pie worth 1 in every period, for ever. Both discount by $\delta$. (From here to 4.3, $p$ is the *rebels'* chance of winning. Here $x$ is the rebels' share.) In period 1 the state is weak, and M would win a war with probability $p_1$. From period 2 on M would win with probability $p_2$: lower than $p_1$ if the state recovers, equal to $p_1$ if it stays weak. Each period G offers M a share $x_t \in [0,1]$ of that period's pie, take it or leave it. M accepts (also when indifferent) and play moves on, or M fights. War ends the game, and the winner has the whole pie in that period and every later one.

**Payoffs.** War costs M $c_M$ and G $c_G$, once, when it starts. To M, war is worth

$$W_1 = \frac{p_1}{1-\delta} - c_M \ \text{ in period 1}, \qquad W_2 = \max\Big\{0,\ \frac{p_2}{1-\delta} - c_M\Big\}\ \text{ later}.$$

The $\max$ is there because M can stay at home.

**Information.** Everything is common knowledge, $p_2$ included.

**Solve period 2 first.** From then on nothing changes, so in every period G offers just enough to be accepted, and M's peace is worth exactly $W_2$. G may have promised more in period 1, and meant it, but in period 2 it would rather pay less and nothing stops it. So the best peace M can be offered today is [today's whole pie plus that](../reference.md#buying-peace): $1 + \delta W_2$.

**Result ([state-recovery threshold](../reference.md#state-recovery-threshold)).** M fights in period 1 if and only if $W_1 > 1 + \delta W_2$. If $W_1 \le 1$ this never happens. If $W_1 > 1$, it happens exactly when

$$p_2 < p_2^* = \frac{p_1 - (1-\delta) - (1-\delta)^2 c_M}{\delta}.$$

Otherwise there is peace: G pays $x_1 = \max\{0,\ W_1 - \delta W_2\}$ now and $(1-\delta)W_2$ in each later period.

*In words:* a minority that is strong only for now must be paid for the whole future today, and today's pie may be too small.

This is [1.4's threshold](../reference.md#power-shift-threshold) with M as the declining side. A peace that held M to $W_1$ would leave G better off than war by $c_M + c_G$, everything the war burns. So the war is [inefficient](../reference.md#ex-post-inefficiency), and nobody misjudged anything.

**What weakness does.** [State weakness](../reference.md#state-weakness-as-a-parameter) enters the model twice.

- *It makes rebellion [feasible](../reference.md#rebellion-feasibility-condition).* War is worth starting at all only if $W_1 > 0$, that is $p_1 > (1-\delta)c_M$. This is the model's version of the opportunity Fearon and David Laitin (2003) stress ([insurgency feasibility](../../comparative-politics/reference.md#insurgency-feasibility)). A [weak state](../../comparative-politics/reference.md#weak-state) has little reach across its territory; here that is one number, $p_1$, which is not the variable they measured.
- *It sets how far power will [shift](../reference.md#temporary-weakness).* The gap $p_1 - p_2$ measures the state's recovery.

The two come apart in a [state that stays weak](../reference.md#steadily-weak-state), $p_2 = p_1$. War would need $W_1 > 1 + \delta W_1$, so $W_1 > \frac{1}{1-\delta}$: more than the whole pie for ever, which no war can pay. Such a state can buy peace at $(1-\delta)W_1$ a period, and M believes in next year's payment because M will be just as dangerous then. **Weakness makes the threat; recovery breaks the bargain.**

Weakness may do a third thing: a state with few tax collectors may be unable to hand over the whole pie. If it can move at most $\bar x < 1$ in period 1 (a [payment cap](../reference.md#payment-cap)), then $\bar x$ replaces 1: M fights when $W_1 > \bar x + \delta W_2$, and the threshold rises to $\big(p_1 - (1-\delta)\bar x - (1-\delta)^2 c_M\big)/\delta$. If the cap lasts for ever and lies below $(1-\delta)W_1$, even a state that stays weak cannot buy peace.

**Comparative statics.** $p_2^*$ rises with $p_1$ and falls with $c_M$ and $\bar x$. Peace is hardest to buy from rebels who are strong now and lose little by fighting, and for a government short of cash. As $\delta \to 1$, $p_2^* \to p_1$: between very patient sides almost any lasting decline is enough.

**Why some civil wars last.** Fearon's "Why Do Some Civil Wars Last So Much Longer than Others?" (2004) uses the same logic with a state whose weakness comes and goes. Rebels doubt that an autonomy deal signed in a bad year will be honoured in a good one, so they fight on. That game is solved in [`institutions-and-development` 2.2](../../institutions-and-development/lessons/02-02-why-promises-fail-and-the-franchise-does-not.md) with crowds in place of rebels ([recurring threat](../../institutions-and-development/reference.md#recurring-threat)): promises are as credible as the threat is frequent. His [facts](../reference.md#civil-war-duration) cover 128 civil wars since 1945, with an estimated median length of 7.1 years and a mean of 11.1. One feature at a time:

| Kind of war | Median, years | Median of the rest |
|---|---|---|
| Began in a coup or popular revolution | 2.1 | 9.0 |
| [Sons of the soil](../reference.md#sons-of-the-soil-war) | 23.2 | 5.8 |
| Rebels funded by contraband (opium, diamonds, coca) | 28.1 | 6.0 |

In a "sons of the soil" war (Myron Weiner's phrase, 1978) a minority on the periphery fights settlers from the dominant group and the state behind them. The features *went with* long or short wars; Fearon offers his mechanism as a conjecture that fits the pattern.

**Where the model runs out.** *The assumption doing the work* is that G cannot tie its future hands while $p_2$ arrives by itself. If G could keep $p_2$ high, say by leaving the province its own armed force, M would accept. Is that promise any better than the first? [4.3](04-03-peace-between-armed-sides-power-sharing-and-spoilers.md) asks. *One actor:* Christopher Blattman and Edward Miguel's survey "Civil War" (2010) objects that bargaining theory leaves open why a group holds together and what changes with more than two sides. *A rival reading:* private information ([mutual optimism](../reference.md#mutual-optimism)); Barbara Walter (2009) reviews both mechanisms before, during and after civil wars.

Two dated cases can be read with the model, which is not evidence that it explains them. **Spain, 1936:** the Popular Front won the election of 16 February, part of the army rose from 17 July, and the war lasted until 1939; the rising can be read as officers acting before a new government consolidated ([`comparative-politics` 4.6](../../comparative-politics/lessons/04-06-democratic-breakdown.md)). **Syria after 2011:** protests from mid-March 2011 became a civil war, and the government fell to an armed offensive on 8 December 2024; the war can be read as a commitment problem (neither side could trust the other once arms were laid down) or as misjudged strength, and this course does not decide ([6.5](../../comparative-politics/lessons/06-05-when-uprisings-win-nonviolence-defection-and-2011.md)).

## Picture

![The rebels' chance of winning now, p1, runs along the horizontal axis and their chance from period 2 on, p2, up the vertical axis. A dashed 45 degree line marks a state that never recovers. Well below it a solid threshold line starts at p1 of 0.35 and p2 of 0.1 and rises to the right, and the region under it is shaded as fights now. Three dots sit above p1 of 0.5: A at p2 of 0.5 on the dashed line, B at 0.35 just above the threshold, and C at 0.25 inside the shaded region. A dotted vertical line at p1 of 0.1 marks where rebellion starts to pay.](assets/04-01-fig1.svg)

War lives under the solid line, never on the dashed one where the state stays weak, and the stronger the rebels are now, the smaller the fall that is enough.

## Worked examples

**Example 1 (clean): Dulmarine and the Carnavesh Front.** $\delta = 0.75$, $p_1 = 0.5$, $c_M = 0.4$. War now is worth $W_1 = \frac{0.5}{0.25} - 0.4 = 1.6$ to the Front. Three futures:

| The state | $p_2$ | $W_2$ | Best peace, $1 + 0.75\,W_2$ | Outcome |
|---|---|---|---|---|
| recovers fully | 0.25 | 0.6 | 1.45 | $1.45 < 1.6$: war now |
| recovers partly | 0.35 | 1.0 | 1.75 | peace: 0.85 now, then 0.25 a period |
| never recovers | 0.5 | 1.6 | 2.2 | peace: 0.4 in every period |

The threshold is $p_2^* = \frac{0.5 - 0.25 - 0.025}{0.75} = 0.3$, so the largest fall the Front will sit through is 0.2. (Rebellion pays at all above $p_1 = 0.1$.)

Of the three futures, the one with the strongest army is the one with the war, and the government loses by it. The pie for ever is worth 4. In either peace the Front is held to 1.6 and G keeps 2.4. War leaves G $\frac{0.5}{0.25} = 2$, less its own costs.

**Example 2 (hard): Rosmavar, a state that cannot pay.** Here $\delta = 0.75$, $p_1 = 0.45$, $p_2 = 0.35$, $c_M = 0.4$, so $W_1 = 1.4$ and $W_2 = 1$. With the whole pie available, the best peace is 1.75 and the threshold about 0.233: G pays 0.65 now and there is peace. But Rosmavar's treasury can move only $\bar x = 0.5$ this year. The best peace drops to $0.5 + 0.75 = 1.25 < 1.4$, the threshold rises to 0.4, and there is war. An outside lender who puts in 0.15 this year closes the gap.

Where it strains: the cap treats cash as the only currency. Rosmavar could offer ministries, land or local rule instead. Their value arrives mostly in later periods, so they are promises again. Whether they raise $\bar x$ depends on whether a recovered state could take them back, which the model does not say.

## Watch out

- **You might think** the weakness of the state causes the war here, but actually weakness only makes rebellion worth threatening. A steadily weak state that can pay buys peace.
- **You might think** a lopsided balance is what breaks the bargain, but actually it is a *change* in the balance. A minority with a small, steady chance of winning is paid little and stays home.
- **You might think** the rebels doubt the government's sincerity, but actually they may believe every word. What they foresee is what any government in its place will want in period 2.
- **You might think** Fearon showed that drug money makes wars long, but actually his medians are associations: a long war also gives rebels time to find such income.

## One-liner

> A rebel group that is strong only for now must be paid for the whole future out of today's pie, so it is the state's recovery, more than its weakness, that makes peace too expensive.

## Problems

**P1 (🟢)** *(Formal.)* Dulmarine again, with new numbers, in the lesson's game: each period G offers a share of that period's pie, the Front accepts (also when indifferent) or fights, and war ends the game with the winner taking the pie from that period on. $\delta = 0.6$, and war costs the Front $c_M = 0.25$, paid at once. In period 1 the Front would win with probability $p_1 = 0.7$. Both sides know everything stated here.

(a) The state will recover: in every later period the Front would win with probability $p_2 = 0.5$. G can offer up to the whole pie. Find the payment that keeps the peace in period 1, and the payment in each later period.

(b) As (a), but the treasury can move at most 0.75 of the pie, now or in any later period. Is there peace?

(c) The treasury is as in (b), but the state recovers only half as far: from period 2 on the Front would win with probability 0.6. Is there peace, and what is paid? Say in one sentence why the smaller recovery makes this year's bill smaller.

**P2 (🟡)** *(Formal (a) · Exegetical (b).)* The government of P1(a), which can offer the whole pie, receives an **invented** memo from its adviser Lundgarten:

> We are paying the Front because we are weak, so let us stop being weak. New equipment and a doubled training budget this year will cut the Front's chance of winning to 0.4 from next year, instead of 0.5. We can announce the programme with pride. Every point of strength is a point of safety, and a Front that cannot win will not fight.

(a) *(Formal.)* What does the Front do in period 1 if the programme goes ahead? To what later chance could a smaller programme cut it without war?

(b) *(Exegetical.)* In 120 words or fewer: which parameter does the memo move, where is its last sentence right and where does it go wrong, what does it leave out, and what could be added to the full programme that would keep the peace?

**P3 (🔴)** *(Exegetical.)* Find the crux. Two accounts of war between groups in a country whose central state has collapsed, in this lesson's paraphrase:

> **Posen (1993), on the security dilemma.** Nobody above the groups now guarantees anyone's safety, so each must protect itself. A militia that can defend its own villages can also attack a neighbour's, and the neighbour cannot tell which is meant. Each group therefore reads the other's record from the last time order failed. Groups that want only safety can arm against each other and fight.

> **Fearon (1998).** Out of the collapse comes a new state, and military power will move toward the majority that runs it. The majority offers the minority autonomy. Once the state is strong, nothing will hold the majority to that offer, and this can be seen in advance. So the minority may fight now, while it is still relatively strong.

In 150 words or fewer: what do the two agree on, what single claim divides them, and what would you look for in a real case to tell them apart?

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) Period 2 first. $W_2 = \frac{0.5}{0.4} - 0.25 = 1$, so from period 2 on G pays just enough to make peace worth 1 to the Front: $0.4 \times 1 = 0.4$ a period.

War now is worth $W_1 = \frac{0.7}{0.4} - 0.25 = 1.5$.

The best peace is the whole of today's pie plus the discounted later value: $1 + 0.6 \times 1 = 1.6 \ge 1.5$. The Front can be kept at peace.

G pays the least that does it: $x_1 + 0.6 \times 1 = 1.5$, so $x_1 = 0.9$.

(b) The best peace is now $0.75 + 0.6 \times 1 = 1.35 < 1.5$. The Front fights in period 1. The later payment of $0.4$ is within the treasury's reach; the first one, $0.9$, is not.

(c) Now $W_2 = \frac{0.6}{0.4} - 0.25 = 1.25$, so the best peace is $0.75 + 0.6 \times 1.25 = 1.5$, exactly what war is worth. The Front is indifferent and accepts: there is peace, just. G pays $0.75$ in period 1 and $0.4 \times 1.25 = 0.5$ in each later period, both within the treasury's reach.

*Why:* a Front that will still be dangerous next year can count on being paid next year, so more of the price of peace can wait, and only $0.75$ has to change hands now instead of $0.9$.

**Must hit, strict:**

- Period 2 is solved first, and the Front's later peace is worth $W_2$, not whatever G promises: $1$ in (a) and (b), $1.25$ in (c).

- The comparison is with the most that can be moved *today* plus $\delta W_2$, with one discount.

- $0.9$ then $0.4$ in (a); war in (b); peace in (c), with $0.75$ then $0.5$.

- The sentence in (c) rests on the threat the Front keeps, which makes later payments believable, not on money or good will: the treasury is the same as in (b).

**Wrong turns:** comparing $p_1$ with $p_2$ directly; offering the same share in every period of (a), which G would not keep to; forgetting that the winner also takes the pie of the period in which war starts; expecting (c) to be more dangerous than (b) because the rebels stay stronger; calling (c) a war because the two sides of the comparison are equal.

---

**P2** *(Formal (a) · Exegetical (b))*

(a) With $p_2 = 0.4$: $W_2 = \frac{0.4}{0.4} - 0.25 = 0.75$, and the best peace is $1 + 0.6 \times 0.75 = 1.45 < 1.5 = W_1$. The Front fights in period 1.

A smaller programme keeps the peace if and only if $1 + 0.6\,W_2 \ge 1.5$, that is $W_2 \ge \frac56$. Then $\frac{p_2}{0.4} - 0.25 \ge \frac56$, so

$$p_2 \ge 0.4\left(\frac{5}{6} + \frac{1}{4}\right) = \frac{13}{30} \approx 0.433 .$$

Check with the lesson's formula: $\frac{0.7 - 0.4 - 0.16 \times 0.25}{0.6} = \frac{0.26}{0.6} = \frac{13}{30}$. At equality the Front is indifferent and accepts. So the programme may cut the Front's later chance to about 0.433, not to 0.4.

**Must hit, strict (a):**

- $1.45 < 1.5$, and so war now.

- A later chance of $\frac{13}{30}$ or more keeps the peace.

**Must hit, strict (b):**

- The memo moves $p_2$, from 0.5 to 0.4. It does not move $p_1$: this year the Front still wins with probability 0.7.

- Right about period 2: a Front at 0.4 is cheaper to keep quiet than one at 0.5 ($0.3$ a period against $0.4$). Wrong about period 1: the fall crosses the threshold, and even today's whole pie no longer makes up for it.

- What it leaves out: the Front knows about the programme too, and answers it while the state is still weak.

- An addition that works on the right quantity: something that keeps the Front's later chance at 0.433 or above although the army grows, such as a regional force of its own, which must itself be believable. (Accept also more to hand over this year, from outside the pie: a gift or loan of at least 0.05.)

**Wrong turns:** offering, as the repair, a promise not to use the new army, which is one more promise about period 2; saying that a stronger army never makes anyone safer; blaming the Front for overestimating its chances, when everything here is common knowledge.

**Model answer (b):** The memo lowers $p_2$ from 0.5 to 0.4. Its last sentence is right about later years, when a weaker Front can be kept quiet for less. It is wrong about this year. The Front still wins with probability 0.7 now, and 0.4 is below the 0.433 at which today's whole pie just makes up for the fall. So it fights now. The memo forgets that the Front reads the same budget today. What could be added is a regional force that keeps the Front's later chance near 0.5, provided the government could not easily disband it. A pledge not to use the army adds nothing.

---

**P3** *(Exegetical)*

**Must hit, strict:**

- *Agree:* once the central state has collapsed, no authority stands above the groups that could enforce a bargain or protect a group from the other. Neither account needs hatred.

- *Divide:* whether the war needs uncertainty about the other side's intentions. Posen's groups cannot tell defence from attack, so a group that wants only safety is feared by mistake. Fearon's minority need not be mistaken or unsure about anything: whatever the majority intends today, it cannot bind itself once it is strong.

- *Evidence that separates them, at least one:* whether the groups' estimates of each other were mistaken or shared; whether inspection, separation or open defensive measures calmed things (they should under Posen, and should do little under Fearon unless they change who will be strong later); whether the timing followed the building of the new state's army rather than a neighbour's arming.

**Wrong turns:** "Posen says fear and Fearon says hatred"; "one is about ethnicity and the other about states"; "Fearon's minority distrusts the majority's motives", which puts Posen's premise into Fearon's account; saying which of them is right.

*One caution.* The divide runs between the two passages. Posen's article also describes "windows of opportunity", in which a group that expects its advantage to fade is tempted to act early, and that part comes close to Fearon's.

**Model answer:** Both start from the same place: no authority is left above the groups, so nobody can guarantee safety or enforce a deal. They divide on whether war needs uncertainty about intentions. In Posen's account it does: a militia might be defensive or not, the neighbour cannot tell, and groups that want only safety end up fighting. In Fearon's it does not. The minority can be right about everything, including the majority's good will today, and still expect the offer to be withdrawn once the state is strong. To tell them apart, I would ask whether the groups were wrong about each other's aims, and whether observers and visibly defensive deployments lowered the tension, as Posen's account suggests. If instead both sides described the future alike, and fighting began as the new state was building its army, that would fit Fearon better.

</details>

## Flashback

**From Lesson [3.4](03-04-why-wars-go-on-when-both-sides-agree-about-the-odds.md) (Why wars go on when both sides agree about the odds):** *(Formal (a)–(b) · Exegetical (c).)* Felmoria is *losing* a war to Wesombry (both invented) over a valley worth 1 to each. Fought to a decision, Felmoria wins everything with probability 0.35, at a cost of 0.05 to itself and 0.10 to Wesombry. Or they sign a division, $x$ for Felmoria, and Wesombry's army goes home. With probability $\rho$ a stronger one is raised later. Wesombry may then keep the terms or reopen the war at the same costs, and Felmoria wins with probability only 0.10. Otherwise the terms stand. Both know all this, Felmoria keeps its word, and an indifferent side signs and keeps the terms.

(a) For which $\rho$ does Felmoria refuse every division?

(b) Which divisions will both sign at $\rho = 0.5$, and at $\rho = 0$?

(c) At $\rho = 0.5$ Felmoria asks for $x = 0.6$. A Wesombrian minister: "They are losing, and they want more than half. Only a fool would sign." Answer from the model, in two sentences.

<details>
<summary>Solution</summary>

(a) Fighting on is worth $0.35 - 0.05 = 0.30$ to Felmoria. A Wesombry with its new army keeps the terms only if $1 - x \ge 0.90 - 0.10$, that is $x \le 0.20$. Felmoria would not sign for so little. So any terms it would sign are broken if the army is raised, which leaves it $0.10 - 0.05 = 0.05$.

The most it can be offered is $x = 1$, worth $(1 - \rho) + 0.05\rho$. That is below 0.30 when $\rho > \frac{0.70}{0.95} = \frac{14}{19} \approx 0.737$. Above that, Felmoria fights on.

(b) Fighting on is worth $0.65 - 0.10 = 0.55$ to Wesombry. At $\rho = 0.5$:

- Felmoria signs if $0.5x + 0.5 \times 0.05 \ge 0.30$, so $x \ge 0.55$;

- Wesombry signs if $0.5(1 - x) + 0.5 \times 0.80 \ge 0.55$, so $x \le 0.70$.

At $\rho = 0$ the terms always stand, and the range is 0.30 to 0.45. So the chance of recovery moves the whole range up by 0.25 and leaves its width at 0.15, the two costs together.

**Must hit, strict (a)–(b):**

- Compare $x$ with what a *rebuilt* Wesombry would keep, using Wesombry's own cost.

- Broken terms are worth 0.05 to Felmoria, not 0 and not $x$.

**Must hit, strict (c):**

- At $x = 0.6$ signing is worth $0.5 \times 0.4 + 0.5 \times 0.8 = 0.60$ to Wesombry, more than 0.55.

**Wrong turns:** thinking a losing side must take what it is offered: at a high $\rho$ it refuses even the whole valley; offering 0.35 because that is its chance of winning.

**Model answer (c):** Signing at 0.6 is worth 0.60 to Wesombry and fighting on 0.55, because the large share is lost for good only if no new army is raised. Felmoria asks for so much for the same reason: half the time these [paper terms](../reference.md#paper-peace) will be broken.

</details>

## Connections

- **Backward:** the threshold is [1.4](01-04-power-shifts-and-preventive-war.md)'s with a minority as the declining side, and [3.4](03-04-why-wars-go-on-when-both-sides-agree-about-the-odds.md) met the same inequality at a peace table; [`comparative-politics` 5.3](../../comparative-politics/lessons/05-03-explaining-ethnic-conflict.md) asked why a weak state cannot simply buy peace, and its [2.4](../../comparative-politics/lessons/02-04-weak-fragile-and-failed-states.md) says what weakness is.
- **Forward:** here power shifts by itself. In [4.2](04-02-settling-civil-wars-disarmament-and-guarantees.md) the peace settlement causes the shift, because the rebels are asked to disarm, and in [4.3](04-03-peace-between-armed-sides-power-sharing-and-spoilers.md) they keep some of their arms.
- **Sideways:** the domestic twin is [`institutions-and-development` 2.2](../../institutions-and-development/lessons/02-02-why-promises-fail-and-the-franchise-does-not.md), where a crowd is strong only while the square is full. There the elite can make its promise good by handing over the vote. Here the decision that matters is who commands armed force, and a recovering state is unlikely to hand that over. The informal accounts of the two cases are [`comparative-politics` 4.6](../../comparative-politics/lessons/04-06-democratic-breakdown.md) (Spain) and [6.5](../../comparative-politics/lessons/06-05-when-uprisings-win-nonviolence-defection-and-2011.md) (Syria).
