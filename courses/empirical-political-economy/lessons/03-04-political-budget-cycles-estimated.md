# Empirical Political Economy · Lesson 3.4: Political budget cycles, estimated

> ⏱ ~15 min · Module 3: Rules, reforms and accountability · Builds on: [3.2](03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [3.3](03-03-staggered-adoption-and-the-political-reform-literature.md), [`political-economy` 4.6](../../political-economy/lessons/04-06-political-budget-cycles.md), [`econometrics` 4.1](../../econometrics/lessons/04-01-panel-data-fixed-effects.md) · Unlocks: [5.2](05-02-audits-transparency-and-electoral-punishment.md), [6.4](06-04-what-filtering-does-to-a-literature.md)

## Why this matters

Every seat in the US House is contested on the same November day, every second year. So no comparison of districts can show what an election year does to federal spending: whenever a general election comes, they all vote. To see whether budgets move with the vote, you need places that vote at different times.

## The idea

[`political-economy` 4.6](../../political-economy/lessons/04-06-political-budget-cycles.md) gave three theories of the [political budget cycle](../../political-economy/reference.md#political-budget-cycles), each with its own fingerprint. If voters can be fooled, there is a [boom before the vote](../../political-economy/reference.md#opportunistic-cycles), whoever governs. If a government is [signaling competence](../../political-economy/reference.md#competence-signaling), visible items in the budget move before the vote, most where voters cannot see the cost. If parties [want different things](../../political-economy/reference.md#rational-partisan-cycles), the movement comes after the vote, in the winner's direction.

The [test](../reference.md#budget-cycle-test) starts the same way for all three: compare a place in its election year with the same place in other years, and ask whether places that did *not* vote that year moved as well.

One contrast with [3.3](03-03-staggered-adoption-and-the-political-reform-literature.md). A reform is adopted and stays. An election is a [recurring treatment](../reference.md#recurring-treatment): on, off, on again. This is not staggered adoption, and 3.3's repairs, which look for places *not yet* treated, do not carry over as they stand.

## The design

**Estimand.** The difference between what a government spends, or borrows, in an election period and what it would have spent or borrowed then with no election near. Say two things more. Is it the *total* or the [*composition*](../reference.md#total-against-composition), what the money buys? And is it measured from a normal year, or from the year after, when the bill is paid?

**Comparison.** Places voting this year against places not voting this year, each measured from its own usual level.

**Identifying assumption.** Without the election, places voting this year would have changed as the others did, and nobody chose the date because of the budget or the economy. *In words:* the calendar tells you who votes this year, and nothing else about the year.

**Result.** Include an effect for every place and every year ([`econometrics` 4.1](../../econometrics/lessons/04-01-panel-data-fixed-effects.md)).

*First,* if all places vote in the same years, "election year" is a sum of year dummies, and its coefficient cannot be estimated. *In words:* [year effects absorb a national election](../reference.md#year-effects-absorb-a-national-election), along with everything else that happened that year. Dropping the year effects does not solve this. It hides it, by crediting the election with the whole year.

*Second,* suppose an election adds $c$ to spending in its own year and $a$ in the year after, and two towns each vote once, a year apart. Then the estimate is

$$\hat\beta = c - \frac{a}{2} .$$

*In words:* [last year's voter](../reference.md#year-after-contamination) is part of the comparison for this year's. If that town is now cutting back ($a < 0$), the cycle looks larger than it is.

[Staggered local calendars](../reference.md#staggered-local-calendars) cure the first problem, not the second. Two towns live under one national economy, and only one of them votes. The price: the answer is about local budgets, which often have little room to borrow.

[Dates can be chosen](../reference.md#endogenous-election-dates). A government able to call the vote may wait for good times, and good times bring in revenue. Its election years then differ for reasons that are not the election. Use dates fixed by law, or only elections held on schedule.

Short panels have a trap of their own. Budgets depend on last year's budget, and with a lagged outcome *and* place effects a short panel gives biased estimates ([strict exogeneity](../../econometrics/reference.md#strict-exogeneity) fails by construction). Papers therefore also report an estimator built for that case.

**What would falsify it.** The same movement in years with no election near, or in items no voter could notice.

**Whom it is about.** Governments in the sample that hold contested elections on dates we know.

## The evidence

**[New and old democracies](../reference.md#new-and-old-democracies-cycle-estimates).** Adi Brender and Allan Drazen (*Journal of Monetary Economics*, 2005; figures from their working paper of June 2005). *Compared:* a central government's election years with its other years, 1960–2001, given last year's balance and the state of the economy. (Year effects were tested, found insignificant and dropped.) *Assumption:* apart from the vote, election years are like other years. *Finding,* for the budget balance in percent of GDP, where a negative number is a *worse* balance:

| Democracies | Election-year effect | Countries | Country-years |
|---|---|---|---|
| All | $-0.352$ (0.123) | 68 | 1,616 |
| New: a country's first four elections after the transition | $-0.868$ (0.273) | 36 | 415 |
| Old | $-0.109$ (0.135) | 32 | 1,105 |

New democracies are observed for only about 12 years each, so the short-panel problem is live; the estimator built for it gives $-0.387$, $-0.805$ and $-0.180$. In new democracies spending rises, by 0.747 (0.292); in old ones it is revenue that dips, by 0.223 (0.118). The authors' reading is experience: after a few elections, voters and the press recognize the maneuver.

*Critique.* New democracies differ from old ones in much besides practice at voting, so the split compares kinds of country. Some governments choose their dates. And every outcome is a total. *Reply.* The split survives among less developed countries alone: $-0.848$ (0.296) for new, $-0.130$ (0.314) for old, though with so few countries that gap is not itself significant (our arithmetic). In new democracies, elections held on schedule show $-0.839$ (0.325) and the others $-0.931$ (0.468). On totals the authors agree. They do not claim that older democracies are free of manipulation, only that none shows in the aggregate balance.

**One country, month by month.** Akhmed Akhmedov and Ekaterina Zhuravskaya (*Quarterly Journal of Economics*, 2004). This one was read only in abstract, so no sizes are given. *Compared:* Russia's regions, monthly, 1996–2003, around regional elections. *Assumption:* a region about to vote would otherwise have spent as other regions did that month. *Finding:* spending expands and then contracts sharply, within about two months of the vote on each side, and shifts toward cash paid directly to voters. The swing is smaller where government is more transparent and voters better informed, and it shrinks over time. Why did others find less? [Annual data average a short cycle away](../reference.md#short-cycle-in-annual-data). *Critique.* It is one country in an unusual decade, and a region may have a say in when it votes. *Reply.* Regions of one country share their national shocks; the countries in a world panel do not.

**What is contested.** *Is the line really new against old?* James Alt and David Lassen (2006) study 19 OECD countries in the 1990s: the balance follows elections where budgets are less transparent, not where they are more so. *Does a flat balance settle it?* Allan Drazen and Marcela Eslava (2010) find that across all Colombian municipalities, spending targeted at voters rises before elections while other spending contracts. *How big is it?* Andrew Philips (2016) pools 1,198 estimates from 88 studies: statistically significant and, in the author's own reading, small. (All three from abstracts.)

So, of the three fingerprints: budgets do move before votes in some places; how much, and why, is disputed; and neither main study tests the partisan one in depth.

**The crux.** Do cycles fade because voters have *practice*, or because they have *information*? In most countries the two arrive together.

**What would move it.** Places where they come apart: old democracies with opaque budgets, new ones with open books, or a disclosure rule that reaches equally experienced towns at different dates. Alt and Lassen's less transparent countries embarrass the practice reading. Its defenders can point to Brender and Drazen's OECD sample, where the effect falls from $-0.267$ (0.124) to $-0.108$ (0.125) once Greece, Portugal, Spain and Turkey, whose democracies are newer, are set aside. Cycles that shrink vote by vote under unchanged disclosure would embarrass the information reading. Its defenders would answer that the press improves with every election too.

## Same behavior, different calendar

![Two rows, each following an invented region for 24 months. In both, spending is 24 percent above normal in the two months up to the vote and 24 percent below in the two months after. Top row: the vote is at the end of June of year 1, all four unusual months fall inside year 1, and both annual totals are unchanged. Bottom row: the vote is at the end of December of year 1, so year 1 is 4 percent above normal and year 2 is 4 percent below](assets/03-04-fig1.svg)

*Computed for an invented region: the months behave identically, but annual data see a cycle only in the lower row.*

Brender and Drazen split their election years the same way. Votes in the second half of the year go with $-0.546$ (0.167), votes in the first half with $-0.162$ (0.165). The gap has the expected sign, though it is not itself clearly significant.

## Worked examples

**Example 1 (clean): an average that belongs to nobody.** Invented Sternimel has 40 towns, watched for 24 years. Each votes every fourth year, on its own calendar. Thirty have voted for generations; ten began after a reform. The data are simulated, with a true election-year effect on the balance, in percent of revenue, of $-0.1$ in the old towns and $-0.9$ in the new ones.

- All towns together: $-0.306$ (standard error 0.101).
- Old towns: $-0.102$ (0.104). New minus old: $-0.815$ (0.159), so new towns $-0.917$.

Every town votes equally often, so the pooled number weights the groups by their share of towns:

$$0.75(-0.102) + 0.25(-0.917) = -0.306 .$$

It is the effect in no town. "Election years cost 0.3" and "established towns show no detectable cycle" come from the same 960 numbers. Ask who is in the average before quoting it.

**Example 2 (hard): paying the bill next door.** Two towns in invented Benumar, four years, no noise. The first votes in year 2, the second in year 3. The truth: spending is 3 higher in an election year and 2 *lower* in the year after ($c = 3$, $a = -2$).

| Spending | Year 1 | Year 2 | Year 3 | Year 4 |
|---|---|---|---|---|
| First town | 20 | **24** | 19 | 22 |
| Second town | 16 | 17 | **20** | 16 |

Compare the towns when the first votes, then when the second does, and halve the difference:

$$\hat\beta = \tfrac12\big[(24 - 17) - (19 - 20)\big] = \tfrac12(7 + 1) = 4 ,$$

not 3. In year 3 the first town is the comparison, and it is tightening its belt, so the second looks more extravagant than it is. The formula agrees: $3 - (-2)/2 = 4$.

*Repair.* Add an indicator for "voted last year". The regression then returns $3$ for the election and $-2$ for the year after, exactly.

Which number is "the cycle"? Against a normal year, 3. From the top to the bottom, 5. The uncorrected 4 is neither.

## Watch out

- **You might think** year effects take care of timing, **but actually** they remove only what the places share. A neighbor's hangover is not shared.
- **You might think** a flat balance means no cycle, **but actually** a government can shift money toward what voters see, cut what they do not, and leave the total alone.
- **You might think** a small annual estimate means weak behavior, **but actually** the calendar may have added a boom and its bust together.

## One-liner

> To see a budget cycle, compare places that vote at different times, on dates nobody picked for the budget, and say whether you are watching the total or the mix, by the month or by the year.

## Problems

**P1 (🟢)** *(Formal.)* Use the table from Brender and Drazen in this lesson (effects on the balance, percent of GDP; negative is worse).

(a) The new and the old group share no countries. Is the *difference* between their election-year effects statistically distinguishable from zero? Give the difference, its standard error and $z$.

(b) Give the 95 percent interval for old democracies. May you write "established democracies have no budget cycle"? Answer in two sentences.

(c) The first row has 96 more country-years than the other two together: later years of countries that began as new democracies, after their fourth election. What does $-0.352$ describe? One or two sentences.

**P2 (🟡)** *(Formal (a) · Exegetical (b), (c).)* Diagnose. In Benumar each town votes every four years, and different towns vote in different years. The estimates below allow for town and year effects. An **invented** statement by the finance minister:

> "In our 140 towns nothing happens at election time. Neither total spending nor the balance changes in an election year: each estimate is 0.0 percent of spending, with a standard error of 0.2. There is no electoral cycle in Benumar."

An annex to the statement adds that street works, a fifth of all spending, are 9 percent higher in election years (standard error 3), and that the extra work is done before the vote.

(a) Taking total spending as unchanged, by what percent does *the rest* of spending change in an election year?

(b) Which of the three fingerprints fits the annex best, and which does it not fit? What is wrong with the minister's last sentence? Three sentences.

(c) Give one explanation of the street works that has nothing to do with winning votes, and a comparison that would test it. 60 words or fewer.

**P3 (🔴)** *(Formal.)* A region spends $b$ extra in each of the two months ending with the election and $b$ less in each of the two months after it. The election is at the end of month $m$ of the calendar year.

(a) Find the change in *that calendar year's* total spending, against a normal year, for $m = 12$, $11$, $6$ and $1$.

(b) Let $b$ be 24 percent of a normal month's spending. Express each answer in (a) as a percent of a normal year's spending.

(c) Twelve such regions vote at the ends of twelve different months. What average election-year effect would annual data show?

(d) Annual studies report smaller cycles than monthly ones. What may a review conclude from that, given (c), and what may it not? 50 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) Difference, new minus old: $-0.868 - (-0.109) = -0.759$. With no country in common, the two estimates can be treated as independent, so

$$\text{s.e.} = \sqrt{0.273^2 + 0.135^2} = 0.305, \qquad z = \frac{-0.759}{0.305} = -2.5 .$$

Beyond $1.96$: **yes**, distinguishable at the 5 percent level.

(b) $-0.109 \pm 1.96(0.135)$, or **from $-0.37$ to $0.16$**. No: the interval contains zero, but also a worsening as large as the all-country average of 0.352.

(c) It is an average over unlike country-years: old democracies, new ones in their first four elections, and new ones later on. It need not be the effect in any of these groups, and neither of the two estimated separately is close to it.

**Must hit, strict:**

- (a) The difference is tested with its own standard error: $-0.759$, about 0.305, $z$ about $-2.5$.

- (b) The interval, and "no", because values that matter lie inside it.

- (c) A mixture of groups with different effects, not the effect in a typical democracy.

**Accept:** in (b), as a second reason, that the outcome is a total, so the mix of spending could still move, or that the lesson reports a dip in revenue.

**Wrong turns:** in (a), "one is significant and the other is not, so they differ". [Test the difference](../reference.md#difference-between-two-estimates), not the stars: two estimates can fall on either side of the line and be statistically indistinguishable. Adding the standard errors (0.408) instead of their squares.

---

**P2** *(Formal (a) · Exegetical (b), (c))*

(a) Street works are 20 percent of spending, so 9 percent more of them is $0.20 \times 9 = 1.8$ percent of all spending. The total is unchanged, so the other 80 percent gives up 1.8 percent of the total:

$$-\frac{1.8}{0.80} = -2.25 \text{ percent.}$$

**Must hit, strict (a):**

- $-2.25$ percent, with the 1.8 divided by the 80 percent share.

**Must hit, strict (b):**

- Best fit: competence signaling, since a visible item rises before the vote and the rest of the budget pays for it.

- Poor fit: the partisan account, whose movement comes after the vote and takes the winner's direction.

- The minister's evidence is about the total and the balance; the sentence is about any cycle. Composition moved.

**Must hit, strict (c):**

- A cause that arrives in each town's own election year without being aimed at voters.

- A comparison in which that cause and the vote give different predictions.

**Accept:** in (b), voters who are fooled by what they see, as an equally good fit: a visible rise before the vote does not separate the first two theories.

**Wrong turns:** "0.0 is not significant, so the study lacks power." It does not: by [the usual rule](../reference.md#minimum-detectable-effect) of 2.8 standard errors, a change of about 0.6 percent of spending would probably have been found. In (c), "spring weather" or "a national road grant that year": every year has a spring, and year effects remove what all towns share.

**Model answer (b):** The annex fits competence signaling, or voters who judge by what they see: a visible item rises before the vote. It does not fit the partisan account, which puts the movement after the vote. The minister shows that the *total* is flat, and concludes that nothing moved.

**Model answer (c), one of several:** Each council writes a four-year works plan when it takes office, so projects finish in its last year whoever is watching. Test: compare street works with repairs inside the waterworks under the same plans. The plan predicts that both rise; vote-seeking predicts only the visible one.

---

**P3** *(Formal)*

(a) Of the two boom months, $\min(m, 2)$ fall inside the calendar year. Of the two lean months, $\min(12 - m, 2)$ do. So the change is

$$b\,\big[\min(m, 2) - \min(12 - m, 2)\big] .$$

| $m$ | Boom months inside | Lean months inside | Change |
|---|---|---|---|
| 12 | 2 | 0 | $+2b$ |
| 11 | 2 | 1 | $+b$ |
| 6 | 2 | 2 | $0$ |
| 1 | 1 | 2 | $-b$ |

(b) A normal year is twelve normal months, so $b$ is $24/12 = 2$ percent of a normal year. The changes are **$+4$, $+2$, $0$ and $-2$ percent**.

(c) For $m = 2$ to $10$ the change is zero. The sum over twelve regions is $2b + b - b = 2b$, and the average is $2b/12 = b/6$, or **0.33 percent** of a normal year, from monthly swings of 24 percent.

(d) The two kinds of study need not disagree, because a large, short cycle produces a small annual estimate. It does not follow that every small annual estimate hides one.

**Must hit, strict:**

- (a) The four changes, with the lean months counted as well as the boom months.

- (b) $b$ is 2 percent of a normal year; 4, 2, 0 and $-2$ percent.

- (c) $b/6$, or 0.33 percent.

- (d) Both halves: no necessary conflict, and no licence to read every small annual estimate as a large monthly cycle, since a weak cycle gives a small one too.

**Wrong turns:** treating the annual figure as the monthly one divided by twelve, which forgets that the lean months cancel the boom. Forgetting that with $m = 1$ one boom month falls in the *previous* year.

**Model answer (d):** The gap is what one large, short cycle would produce, so the studies need not conflict. But small annual effects are also what weak cycles produce. Only monthly data, or annual data split by when in the year the vote falls, can tell the two apart.

</details>

## Flashback

**From Lesson [3.2](03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) (Electoral rules changed: diff-in-diff on reforms):** *(Formal (a), (b) · Exegetical (c).)* In some regions of invented Obrisand, the assembly voted on replacing one-member districts with three-member ones. Group averages, before and after:

| The switch was | Spending on broad programmes per resident, before | After | Change in a new party's vote (points) |
|---|---|---|---|
| Adopted | 40 | 49 | $+13$ |
| Defeated | 38 | 44 | $+10$ |
| Never proposed | 42 | 46 | $+4$ |

(a) Estimate the reform's effect against the regions where it was never proposed. Then run the placebo test that the defeated regions allow.

(b) Suppose the placebo gap is all due to the new party, worth $\beta$ per point in every region; the reform does not affect its vote, and everything else moves in parallel. Find $\beta$ and the reform's effect.

(c) A defender of (a) replies: "In the defeated regions, the *threat* of reform had already moved spending." What pattern over time would support the defender, and what pattern would support (b)? Two sentences.

<details>
<summary>Solution</summary>

(a) *Reform:* $(49-40)-(46-42)=9-4=+5$. *Placebo:* $(44-38)-(46-42)=6-4=+2$, where the rule never changed. Something other than the new rule is moving spending.

(b) With no reform in the defeated regions, their gap is bias alone:

$$2=\beta(10-4)\quad\Longrightarrow\quad \beta=\tfrac13 .$$

The bias in the first estimate is $\tfrac13(13-4)=3$, so $\tau=5-3=2$.

*Check.* Adopted against defeated gives $9-6=3$, of which the new party's extra 3 points explain $\tfrac13\times3=1$. That leaves 2.

**Must hit, strict (a), (b):**

- $+5$ and $+2$; $\beta=\tfrac13$; $\tau=2$.

(c) The table fits both stories. Timing separates them.

**Must hit, strict (c):**

- Threat: in the defeated regions the gap opens when the switch is proposed and fades once it is voted down.

- New party: the gap follows the party's vote, whatever the date of the proposal, and outlasts the defeat.

**Accept:** in (c), any pattern that ties one story to the dates of the proposal and the defeat, and the other to the party's growth.

**Wrong turns:** $5-2=3$, which subtracts the [placebo](../reference.md#failed-reform-placebo) whole, as if the new party had grown equally in both groups. Concluding from the placebo that the reform did nothing.

**Model answer (c):** If the threat did it, spending in the defeated regions pulls away when the switch is proposed and falls back after the vote is lost. If the new party did it, the gap grows in step with the party's vote, before any proposal and after the defeat alike.

</details>

## Connections

- **Backward:** [3.2](03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) and [3.3](03-03-staggered-adoption-and-the-political-reform-literature.md) studied [reforms that stay](../reference.md#staggered-political-reform). Here the treatment leaves again, and last year's treated town is this year's comparison. Stating the [estimand](../reference.md#estimand), total or mix, month or year, is [1.1](01-01-what-an-empirical-political-economy-paper-claims.md)'s habit, and here it decides the answer.
- **Forward:** [5.2](05-02-audits-transparency-and-electoral-punishment.md) takes up the information half of the crux, with [audits](../reference.md#audit-lottery-design) published before some votes and after others. [6.4](06-04-what-filtering-does-to-a-literature.md) asks what a pool like Philips's 1,198 estimates can show once some results are likelier to be printed than others.
- **Sideways:** [`political-economy` 4.6](../../political-economy/lessons/04-06-political-budget-cycles.md) asks whether voters would gain if such cycles were banned; no estimate here answers that. The estimator for short panels is the one [`econometrics` 4.2](../../econometrics/lessons/04-02-first-differencing-random-effects.md) mentions: difference the data, then use earlier values as instruments.
