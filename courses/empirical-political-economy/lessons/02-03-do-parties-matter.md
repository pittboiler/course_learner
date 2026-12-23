# Empirical Political Economy · Lesson 2.3: Do parties matter?

> ⏱ ~15 min · Module 2: Close elections and the regression-discontinuity design · Builds on: [2.1](02-01-the-close-election-rd.md), [2.2](02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [1.4](01-04-ideal-points-reading-ideology-from-votes.md), [`political-economy` 2.1](../../political-economy/lessons/02-01-the-downsian-spatial-model.md), [`political-economy` 2.4](../../political-economy/lessons/02-04-valence-and-citizen-candidates.md) · Unlocks: [2.5](02-05-thresholds-that-are-not-two-party-elections.md), [3.1](03-01-term-limits-and-accountability-tested.md), [6.3](06-03-measuring-polarization.md)

## Why this matters

In invented Gavridon, the Hazel party wins one district by fifty votes and loses the district next door, to the Belfry party, by fifty. The two electorates are nearly the same. Will their two members vote the same way? One theory says yes and another says no. A bare win changes the party and leaves the voters nearly as they were, so it can tell us which is closer.

## The idea

If promises bind and both parties chase the median voter, they end up in the same place ([convergence](../../political-economy/reference.md#convergence)), and who wins does not matter. If promises do not bind, the winner does what she wanted all along ([citizen-candidates](../../political-economy/reference.md#citizen-candidate-model)), and who wins is all that matters. In between, a party that cares about policy goes part of the way to the middle, and less far when it is electorally stronger.

Neither theory is "the null": each makes [predictions](../reference.md#convergence-and-no-commitment-tested), and it takes two numbers to tell all three cases apart.

| Theory | Gap now between the two parties' bare winners | Does electoral strength move a party's members? |
|---|---|---|
| Full convergence | none | both parties' alike, if at all |
| Partial convergence | some | yes, toward their party's own ideal |
| No commitment | wide | no |

The [close-election design](../reference.md#close-election-design) of 2.1 supplies both. It is also run on a different question, which *kind of person* won, and there it hides a trap.

## The design

**(A) The party: affect or elect.** Give each member a score from 0 to 100 built from her votes ([1.4](01-04-ideal-points-reading-ideology-from-votes.md)); higher means closer to Hazel's side. $M$ is Hazel's margin.

**Estimand.** The effect of Hazel's bare win today on how the district's member votes *after the next election*. The wait matters: holding the seat also makes Hazel stronger next time ([incumbency advantage](../reference.md#incumbency-advantage)), so the later votes mix [two things](../reference.md#affect-or-elect): who holds the seat (*elect*) and what strength does to whoever holds it (*affect*).

**Comparison.** Districts Hazel barely won against districts it barely lost, on three outcomes: votes now, who holds the seat next, votes next.

**Identifying assumption.** Average potential outcomes pass smoothly through $M=0$, since nothing but the winner changes abruptly there. For the split, one thing more: the gap between the parties' members today is the gap that will hold next time.

**Result.** Let $G$ be the gap in scores now and $\Delta w$ the rise in Hazel's chance of winning the next election. If members vote at fixed positions $x_H$ and $x_B$, a bare win moves the expected later score by $\Delta w\,(x_H-x_B)=G\,\Delta w$. Anything beyond that is movement *within* parties:

$$\text{total}=\underbrace{G\,\Delta w}_{\text{elect}}+\text{affect}.$$

*In words:* work out how much the later votes should shift just because a different party is likelier to hold the seat; the remainder is what strength did to the members themselves. Full convergence says $G=0$. No commitment says *affect* $=0$.

**(B) A trait of the winner.** Now line up races between a candidate *with* a trait (a woman, a teacher, a northerner) and one *without*. $M$ is the first one's margin.

**Estimand.** The effect *on the district* of [electing the one with the trait](../reference.md#effect-of-electing-a-type), in a race that close. This is not yet the effect *of the trait*.

**Comparison.** Districts such a candidate barely won against districts she barely lost: the [characteristic race](../reference.md#characteristic-race-design).

**Identifying assumption.** For the district effect, continuity at zero, as before. For the trait, one thing more: two candidates who finish level differ in nothing else that matters for the outcome.

**Result.** Suppose the trait costs $c$ of margin (negative if voters favour it) and each unit of quality earns $r$. With $\Delta Q$ the quality difference between the two candidates and $u$ luck, $M=-c+r\,\Delta Q+u$. The trait changes the outcome by $\tau$, the winner's quality by $\kappa$ per unit. In a simple version, with $\Delta Q$ and $u$ normal around zero (standard deviations $\sigma_Q$, $\sigma_u$), the jump at zero is

$$\tau+\kappa\,E[\Delta Q\mid M=0]=\tau+\kappa\,\frac{s\,c}{r},\qquad s=\frac{r^2\sigma_Q^2}{r^2\sigma_Q^2+\sigma_u^2}.$$

*In words:* a candidate whom voters mark down, yet who finishes level, has made up $c$ from somewhere. On average a share $s$ of it is quality ($s$ is quality's share of the variance of margins), and that quality takes office with her. John Marshall calls whatever closed the gap a [compensating differential](../reference.md#compensating-differential). It is [collider bias](../../econometrics/reference.md#collider-bias): trait and quality both cause closeness, and the design selects on closeness.

**What would falsify it.** [Sorting](../reference.md#sorting-at-the-threshold) (2.2) threatens both. For (A), look for a jump at zero in how the district's member voted *before* this election. For (B), look for a jump in the candidates' other measured traits. The unmeasured ones cannot be checked, and [balance across districts says nothing about them](../reference.md#district-balance-is-not-candidate-balance).

**Whom it is about.** Competitive seats and, in (B), candidates who drew level: not landslides, and not the typical holder of the trait.

## The evidence

**[The US House](../reference.md#affect-or-elect).** David Lee, Enrico Moretti and Matthew Butler ("Do Voters Affect or Elect Policies?", 2004) compare districts where the Democratic share fell between 48 and 52 percent, 1946–1995, using ratings by a liberal group, Americans for Democratic Action (0 to 100, higher is more liberal). These are plain differences in means (915 district-sessions). A bare Democratic win raises the later score by 21.2 points (standard error 1.9). The gap in scores now is 47.6 (1.3), and the win raises the chance of holding the seat next time by 0.48 (0.02). So *elect* is 22.8 (2.2) and *affect* is −1.6 (2.0), with a 95 percent interval from −5.6 to 2.3 (our arithmetic, before rounding). They read it as no commitment: voters choose between fixed positions. Other vote scales gave similar results.

*Critique.* David Albouy (2011) finds the same pattern in the Senate but argues that the method understates *affect*. Junior members, he holds, vote more extremely than senior ones, whatever their electoral strength. After a bare win the party's next member is often a returning one; after a bare loss, a newcomer. So seniority can hide a pull from strength. He adds that senators moderate as their own elections near. *Reply.* Patrick Button (2018) gets the same results with bias-corrected local estimates and data to 2012. That answers doubts about the estimator, not seniority.

**[City hall](../reference.md#party-effect-by-setting).** Fernando Ferreira and Joseph Gyourko ("Do Political Parties Matter?", 2009) study US cities of 25,000 or more, 1950–2005. A bare Democratic win changes log spending per head by an estimated 0.028 (0.055; 1,993 elections; cubic RD). They run the same split and read it the opposite way: city parties converge, perhaps because residents can leave, though they caution against concluding that parties make no difference. Justin de Benedictis-Kessner and Christopher Warshaw (2016), with cities above 75,000 and *changes* in spending over two years, find a rise of 111 dollars per head (95 percent interval 10 to 228; 980 elections; local linear), about 6 percent. (Both sets of numbers come from working versions.) In Swedish municipalities, Per Pettersson-Lidbom (2008) reports left majorities spending and taxing a few percent more.

*Critique and reply.* The first interval runs from −8 to +14 log points (our arithmetic), so 6 percent sits inside it: [no detectable effect was never no effect](../reference.md#no-detectable-effect-is-not-zero). The later authors trace the earlier null to its smaller cities and to comparing levels. Yet their own medium and large cities each miss significance alone.

**[A trait of the winner](../reference.md#characteristic-race-design).** Fernanda Brollo and Ugo Troiano ("What Happens When a Woman Wins an Election?", 2016) use Brazilian mayoral races of 2000 and 2004 between one woman and one man. Where the woman barely won, discretionary federal transfers per head are higher by 1.08 in logs (0.27; 1,204 observations; local linear within 12 points; 2013 working paper). *Critique.* Marshall (2024) proves the general form of the result in (B): such comparisons bundle the trait with every compensating differential, and more data do not remove it. The way out: the trait costs no votes, or nothing that offsets the cost matters for the outcome. *Reply.* Mayors' party, schooling and experience do not jump at zero, and the authors grant that unmeasured traits might. And their title names a fair estimand, what happens when a woman wins. The overreach is reading it as the effect of gender.

**The crux.** What does a bare winner bring into office besides the thing being studied? For Albouy, seniority or the lack of it; for Marshall, whatever made up the lost votes. Closeness is meant to make the *districts* alike. It does not by itself make the *people* alike.

**What would move it.** For the trait: experiments that measure what voters hold against it, and evidence on whether the offsetting qualities change the outcome. A cost near zero would embarrass the critics; a large one, with qualities that matter, would embarrass anyone who reads the jump as the trait's effect. Defenders reply by restating the estimand as the district's. For parties: the split redone among members of equal seniority.

## Picture

![Two panels with Hazel's margin on the horizontal axis and the district member's voting score on the vertical axis. On the left the score rises smoothly through a margin of zero. On the right it jumps from 20 to 70 at zero.](assets/02-03-fig1.svg)

One design, two theories, two shapes (simulated districts). A partial jump would look like the right panel, only smaller, which is why the split is needed.

## Worked examples

**Example 1 (clean): split an effect.** Averages from Gavridon's near-ties (invented):

| Hazel's result today | Score now | Hazel holds the seat next time | Score next term |
|---|---|---|---|
| barely won | 70 | 0.60 | 53 |
| barely lost | 20 | 0.30 | 35 |

1. *Total:* $53-35=18$.
2. *Gap now:* $G=70-20=50$. *Chance:* $\Delta w=0.60-0.30=0.30$.
3. *Elect:* $50\times0.30=15$. *Affect:* $18-15=3$.

*Check.* If members vote at 70 and 20 whatever happens, the next-term scores should be $0.6\times70+0.4\times20=50$ and $0.3\times70+0.7\times20=35$. The second matches. The first is really 53: members sit 3 points closer to Hazel's side where Hazel is stronger.

A gap of 50 between members chosen by nearly the same voters is hard to square with full convergence. The 3 suggests partial convergence, but only as far as its standard error allows. If that is 2, the interval runs from −1 to 7, and no commitment survives. (In 600,000 simulated districts with a planted pull of 3, the split returns 2.97.)

**Example 2 (hard): why finishing level is informative.** In invented Amboreen, islanders lose 6 points of margin for being islanders: $c=0.06$. A unit of quality earns 0.3 of margin, $\sigma_Q=0.5$ and $\sigma_u=0.1$. Being an islander raises the outcome by $\tau=0.05$, and quality raises it by $\kappa=0.5$ a unit.

1. *Quality's share of the variance of margins:* $s=\dfrac{0.09\times0.25}{0.09\times0.25+0.01}=\dfrac{0.0225}{0.0325}=0.692$.
2. *What an islander who finished level brings:* of the 6 points made up, 69 percent, or 4.15, is quality on average, worth $0.0415/0.3=0.138$ units.
3. *The jump:* $0.05+0.5\times0.138=0.119$, more than twice the trait's effect.

Across *all* races, islanders and their rivals are equally good; among a million simulated ones, the difference is 0.000 overall and 0.137 within a point of zero. Closeness alone made them differ, so a smaller window homes in on 0.119, not 0.05. A simulated district trait shows a jump of −0.007 (0.052): the usual balance table passes.

The bias follows the sign of the cost. If voters *favoured* islanders, those who finished level would be weaker than their rivals, and the estimate would fall below 0.05.

## Watch out

- You might think *affect* $=0$ means voters have no influence, **but actually** it says their influence runs through whom they elect.
- You might think a teacher's bare win over a non-teacher shows what teaching does to a mayor, **but actually** it shows what happened to the town. Whatever let the teacher draw level came too.
- You might think a tidy table of town characteristics settles that, **but actually** those are the wrong units: the two *candidates* may differ while the towns match.
- You might think "no detectable effect" is a finding of no effect, **but actually** its interval says which effects are ruled out. The first city study does not rule out 6 percent.

## One-liner

> A bare win changes the party and leaves the voters alone, so it can tell chasing the median from doing as you please; it cannot separate a kind of person from whatever let that person draw level.

## Problems

**P1 (🟢)** *(Formal: name the estimand.)* An invented finding from Amboreen: "In towns where a teacher narrowly beat a non-teacher, school spending was 4 points of the budget higher than where the teacher narrowly lost (standard error 1.5; 212 races)."

Write one sentence that the estimate supports and one that it does not. Then name what stands between the two. (60 words or fewer.)

**P2 (🟡)** *(Formal: estimator algebra, then reading.)* In an invented assembly, a bare win for one party raises the district's voting score after the next election by 12 points. At near-ties the two parties' members score 40 points apart, and a bare win raises the party's chance of holding the seat next time by 0.25.

(a) Find *elect* and *affect*. What total would the no-commitment theory have predicted from the last two numbers?

(b) The standard error of *affect* is 1.5. Which of the lesson's three theories do these numbers count against, and which two can they not tell apart? One line each.

**P3 (🔴)** *(Formal: derivation, then judgment.)* A close-race study finds that electing a candidate with some trait raises an outcome by 0.05. Use the model in (B): a unit of quality earns $r=0.4$ of margin, $\sigma_Q=0.5$, $\sigma_u=0.2$, and quality raises the outcome by $\kappa=0.4$ a unit.

(a) If the trait costs $c$ of margin, find $E[\Delta Q\mid M=0]$ as a multiple of $c$.

(b) How large must $c$ be for the whole 0.05 to be compensation, with no effect of the trait at all?

(c) A survey experiment puts the cost at 0.03. What is left for the trait? Name two things your answer rests on.

<details>
<summary>Solutions</summary>

**P1** *(Formal: name the estimand)*

**Must hit:**

- *Supports:* electing the teacher **in such a race** raised school spending **in that town** by about 4 points of the budget (95 percent interval about 1 to 7).

- *Does not support:* being a teacher makes a mayor spend more on schools.

- *Between the two:* whatever else let the teacher finish level with a non-teacher (or the non-teacher with the teacher), and came into office too.

**Accept:** for the unsupported sentence, any claim about teachers in general, or about towns where the race was not close. For the last part: "compensating differential", "the candidates' other qualities", "why the race was close".

**Wrong turns:** "The sample is too small": the interval excludes zero, and more races would not help. "Teachers' towns differ from other towns": near zero the design compares like towns; it is the candidates who may differ.

**Model answer:** Supported: electing the teacher in a near-tied race raised that town's school spending by about 4 points, give or take 3. Not supported: teaching experience makes mayors spend more on schools. Between them stands whatever else about the two candidates brought them level.

---

**P2** *(Formal: estimator algebra, then reading)*

(a) *Elect* $=40\times0.25=10$. *Affect* $=12-10=2$. With fixed positions the total is all *elect*, so no commitment predicts **10**.

(b) *Against:* full convergence. Two members chosen by nearly the same voters score 40 points apart, where the theory says 0.

*Not told apart:* partial convergence and no commitment. They differ in whether *affect* is positive or zero, and its 95 percent interval, $2\pm1.96\times1.5$, runs from −0.9 to 4.9.

**Must hit, strict:**

- 10, 2 and 10.

- The gap of 40, not the total of 12, is what counts against full convergence.

- *Affect* is what separates the other two, and its interval includes zero.

**Accept:** in (b), "suggestive of partial convergence, but not distinguishable from no commitment".

**Wrong turns:** reading "*affect* is 2" as "voters hardly matter": the other 10 points run through whom they elect. Dividing 12 by 40. Calling a jump of 12 proof of no commitment, when partial convergence also produces a jump.

---

**P3** *(Formal: derivation, then judgment)*

(a) At $M=0$ the candidate has made up $c$: $r\,\Delta Q+u=c$. Quality's share of the variance of margins is

$$s=\frac{0.16\times0.25}{0.16\times0.25+0.04}=\frac{0.04}{0.08}=0.5 .$$

So half of $c$ is quality on average, and at 0.4 of margin per unit that is $E[\Delta Q\mid M=0]=0.5\,c/0.4=\mathbf{1.25\,c}$.

(b) Compensation is $\kappa\times1.25\,c=0.5\,c$. Setting $0.5\,c=0.05$ gives $c=\mathbf{0.10}$: ten points of margin.

(c) Compensation is $0.5\times0.03=0.015$, which leaves $0.05-0.015=\mathbf{0.035}$ for the trait.

*Check:* 60,000 simulated races with no trait effect and $c=0.10$ give a jump of 0.058 (0.019), in line with a limit of 0.05.

**Must hit, strict:**

- $1.25\,c$; $0.10$; $0.035$.

- Two of these: the value of $\kappa$; the value of $r$, or of the two standard deviations; that quality is the only thing that offsets the cost; the normal model; that the cost in the survey is the cost in these elections.

**Accept:** the same numbers from the formula $\dfrac{c\,r\sigma_Q^2}{r^2\sigma_Q^2+\sigma_u^2}$, which is the lesson's $s\,c/r$ written out.

**Wrong turns:** taking all of $c$ as quality ($c/0.4=2.5\,c$), which forgets luck. Concluding from (c) that the trait's effect *is* 0.035: it is 0.035 *if* the inputs are right, before counting the sampling error of the 0.05 and of the 0.03.

**What (b) is for.** It turns an objection into [a number](../reference.md#penalty-needed-to-explain-it-all). If nobody believes that voters mark the trait down by ten points, compensation of this kind cannot be the whole story. If they might, the 0.05 says little about the trait.

</details>

## Flashback

**From Lesson [2.1](02-01-the-close-election-rd.md) (The close-election RD):** *(Formal (a) · Exegetical (b).)* **Invented** abstract, on party A's candidates in Jolvarin's near-tied districts:

> "Of bare winners, 75 in 100 stood again, and 52 percent of those won. Of bare losers, 50 in 100 stood again, and 40 percent of those won. Comparing like with like, only those who stood again, holding office adds 12 points. Voters reward visible work."

Rates are flat near zero; ignore sampling error. Nobody stands again *only* after losing.

(a) Suppose office does nothing for candidates who would stand either way. How often must those drawn in by winning win, to give these figures? Does that show that office does nothing?

(b) Two sentences: name two other things that arrive with a bare win; say in what seats only the label is left next time, and whose result to record there.

<details>
<summary>Solution</summary>

(a) *Per 100 bare winners,* 75 stand and 39 win. The losers show that 50 in 100 stand either way, so 25 of the 75 were drawn in. If office does nothing for the 50, they win 40 percent of the time, as after a loss: 20 victories. The other 19 must come from the 25 drawn in: $19/25=0.76$.

*Check* with the lesson's formula: $0+\frac{0.75-0.50}{0.75}\,(0.76-0.40)=0.12$.

**Must hit, strict (a):**

- 76 percent, from 50 steady candidates and 25 drawn in.

- No. The 12 points *could* be all composition; nothing here says that they are. If the drawn-in win less often than 76 percent, office helped the steady; if more often, it hurt them.

**Must hit, strict (b):**

- Two of these: the member's name or staff; the label of the party in office; what the office itself brings.

- Seats whose holder may not stand again ([term limits](../reference.md#term-limit-test)), with the *party's* result recorded.

**Wrong turns:** in (a), accepting "like with like": [standing again is a result of winning](../reference.md#conditioning-on-running-again). In (b), seats whose member *chose* to retire, a choice that may depend on the result expected.

**Model answer (b):** A bare win also brings the member's name and staff, and the label of the party in office. Where the holder may not stand again only the label is left, so I would record party A's result there, remembering that a member who cannot return may also work differently.

</details>

## Connections

- **Backward:** [2.1](02-01-the-close-election-rd.md) measured what a bare win does to the party's next result; here that number, $\Delta w$, is one of the two factors in *elect*. The rival predictions are those of [`political-economy` 2.1](../../political-economy/lessons/02-01-the-downsian-spatial-model.md) and [2.4](../../political-economy/lessons/02-04-valence-and-citizen-candidates.md), and [policy-motivated candidates](../../political-economy/reference.md#policy-motivated-candidates) give the case in between.
- **Forward:** [2.5](02-05-thresholds-that-are-not-two-party-elections.md) keeps the design and changes the threshold, to a town's population or a party's next seat. [3.1](03-01-term-limits-and-accountability-tested.md) asks again whether the prospect of an election changes what officials do, this time by taking the prospect away. [6.3](06-03-measuring-polarization.md) asks how to measure a gap between parties when no election is close.
- **Sideways:** the trap in (B) is [`econometrics` 3.3](../../econometrics/lessons/03-03-regression-anatomy-good-and-bad-controls.md)'s collider in a new place, chosen by the design and not by a control variable. How far a party can move its own members, rather than attract like-minded ones, is the subject of [party discipline](../../political-institutions/reference.md#party-discipline) in [`political-institutions` 4.3](../../political-institutions/lessons/04-03-parties-organization-and-discipline.md).
