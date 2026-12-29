# Conflict and Bargaining · Lesson 4.2: Settling civil wars: disarmament and guarantees

> ⏱ ~15 min · Module 4: Civil war and terrorism · Builds on: [4.1](04-01-civil-war-as-bargaining-with-the-state.md), [1.4](01-04-power-shifts-and-preventive-war.md), [`institutions-and-development` 3.2](../../institutions-and-development/lessons/03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md), [`international-relations` 4.2](../../international-relations/lessons/04-02-the-law-of-force.md), [`international-relations` 5.1](../../international-relations/lessons/05-01-why-states-build-international-organizations-the-un.md) · Unlocks: [4.3](04-03-peace-between-armed-sides-power-sharing-and-spoilers.md), [4.4](04-04-terrorism-as-costly-signalling.md)

## Why this matters

After nine years of war, a government and a rebel army agree on every article of a peace. One article says that the rebels hand in their weapons on Monday. Every other article, on seats, land and revenue, is a promise about Tuesday onwards. What makes the government keep them? If the rebels have no answer, they stay away on Monday, and both sides go back to a war they like less than the deal they just agreed.

## The idea

In [4.1](04-01-civil-war-as-bargaining-with-the-state.md) the shift in power came by itself: the state recovered, and a minority strong for now could not trust what it was promised for later. Here **the settlement creates the shift**. A country at peace normally has one army, so somebody gives theirs up, and from then on has only the other side's word. The step that ends the war removes the threat that would have enforced the terms. That is the [disarmament commitment problem](../reference.md#disarmament-commitment-problem).

The argument is Barbara Walter's ("The Critical Barrier to Civil War Settlement", *International Organization*, 1997). Civil wars seldom end in a settlement, she says, and not for lack of terms, which the sides often find. The trouble is that nobody can enforce them while the armies are being dissolved. What can help is an outsider who promises to protect the parties during that passage: a [third-party guarantee](../reference.md#third-party-guarantee), which is not an ally's promise to join a war ([5.5](05-05-alliances-credibility-entrapment-and-abandonment.md)). This lesson turns "guarantee" into a number and asks how large it has to be. The model is this course's own teaching version, not Walter's.

## The model

**Players and timing.** A government G and a rebel group R divide a pie worth 1 in every period, for ever, and both discount at $\delta$. As in 4.1, $p$ is the *rebels'* chance of winning a war.

1. The settlement on the table promises R a share $s \in [0,1]$ of every period's pie (in [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md) $s$ was a sunk cost), and R hands over all its arms at signing. Each side signs or refuses; if indifferent, it signs.
2. If either refuses, they fight at once. R wins with probability $p$, the winner has the whole pie from this period on, and each side pays its one-time cost, $c_R, c_G > 0$, now.
3. If both sign, R is disarmed and can never fight again. Then nature draws, once. With probability $g$ an outside guarantor enforces the deal for ever. Otherwise nobody ever does.

