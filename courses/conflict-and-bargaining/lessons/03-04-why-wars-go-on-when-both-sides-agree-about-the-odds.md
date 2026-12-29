# Conflict and Bargaining · Lesson 3.4: Why wars go on when both sides agree about the odds

> ⏱ ~15 min · Module 3: Fighting and ending wars · Builds on: [1.4](01-04-power-shifts-and-preventive-war.md), [3.1](03-01-fighting-as-information.md), [3.3](03-03-holding-out-against-an-unknown-opponent.md), [`institutions-and-development` 1.3](../../institutions-and-development/lessons/01-03-the-commitment-problem.md) · Unlocks: [3.5](03-05-the-leaders-gamble.md), [4.1](04-01-civil-war-as-bargaining-with-the-state.md), [4.2](04-02-settling-civil-wars-disarmament-and-guarantees.md)

## Why this matters

By the logic of [3.1](03-01-fighting-as-information.md), a war should stop [once it has nothing left to teach](../reference.md#convergence-of-expectations). In Korea the armistice talks opened on 10 July 1951, and the front line was largely settled early. The armistice was signed on 27 July 1953. For roughly the last fifteen months the front was stalemated and a single issue stood in the way, the return of prisoners. After so much fighting, what was left to learn, or to fight about?

## The idea

A side can know exactly how strong its enemy is today and still not trust what that enemy will be in five years. [1.4](01-04-power-shifts-and-preventive-war.md) asked why a declining state attacks rather than accept a promise. The same question stands at the peace table: the winning side can take good terms from an enemy that may recover, or fight on until recovery is impossible.

This is the [commitment problem](../../institutions-and-development/reference.md#commitment-problem) of [`institutions-and-development` 1.3](../../institutions-and-development/lessons/01-03-the-commitment-problem.md), met [in the middle of a war](../reference.md#commitment-problem-at-the-peace-table).

## The model

This is our own teaching version of 1.4's logic, applied to a question from Dan Reiter's *How Wars End* (2009). The formulas are not his. Costs are paid once, as in 3.1.

**Players and timing.** Dindaveld (A) is winning and Ramstrova (B) is losing. The valley of Drennagh is worth 1 to each. They can

1. *fight to a decision*: A wins with probability $p_1$, the winner takes everything, the loser is disarmed for good, and the further costs are $c_A, c_B > 0$; or
2. *sign* a division, $x$ for A and $1-x$ for B, after which B's army goes home. With probability $\rho$ (in [`institutions-and-development` 3.1](../../institutions-and-development/lessons/03-01-selectorate-theory.md), a rent) it later recovers. B may then keep the terms or reopen the war, which is fought to a decision at the same costs, but A now wins with probability only $p_2 < p_1$. If B does not recover it cannot fight again, and the terms stand.

They sign if some division suits both, and otherwise fight on. A side that is indifferent signs, and keeps the terms. A, we assume, keeps its word throughout.

**Information.** Both sides know every number, and both will see whether B recovers.

**Payoffs.** Fighting on is worth $p_1 - c_A$ to A and $1 - p_1 - c_B$ to B.

**Will B keep the terms?** Work backward. A recovered B keeps them iff $1 - x \ge 1 - p_2 - c_B$, that is $x \le p_2 + c_B$. Call these [terms that keep themselves](../reference.md#terms-that-keep-themselves): B could break them and does not want to. A takes them iff $x \ge p_1 - c_A$. So some exist iff $p_1 - p_2 \le c_A + c_B$, that is, iff B's possible recovery is no larger than what the two save by stopping.

**If the fall is larger,** any terms good enough for A will be broken if B recovers. That is a [paper peace](../reference.md#paper-peace). It is worth $(1-\rho)x + \rho(p_2 - c_A)$ to A, so A signs iff

$$x\;\ge\;p_1-c_A+\frac{\rho\,(p_1-p_2)}{1-\rho}.$$

The last term is what A charges for signing something that may not last. The most it can be offered is $x = 1$; put that in and solve for $\rho$.

**Result (the [recovery threshold](../reference.md#recovery-threshold-for-peace)).** With every number known to both sides, the war goes on if and only if **both** $p_1 - p_2 > c_A + c_B$ **and**

$$\rho\;>\;\hat\rho=\frac{1-p_1+c_A}{1-p_2+c_A}.$$

*In words:* the winning side fights on when the terms its enemy would keep are not worth stopping for, and recovery is so likely that even everything, promised today, is worth less than finishing the war.

**Two prices.** Measure both from having the whole valley for certain. Finishing the war costs A $c_A$ and the chance $1 - p_1$ of losing everything. A peace that may not hold costs $\rho$ times the fall from 1 to $p_2 - c_A$. The war goes on when the second price is higher. The second condition is 1.4's [threshold](../reference.md#power-shift-threshold) again: write $\delta$ for $\rho$, count the cost of war per period, and the inequality is the same. Each letter is the weight of a future in which the promise is worth nothing.

**Why not promise more?** B would gladly: even a breakable peace is worth more to the two together than fighting on, $1 - \rho(c_A + c_B)$ against $1 - c_A - c_B$. But there is only one valley to promise, and the promise is the thing in doubt.

**Comparative statics.** $\hat\rho$ falls as $p_1$ rises, and rises with $p_2$ and $c_A$. Reiter names [four conditions](../reference.md#reiters-conditions-for-limited-war) under which a side that fears a broken peace will still stop short of ["absolute war"](../reference.md#absolute-war), his term for a war that ends with the enemy state destroyed or a new regime imposed on it. In our letters: hope of outright victory is gone ($p_1$ falls); the cost of going on is about to rise sharply ($c_A$ rises); captured ground will weaken the enemy later ($p_2$ rises); an [outside party](../reference.md#third-party-guarantee) will enforce the terms ($\rho$ falls, if we read it as the chance that B recovers *and* is free to act). The first three raise $\hat\rho$; the last lowers $\rho$ itself.

By his count about a quarter of the wars of 1815–1992 ended absolutely (a count of endings, not of reasons for lasting).

**Where the model runs out.** Two assumptions do the work: only a decision removes the danger, and recovery is luck, not something B chooses. Bahar Leventoğlu and Branislav Slantchev ("The Armed Peace", *American Journal of Political Science*, 2007) drop the first. There too everything is known, and war starts because neither side can credibly threaten to fight on long enough if it is struck first. But [fighting destroys what there is to win](../reference.md#fighting-that-makes-peace-hold), and once enough is gone, peace can hold. So a commitment story can explain a war's end as well as its length. Also, our A keeps its word to an enemy whose army has gone home; [4.2](04-02-settling-civil-wars-disarmament-and-guarantees.md) drops that.

## The argument

The commitment account of long wars:

**P1.** Two sides that know the same facts and could trust each other have a division both prefer to fighting on. *[theoretical]* *In words:* [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md)'s range.

**P2.** In some long wars nothing that matters is still hidden. *[empirical]* *In words:* after years of fighting, each side knows the other's strength and will.

**P3.** In those wars at least one side expects its enemy to recover, likely enough and by enough, and nobody can enforce a settlement. *[empirical]* *In words:* both of the Result's conditions hold.

**P4.** Then every division on offer is worth less to that side than fighting on. *[theoretical]* *In words:* the Result.

**∴ C.** Such wars go on because peace would not hold, not because the sides disagree.

**The rival** is the information account, and it denies P2. What stays hidden may be not strength but [*cost*](../reference.md#learning-about-power-or-cost), how much more each side will bear, which each has every reason to overstate. Zachary Shirkey ("Uncertainty and War Duration", *International Studies Review*, 2016) argues that states often disagree about that, not about strength, and create new private information as they fight. A long war is then [3.3](03-03-holding-out-against-an-unknown-opponent.md)'s: [the end recedes](../reference.md#the-end-recedes) because staying is evidence. Robert Powell ("War as a Commitment Problem", *International Organization*, 2006) argues that informational accounts often fit long wars poorly, but calls that work fundamental and expects many cases to mix the two problems.

*What each predicts.* If information drives a war, terms should follow the news from the front, and fighting should end when it has little left to teach. If commitment drives it, terms may ignore the news, the demands aim at the enemy's means of recovery, and fighting ends when recovery has become impossible, too dear to use, or guarded against by others.

## The evidence

- **Reiter (2009)** studies six wars or phases of wars, among them Korea, Finland and the Soviet Union in 1939–44, and the American Civil War. *Compared:* whether refusals followed hopes on the battlefield or fear of a broken peace. *Must assume:* that a historian can tell the two apart. *Reported:* that this fear can make a side refuse terms even against long odds. (Our sources: the publisher's description, and Slantchev's review in *Perspectives on Politics*, 2011.)
- **Slantchev's objection** there: captured ground, rising costs and outside enforcers explain why peace gets *easier*, not why anyone had to fight for it. They could have been foreseen or arranged at the start.
- **Alex Weisiger (2016)**, from [3.1](03-01-fighting-as-information.md), finds settlement likelier after more extensive fighting. That fits learning, but more fighting also changes strength and cost.

**The crux.** Whether, in the wars that last, something that matters is still *hidden* (P2), or everything is known and nothing can be *promised* (P3) ([the dispute](../reference.md#information-vs-commitment-in-long-wars)).

**What would move it.** Records of what each government believed about the other's staying power and future strength while it refused terms. And mid-war offers of an outside guarantee. One that changed nothing where recovery was feared embarrasses the commitment account, unless the guarantee was not believed. One that ended a war in which nothing new had been learned embarrasses the rival, unless accepting it revealed something.

## Picture

![A map of outcomes. Across, Dindaveld's later chance of winning, p2; up, the chance rho that Ramstrova recovers. Right of p2 of 0.60, terms keep themselves. Left of it, a curve rising from 0.32 to 0.70 separates a paper peace, below, from the war going on, above. Dots mark Example 1's five cases.](assets/03-04-fig1.svg)

Example 1's valley: $p_1 = 0.75$, $c_A = 0.1$, $c_B = 0.05$. Left of 0.60 the curve is $\hat\rho$.

## Worked examples

**Example 1 (clean): Drennagh.** $p_1 = 0.75$, $p_2 = 0.4$, $c_A = 0.1$, $c_B = 0.05$.

- *If promises held:* any share from 0.65 to 0.80 for Dindaveld.
- *Do they?* The fall, 0.35, exceeds the costs, 0.15: once recovered, Ramstrova would leave Dindaveld at most 0.45. So $\hat\rho = 0.35/0.70 = 0.5$ decides.
- *At $\rho = 0.2$:* a paper peace, with $x$ from $0.65 + 0.2 \times 0.35/0.8 = 0.7375$ to 0.8875, Ramstrova's limit.
- *At $\rho = 0.4$:* Dindaveld signs for about 0.883 or more.
- *At $\rho = 0.6$:* the whole valley is worth $0.4 + 0.6 \times 0.3 = 0.58 < 0.65$. The war goes on. (Ramstrova would have signed even that: $0.6 \times 0.55 = 0.33$, against 0.20 from fighting on.)

Now Dindaveld captures a ridge that would matter in a later war. At $p_2 = 0.55$ the threshold is $0.35/0.55 \approx 0.636$, and at $\rho = 0.6$ a deal exists again, at 0.95 or more. At $p_2 = 0.65$ the fall is only 0.10, and terms from 0.65 to 0.70 keep themselves whatever $\rho$ is.

**Example 2 (hard): Korea, read twice.** The UN Command held about 150,000 prisoners, the other side about 10,000. Early screening found only about 70,000 who wanted to go back, and the United States would not return men by force.

- *[The commitment reading](../reference.md#korean-prisoner-dispute)* (Reiter's, as Slantchev reports it): a full exchange would have handed the other side far more soldiers than it returned. That is a fall in $p_2$ written into the terms.
- *The domestic reading:* President Truman had made voluntary repatriation a public cause, which was costly to drop ([2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md)'s [tied hands](../reference.md#tying-hands)). Elizabeth Stanley (*Paths to Peace*, 2009) explains the end by changes in who governed, above all Stalin's death in March 1953 and a new American administration.

Slantchev knows of no evidence for the first reading, and finds gaps in Stanley's account too. Here the model gives no answer. It says what a feared shift *would* do, not that this one was feared; and its alternative to signing is a fight to a decision, while this front was stalemated.

## Watch out

- **You might think** a very generous offer from the losing side is the safest to accept, but actually the further $x$ lies above $p_2 + c_B$, the more a recovered enemy gains by breaking it ([paper generosity](../reference.md#pitfall-generous-paper-terms)).
- **You might think** a likely recovery always means more war, but actually a *small* one never does: if $p_1 - p_2 \le c_A + c_B$ there is a peace at any $\rho$.

## One-liner

> With nothing left to learn, a winning side still fights on when the terms its enemy would keep are too small, and the terms that would be big enough would not be kept.

## Problems

**P1 (🟢)** *(Formal.)* Dindaveld is winning a war against Ramstrova over a valley worth 1 to each. If they fight to a decision now, Dindaveld wins everything with probability $p_1 = 0.7$. If they sign and Ramstrova later recovers, Ramstrova may keep the terms or reopen the war, and Dindaveld would then win with probability $p_2 = 0.3$. Either war costs Dindaveld $c_A = 0.15$ and Ramstrova $c_B = 0.05$. The timing, the information and the tie-breaks are the lesson's.

(a) Find the divisions both would prefer to fighting on if promises could be trusted. Then find the largest share for Dindaveld that a recovered Ramstrova would leave alone.

(b) Find $\hat\rho$. Does the war go on at $\rho = 0.25$? At $\rho = 0.6$?

(c) At $\rho = 0.25$, find the smallest share Dindaveld will sign for.

**P2 (🟡)** *(Exegetical (a) · Formal (b)–(c).)* The numbers are P1's with $\rho = 0.6$, so the war goes on. General Hartigrew, who commands Dindaveld's army, receives four reports (all invented):

> [1] The loan is spent. From next month every week of war will cost us twice what it costs now.
>
> [2] A neutral fleet will station itself off Ramstrova and see that whatever is signed is kept.
>
> [3] The breakthrough we were promised will not come. The capital is out of reach this year or any other.
>
> [4] We hold the only pass through which a rebuilt Ramstrovan army could march.

(a) One line each: which of $p_1$, $p_2$, $c_A$ and $\rho$ does the report move, and which way? Which of Reiter's four conditions is it?

(b) Taking the four parameters one at a time, with the others at their starting values, find how far each must move before some settlement exists.

(c) At those four smallest moves, is there a settlement that a recovered Ramstrova would *keep*? How high must $p_2$ go to produce one? Which of the four parameters can never produce one by itself, and why?

**P3 (🔴)** *(Exegetical; find the crux.)* Settled facts: Prussia beat Austria at Königgrätz on 3 July 1866. An armistice was agreed on 21 July, and Prussian troops did not go on to Vienna. In the preliminary peace of 26 July Prussia asked for no Austrian land for itself. The German Confederation was dissolved, Austria was shut out of Germany, and Prussia annexed several north German states that had sided against it. Two historians, both invented:

> **X:** "The battle had told Vienna all it needed to know. There was nothing left to fight about."
>
> **Y:** "Berlin stopped because it could get, without a march on Vienna, the one thing that made a comeback harmless."

In 150 words or fewer: state each account in this module's terms; name the premise on which they divide; say which fact above Y must lean on; and say what evidence from outside the list each would need. Either verdict on 1866 passes, and none is asked for.

<details>
<summary>Solutions</summary>

**P1** *(Formal.)*

(a) Fighting on is worth $0.7 - 0.15 = 0.55$ to Dindaveld and $0.3 - 0.05 = 0.25$ to Ramstrova. If promises could be trusted, both prefer a division to war for $x$ between $0.55$ and $1 - 0.25 = 0.75$ (at each end one side is indifferent).

A recovered Ramstrova keeps the terms iff $1 - x \ge 1 - 0.3 - 0.05 = 0.65$, that is $x \le 0.35$. That is below 0.55, so no terms that Dindaveld would sign keep themselves. (Same thing: the fall, 0.40, exceeds the costs, 0.20.)

(b) The threshold is

$$\hat\rho = \frac{1 - 0.7 + 0.15}{1 - 0.3 + 0.15} = \frac{0.45}{0.85} = \frac{9}{17} \approx 0.529.$$

At $\rho = 0.25$ the war does not go on. At $\rho = 0.6$ it does. Check with the whole valley, $x = 1$: it is worth $0.4 \times 1 + 0.6 \times (0.3 - 0.15) = 0.49$ to Dindaveld, less than 0.55.

(c) Dindaveld needs $0.75x + 0.25 \times 0.15 \ge 0.55$, so $x \ge \frac{0.5125}{0.75} = \frac{41}{60} \approx 0.683$. The formula gives the same: $0.55 + \frac{0.25 \times 0.4}{0.75}$. Check: Ramstrova would accept up to $0.683 + 0.20 = 0.883$, so a deal exists.

**Must hit, strict:**

- The share a recovered Ramstrova would leave alone uses $p_2$ and *its own* cost, $c_B$.

- $\hat\rho$ comes from testing the best offer there could be, $x = 1$.

- In (c) the terms are worth 0.15 to Dindaveld, not 0.683, if Ramstrova recovers.

**Wrong turns:** Answering 0.55 in (c), which forgets that the terms may break. Answering 0.35 in (a) as if Dindaveld would take it.

---

**P2** *(Exegetical (a) · Formal (b)–(c).)*

(a) [1] $c_A$ up: the cost of going on is about to rise sharply. [2] $\rho$ down: an outside party will enforce the terms, so Ramstrova is less likely to recover *and* be free to act. [3] $p_1$ down: hope of outright victory is gone. [4] $p_2$ up: captured ground will weaken the enemy later.

(b) The war goes on while $\rho = 0.6 > \hat\rho = \frac{1 - p_1 + c_A}{1 - p_2 + c_A}$ and the fall exceeds the costs. Set $\hat\rho = 0.6$ in one parameter at a time.

- $p_1$: $\frac{1.15 - p_1}{0.85} = 0.6$ gives $p_1 = 0.64$, a fall of 0.06.

- $c_A$: $\frac{0.3 + c_A}{0.7 + c_A} = 0.6$ gives $0.4c_A = 0.12$, so $c_A = 0.30$, double its starting value.

- $p_2$: $\frac{0.45}{1.15 - p_2} = 0.6$ gives $p_2 = 0.40$, a rise of 0.10.

- $\rho$: down to $\hat\rho = \frac{9}{17} \approx 0.529$.

At each of these values the only deal is the whole valley, $x = 1$, which Dindaveld signs because it is just indifferent.

(c) No. Terms that keep themselves need $p_1 - p_2 \le c_A + c_B$. At the four smallest moves the fall is 0.34, 0.40, 0.30 and 0.40, against costs of 0.20, 0.35, 0.20 and 0.20. Each buys only a paper peace.

Raising $p_2$ alone works from $p_2 = 0.7 - 0.2 = 0.50$. The parameter that can never do it is $\rho$, which does not appear in that condition: an enforcer makes the test less likely to come, but does not change what a recovered and unhindered Ramstrova would want. (Lowering $p_1$ to 0.50 or raising $c_A$ to 0.35 would also do it.)

**Must hit, strict (a):**

- Each report matched to one parameter and one direction, with [2] on $\rho$ and [4] on $p_2$.

**Must hit, strict (b) and (c):**

- Raising $\hat\rho$ (or lowering $\rho$) makes *some* deal acceptable. Meeting the first condition makes terms that will be *kept*. These are different achievements.

**Wrong turns:** Reading [4] as a rise in $p_1$: the pass matters for the war *after* a recovery. Reading [2] as a rise in Ramstrova's costs, $c_B$, and putting it into $\hat\rho$, which does not contain $c_B$. In (c), answering 0.40.

---

**P3** *(Exegetical, strict on what each account claims; either verdict on 1866 passes.)*

**Must hit, strict:**

- X is [convergence](../reference.md#convergence-of-expectations) ([3.1](03-01-fighting-as-information.md)): the war was about an estimate, one battle settled it, and terms both accepted followed.

- Y is the commitment account *solved*: the settlement raised $p_2$. With Austria out of Germany and Prussia larger, Austria's chances in a later war were worse, so terms could be moderate *and* safe, and finishing the war was not worth its price.

- The crux: whether Berlin feared an Austrian recovery, so that something beyond agreement on the odds had to be secured. That Vienna had learned is common ground: Y can grant it.

- The fact Y must lean on: the end of the Confederation with Austria's exclusion, or the annexations. Not the mildness of the terms towards Austria.

- Evidence. For X: Austrian estimates of the war before and after 3 July. For Y: Prussian deliberations about Austria's later strength, or about a war of revenge, and whether the exclusion was defended on that ground.

**Wrong turns:** "The limited terms show that there was no commitment problem": they may show that it was solved. Treating the shortness of the war as the evidence: a fast lesson and a fast remedy both end a war quickly. Saying Prussia annexed nothing.

**Model answer:** X is the information account. The war rested on different estimates of strength; Königgrätz removed the difference, and terms followed. Y is the commitment account. Berlin could have fought on to make recovery impossible, but the settlement did that job more cheaply: with the Confederation gone, Austria excluded and Prussia enlarged, Austria's chance in a later war was lower, so $p_2$ rose and moderate terms became safe. They divide on whether Berlin feared an Austrian comeback. Y can grant that Vienna had learned; X must hold that nothing more was needed. Y leans on the exclusion and the annexations. X needs Austrian estimates that changed after 3 July. Y needs Prussian papers that weigh Austria's future strength and defend the exclusion as the answer to it.

</details>

## Flashback

**From Lesson [3.2](03-02-the-war-of-attrition.md) (The war of attrition):** *(Formal (a)–(b) · Exegetical (c).)* Torgrevia and Hestzande (invented) have had 200 identical disputes over a port, each a war of attrition (continuous time, no discounting, everything known to both). While both stay, Torgrevia pays 3 a month and Hestzande 2; when one quits, the other takes the port. In 40 disputes Hestzande left at the very start. The other 160 lasted 4 months on average, and Torgrevia took the port in 96 of them. Treat these frequencies as exactly those of one equilibrium, in which each side leaves at a constant rate once the fight is on.

(a) What is the port worth to each side?

(b) What does each side expect from the next dispute, before it begins?

(c) A Torgrevian minister: "We gain on average. So even when Hestzande does not leave at the start, we can expect to gain by staying." Is that right? Two sentences.

<details>
<summary>Solution</summary>

(a) Use the 160 disputes that were fought. The [rates](../reference.md#attrition-equilibrium-rates) add to $\frac14$ a month, and Hestzande's clock rings first in $\frac{96}{160} = 0.6$ of them. So $\lambda_B = 0.6 \times \frac14 = 0.15$ for Hestzande and $\lambda_A = 0.10$ for Torgrevia.

Each rate keeps the *other* side indifferent: $\lambda_B V_A = 3$ gives $V_A = 20$, and $\lambda_A V_B = 2$ gives $V_B = 20$.

(b) Hestzande [quits at the very start](../reference.md#quitting-at-the-start) with probability $\frac{40}{200} = \frac15$. Torgrevia takes the port with probability $\frac{136}{200} = 0.68$, and the mean length over all disputes is $0.8 \times 4 = 3.2$ months. So

- Torgrevia expects $0.68 \times 20 - 3 \times 3.2 = 4$, which is $\frac15 \times 20$;

- Hestzande expects $0.32 \times 20 - 2 \times 3.2 = 0$.

**Must hit, strict (a)–(b):**

- The rates come from the fought disputes only, and each is matched with the other side's cost and prize.

- Only the side whose opponent may leave at the start expects a gain.

**Must hit, strict (c):**

- No. Once Hestzande has stayed, Torgrevia expects 0, whether it stays or goes.

**Wrong turns:** using a side's own rate, which gives 30 and 13.3; using the overall figures, 3.2 months and 0.68, to find the rates; answering (c) that Torgrevia should therefore leave, though leaving is worth 0 too.

**Model answer (c):** No: the whole average gain of 4 comes from the one dispute in five in which Hestzande leaves without a fight. Once Hestzande has stayed, the constant rates take over, and Torgrevia expects to spend as much as it expects to win.

</details>

## Connections

- **Backward:** the second condition is [1.4](01-04-power-shifts-and-preventive-war.md)'s inequality at the peace table, with the chance of recovery where the discount factor stood. [3.1](03-01-fighting-as-information.md) said that fighting ends when it has taught enough, and [3.3](03-03-holding-out-against-an-unknown-opponent.md) that what it teaches can make the end recede; this lesson asked what is left when both are set aside. The general problem is [`institutions-and-development` 1.3](../../institutions-and-development/lessons/01-03-the-commitment-problem.md)'s.
- **Forward:** [3.5](03-05-the-leaders-gamble.md) gives another reason to fight on with nothing to learn: the person deciding is not the country. [4.1](04-01-civil-war-as-bargaining-with-the-state.md) puts the recovering enemy inside one country, as a government regaining its strength, and [4.2](04-02-settling-civil-wars-disarmament-and-guarantees.md) prices the outside enforcer that lowers $\rho$ here.
- **Sideways:** in [`institutions-and-development` 2.2](../../institutions-and-development/lessons/02-02-why-promises-fail-and-the-franchise-does-not.md) citizens who are strong only for now face the same choice, and win the vote where Dindaveld wants a ridge: something that still counts after the moment has passed. [`international-relations` 1.6](../../international-relations/lessons/01-06-the-cold-war.md) has the Korean War in its setting. And the evidence here runs into [`econometrics`](../../econometrics/reference.md#selection-bias)'s selection problem: the wars that last are not a random sample of wars. A year in which both sides said that they wanted peace, and each waited for a better moment, is told in [`world-war-1` 5.4](../../world-war-1/lessons/05-04-the-peace-that-wasnt-made.md). How the aim of one side changed in the middle of a war is told in [`american-civil-war` 4.2](../../american-civil-war/lessons/04-02-the-proclamation.md).
