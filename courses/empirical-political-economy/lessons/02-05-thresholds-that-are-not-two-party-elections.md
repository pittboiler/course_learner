# Empirical Political Economy · Lesson 2.5: Thresholds that are not two-party elections

> ⏱ ~15 min · Module 2: Close elections and the regression-discontinuity design · Builds on: [2.1](02-01-the-close-election-rd.md), [2.2](02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [2.4](02-04-reading-an-rd-study.md), [`econometrics` 4.7](../../econometrics/lessons/04-07-regression-discontinuity.md), [`political-economy` 2.5](../../political-economy/lessons/02-05-strategic-voting-and-duvergers-law.md), [`political-institutions` 2.3](../../political-institutions/lessons/02-03-duvergers-law-observed.md) · Unlocks: [3.2](03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [3.3](03-03-staggered-adoption-and-the-political-reform-literature.md)

## Why this matters

Countries write numbers into law. Above so many residents or voters, a town gets a larger council, a better-paid mayor, a different ballot. Each number looks like a free experiment: towns just above it live under the rule, and towns just below do not. Before using one, ask a version of [1.2](01-02-why-political-treatments-are-never-assigned.md)'s question: what else did someone attach to that number?

## The idea

[2.1](02-01-the-close-election-rd.md)'s [design](../reference.md#close-election-design) compared places on either side of a tied vote. Nothing in that argument needs an election. Let $M$ be a town's official count minus the number in the law, and a town at $+20$ should resemble a town at $-20$. That is a [population-threshold design](../reference.md#population-threshold-design), estimated exactly as in [`econometrics` 4.7](../../econometrics/lessons/04-07-regression-discontinuity.md).

Two things are different. Nobody chooses a tie, but somebody chose the number, and lawmakers find it convenient to hang several rules on one number. And a count, unlike a secret ballot, can be produced by the very town it classifies.

A second kind of threshold needs no number in a law. Under proportional representation no party need be near 50 percent, but each list is always some number of votes from its next seat. That distance, its [seat margin](../reference.md#seat-margin-under-pr), can be the running variable, and the treatment is one more seat for that list. (Folke, 2014, does this for Swedish councils, and reports that a small party's seats move immigration and environmental policy but not taxes.)

## The design

**Estimand.** The effect of one rule on one outcome, for places near the number at which the rule switches.

**Comparison.** Places just above the number against places just below it, on the count the law itself uses.

**Identifying assumption.** At the number only this rule changes, and no place chose its side by adjusting its count. *In words:* without the rule, average outcomes would have run smoothly through the number. If a second rule switches there too, the jump belongs to the pair: a [compound treatment](../reference.md#compound-treatment). The same worry arises at a border, a threshold in space ([`institutions-and-development` 6.1](../../institutions-and-development/lessons/06-01-colonial-legacies-what-a-boundary-estimate-identifies.md)). (If crossing the number only makes the rule *more likely*, divide by the jump in take-up: [fuzzy RD](../../econometrics/reference.md#fuzzy-rd).)

**Result.** Suppose a second rule has always switched at the number, and a reform then adds the rule we want to study. Let $J_0$ be the jump in the outcome before the reform and $J_1$ the jump after it. The [difference in discontinuities](../reference.md#difference-in-discontinuities) is

$$\hat\tau = J_1 - J_0 .$$

If the second rule's effect at the number is the same in both periods, and nothing else new switches there, $\hat\tau$ estimates the effect of the reformed rule on places near the number *that also have the second rule*. *In words:* use the old jump to price the other rule, then subtract it. This is [parallel trends](../../econometrics/reference.md#parallel-trends) asked only of the jump: large towns and small ones may drift apart, but towns on either side of the number may not. If the second rule's effect has changed, the estimate is off by exactly that change. And it says nothing about how the two rules interact, because no town has the new rule without the old one.

**What would falsify it.** A second rule at the same number, found by reading the law rather than the data ([an inventory of rules](../reference.md#inventory-of-rules-at-a-number)). More places than expected just on the favoured side. A jump in census traits that the rule cannot have changed. For the difference in discontinuities, a jump that was already moving before the reform.

**Whom it is about.** Towns of about that size, in that country, in those years. [Thresholds have dates](../reference.md#a-threshold-has-dates): French communes elected councils from party lists if they had 3,500 residents or more; from 2014 the number was 1,000, and since March 2026 there is none.

## The evidence

**[One ballot or two](../reference.md#strategic-voting-estimated).** Thomas Fujiwara (*Quarterly Journal of Political Science*, 2011). Brazilian towns with fewer than 200,000 registered voters elect a mayor in one ballot. From 200,000 there is a [runoff](../../political-institutions/reference.md#two-round-system) if nobody wins a majority. [`political-economy` 2.5](../../political-economy/lessons/02-05-strategic-voting-and-duvergers-law.md) predicts what follows: with one ballot, voters [desert](../../political-economy/reference.md#strategic-voting) all but the top two; with a runoff, [up to three](../../political-economy/reference.md#m-plus-one-rule) stay viable. *Compared:* mayoral elections of 1996–2008 just above and just below. *Assumption:* nothing else that moves votes changes at 200,000 registered voters. *Finding:* with a runoff, candidates placed third or lower take 8.8 points more of the first-round vote (s.e. 4.0; 175 elections within 50,000 voters of the number), against 15.5 percent with one ballot. In races predicted to be contested the effect is 15.7 points (7.6; N = 64); in the others, 1.5 (4.9; N = 80).

*Critique.* A runoff may also change *who runs*; then 8.8 points is still the rule's effect, but not all of it is desertion. The chance of a third candidate does not detectably move, but the chance of five or more rises by 26.9 points (14.4), with an imprecise 0.7 more candidates in all (0.46). And the contrast between contested and other races is 14.2 points with a standard error of about 9.0 if the two groups are independent (our arithmetic): suggestive, not significant. *Reply.* The paper knows of no other rule that switches near 200,000 registered voters, and census traits are balanced. Candidates placed fifth or lower gain almost no votes, so extra entrants do not explain the result. Council elections held the same day, under one rule everywhere, show no systematic jump. The paper grants that unobserved differences in candidates or campaigns cannot be ruled out with certainty.

If the reply holds, the jump measures desertion under one ballot in towns of about 200,000 voters, the [psychological effect](../../political-institutions/reference.md#mechanical-and-psychological-effects) of [`political-institutions` 2.3](../../political-institutions/lessons/02-03-duvergers-law-observed.md). It does not say how common strategic voting is elsewhere, or that plurality yields two parties.

**[A rule relaxed at a date](../reference.md#fiscal-rule-relaxation-estimate).** Veronica Grembi, Tommaso Nannicini and Ugo Troiano (*American Economic Journal: Applied Economics*, 2016). From 1999 Italian municipalities faced limits on their deficits; from 2001 those below 5,000 residents were exempt. But mayors' pay also rises at 5,000, and did throughout. *Compared:* the gap at 5,000, below minus above, in 2001–2004 against 1999–2000. *Assumption:* whatever pay does at 5,000, it did equally before and after. *Finding:* exemption raised deficits by 17.5 euros per resident, at 2009 prices (7.7; N = 2,414 town-years, within 600 residents of 5,000), or 9.5 (4.3; N = 5,858, within 1,498), on a mean of 13.4. Taxes were lower by 76 euros (33; N = 1,536). *Critique.* The deficit estimate nearly halves as the window widens ([2.4](02-04-reading-an-rd-study.md)'s question), and relaxing a rule for small towns with lower-paid mayors is not imposing one everywhere. *Reply.* Both windows agree on the sign, a test finds no change in sorting between the 1991 and 2001 censuses, and the authors state the narrower estimand themselves.

**The warning.** Andrew Eggers, Ronny Freier, Grembi and Nannicini (*American Journal of Political Science*, 2018) counted. In 13 German states, of 759 cases where a policy switches at a population number, only 94 have no other policy switching there. [Official counts also bunch](../reference.md#sorting-in-official-counts): pooled over thresholds, the density of towns jumps at the number by 0.238 log points in France (0.014) and 1.328 in Italy (0.136), the latter almost four times as many towns just above as just below. Possible routes are fraud, choosing how carefully to count, and recruiting residents. The authors still think such designs may be the best available for some questions.

**The crux.** When a rule changes at a number, does the jump measure people's *response to that rule*, or whatever else arrived with it: other rules, other candidates, other towns?

**What would move it.** An inventory of the rules tied to the number, the jump before the rule existed, and counts the town could not touch. A jump older than the rule embarrasses the first reading; its defenders reply, as in Italy, by subtracting it. A clean inventory, no earlier jump and smooth counts embarrass the second; its defenders can still point, as in Brazil, to who stands.

## The old jump is the price of the other rule

![Two panels plotting investment as a percentage of the town budget against population from 5,000 to 7,000, simulated. Left, before the borrowing cap: the fitted line reaches 20.5 just below 6,000 and restarts at 22.0 just above, a jump up of 1.5 labelled larger council. Right, after the cap: the line reaches 21.0 just below and restarts at 20.0 just above, a jump down of 1.0 labelled larger council plus cap. Beneath, the subtraction gives minus 2.5](assets/02-05-fig1.svg)

*Simulated: each dot is a bin of towns, and the fitted lines meet 6,000 at Example 1's limits. The right-hand jump mixes two rules; the left-hand jump prices one of them.*

## Worked examples

**Example 1 (clean): use the old jump.** In invented Ilvermast, towns of 6,000 or more have always had a larger council. A reform then caps borrowing in the same towns. The outcome is investment, as a percentage of the town budget. The fitted limits at 6,000:

| | Just below | Just above | Jump |
|---|---|---|---|
| Before the cap | 20.5 | 22.0 | $+1.5$ |
| After the cap | 21.0 | 20.0 | $-1.0$ |

The first jump is the larger council alone; the second is the council and the cap together. So for the cap

$$\hat\tau = -1.0 - 1.5 = -2.5 \text{ percentage points.}$$

A plain RD after the reform would report $-1.0$ and understate the cap, because the council was pushing the other way. *Check by sides:* above the line investment moved by $20.0 - 22.0 = -2.0$, below it by $21.0 - 20.5 = +0.5$, and $-2.0 - 0.5 = -2.5$. *Assumption:* without the cap, the larger council would still have added 1.5 after the reform. *Whom:* towns near 6,000 that have the larger council. (With these limits planted in 6,000 simulated towns per period, the estimate is $-2.34$, standard error 0.22.)

**Example 2 (hard): how far is a list from its next seat?** Invented Askeline elects a five-seat council by [D'Hondt](../../political-institutions/lessons/01-04-list-pr-divisor-methods.md): divide each list's votes by 1, 2, 3, …, and the five largest quotients win seats. Of 10,000 votes:

| List | Votes | ÷2 | ÷3 | Seats |
|---|---|---|---|---|
| Kettle | 4,800 | 2,400 | 1,600 | 3 |
| Teasel | 3,100 | 1,550 | 1,033 | 1 |
| A third list | 2,100 | 1,050 | 700 | 1 |

The last seat goes to Kettle's 1,600; Teasel's 1,550 just misses. How many votes is Teasel from a second seat?

- *From people who stayed home:* $(3100 + x)/2 > 1600$, so $x > 100$: 101 votes.
- *Taken from Kettle:* $(3100 + x)/2 > (4800 - x)/3$, so $5x > 300$: 61 votes.

Take the shortest route as the running variable: 61 votes, 0.6 percent of the total. Teasel trails Kettle by 17 points, yet this is a close race *for Teasel's second seat*.

The catch is where that seat comes from. Kettle falls from three of five seats to two and [loses its majority](../reference.md#marginal-seat-and-majority). Near this threshold "one more Teasel seat" and "no Kettle majority" arrive together: a compound treatment built into the arithmetic, which no census check would reveal. To study the seat alone, keep councils where the marginal seat makes or breaks no majority. Even then, the estimate is for a seat *moved* from one list to another, never for a seat added.

## Watch out

- **You might think** a number in a law is as good as a lottery, **but actually** someone chose it, other rules may hang on it, and towns know where it is.
- **You might think** a difference in discontinuities removes the other rule from the answer, **but actually** it removes that rule's *jump*. The estimate is still for places living under it.
- **You might think** a close race under proportional representation is one between two lists with similar votes, **but actually** it is one where a few votes would move a seat.

## One-liner

> A number in a law gives you a jump, not a cause: list every rule tied to it, check who did the counting, and if a second rule was there first, let the old jump say what it is worth.

## Problems

**P1 (🟢)** *(Exegetical.)* Pick the number. Invented Ilvermast ties these rules to a town's official population. The borrowing cap came in with a recent reform; everything else is old.

| Residents or more | What switches there |
|---|---|
| 2,000 | a larger council; yearly audits of the town's accounts |
| 6,000 | a larger council; a cap on borrowing |
| 12,000 | a public library becomes compulsory |

You have data on every town for several years before and after the reform. One or two lines each:

(a) Which number supports a plain RD, and for which rule?

(b) Name two things you would check before running it.

(c) Which rule at another number can the pre-reform years isolate? Why can they not isolate the yearly audits?

**P2 (🟡)** *(Formal.)* Invented Askeline's smaller towns elect four-seat councils by D'Hondt. In one of them 10,000 people voted: Kettle 4,800, Teasel 2,900, a third list 2,300.

(a) Give the seats.

(b) What is the smallest number of votes that must move from the third list to Teasel for Teasel to gain a seat? Who loses one?

(c) A study keeps only councils where Teasel is within 1 percent of the votes cast of one more seat. The route in (b) is the shortest here. Is this council in the study? Was Example 2's?

**P3 (🔴)** *(Exegetical (a), (c) · Formal (b).)* Diagnose and repair. An **invented** memo from Ilvermast's audit office:

> "Since year 10, towns of 9,000 residents or more must publish itemized accounts. In year 12, contracts awarded without a tender took a share of spending 4 points lower just above 9,000 than just below (standard error 1.1). Mayors above 9,000 also have a second deputy, but that rule dates from year 1, so it cannot explain the gap. The population figures are the towns' own: 19 towns report 8,900 to 8,999 residents, and 41 report 9,000 to 9,099."

(a) What is wrong with "that rule dates from year 1, so it cannot explain the gap"? Two sentences.

(b) Suppose each of the 60 towns had been equally likely to land on either side. Compute the $z$-statistic for 41 above. What does the count show, and what does it not show?

(c) Propose a better design, using data from years 1 to 12. State its assumption, name one problem it does not solve, and say what you would do about that problem. 80 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Exegetical, strict)*

**Must hit, strict (a):**

- 12,000, for the compulsory library: the only number in the table with a single rule attached.

**Must hit, strict (b), any two:**

- The count of towns just above and just below 12,000: a pile-up on one side suggests that towns adjust their official numbers.

- Census traits, or anything else settled before the rule applied: these should not jump at 12,000.

- Whether the table is complete: does any other rule, national or regional, switch at 12,000?

**Must hit, strict (c):**

- The borrowing cap at 6,000. The jump there before the reform is the larger council alone; subtract it from the jump after the reform.

- The audits cannot be isolated because they and the larger council have switched together at 2,000 in every year of the data. Every jump there contains both.

**Accept:** in (c), pricing the council at 2,000 by the pre-reform jump at 6,000, *if* the answer states the extra assumption, that a larger council does the same thing in a town of 2,000 as in a town of 6,000. An RD estimate gives no support for that, since it is about towns near its own number.

**Wrong turns:** choosing 6,000 for a plain RD "after the reform", which mixes the cap with the council. Saying the audits can be isolated because "we have many years": more years of the same pair do not separate the pair.

**Model answer:** (a) 12,000, for the library duty. (b) Whether towns pile up just above or just below 12,000, and whether census traits jump there. (c) The borrowing cap at 6,000: later jump minus earlier jump, for towns near 6,000 that have the larger council. The audits have always arrived together with the larger council, so no year shows either alone.

---

**P2** *(Formal)*

(a) Quotients:

| List | ÷1 | ÷2 | ÷3 |
|---|---|---|---|
| Kettle | 4,800 | 2,400 | 1,600 |
| Teasel | 2,900 | 1,450 | 967 |
| Third list | 2,300 | 1,150 | 767 |

The four largest are 4,800, 2,900, 2,400 and 2,300. **Kettle 2, Teasel 1, the third list 1.** The next in line is Kettle's 1,600.

(b) *Which seat is at risk.* The last seat won is the third list's, with 2,300, and it falls as votes leave.

*Condition.* After $x$ votes move, Teasel's second quotient must beat the third list's first:

$$\frac{2900 + x}{2} > 2300 - x \quad\Longrightarrow\quad 2900 + x > 4600 - 2x \quad\Longrightarrow\quad 3x > 1700 ,$$

so $x > 566.7$ and the smallest number is **567**.

*Check.* Teasel 3,467 gives $3467/2 = 1733.5$; the third list has 1,733; Kettle's third quotient, 1,600, stays below both. Seats: Kettle 2, Teasel 2, the third list 0. **The third list loses its only seat.**

(c) $567/10{,}000 = 5.7$ percent, so this council is **not** in the study. Example 2's was: 61 votes of 10,000, or 0.6 percent.

**Must hit, strict:**

- Seats 2, 1, 1.

- 567 votes, with the inequality set against the third list's *falling* 2,300; the third list loses its seat.

- Out at 5.7 percent; Example 2 in at 0.6 percent.

**Wrong turns:** holding the third list at 2,300 while its votes leave, which gives $x > 1700$. Setting Teasel against Kettle's 1,600, which is Example 2's rival: here that quotient has not won a seat. Judging closeness by the 19 points between Teasel and Kettle.

---

**P3** *(Exegetical (a), (c) · Formal (b))*

**Must hit, strict (a):**

- The second deputy still separates the two sides in year 12, so it can produce a gap in year 12.

- An old rule can explain a *level* gap. What a rule with a steady effect cannot explain is a *change* in the gap at year 10, and the memo reports no earlier gap to compare.

(b) *Setup.* With 60 towns and probability $\tfrac12$ each, the number above has mean 30 and standard deviation $\sqrt{60 \times \tfrac14} = \sqrt{15} = 3.873$.

$$z = \frac{41 - 30}{3.873} = 2.84 .$$

The exact two-sided binomial $p$-value is 0.006.

**Must hit, strict (b):**

- $z = 2.84$: more towns report just above 9,000 than an even split would plausibly give.

- It fits towns adjusting their own counts. It does not show how they did it or why, or that the 4 points are wrong, or in which direction.

**Must hit, strict (c):**

- The jump at 9,000 in years 10 to 12 minus the jump at 9,000 in years 1 to 9.

- Assumption: without the publishing duty, the gap that the second deputy produces at 9,000 would have stayed the same.

- A problem left: sorting that began or changed with the new duty. An old, steady pattern of sorting would be subtracted along with the deputy; a new one would not.

- A remedy: a count the towns do not produce, such as the national census; or dropping the towns nearest 9,000 ([donut](../reference.md#donut-rd)); or comparing the counts just above and below before and after year 10.

**Accept:** in (a), any wording that separates a gap from a change in a gap. In (b), a $z$ of 2.7 from a continuity correction. In (c), another unsolved problem, such as an interaction between publishing and having a second deputy, or an estimate that holds only near 9,000, with a sensible remedy or a frank "none".

**Wrong turns:** in (b), "towns cheated": recruiting residents or counting more carefully would look the same. In (c), adding the second deputy as a control variable: just above 9,000 every mayor has one and just below none does, so there is nothing to compare. Claiming that differencing cures the sorting.

**Model answer (a):** The second deputy separates towns above 9,000 from towns below in year 12 just as in year 1, so it could be producing all of the gap. Its age rules it out only as the cause of a *change* in the gap at year 10, and the memo never shows the gap before then.

**Model answer (c):** Estimate the jump at 9,000 in years 10 to 12 and subtract the jump in years 1 to 9. This isolates the publishing duty if the second deputy's effect at 9,000 is the same throughout. It does not solve sorting that began with the duty: towns that mind publishing may now report 8,990. So I would use census counts, not the towns' own, and check whether the pile-up at 9,000 is older than year 10.

</details>

## Flashback

**From Lesson [2.3](02-03-do-parties-matter.md) (Do parties matter?):** *(Formal (a) · Exegetical (b).)* In **invented** Kilvorane, members' votes are scored 0 to 100 (higher is closer to party A). Electoral strength moves nobody; only party and seniority matter:

| | New member | Returning member |
|---|---|---|
| Party A | 80 | 75 |
| Party B | 20 | 25 |

Today's near-tied races are for open seats, so bare winners are new. Party A wins the next election with chance 0.7 after a bare win, 0.3 after a bare loss. Sitting members always stand again.

(a) Find the total effect of A's bare win on next term's score, then *elect* and *affect*.

(b) Now let strength move members too, all else equal, and let *affect* come out at 0. A columnist: "Zero, so promises do not bind." In 60 words or fewer, what does the zero hide? Give size and direction.

<details>
<summary>Solution</summary>

(a) *Next term, after a bare win:* A's member is returning, B's would be new: $0.7\times75+0.3\times20=58.5$. *After a bare loss:* A's would be new, B's is returning: $0.3\times80+0.7\times25=41.5$. *Total:* $17$.

*Split.* The gap now, between new members, is $80-20=60$, and $\Delta w=0.7-0.3=0.4$. So *elect* $=60\times0.4=24$ and *affect* $=17-24=-7$, though strength does nothing.

*Check.* Next term the gap is 55, not 60, and each party's member scores 5 lower after a bare A win: $55\times0.4-5=17$.

**Must hit, strict (a):**

- 17, 24 and −7, with the gap taken from today's bare winners.

**Must hit, strict (b):**

- *Affect* is a remainder. It collects whatever moves scores within parties, and seniority does so too.

- Seniority alone gives −7, so a zero hides a pull of 7 points toward A where A has just won. That speaks for partial convergence, not for no commitment.

**Wrong turns:** in (a), using 55, next term's gap, for *elect*. In (b), taking this as a finding about the US House: it shows what seniority *can* do to [the split](../reference.md#affect-or-elect), not what it did there.

**Model answer (b):** After a bare A win, A's next member is a returning one (75, not 80) and B's a new one (20, not 25). That alone would make *affect* −7. A zero therefore hides a pull of 7 points toward A where A is stronger: the mark of partial convergence, which the columnist has ruled out.

</details>

## Connections

- **Backward:** [2.1](02-01-the-close-election-rd.md)'s design with a different running variable. The counts just above and below a number are tested as in [2.2](02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) ([exact binomial test](../reference.md#exact-binomial-test)), and a table of windows is read as in [2.4](02-04-reading-an-rd-study.md). [1.2](01-02-why-political-treatments-are-never-assigned.md)'s habit of asking who chose the treatment becomes: who chose the number, and what else did they hang on it?
- **Forward:** [3.2](03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) studies reforms that come with a date but no number, where the comparison is between places and [the reform itself may be a response](../reference.md#endogenous-electoral-reform). [3.3](03-03-staggered-adoption-and-the-political-reform-literature.md) lets the dates differ from place to place.
- **Sideways:** the difference in discontinuities is [`econometrics` 4.3](../../econometrics/lessons/04-03-difference-in-differences.md)'s difference-in-differences applied to a jump. [`political-economy` 2.5](../../political-economy/lessons/02-05-strategic-voting-and-duvergers-law.md) derives the desertion that Fujiwara's design looks for, and [`political-institutions` 2.3](../../political-institutions/lessons/02-03-duvergers-law-observed.md) describes it across countries. A "threshold" in [`political-institutions` 2.2](../../political-institutions/lessons/02-02-district-magnitude-and-thresholds.md) is something else, a minimum vote share for winning seats. [`institutions-and-development` 6.1](../../institutions-and-development/lessons/06-01-colonial-legacies-what-a-boundary-estimate-identifies.md) meets compound treatments at a border.
