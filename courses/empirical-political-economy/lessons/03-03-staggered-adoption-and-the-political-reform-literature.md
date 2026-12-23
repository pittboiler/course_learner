# Empirical Political Economy · Lesson 3.3: Staggered adoption and the political reform literature

> ⏱ ~15 min · Module 3: Rules, reforms and accountability · Builds on: [3.2](03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [1.3](01-03-measurement-before-identification.md), [`econometrics` 4.5](../../econometrics/lessons/04-05-staggered-adoption-modern-did.md), [`comparative-politics` 4.5](../../comparative-politics/lessons/04-05-waves-of-democratization.md), [`political-institutions` 6.1](../../political-institutions/lessons/06-01-bureaucracy-merit-and-patronage.md) · Unlocks: [3.4](03-04-political-budget-cycles-estimated.md), [3.6](03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md), [6.4](06-04-what-filtering-does-to-a-literature.md), [6.5](06-05-the-replication-and-pre-registration-turn.md)

## Why this matters

In September 2026, 36 US states asked voters for identification at the polls: 24 for a photo, 12 for a photo or another document (National Conference of State Legislatures, 3 September 2026). They did not begin on the same day. Recall elections, direct primaries, campaign-finance limits and civil-service laws also spread state by state. That calendar looks like a gift to difference-in-differences. Read carelessly, it subtracts one state's effect from another's.

## The idea

When a reform arrives in many places on many dates, a place that has not moved yet can stand in for one that just did. [`econometrics` 4.5](../../econometrics/lessons/04-05-staggered-adoption-modern-did.md) showed the catch. The usual regression, with an effect for every place and every year, also runs a comparison it should not: late adopters against early ones, who already have the law. If the early adopters' effect is still moving, that movement is charged to the latecomers. This lesson asks which way that pushes a political estimate, what the modern fix repairs, and what it cannot touch: *why* places adopted when they did.

## The design

**Estimand.** The average effect of having the law, over the state-years that have it. With many dates and changing effects there is a separate effect for each adoption date in each year, and "the effect" is a weighted average of them. Ask whose. ("Treated" means "has the law", not "obeys it".)

**Comparison.** In a [staggered reform](../reference.md#staggered-political-reform), each group of adopters against places *not yet* treated, or never treated, over the same years.

**Identifying assumption.** Without the law, each group of adopters would have moved in parallel with the places not yet treated, and nobody reacts to the law before having it. *In words:* a place's adoption date tells you nothing about where its outcome was heading.

**Result.** The two-way fixed-effects coefficient is an average of two-group, before-and-after comparisons, with positive weights that sum to one ([Goodman-Bacon](../../econometrics/reference.md#goodman-bacon-decomposition), 2021). One kind is forbidden, late adopters against early ones, because it estimates

$$\text{the late adopters' effect} \;-\; \text{the change in the early adopters' effect}.$$

Rewrite the same coefficient as an average of *effects*, and some state-years, typically an early adopter's latest, can get a [negative weight](../../econometrics/reference.md#negative-weights-under-staggered-adoption) (de Chaisemartin and D'Haultfœuille, 2020). *In words:* where effects **grow** after adoption, the forbidden comparison comes out too small; where they **fade**, too large. [The whole coefficient errs the same way](../reference.md#which-way-the-two-way-coefficient-errs) if all groups follow one path, except under a lopsided calendar (few early adopters, most places near the very end). If paths differ between groups, neither direction is guaranteed.

Moving effects are the normal case in politics. Candidates suited to an open primary take several elections to appear, so its effect grows. A party hurt by a rule finds a way around it, so that effect fades.

**What to do instead.** Estimate each group's effect against clean controls only, then average (Callaway and Sant'Anna, 2021; Sun and Abraham, 2021; Borusyak, Jaravel and Spiess, 2024, who impute each treated place's missing outcome from untreated data). Where effects are the same across groups and over time, the old regression was fine. And [once every place has adopted](../reference.md#no-untreated-left), nothing untreated is left: later effects need a further assumption, whatever the software prints.

**What no estimator repairs.**

1. *[Adoption follows seats](../reference.md#adoption-follows-seat-interests).* Rules often change when that [suits those in office](../../political-institutions/reference.md#seat-maximizing-view-of-reform). Civil-service laws are the warning: [`political-institutions` 6.1](../../political-institutions/lessons/06-01-bureaucracy-merit-and-patronage.md) reports partisan competition rising *before* US states adopted them. A comparison with later adopters would credit the law with whatever that competition was already changing.
2. *[Copied adoption](../reference.md#copied-adoption).* If places without the law imitate those with it, the control group is partly treated, a breach of [SUTVA](../../econometrics/reference.md#sutva). If one shock hits them all, adoption dates bunch with no copying at all ([diffusion against common shocks](../../comparative-politics/reference.md#diffusion-vs-common-shocks)). A map of adoption cannot tell the two apart. What can: an outcome that moves when a *neighbour's* law starts, in places the shock missed.
3. *[Bundled laws](../reference.md#bundled-reform).* One election act changes ID, registration and early voting together. The estimand is then the act.
4. *[Which date?](../reference.md#which-date-is-the-treatment-date)* Passed, in force, first used, or suspended by a court.

**What would falsify it.** Effects "before" adoption, or a change among the not-yet-treated that coincides with a neighbour's law.

**Whom it is about.** Adopters, weighted by how long they are observed, so early adopters count most.

## The evidence

**One question, four papers: [strict voter-ID laws and turnout](../reference.md#voter-id-turnout-estimates).** "Strict" means that a voter without ID cannot cast a regular ballot. Standard errors are in parentheses.

| Study | Compared | Estimate |
|---|---|---|
| Hajnal, Lajevardi and Nielson 2017 | 2006–2014 survey respondents, matched to voting records, in states with and without strict *photo* laws, given controls | Logit coefficients, general elections then primaries. Law, all voters: −0.277 (0.285), 0.062 (0.113). Law × Latino: −0.256 (0.086), −0.363 (0.118). Law × Black: 0.317 (0.173), −0.164 (0.080) |
| Cantoni and Pons 2021 (abstract) | the same voters before and after strict laws, 2008–2018, against other states: 1.6 billion observations; voter, state and year effects | Points of turnout, 95 percent intervals. All voters: −0.1 (−3.0 to 2.8). Nonwhite relative to white: +1.4 (−0.5 to 3.2) |
| Grimmer and Yoder 2022 (2020 manuscript) | North Carolina registrants with no matching state ID (3 percent) against others of the same voting history, race and age group | Points of turnout. 2016 primary, law in force: −0.7 (0.1). Law suspended: −2.6 (0.1) in the 2016 general election, −1.7 (0.1) in 2018's |

The first paper concluded that such laws lower minority turnout. Grimmer, Hersh, Meredith, Mummolo and Nall (2018) reopened its data. Turnout had not been validated anywhere in 2006, or in Virginia in 2008; respondents who matched no record were dropped; Arizona had a wrong first year. In a placebo test, the laws "lowered" general-election turnout before they existed. The first paper's own appendix model, which adds state effects, has them *raising* turnout for every group, by 10.9 points for white and 6.5 for Latino voters: implausibly large, say the critics. After corrections the 95 percent intervals were mostly 8 to 10 points wide. Their verdict: these data support no firm conclusion, positive, negative or null.

*Critique of the 2021 null.* The average is mostly about people who have ID. Campaigns, which became 4.7 points likelier to contact nonwhite voters, may have offset a real deterrent. And an interval that reaches −3.0 is not zero. *Reply.* Whether an election's turnout moves *is* the aggregate question, and the authors report the campaign response themselves.

None of this turned on negative weights. It turned on [measured turnout](01-03-measurement-before-identification.md), on dates, on who is compared with whom (North Carolina's −0.7 is −7.8 before voting histories are matched), and on [whose average](../reference.md#average-effect-and-affected-minority) is wanted.

**[Forty-nine panel studies, re-estimated](../reference.md#reanalysis-of-panel-studies).** Chiu, Lan, Liu and Xu (*American Political Science Review*, 2026) took 102 panel articles from three political science journals, 2017–2023. Of these, 64 used two-way fixed effects with a yes-or-no treatment; 49 could be reproduced: 13 staggered, 9 with one date, 27 whose treatment switches on and off. The unit is one main estimate per article. Swap in an imputation estimator, which needs parallel trends too, and **all 49 keep their sign**. At the 5 percent level, 1 was insignificant as published and **12 of 49** are now. Standard errors grow by a median factor of 1.08. For 11 of the staggered studies other robust estimators could be run; in 3, at least one has the opposite sign, in 1 of them significantly.

Then they relax parallel trends (a method of Rambachan and Roth, 2023). They subtract any gap left in the last period before treatment, then let the bias drift, each period, by up to half the largest change seen before treatment. Of 42 studies with enough early periods, **8** still reject zero at the 5 percent level. *Critique.* These are the studies that share usable data, and the last test is severe where early periods are few or noisy. *Reply.* Failing it, the authors say, does not show a study wrong, only how much rests on the assumption.

**The crux.** For political reforms, is the main danger the averaging of effects over dates, or the reasons places adopt when they do?

**What would move it.** Re-analyses that report both: how far an estimate moves with a clean estimator, and how far with a modest violation of parallel trends. In this one the second moved conclusions more. Those who worry about averaging can answer that only 13 of the 49 were staggered, and one of these did reverse, significantly, under another estimator.

## Picture

![Three provinces over four periods: North has the law from period 2, East from period 4, West never. Weights on the effects are three tenths, three tenths and minus one tenth for North and one half for East. East against West is marked clean, East against North forbidden](assets/03-03-fig1.svg)

Example 1's growing world: the negative weight sits on the early adopter's latest and largest effect, because North is then serving as East's control.

## Worked examples

**Example 1 (clean): one calendar, two worlds.** Rosquane (invented) has three provinces. North adopts recall elections in period 2, East in period 4, West never. The outcome is council meetings open to the public, per year. The effect grows: 2 in a province's first period with the law, then 3, then 4. (Bold: has the law.)

| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| North | 20 | **23** | **24** | **27** |
| East | 14 | 15 | 15 | **19** |
| West | 17 | 18 | 18 | 20 |

Clean comparisons recover each effect. North in period 4: $(27-20)-(20-17)=4$. The average over the four treated province-periods is $(2+3+4+2)/4=$ **2.75**. The two-way regression returns **2.1**, the weighted average of four comparisons:

| Comparison | Estimate | Weight |
|---|---|---|
| North against East, before East adopts | $3.5-1=2.5$ | 1/5 |
| North against West | $4.67-1.67=3$ | 3/10 |
| East against West | $4.33-2.33=2$ | 3/10 |
| **East against North** | $4-3.5=0.5$ | 1/5 |

East truly gained 2. Meanwhile North's effect grew by 1.5, from an average of 2.5 to 4, and the last row subtracts that. In terms of effects: $0.3(2)+0.3(3)-0.1(4)+0.5(2)=2.1$.

*Fading world*, effects 4, 3, 2: the truth is **3.25** and the regression says **3.9**, because the forbidden comparison now reads 5.5. An imputation estimator returns 2.75 and 3.25.

**Example 2 (hard): copied before adopted.** Same calendar, same underlying years, but the effect is 4 in every period with the law. In period 3, before its own law, East's councils copy North and get half of it.

| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| North | 20 | **25** | **25** | **27** |
| East | 14 | 15 | 17 | **21** |
| West | 17 | 18 | 18 | 20 |

- *North in period 3*, against both provinces not yet treated: $5-\tfrac{3+1}{2}=$ **3**, not 4. Half the control group has already moved by 2. Against West alone: 4.
- *East in period 4*, from the period before its law: $4-2=$ **2**, not 4. The baseline already contains the copying.
- *East's gap with West*, measured from period 3, is −2 in periods 1 and 2. It looks like a failed pre-trend test. It is the reform arriving early.

The trap: "I used a modern estimator, so my control group is clean." An estimator can drop places that have a law, but it cannot see who is imitating one. *Repairs:* date the treatment from the first imitation (East then shows 2, then 4), or use a holdout too far away to copy, and argue why it is still comparable.

## Watch out

- You might think the weights in Goodman-Bacon's average can be negative, **but actually** those never are. The negative weights fall on some state-years' *effects*.
- You might think "no detectable effect on turnout" means nobody was kept from voting, **but actually** an average over everyone says little about the few without ID.

## One-liner

> A calendar of reforms gives you comparisons, not an experiment: a clean estimator stops early adopters from serving as controls, but only an argument about why places moved when they did makes the rest believable.

## Problems

**P1 (🟢)** *(Formal (a) · Exegetical (b), (c).)* Read a re-analysis. Bandorel and its study are invented. A two-way fixed-effects regression on the country's 26 provinces reports that limits on campaign gifts raised challengers' vote share by 3.0 points (standard error 1.2, clustered by province). Re-estimated with clean comparisons only, the figure is 2.7 (1.5). A blog announces that the finding "has been overturned".

(a) Compute both $t$-ratios and both 95 percent intervals (use 1.96).

(b) What changed, and what did not? Compare the change in the standard error with the 49 re-estimated studies. Two sentences.

(c) Correct the blog in one sentence.

**P2 (🟡)** *(Exegetical.)* Diagnose. An **invented** abstract:

> "Between 2004 and 2018, eighteen of Bandorel's twenty-six provinces passed an Open Elections Act, which created a recall procedure and shortened council terms from five years to three. Two-way fixed-effects estimates show that recall cuts council spending by 4 percent. Provinces acted when the party in power had lost ground in the previous vote, and several were trying out recall petitions informally as soon as a neighbour had passed its Act."

(a) Find four problems. For each, quote the words that show it and say in one line what goes wrong.

(b) Which of the four does a modern staggered estimator repair? One line.

**P3 (🔴)** *(Formal (a)–(c) · Exegetical (d).)* Can both papers be right? Suppose a law changes the turnout of registered voters who have ID by $m$ points, and that of the share $q$ who lack it by $m+g$. A comparison of the two groups estimates $g$.

(a) Show that overall turnout changes by $m+qg$.

(b) Take $q=0.03$ and $g=-2.6$, the North Carolina figures for the 2016 general election. With $m=0$, how large is the overall change? What $m$ would hide it completely? Can that study tell you $m$?

(c) The national study's 95 percent interval for overall turnout runs from −3.0 to 2.8. Recover its standard error. A study detects a true effect 80 percent of the time if the effect is 2.8 standard errors. How large an overall change is that here? With $m=0$ and $q=0.03$, what $g$ would produce it?

(d) What does each study tell a legislator? Two sentences, with no view on whether such laws are good.

<details>
<summary>Solutions</summary>

**P1** *(Formal (a) · Exegetical (b), (c))*

(a) *Original:* $t=3.0/1.2=2.5$; interval $3.0\pm1.96\times1.2=3.0\pm2.35$, from **0.65 to 5.35**.

*Re-estimate:* $t=2.7/1.5=1.8$; interval $2.7\pm1.96\times1.5=2.7\pm2.94$, from **−0.24 to 5.64**.

**Must hit, strict (a):**

- $t$-ratios 2.5 and 1.8, with both intervals.

**Must hit, strict (b):**

- Same sign, and an estimate 10 percent smaller. The standard error grew by 25 percent ($1.5/1.2$), and with it went significance at the 5 percent level.

- In the 49 studies the median increase was 8 percent, so this one is larger than usual, though not freakish: their mean increase was also 25 percent, pulled up by a few large ones.

**Must hit, strict (c):**

- The finding has lost precision; it has not been reversed or shown to be zero.

**Accept:** in (b), "larger than the typical study" from the median alone. In (c), any sentence saying that the data now allow both no effect and an effect as large as the one first reported.

**Wrong turns:** "The effect is zero", or "half the literature fails this way" (12 of 49 were insignificant afterwards, and none changed sign under that estimator). Treating the loss of significance as proof of negative weights: the estimate moved by only 0.3.

**Model answer (c):** The re-estimate points the same way and is nearly as large, but it is less precise, so the data are now compatible with no effect and also with one bigger than first reported.

---

**P2** *(Exegetical, strict)*

**Must hit, strict (a):**

- "Two-way fixed-effects", with eighteen provinces adopting "between 2004 and 2018": late adopters are also compared with early ones, whose spending may still be responding.

- "Recall cuts": the Act *also* "shortened council terms from five years to three". The estimate belongs to the Act, not to recall.

- "Acted when the party in power had lost ground": adoption follows politics, so spending may have been heading elsewhere already. Parallel trends is in doubt.

- "Trying out recall petitions informally as soon as a neighbour had passed its Act": provinces counted as untreated are partly treated, and their own "before" is contaminated too.

**Must hit, strict (b):**

- Only the first.

**Accept:** in (a), "anticipation" or "interference" for the fourth. In (b), adding that a clean event study may *reveal* the third or fourth, as movement before adoption, if the answer is clear that revealing is not repairing.

**Wrong turns:** "Eight provinces never adopted, so there is a clean control group and no problem." The regression uses the forbidden comparisons whether or not a holdout exists, and the eight may be imitating as well. Listing "only 26 provinces" as one of the four: that concerns precision, and no words in the abstract show it going wrong.

**Model answer (b):** The first, by never using a province that already has the Act as a control; the other three concern what the Act contains, why it was passed and who was copying it, and no choice of weights changes those.

---

**P3** *(Formal (a)–(c) · Exegetical (d))*

(a) A share $1-q$ of registered voters changes by $m$ and a share $q$ by $m+g$:

$$(1-q)\,m+q\,(m+g)=m+qg .$$

(b) With $m=0$: $0.03\times(-2.6)=$ **−0.078 points**, less than a tenth of a point. It is hidden completely if $m=$ **+0.078**. The study cannot tell you $m$: it compares people without ID with people who have it, and whatever moves both groups alike drops out. (The authors make the same point. Setting $m=0$, as here, they put the loss at about 5,110 votes, some 0.1 percent of those cast.)

(c) *Standard error.* The interval is 5.8 points wide, so $5.8/(2\times1.96)=$ **1.48**.

*Detectable change.* $2.8\times1.48=$ **4.1 points**.

*The gap needed.* $|g|=4.14/0.03=$ **138 points**. That is impossible, since turnout cannot move by more than 100. So no deterrent confined to a group of that size, however severe, could reliably have been detected in the overall average.

**Must hit, strict (a)–(c):**

- $m+qg$; −0.078; $m=+0.078$, and $m$ is not identified by the comparison.

- 1.48; about 4.1 points; about 138 points, *and* the remark that this is impossible.

**Must hit, strict (d):**

- National study: overall turnout, and the gap between nonwhite and white voters, did not move by a large amount. Its interval still allows a few points either way.

- North Carolina study: registered voters without a matching ID voted less than similar voters who had one. The two do not contradict each other.

**Accept:** in (b), $m=+0.080$ from holding the change among people without ID at −2.6 and moving only the others.

**Wrong turns:** "The national study proves nobody was deterred." "The North Carolina study shows that ID laws lower turnout by 2.6 points": that is how far some 3 percent of registered voters, those without a matching ID, fell behind otherwise similar voters. Dividing 5.8 by 1.96 and forgetting that the interval has two sides.

**Model answer (d):** The national study says that strict laws changed overall turnout by no more than about three points in either direction, and its best guess is close to zero. The North Carolina study says that, after the law, registered voters without a matching ID voted less than otherwise similar voters, by 2.6 points in November 2016, a loss too small to show in any overall average.

</details>

## Flashback

**From Lesson [3.1](03-01-term-limits-and-accountability-tested.md) (Term limits and accountability, tested):** *(Formal (a), (b) · Exegetical (c).)* **Invented** Mendorune limits mayors to two terms, and its voters reward public works finished on time. Percent on time: all mayors in their first term, 60; those later re-elected, in that same term, 70; the same mayors in their last term, 62. Ignore sampling error.

(a) Compute the last-term effect across groups and within mayors. If a share $p$ of the re-elected mayors' 10-point lead is permanent, the rest is luck, and nothing else changes, what is the true effect in terms of $p$? Between which values must it lie?

(b) Mayors used to be appointed, always for two terms. On average, 70 percent of a mayor's first-term distance from the mean was still there in the second. Find $p$ and the effect, and state what you assume.

(c) Suppose mayors also learn on the job. What does that do to your range, and which figure in the old records would correct it? Two sentences.

<details>
<summary>Solution</summary>

(a) *Across groups:* $62-60=+2$. *Within mayors:* $62-70=-8$.

With no last-term effect, the re-elected would have kept the permanent part of their lead and lost the luck, scoring $60+10p$. So

$$\tau=62-(60+10p)=2-10p,$$

between $-8$ (the lead was all type) and $+2$ (all luck). [The two comparisons](../reference.md#between-and-within-politicians) are the two ends.

(b) Only type lasts into a second term, so $p=0.7$ and $\tau=2-7=-5$ points. *Check:* $-8=-5-3$, where 3 is [luck that did not repeat](../reference.md#luck-that-does-not-repeat); $+2=-5+7$, where 7 is voters keeping better mayors.

**Must hit, strict (a), (b):**

- $+2$ and $-8$; $2-10p$, from $-8$ to $+2$.

- $-5$, assuming that type and luck weigh the same among elected mayors as among appointed ones.

**Must hit, strict (c):**

- Learning is in both comparisons, so the whole range slides down by its size.

- The average change between terms among *all* appointed mayors: everyone served twice, and no election was ever at stake.

**Wrong turns:** averaging $+2$ and $-8$, which assumes $p=\tfrac12$. "Within mayors, so selection is gone": the type is, the luck is not. Copying the signs in 3.1's table, where voters rewarded a *low* number.

**Model answer (c):** Learning lifts last-term scores in both comparisons, so the range moves down by that amount, and the truth could lie below $-8$. The average rise from first to second term among all appointed mayors measures it, since nobody was voted out and nobody faced voters.

</details>

## Connections

- **Backward:** [3.2](03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) asked who changed the rule, and why ([endogenous reform](../reference.md#endogenous-electoral-reform)). Many dates add a second question, who serves as whose control, and do not remove the first. The Swiss cantons there switched rules at many dates, so they are a case of this lesson's design. [1.3](01-03-measurement-before-identification.md) is why the voter-ID papers begin with whether turnout was measured at all.
- **Forward:** an election is not a reform of this kind: it switches on, switches off and comes back, which is [3.4](03-04-political-budget-cycles-estimated.md)'s design. [3.6](03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) uses the dates on which states gave women the vote. [6.4](06-04-what-filtering-does-to-a-literature.md) and [6.5](06-05-the-replication-and-pre-registration-turn.md) ask what a re-analysis on the same data can and cannot show ([kinds of replication](../reference.md#kinds-of-replication)).
- **Sideways:** the estimators, and a panel in which every effect is positive and the regression negative, are [`econometrics` 4.5](../../econometrics/lessons/04-05-staggered-adoption-modern-did.md)'s; how little a passed pre-trend test proves is [its 4.4](../../econometrics/lessons/04-04-event-studies-dynamic-did.md)'s. Telling copying from a common shock is [Galton's problem](../../comparative-politics/reference.md#galtons-problem), met in [`comparative-politics` 4.5](../../comparative-politics/lessons/04-05-waves-of-democratization.md) with regimes instead of laws. Why parties change rules at all is [`political-institutions` 2.4](../../political-institutions/lessons/02-04-districts-and-electoral-reform.md)'s.
