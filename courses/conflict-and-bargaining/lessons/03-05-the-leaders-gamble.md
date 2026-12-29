# Conflict and Bargaining · Lesson 3.5: The leader's gamble

> ⏱ ~15 min · Module 3: Fighting and ending wars · Builds on: [3.4](03-04-why-wars-go-on-when-both-sides-agree-about-the-odds.md), [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md), [`economics-of-debt` 2.3](../../economics-of-debt/lessons/02-03-agency-costs-of-debt-and-equity.md), [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md), [`international-relations` 4.5](../../international-relations/lessons/04-05-international-criminal-justice-from-nuremberg-to-the-icc.md) · Unlocks: [4.2](04-02-settling-civil-wars-disarmament-and-guarantees.md), [6.2](06-02-winnable-wars-selection-and-the-selectorate.md)

## Why this matters

Droventhal (invented) is losing its war with Ribbensholm. The staff put the chance of turning it round at three in ten. At those odds the country should take the small defeat on offer. But the country is not at the table. The person at the table loses office if the war ends today, and loses office if it ends next year in ruin. Only a victory changes that, and three in ten starts to look like a good bet.

## The idea

Two payoffs, one decision. [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md) treated a state as one actor, and Fearon set [leaders' private gains](../reference.md#leaders-private-gains) aside; this lesson takes them up. When any defeat, small or great, ends a career, further defeat costs the leader nothing more, while a late victory saves everything. So the leader goes on where the country would stop. That is [gambling for resurrection](../reference.md#gambling-for-resurrection).

You have met the arithmetic. In [`economics-of-debt` 2.3](../../economics-of-debt/lessons/02-03-agency-costs-of-debt-and-equity.md) the shareholders of a nearly bankrupt firm gambled with its assets because [limited liability](../../economics-of-debt/reference.md#limited-liability) cut off their losses at zero ([risk shifting](../../economics-of-debt/reference.md#risk-shifting)). A career, too, can be lost only once. What is new is that a country sets what a small defeat costs its leader and what a great one does, and the *difference* decides the matter.

## The model

This is our own teaching version: the mechanism is George Downs and David Rocke's and H. E. Goemans's, the formulas and numbers are ours. Costs are paid once.

**Players and timing.** The war is going badly and one decision is left, the leader's. *Settle now*, and the country suffers a moderate loss $m > 0$. *Fight on*, at a further cost $c \ge 0$: with probability $p$ the war turns and the country gains $g$; otherwise it collapses and loses $h > m$. A sure victory would be worth the cost: $c < g + m$.

**Information.** Everyone knows $p$. Nothing is hidden, as in [3.4](03-04-why-wars-go-on-when-both-sides-agree-about-the-odds.md).

**Payoffs.** The country gets $-m$ if the leader settles and $pg - (1-p)h - c$ if not. The leader gets the country's payoff *plus* the value of a personal fate: $K_w$ after victory, $K_m$ after a moderate loss, $K_h$ after collapse, with $K_w \ge K_m \ge K_h$ and $K_w > K_h$. These three numbers are the country's [punishment schedule](../reference.md#punishment-schedule); office, freedom and life can all be in them. An indifferent decider fights on. (The letters $h$, $\theta$ and $a$ below are not 1.5's, 3.3's and 2.2's.)

**Solving it.** The country would fight on if and only if $pg - (1-p)h - c \ge -m$, that is, $p \ge p_C$. The leader adds $pK_w + (1-p)K_h$ to the left side and $K_m$ to the right, and fights on if and only if $p \ge p_L$. The [two thresholds](../reference.md#leader-and-country-thresholds) are

$$p_C = \frac{h + c - m}{g + h}, \qquad p_L = \frac{(h + c - m) + (K_m - K_h)}{(g + h) + (K_w - K_h)}.$$

**Result.** Define the [career threshold](../reference.md#career-threshold)

$$\theta = \frac{K_m - K_h}{K_w - K_h},$$

the chance of victory at which a leader with no thought for the country would fight on. Then $p_L$ is the average of $p_C$ and $\theta$, weighted by the country's stake $g + h$ and the career's stake $K_w - K_h$. So the leader fights on too long (at odds between $p_L$ and $p_C$) if and only if $\theta < p_C$, and settles too soon if and only if $\theta > p_C$. *In words:* what matters is not how badly a defeated leader is treated but how much *worse* a great defeat is than a small one, measured against what victory would save.

**Four schedules.** Let office be worth 1 and exile or prison $-1$.

| Row | A small defeat costs the leader | Collapse costs | $K_w,\ K_m,\ K_h$ | $\theta$ |
|---|---|---|---|---|
| 1 | office | office | $1,\ 0,\ 0$ | 0 |
| 2 | office and freedom | office and freedom | $1,\ -1,\ -1$ | 0 |
| 3 | office | office and freedom | $1,\ 0,\ -1$ | 1/2 |
| 4 | nothing | office and freedom | $1,\ 1,\ -1$ | 1 |

**Two versions, two predictions.** Downs and Rocke ("Conflict, Agency, and Gambling for Resurrection", *American Journal of Political Science*, 1994) start from voters who know less than their leader about whether a war is worth fighting. They can judge only by results, so they [remove leaders who lose](../reference.md#downs-rocke-removal-rule): Row 1. This is [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md)'s [retrospective rule](../../political-economy/reference.md#retrospective-cutoff) applied to war, and it deters reckless wars. The gamble is its price: once a war is going badly, office is lost anyway. Losing office is enough, so a democracy can produce the gamble.

Goemans's version (*War and Punishment*, 2000) asks for more than losing office. He sorts [regimes](../reference.md#goemans-regime-classes) by how much they repress and how many they exclude from power. In *mixed* regimes, which repress somewhat and exclude many, even a small defeat is likely to bring exile, prison or death: Row 2, and they gamble. Where nobody is excluded, only a disaster is likely to cost more than office: Row 3. Where repression is heavy, the leader survives a small defeat: Row 4. Both settle. (He has these two behave like 1.1's unitary actor. In our model Row 4 settles too *soon*, and Row 3 can err either way.)

So the two versions differ over an elected leader who is losing: is ruin personally worse than a small defeat (Row 3), or the same (Row 1)?

**Comparative statics.**

- *A bigger career stake* $K_w - K_h$, with $\theta$ unchanged, pulls $p_L$ toward $\theta$, whichever side of $p_C$ it lies on.
- *Harsher punishment has no single effect.* Punish collapse more (lower $K_h$ alone) and $p_L$ rises: the leader stops sooner. Punish a small defeat more (lower $K_m$) and $p_L$ falls: the leader goes on longer.
- *Before the war the same rule makes for caution* (Example 1): peace keeps office, and any defeat loses it.
- *A [safe exit](../reference.md#safe-exit)* raises $K_m$ and leaves $K_h$ alone, so it raises $p_L$ and can end the war sooner.

**A safe exit is a promise.** Safety after office is worth only what others will do *later*. A successor, a court or a host country must keep the promise. They need not have been at the table, they may gain by breaking it, and a leader out of office has nothing left to hold them with. So the [exit is a commitment problem](../reference.md#safe-exit-commitment-problem) in [`institutions-and-development` 1.3](../../institutions-and-development/reference.md#commitment-problem)'s sense, as [`international-relations` 4.5](../../international-relations/lessons/04-05-international-criminal-justice-from-nuremberg-to-the-icc.md) said in words. Example 2 lets the promise be kept with probability $a$ and finds the $a$ that ends the war.

**Where the model runs out.** The assumption doing the work is that the leader decides alone and everyone else only punishes afterwards. A cabinet, an army or a legislature that can stop the war, or remove the leader now, changes the game. The schedule is taken as given, though a public able to judge what the leader *knew* could do better.

On evidence, Goemans ("Fighting for Survival", *Journal of Conflict Resolution*, 2000) reports that wars mixed regimes are losing last longer and are bloodier. Later work moves the variable. For Giacomo Chiozza and Goemans (*Leaders and International Conflict*, 2011) it is the [manner of removal](../reference.md#manner-of-removal): leaders who fear removal by force are readier to start conflicts than those who face regular removal. For Sarah Croco (*American Political Science Review*, 2011) it is [responsibility](../reference.md#culpable-leaders): leaders in office when the war began, or politically tied to one who was, are punished for losing it, and an unconnected successor is spared.

One question is left for the module's Boss problem: is this a third explanation beside information and commitment, or does it replace 1.1's assumption that a state is one actor?

## Picture

![Least chance of victory at which one fights on, against the career threshold from 0 to 1. The country's is a flat line at 0.462. The leader's rises, from 0.261 to 0.696 for a career stake of 1 and, dashed, from 0.182 to 0.788 for a stake of 2. All cross at one point: left of it the leader fights on too long, right of it settles too soon. Four numbered disks mark the table's rows; a dotted line marks 0.3.](assets/03-05-fig1.svg)

The disks are the table's four rows in Example 1's war; a bigger career stake tilts the leader's line about the point where $\theta = p_C$.

## Worked examples

**Example 1 (clean): Droventhal.** Victory would bring $g = 0.6$; settling costs $m = 0.2$; collapse costs $h = 0.7$; going on costs $c = 0.1$.

- *The country.* $p_C = \dfrac{0.7 + 0.1 - 0.2}{0.6 + 0.7} = \dfrac{0.6}{1.3} \approx 0.462$. At $p = 0.3$, fighting on is worth $0.3 \times 0.6 - 0.7 \times 0.7 - 0.1 = -0.41$, against $-0.2$ for settling.
- *The leader, row by row.* Add $K_m - K_h$ above and $K_w - K_h$ below:

| Row | $p_L$ | At $p = 0.3$ |
|---|---|---|
| 1 | $0.6/2.3 \approx 0.261$ | fights on |
| 2 | $0.6/3.3 \approx 0.182$ | fights on |
| 3 | $1.6/3.3 \approx 0.485$ | settles |
| 4 | $2.6/3.3 \approx 0.788$ | settles |

- *Check Row 3 by averaging:* $(1.3 \times 0.462 + 2 \times 0.5)/3.3 = 0.485$.
- *The price.* In Rows 1 and 2 the gamble costs the country 0.21 on average.
- *Before the war.* Say a win was worth 0.6, a defeat $-0.2$ and peace 0, all costs counted. The country would start the war at $p \ge 0.2/0.8 = 0.25$. A Row 1 leader, who keeps office in peace, needs $0.6p - 0.2(1-p) + p \ge 1$, that is, $p \ge 2/3$. One rule: too timid at the start, too bold at the end.

**Example 2 (hard): a promise of safety.** Droventhal is in Row 2. A mediator offers the leader a safe retirement, worth 0 instead of $-1$, for settling now. If the promise is kept with probability $a$, then $K_m = a \times 0 + (1-a)(-1) = a - 1$, and

$$p_L = \frac{0.6 + (a - 1) + 1}{1.3 + 2} = \frac{0.6 + a}{3.3}.$$

At $p = 0.3$ the leader settles once $a > 0.39$. (A promise sure to be kept turns Row 2 into Row 3.)

*Where does $a$ come from?* After the settlement a successor decides. Opening a trial would win 0.3 in support; breaking a predecessor's word would cost 0.1. So the trial opens. Everyone can see that today, so $a = 0$, the threshold is back at 0.182, and the war goes on. A kept promise would leave country and leader with $-0.2$ each. Instead the country expects $-0.41$ and the leader $-0.41 + 0.3 - 0.7 = -0.81$. Both want the exit, and the one who could give it to them is not there.

*What could raise $a$?* A cost of breaking the word above 0.3, so that the successor *wants* to keep it. A share of power left to the leader's side, so that a trial is dangerous to open. A host country out of the successor's reach, though hosts change governments too.

**Where it stops.** The model prices the promise. Whether it ought to be made is the [peace-versus-justice](../../international-relations/reference.md#peace-versus-justice) debate of `international-relations` 4.5, which adds that a domestic amnesty does not bind the International Criminal Court.

## Watch out

- **You might think** a leader who gambles for resurrection is deluded, **but actually** the choice is optimal given the schedule. The country loses by it.
- **You might think** it is dictators who gamble, **but actually** Goemans's repressive rulers can survive a small defeat, so they settle. His gamblers are the *mixed* regimes, and Downs and Rocke's can be elected.
- **You might think** [harsher punishment means longer wars](../reference.md#pitfall-harsher-punishment-longer-war), **but actually** it depends on which defeat is punished. Harshness toward collapse alone shortens them.
- **You might think** a signed amnesty gives a leader a safe exit, **but actually** the signature binds those who signed, and the danger comes from those who did not.

## One-liner

> A losing leader fights on when a ruinous defeat would cost the leader no more than a small one; make the small defeat survivable and the war can end, if those who must keep that promise later have reason to.

## Problems

**P1 (🟢)** *(Formal.)* Another losing war, with the lesson's timing: $g = 1$, $m = 0.3$, $h = 0.8$, $c = 0.1$. Everyone knows $p$. The leader's payoff is the country's plus $K_w$, $K_m$ or $K_h$. An indifferent decider fights on.

(a) Find the country's threshold $p_C$.

(b) Find the leader's threshold under the schedule $(K_w, K_m, K_h) = (1, -1, -1)$, and under $(1, 1, -1)$.

(c) At $p = 0.25$, what is best for the country, what does each leader do, and what does the gamble cost the country on average?

**P2 (🟡)** *(Exegetical: diagnose.)* An invented newspaper column, signed Jurgensholt:

> Only dictators gamble with a lost war. An elected leader who is losing simply goes home. And the more harshly a country punishes failure, the longer its leaders will fight on.

In 150 words or fewer, take the three sentences in turn. For the first two, say what Goemans's account answers and what Downs and Rocke's does. For the third, say what the lesson's model answers. Then name the one quantity that decides all three.

**P3 (🔴)** *(Formal (a)–(b) · Exegetical (c).)* P1's war again, with the schedule $(1, -1, -1)$ and $p = 0.25$. Ribbensholm offers to host the leader in retirement if the war ends now. The offer is kept with probability $a$. Kept, it means out of office but safe, worth 0; broken, it means prison, worth $-1$.

(a) Find $p_L$ as a function of $a$. How large must $a$ be for the leader to settle?

(b) Ribbensholm's envoy suggests a kinder version. The offer stays open, so that the leader can take it now or after a collapse, and in either case it is kept with probability $a$. Show that the leader now fights on for every $a$ from 0 to 1. In one sentence: besides being believed, what must an offer of safety do if it is to shorten the war?

(c) Go back to the first version. In 100 words or fewer, name two parties who could break the offer after the war and what each might gain by it. Then propose one arrangement that would raise $a$, and say whom it binds.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) $p_C = \dfrac{h + c - m}{g + h} = \dfrac{0.8 + 0.1 - 0.3}{1 + 0.8} = \dfrac{0.6}{1.8} = \dfrac13$.

(b) Under $(1, -1, -1)$: $K_m - K_h = 0$ and $K_w - K_h = 2$, so $p_L = \dfrac{0.6}{3.8} = \dfrac{3}{19} \approx 0.158$.

Under $(1, 1, -1)$: $K_m - K_h = 2$ and $K_w - K_h = 2$, so $p_L = \dfrac{2.6}{3.8} = \dfrac{13}{19} \approx 0.684$.

(c) Since $0.25 < 1/3$, the country should settle. The first leader fights on ($0.25 > 0.158$) and the second settles ($0.25 < 0.684$).

Fighting on is worth $0.25 \times 1 - 0.75 \times 0.8 - 0.1 = -0.45$ to the country, against $-0.30$ for settling. The gamble costs it **0.15** on average.

**Must hit, strict:**

- The three thresholds, $1/3$, $3/19$ and $13/19$.

- The leader's payoff contains the country's. The schedule is added to it and does not replace it.

- In (c), the cost is measured against settling ($-0.30$), not against zero.

**Wrong turns:** leaving the country's payoff out of the leader's, which gives the career thresholds $\theta = 0$ and $\theta = 1$ instead of $3/19$ and $13/19$. Subtracting the further cost $c$ only when the war is lost: it is paid either way.

---

**P2** *(Exegetical)*

**Must hit, strict:**

- *First sentence, denied by both.* Goemans: heavily repressive rulers survive a small defeat, so they settle; the gamblers are the *mixed* regimes. Downs and Rocke: losing office is enough, so an elected leader can gamble too.

- *Second sentence, the two accounts divide.* It fits Goemans: a small defeat costs an elected leader office and no more, while ruin may cost more. Downs and Rocke deny it: with office lost either way, the leader fights on past the point where well-informed voters would stop.

- *Third sentence, false as a rule.* Punishing only collapse more harshly (lower $K_h$) widens the gap between the two defeats, and the leader stops sooner. Punishing a small defeat more harshly (lower $K_m$) narrows it, and the leader goes on longer.

- *The quantity:* the career threshold $\theta$, how much worse ruin is than a small defeat, relative to what victory would save. (Accept also the gap $K_m - K_h$ itself.)

**Wrong turns:** ranking regimes by how harshly they treat a fallen leader, which makes the dictator the likeliest gambler. Merging the two accounts into one. Saying the third sentence is *never* true: where the two defeats are already punished alike, making both harsher does lower the threshold (Row 1's 0.261 against Row 2's 0.182).

**Model answer:** The first sentence fails on both accounts. For Goemans, rulers who repress heavily survive a small defeat and so settle; leaders of mixed regimes, ruined by any defeat, gamble. For Downs and Rocke, losing office is enough, so an elected leader can gamble too. The second sentence is where they part. It fits Goemans, for whom a small defeat costs an elected leader only office while a disaster may cost more. Downs and Rocke deny it: office is gone either way, so the leader plays on. The third confuses two punishments. Harsher treatment of collapse alone gives the leader something left to lose and shortens the war; harsher treatment of a small defeat takes that away and lengthens it. What decides all three is the career threshold: how much worse ruin is for the leader than a small defeat, compared with what victory would save.

---

**P3** *(Formal (a)–(b) · Exegetical (c))*

(a) Settling now is worth $K_m = a \times 0 + (1 - a)(-1) = a - 1$ to the leader's career, and $K_h$ stays at $-1$. So $K_m - K_h = a$ and $K_w - K_h = 2$:

$$p_L = \frac{0.6 + a}{1.8 + 2} = \frac{0.6 + a}{3.8}.$$

The leader settles if and only if $0.25 < p_L$, that is, $0.6 + a > 0.95$, or $a > 0.35$. (At exactly 0.35 the leader is indifferent and fights on.)

(b) Now the offer covers both defeats, so $K_m = K_h = a - 1$. Then $K_m - K_h = 0$ and $K_w - K_h = 1 - (a - 1) = 2 - a$:

$$p_L = \frac{0.6}{1.8 + 2 - a} = \frac{0.6}{3.8 - a}.$$

This rises with $a$, but only to $0.6/2.8 \approx 0.214$ at $a = 1$. That is still below 0.25, so the leader fights on whatever $a$ is. The reason is $\theta$, which is 0 for every $a$.

*One sentence:* the offer must lapse if the war goes on, so that a small defeat becomes *better* for the leader than a great one.

**Must hit, strict (a)–(b):**

- $K_m = a - 1$: an average over a kept and a broken promise, not $a$ or $-a$.

- $a > 0.35$, with the direction right: a more reliable offer raises the leader's threshold.

- In (b), $K_h$ moves together with $K_m$, so the gap stays at zero. The check is at $a = 1$, where the threshold is highest.

**Must hit, strict (c):**

- The promise is about conduct *after* the leader has given up the power that made others offer it.

- Two breakers who are not bound by today's bargain, each with a gain. For example: a later government of Ribbensholm, a successor in Droventhal who wants the leader back for trial, a court.

- An arrangement that changes what one of *them* can do or will want to do, with that party named.

No view on whether such exits are just is asked for or graded.

**Wrong turns:** "a signed agreement settles it": the doubt is about whether the signature will count later. Proposing something that binds only the leader, such as a vow to stay out of politics. In (b), leaving $K_h$ at $-1$ although the offer now covers a collapse as well.

**Model answer (c), one of several:** A successor in Droventhal could demand the leader back and win support by holding a trial. A later government of Ribbensholm could agree, to buy better relations with its neighbour. Neither is bound by today's offer, and by then the leader has no army to hold over them. One arrangement: Ribbensholm spreads its reconstruction aid to Droventhal over ten years and stops it if extradition is demanded. That puts a yearly price on the successor's demand, so it binds the successor. It does not bind Ribbensholm's own next government, so $a$ stays below 1.

</details>

## Flashback

**From Lesson [3.3](03-03-holding-out-against-an-unknown-opponent.md) (Holding out against an unknown opponent):** *(Formal (a) · Exegetical (b)–(c).)* Invented Belvenska and Hestdovia face a war of attrition: when one quits, the other takes the prize and both stop paying. Stakes are private, independent draws, known to be uniform on $[0, 12]$. While both stay, each pays 1 a month. A blockade announced beforehand would raise this to 3. Its sponsor says: "[1] The war will be shorter. [2] Less will be spent on it. [3] The side that cares more will no longer be sure to win." Take the symmetric equilibrium throughout.

(a) The stakes are 8 and 11. With and without the blockade, when does the war end, and what has each side paid?

(b) Judge [1]–[3], one line each.

(c) Which number in the model would have to fall for the average bill to fall? One line.

<details>
<summary>Solution</summary>

(a) The marginal condition is $c\,t'(v) = \dfrac{v}{12 - v}$ with $t(0) = 0$, so

$$t(v) = \frac1c\left[12\ln\frac{12}{12 - v} - v\right].$$

The war ends when the smaller stake, 8, leaves. There the bracket is $12\ln 3 - 8 \approx 5.18$.

- *Without the blockade* ($c = 1$): it ends after 5.18 months, and each side has paid 5.18.

- *With it* ($c = 3$): it ends after 1.73 months, and each side has paid $3 \times 1.73 \approx 5.18$.

**Must hit, strict (a):**

- Two lengths, one bill. The bill is $c\,t(v)$, and $c$ cancels.

**Must hit, strict (b):**

- [1] True. Every quitting time falls to a third, and the average length from $\frac{12}{6} = 2$ months to $\frac23$.

- [2] False. Each war costs what it would have cost anyway: on average $\frac{12}{3} = 4$ for the two sides together, at either price.

- [3] False. The [schedule](../reference.md#quit-time-uniform) still rises with the stake, so the larger stake still wins.

**Must hit, strict (c):**

- The top of the range of stakes, $\bar V = 12$: the average joint bill is $\bar V/3$. An outsider who wants less wasted has to make the prize matter less, not the fighting dearer.

**Wrong turns:** multiplying the old length by the new cost, as if nobody would leave sooner; answering (c) with "the monthly cost" ([dearer is shorter, not cheaper](../reference.md#pitfall-dearer-is-shorter-not-cheaper)); charging the winner for the months it was ready to stay.

</details>

## Connections

- **Backward:** [3.4](03-04-why-wars-go-on-when-both-sides-agree-about-the-odds.md) kept a war going although both sides knew the odds, because the enemy's promise might not hold. Here the odds are known too, and the promise in doubt is the one made to the leader. [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md)'s single payoff for each state has become two.
- **Forward:** in [4.2](04-02-settling-civil-wars-disarmament-and-guarantees.md) a whole army is offered a safe exit. Rebels who hand in their rifles give up what made others keep their word, and a [third-party guarantee](../reference.md#third-party-guarantee) is one way to raise the chance that it is kept. [6.2](06-02-winnable-wars-selection-and-the-selectorate.md) lets the same private stake decide which wars are *started*. There Bruce Bueno de Mesquita and his co-authors make defeat dearest for leaders who answer to many, while Alexandre Debs and Goemans (2010) argue that a milder life after office lets such leaders concede more.
- **Sideways:** the corporate twin is [`economics-of-debt` 2.3](../../economics-of-debt/lessons/02-03-agency-costs-of-debt-and-equity.md), with one contrast: there, creditors who foresee the gamble charge for it in advance, so the gamblers themselves pay. [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md) works out what a removal rule can buy in peacetime. [`institutions-and-development` 3.2](../../institutions-and-development/lessons/03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md) gives the removal to the ruler's own allies, whose threat is what makes his promises to them credible. A real gamble of this kind, the German decision of January 1917 to sink ships without warning, is taken apart in [`world-war-1` 5.2](../../world-war-1/lessons/05-02-the-gamble.md). A president who was told that he couldn't win, and sent more soldiers, is in [`american-history-2` 8.2](../../american-history-2/lessons/08-02-into-vietnam.md).
