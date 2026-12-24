# Institutions & Development · Lesson 6.4: Path dependence and critical junctures

> ⏱ ~15 min · Module 6: Persistence, culture and change · Builds on: [6.1](06-01-colonial-legacies-what-a-boundary-estimate-identifies.md), [6.3](06-03-culture-or-institutions.md), [5.1](05-01-corruption-as-an-equilibrium.md), [`comparative-politics` 1.3](../../comparative-politics/lessons/01-03-process-tracing.md), [`probability-theory` 5.5](../../probability-theory/lessons/05-05-martingale-convergence.md) · Unlocks: [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md)

## Why this matters

Put one red and one green ball in an urn. Draw one at random, return it with another of the same colour, and do that three hundred times. One run ends 13 percent red; another, from the same start, ends 99 percent red. When two countries begin alike and end with different land laws, we look for the cause that made the difference. The urn suggests another answer: perhaps only the first few draws did.

## The idea

[6.1](06-01-colonial-legacies-what-a-boundary-estimate-identifies.md) to [6.3](06-03-culture-or-institutions.md) asked what [carries](../reference.md#carriers-of-persistence) the past into the present. [Path dependence](../reference.md#path-dependence) is a narrower claim. Each adoption of a form makes the next one likelier ([self-reinforcement](../reference.md#self-reinforcement)), so small early events pick the outcome and later ones can hardly undo it. The usual reason is [increasing returns to adoption](../reference.md#increasing-returns-to-adoption): a form is worth more to each user the more others use it. (Not returns to *scale* in production, as in [`grad-macro` 2.5](../../grad-macro/lessons/02-05-endogenous-growth-ak-ideas.md).)

So [persistence is not yet path dependence](../reference.md#persistence-versus-path-dependence). A law that survives because the army that imposed it is still there has a continuing cause. One that survives because everyone's contracts and training were built around it is held up by its own past.

[`comparative-politics` 1.3](../../comparative-politics/lessons/01-03-process-tracing.md) defined the [critical juncture](../../comparative-politics/reference.md#critical-juncture), a short period of open choice whose result lasts, and left us one question: why does it last?

## The model

**Players and timing.** Nobody is strategic yet. A [Pólya urn](../reference.md#polya-urn) holds $a$ red and $b$ green balls: early towns, using one of two institutional forms. Each period a newcomer copies a town picked at random, and the urn gains a ball of that colour. Let $K_n$ be the red balls added in $n$ draws; the red share is then $(a+K_n)/(a+b+n)$.

**Result 1 (every ending is open).** Write $x^{(k)} = x(x+1)\cdots(x+k-1)$. Then

$$P(K_n = k) = \binom{n}{k}\,\frac{a^{(k)}\,b^{(n-k)}}{(a+b)^{(n)}}.$$

Every order of $k$ reds and $n-k$ greens multiplies the same numbers, so all $\binom{n}{k}$ orders are equally likely. From $a = b = 1$, every $k$ from $0$ to $n$ has probability exactly $1/(n+1)$. *In words:* an even start does not tend to an even split; every final count is equally likely.

**Result 2 (the share settles, at random).** With $x$ red and $y$ green balls, the expected share after the next draw is

$$\frac{x}{x+y}\cdot\frac{x+1}{x+y+1} + \frac{y}{x+y}\cdot\frac{x}{x+y+1} = \frac{x}{x+y}.$$

So the [share is a martingale](../reference.md#urn-share-martingale). It is never negative, so it converges with probability one ([`probability-theory` 5.5](../../probability-theory/lessons/05-05-martingale-convergence.md), [martingale convergence](../../probability-theory/reference.md#martingale-convergence)). The limit is random: it has the Beta$(a,b)$ distribution, with mean $a/(a+b)$, and from $a = b = 1$ it is uniform between 0 and 1. *In words:* the share always settles, but where it settles is a lottery, mostly drawn early. At an even start the standard deviation of the final share is 29 percentage points; seen from the 20th draw it is at most about 10, from the 100th at most about 5.

**Result 3 (what the record cannot show).** After $k$ reds in $n$ draws, the next is red with probability $(a+k)/(a+b+n)$. From $a = b = 1$ that is $(k+1)/(n+2)$: [Laplace's rule of succession](../reference.md#urn-and-rule-of-succession) ([`epistemology` 4.2](../../epistemology/lessons/04-02-humes-problem-of-induction.md), [card](../../epistemology/reference.md#laplace-and-pattern-indifference)). Yet in Laplace's problem nothing is reinforced: every draw has the same chance of red, fixed beforehand somewhere between 0 and 1 (all values equally likely) and unknown to the observer. The two processes give every sequence the same probability. *In words:* the order of adoptions alone cannot tell towns that copy each other from towns that shared a leaning all along.

**Comparative statics.** From $(1,1)$ the first draw moves the share from $\frac12$ to $\frac23$ or $\frac13$; the hundredth moves it by at most one point. A heavier starting urn (larger $a+b$, same proportions) narrows the limit's spread: the more is already built, the less accidents matter.

**Adoption with payoffs.** Now give newcomers reasons, in a teaching version in the spirit of W. Brian Arthur's "Competing Technologies, Increasing Returns, and Lock-In by Historical Events" (*Economic Journal*, 1989). The set-up and numbers are ours. Adopters arrive one at a time, each of type R or S with equal chance. A form pays its intrinsic value to that type, plus $r$ for every earlier adopter. So only A's lead $d = n_A - n_B$ matters. R prefers A unless A trails by enough; S prefers B unless A leads by enough. Let $U > 0$ be the lead from which both types choose A, and $L < 0$ the one from which both choose B.

**Result 4 ([adoption lock-in](../reference.md#adoption-lock-in)).** Between $L$ and $U$ each type picks its favourite, so $d$ is a fair random walk. At $U$ or $L$ every later adopter chooses alike, forever. By [gambler's ruin](../../probability-theory/reference.md#optional-stopping-and-gamblers-ruin),

$$P(\text{lock-in to A}) = \frac{-L}{U-L}, \qquad E[\text{adopters until lock-in}] = U\cdot(-L).$$

*In words:* the nearer barrier is favoured, but luck decides.

**Where the model runs out.** Nobody here looks ahead, and nobody ever switches. The urn has no payoffs, so it shows that the winner can be an accident, not that the winner is worse. Payoffs make an [inferior lock-in](../reference.md#inferior-lock-in) *possible* (Example 2), but there the modeller knows them. A historian has to show them, and whether anyone has is disputed.

## The argument

Paul Pierson ("Increasing Returns, Path Dependence, and the Study of Politics", *American Political Science Review*, 2000) takes the idea into politics:

**P1.** Path dependence is a social process driven by increasing returns. *[conceptual]* *In words:* the term is kept for self-reinforcement.

**P2.** In such a process timing and sequence matter, many outcomes are possible, small events can have large effects, and some courses become almost irreversible. *[theoretical]* *In words:* the model above.

**P3.** Such processes are common in politics. *[empirical]* *In words:* they are ordinary, not curiosities.

**∴ C1.** Political development is punctuated by critical junctures.

Add Arthur's claim about technologies:

**P4.** The path locked in need not be the best available. *[theoretical]* *In words:* Example 2 can happen.

**∴ C2.** Inefficient institutions can persist through lock-in.

**The rival.** S. J. Liebowitz and Stephen Margolis ("Path Dependence, Lock-in, and History", *Journal of Law, Economics, and Organization*, 1995) ask which of [three claims](../reference.md#three-degrees-of-path-dependence) is being made.

- *First degree:* the starting point matters. No inefficiency is implied.
- *Second degree:* a choice that was sensible given what was known is regretted later, and could not have been remedied.
- *Third degree:* a *remediable* error. A better alternative was known, feasible and worth its cost, and was not taken.

The first two, they say, are commonplace. Only the third shows a failure, and P4 proves only that it is possible. They find no convincing case in markets, and give a reason: those who would gain from a known improvement will pay for it. Whether that works in politics is [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md)'s question.

**A third possibility.** A rule can last and still change what it does. Jacob Hacker ("Privatizing Risk without Privatizing the Welfare State", *American Political Science Review*, 2004) argues that US social programmes mostly resisted formal cuts, yet covered less and less of people's risk as society changed around them, partly by opponents' design. Call this [institutional drift](../reference.md#institutional-drift), not [`political-institutions` 6.2](../../political-institutions/lessons/06-02-delegation-and-oversight.md)'s [bureaucratic drift](../../political-institutions/reference.md#bureaucratic-and-coalitional-drift).

## The evidence

**[QWERTY](../reference.md#qwerty-dispute).** Paul David ("Clio and the Economics of QWERTY", *American Economic Review*, 1985) argues that once touch-typing arrived, QWERTY typists made QWERTY machines worth buying, the machines made the training worth having, and skills were costly to relearn. On his account a slight early lead had, by the mid-1890s, locked the industry into the wrong system. His evidence that it was wrong is wartime US Navy experiments, in which retraining on August Dvorak's layout paid for itself within ten days. One story, he adds, cannot show how much of the world works this way.

Liebowitz and Margolis ("The Fable of the Keys", *Journal of Law and Economics*, 1990) deny that a better layout was ever shown. The Navy study, they argue, measured its two groups' gains differently, and Dvorak, who held the patent, reportedly ran it. In a 1956 government experiment by Earle Strong, typists retrained on Dvorak did no better than typists given more practice on QWERTY. *Identifying assumption, in words:* the two groups were equally able and equally well taught. (Strong has been accused of bias too, and tested only experienced typists.) They conclude that keeping QWERTY is efficient on present knowledge, not that it is the best possible.

**Critical junctures.** Ruth Berins Collier and David Collier (*Shaping the Political Arena*, 1991) treat the way labour was brought into politics as the juncture that shaped later regimes in eight Latin American countries. Giovanni Capoccia and R. Daniel Kelemen ("The Study of Critical Junctures", *World Politics*, 2007) make contingency the defining feature, so a juncture claim must argue what else could have been chosen. The model supplies the [other half](../reference.md#lock-in-behind-critical-junctures), why the choice sticks. Result 3 adds a warning: the legacy would look the same if the conditions behind it had never gone away.

**The crux.** Whether the institution lasts because self-reinforcement made an early, open choice decisive, or because whatever produced it still operates; and, if the first, whether a better alternative was known, feasible and worth the switch, or is only regretted now.

**What would move it.** On lock-in: whether the institution outlived its original causes, held up by skills, assets and expectations built around it. One that fades with its first cause was never locked in. On inefficiency: records from the time showing that the alternative was known and workable, and that its gains exceeded the cost of switching. Liebowitz and Margolis reply that for QWERTY no such rival has been shown. That would still leave first-degree path dependence standing: accident may have chosen between equally good layouts. (David's later replies are not covered here.)

## Picture

![Red share against draw number for eight runs of an urn starting with one red and one green ball: wide swings at first, then eight nearly flat lines between about 0.13 and 0.99.](assets/06-04-fig1.svg)

The same urn from the same start, eight times: each run settles, and the early draws largely decide where.

## Worked examples

**Example 1 (clean): Nuvaskar's land titles.** In invented Nuvaskar two early settlements hold land in common (red) and one by individual title (green): the urn $(2,1)$. Two more settlements follow, each copying an existing one at random.

- Red, red: $\frac23\cdot\frac34 = \frac12$. Red, green: $\frac23\cdot\frac14 = \frac16$. Green, red: $\frac13\cdot\frac24 = \frac16$. Green, green: $\frac13\cdot\frac24 = \frac16$.
- So $P(K = 0, 1, 2) = \frac16, \frac13, \frac12$, and the red share ends at $\frac25$, $\frac35$ or $\frac45$. Result 1 agrees: $P(K=2) = \frac{2\cdot 3}{3\cdot 4} = \frac12$.
- The expected share is $\frac16\cdot\frac25 + \frac13\cdot\frac35 + \frac12\cdot\frac45 = \frac23$, where it began.

On average nothing moves; in every actual history something does.

**Example 2 (hard): when the worse form wins.** Type R values A at 10 and B at 7.5; type S values A at 8.5 and B at 10; each earlier adopter adds $r = 1$. R chooses A when $10 + d > 7.5$, so when $d > -2.5$. S chooses A when $8.5 + d > 10$, so when $d > 1.5$. Leads are whole numbers, so $U = 2$ and $L = -3$:

$$P(\text{lock-in to A}) = \tfrac{3}{5}, \qquad E[\text{adopters until lock-in}] = 2\cdot 3 = 6.$$

Averaged over the two types, A is better, $9.25$ against $8.75$. Yet with probability $\frac25$ B wins, and from then on no adopter has a reason to choose A.

Here the model stops. It gives the odds of an inferior lock-in *given* the payoffs. It cannot say whether a real one was inferior, or whether anyone at the time could have known, which divides the second degree from the third.

## Watch out

- **You might think** anything old is path dependent, but actually a cause that never stopped acting also makes things last.
- **You might think** self-reinforcement always ends in monopoly, but actually the simple urn settles on a mixture. One form takes everything only under stronger reinforcement (Example 2; David's account).
- **You might think** lock-in means a bad outcome, or that Liebowitz and Margolis deny path dependence. Lock-in means a hard-to-leave outcome, and they accept its first two degrees.

## One-liner

> Path dependence means that early accidents pick the winner and each adoption then protects it; that an institution lasted shows neither that it was the best on offer nor that it was a mistake.

## Problems

**P1 (🟢)** *(Formal.)* In invented Rendovar three early towns keep their records in one form (red) and two in another (green): an urn with $a = 3$, $b = 2$. Two more towns are founded, and each copies an existing town picked at random.

(a) Find the probability distribution of $K$, the number of new towns that choose red.

(b) Find the expected red share after both have chosen, and say in one line why it has to equal the starting share.

(c) Both new towns chose red. Find the probability that the next one does too.

**P2 (🟡)** *(Formal (a), (b) · Exegetical (c).)* Take Example 2's adopters: R values A at 10 and B at 7.5, S values A at 8.5 and B at 10, and each type arrives with chance one half. Now each earlier adopter adds more.

(a) Let $r = 2$. Find $U$ and $L$, the probability of lock-in to A, and the expected number of adopters until lock-in.

(b) Do the same for $r = 3$. In one line, what now decides the outcome?

(c) One line: does the model predict that stronger increasing returns make the better-on-average form likelier to win?

**P3 (🔴)** *(Exegetical (a) · Evaluative (b).)* All of this is invented. Since the 1870s Rendovar has set its civil-service examination in an archaic court language. In 1890 an examination in the vernacular was proposed and rejected. Today the schools teach the court language because the examination uses it, and the examination keeps it because the schools teach it. The historian Whitlaw calls this "a locked-in mistake". A critic replies: "It is path dependence, but of the harmless kind."

(a) In Liebowitz and Margolis's terms, which degree is Whitlaw claiming, and which two things must Whitlaw show? One line each.

(b) In 100 words or fewer, name the crux between the two, the evidence that would move it, and how the critic would reply.

<details>
<summary>Solutions</summary>

**P1** *(Formal, strict.)*

(a) By paths:

- Red, red: $\frac35\cdot\frac46 = \frac25$.
- Red, green: $\frac35\cdot\frac26 = \frac15$. Green, red: $\frac25\cdot\frac36 = \frac15$.
- Green, green: $\frac25\cdot\frac36 = \frac15$.

So $P(K = 0, 1, 2) = \frac15, \frac25, \frac25$, which sums to 1. Result 1 gives the same: $P(K=1) = 2\cdot\frac{3\cdot 2}{5\cdot 6} = \frac25$.

(b) The final shares are $\frac37, \frac47, \frac57$, so

$$\frac15\cdot\frac37 + \frac25\cdot\frac47 + \frac25\cdot\frac57 = \frac{3 + 8 + 10}{35} = \frac{21}{35} = \frac35.$$

One line: the red share is a martingale, so its expected value after any number of draws is where it started.

(c) The urn now holds 5 red and 2 green, so the probability is $\frac{3+2}{5+2} = \frac57$. (Before anything was observed, the chance that the third new town is red was only $\frac35$; seeing two reds raises it.)

**Wrong turns:** drawing the second town from the original urn, which gives $\frac35$ twice and a binomial answer: the reinforcement has been lost. Answering (c) with $\frac35$, the unconditional chance. Reading (b) as "the share will stay near $\frac35$": the average stays, the realized share does not.

---

**P2** *(Formal (a), (b) · Exegetical (c).)*

**Must hit, strict (a):**

- R chooses A when $10 + 2d > 7.5$, so when $d > -1.25$. S chooses A when $8.5 + 2d > 10$, so when $d > 0.75$.

- Leads are whole numbers: both choose A from $U = 1$, both choose B from $L = -2$.

- $P(\text{lock-in to A}) = \dfrac{2}{1+2} = \dfrac23$, and the expected number of adopters is $1\cdot 2 = 2$.

**Must hit, strict (b):**

- R chooses A when $d > -\frac{2.5}{3} \approx -0.83$; S chooses A when $d > 0.5$. So $U = 1$, $L = -1$.

- $P(\text{lock-in to A}) = \frac12$, and the expected number of adopters is $1\cdot 1 = 1$.

- The first arrival's type decides everything. (The same holds for every larger $r$.)

**Must hit, strict (c):**

- No. The chance that A wins goes $\frac35$, $\frac23$, $\frac12$ at $r = 1, 2, 3$. It is not monotone, and strong enough increasing returns hand the outcome to the first accident.

**Wrong turns:** forgetting that $d$ is a whole number and putting $U = 0.75$ into the formula. Swapping the barriers: the chance of reaching $U$ first is proportional to the distance from $L$. Saying in (c) that A wins more often because it is better: from $d = 0$ each type simply takes its favourite, and what matters is where the barriers fall.

**Model answer (c):** No: A's chance rises from three-fifths to two-thirds, then falls to one-half, where the first arrival's type settles it.

---

**P3** *(Exegetical (a) · Evaluative (b).)*

**Must hit, strict (a):**

- Third degree: "mistake" claims an avoidable, remediable inefficiency.

- First, that a better alternative was known and feasible: the vernacular examination could have been run in 1890, or could be now, and is better by some stated measure.

- Second, that the gain from switching exceeds the cost of switching, and the switch was still not made.

**Accept (a):** "not merely regretted with hindsight" as part of either line, since that is what separates the third degree from the second.

**Must hit, any verdict (b):**

- The crux is remediability: whether the vernacular examination was known, workable and worth the switch. It is not whether the court language persisted, or whether schools and examination reinforce each other. Both sides accept that.

- Evidence from 1890: what the proposal said, what officials knew about its merits, what the change would have cost then. Or evidence from today: the cost of retraining teachers and candidates, set against what candidates and offices would gain.

- The critic's reply: first degree (the court language does the job as well, so nothing is lost), or second degree (keeping it was reasonable on what was known in 1890, and switching now costs more than it brings).

**Wrong turns:** treating the loop between schools and examination as proof of a mistake: it shows self-reinforcement, which the first degree already has. Treating the rejection of 1890 as proof that the alternative was better: it shows that it was *known*. Arguing about whether 1890 was a critical juncture: that asks whether the choice was open, not whether it was wrong.

**Model answer (b), one of several:** They divide on whether a better examination was known, workable and worth its cost, not on whether the old one reinforces itself. The files on the 1890 proposal would move it: if officials agreed that a vernacular examination would select better clerks, and costed the change below that gain, Whitlaw's case is strong. So would a comparison today of retraining costs with schooling saved. The critic would reply that the court language selects clerks just as well, or that nobody could have known otherwise in 1890 and changing now costs too much.

</details>

## Flashback

**From Lesson [6.2](06-02-the-slave-trade-trust-and-indirect-rule-separating-the-carriers.md) (The slave trade, trust and indirect rule: separating the carriers):** *(Formal (a) · Exegetical (b).)* In invented Taskerra, once raided for captives, each unit of raiding suffered by a person's ancestral group goes with 0.25 less trust in the courts today. Controlling for respondents' own ratings of the courts turns $-0.25$ into $-0.10$. Controlling instead for an audit score, built from case records and capturing the courts' performance in full, turns it into $-0.20$.

(a) Find the percentage fall under each control. What share of the first fall cannot be the courts' doing?

(b) The author writes: "By the ratings, most of the effect runs through bad courts. What is left is culture." In 90 words or fewer: what went wrong with the ratings? Why is what is left, under either control, not yet culture? Which respondents could help divide it, and what must be true of them?

<details>
<summary>Solution</summary>

(a) *Ratings:* $0.15/0.25 = 60$ percent. *Audit:* $0.05/0.25 = 20$ percent. The courts' performance accounts for $0.05$ of the effect, so $0.10$ of the first fall of $0.15$ is something else: two-thirds.

**Must hit, strict (a):**

- 60 percent, 20 percent and two-thirds.

**Must hit, strict (b):**

- Inherited mistrust helps to produce the ratings, since a wary person marks down the same court. Controlling for them removes part of the cultural channel too: the [carrier-control trap](../reference.md#carrier-control-trap).

- What is left is whatever the control did not measure. That includes norms, but also other institutions, such as chiefs, and how trustworthy the neighbours are.

- [Movers](../reference.md#movers-identify-the-split), because only for them do the ancestors' exposure and the present home's differ. Their beliefs must travel while their surroundings stay behind, and their trust must have no other link to where they came from or went.

**Wrong turns:** calling the audit's remaining 80 percent culture's share. Faulting the ratings for being imprecise: the trouble is what produces them, not noise.

**Model answer (b):** Wary people rate the same court lower, so the ratings carry inherited mistrust, and controlling for them removes some of culture's share along with the courts'. What is left is only what the control missed: norms, but also chiefs and untrustworthy neighbours. Movers could help, since their ancestors' exposure differs from their present home's. That works if beliefs travel with them, institutions do not, and trust did not decide who moved or where.

</details>

## Connections

- **Backward:** [6.1](06-01-colonial-legacies-what-a-boundary-estimate-identifies.md) listed self-reinforcing equilibria among the [carriers of persistence](../reference.md#carriers-of-persistence); this lesson modelled that one. In [6.3](06-03-culture-or-institutions.md) shared [cultural beliefs](../reference.md#cultural-beliefs) did the reinforcing. [5.1](05-01-corruption-as-an-equilibrium.md)'s [equilibria in honesty](../reference.md#multiple-equilibria-in-honesty) already had two self-sustaining outcomes, and the urn adds how one of them gets picked. [`comparative-politics` 1.3](../../comparative-politics/lessons/01-03-process-tracing.md) says how to test whether a juncture's alternatives were open.
- **Forward:** in this lesson's models nobody can switch. [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md) looks at people who could change a bad institution and choose not to, because they would lose power.
- **Sideways:** the Stag Hunt basins of [`grad-game-theory` 6.4](../../grad-game-theory/lessons/06-04-evolutionary-game-theory.md) ([evolutionary dynamics](../../grad-game-theory/reference.md#evolutionary-dynamics)) are the deterministic cousin: the starting point picks the winner, with no luck after it. The [Ehrenfest urn](../../philosophy-of-physics/reference.md#ehrenfest-urn) of [`philosophy-of-physics` 5.3](../../philosophy-of-physics/lessons/05-03-reversible-laws-irreversible-world.md) is the opposite of Pólya's: each draw pushes back toward the middle, so the start is forgotten. The [crop-lien lock-in](../../history-of-debt/reference.md#crop-lien-lock-in) of [`history-of-debt` 4.3](../../history-of-debt/lessons/04-03-debt-peonage-after-slavery.md) ties one debtor to one creditor, which is a different use of the word. Self-reinforcement is a claim about a mechanism, and [`empirical-political-economy` 1.1](../../empirical-political-economy/lessons/01-01-what-an-empirical-political-economy-paper-claims.md) says why an estimate of a total effect cannot confirm one by itself. The market model of lock-in, with a critical mass that can be computed, is [`industrial-organization` 6.1](../../industrial-organization/lessons/06-01-network-effects.md). A test of persistence in a place where the carrier broke, with Roman roads and the camel, is [`economic-history` 7.7](../../economic-history/lessons/07-07-do-roman-roads-still-matter.md).
