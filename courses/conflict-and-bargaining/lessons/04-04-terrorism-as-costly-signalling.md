# Conflict and Bargaining · Lesson 4.4: Terrorism as costly signalling

> ⏱ ~15 min · Module 4: Civil war and terrorism · Builds on: [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md), [4.2](04-02-settling-civil-wars-disarmament-and-guarantees.md), [4.3](04-03-peace-between-armed-sides-power-sharing-and-spoilers.md), [`philosophical-method` 2.4](../../philosophical-method/lessons/02-04-weighing-evidence-in-odds-form.md), [`international-relations` 1.8](../../international-relations/lessons/01-08-after-unipolarity-terror-iraq-china-and-ukraine.md) · Unlocks: [4.5](04-05-provocation-recruits-and-extremism.md)

## Why this matters

A peace accord is signed on Tuesday. On Thursday a small faction that hates it sets out to end it. The faction cannot defeat either signatory, and it does not need to: it has only to make one of them doubt the other. This lesson asks how a single attack can do that, and why it does most damage to the partner who looked best able to prevent it.

## The idea

**The word.** Andrew Kydd and Barbara Walter ("The Strategies of Terrorism", *International Security*, 2006) use *terrorism* for violence against civilians, by actors other than states, for political ends ([the definition used here](../reference.md#terrorism-in-this-course)). It is a definition made for study, and it is disputed; like the Global Terrorism Database, it leaves out violence by states. The events since 2001, and the law, are [`international-relations` 1.8](../../international-relations/lessons/01-08-after-unipolarity-terror-iraq-china-and-ukraine.md)'s ([September 11](../../international-relations/reference.md#september-11)). The moral judgement is [`catholic-social-teaching` 5.3](../../catholic-social-teaching/lessons/05-03-war-and-peace.md)'s ([card](../../catholic-social-teaching/reference.md#terrorism)), with double effect argued in [`ethics` 3.2](../../ethics/lessons/03-02-the-doctrine-of-double-effect.md). To model an act is not to excuse it.

**The message.** A group too weak to take what it wants can still try to change what somebody *believes*. Announcing its strength will not do, because [talk is cheap](../reference.md#cheap-talk-in-a-crisis); an act a bluffer would not have paid for can be believed ([sinking costs](../reference.md#sinking-costs)). Kydd and Walter read terrorism as a costly signal of this kind. So ask two things of any campaign: *whose* belief is it meant to change, and about *what*?

Their article gives five answers. This lesson solves one, [spoiling](../reference.md#spoiling): attacks meant to wreck a peace. It has a twist. In [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md) a state paid to say something about itself. Here the extremists pay, and what the enemy learns is about somebody else: the moderates on the extremists' own side, who were supposed to stop them.

## The model

**The five strategies** ([Kydd and Walter 2006](../reference.md#five-strategies-of-terrorism)).

| Strategy | Belief about what | Whose belief | Favoured when |
|---|---|---|---|
| [Attrition](../reference.md#attrition-strategy) | our power to hurt, or our resolve to go on | the enemy's | the enemy cares little about the issue, is sensitive to costs, and is constrained in its reply |
| [Intimidation](../reference.md#intimidation-strategy) | our power against the state's | our own population's | the state is weak |
| [Provocation](../reference.md#provocation) | whether the government can be trusted | our own population's | the government is capable of a middling brutality |
| [Spoiling](../reference.md#spoiling) | whether the moderates on our side can be trusted | the enemy's | a deal is near, and those moderates look strong |
| [Outbidding](../reference.md#outbidding-between-armed-groups) | our resolve against a rival group's | our own population's | groups compete for the same supporters |

They add that the list is not complete and that groups combine strategies. Two names need care. *Attrition* here means imposing costs until the enemy gives way, not [3.2](03-02-the-war-of-attrition.md)'s [game with quit rates](../reference.md#war-of-attrition). *Outbidding* is between armed groups; in [`comparative-politics`](../../comparative-politics/reference.md#ethnic-outbidding) it is between parties seeking votes. Provocation is solved in [4.5](04-05-provocation-recruits-and-extremism.md).

Kydd and Walter modelled spoiling in "Sabotaging the Peace" (*International Organization*, 2002). What follows is this course's simplified version: the mechanism is theirs, the formulas and numbers are not. *Moderate* and *extremist* name positions towards this one deal, nothing more.

**Players and timing.** A government G has a deal with M, the moderate leadership of the other side. Extremists on *M's own side* want it to fail. M is *sincere* with probability $q$: it will honour the deal, and it tries to stop attacks. Otherwise it is insincere and lets them pass. In each round the extremists attempt an attack. If M is insincere, the attempt gets through with probability $a$. If M is sincere, it stops a fraction $k \in (0,1)$ of those, so the attempt gets through with probability $a(1-k)$. So $k$ is [how strong the moderates are](../reference.md#strength-of-moderates). After each round G stays in the deal or walks away.

**Information.** M knows whether it is sincere. G and the extremists do not, and share the belief $q$. Everyone knows $a$ and $k$. G sees only whether an attack happened.

**Payoffs.** Staying is worth *gain* to G if M is sincere and $-$*loss* if it is not. Walking away is worth *walk*, which lies between the two. So G stays if and only if its belief that M is sincere is at least the [cut-off](../reference.md#deal-cut-off-belief)

$$q^* = \frac{\text{walk} + \text{loss}}{\text{gain} + \text{loss}}.$$

When indifferent, it stays. Suppose $q \ge q^*$: there is a deal to spoil.

**Solving it.** Work in odds, as in [`philosophical-method` 2.4](../../philosophical-method/lessons/02-04-weighing-evidence-in-odds-form.md): a belief $q$ has odds $q/(1-q)$, and evidence multiplies the odds by its likelihood ratio. For an attack, sincere against insincere, that ratio is $\frac{a(1-k)}{a} = 1-k$.

**Result ([the spoiling update](../reference.md#spoiling-update)).** Each attack multiplies the odds that M is sincere by $1-k$, so one attack moves the belief from $q$ to

$$q' = \frac{q(1-k)}{1-kq}.$$

One attack ends a deal that would have held if and only if this falls below $q^*$, that is,

$$k > k^* = 1 - \frac{q^*/(1-q^*)}{q/(1-q)}.$$

*In words:* the stronger the moderates are thought to be, the worse an attack makes them look, and past a certain strength one attack is enough.

Notice that $a$ has cancelled. G need not know how often attacks are tried or how easily they get through, only how much difference a sincere partner would have made.

**Comparative statics.**

- *Stronger moderates, more damage.* This is Kydd and Walter's (2002) finding in simplified form: extremist violence is likeliest to wreck a deal when the targeted side thinks the other side's moderates are strong. On weak moderates' watch an attack says "[cannot](../reference.md#cannot-or-will-not)"; on strong moderates' watch it says "will not". Always write *whose* moderates: the ones on the attackers' side.
- *More trust, or less to lose, protects the deal.* A higher $q$ raises $k^*$. A larger *loss* or a better *walk* raises $q^*$, and so lowers $k^*$.

**Would the extremists try?** An attempt costs them $K$, and ending the deal is worth $V$. It gets through with probability $qa(1-k) + (1-q)a = a(1-kq)$, which *falls* in $k$. With one attempt available, they make it if and only if $k > k^*$ and $Va(1-kq) > K$ ([the spoilers' choice](../reference.md#spoilers-choice)). *In words:* the moderates must be strong enough to be blamed, and not so strong that nothing gets through. The upper limit comes from this model; do not credit it to Kydd and Walter.

**Where the model runs out.** The assumption doing the work is that G knows $k$. If it does not, an attack also teaches it that the moderates may be weak, so later attacks do less to its trust (Example 2). Kydd and Walter's 2006 account keeps both readings: the enemy concludes that the moderates will not, *or cannot*, stop the violence. Beyond that, M has no way to answer, by arrests or a joint statement; G judges by today's belief alone and has no voters or rivals of its own; and a leader who already wanted out of the deal has a ready excuse, which looks the same from outside.

**Evidence: timing.** Kydd and Walter (2006) report that in the Israeli–Palestinian process of the 1990s Hamas attacks coincided with the ratification and implementation of accords, and increased before the Israeli elections of 1996 and 2001. Timing fits the strategy; it does not settle a motive.

**Evidence: does terrorism work?** ([Pape and Abrahms](../reference.md#does-terrorism-work)) Robert Pape (*American Political Science Review*, 2003) studied campaigns of suicide attacks, 1980–2001. He found 16, of which 11 had ended, and 6 of the 11 were followed by policy changes towards the group's goals. Max Abrahms (*International Security*, 2006) took the 28 groups that the US State Department had listed as foreign terrorist organizations since 2001, and their 42 policy objectives: 3 were achieved, at least in part (7 percent). The two numbers count different things. P3 asks what.

## Picture

![Two falling curves of the belief that the moderates are sincere, plotted against the moderates' strength k from 0 to 1, starting from a prior of 0.8. The curve after one attack crosses the dashed cut-off of 0.4 at k equal to five sixths; the curve after two attacks crosses it earlier, near 0.59.](assets/04-04-fig1.svg)

*The stronger M is thought to be, the further each attack pulls G's belief down; below the dashed line G walks away.*

## Worked examples

**Example 1 (clean): the Zephrinel Accord.** The government of Eustrana, an invented country, has a deal with the leaders of the province of Zephrinel. It thinks them sincere with probability $q = 0.8$ and strong: $k = \frac23$. An attempt gets through with probability $a = 0.6$ if they do nothing, so $0.6 \times \frac13 = 0.2$ if they are sincere. Staying is worth 3 with a sincere partner and $-2$ with an insincere one; walking away is worth 0.

- *Cut-off.* $q^* = \frac{0+2}{3+2} = 0.4$, or odds of $\frac23$.
- *Before any attack.* The odds are $\frac{0.8}{0.2} = 4$, and G stays.
- *One attack.* $4 \times \frac13 = \frac43$, a belief of $\frac47 \approx 0.571$. Staying is worth $3 \times \frac47 - 2 \times \frac37 = \frac67 > 0$, so G stays.
- *A second attack.* $\frac43 \times \frac13 = \frac49$, a belief of $\frac{4}{13} \approx 0.308$. Staying is now worth $-\frac{6}{13}$, so G walks away.
- *When would one have been enough?* Only above $k^* = 1 - \frac{2/3}{4} = \frac56$.

Put $a$ at 0.3 or 0.9 and every belief above is the same.

**Example 2 (hard): cannot, or will not?** Take the same accord with weak moderates, $k = \frac16$. One attack multiplies the odds by only $\frac56$: the belief goes to $\frac{10}{13} \approx 0.769$, and after a second to $\frac{25}{34} \approx 0.735$. G would sit through nine attacks in a row and leave at the tenth. It never expected these leaders to stop much, so it learns little when they don't.

Now let G be unsure of the strength: a sincere M is strong ($\frac23$) or weak ($\frac16$) with equal chances. Then before one attack and after it:

| M is | Before | Chance of an attack | Product | After |
|---|---|---|---|---|
| sincere and strong | 0.4 | 0.2 | 0.08 | 0.2 |
| sincere and weak | 0.4 | 0.5 | 0.20 | 0.5 |
| insincere | 0.2 | 0.6 | 0.12 | 0.3 |

(The products sum to 0.4; divide each by that.) Two things have happened. The chance that M is *sincere* fell only from 0.8 to 0.7, and the next attack will cost less trust still, because G now thinks a sincere M is probably weak. But the chance that M is sincere *and strong* halved, from 0.4 to 0.2.

Here the model stops giving the answer. Its rule compares 0.7 with 0.4 and says stay, because it pays G the full gain from any sincere partner, however weak. If only a strong partner can deliver, the belief that matters is the other one, and it went from 0.4, just enough to stay, to 0.2. A deal can die of inability with trust intact.

## Watch out

- You might think spoiling works because the moderates are weak. It is the reverse: weakness excuses them, and strength is what makes an attack look like a choice.
- You might think an attack shows that the partner was lying. With $k < 1$ attacks get through under a sincere partner too; after one attack in Example 1, M is still more likely sincere than not.
- You might think the message is for the victims. Kydd and Walter's question is who is meant to *see* the act and what they will infer. (That audience is not the one in [audience cost](../reference.md#audience-cost), which punishes its own leader.)
- You might run this lesson's *spoiling* together with [4.3](04-03-peace-between-armed-sides-power-sharing-and-spoilers.md)'s [spoiler](../reference.md#spoiler). A spoiler is a leader or party who uses violence to undermine a peace; spoiling is one way to do it, by working on the enemy's trust.

## One-liner

> An attack can spoil a peace by changing what one side believes about its partner, and it does most harm to a partner who looked strong enough to have stopped it.

## Problems

**P1 (🟢)** *(Exegetical.)* Three invented items from the invented country of Shendavar, each about a different conflict. For each, name the strategy in Kydd and Walter's typology, say whose belief is the target, and quote the words that decide it. One line each.

(a) A message from an armed group to a foreign government whose troops hold a distant province: "Every year you stay will cost you more than the last. You need this place less than we do."

(b) A notice posted in a village: "The officials who wrote down your names cannot protect you. Ask yourselves who is here at night."

(c) An analyst's cable: "The group expects mass arrests in the quarter where it hopes to recruit. It seems to want them."

**P2 (🟡)** *(Formal.)* Shendavar's government G has an accord with the moderate leadership M of the other side, on this lesson's model. M is sincere with probability $q = 0.9$. An attempted attack gets through with probability $a = 0.8$ if M is insincere and $0.8(1-k)$ if M is sincere; everyone knows $k$, and neither G nor the extremists know whether M is sincere. Staying is worth 1 to G with a sincere partner and $-3$ with an insincere one; walking away is worth 0. The extremists move first: they may make one attempt, at a cost of $K = 2$, and ending the accord is worth $V = 10$ to them. G then sees whether an attack happened, and stays or walks away. G stays when indifferent.

(a) Find $q^*$. Find G's belief after an attack if $k = \frac34$ and if $k = \frac12$, and say whether the accord survives.

(b) Find $k^*$.

(c) Do the extremists make the attempt at $k = \frac12$, at $k = \frac34$, and at $k = \frac{9}{10}$? For which strengths does an attempt pay?

**P3 (🔴)** *(Exegetical.)* From an invented op-ed by a columnist named Pickersett:

> "Two scholars have counted how often terrorism succeeds. Robert Pape finds that more than half of campaigns win: six out of eleven. Max Abrahms finds seven percent: three out of forty-two. Both cannot be right. One of them has miscounted, and until we know which, we cannot say whether a movement does better with terrorism than without it."

In 150 words or fewer: what does each study count (its sample, its unit, its idea of success)? Why can both numbers be right? And why does neither figure answer the question in Pickersett's last sentence; what comparison would?

<details><summary>Solutions</summary>

**P1** *(Exegetical)*

**Must hit, strict:**

- (a) Attrition; the enemy's belief. "Will cost you more than the last" (the group's power to go on hurting) and "need this place less than we do" (the enemy has less at stake, so the group will hold out longer).
- (b) Intimidation; the group's own population's belief. "Cannot protect you" and "who is here at night": the group's power against the state's.
- (c) Provocation; the belief of the people of the quarter, the group's own population. "Seems to want them": the arrests are the point, because of what they would teach possible recruits about the government.

**Wrong turns:** In (a), calling it intimidation because it threatens: the test is who is meant to believe it, and this is addressed to the enemy. In (c), naming the government as the audience. The government is meant to *act*; the quarter is meant to *infer*.

---

**P2** *(Formal)*

(a) $q^* = \frac{0+3}{1+3} = \frac34$, or odds of 3. The prior odds are $\frac{0.9}{0.1} = 9$. An attack multiplies them by $1-k$.

At $k = \frac34$: $9 \times \frac14 = \frac94$, a belief of $\frac{9}{13} \approx 0.692 < 0.75$. The accord ends.

At $k = \frac12$: $9 \times \frac12 = \frac92$, a belief of $\frac{9}{11} \approx 0.818 > 0.75$. The accord survives.

(b) The odds after an attack, $9(1-k)$, fall below 3 when $1-k < \frac13$. So $k^* = 1 - \frac39 = \frac23$.

(c) An attempt gets through with probability $0.9 \times 0.8(1-k) + 0.1 \times 0.8 = 0.8(1-0.9k)$.

- $k = \frac12$: no. Since $\frac12 < k^*$, even a successful attack leaves the accord standing, so the attempt costs 2 and buys nothing.
- $k = \frac34$: yes. It gets through with probability $0.8 \times 0.325 = 0.26$, worth $10 \times 0.26 = 2.6 > 2$.
- $k = \frac{9}{10}$: no. An attack would end the accord, but it gets through with probability only $0.8 \times 0.19 = 0.152$, worth $1.52 < 2$.

In general an attempt needs $k > \frac23$ to matter and $8(1-0.9k) > 2$ to be worth its cost, that is $k < \frac56$. Attempts pay only for $\frac23 < k < \frac56$.

**Must hit, strict:**

- The cut-off from the payoffs, and the update by $1-k$ alone (0.8 cancels).
- At $k = \frac12$ the reason is that an attack changes nothing, not that it is unlikely.
- The chance of getting through averages over both kinds of partner; the extremists don't know which they have.

**Wrong turns:** Using $0.8(1-k)$ as the chance of success, which treats M as surely sincere. Concluding from "strong moderates make spoiling work" that the strongest moderates face the most attacks: the damage done by an attack rises with $k$, but the chance of landing one falls.

---

**P3** *(Exegetical)*

**Must hit, strict:**

- *Pape (2003):* campaigns of *suicide* attacks, 1980–2001, that had ended; the unit is the campaign; success is a policy change towards the group's goals that followed it (6 of 11).
- *Abrahms (2006):* the 28 groups the United States had listed since 2001; the unit is the policy objective, not the group or the attack; success is achieving it, at least in part (3 of 42).
- Both can be right: different samples, different denominators, different bars. A concession well short of a group's aim can count for Pape and not for Abrahms.
- Neither figure can say "better than without": each is a success rate among users of the method. The comparison needed is between groups with similar aims and strength that did and did not attack civilians.

**Wrong turns:** Reading 7 percent as a share of groups or of attacks. Turning Pape's figure into "half of all terrorism works", or Abrahms's into "terrorism never works" (he counts three achieved objectives, and grants gains such as attention and support). Declaring one author refuted.

**Model answer:** Pape's cases are campaigns of suicide attacks, 1980 to 2001, that had ended; he counts a success when the target then changed policy towards the group's goals, 6 of 11. Abrahms's cases are 42 policy objectives of the 28 groups on an American list; he counts a success when the objective was achieved, at least in part, 3 of 42. Nobody need have miscounted. The samples differ, one group can have several objectives, and a limited concession passes Pape's test while failing Abrahms's. Neither figure says whether a movement does better with terrorism, because each describes only movements that used it. For that we would compare groups alike in aims and strength, some of which attacked civilians and some of which did not, and ask how often each kind got what it wanted. Even then we should ask why they chose differently.

**For the curious:** Each author does offer a benchmark, but it is coercion by *states* (Pape puts its success at under a third; Abrahms cites economic sanctions), which is not an option the groups had. Adding what he codes as "limited" successes would lift Abrahms's 7 percent to about 17. He also comes nearer to the comparison we want inside his own list: all three achieved objectives belong to groups that attacked mostly military targets. Those groups may differ in aims and strength as well. Scott Ashworth, Joshua Clinton, Adam Meirowitz and Kristopher Ramsay (*American Political Science Review*, 2008) make the parallel point about Pape's account of *why* suicide terrorism happens: a sample containing only suicide campaigns cannot show what makes it likelier. Pape replied in the same issue.

</details>

## Flashback

**From Lesson [4.2](04-02-settling-civil-wars-disarmament-and-guarantees.md) (Settling civil wars: disarmament and guarantees):** *(Formal (a) · Exegetical (b).)* In invented Westarre a government and rebels divide a pie worth 1 every period, for ever; $\delta = 0.9$. If either refuses the settlement they fight at once: the rebels win with probability 0.5, the winner has every pie from now on, and each side pays 1 once. If both sign, the rebels disarm at once and for good, and are promised 0.7 of every pie. A foreign force is certain to enforce this for the first $n$ periods, then leaves for ever. Both know $n$ and sign when indifferent.

(a) Find every $n$ at which both sides sign.

(b) An invented memo: "The force need stay only until the rebels are disarmed. After that there is nothing left to guard." Judge it by the lesson's model: 60 words or fewer.

<details>
<summary>Solution</summary>

(a) War is worth $\frac{0.5}{0.1} - 1 = 4$ to each side, out of 10. Once the force has gone, the government keeps the whole pie. So signing is worth to the rebels

$$0.7\,(1 + 0.9 + \dots + 0.9^{n-1}) = 7\,(1 - 0.9^n),$$

and the rest of 10 to the government.

*Rebels:* $7(1 - 0.9^n) \ge 4$ needs $0.9^n \le \frac37 \approx 0.429$. Since $0.9^8 \approx 0.430$ and $0.9^9 \approx 0.387$, they need $n \ge 9$.

*Government:* $10 - 7(1 - 0.9^n) \ge 4$ needs $0.9^n \ge \frac17 \approx 0.143$. Since $0.9^{18} \approx 0.150$ and $0.9^{19} \approx 0.135$, it needs $n \le 18$.

Both sign for $9 \le n \le 18$. ($1 - 0.9^n$ does the work of the lesson's $g$.)

**Must hit, strict (a):**

- The rebels get nothing after period $n$, and both sides are checked.

**Must hit, strict (b):**

- What is guarded is the promise, not the weapons. The rebels' arms were what would have enforced it, so disarmament is when the force starts to matter.

- A force that leaves early makes the deal worth less than war to the rebels, so they refuse to sign.

**Wrong turns:** "By then the sides will trust each other": in the model the government gains by breaking its word whenever nobody stops it.

**Model answer (b):** It has the timing backwards. Disarmed rebels cannot enforce anything, so that is when the promise starts to need a guard. If the force left after one period, the deal would be worth 0.7 to them against 4 from war, and they would never sign. Something else might take over later, but the model contains nothing that would.

</details>

## Connections

- **Backward:** [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md) explained why a cost makes a message believable; here the cost is paid by one party and the inference is drawn about another. [4.2](04-02-settling-civil-wars-disarmament-and-guarantees.md) asked whether a deal can be enforced, and [4.3](04-03-peace-between-armed-sides-power-sharing-and-spoilers.md) who would wreck it; this lesson shows one way of wrecking it that leaves the terms and the balance of arms untouched. The [private information](01-02-private-information-and-the-risk-return-trade-off.md) of Module 1 is back, about a partner's good faith instead of an enemy's strength.
- **Forward:** [4.5](04-05-provocation-recruits-and-extremism.md) solves provocation, where the government's own reply is the evidence. [5.1](05-01-the-security-dilemma-formally-trust-and-reassurance.md) asks the opposite question: how a trustworthy side can prove that it is.
- **Sideways:** The update is [`philosophical-method`](../../philosophical-method/reference.md#the-odds-rule)'s odds rule; [`grad-game-theory` 4.5](../../grad-game-theory/lessons/04-05-signaling-games-refinements.md) has the general theory of signalling games. [`comparative-politics` 5.3](../../comparative-politics/lessons/05-03-explaining-ethnic-conflict.md) treats outbidding between ethnic parties. What is right and wrong here belongs to [`catholic-social-teaching` 5.3](../../catholic-social-teaching/lessons/05-03-war-and-peace.md) and, for double effect, [`ethics` 3.2](../../ethics/lessons/03-02-the-doctrine-of-double-effect.md).
