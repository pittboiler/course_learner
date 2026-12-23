# Empirical Political Economy · Lesson 3.1: Term limits and accountability, tested

> ⏱ ~15 min · Module 3: Rules, reforms and accountability · Builds on: [1.1](01-01-what-an-empirical-political-economy-paper-claims.md), [1.2](01-02-why-political-treatments-are-never-assigned.md), [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md), [`political-economy` 4.2](../../political-economy/lessons/04-02-career-concerns-and-pandering.md), [`econometrics` 4.1](../../econometrics/lessons/04-01-panel-data-fixed-effects.md), [`econometrics` 4.2](../../econometrics/lessons/04-02-first-differencing-random-effects.md) · Unlocks: [3.3](03-03-staggered-adoption-and-the-political-reform-literature.md), [5.2](05-02-audits-transparency-and-electoral-punishment.md)

## Why this matters

In 2026, 37 of the 50 US states limit how long a governor may serve (Ballotpedia, read 22 December 2026). Each limit creates officials who do the job knowing that voters will not judge them for it at the next election. In Virginia, the one state that allows no second term in a row, every governor is in that position from the first day. If elections are what keep officials working, this is where it should show. But the obvious comparison can get the sign wrong.

## The idea

[`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md) and [4.2](../../political-economy/lessons/04-02-career-concerns-and-pandering.md) made the prediction, and this lesson tests it. In a [last term](../../political-economy/reference.md#term-limits) the reward for costly effort disappears. [That signs effort, not policy](../reference.md#effort-is-signed-policy-is-not): a politician who no longer needs votes may shirk, or may stop [pandering](../../political-economy/reference.md#pandering). "Spending rose in last terms" is neither good nor bad news by itself.

The natural test watches the same politician twice, in a term when they can run again and in a term when they cannot. The catch is [who chose the treatment](../reference.md#who-chose-the-treatment). Nobody reaches a last term by lot; voters send them there after looking at an earlier one. Some of what voters saw was the politician, and some was luck. The first stays for the last term; the second does not.

## The design

**Estimand.** The [last-term effect](../reference.md#last-term-effect): for officials barred from running again, what they do in that term, against what the *same* officials would have done in it with another election ahead.

**Comparison.** The [term-limit test](../reference.md#term-limit-test) sets a politician's last permitted term ($L_{it}=1$) against that politician's own earlier term ($L_{it}=0$).

**Identifying assumption.** Apart from the missing election, the same politician would have behaved the same in both terms. *In words:* no trend, no gain from experience, and a first term that was typical of them.

**Result.** Regress the outcome on $L_{it}$ and a [fixed effect](../../econometrics/reference.md#unit-fixed-effect) for each politician. With two terms each, that is [first differencing](../../econometrics/reference.md#first-differencing):

$$\hat\tau=\frac1n\sum_{i=1}^{n}\bigl(Y_{i,\text{last}}-Y_{i,\text{first}}\bigr).$$

*In words:* each politician is their own comparison, so whatever is fixed about them drops out. Only the $n$ politicians seen in both kinds of term count; those who lost, or served once, contribute nothing.

**Result (what re-election brings along).** Let a first-term outcome be a mean plus a *type*, which is permanent, plus *luck*, drawn afresh each term. Both are normal and independent, with variances $\sigma^2_{\text{type}}$ and $\sigma^2_{\text{luck}}$ that sum to $\sigma^2$. Say a low outcome is what voters reward, such as a tax rate. They re-elect whoever falls below a bar $z$ standard deviations above the mean. Let $\lambda=\varphi(z)/\Phi(z)$, the normal density over the cumulative probability (not the reliability $\lambda$ of [1.3](01-03-measurement-before-identification.md)). The re-elected then averaged $\lambda\sigma$ below the whole class. Of that gap a share $\sigma^2_{\text{type}}/\sigma^2$ is type, and the rest is luck. If the true last-term effect is $\tau$:

| [Comparison](../reference.md#between-and-within-politicians) | What it estimates |
|---|---|
| last-termers against *all* first-termers | $\tau-\lambda\,\sigma^2_{\text{type}}/\sigma$ |
| each politician against their own first term | $\tau+\lambda\,\sigma^2_{\text{luck}}/\sigma$ |

*In words:* there are two problems, and they push in opposite directions.

- **[Selection out of office](../reference.md#selection-out-of-office).** The types voters like survive, so last-termers are a chosen group. Politician effects remove this.
- **[Luck that does not repeat](../reference.md#luck-that-does-not-repeat).** Part of a winning first term was luck, and it is gone the next term. Politician effects do *not* remove this, because luck is not fixed. (Past outcomes decide who is treated, the feedback that `econometrics` 4.1's strict exogeneity rules out.)

The repair: politicians re-elected by the same kind of voters who can *still* run again show how much a good first term fades by itself. Subtract their change.

**What would falsify it.** Among politicians who can still run, a change from one term to the next as large as the one credited to the limit.

**A last term is not only a last term.** Experience, a party that still cares about its label, and hopes of another office travel with it. So do two mechanisms the model keeps apart, [sanctioning and selection](../../political-economy/reference.md#sanctioning-and-selection): a last-termer faces no election ahead, *and* has survived one.

**Whom it is about.** Officials who won re-election and then met a binding limit. [Serving under a limit is not removing one](../reference.md#serving-under-a-limit-is-not-removing-one): abolishing it would also change who serves, and for how long. Rulers who scrap a limit to stay on are [`comparative-politics` 4.7](../../comparative-politics/lessons/04-07-backsliding-by-elected-incumbents.md)'s subject; it left to this lesson how officials behave under one.

## The evidence

**Alexander Fouirnaies and Andrew Hall**, "How Do Electoral Incentives Affect Legislator Behavior?" (*American Political Science Review*, 2022). *Compared:* [legislators in 14 US states](../reference.md#legislators-last-term-estimates), 1991–2016, before and in their last permitted term, against colleagues in the same chamber who may run again. *Assumption:* without the limit, both groups' work would have moved in parallel. *Estimate:* an index of productivity (standard deviation 1) falls by 0.24 (0.03; 11,109 observations, 4,642 legislators). Attendance at floor votes falls by 2.70 points (0.53) from a mean of 90.48. Positions hardly move: −0.00 (0.01) for Democrats and −0.01 (0.02) for Republicans, on a left-right scale from −1 to 1. So, less measured work and no systematic shift in stance.

*Critique,* raised by the authors themselves. Those colleagues are more junior. If members improve fast early and then level off, the colleagues' rise overstates the drop. Holding seniority fixed, by comparing across states, shrinks the estimate to −0.09 (0.03). And survivors may have been lucky. *Reply.* Set against New York and Texas legislators, who have survived as many elections and face no limit, the estimate is −0.41 (0.03). The sign holds in every check. Some members go on to seek another office and still have voters to please, so the authors think their figures understate the effect.

**James Alt, Ethan Bueno de Mesquita and Shanna Rose**, "Disentangling Accountability and Competence in Elections" (*Journal of Politics*, 2011). *Compared:* governors in 14 states that moved from a one-term to a two-term limit, 1950–2000 (686 state-years), with state and year effects and state trends. They make [two contrasts instead of one](../reference.md#accountability-and-competence-separated), both against first-term governors who may *not* run again:

- *Accountability:* first-term governors who *may* run. Log spending per person −0.048 (0.012), log taxes −0.039 (0.014).
- *"Competence":* second-term governors who may not run. −0.041 (0.012) and −0.030 (0.015).

*Assumption:* nothing else that moves budgets changed with the rule. *In words:* with the term held fixed, the prospect of an election goes with about 5 percent less spending; with the lack of one held fixed, having survived an election goes with about 4 percent less. "Competence" bundles who survives with what they learned, and the authors say they cannot split the two.

*Critique.* Fouirnaies and Hall object that better people may run once two terms are on offer, which would overstate accountability. The switching states are disproportionately Southern. And in states whose rule never changed, governors in a second and last term have log taxes just 0.032 higher (0.017) than second-term governors who face no limit. *Reply,* already in the paper. Governors' prior political experience rose by under two years after the switch, not distinguishably from zero, and the spending and tax estimates do not differ detectably between the South and elsewhere.

**[Where the governor studies disagree](../reference.md#us-governors-term-limit-estimates).** Timothy Besley and Anne Case (1995) reported, for 48 states in 1950–86, that taxes and spending respond to a binding limit when a Democrat is in office. Their own update to 1997 (published 2003) keeps an effect on spending, +14.80 dollars a head (6.73; 1982 dollars, working-paper version), but not on taxes, −6.40 (4.28), and finds both drifting down over the period. Alt and coauthors offer a reason: early on, most limited governors were serving a single permitted term; later, more had survived an election, which pulls spending the other way. And John List and Daniel Sturm (2006) find last-term effects on environmental spending with opposite signs in different states, which a pooled average hides. (The *length* of a term is another lever: Ernesto Dal Bó and Martín Rossi, 2011, study terms assigned by lot in Argentina's Congress.)

**The crux.** Is what changes in a last term the missing election, or the kind of politician, and the kind of first term, that leads to one?

**What would move it.** Officials surprised, after they were elected, by the right to run again, as when a court strikes down a limit (Alt and coauthors' suggestion). If their work does not pick up, that embarrasses the missing-election side, which can reply that the surprise came too late in the term. If last-termers slacken more than equally seasoned survivors who can still run, that embarrasses the other side. The New York and Texas comparison is such evidence; the reply is that two states without limits are not twins of fourteen with them.

## Picture

![Two panels of attendance in percent, from invented data. Left, group averages: 83 for all seven members in their first term and 87 for the four in their last term, with an arrow pointing up. Right, each member: four lines falling from 94 to 90, 88 to 85, 97 to 95 and 81 to 78, and three open dots at 70, 74 and 77 for members who lost their seats](assets/03-01-fig1.svg)

The same invented data with opposite signs; the three open dots, members the voters removed, are the reason.

## Worked examples

**Example 1 (clean): one table, two signs.** Invented Norrimund limits assembly members to two terms. Seven members enter together. Their first-term attendance at votes, in percent, is 94, 88, 97, 81, 70, 74 and 77. The last three lose their seats. The other four attend 90, 85, 95 and 78 percent of votes in their last term.

- *Across groups:* last-termers average $348/4=87$, first-termers $581/7=83$. The gap is **+4**.
- *Within members:* the changes are $-4,-3,-2,-3$, a mean of **−3** (standard error 0.41, $t=-7.3$ on 3 degrees of freedom).
- *Reconcile:* the four survivors averaged 90 in their first term, 7 above the full class. So $+4=-3+7$, and the 7 is voters removing poor attenders.

*Check:* a regression with a dummy for each member also gives −3. Even that may overstate the limit's work, if the four had lucky first terms.

**Example 2 (hard): when the politician's own record misleads.** Invented Atherun's governors set a tax rate, and suppose its voters like it low. The rate is 5, plus a fixed type (standard deviation 0.8), plus this term's luck (0.6). Voters re-elect anyone whose first-term rate is below 5, which is half of them. In a last term governors set rates **0.3** higher: that is the truth.

- $\sigma=\sqrt{0.64+0.36}=1$ and $z=0$, so $\lambda=\varphi(0)/\Phi(0)=0.399/0.5=0.798$.
- *Last-termers against all first-termers:* $0.3-0.798(0.64)=$ **−0.211**. Wrong sign.
- *Within governors:* $0.3+0.798(0.36)=$ **0.587**. Right sign, nearly double the truth.

*Check:* 50,000 simulated governors give −0.211 (0.007) and 0.589 (0.005).

The extra 0.287 is luck that voters rewarded and that did not come back. More governors would only pin down the 0.587 more tightly. What would expose it is governors re-elected by the same voters who may still run a third time: their rates should drift up too, with no limit to blame.

## Watch out

- **You might think** comparing politicians with themselves deals with selection, **but actually** it removes only what is permanent, and voters reward luck as well.
- **You might think** fewer votes attended means worse service, **but actually** the estimate is about *measured* work; Fouirnaies and Hall say they cannot see what members do with the time instead.
- **You might think** a precise last-term estimate says what a country gains by dropping its limit, **but actually** it describes officials serving under one.

## One-liner

> A last term takes away the next election, but only voters hand out last terms: compare politicians with themselves to remove who they are, and with survivors who can still run to remove the good luck that got them there.

## Problems

**P1 (🟢)** *(Formal (a) · Exegetical (b).)* Read the estimate. Five mayors in invented Atherun reached a last permitted term. The share of public works each finished on time, in percent, first term and then last, was (62, 58), (70, 69), (55, 49), (66, 62) and (72, 67).

(a) Compute the within-mayor estimate of the last-term effect and its standard error (the standard deviation of the changes over $\sqrt{5}$). State the units.

(b) Three things besides the missing election may be true here. (i) Mayors who win twice are better organized than those who do not. (ii) Building delays grew everywhere in those years. (iii) Voters re-elected mayors whose first term had gone unusually well. Which does the comparison already remove? For each of the others, which way does it push the estimate? One line each.

**P2 (🟡)** *(Formal (a) · Exegetical (b).)* Diagnose. An **invented** memo from the clerk of Norrimund's assembly: "American research finds that legislators in their last permitted term miss 2.7 more votes in every hundred than they otherwise would. The reason is plain: nobody can vote them out. Our own two-term limit must be doing the same harm. Abolish it, and attendance across this assembly will rise by 2.7 points."

The memo reports the American estimate correctly: a fall in attendance of 2.70 points (standard error 0.53). In Norrimund's present assembly, 24 percent of members are in a last term.

(a) Take the estimate as given, and suppose it holds for these members too. By how much would the assembly's average attendance rise if its last-term members attended as they would with another election ahead? Give the figure and its 95 percent interval.

(b) In 80 words or fewer: name the quantity the American estimate measures, and two reasons, other than your answer to (a), why it does not tell the clerk what abolition would do.

**P3 (🔴)** *(Formal.)* Derivation, then evidence. Governors under a one-term rule spend $\mu$ on average. Being able to run again changes a governor's spending by $a$. Second-term governors differ from first-term ones by $s$ because of who survives an election, and by $e$ because of experience.

(a) In states with a two-term limit, show that average spending in second terms minus average spending in first terms is $s+e-a$.

(b) Which two comparisons with one-term states give $a$ and $s+e$? What must be true of the two sets of states?

(c) In Norrimund's provinces the averages are 8.0 under a one-term rule, and 7.1 and 7.5 in first and second terms under a two-term rule. Find $a$, $s+e$ and the gap in (a).

(d) Alt, Bueno de Mesquita and Rose's coefficients for log spending are −0.048 (first term, may run) and −0.041 (second term, may not run), each against first-term governors who may not run. What would a study confined to two-term states have reported, and what would it have been wrong to conclude? Two sentences.

<details>
<summary>Solutions</summary>

**P1** *(Formal (a) · Exegetical (b))*

(a) The changes are $-4,-1,-6,-4,-5$. Their mean is $-20/5=-4$.

Squared deviations from the mean: $0+9+4+0+1=14$, so the variance is $14/4=3.5$ and the standard error is $\sqrt{3.5/5}=0.84$. ($t=-4.8$ on 4 degrees of freedom.)

The estimate is a fall of 4 *percentage points* in the share of works finished on time.

**Must hit, strict (a):**

- −4 percentage points, standard error 0.84.

**Must hit, strict (b):**

- (i) is removed: being well organized is fixed about the mayor, so it is in both terms and cancels.

- (ii) is not removed. It is a trend, and it pushes the estimate *down*: the last term always comes second.

- (iii) is not removed. The good luck of the first term fades, which also pushes the estimate *down*.

**Accept:** "makes the fall look bigger than the limit's own effect" for "pushes the estimate down". "Regression to the mean" for (iii).

**Wrong turns:** "The comparison is within mayors, so all selection is gone": what is gone is selection on permanent traits. Treating the small standard error as an answer to (ii) or (iii): it measures how much the five changes scatter, not what caused them. Writing "4 percent".

**Model answer (b):** (i) Removed: it is the same in both of a mayor's terms. (ii) Not removed: later terms would have been worse anyway, so the estimate is too negative. (iii) Not removed: an unusually good first term would have faded anyway, so again the estimate is too negative.

---

**P2** *(Formal (a) · Exegetical (b))*

(a) Only last-term members are affected, and they are 24 percent of the assembly: $0.24\times 2.70=0.65$ points.

The interval for the estimate is $2.70\pm1.96(0.53)$, from 1.66 to 3.74. Multiplied by 0.24, it runs from 0.40 to 0.90 points.

**Must hit, strict (a):**

- About 0.65 points, from about 0.4 to 0.9: roughly a quarter of what the memo promises.

**Must hit, strict (b):**

- The estimate is the effect of *serving in a last permitted term*, on members who reached one, against the same members with another election ahead.

- Any two of these. Abolition also changes *who* sits in the assembly, and for how long. The estimate is about members whom voters had already kept, not about all members. It comes from other legislatures, where the rewards for attending may differ. Without a limit members still have a last term, since they retire or give up.

**Accept:** "members in earlier terms may behave differently once no limit lies ahead of them"; "last-term members may be doing other work, so attendance is not the whole of the harm".

**Wrong turns:** attacking the American estimate, which the memo reports correctly: the trouble is what the memo uses it for. Repeating (a) as one of the two reasons in (b). Saying that the memo is wrong because abolition would *lower* attendance: nothing here shows that either.

**Model answer (b):** It measures what being barred from another election does to members now serving a last permitted term. Abolition is a different treatment. First, it would change who sits in the assembly and for how long, since members now barred could stay. Second, members without a limit also stop at some point, and in the term before they retire they too have no election ahead, so some last terms would remain.

(Fouirnaies and Hall themselves say that their estimates do not show what limits do to a legislature's total work.)

---

**P3** *(Formal)*

(a) Under a two-term limit, a first-term governor may run again, so the first-term average is $\mu+a$.

A second-term governor may not run again, so there is no $a$, but has survived an election and gained experience: the average is $\mu+s+e$.

Subtract: $(\mu+s+e)-(\mu+a)=s+e-a$. ∎

(b) *First terms under the two rules:* $(\mu+a)-\mu=a$. Same term, different prospects.

*Second terms under the two-term rule against the one-term rule:* $(\mu+s+e)-\mu=s+e$. Same prospects, different terms.

Both need $\mu$ to be the same in the two sets of states: apart from the rule, they would spend alike, and the rule must not change who runs for governor in the first place.

(c) $a=7.1-8.0=-0.9$ and $s+e=7.5-8.0=-0.5$. The gap is $7.5-7.1=+0.4$. *Check:* $-0.5-(-0.9)=+0.4$.

(d) Second terms minus first terms: $-0.041-(-0.048)=+0.007$, less than 1 percent of spending.

**Must hit, strict:**

- (a) The first term carries $a$, the second carries $s+e$, and only one of them each.

- (b) Both comparisons named, and the assumption that the two sets of states would otherwise spend alike.

- (c) $a=-0.9$, $s+e=-0.5$, gap $+0.4$.

- (d) About $+0.007$, close to nothing. It would be wrong to conclude that the prospect of an election does nothing to spending, because two effects of similar size cancel.

**Accept:** in (b), "the same states before and after they changed the rule", with the assumption that nothing else changed. In (d), "0.7 percent".

**Wrong turns:** in (a), $a-(s+e)$, the sign reversed. In (c), reading $+0.4$ as the effect of losing the election: that effect is $-a=+0.9$. In (d), "governors in last terms spend no more, so voters have no hold on them". Adding the two coefficients instead of subtracting them.

**Model answer (d):** It would have reported that governors spend about 0.7 percent more in second terms, which is close to nothing. It would have been wrong to conclude that elections do not restrain spending: losing the next election goes with about 5 percent more, surviving the last one with about 4 percent less, and the two nearly cancel.

(The paper prints no standard error for this difference, but reports that a test does not reject two effects of equal size. The authors use the same arithmetic to explain why Besley and Case's estimate faded as states moved from one term to two.)

</details>

## Flashback

**From Lesson [2.4](02-04-reading-an-rd-study.md) (Reading an RD study):** *(Formal (a) · Exegetical (b).)* In **invented** Limbrasol, only races within 2 points are ever disputed, and sitting officials settle them. Percent of seats party A won next time and last time, by its margin today (cell averages; ignore sampling error):

| Margin today, in points | −5 | −3 | −1.5 | −0.5 | 0.5 | 1.5 | 3 | 5 |
|---|---|---|---|---|---|---|---|---|
| Won next time | 35 | 39 | 39 | 41 | 54 | 56 | 56 | 60 |
| Won last time | 40 | 44 | 43 | 45 | 55 | 57 | 56 | 60 |

(a) In each row, find the jump at zero from straight lines through the two cells nearest zero on each side, then through the two farthest.

(b) An invented author: "My estimate hardly moves when I cut the window from 6 points to 2, so it can be trusted." In 80 words or fewer: what does that check test, what did it miss, and what must hold for the far cells' estimate to be right?

<details>
<summary>Solution</summary>

(a) Every line climbs 2 per point.

*Next time.* Near cells: $54-1=53$ and $41+1=42$, a jump of **11**. Far cells: $56-6=50$ and $39+6=45$, a jump of **5**.

*Last time.* Near cells: $55-1=54$ and $45+1=46$, a jump of **8**. Far cells: $56-6=50$ and $44+6=50$, a jump of **0**.

**Must hit, strict (a):**

- 11 and 5; 8 and 0; lines carried to zero.

**Must hit, strict (b):**

- It tests the *fit*: a bend does less harm in a narrower window. (All four cells give 11.9 for next time, against 11.)

- It missed the *comparison*. Today's result cannot change who won last time, yet that [placebo outcome](../reference.md#placebo-outcome) jumps, and only where counts are disputed. Every window around zero contains those races.

- The far cells are a [donut](../reference.md#donut-rd). It needs lines that stay straight across the hole, and seats beyond it that were alike beforehand.

**Accept:** "a steep climb inside half a point could also make these cells", if the answer adds that the 11 is then no safer.

**Wrong turns:** $54-41=13$, which counts slope as jump. $11-8=3$: a point of past wins need not be worth a point of future ones. "The 5 is for safer seats": it still aims at a tie. "Officials cheated": the table shows a difference, not who made it.

**Model answer (b):** Shrinking the window looks for a bend, and finds little. It cannot see that the seats differed beforehand: past wins jump by 8 where counts are disputed, and not at all farther out. Both windows contain those races, so stable is not sound. Dropping them gives 5, which is right only if the lines run straight across the gap and nothing was sorted beyond 2 points.

</details>

## Connections

- **Backward:** [1.1](01-01-what-an-empirical-political-economy-paper-claims.md) asked for the [estimand](../reference.md#estimand) before the comparison, and here two comparisons with one estimand gave opposite signs. [1.2](01-02-why-political-treatments-are-never-assigned.md)'s [selection into political treatment](../reference.md#selection-into-political-treatment) comes from voters this time. [2.1](02-01-the-close-election-rd.md) met a cousin of the problem: [who runs again](../reference.md#conditioning-on-running-again) is itself a result of the last election.
- **Forward:** [3.2](03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) and [3.3](03-03-staggered-adoption-and-the-political-reform-literature.md) take up what this lesson borrowed from Alt and coauthors: states that change a rule, and choose when. [5.2](05-02-audits-transparency-and-electoral-punishment.md) asks whether mayors who may run again steal less, with [audits drawn by lot](../reference.md#audit-lottery-design) to measure it (Claudio Ferraz and Frederico Finan, 2011).
- **Sideways:** the test joins two courses. [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md) says a last term removes the sanction, and [4.2](../../political-economy/lessons/04-02-career-concerns-and-pandering.md) that it removes the pandering too. [`econometrics` 4.1](../../econometrics/lessons/04-01-panel-data-fixed-effects.md) says what a fixed effect cannot remove. [`comparative-politics` 4.7](../../comparative-politics/lessons/04-07-backsliding-by-elected-incumbents.md) studies rulers who remove the limit instead.