**Information.** Everything is common knowledge except the draw. Both sides know $g$ when they sign; neither knows how the draw will come out. So $g$ is [one draw, for ever](../reference.md#one-draw-enforcement), not a risk run again each year.

**Payoffs.** War is worth

$$W_R = \frac{p}{1-\delta} - c_R, \qquad W_G = \frac{1-p}{1-\delta} - c_G .$$

**Solving it.** Start at the end. If no guarantor appears, G faces a rebel group that cannot fight. Paying it $s$ gains G nothing, so G keeps the whole pie from the first period on. Signing is therefore worth $\frac{gs}{1-\delta}$ to R and $\frac{1-gs}{1-\delta}$ to G.

With $g = 0$ that is nothing to R, whatever $s$ says. As long as its war is worth something ($W_R > 0$), R refuses even a promise of the whole pie, and the two burn $c_R + c_G$ that a kept promise would have saved. That is [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md)'s [inefficiency](../reference.md#ex-post-inefficiency), and nobody has misjudged anything.

With $g > 0$, the promise and the guarantor enter only as the product $gs$, R's [expected share](../reference.md#expected-share). Multiply each side's "signing is worth at least war" by $1-\delta$: R needs $gs \ge p - (1-\delta)c_R$, and G needs $gs \le p + (1-\delta)c_G$.

**Result (the [settlement range](../reference.md#settlement-range)).** Both sides sign if and only if

$$p - (1-\delta)c_R \;\le\; gs \;\le\; p + (1-\delta)c_G .$$

Since $s \le 1$, a settlement both will sign exists if and only if $g$ reaches the [smallest workable guarantee](../reference.md#smallest-workable-guarantee)

$$g_{\min} = p - (1-\delta)c_R = (1-\delta)W_R .$$

(If this is zero or negative, no guarantee is needed.) *In words:* the guarantee has to be worth at least the rebels' chance of winning, less what they save by not fighting.

The first line is 1.1's [bargaining range](../reference.md#bargaining-range), with one-time costs spread over all periods and an expected share in place of a sure one. The second says what the guarantor is for: to replace the threat R hands in, at the value R puts on it.

**Comparative statics.** $g_{\min}$ rises with $p$: the rebels who need the strongest guarantee are the ones doing best. It falls with $c_R$. It rises with $\delta$, because a one-time cost weighs less against a lasting pie. And it does not contain $c_G$. A war that is dearer for G widens the range of shares G will sign, but G's willingness was never the obstacle.

**What makes $g$ large.** Walter gives three conditions for a [credible guarantor](../reference.md#credible-guarantor): an interest of its own in keeping the promise, the will and the means to use enough force, and a way to show its resolve, such as stationing troops. A guarantee helps, she adds, only when both sides already want a way out of the war.

The legal footing matters too. A force that is there [by invitation](../../international-relations/reference.md#intervention-by-invitation) is lawful only within the government's consent, and consent can end. Such a [guarantor](../reference.md#guarantor-by-invitation) can be sent home by the very party it is meant to hold to its word. A Security Council decision under [Chapter VII](../../international-relations/reference.md#chapter-vii) does not rest on that consent in law, though a mandate with an expiry date dies on one veto of its renewal ([`international-relations` 5.1](../../international-relations/lessons/05-01-why-states-build-international-organizations-the-un.md)). Which footing a given [peacekeeping](../../international-relations/reference.md#peacekeeping) mission has is a fact to look up in its mandate.

**A promise is worth the threat behind it.** In [`institutions-and-development` 3.2](../../institutions-and-development/lessons/03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md) a ruler's allies can count on a share only as large as their power to remove him will support, the [credible share](../../institutions-and-development/reference.md#credible-share). There the threat outlives the bargain. Here R gives it away at signing, so somebody must lend one.

**The evidence.** Walter [counted 41 civil wars](../reference.md#critical-barrier-evidence) fought between 1940 and 1990. Formal negotiations took place in 17, and 8 ended in a settlement that held for five years, her test of success. All 6 wars with an outside security guarantee ended that way; of the 35 without one, 2 did. (Her "guarantees" run from a public promise to step in up to 10,000 troops or more.) In the two exceptions, Colombia in 1958 and Yemen in 1970, she says, the parties had no separate armies to dissolve. The objection is that [who gets a guarantor](../reference.md#guarantor-selection) need not be random, so the comparison may carry [selection bias](../../econometrics/reference.md#selection-bias). Walter raises it herself and tests again; P3 asks how far that goes.

Two later cases are consistent with her account and prove nothing. In **Mozambique** (Rome accord, 4 October 1992) a UN force supervised assembly and disarmament before the election of October 1994; 78,078 soldiers were demobilized, months late. In **Angola** (Bicesse accords, 31 May 1991) the election came on 29–30 September 1992, before the two armies had been disarmed and merged. UNITA, the rebel side, rejected the result, and the war went on, with pauses, until 2002.

**Where the model runs out.**

- *The assumption doing the work: R disarms completely, and first.* James Fearon ("Why Do Some Civil Wars Last So Much Longer than Others?", *Journal of Peace Research*, 2004) asks in a note why rebels should not keep their guns and agree not to use them. Walter had argued that disarmament can be staged or put off, but not avoided. If R does keep some arms, the [balance](../reference.md#self-enforcing-band) can do the guarantor's job, as [4.3](04-03-peace-between-armed-sides-power-sharing-and-spoilers.md) works out.
- *Betrayal costs R only the deal.* An abandoned R gets 0 and nothing worse, while Walter argues that groups balk at plans with even a slight chance of annihilation. Add a loss when no guarantor comes, and $g_{\min}$ rises: in Example 1, a loss of 4 lifts it from 0.4 to 0.7.
- *$g$ is given, and drawn once.* Why a guarantor comes, or stays, is left out; Example 2 lets it leave.

## Picture

![Emmerstrand's settlement range. Horizontal axis: the guarantee g, from 0.3 to 1. Vertical axis: the rebels' promised share s, from 0 to 1. Two falling curves bound a shaded region: on the lower, s equals 0.4 over g, the rebels are indifferent; on the upper, s equals 0.65 over g, the government is. A ceiling at s equals 1 cuts the region off, so that it comes to a point at g equals 0.4. A vertical bar at g equals 0.8 runs from s equals 0.5 to about 0.81, with a dot at 0.6.](assets/04-02-fig1.svg)

The shaded region holds every pair of guarantee and share that both sides in Emmerstrand would sign; the bar is Example 1's slice at $g = 0.8$.

## Worked examples

**Example 1 (clean): invented Emmerstrand and the Morravale Front.** $p = 0.5$, $c_R = 0.4$, $c_G = 0.6$, $\delta = 0.75$.

- *War.* $W_R = 0.5/0.25 - 0.4 = 1.6$ and $W_G = 0.5/0.25 - 0.6 = 1.4$. The pie for ever is worth $1/0.25 = 4$, so war burns 1.
- *No guarantor.* Any settlement is worth 0 to the Front, against 1.6, so it fights on.
- *A guarantor with $g = 0.8$.* Both sign if $0.5 - 0.1 = 0.4 \le 0.8s \le 0.5 + 0.15 = 0.65$, that is $s \in [0.5, 0.8125]$. At $s = 0.6$ the Front expects $0.8 \times 0.6 \times 4 = 1.92$ and the government $4 - 1.92 = 2.08$. Both beat war.
- *The smallest guarantee.* $g_{\min} = 0.25 \times 1.6 = 0.4$, and there only the whole pie will do. Stronger rebels ($p = 0.6$) would need 0.5; more patient sides ($\delta = 0.9$), 0.46.

**Example 2 (hard): invented Karsholme, where the guarantor can be sent home.** The same four numbers, but the guarantor is there by invitation. It enforces the deal while it is present, and it stays through each period, the first included, with probability $r = 0.8$; once gone it never returns, and the rebels get nothing.

- *What a share is worth.* $sr + \delta s r^2 + \dots = \frac{sr}{1-\delta r}$, which here is $2s$. A half share is worth $1 < 1.6$, and the rebels sign for nothing below $s = 0.8$. If $r < \frac{8}{11} \approx 0.727$, no share is enough.
- *The surprise.* "Eighty percent likely to stay" sounds like Example 1's $g = 0.8$. But the risk is run again every period, so this guarantor is worth only a one-draw guarantee of $\frac{r(1-\delta)}{1-\delta r} = 0.5$.
- *The strain.* $r$ is not nature's to choose. Suppose instead that the guarantor stays unless G dismisses it, at a one-time cost $K$, and G then keeps the whole pie. G keeps the deal only if $\frac{s}{1-\delta} \le K$. Rebels who can count on enforcement still need $s \ge 0.4$. So the invitation binds only if [dismissing the guarantor](../reference.md#cost-of-dismissing-a-guarantor) costs G at least $0.4/0.25 = 1.6$, which is $W_R$: what the rebels' own war was worth to them. The threat they gave up has to reappear as a cost of sending the guarantor home. And a better deal for the rebels is a more tempting one to end: at $s = 0.6$, $K$ must be 2.4.

**Where it stops:** the model says how large $K$ must be, not what would make it so large.

## Watch out

- **You might think** peace fails here because the two sides cannot agree on terms, but actually R turns down even the whole pie. What is missing is anyone to enforce the terms.
- **You might think** $g$ measures how far the rebels trust the government, but actually it measures the outsider. G breaks its word whenever nobody stops it, however sincere it was at the signing.
- **You might think** the weakest rebels need the strongest protection, but actually $g_{\min}$ rises with $p$. Rebels with little chance of winning have little to hand in.

## One-liner

> Rebels who disarm hand over the only threat that would have enforced the peace, so they sign only if an outsider lends one back that is worth at least what their war was worth.

## Problems

**P1 (🟢)** *(Formal.)* Use the lesson's model in invented Scoltrane. The pie is worth 1 in every period, for ever, and $\delta = 0.9$. If either side refuses the settlement they fight at once: the rebels win with probability $p = 0.6$, the winner has the whole pie from that period on, and the one-time costs, paid at once, are $c_R = 1$ and $c_G = 0.5$. If both sign, the rebels disarm completely. Then, once and for all, a guarantor enforces the promised share $s$ for ever with probability $g = 0.7$; otherwise the government keeps the whole pie from the first period on. Both know $g$ when they sign, and a side that is indifferent signs.

(a) Find both war values.

(b) Find the shares that both sides will sign. What does each side do at $s = 0.6$, and at $s = 0.8$?

(c) Find $g_{\min}$. Find it again if $c_R = 2$, and again if instead $c_G = 2$.

**P2 (🟡)** *(Exegetical.)* An **invented** progress report on the Scoltrane accord, by the monitor Moxenby:

> [1] The rebels have now handed in nine-tenths of their weapons. [2] After a month of talks, the parties have agreed to raise the rebels' share of the national budget from two-fifths to one half. [3] The foreign battalion that polices the accord was to stay for ten years; its stay will now be renewed every three months, at the government's request. [4] The government has paid its soldiers their arrears. [5] With a larger share promised and most of the weapons gone, the accord has never been safer.

(a) For each of [1]–[4], say in one line which of these it moves, and which way: the rebels' chance of winning if they went back to war now; $s$; $g$; or none of them.

(b) In 100 words or fewer: judge [5] by the lesson's model.

**P3 (🔴)** *(Evaluative.)* In Walter's 41 civil wars of 1940–1990, all 6 with an outside security guarantee ended in a settlement that held for five years, and 2 of the 35 without one did. Counting only the 17 wars in which formal negotiations took place, the figures are 6 of 6 and 2 of 11. A reader concludes: "Outside guarantees cause settlements to hold." In 150 words or fewer in total:

(a) State the identifying assumption the conclusion needs.

(b) Give one reason why the raw comparison may overstate the effect of a guarantee, and one reason why it may understate it.

(c) Say what the comparison among the 17 fixes, and what it does not.

(d) Name one observation that would move you, and which way.

Any verdict on the reader's conclusion can earn full marks.

<details>
<summary>Solutions</summary>

**P1** *(Formal.)*

(a) $W_R = \frac{0.6}{0.1} - 1 = 5$ and $W_G = \frac{0.4}{0.1} - 0.5 = 3.5$. The pie for ever is worth 10, so war burns $1.5 = c_R + c_G$.

(b) The rebels sign if $gs \ge 0.6 - 0.1 \times 1 = 0.5$. The government signs if $gs \le 0.6 + 0.1 \times 0.5 = 0.65$. With $g = 0.7$,

$$\frac{0.5}{0.7} = \frac{5}{7} \approx 0.714 \;\le\; s \;\le\; \frac{0.65}{0.7} = \frac{13}{14} \approx 0.929 .$$

At $s = 0.6$ the rebels expect $10 \times 0.7 \times 0.6 = 4.2 < 5$ and refuse. The government would have signed, since $10 - 4.2 = 5.8 > 3.5$.

At $s = 0.8$ the rebels expect $5.6 > 5$ and the government $10 - 5.6 = 4.4 > 3.5$. Both sign.

(c) $g_{\min} = p - (1-\delta)c_R = 0.6 - 0.1 = 0.5$. With $c_R = 2$ it is $0.6 - 0.2 = 0.4$. With $c_G = 2$ (and $c_R = 1$) it is still $0.5$: the government's cost raises only the most it will concede. (Patience matters too: at $\delta = 0.85$, with the original costs, it would be $0.6 - 0.15 = 0.45$.)

**Must hit, strict:**

- If the draw fails, the rebels get nothing, from the first period on. Their settlement value is $\frac{gs}{1-\delta}$, not $\frac{s}{1-\delta}$.

- One-time costs enter the per-period condition multiplied by $1-\delta$.

- (b) checks both sides, not only the rebels.

- (c) uses $s \le 1$: it is the ceiling on the promise that makes a smallest $g$ exist.

**Wrong turns:** treating $g = 0.7$ as a chance taken afresh each period, which is Example 2's model and gives different numbers. Calling the refusal at $s = 0.6$ greedy on the ground that three-fifths is exactly the rebels' chance of winning: they would actually be paid it only seven times in ten. Letting $c_G$ into $g_{\min}$.

---

**P2** *(Exegetical.)*

(a) One line each:

- [1] lowers the rebels' chance of winning a new war, towards zero. This is the model's disarmament taking place.

- [2] raises $s$, from 0.4 to 0.5.

- [3] lowers $g$, and hands the decision about it to the government, the party the battalion is there to hold to its word.

- [4] moves none of them.

**Must hit, strict (a):**

- The four lines above. For [4], "it makes the government stronger later" is accepted as a comment, but it does not change what the settlement pays the rebels.

**Must hit, strict (b):**

- [5] looks at $s$ alone. What the rebels can expect is $gs$, and [3] has lowered $g$, so the product may have fallen while $s$ rose.

- [1] is not a gain in safety for the rebels. With the weapons gone they cannot enforce anything themselves, so the accord now rests on the guarantor.

- The finding is "may have", not "has": the report does not say how far $g$ fell.

**Credit, not required:** the rise from 0.4 to 0.5 is wiped out once $g$ has fallen by a fifth, since $0.4/0.5 = 0.8$. By Example 2, a larger share also gives the government more to gain by not renewing.

**Wrong turns:** "The accord will collapse", which the model does not say. Counting [1] as good news because fewer weapons mean less war: that is why it was agreed, but it is also what ends the rebels' power to enforce. Treating a three-month renewal as a mere detail of administration.

**Model answer (b):** The report counts the promise and leaves out its enforcement. The rebels can expect $gs$, not $s$. Sentence [2] raises $s$ by a quarter, but [3] lowers $g$: the battalion stays only while the government asks, and the government is the party it was sent to restrain. If $g$ has fallen by more than a fifth, the rebels can expect less than before. Sentence [1] raises the stakes, because without weapons they can enforce nothing themselves. The accord may be safe, but [5] does not show it. I would ask what not renewing would cost the government.

---

**P3** *(Evaluative.)*

**Must hit, any verdict:**

- (a) The assumption: apart from the guarantee, the wars that got one and the wars that did not were alike in whatever makes a settlement hold.

- (b) Overstate: guarantors may go where peace already looks likely, or where both sides already want a deal (which Walter says is when a guarantee helps at all). Understate: they may be sent where peace is hardest to keep. Virginia Page Fortna reports this of peacekeepers after civil wars (*Does Peacekeeping Work?*, 2008; her article "Does Peacekeeping Keep Peace?", 2004, first asks where they are sent and only then what they achieve). Her peacekeepers and Walter's guarantors are not the same list.

- (c) Fixes: it drops the wars in which nobody was negotiating, where no guarantee could have been offered. Does not fix: the 17 are themselves selected, since sides who expect talks to fail never begin them, as Walter warns in a footnote; and among the 17, guarantors may still have chosen the easier cases. The number of guaranteed wars is still 6.

- (d) An observation that bears on the assumption, with its direction. For example: accords whose expected guarantor stayed away or left for reasons of its own, compared with accords that kept theirs; or wars in which a guarantee was offered and turned down.

**Wrong turns:** "Six out of six is certainty." "The sample is small, so the finding is false": small numbers make it uncertain, not wrong. Answering (c) with "it proves the effect, because the numbers barely change". Reading Walter as saying that an outsider can end a war the two sides want to go on fighting: she says the opposite.

**Credit, not required:** Walter's second test reads the cases one by one. In Uganda (1985) and Chad (1979) the terms were settled, the expected outside force did not come, or not in time, and the accords fell apart. That is the kind of evidence (d) asks for, though it is two cases, and outsiders may stay away from a peace they think is doomed.

**Model answer, one of several:** (a) It assumes that the 6 guaranteed wars and the 35 others were otherwise equally likely to end in a lasting settlement. (b) If guarantors pick wars where both sides already want peace, the comparison overstates the effect. If they are sent to the hardest cases, as Fortna finds for peacekeepers, it understates it. (c) Keeping only the 17 negotiated wars removes those where no guarantee could have been offered. It does not make the remaining 6 and 11 alike, and talks themselves begin only where someone has hopes for them. (d) I would look for accords whose promised guarantor failed to arrive for reasons at home. If most of them collapsed, I would believe the effect more; if they held as often as the guaranteed ones, much less. My verdict: the counts fit the claim well and do not establish it.

</details>

## Flashback

**From Lesson [3.5](03-05-the-leaders-gamble.md) (The leader's gamble):** *(Formal (a)–(b) · Exegetical (c).)* The letters are 3.5's. Invented Calcarrow is losing a war with Kesdrith. Settling costs the country $m = 0.3$. Fighting on costs $c = 0.2$ and brings a gain $g = 1.1$ with probability $p$, known to all; otherwise a loss $h = 0.9$. The leader's payoff is the country's plus $K_w = 1$ after victory, $K_m$ after settling or $K_h = -1$ after collapse. An indifferent decider fights on. A law that everyone trusts sets $K_m$, now $-1$. A deputy proposes a pardon, $K_m = 1$: "The kinder we are to leaders who settle, the better they will decide."

(a) Find the country's threshold, and the leader's under each law.

(b) Find the $K_m$ at which the leader always decides as the country would.

(c) In 70 words or fewer: where is the deputy right, and where wrong? Use $p = 0.3$ and $p = 0.5$.

<details>
<summary>Solution</summary>

(a) $p_C = \dfrac{h + c - m}{g + h} = \dfrac{0.8}{2} = 0.4$. For the leader, add $K_m + 1$ above and $K_w - K_h = 2$ below:

$$p_L = \frac{0.8 + K_m + 1}{4}.$$

That is $0.2$ under the present law and $0.7$ under the pardon.

(b) $p_L = 0.4$ requires $1.8 + K_m = 1.6$, so $K_m = -0.2$. *Check:* the [career threshold](../reference.md#career-threshold) is then $\theta = 0.8/2 = 0.4 = p_C$. The odds do not enter, so one law serves for every $p$.

**Must hit, strict (a)–(b):**

- $0.4$, $0.2$, $0.7$ and $-0.2$.

- The leader's payoff contains the country's; the $K$'s are added to it.

**Must hit, strict (c):**

- At $p = 0.3$ the country should settle ($-0.30$ against $-0.50$). The present leader fights on; a pardoned one settles. There the deputy is right.

- At $p = 0.5$ the country should fight on ($-0.10$ against $-0.30$). The pardoned leader settles too soon, which costs the country 0.20 on average.

**Wrong turns:** setting $\theta = 0$, or making the leader indifferent at one particular $p$; assuming that a leader can err only by going on too long.

**Model answer (c):** At $p = 0.3$ kindness helps: the country should settle, and only the pardoned leader does. At $p = 0.5$ it hurts: fighting on is worth $-0.10$ to the country against $-0.30$, yet the pardoned leader settles. Kindness improves decisions only up to $K_m = -0.2$. Beyond that, one error replaces the other.

</details>

## Connections

- **Backward:** [4.1](04-01-civil-war-as-bargaining-with-the-state.md)'s [minority](../reference.md#minority-commitment-problem) feared a shift in power that was coming anyway; here the treaty itself orders the shift, and all the way to zero. Both are [1.4](01-04-power-shifts-and-preventive-war.md)'s [threshold on a shift in power](../reference.md#power-shift-threshold) inside one country.
- **Forward:** [4.3](04-03-peace-between-armed-sides-power-sharing-and-spoilers.md) removes the guarantor and lets the rebels keep some arms, so that the balance itself has to hold the peace. [4.4](04-04-terrorism-as-costly-signalling.md) turns to those who attack a peace in order to make it look worthless. Whether an outsider keeps a costly promise is also the question of [5.5](05-05-alliances-credibility-entrapment-and-abandonment.md).
- **Sideways:** [`institutions-and-development` 1.3](../../institutions-and-development/lessons/01-03-the-commitment-problem.md) has the general form (a promise needs someone who can stop you, or something you would lose), and [3.2](../../institutions-and-development/lessons/03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md) the version in which the threat survives the deal. [`international-relations` 4.2](../../international-relations/lessons/04-02-the-law-of-force.md) owns the law of consent and of Council authorization, and [5.1](../../international-relations/lessons/05-01-why-states-build-international-organizations-the-un.md) peacekeeping as an institution. The worry about who gets a guarantor is [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md)'s; [2.4](02-04-deterrence-and-selection-effects.md) meets a [selection effect](../reference.md#selection-effect-in-crises) that a model predicts. [`comparative-politics` 5.3](../../comparative-politics/lessons/05-03-explaining-ethnic-conflict.md) describes the conflicts behind many such settlements, and left to this course the question of when one survives disarmament. An ancient case, the failed disarmament of Caesar and Pompey, is in [`roman-republic` 7.1](../../roman-republic/lessons/07-01-the-rubicon.md). What happened when a defeated side got its power back within a year is told in [`american-civil-war` 7.2](../../american-civil-war/lessons/07-02-johnson.md).
