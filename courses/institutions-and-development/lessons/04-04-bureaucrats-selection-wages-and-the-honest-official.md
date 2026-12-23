# Institutions & Development · Lesson 4.4: Bureaucrats: selection, wages and the honest official

> ⏱ ~15 min · Module 4: State capacity · Builds on: [4.1](04-01-fiscal-capacity-as-an-investment.md), [4.2](04-02-private-order-reputation-coalitions-and-the-cap-on-the-market.md), [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md), [`political-economy` 3.3](../../political-economy/lessons/03-03-the-commons-and-common-pool-resources.md), [`political-institutions` 6.1](../../political-institutions/lessons/06-01-bureaucracy-merit-and-patronage.md) · Unlocks: [4.5](04-05-taxation-and-the-fiscal-contract.md), [5.1](05-01-corruption-as-an-equilibrium.md)

## Why this matters

At the main port of Opalinth, an invented country, a customs officer can wave a container through for a bribe of 60. His ministry cannot see his conscience. It can decide what he loses if he is caught, how likely he is to be caught, and who gets the job in the first place. [4.1](04-01-fiscal-capacity-as-an-investment.md) treated [fiscal capacity](../reference.md#fiscal-capacity) as a stock a government buys. This lesson prices the people who staff it.

## The idea

An official with a stamp has something to sell. He turns an offer down if keeping his job is worth more than the bribe, so the job must pay more than his next-best one. Seen this way, Weber's [bureaucracy](../../social-theory/reference.md#ideal-type-of-bureaucracy), with its fixed money salary and its career ([`social-theory` 4.4](../../social-theory/lessons/04-04-bureaucracy-rationalization-and-disenchantment.md)), is a personnel system that gives officials something to lose.

The inequality is not new. It is the [retrospective cutoff](../../political-economy/reference.md#retrospective-cutoff) of [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md) with imperfect detection, the same algebra as problem 2 of its [3.3](../../political-economy/lessons/03-03-the-commons-and-common-pool-resources.md), and a cousin of [4.2](04-02-private-order-reputation-coalitions-and-the-cap-on-the-market.md)'s [no-cheat wage](../reference.md#no-cheat-wage). What this lesson adds is the bill: the wage costs the treasury money, so does detection, and the wage also changes who applies.

## Source

Adam Smith named another way to keep an official honest: give him less to sell. His second maxim of taxation is that a tax should be certain and not arbitrary (*The Wealth of Nations*, 1776, Book V, ch. II, Part II):

> Where it is otherwise, every person subject to the tax is put more or less in the power of the tax-gatherer, who can either aggravate the tax upon any obnoxious contributor, or extort, by the terror of such aggravation, some present or perquisite to himself.

Smith is writing about arbitrary tax *assessment*, not about bribery law. His cure is a rule that leaves the collector no discretion. In the model below, that is a smaller $b$.

## The model

**Players and timing.** An official earns $w$ every period. This period, once, he is offered a bribe $b$. He is paid this period's wage whether or not he takes it, and he keeps the bribe. If he takes it, he is caught with probability $p$ and dismissed *from the next period on*, earning an outside wage $\bar w$ forever. If he is not caught, he keeps the job forever. He is risk-neutral, discounts at $\delta \in (0,1)$, refuses when indifferent, and knows all of this. (Here $p$ is detection, which [`political-economy` 3.3](../../political-economy/lessons/03-03-the-commons-and-common-pool-resources.md) writes $\pi$.)

**Payoffs.**

$$V_{\text{refuse}} = \frac{w}{1-\delta}, \qquad V_{\text{take}} = w + b + \frac{\delta}{1-\delta}\big[p\,\bar w + (1-p)\,w\big].$$

This period's wage is in both, so it cancels. He refuses when the bribe is no larger than the expected loss:

$$b \le \delta p \cdot \frac{w - \bar w}{1-\delta}.$$

**Result.** He refuses if and only if his wage is at least the [no-bribe wage](../reference.md#no-bribe-wage)

$$w^* = \bar w + \frac{b(1-\delta)}{\delta p}.$$

*In words:* the job must pay enough above the outside wage that the discounted chance of losing it outweighs the bribe.

The stake $(w-\bar w)/(1-\delta)$ is a [forfeitable rent](../reference.md#forfeitable-rent), the third rent to keep apart: [3.1](03-01-selectorate-theory.md)'s $\rho$ is what a leader keeps, `political-economy` 4.1's $r_t$ is what a politician takes, and this one is what an official is paid to have something to lose. A bribe offered every period gives the same $w^*$, by the one-shot deviation principle. The [timing of dismissal](../reference.md#dismissal-timing) does matter: if a caught official drops to $\bar w$ from this period on, the threshold falls to $\bar w + b(1-\delta)/p$. That is the form Caroline Van Rijckeghem and Beatrice Weder (2001) derive for all but the last period of employment, when dismissal is the only penalty, in their variant of the model of [Gary Becker and George Stigler](../reference.md#becker-stigler-compensation-of-enforcers) (1974), the classic source on paying enforcers so that malfeasance does not pay. [Carl Shapiro and Joseph Stiglitz](../reference.md#shapiro-stiglitz-discipline) (1984) apply the logic to effort: when every firm pays the premium, it is unemployment that makes dismissal costly.

**Comparative statics.** $w^*$ rises with $b$ and $\bar w$ and falls with $p$ and $\delta$. The premium is proportional to $1/p$, so pay and monitoring are substitutes, and as $p \to 0$ no wage is high enough.

**Wage against monitoring.** Detection is bought. Suppose audits cost $\kappa p$ per official per period. An honest post then costs

$$C(p) = \bar w + \frac{b(1-\delta)}{\delta p} + \kappa p ,$$

which is convex in $p$, so $C'(p) = 0$ gives the [cheapest mix](../reference.md#wage-monitoring-tradeoff)

$$p^* = \sqrt{\frac{b(1-\delta)}{\delta\kappa}} \quad (\text{or } p^* = 1 \text{ if this exceeds } 1).$$

*In words:* below that cap, the cheapest honest post spends exactly as much on audits as on the wage premium. As `political-economy` 4.1 warned of politicians' salaries, pay is not a free way to cut rents.

**Selection.** The wage also decides [who applies](../reference.md#selection-into-public-service). Timothy Besley and John McLaren (1993) compare [three ways to pay tax inspectors](../reference.md#reservation-efficiency-and-capitulation-wages), some honest and some not: a reservation wage, which just matches outside pay; an efficiency wage, which deters bribes; and a "capitulation wage", below the reservation wage, at which only the dishonest apply. Each can raise the most revenue net of costs under some conditions. On who applies in practice, Ernesto Dal Bó, Frederico Finan and Martín Rossi (2013) randomized the salary announced in a Mexican public-sector recruitment drive. The higher salary drew more able applicants, with no adverse selection on measured motivation for public service. That is one programme, not a law.

**The finding this has to meet.** [`political-institutions` 6.1](../../political-institutions/lessons/06-01-bureaucracy-merit-and-patronage.md) reports a cross-country study in which [merit recruitment](../../political-institutions/reference.md#patronage-and-merit), not competitive salaries, went with less corruption. [Other evidence on pay](../reference.md#civil-service-pay-and-corruption) is mixed. Van Rijckeghem and Weder compare 31 developing and low-income OECD countries (1982–94). Paying civil servants twice the manufacturing wage, rather than the same, goes with half a point less on a 0–6 corruption index. The comparison assumes that, beyond the authors' controls, nothing else that separates high-pay from low-pay countries drives corruption. The link disappears with country fixed effects (a low-powered test, they note), and nearly ending corruption by pay alone would take two to eight times the manufacturing wage. Rafael Di Tella and Ernesto Schargrodsky (2003) followed the prices Buenos Aires public hospitals paid for basic supplies in a 1996–97 crackdown. Higher pay made no difference while audit intensity was at its peak, but went with lower prices once it was intermediate.

The model has a reply. An official resists bribes up to $\delta p(w-\bar w)/(1-\delta)$. When $p$ is near zero, a raise barely moves that ceiling; when $p$ is high, the ceiling already covers most offers; in between, the raise decides. A salary level says little without $p$, $\bar w$ and the chance of real dismissal. A critic can answer that, while those go unmeasured, this reply fits almost any finding about pay.

**Multitasking.** So far the official does one thing. Bengt Holmström and Paul Milgrom (1991) ask what happens when he does [several and only some can be measured](../reference.md#multitasking). A reward for the measured task does two jobs: it raises effort, and it pulls attention away from the rest. Pay a customs officer per container cleared and containers go through unopened; pay him by revenue collected and compliant traders get harassed. The authors show that the case for rewarding one task weakens as the others become harder to measure, that a fixed wage unrelated to measured performance can be optimal, and that restrictions on what an agent may do can stand in for rewards. On that view a bureau's flat salaries and rule books can be a sensible response to work that is hard to measure. The [moral-hazard](../../grad-micro/reference.md#moral-hazard) model of [`grad-micro` 5.4](../../grad-micro/lessons/05-04-moral-hazard-principal-agent.md) has a single task, so the result stays in words here.

**Where the model runs out.** The assumption doing the work is that *a caught official is really dismissed, and that dismissal costs him $w - \bar w$*. If only a fraction $q$ of those caught are dismissed, $p$ becomes $pq$, and tenure or a patron's protection can push that toward zero. If importers will hire a dismissed officer for his contacts, $\bar w$ rises with the job itself. And someone has to choose $p$. The design of oversight ([police patrols and fire alarms](../../political-institutions/reference.md#police-patrols-and-fire-alarms), [independent agencies](../../political-institutions/reference.md#agency-independence)) is [`political-institutions` 6.2](../../political-institutions/lessons/06-02-delegation-and-oversight.md)'s, and evidence on audits is [`empirical-political-economy`](../../empirical-political-economy/syllabus.md) [5.2](../../empirical-political-economy/lessons/05-02-audits-transparency-and-electoral-punishment.md)'s; in one [field experiment](../reference.md#audit-probability-evidence), raising the audit probability from 4 to 100 percent cut missing spending on Indonesian village roads by eight percentage points, not to zero (Benjamin Olken, 2007). A government that shares in its officials' takings has little reason to raise $p$, and an official surrounded by bribe-takers faces a different $p$. Both are [5.1](05-01-corruption-as-an-equilibrium.md)'s subject.

## Picture

![Two panels for the Opalinth customs post. Left: the no-bribe wage falls as the probability of detection rises, from 190 at 0.1 to 55 at certain detection; above the curve the officer refuses the bribe, below it he takes it; the points at detection 0.2 and wage 115 and at detection 0.5 and wage 70 are marked. Right: the cost per honest post is U-shaped, 127 at detection 0.2 and lowest at 100 at detection 0.5, where the falling premium curve crosses the rising audit bill at 30.](assets/04-04-fig1.svg)

Pay and monitoring buy the same honesty; the cheapest mix spends as much on audits as on the premium.

## Worked examples

**Example 1 (clean): the customs post in Opalinth.** The bribe is $b = 60$, detection $p = 0.2$, the outside wage $\bar w = 40$ and $\delta = 0.8$.

$$w^* = 40 + \frac{60(0.2)}{0.8(0.2)} = 40 + 75 = 115.$$

Check: the officer's stake is $75/0.2 = 375$, and his expected loss is $\delta p \cdot 375 = 0.16 \cdot 375 = 60 = b$. He is exactly indifferent. If dismissal took effect at once, $40 + 60(0.2)/0.2 = 100$ would be enough.

Now let the ministry choose $p$, with audits at $\kappa = 60$. Since $b(1-\delta)/\delta = 15$, $p^* = \sqrt{15/60} = 0.5$. The premium is $15/0.5 = 30$, the audit bill is $60(0.5) = 30$, the wage is 70 and the post costs 100. Staying at $p = 0.2$ would cost $115 + 12 = 127$.

**Example 2 (hard): is honesty worth buying?** Let the offer come every period, which leaves $w^*$ unchanged. A share $\eta$ of Opalinth's applicants never take bribes. The rest do whenever it pays, and each who does costs the treasury 120 per period in lost duty. The ministry compares two regimes.

- *Deter.* Pay 70 and audit at $p = 0.5$. Nobody takes bribes, and a post costs 100 whatever $\eta$ is.
- *Pay the reservation wage and do not audit.* A post costs $40 + (1-\eta)120$.

Deterrence is cheaper if and only if $(1-\eta)120 > 60$, that is $\eta < 0.5$. At $\eta = 0.3$ the costs are 100 and 124; at $\eta = 0.7$ they are 100 and 76. The more honest the applicants, the less the efficiency wage is worth paying.

This is where the model stops giving an answer. It takes $\eta$ as given, but pay moves it. At 40 an honest applicant is just willing to apply, while a bribe-taker strictly wants the post; below 40 only bribe-takers come, which is Besley and McLaren's third regime. Whether 70 would draw better or worse people than 40 is an empirical question about Opalinth, and the Mexican result comes from one recruitment drive elsewhere. Nor can the model say whether a state may tolerate bribery because it is cheaper.

## Watch out

- **You might think** a generous salary keeps an official honest. Only the part above his outside wage does any work, and only in proportion to the chance that a bribe costs him the job.
- **You might think** the wage that deters bribes is always the best wage. It is the cheapest honest wage *at a given* $p$. A different mix, or tolerating some bribes, can cost less.
- **You might think** the cross-country finding in [`political-institutions` 6.1](../../political-institutions/lessons/06-01-bureaucracy-merit-and-patronage.md) shows that pay never matters. It compares salaries across countries. The model is about the premium over $\bar w$ times detection and dismissal, which that comparison does not observe. By the same token, it does not confirm the model.

## One-liner

> An official stays honest when the job pays enough above his next-best one that the discounted chance of losing it outweighs the bribe, so pay works only together with detection and real dismissal.

## Problems

**P1 (🟢)** *(Formal.)* A licensing clerk is offered a bribe of $b = 36$ once, this period. He is paid this period's wage whether or not he takes it. If he takes it he is caught with probability $p$ and dismissed from the next period on, to an outside wage of $\bar w = 20$ forever; if not caught he keeps his job forever. He discounts at $\delta = 0.8$ and refuses when indifferent.

(a) The ministry pays him $w = 35$. Find the smallest detection probability at which he refuses.

(b) The auditors can manage only $p = 0.3$. Find the smallest wage at which he refuses.

**P2 (🟡)** *(Formal (a)–(b) · Exegetical (c).)* A tax assessor faces the same timing with $b = 50$, $\delta = 0.75$ and $\bar w = 30$. Audits cost $\kappa p$ per assessor per period.

(a) With $\kappa = 150$, find the detection probability that minimizes the cost of an honest post, the wage that goes with it, and the total cost per period.

(b) The price of audits doubles to $\kappa = 300$. Recompute all three.

(c) In 50 words or fewer, say why the wage premium rises by a smaller factor than the price of audits did.

**P3 (🔴)** *(Exegetical.)* An invented memo from Mabbutson Associates (also invented) to the government of Prastovel:

> "Building inspectors take bribes because they cannot live on their salaries. We recommend a 50 percent raise, so that they will no longer need to. Two protections should stay as they are: inspectors keep their civil-service tenure, and complaints against them go on being handled by the inspectorate's own staff. To give the public value for money, the new pay should depend on the number of inspections each inspector completes."

Assume the raise does not change what an inspector could earn elsewhere. In 150 words or fewer, diagnose the memo. Name the model it leans on and the parameter it overlooks, and say what the two protections do to that parameter. Say what the word "need" gets wrong about the model. Say what the payment formula is likely to do, and whose argument predicts it. Name one change that would let the raise work.

<details>
<summary>Solutions</summary>

**P1** *(Formal, strict.)*

Refusing pays $w/(1-\delta)$. Taking pays $w + b + \frac{\delta}{1-\delta}[p\bar w + (1-p)w]$. He refuses if and only if $\delta p (w - \bar w)/(1-\delta) \ge b$.

(a) $\dfrac{0.8\,p\,(35 - 20)}{0.2} = 60p \ge 36$, so $p \ge 0.6$.

(b) $w \ge 20 + \dfrac{36(0.2)}{0.8(0.3)} = 20 + \dfrac{7.2}{0.24} = 50$. Check: the stake is $30/0.2 = 150$, and $0.8 \cdot 0.3 \cdot 150 = 36 = b$.

**Wrong turns:** Letting dismissal bite this period, which drops the $\delta$ and gives $p \ge 0.48$ and $w \ge 44$: the stem says he keeps this period's wage. Comparing $b$ with a single period's premium instead of the whole discounted stream. Forgetting that an official who is not caught keeps the job.

---

**P2** *(Formal (a)–(b) · Exegetical (c), strict.)*

(a) $\dfrac{b(1-\delta)}{\delta} = \dfrac{50(0.25)}{0.75} = \dfrac{50}{3}$, so $C(p) = 30 + \dfrac{50}{3p} + 150p$. Setting $C'(p) = -\dfrac{50}{3p^2} + 150 = 0$ gives $p^2 = \dfrac19$ and $p^* = \dfrac13$. The premium is $\dfrac{50}{3} \cdot 3 = 50$ and the audit bill is $150 \cdot \dfrac13 = 50$. So $w = 80$ and $C = 130$. $C''(p) > 0$, so this is the minimum.

(b) $p^* = \sqrt{\dfrac{50/3}{300}} = \sqrt{\dfrac{1}{18}} \approx 0.236$. The premium and the audit bill are each $\sqrt{300 \cdot 50/3} = \sqrt{5000} \approx 70.71$. So $w \approx 100.71$ and $C \approx 171.42$.

**Must hit, strict (c):**

- The ministry buys less detection when audits get dearer ($p^*$ falls from about 0.333 to 0.236), and the premium rises to make up for it.
- $p^*$ varies as $1/\sqrt{\kappa}$, so the premium and the audit bill each rise by a factor of $\sqrt 2 \approx 1.41$, not 2.

**Wrong turns:** Holding $p$ at $1/3$, which leaves the wage at 80 and puts the cost at 180: honest, but dearer than 171.42. Minimizing the wage alone, which gives $p = 1$.

**Model answer (c):** Dearer audits lead the ministry to audit less and pay more. Optimal detection falls only with the square root of the price, by a factor of $1/\sqrt2$, so the premium, which varies as $1/p$, rises by $\sqrt2$ rather than 2.

---

**P3** *(Exegetical, strict.)*

**Must hit, strict:**

- The memo leans on the no-bribe (efficiency) wage and overlooks $p$, the chance that taking a bribe actually costs the inspector his job.
- Tenure means that a caught inspector is seldom dismissed; self-investigation means that few are caught. Both push the effective $p$ toward zero, and the required premium, proportional to $1/p$, grows without bound. A 50 percent raise may change nothing.
- "Need" is not in the model. A better-paid inspector refuses only because he has more to lose; if he cannot lose it, a richer inspector still gains $b$.
- Pay per inspection rewards the measured task and draws effort from the unmeasured one, care and honesty in each inspection: many quick inspections. This is Holmström and Milgrom's multitasking argument.
- One change that restores the threat: dismissal after an outside finding, investigation by an independent body, or random re-inspection by auditors from elsewhere.

**Worth credit, not required:** the raise also changes who applies. In one Mexican programme higher pay drew abler applicants with no loss of measured motivation, which is evidence and not a law.

**Wrong turns:** "Higher pay always cuts corruption", or its opposite, that the cross-country finding on salaries proves pay never matters. Calling tenure bad in general: its cost here is only that it blunts the threat, and [`political-institutions` 6.1](../../political-institutions/lessons/06-01-bureaucracy-merit-and-patronage.md) gives reasons for it.

**Model answer:** The memo leans on the no-bribe wage: pay an inspector enough above his outside option and he will not risk the job. It overlooks the risk. With tenure and colleagues investigating complaints, a bribe-taking inspector is rarely caught and more rarely dismissed, so the effective detection probability is near zero and the premium needed is far beyond 50 percent. "Need" is the wrong idea. In the model a well-paid inspector refuses because he has more to lose, not because he wants less, and here he can hardly lose it. Paying per inspection adds a second problem, Holmström and Milgrom's: reward the task you can count and effort leaves the one you cannot, so expect many quick inspections. The raise could work if complaints went to an outside body whose findings lead to dismissal.

</details>

## Flashback

**From Lesson [4.2](04-02-private-order-reputation-coalitions-and-the-cap-on-the-market.md) (Private order: reputation, coalitions and the cap on the market):** *(Formal (a) · Exegetical (b).)* In invented Olvendar a selling agent is worth $V = 14$ a period to a wool merchant. He can embezzle $G = 15$; a thief is found out at the period's end and fired from the next. Out of work he earns $\bar w = 5$ and, at each period's end, meets one merchant, who hires him at the going wage or refuses. Guild members, a share $s = 0.8$ of merchants, refuse known cheats; the rest hire anyone. But a cheat gets past a member under a false name with probability $0.3$. Agents discount at $\delta = 0.75$. Plan A enrols every merchant. Plan B instead ends false names with identity papers.

(a) Find the no-cheat wage now, under A and under B. When does hiring pay a guild member?

(b) The guild's chair (invented): "Once everyone has joined, a cheat has nowhere to go." In 70 words or fewer: what is taken for granted, and what sets the wage?

<details>
<summary>Solution</summary>

(a) The [no-cheat wage](../reference.md#no-cheat-wage) depends on $h$, a cheat's chance of being hired in each period out of work:

$$w^* = \bar w + \frac{G(1 - \delta + \delta h)}{\delta} = 5 + 20(0.25 + 0.75h) = 10 + 15h .$$

He is hired by an outsider, or by a member who does not recognize him, so $h = (1-s) + s \times (\text{chance of a false name})$.

- *Now:* $h = 0.2 + 0.8 \times 0.3 = 0.44$ and $w^* = 16.6 > 14$. Hiring does not pay.
- *Plan A:* $h = 0.3$ and $w^* = 14.5 > 14$. It still does not pay.
- *Plan B:* $h = 0.2$ and $w^* = 13 < 14$. It pays, and a member keeps 1.

**Must hit, strict (b):**

- Taken for granted: that news of a cheat comes with the right name attached, so that every member who meets him knows him.

- What sets the wage is $h$, not the length of the roll. Under A no outsider is left, yet $h = 0.3$. The wage of 10 that goes with $h = 0$ needs both plans.

**Wrong turns:** Using $h = 1 - s$, which ignores false names and gives 13 now and 10 under A. Calling A useless: it cuts the wage from 16.6 to 14.5, only not far enough.

**Model answer (b):** The chair assumes that a cheat is always recognized. With every merchant enrolled there are no outsiders left to hire him, but three times in ten he comes back under a false name. What sets the wage is his chance of being hired again, whatever the reason. That chance falls to zero, and the wage to 10, only if every merchant refuses cheats and can tell who they are.

</details>

## Connections

- **Backward:** the no-bribe wage is [4.2](04-02-private-order-reputation-coalitions-and-the-cap-on-the-market.md)'s no-cheat wage with uncertain detection and a state as employer, and both are the [critical discount factor](../../political-economy/reference.md#critical-discount-factor) condition of [`political-economy` 3.3](../../political-economy/lessons/03-03-the-commons-and-common-pool-resources.md) solved for the wage. The tax administration that [4.1](04-01-fiscal-capacity-as-an-investment.md) builds is staffed at this price.
- **Forward:** [4.5](04-05-taxation-and-the-fiscal-contract.md) turns from the collector to the taxpayer. [5.1](05-01-corruption-as-an-equilibrium.md) lets the official set the bribe and lets detection depend on how many others are corrupt, which gives [more than one equilibrium](../reference.md#multiple-equilibria-in-honesty).
- **Sideways:** merit against patronage as rules of appointment and removal is [`political-institutions` 6.1](../../political-institutions/lessons/06-01-bureaucracy-merit-and-patronage.md)'s subject; its [removal rule](../../political-institutions/reference.md#two-rules-of-a-civil-service) decides whether the threat in this model exists, and in whose hands. Weber's own account of why the bureau spreads is [`social-theory` 4.4](../../social-theory/lessons/04-04-bureaucracy-rationalization-and-disenchantment.md)'s. A voter who can only dismiss a politician faces the same trade between [sanctioning and selection](../../political-economy/reference.md#sanctioning-and-selection) in [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md).
