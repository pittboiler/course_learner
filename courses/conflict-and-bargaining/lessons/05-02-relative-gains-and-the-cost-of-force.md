# Conflict and Bargaining · Lesson 5.2: Relative gains and the cost of force

> ⏱ ~15 min · Module 5: Security, arming, alliances and coercion · Builds on: [5.1](05-01-the-security-dilemma-formally-trust-and-reassurance.md), [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md), [1.4](01-04-power-shifts-and-preventive-war.md), [`international-relations` 3.1](../../international-relations/lessons/03-01-liberal-institutionalism.md) · Unlocks: [5.4](05-04-arming-under-the-shadow-of-a-bargain.md), [6.4](06-04-trade-agreements-as-repeated-games.md), [6.6](06-06-interdependence-and-conflict.md)

## Why this matters

Ghesparra and Sulvandis, two invented neighbours, have a canal treaty ready to sign. It would make Sulvandis richer, and Ghesparra richer by three times as much. Before the vote, Sulvandis's cabinet asks one question: what could Ghesparra take from us in ten years that it cannot take today? If the answer is large enough, a government that does not care in the least who is ahead will turn the money down.

## The idea

[`international-relations` 3.1](../../international-relations/lessons/03-01-liberal-institutionalism.md) told this as a debate. Institutionalists say a state asks only whether a deal helps it ([absolute gains](../../international-relations/reference.md#absolute-gains)). Joseph Grieco ("Anarchy and the Limits of Cooperation", 1988) replied that it also minds the gap between its partner's gain and its own ([relative gains](../../international-relations/reference.md#relative-gains)), and put that concern into the state's utility. Robert Powell (1991) moved it somewhere else: the gap matters when force is a live option. This lesson solves Powell's point.

The mechanism fits in a paragraph. A deal pays twice: now, in money, and later, in strength, because the partner that gained more is harder to resist when the next dispute comes up. If war is so costly that no edge would make it worth fighting, the second payment is worth nothing, and the gap is bookkeeping. If war is cheap, the side that gained less will have to buy off a stronger neighbour, and it sets that bill against its own gain. So a state that wants only its own gains *acts* as if it minded the gap, exactly when force is cheap enough to be used.

Nobody here is hiding anything. In [5.1](05-01-the-security-dilemma-formally-trust-and-reassurance.md) power stood still and motives were unknown; here motives are known and power moves.

## The model

This is a teaching version, after Powell's "Absolute and Relative Gains in International Relations Theory" (*American Political Science Review*, 1991). In his model states want only absolute gains, yet act as if relative gains mattered when force is cheap enough to be a real option. The numbers and thresholds are ours.

**Players and timing.** *Period 1.* A deal is worth $g_A$ to A and $g_B$ to B, with $g_A > g_B > 0$. It happens only if both sign, and a state signs when indifferent. *Period 2.* The two also share a stake worth 1, so far split half and half; gains are measured in units of it. B may offer A a larger share. A takes the offer (also when indifferent), keeps the half, or fights, and it fights only if that is strictly better. Both know everything, and the two periods count equally. (In this lesson $g$ is a gain, not Module 4's enforcement probability.)

**Payoffs.** War gives the winner the whole stake and costs the sides $c_A$ and $c_B$. Without the deal the odds are even. With it, the gap in gains becomes a military edge, and A wins with probability

$$p = \tfrac12 + m\,(g_A - g_B) \le 1,$$

where $m > 0$ is the [conversion rate](../reference.md#conversion-rate-of-gains): how much winning chance one unit of extra gain buys. (It is $m$, not $k$, because $k$ is Grieco's sensitivity in `international-relations` 3.1, and we are about to compare the two.)

**Solve period 2 first.** Without the deal, war is worth $\tfrac12 - c_A$ to A, less than the half it holds. A has no threat, and nothing changes. With the deal, A would rather fight than keep the half if and only if

$$p - c_A > \tfrac12 \iff m\,(g_A - g_B) > c_A .$$

In the terms of 1.1, the [bargaining range](../reference.md#bargaining-range) $[p - c_A,\ p + c_B]$ slides up by $m(g_A - g_B)$, and the half falls off its lower end once the slide exceeds $c_A$. B must then raise A's share. The smallest share A accepts is $p - c_A$. That leaves B $1 - p + c_A$, better than the $1 - p - c_B$ it would get from war, so B pays, and gives up $m(g_A - g_B) - c_A$ of its half. No war is fought in either period. What the deal brings is a worse peace.

**Then period 1.** A gains now and never loses later, so it signs. B sets $g_B$ against what it will give up.

**Result ([relative gains](../reference.md#relative-gains), derived).** B's net gain from signing is

$$N = g_B - \max\{0,\ m(g_A - g_B) - c_A\},$$

so B refuses if and only if $c_A$ is below the [refusal threshold](../reference.md#refusal-threshold) $m(g_A - g_B) - g_B$. *In words:* a deal that enriches both is refused when the richer partner could cheaply turn its extra gain into a threat worth more than the smaller partner's own gain.

**Three regions.** Read them along $c_A$, the cost of force to the side that gains more.

- *Refuse:* $c_A < m(g_A - g_B) - g_B$.
- *Sign at a discount:* from there up to $m(g_A - g_B)$. B signs, but the gap lowers what the deal is worth to it.
- *Only absolute gains:* $c_A \ge m(g_A - g_B)$. In this [absolute-gains region](../reference.md#absolute-gains-region) $N = g_B$, and the partner's gain is irrelevant.

**Grieco's sensitivity, derived.** While the threat is live,

$$N = g_B - m\,(g_A - g_B) + c_A .$$

Set it beside a utility of Grieco's form in 3.1's letters, $U = V - k(W - V)$, with $V = g_B$ and $W = g_A$. The gap enters in the same way, with [sensitivity $k = m$](../reference.md#grieco-sensitivity-derived), after an allowance of $c_A$ that does not depend on the deal. Someone who watched B's choices would infer a state that dislikes being behind. Raise $c_A$ to $m(g_A - g_B)$, and the same observer would infer a state that does not care. B wants the same thing in both cases. *The [constraint moved, not the preference](../reference.md#constraint-not-preference).*

Grieco's sensitivity can also differ from one partner to another. But in his later book (*Cooperation among Nations*, 1990) it stays above zero in nearly all of a state's cooperative relationships, usually even with allies. Powell's falls to zero where force is no option.

**Comparative statics.** The refusal region grows as gains turn into strength faster (larger $m$), as the gap widens and as $g_B$ shrinks; cheap force puts B inside it. Two less obvious facts:

- *Sweetening the deal for A alone can kill it*, since it widens the gap and adds nothing to $g_B$. But if $g_A/g_B \le 1 + 1/m$, B signs however cheap force is.
- *$c_B$ appears nowhere.* While B makes the offer, what matters is what war costs the *stronger* side.

**Beside 1.4.** There the shift in power came from outside, and the declining side could stop it only by fighting: [preventive war](../reference.md#preventive-war). Here the shift comes with a signature line, and the side that would decline does not sign. The root is the same. A cannot bind itself not to use its new edge; if it could, every deal with $g_B > 0$ would go through.

**Two neighbours.** Duncan Snidal ("Relative Gains and the Pattern of International Cooperation", *APSR*, 1991) finds that relative-gains seeking impedes cooperation between two states, much less if the underlying game is not a prisoner's dilemma, and less still among more than two. Robert Keohane and Lisa Martin's answer, that institutions can publish how gains are split, is in `international-relations` 3.1.

**Where the model runs out.** Three assumptions do the work.

- *Who makes the later offer.* If A demands instead, B's loss becomes $m(g_A - g_B) + c_B$ (up to its whole half) whenever the threat is live. The threshold $c_A = m(g_A - g_B)$ survives; the size of the loss does not (Example 2).
- *How gains become force.* The model assumes $m$ and does not explain it. Any claim about relative gains in a real case owes an answer: would these profits buy arms, and how fast?
- *Force is the only reason to mind a gap.* In a 1993 exchange in the *APSR* ("The Relative-Gains Problem for International Cooperation"), Grieco called Powell's model constructive but said it leaves out other important sources of sensitivity to relative gains; Powell's reply weighed what different assumptions about preferences and constraints are good for. Helen Milner (*Interests, Institutions, and Information*, 1997) argues that domestic politics shapes cooperation more than relative gains do ([6.3](06-03-two-level-games.md)).

The model also takes the gap as fixed, although a refusal throws away a joint gain. P2 asks when a side payment can save it.

## Picture

![Sulvandis's net gain from the canal deal, up, against the cost of force to Ghesparra, across, from 0 to 0.5. A solid line starts at minus 0.18, rises with slope one, crosses zero at a cost of 0.18 and turns flat at 0.12 from a cost of 0.30. The three stretches are shaded and named refuse, sign at a discount, and only absolute gains. A dashed line for the case where Ghesparra makes the demand sits at minus 0.28 up to a cost of 0.30 and then jumps to 0.12.](assets/05-02-fig1.svg)

Solid, Sulvandis makes the later offer (Example 1, which names the regions); dashed, Ghesparra makes a demand (Example 2). Both reach the full 0.12 at the same cost of force, 0.30.

## Worked examples

**Example 1 (clean): the canal.** The deal gives Ghesparra (A) 0.36 and Sulvandis (B) 0.12, and $m = 1.25$. So the gap is 0.24, it buys $1.25 \times 0.24 = 0.30$ of winning chance, and $p = 0.80$. The thresholds are $0.30 - 0.12 = 0.18$ and $0.30$.

- *$c_A = 0.10$.* War would be worth 0.70 to Ghesparra, so Sulvandis would have to raise its share from 0.50 to 0.70. It gives up 0.20 to gain 0.12: net $-0.08$. It refuses.
- *$c_A = 0.25$.* War is worth 0.55, so Sulvandis gives up 0.05: net $+0.07$. It signs, but the deal is worth 0.07 to it, not 0.12.
- *$c_A = 0.35$.* War is worth 0.45, less than the half Ghesparra holds. There is no threat, and the net gain is the full 0.12.

The treaty, the gap and Sulvandis's wishes are the same all three times. Only the cost of force to Ghesparra changes.

**Example 2 (hard): change who asks.** Same deal, with $c_B = 0.10$. In period 2 Ghesparra now makes one demand. Sulvandis accepts (also when indifferent) or refuses; if refused, Ghesparra fights only when that strictly beats keeping the half.

If $c_A < 0.30$, the fight is a real prospect, and it would leave Sulvandis $1 - 0.80 - 0.10 = 0.10$. So Sulvandis accepts any demand that leaves it 0.10, and Ghesparra demands $p + c_B = 0.90$. Sulvandis loses 0.40 of its half *whatever* $c_A$ is below 0.30: net $0.12 - 0.40 = -0.28$. At $c_A = 0.25$ it now refuses the treaty it signed in Example 1. At $c_A = 0.35$ Ghesparra would not fight over a refusal, Sulvandis keeps its half, and the net gain is 0.12 again.

So "is force cheap enough for the gap to matter?" has one answer in both versions, 0.30. "How much does the gap cost me?" does not: between 0.18 and 0.30 the decision itself flips. There the model stops. It does not say who will hold the pen, and nothing in the treaty tells Sulvandis either.

## Watch out

- **You might think** a state that refuses because its partner gains more must [dislike being behind](../reference.md#pitfall-relative-gains-as-taste), but actually nothing in B's payoff mentions A's gain. B minds what the gap can later be used for.
- **You might think** force played no part, since no war occurs, but actually the deal dies of what force *could* do. Where fighting is too costly, the same deal is signed.
- **You might think** this is about weak states facing strong ones, but actually it is about a *shift* in power, not an imbalance. A deal that pays both sides equally moves nothing in this model.
- **You might think** what matters is how destructive war would be overall, but actually it is what war costs the side that gains more. B's own cost either drops out (B offers) or adds to its loss (A demands).

## One-liner

> A state that cares only about its own gains still counts its partner's when the difference can be cheaply turned into force: what changes is the constraint, not the taste.

## Problems

**Rules for all three (the lesson's game).** A deal pays $g_A$ to A and $g_B$ to B and needs both signatures; a state signs when indifferent. Then a stake worth 1, split half and half, comes up again. A would win a war for it with probability $\tfrac12$ without the deal and $\tfrac12 + m(g_A - g_B)$ with it; the winner takes the stake, and war costs A $c_A$ and B $c_B > 0$. B may offer A a larger share. A takes it (also when indifferent), keeps the half, or fights, and it fights only if that is strictly better. There are no secrets and no discounting.

**P1 (🟢)** *(Formal.)* Let $g_A = 0.20$, $g_B = 0.08$ and $m = 2$.

(a) Find A's chance of winning if the deal is signed.

(b) Find B's net gain from signing, and its decision, at $c_A = 0.10$, $0.20$ and $0.30$.

(c) Name the region each time.

**P2 (🟡)** *(Formal (a)–(b) · Exegetical (c).)* Let $g_A = 0.40$, $g_B = 0.10$, $m = 1$ and $c_A = 0.05$.

(a) Show that B refuses.

(b) A can hand B a payment $t$ at the moment of signing, so that the gains become $0.40 - t$ and $0.10 + t$. Find the smallest $t$ at which B signs, and check that A still prefers this to no deal.

(c) A offers instead to pay B 0.20 *after* period 2 is over. Would that be enough if B were sure of getting it? Why does B refuse all the same? Say whether its obstacle is a dislike of being behind, and name the mechanism from Module 1. 70 words or fewer.

**P3 (🔴)** *(Formal (a)–(b) · Exegetical (c).)* A joint gain $G > 0$ is to be divided: B gets $sG$ and A gets $(1-s)G$, with $0 \le s \le \tfrac12$. (Take $mG \le \tfrac12$, so that A's chance of winning never passes 1.)

(a) Show that B signs if and only if $s \ge \dfrac{m - c_A/G}{1 + 2m}$ (so any split will do when the right-hand side is zero or negative).

(b) Let $G = 0.2$ and $m = 2$. Find the smallest share B accepts at $c_A = 0.1$ and at $c_A = 0.2$. From what $c_A$ does B accept any split?

(c) Find the crux. Belindrez, an invented foreign minister, writes: "States hate to see a partner pull ahead. That is simply what states are like." A state has just turned down a lopsided deal with a neighbour that could cheaply go to war with it. Why does this refusal not decide between Belindrez and Powell? State the crux between them in one sentence, and name one observation that would move it, saying which way. 100 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) The gap is $0.12$, so $p = 0.5 + 2 \times 0.12 = 0.74$.

(b) The edge is worth $m(g_A - g_B) = 0.24$, so B gives up $\max\{0,\ 0.24 - c_A\}$ later.

- $c_A = 0.10$: it gives up $0.14$; net $0.08 - 0.14 = -0.06$. Refuse.
- $c_A = 0.20$: it gives up $0.04$; net $0.08 - 0.04 = +0.04$. Sign.
- $c_A = 0.30$: war would be worth $0.74 - 0.30 = 0.44 < 0.5$ to A, so there is no threat; net $+0.08$. Sign.

(c) The thresholds are $0.24 - 0.08 = 0.16$ and $0.24$. So: *refuse*; *sign at a discount*; *only absolute gains*.

**Must hit, strict:**

- B offers A just its war payoff, $p - c_A$, and nothing extra when that is at most one half.

- The loss is what B gives up out of the half it already holds.

**Wrong turns:** Letting the later loss go negative at $c_A = 0.30$ and crediting B with $0.08 + 0.06 = 0.14$: a stronger partner that will not fight leaves B its half, no more. Counting a war cost for B: no war is fought.

---

**P2** *(Formal (a)–(b) · Exegetical (c))*

(a) The gap is $0.30$, so $p = 0.80$ and war is worth $0.75$ to A. B would have to raise A's share from $0.50$ to $0.75$. Its net gain is $0.10 - 0.25 = -0.15 < 0$, so it refuses. (Threshold: $0.30 - 0.10 = 0.20 > 0.05$.)

(b) A payment $t$ raises B's gain by $t$ and closes the gap by $2t$. While the threat is live, B signs if and only if

$$0.10 + t \ \ge\ (0.30 - 2t) - 0.05 \iff 3t \ge 0.15 \iff t \ge 0.05 .$$

*Check that the threat is still live at $t = 0.05$:* the gap is $0.35 - 0.15 = 0.20 > 0.05$. Yes.

*A's side:* it keeps $0.40 - 0.05 = 0.35$ now. Later $p = 0.70$, so B raises its share to $0.65$, a gain of $0.15$. In all A is $0.50$ better off than with no deal, so it pays.

**Must hit, strict (b):**

- The payment works twice: it [adds to B's gain and shrinks the gap](../reference.md#side-payments-and-the-gap), by twice its own size.

- A's gain is checked against no deal, not against the deal B refuses.

**Must hit, strict (c):**

- It would be enough if kept: $-0.15 + 0.20 = +0.05$.

- After period 2 nothing remains for A to lose, so A will not pay, and B knows it.

- The obstacle is not a dislike of being behind: with the payment guaranteed B would sign, although the gap in gains when period 2 is played would still be $0.30$. It is a [commitment problem](../../institutions-and-development/reference.md#commitment-problem), as in 1.4: a promise that falls due when the promiser holds the power.

**Wrong turns:** (b) Solving $0.10 + t = 0.25$ and getting $0.15$: that forgets that the payment also weakens A's later threat. (c) Calling the offer too small; or calling A dishonest, when the point is that keeping the promise will not be in its interest.

**Model answer (c):** Yes: B would end $0.05$ ahead. But after period 2 A has no reason left to pay, and B can see that now. So B counts the promise as nothing and refuses. This is not a dislike of being behind, since B would sign if the payment were guaranteed, with the gap at $0.30$ all the same. It is 1.4's commitment problem: A cannot bind its later, stronger self.

---

**P3** *(Formal (a)–(b) · Exegetical (c))*

(a) The gap is $(1-s)G - sG = (1-2s)G \ge 0$. B's net gain is

$$N = sG - \max\{0,\ m(1-2s)G - c_A\} .$$

Since $sG \ge 0$, $N \ge 0$ if and only if $sG \ge m(1-2s)G - c_A$ (when the right side is negative, both hold). Divide by $G$ and collect the terms in $s$:

$$s(1 + 2m) \ge m - \frac{c_A}{G} .$$

Divide by $1 + 2m > 0$. If $m \le c_A/G$, every $s \ge 0$ passes.

(b) At $c_A = 0.1$: $(2 - 0.5)/5 = 0.30$. Check: gains $0.14$ and $0.06$, gap $0.08$, $p = 0.66$; B gives up $0.16 - 0.10 = 0.06$ and nets exactly 0. At $c_A = 0.2$: $(2 - 1)/5 = 0.20$. Any split is accepted once $c_A \ge mG = 0.4$.

**Must hit, strict (c):**

- Why it does not decide: both predict it. Belindrez's state refuses because it dislikes the gap, Powell's because the neighbour could cheaply use the gap; while the threat is live, B's choices look like a taste with sensitivity $m$.

- The crux: whether sensitivity to a partner's larger gain is part of what states want, or a product of their situation that disappears where force is no option.

- An observation where the two part, with its direction. For Belindrez: lopsided deals refused over the gap between states for which fighting has become far too costly. For Powell: the same pair refusing such deals while force is cheap and accepting them once it is dear.

**Wrong turns:** Saying that Powell's states want relative gains; he derives the concern. Offering more refusals between armed rivals as evidence, which is where both accounts agree. Announcing which of them is right.

**Accept:** a reply in Belindrez's favour that gaps matter for reasons other than force, provided it is stated as something evidence could show.

**Model answer (c), one of several:** Both expect this refusal: Belindrez because states dislike gaps, Powell because this neighbour could cheaply turn its extra gain into a threat. The crux is whether sensitivity to gaps belongs to what states want, or comes from their situation and vanishes where force is no option. So look where war has become far too costly for both sides. If states there still refuse deals because a partner gains more, that favours Belindrez. If a pair that refused lopsided deals starts to sign them as war becomes dearer, that favours Powell.

</details>

## Flashback

**From Lesson [4.5](04-05-provocation-recruits-and-extremism.md) (Provocation, recruits and extremism):** *(Formal (a)–(b) · Exegetical (c).)* The state of invented Tormoria and an extremist group dispute a stake worth 1 to each. Today the group would win a fight for it with probability 0.1. Fighting costs the state 0.1 and the group 0.2. The group can take the best deal open to it at today's balance, or use violence. The state answers violence harshly with probability $h$; a harsh answer radicalizes moderates and lifts the group's chance to 0.5. Otherwise that chance stays at 0.1. All this is known.

(a) Find the best deal the group could get today. Would violence beat it if a harsh answer were certain?

(b) For which $h$ does violence beat it?

(c) A columnist: "[1] The group is rational, so its aims must be reasonable. [2] And a rational group must hope for a mild answer." One line each: what is wrong?

<details>
<summary>Solution</summary>

(a) At today's balance a fight is worth $1 - 0.1 - 0.1 = 0.8$ to the state, so it would concede at most $0.2$, which is $p_1 + c_T$.

With a harsh answer certain, violence is worth $0.5 - 0.2 = 0.3 > 0.2$. It pays. This is the lesson's condition for [rational extremism](../reference.md#rational-extremism): $0.5 > 0.1 + 0.1 + 0.2$.

(b) Violence is worth $0.5h + 0.1(1-h) - 0.2 = 0.4h - 0.1$. That beats $0.2$ if and only if

$$h > \frac{0.3}{0.4} = \frac34 .$$

In general the threshold is $\frac{c_T + c_E}{p_2 - p_1}$: the costs of the violence over the shift in power it is meant to bring.

**Must hit, strict (a)–(b):**

- Violence is compared with the best *deal*, $0.2$, not with the group's chance of winning today, $0.1$, or with nothing.

- The group pays its own cost whichever way the state answers.

**Must hit, strict (c):**

- [1] "Rational" says that the means fit the ends, given the beliefs. It says nothing about whether the ends are reasonable or the means permitted.

- [2] The harsh answer is what the violence is for. After a mild one the group has paid $0.2$ for an unchanged balance.

**Wrong turns:** using $h > 0$ as the test because a harsh answer "helps"; reading (b) as advice to a real government, or as a finding about one. It describes incentives inside a model.

**Model answer (c):** [1] confuses fitting means to ends with having good ends. [2] has it backwards: only a harsh answer shifts the balance, and unless one is likely enough ($h > \frac34$) the group does better to take the deal.

</details>

## Connections

- **Backward:** [1.4](01-04-power-shifts-and-preventive-war.md) had a declining state that fights when the coming fall passes its [power-shift threshold](../reference.md#power-shift-threshold); here the state that would decline can veto the shift, and does so without a war. [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md)'s range did the work in period 2. [5.1](05-01-the-security-dilemma-formally-trust-and-reassurance.md) stopped cooperation with doubt about motives; this lesson stops it with none.
- **Forward:** [5.4](05-04-arming-under-the-shadow-of-a-bargain.md) lets states buy their odds of winning, one way to look inside $m$. [6.4](06-04-trade-agreements-as-repeated-games.md) sets the gap aside and asks how a trade deal is enforced. [6.6](06-06-interdependence-and-conflict.md) adds what this lesson leaves out: trade can raise the [opportunity cost of war](../reference.md#opportunity-cost-of-war), so a deal that opens a gap may also raise $c_A$ and push the pair towards the region where the gap stops counting.
- **Sideways:** the prose debate, with Keohane, Grieco and Mearsheimer at full strength, is [`international-relations` 3.1](../../international-relations/lessons/03-01-liberal-institutionalism.md). The promise A cannot make is [`institutions-and-development` 1.3](../../institutions-and-development/lessons/01-03-the-commitment-problem.md)'s, between states instead of between a ruler and his investors. Inferring a state's wants from its choices, when a changed constraint would produce the same choices, is an identification problem ([`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md)).
