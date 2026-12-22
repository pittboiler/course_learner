# Conflict and Bargaining · Lesson 5.1: The security dilemma formally: trust and reassurance

> ⏱ ~15 min · Module 5: Security, arming, alliances and coercion · Builds on: [1.2](01-02-private-information-and-the-risk-return-trade-off.md), [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md), [`international-relations` 2.4](../../international-relations/lessons/02-04-the-security-dilemma.md), [`game-theory-refresher` 1.2](../../game-theory-refresher/lessons/01-02-nash-equilibrium.md), [`prob-stat-refresher` 1.2](../../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md) · Unlocks: [5.2](05-02-relative-gains-and-the-cost-of-force.md), [5.3](05-03-arms-races-the-richardson-model.md), [5.4](05-04-arming-under-the-shadow-of-a-bargain.md)

## Why this matters

Two invented states, Gedrune and Sturmavel, share a disputed frontier. Neither government wants the other's land. Each thinks it as likely as not that the other does, so each raises new divisions, and each takes the other's as a reason to raise more. Ask either cabinet why, and it says: we cannot be sure of them. How sure would be sure enough? And could either side do anything that would make the other surer?

## The idea

[`international-relations` 2.4](../../international-relations/lessons/02-04-the-security-dilemma.md) told the [security dilemma](../../international-relations/reference.md#security-dilemma) as two rival stories. In the [spiral model](../../international-relations/reference.md#spiral-model) the other side is probably a frightened state like us, so restraint calms it. In the [deterrence model](../../international-relations/reference.md#deterrence-model) it is probably out for gain, so restraint invites it in. They divide over the other side's aims, which nobody can observe.

So put a probability on them. The two stories become [one game with two values of one number](../reference.md#spiral-and-deterrence-as-priors), the chance that the other side wants only security. Following Andrew Kydd, call that number [trust](../reference.md#trust-as-a-belief). It is a belief, not a warm feeling.

Two questions then have exact answers. How much trust makes restraint a state's best choice? And when trust falls short, can a deed supply the rest? It can, if a state with worse aims would not have copied it. That is [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md)'s logic pointed the other way: there a state paid to show it would fight, and here it takes a risk to show it would rather not.

## The model

This is a teaching version in the spirit of Kydd's work ("Game Theory and the Spiral Model", *World Politics*, 1997; "Trust, Reassurance, and Cooperation", *International Organization*, 2000; *Trust and Mistrust in International Relations*, 2005). The payoffs, the threshold and the step sizes are ours.

**Players and timing.** Two states choose at the same moment: *Restrain* or *Arm*. A state that is indifferent keeps to the plan being tested.

**Information.** Each state is a [security seeker or a predator](../reference.md#security-seeker-and-predator): a seeker with probability $q$, a predator with probability $1-q$, drawn independently. Each knows its own type and, about the other, only $q$. The names stand for payoffs, not for real states.

**Payoffs.** Write $R$ for mutual restraint, $T$ for arming against a restrainer, $P$ for mutual arming, $S$ for restraining against an armer. (`international-relations` 2.4's matrix held ranks. These are amounts, because we will average them.)

- *Seeker:* $R > T \ge P > S$. It likes mutual restraint best, but if the other arms it wants to be armed.
- *Predator* (primes): $T' > R' > P' > S'$. It does better by arming whatever the other does.

Two seekers who recognized each other would be playing the stag hunt ([the canonical 2×2 zoo](../../game-theory-refresher/reference.md#the-canonical-22-zoo)). A seeker facing a predator is not.

**One round.** Predators arm. If other seekers restrain, a seeker gets $qR + (1-q)S$ from restraint and $qT + (1-q)P$ from arming. Compare the two:

**Result 1 ([minimum trust](../reference.md#minimum-trust-threshold)).** There is an equilibrium in which seekers restrain if and only if

$$q \ \ge\ q^* = \frac{P-S}{(P-S)+(R-T)} .$$

*In words:* the worse it is to be caught disarmed, and the less a seeker prefers mutual restraint to an edge, the more trust restraint needs.

Everyone arming is an equilibrium too, at every $q$: if nobody else restrains, restraint earns $S$ for certain. Enough trust makes restraint possible, not guaranteed. Above $q^*$ a seeker can act as a spiral reader advises; below it a seeker arms, as a deterrence reader advises, even against another seeker.

**Comparative statics.** $q^*$ rises as $S$ falls, and falls as $R$ rises. A low $S$ is how offence having the advantage, in Robert Jervis's sense, enters here ([four worlds](../../international-relations/reference.md#four-worlds-of-the-security-dilemma)): a state caught unarmed loses fast. Where defence is easy, $S$ is higher and less trust will do, though nobody's aims have changed.

**[The spiral as updating](../reference.md#spiral-as-updating).** Trust moves. Seekers sometimes arm too, out of fright or because a budget cycle says so. Say that in any year a seeker arms with probability $u$ and a predator with probability $w > u$, independently from year to year given its type. By [Bayes' rule in odds form](../../philosophical-method/reference.md#the-odds-rule), each armed year multiplies the odds of "seeker", $q/(1-q)$, by $u/w$. Take $q = 0.8$, $u = 0.5$, $w = 1$. The odds go from 4 to 2 to 1, so trust falls from 0.8 to 2/3 to 1/2. If $q^* = 0.6$, two armed years stop a seeker restraining, and both states may be seekers. This is a spiral with no error of reasoning in it, as Kydd's 1997 article argued spirals can be: each side reads correctly an act that a frightened state would also have produced. A deterrence reader of the same build-up uses the same rule with a lower $q$, or a smaller $u/w$.

**Two steps.** Now suppose trust is too low, $q < q^*$. Split the stakes: a share $\alpha$ of everything is played first, both see what was done, and then the remaining $1-\alpha$ is played. Test this plan. In step one seekers restrain and predators arm. In step two predators arm again, and seekers restrain only if both sides did so in step one. If the plan holds, step one reveals each side's type. Two comparisons decide.

*The seeker must dare.* Against a seeker, restraint beats arming by $R - P$, less the quick gain $\alpha(T-P)$ it passes up. Against a predator it loses $\alpha(P-S)$. So a seeker restrains if and only if

$$q\,[\,(R-P) - \alpha(T-P)\,] \ \ge\ (1-q)\,\alpha\,(P-S) .$$

*The predator must not fake.* A predator that copies the step can exploit the trust it wins. Against a seeker that gains it $(1-\alpha)(T'-P')$ later and costs it $\alpha(T'-R')$ now; against a predator it costs $\alpha(P'-S')$. So a predator shows itself if and only if

$$q\,(1-\alpha)(T'-P') \ \le\ \alpha\,[\,q(T'-R') + (1-q)(P'-S')\,] .$$

**Result 2 (the [reassurance window](../reference.md#reassurance-window)).** The plan is an equilibrium if and only if $\alpha_{\min} \le \alpha \le \alpha_{\max}$, where

$$\alpha_{\max} = \frac{q(R-P)}{(1-q)(P-S)+q(T-P)}, \qquad \alpha_{\min} = \frac{q(T'-P')}{q(T'-P')+q(T'-R')+(1-q)(P'-S')}$$

and $\alpha_{\max}$ is read as 1 if the formula exceeds 1. *In words:* a step reassures when it is big enough that a predator would rather take what it can now, and small enough that a seeker can survive being wrong. (Everyone arming throughout is still an equilibrium too.)

That is [costly reassurance](../reference.md#costly-reassurance), stated in [`international-relations`](../../international-relations/reference.md#costly-reassurance) and solved here. (*Reassurance* is an act. That course's [assurance game](../../international-relations/reference.md#assurance-game) is a payoff structure.) At $q = q^*$, $\alpha_{\max}$ reaches 1: above the threshold no first step is needed.

**When does some step work?** Cross-multiply $\alpha_{\max} \ge \alpha_{\min}$. The condition is linear in $q$ and always holds at $q = 1$, so it holds at every level of trust if and only if it holds as $q \to 0$:

$$\frac{R-P}{P-S} \ \ge\ \frac{T'-P'}{P'-S'} .$$

Each side is a hope divided by a risk: what the state could gain over mutual arming, per unit it loses if exploited. *In words:* some step works at any level of trust if the seeker is at least as willing to run a risk for cooperation as the predator is for a later exploitation. If not, a step works only above some minimum $q$. Kydd's 2000 result carries the same kind of *if*: costly signals can reassure if the trustworthy are more willing than the untrustworthy to run risks for mutual cooperation.

**Where the model runs out.** The assumption doing the work is that types are fixed and power does not move. Restraint shows what you want today, not what you will want once stronger. If a step also shifts tomorrow's balance, trust in today's type is not enough, and the problem is [1.4](01-04-power-shifts-and-preventive-war.md)'s [power shift](../reference.md#power-shift-threshold). The model also gives all seekers the same payoffs. Where the taste for arming varies privately, a small chance of a state that arms whatever happens can unravel restraint altogether (Sandeep Baliga and Tomas Sjöström, "Arms Races and Negotiations", 2004). They find that talk can repair this; Avidit Acharya and Kristopher Ramsay ("The Calculus of the Security Dilemma", 2013) find many situations where it does not.

Kydd's own case is Mikhail Gorbachev's concessions at the end of the Cold War. One large step came at the UN on 7 December 1988: a cut of 500,000 men within two years, announced unilaterally, with Soviet forces in East Germany, Czechoslovakia and Hungary to lose 50,000 men and 5,000 tanks. The model says what to ask (would a state planning an attack have done this?) and does not settle Gorbachev's motives. Nor is Kydd's a story of needless fear: the 2005 book argues that much Cold War mistrust was warranted.

## Picture

![Trust q across, size of the first step alpha up. A shaded window lies between two curves rising from zero: above it a seeker does not dare, below it a predator would fake. A dashed curve, for a predator with little to lose, passes above the window when trust is below one third. A vertical line marks trust 0.6.](assets/05-01-fig1.svg)

*Lower trust calls for a smaller step, and against a predator with little to lose (dashed) no step works below $q = 1/3$.*

## Worked examples

**Example 1 (clean): Gedrune and Sturmavel.** Payoffs $(R, T, P, S)$ are $(8, 6, 3, 0)$ for a seeker and $(6, 8, 3, 0)$ for a predator, and $q = 0.5$.

*One round.* $q^* = \frac{3}{3+2} = 0.6 > 0.5$. Check: restraint pays $0.5 \times 8 + 0 = 4$, arming $0.5 \times 6 + 0.5 \times 3 = 4.5$. Even seekers arm.

*Two steps.* $\alpha_{\max} = \frac{0.5 \times 5}{0.5 \times 3 + 0.5 \times 3} = \frac56$ and $\alpha_{\min} = \frac{2.5}{2.5 + 1 + 1.5} = \frac12$. Try three steps, each state expecting the other to follow the plan:

| Step $\alpha$ | Seeker: restrain, arm | Predator: fake, arm | Verdict |
|---|---|---|---|
| 0.3 | 5.05, 3.45 | 4.75, 3.75 | too small: a predator fakes it |
| 0.6 | 4.60, 3.90 | 4.00, 4.50 | reassures |
| 0.9 | 4.15, 4.35 | 3.25, 5.25 | too big: a seeker does not dare |

The first entry in the middle row is $0.6 \times 4$ from step one plus $0.4 \times (0.5 \times 8 + 0.5 \times 3)$ from step two. At 50 percent trust neither state restrains all at once, yet two seekers get there by staking three fifths first.

**Example 2 (hard): a predator with little to lose.** Same seeker, but the predator is dug in: being exploited gives it $S' = 2$, not 0. The ratios are now $5/3$ for the seeker and $5/1 = 5$ for the predator, so the condition fails and some levels of trust have no window. Here $\alpha_{\min} = \frac{5q}{1+6q}$ and $\alpha_{\max} = \frac{5q}{3}$, which cross at $q = 1/3$.

- *At $q = 1/2$* the window is $[5/8,\ 5/6]$: narrower, but open.
- *At $q = 1/4$* a step must be at least $1/2$ to be believed and at most $5/12$ to be dared. No step is both.

So Gedrune and Sturmavel may both be seekers and still be unable to show it by restraint. What blocks them is the predator each still fears, who is safer than they are. Give the seeker the same shelter, $S = 2$, and the window at $q = 1/4$ reopens, to $[1/2,\ 5/6]$. **Where it stops:** the model says this kind of signal fails, not that nothing could work. A treaty with inspectors would be a different game.

## Watch out

- **You might think any friendly gesture builds trust, but actually** [a step both types would take](../reference.md#pitfall-token-gestures) teaches nothing. It is [cheap talk](../reference.md#cheap-talk-in-a-crisis) in another form.
- **You might think a bigger concession always reassures better, but actually** past $\alpha_{\max}$ a seeker will not risk it, and *less* trust calls for a smaller step.
- **You might think a failure to reassure exposes a predator, but actually** two seekers can fail (Example 2).
- **You might think better defences always build trust, but actually** it matters whom they shelter. A predator that is safe when exploited can fake cheaply.

## One-liner

> Restraint needs a minimum of trust, and a first step can supply what is missing only if it is too costly for a predator to copy and not too dangerous for a security seeker to risk.

## Problems

**P1 (🟢)** *(Formal (a)–(b) · Exegetical (c).)* A security seeker gets 9 from mutual restraint, 6 if it arms against a restrainer, 2 if both arm, and −5 if it restrains while the other arms. The other state is also a seeker with probability $q = 0.6$; otherwise it is a predator, which always arms. Both choose at once, one time only, and our seeker expects a fellow seeker to restrain.

(a) Find $q^*$. Then compare the payoffs from restraint and from arming, and say what our seeker does.

(b) Both states now fortify the passes between them, so that being caught unarmed costs far less: −5 becomes 0. Nothing else changes. Redo (a).

(c) One sentence: which of Jervis's two variables ([`international-relations` 2.4](../../international-relations/lessons/02-04-the-security-dilemma.md)) moved between (a) and (b), and did trust move?

**P2 (🟡)** *(Formal (a)–(b) · Exegetical (c): Diagnose.)* Sturmavel believes with probability 0.9 that Gedrune is a security seeker. In any year a seeker arms with probability 0.4 and a predator with probability 0.8, independently from year to year given the type. Sturmavel restrains only while its trust is at least $q^* = 0.6$.

(a) Gedrune arms three years running. Find Sturmavel's trust after each year, and say after which year it stops restraining.

(b) In the fourth year Gedrune does not arm. Find Sturmavel's trust now.

(c) An **invented** staff paper, written after the third year: "Three years out of three. The pattern has revealed them: Gedrune is a predator." In 80 words or fewer, say what the three years do show, and which numbers any such conclusion rests on.

**P3 (🔴)** *(Formal (a)–(b) · Formal and Exegetical (c): Diagnose.)* An **invented** memo by the diplomat Stannerly: "Propose that both sides begin with something symbolic, which costs neither of us anything. If they do their part, we shall know that we can trust them."

Payoffs $(R, T, P, S)$ are $(10, 6, 4, 0)$ for a seeker and $(6, 9, 4, 2)$ for a predator. Each side is a seeker with probability $q = 0.4$, independently, and knows only its own type.

(a) The whole matter is settled in one round, with both sides choosing at once. Show that no seeker restrains, whatever it expects other seekers to do.

(b) Now a share $\alpha$ of the stakes is played first and seen by both, then the rest. Predators arm in the second step, and seekers restrain in it only if both sides restrained in the first. Find every $\alpha$ for which seekers restrain in step one and predators arm.

(c) Read the memo as a first step of $\alpha = 0.1$. Compute what a predator gets by doing its part and by arming at once, when it expects seekers to restrain in step one and other predators to arm, as in (b). Then say, in 80 words or fewer, which of the memo's two sentences fails, and why.

<details>
<summary>Solutions</summary>

**P1** *(Formal (a)–(b) · Exegetical (c))*

(a) $P - S = 2 - (-5) = 7$ and $R - T = 9 - 6 = 3$, so

$$q^* = \frac{7}{7+3} = 0.7 .$$

Trust is $0.6 < 0.7$, so our seeker arms. Check: restraint pays $0.6 \times 9 + 0.4 \times (-5) = 3.4$; arming pays $0.6 \times 6 + 0.4 \times 2 = 4.4$.

(b) Now $P - S = 2$, so $q^* = \frac{2}{2+3} = 0.4$. Trust is $0.6 > 0.4$, so our seeker restrains. Check: restraint pays $0.6 \times 9 + 0 = 5.4$; arming still pays $4.4$.

**Must hit, strict (a)–(b):**

- $q^* = 0.7$, then $0.4$, each compared with $0.6$.

- Restraint against a predator earns $S$, not 0 or $P$: the predator arms.

**Must hit, strict (c):**

- The offence–defence balance moved: holding ground became easier, which raised $S$.

- Trust did not move. It was 0.6 throughout, and only the trust *required* fell.

**Wrong turns:** Saying that the forts "built trust". They made less trust necessary. Naming distinguishability, which is about whether a posture shows what it is for: that would change what is learned from arming, not the payoff $S$.

**Model answer (c):** The balance shifted toward defence, so being caught unarmed hurts less and less trust is needed; trust itself stayed at 0.6.

---

**P2** *(Formal (a)–(b) · Exegetical (c))*

(a) Work in odds of "seeker". The prior odds are $0.9/0.1 = 9$. An armed year multiplies them by $0.4/0.8 = 1/2$.

| After | Odds | Trust |
|---|---|---|
| year 1 | $9/2$ | $9/11 \approx 0.818$ |
| year 2 | $9/4$ | $9/13 \approx 0.692$ |
| year 3 | $9/8$ | $9/17 \approx 0.529$ |

Trust is first below 0.6 after the third year, so that is when Sturmavel stops restraining.

(b) A quiet year has probability $0.6$ from a seeker and $0.2$ from a predator, so it multiplies the odds by 3: $\frac98 \times 3 = \frac{27}{8}$, and trust is $\frac{27}{35} \approx 0.771$. That is back above the threshold.

**Must hit, strict (a)–(b):**

- The odds halve each armed year; they do not fall by a fixed amount.

- The quiet year uses the *complements*, $0.6/0.2 = 3$, not $0.8/0.4 = 2$.

**Must hit, strict (c):**

- Three armed years are evidence, not proof. A seeker produces such a run with probability $0.4^3 = 0.064$ and a predator with probability $0.8^3 = 0.512$, eight times as often.

- Trust is still 0.529: Gedrune remains slightly likelier to be a seeker than a predator. Falling below $q^*$ is a reason to stop restraining, not a finding about type.

- The conclusion rests on three numbers: the prior, and the two rates of arming.

**Wrong turns:** Reading "below the threshold" as "a predator". Quoting the 8 to 1 ratio as if it were the odds that Gedrune is a predator, which leaves out the prior.

**Model answer (c):** Three armed years are eight times likelier from a predator (0.512) than from a seeker (0.064), so they are evidence, not a revelation. Starting from 0.9, they leave trust at 0.53, so Gedrune is still slightly likelier to be a seeker. What has changed is that Sturmavel no longer trusts it enough to restrain. A lower prior, or seekers who arm less often, would make the paper's conclusion stronger; it states none of these numbers.

---

**P3** *(Formal (a)–(b) · Formal and Exegetical (c))*

(a) Predators arm: against a restrainer $9 > 6$, against an armer $4 > 2$. Take a seeker.

- If it expects other seekers to restrain, restraint pays $0.4 \times 10 + 0.6 \times 0 = 4$ and arming pays $0.4 \times 6 + 0.6 \times 4 = 4.8$. It arms. (Equivalently $q^* = \frac{4}{4+4} = 0.5 > 0.4$.)

- If it expects other seekers to arm, restraint pays 0 and arming 4. It arms.

(b) *The seeker must dare.* Restraint in step one pays

$$0.4 \times 10 + 0.6\,[\,0 \cdot \alpha + 4(1-\alpha)\,] = 6.4 - 2.4\alpha ,$$

and arming pays $0.4\,[\,6\alpha + 4(1-\alpha)\,] + 0.6 \times 4 = 4 + 0.8\alpha$. So it restrains if and only if $2.4 \ge 3.2\alpha$, that is $\alpha \le 3/4$.

*The predator must not fake.* Faking pays

$$0.4\,[\,6\alpha + 9(1-\alpha)\,] + 0.6\,[\,2\alpha + 4(1-\alpha)\,] = 6 - 2.4\alpha ,$$

and arming pays $0.4\,[\,9\alpha + 4(1-\alpha)\,] + 0.6 \times 4 = 4 + 2\alpha$. So it arms if and only if $2 \le 4.4\alpha$, that is $\alpha \ge 5/11 \approx 0.455$.

The window is $[5/11,\ 3/4]$. (The formulas of Result 2 give the same.)

(c) At $\alpha = 0.1$ a predator gets $6 - 0.24 = 5.76$ by doing its part and $4 + 0.2 = 4.2$ by arming at once. It does its part.

**Must hit, strict (a)–(b):**

- (a) covers both expectations. The threshold alone answers only the first.

- (b) gives the predator its best second step after faking: it arms against a trusting seeker and gets $9(1-\alpha)$, not $6(1-\alpha)$.

**Must hit, strict (c):**

- $5.76 > 4.2$, so both types would do their part, and 0.1 lies below $5/11$.

- An act that both types take has a likelihood ratio of 1. Trust stays at 0.4, still below $q^* = 0.5$, so the second sentence fails.

- The reason is in the first sentence: because the step costs nothing, a predator gives up nothing by copying it.

**Wrong turns:** Saying that the step fails because it is too small to matter to a *seeker*: a seeker would gladly take it (it is far below $3/4$). Concluding that a larger step should be taken, which is a different question; the memo's claim is about what would be *known*.

**Model answer (c):** The second sentence fails. With a tenth of the stakes in play, a predator that does its part gives up almost nothing and expects to exploit a trusting partner later: 5.76 against 4.2. So both types would do their part, and seeing it done leaves trust at 0.4, short of the 0.5 a seeker needs. What the memo offers as the attraction, that the step costs nothing, is what empties it of information.

</details>

## Flashback

**From Lesson [4.4](04-04-terrorism-as-costly-signalling.md) (Terrorism as costly signalling):** *(Formal (a)–(b) · Exegetical (c).)* Invented Quinvannick has a deal with the leaders of its province Yorwarra, and thinks them sincere with probability $0.75$. Faced with extremists' attacks, insincere leaders do nothing; sincere ones are known to stop four in five of those that would otherwise get through. Staying in the deal is worth 4 to the government if they are sincere and $-L$ if not; walking away is worth 1. It stays when indifferent.

(a) One attack gets through. Find the government's belief now. Does it stay if $L = 2$?

(b) Foreign monitors could make $L$ smaller. Find the largest $L$ at which the deal survives that attack.

(c) Two ministers: [1] "It got through, so they were never sincere." [2] "Attempts there nearly always get through unless someone stops them, so this tells us nothing." One line each: what is wrong?

<details>
<summary>Solution</summary>

(a) The prior odds of "sincere" are $\frac{0.75}{0.25} = 3$. With $k = \frac45$ an attack multiplies them by $1 - k = \frac15$, giving $\frac35$: a belief of $\frac38 = 0.375$.

At $L = 2$ the cut-off is $q^* = \frac{1 + 2}{4 + 2} = \frac12$. The government would have stayed before the attack ($0.75$) and walks away after it.

(b) It stays if $4 \times \frac38 - \frac58 L \ge 1$, that is $\frac58 L \le \frac12$, so $L \le \frac45$. Check: $q^* = \frac{1 + 0.8}{4 + 0.8} = \frac38$. The monitors would change nobody's mind about the leaders. They would lower the belief that staying requires.

**Must hit, strict (a)–(b):**

- The update uses $1 - k$ alone; the [cut-off](../reference.md#deal-cut-off-belief) uses the payoffs, including the 1 from walking away.

**Must hit, strict (c):**

- [1] Sincere leaders stop four in five, not all, so an attack can get through on their watch too. The belief falls to $0.375$, not to 0.

- [2] How easily attacks get through when nobody stops them cancels out of the likelihood ratio. What counts is the difference sincere leaders would have made, and here that is large.

**Wrong turns:** reading "below the cut-off" as "insincere": the government walks because $0.375$ is too little trust *for this deal*; leaving out the value of walking away in (b), which gives $L \le 2.4$.

**Model answer (c):** [1] turns evidence into proof: sincere leaders would have let a fifth of such attacks through as well. [2] looks at how common successful attacks are, when what matters is how much rarer sincere leaders would have made them.

</details>

## Connections

- **Backward:** [1.2](01-02-private-information-and-the-risk-return-trade-off.md) made one side guess the other's *cost* of war; here each guesses the other's *aims*. [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md) asked which costs make a threat believable ([sinking costs](../reference.md#sinking-costs)), and this lesson asks the same of a gesture. The updating of trust is [4.4](04-04-terrorism-as-costly-signalling.md)'s, where an attack by a third party did the damage.
- **Forward:** [5.2](05-02-relative-gains-and-the-cost-of-force.md) removes the doubt about aims and shows that states can still turn down a deal that enriches both. [5.3](05-03-arms-races-the-richardson-model.md) writes the arming and counter-arming as a pair of differential equations, with no beliefs at all. [5.4](05-04-arming-under-the-shadow-of-a-bargain.md) lets the states choose their arms with a bargain in view.
- **Sideways:** [`international-relations` 2.4](../../international-relations/lessons/02-04-the-security-dilemma.md) has the spiral and deterrence models in words, with the wars each claims; this lesson's $q$ is what they disagree about. The window has the shape of job-market signalling in [`grad-game-theory` 4.5](../../grad-game-theory/lessons/04-05-signaling-games-refinements.md): too costly for one type to copy, still worth it to the other ([how to solve a signalling game](../../grad-game-theory/reference.md#signaling-how-to-solve-one-and-how-to-refine-it)). [`comparative-politics` 5.3](../../comparative-politics/lessons/05-03-explaining-ethnic-conflict.md) applies the dilemma to groups inside a collapsing state ([ethnic security dilemma](../../comparative-politics/reference.md#ethnic-security-dilemma)).
