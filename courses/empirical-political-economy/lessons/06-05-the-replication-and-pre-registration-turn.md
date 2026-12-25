# Empirical Political Economy · Lesson 6.5: The replication and pre-registration turn

> ⏱ ~15 min · Module 6: Measurement at scale, and the credibility of the literature · Builds on: [6.4](06-04-what-filtering-does-to-a-literature.md), [4.2](04-02-sizing-and-clustering-an-experiment.md), [4.4](04-04-information-and-persuasion-experiments.md), [`philosophy-of-science` 3.3](../../philosophy-of-science/lessons/03-03-replication-error-statistics-and-severe-testing.md), [`econometrics` 2.5](../../econometrics/lessons/02-05-clustered-standard-errors.md) · Unlocks: Boss problem 6 ([syllabus](../syllabus.md)); the course ends here

## Why this matters

A study in Orimbal (invented) finds that letters raise turnout by 6 points. A second team repeats it on a sample large enough, it thinks, to succeed four times in five. The letters do work, though by 3 points and not 6. Nobody cheated. And the repeat had a 29 percent chance of coming out significant. This lesson explains that number, then asks what a field can do about it.

## The idea

A failed repeat is often read as a verdict. But "try it again" names several tests. You can rerun the authors' code on their data, make other reasonable choices with the same data, or bring new data. Each catches mistakes the others miss, and one kind of mistake gets past all three.

The alternative to re-testing is to commit in advance: say what you will test before you can see the answer, or have the journal say yes before anyone can. [`philosophy-of-science` 3.3](../../philosophy-of-science/lessons/03-03-replication-error-statistics-and-severe-testing.md) introduced the [replication crisis](../../philosophy-of-science/reference.md#replication-crisis), and [6.4](06-04-what-filtering-does-to-a-literature.md) showed how a [significance filter](../reference.md#significance-filter) inflates what gets published. Here we use both to judge a finding by how it was produced.

## The design

**Estimand.** Four questions hide in "does it hold up?" Is the number right? Does it depend on the analyst's choices? Was it luck? Is it true elsewhere?

**Comparison.** The original against one of three [kinds of replication](../reference.md#kinds-of-replication). *Reproduce:* same data, same code, same numbers? *Robust:* same data, other reasonable choices, same conclusion? *Replicate:* new data, same finding? (Many papers say "replication" for all three.)

**Identifying assumption.** The re-test differs from the original only in the respect being tested. *In words:* if the second study also changed the letter, a different answer has two explanations.

[Which re-test shows which failure](../reference.md#failure-and-its-test):

| What went wrong | For example | Same data shows it? | New data shows it? |
|---|---|---|---|
| Data | a town entered twice | yes | not why |
| Code | a line that drops five countries | yes | not why |
| Standard errors | districts assigned, villages counted as independent ([clustering](../../econometrics/reference.md#cluster-robust-variance)) | yes | not why |
| Choices | significant with one set of controls only | yes | not why |
| Luck, then a filter | a weak study that cleared the line | no | yes |
| Place and time | true in one quiet primary | no | yes |
| Design | reforming states were already changing | **no** | **no** |

("Not why": the repeat may fail too, without saying which step was wrong.) The last row matters most. Repeat a confounded comparison faithfully and you get the same confounded answer ([what re-testing cannot show](../reference.md#what-re-testing-cannot-show)).

**Result.** Let the published estimate be $m$ times the true effect $\theta$; $m$ is 6.4's [exaggeration](../reference.md#exaggeration-by-power). A repeat planned for 80 percent power *at the published size* has standard error $m\theta/2.80$ ([4.2](04-02-sizing-and-clustering-an-experiment.md)), so it is significant in the original direction [with chance](../reference.md#replication-power-after-filtering)

$$\Phi\!\left(\frac{2.80}{m}-1.96\right).$$

| Exaggeration $m$ | 1 | 1.5 | 2 | 2.5 | 3 |
|---|---|---|---|---|---|
| Chance of success | .80 | .46 | .29 | .20 | .15 |

To get back to .80, the sample must be $m^2$ times larger. *In words:* a literature without one false claim can fail most of its replications, if a filter chose which estimates were printed. A failed repeat points to exaggeration first, and to falsehood only if it was large enough to find a much smaller effect.

**Commitments.** What each one binds:

- *[Registry entry](../reference.md#study-registry).* Says the study exists, so that someone can count what was run. It need not fix the analysis, or come first: the American Economic Association's registry, with 13,331 trials on 22 December 2026, takes finished ones too.
- *[Pre-analysis plan](../reference.md#pre-analysis-plan).* Names outcomes, sample, model and subgroups before the data. It binds the **author**: searching becomes visible.
- *[Registered report](../reference.md#registered-report).* The journal judges the question and the design, and decides *before there are results*. It binds the **journal** too: a null gets printed.
- *[Coordinated trials](../reference.md#coordinated-trials)*, as in [4.4](04-04-information-and-persuasion-experiments.md). Several teams, one protocol, every result reported: the sites replicate one another, so luck can be told from place.

None of them repairs a design.

**Outside the plan.** A result found there is [exploratory](../reference.md#exploratory-and-confirmatory), not worthless. In Uganda ([4.7](04-07-vote-buying-in-the-field.md)) the planned comparison, at treated polling stations, moved support for incumbents by −0.07 standard deviations (0.05). The −0.17 (0.10) for treating a whole parish was read off a line that was not in the plan, as the authors say. Treat it as a good hypothesis for the next trial, at a size that may flatter it.

**Does the order matter in itself?** `philosophy-of-science` 3.3 sets out [the dispute](../../philosophy-of-science/reference.md#pre-registration): whether *when* a hypothesis was fixed changes what the data show, or only what a reader knows about how the report was made. Either way, both sides want the search disclosed.

**What would falsify it.** A re-test fails as a test if its protocol or its population changed as well.

**Whom it is about.** The sites and years re-tested.

## The evidence

**Two large re-tests**, both in *Nature*, April 2026 ([rates and rules](../reference.md#robustness-and-replication-rates-2026)).

*Same data.* Abel Brodeur, Derek Mikola, Nikolai Cook and coauthors took 110 recent articles from leading economics and political science journals that require data and code. *Reproduce:* over 85 percent of claims. *Robust:* in 2,695 re-analyses of significant estimates, most of them on the authors' own data, 72 percent stayed significant with the same sign. By what was changed: 45 percent survived a new outcome (96 re-analyses), 64 a new sample (966), 78 new controls (973).

*New data* (fresh, or existing but unused by the originals). Andrew Tyner, Anna Lou Abatayo and coauthors tried 274 claims from 164 social and behavioural science papers of 2009–2018. *Replicate:* 151 claims, 55 percent, came out significant in the original direction (95 percent interval from 49 to 61). The median effect was a correlation of .10, against .25 in the originals. Thirteen definitions of success give 29 to 75 percent.

*Assumption in both:* the re-test asked the original question. *Critique.* The first sampled journals that demand code, so others may do worse, as its authors say. The second tried only positive findings, so some shrinkage was to be expected. How much? These repeats were large: at the median, 99.6 percent power at the original size, which puts 4.61 where the Result has 2.80. Even so, true effects printed 2.5 times too large (.25 against .10) would succeed only 45 percent of the time (our arithmetic). *Reply.* That is why the rate cannot be read as a share of true claims. And the two rates measure different things: do not rank or average them.

**Do plans work?** With a plan in hand, Katherine Casey, Rachel Glennerster and Edward Miguel (2012) could show that outcomes picked afterwards from their Sierra Leone trial would have supported two opposite stories, both wrong. George Ofosu and Daniel Posner (2023) read 195 plans registered in 2011–2016. Of the 93 plans that had become papers, 61 percent reported every main hypothesis they had registered; 18 percent added new ones, and 82 percent of *those* did not say so. Brodeur, Cook, Jonathan Hartley and Anthony Heyes (2024) compare 15,992 test statistics from trials in 15 economics journals, 2018–2021. Registration alone goes with no less sign of searching; registration with a full plan goes with less. *Assumption:* authors who write full plans are otherwise like those who do not. *Critique.* They chose to write them. *Reply.* Both kinds of author chose to register, so that much is held fixed.

*Registered reports.* In psychology the first hypothesis was supported in 96 percent of 152 ordinary articles and 44 percent of 71 registered reports (Scheel, Schijen and Lakens, 2021). Authors pick the format, so this is a contrast, not an effect.

**This course's own estimates.** The last column is our judgment.

| Estimate (standard error), and per what | Tried on it | Still open |
|---|---|---|
| House close elections ([2.1](02-01-the-close-election-rd.md)): 7.7 points of the next vote (1.1), per bare win by a party | same data, a local line: 8.2 (0.8) | whether House near-ties are clean ([2.2](02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)); no better curve can say |
| Reforms ([3.3](03-03-staggered-adoption-and-the-political-reform-literature.md)): 49 panel articles, one estimate each | same data, an imputation estimator: every sign kept, 12 not significant (1 as published) | parallel trends |
| Strict photo ID ([3.3](03-03-staggered-adoption-and-the-political-reform-literature.md)): extra effect on Latino general-election turnout, −0.256 (0.086), a logit coefficient, not points | corrected data: 95 percent intervals mostly 8 to 10 points wide in all | the few without ID |
| New Haven visit ([4.1](04-01-turnout-field-experiments.md)): 8.7 points (2.6), per person *contacted* | errors corrected: 8.4 (2.6). 71 canvassing experiments pooled: 2.5 | is the gap luck or place? |
| Michigan letter ([4.1](04-01-turnout-field-experiments.md)): 8.1 points (0.3), per person *sent* one | Wisconsin's 2012 recall: about 1 | which elections? |
| Brazilian audits ([5.2](05-02-audits-transparency-and-electoral-punishment.md)): −7.0 points of re-election chance (4.1), per extra violation, towns with at most five | same study, all towns: −3.8 (3.5) | precision |

Michigan's estimate sits 27 standard errors from zero. No filter made it, and it was still smaller elsewhere: luck and place are different failures.

**The crux.** When a repeat fails, was the original false, exaggerated, or true only where it was found?

**What would move it.** A repeat sized for *half* the published effect. A clear zero there would embarrass "only exaggerated", whose defenders can answer that times had changed. And several sites under one protocol: sites that agree would embarrass "true only there", whose defenders can answer that the new sites were too alike.

## Picture

![A falling curve: a repeat succeeds with chance 80 percent when the published effect equals the true one, 46 when it is 1.5 times too large, 29 at twice and 15 at three times. A dashed line at 2.5 percent marks no effect at all](assets/06-05-fig1.svg)

Every claim on the blue curve is true; only the published sizes differ.

## Worked examples

**Example 1 (clean): one repeat, three verdicts.** The Orimbal letters were published at **6 points (2.5)**, $z=2.4$. The truth is 3, so $m=2$. A repeat with 80 percent power at 6 needs a standard error of $6/2.80\approx2.1$, and succeeds with chance $\Phi(1.40-1.96)=.29$. It comes in at **3.4 (2.1)**.

- *Is it significant?* $3.4/2.1=1.6$. No: "failed to replicate".
- *Is the original inside the repeat's 95 percent interval,* −0.7 to 7.5? Yes: "consistent".
- *Do the two differ?* By 2.6, with standard error $\sqrt{2.5^2+2.1^2}=3.3$, so $z=0.8$. No evidence that they do.

The headline depends on the [rule for success](../reference.md#success-rules-for-replication), and all three are in use. The next team should plan for 3, with four times the sample.

**Example 2 (hard): what a commitment fixes.** In Elvorand (invented) a reform truly raises each of six outcomes by 1 point. Each is estimated with standard error 1 (power .17), with errors correlated at .5.

| Regime | Chance of a published claim | Average published effect |
|---|---|---|
| Best of six outcomes, printed if significant | .47 | 2.61 |
| A plan names one outcome; printed if significant | .17 | 2.49 |
| Registered report: that outcome, printed whatever it shows | 1 | 1.00 |
| The same, but the comparison is biased by 1.5 | 1 | 2.50 |

The plan cut the claims by nearly two thirds and hardly changed their size: it stopped the search inside the study, not the filter outside it. The registered report removed the filter. *The trap* is the last row, "pre-registered, therefore causal". Its 2.50 looks like the filter's 2.49, and faithful repeats would keep averaging it.

(With one sensible outcome, the first two rows would be the same: a plan buys least where there is little to choose.)

## Watch out

- **You might think** a registered trial is a pre-registered one, **but actually** the entry may have come after the data, and may leave the analysis open.
- **You might think** a finding that left the plan must be thrown away, **but actually** it must be labelled, and tested again.

## One-liner

> Ask what has been tried on a number: the same data test the work, new data test the luck and the place, and only a better comparison tests the design.

## Problems

Orimbal and Elvorand, and everything that happens there, are **invented**.

**P1 (🟢)** *(Formal: estimator algebra.)* Two published effects from Orimbal are to be repeated, each on a sample that gives 80 percent power at the published size. You believe that both effects are real, that the first is 1.4 times too large in print, and the second 2.8 times.

(a) Compute each repeat's chance of success. Use $\Phi(0.04)=0.516$ and $\Phi(-0.96)=0.169$.

(b) By what factor must each sample grow to bring the chance back to 80 percent?

(c) Both repeats fail. Which failure tells you more against its original, and is it much? (A repeat of an effect that is truly zero fails 97.5 percent of the time.) Two sentences.

**P2 (🟡)** *(Exegetical: diagnose.)* Five mishaps in Elvorand. For each, say which of these would reveal it: running the authors' code again; re-analysing their data with other choices; repeating the study with new data; none of the three. One line each, with the reason.

(i) In a survey file, "−9" stands for *refused*. It was averaged into a trust score.

(ii) An effect is significant only when three coastal towns are left out.

(iii) A programme was assigned to 4 of 8 districts. The standard errors treat the 40 schools as independent.

(iv) A canal programme raised turnout, in a year of drought.

(v) The towns that got a new budget rule had asked for it.

**P3 (🔴)** *(Exegetical (a)–(c) · Evaluative (d): a plan against its paper.)* A registry entry, dated before the trial:

> "120 villages in Elvorand; 60, drawn by lot, get posters showing how often their councillors attend meetings. Primary outcome: turnout at the next local election, from the official roll. Secondary outcomes: councillors' attendance; whether residents can name a councillor. Analysis: difference in means, with district effects."

The abstract, two years later:

> "In 114 villages, posting attendance records raised turnout among women by 4.1 points (p = 0.03) and raised the share of residents able to name a councillor (p = 0.04). The trial was pre-registered."

(a) List every departure from the plan, and everything the plan promised that the abstract does not mention.

(b) Which departures could be innocent, and what sentence in the paper would show it? 60 words or fewer.

(c) What would a registered report have changed here that the plan did not? 40 words or fewer.

(d) How far should the 4.1 move you? 80 words or fewer. (The p-value implies a standard error of about 1.9 points.)

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) First: $\Phi(2.80/1.4-1.96)=\Phi(0.04)=$ **0.52**. Second: $\Phi(2.80/2.8-1.96)=\Phi(-0.96)=$ **0.17**.

(b) The repeat must be sized for the true effect, $1/m$ of the published one, and the sample needed grows with the square: $1.4^2\approx$ **2 times** and $2.8^2\approx$ **7.8 times**.

(c) The first. A real effect fails there $1-0.516=48$ percent of the time and a zero effect 97.5, so failure doubles the odds that the effect is zero; in the second it is 83 against 97.5, and the odds rise by about a sixth.

**Must hit, strict:**

- (a) The published size is divided by $m$ inside $\Phi$: 0.52 and 0.17.

- (b) The factor is $m^2$, not $m$.

- (c) Compares how often a *real* effect would fail with how often a zero one would, and picks the first. Neither failure is strong evidence.

**Accept:** in (c), "failure was nearly certain in the second case either way, so it says almost nothing".

**Wrong turns:** "The repeat had 80 percent power, so a failure means the original is 80 percent likely to be false." The 80 percent assumed the published size, and a chance of failing is not a chance of being false. In (b), taking the square root of $m$.

---

**P2** *(Exegetical)*

(i) **Re-analysis**, starting from the raw file. Running the code again reproduces the mistake exactly.

(ii) **Re-analysis:** put the three towns back. (New data would show only that something did not hold.)

(iii) **Re-analysis:** cluster by district, the unit assigned. That changes the standard error and not the estimate, and with 8 districts it is hard to do well.

(iv) **New data**, from another year. Every reasonable analysis of the drought year gives the drought year's answer.

(v) **None of the three.** Towns that volunteer may have been changing already, and a repeat among new volunteers compares the same unlike groups. It needs another design.

**Must hit, strict:**

- (i) is *not* caught by re-running the code.

- (iv) needs new data from different conditions, not merely a second sample from the same year.

- (v) is caught by none, because a faithful repeat keeps the bias.

**Accept:** in (i), "reading the code against the codebook". In (iii), re-running the lottery on the computer. In (v), "re-analysis could raise a suspicion, if earlier trends are in the file, but cannot supply the missing comparison".

**Wrong turns:** treating "it reproduced" as "it is right". In (iii), calling the estimate biased.

---

**P3** *(Exegetical (a)–(c) · Evaluative (d))*

**Must hit, strict (a):**

- Turnout among *everyone*, the primary outcome, is not reported.

- "Among women" is a subgroup that the plan does not name.

- Councillors' attendance, a planned secondary outcome, is not mentioned.

- Six villages are missing, with no reason given.

- "Pre-registered" is true of the trial and not of its headline.

**Must hit, strict (b):**

- The six villages: innocent if the paper says why they went and from which arm.

- The subgroup: innocent if labelled as found afterwards, and shown next to men and to everyone.

**Must hit, strict (c):**

- Overall turnout would have been printed whatever it was, because the journal accepted the study before there was a result. The result for women could still appear, marked as exploratory.

**Must hit, any verdict (d):**

- Treats 4.1 as a number chosen after the results were in, and says that its credit rests on the assumption that women would have been the headline whatever the data showed.

- Says that the size is probably too large. (With a standard error of 1.9 this study reliably detects only effects above $2.8\times1.9\approx5.3$ points: see [minimum detectable effect](../reference.md#minimum-detectable-effect).)

- Names evidence that would raise or lower its credit: the overall result, the result for men, or a second trial that names women in advance.

**Accept:** in (a), as further silences, whether district effects were used and where turnout by sex came from. Naming a councillor *was* planned, and saying so is a plus. In (d), any verdict from "hardly at all" to "enough to run the next trial".

**Wrong turns:** "The plan was broken, so the authors were dishonest." The plan shows *that* they departed from it, not why. "It was pre-registered, so 4.1 can be trusted." "It was not in the plan, so it is false."

**Model answer (b):** "Six villages were flooded before election day, three in each arm" would settle the first. For women: "We did not plan this split; for men the effect was 0.3 and overall 2.2."

**Model answer (c):** The journal would have been bound to print the effect on everyone's turnout, large or null. The effect among women could still be reported, but under the heading of results found afterwards.

**Model answer (d), one of several:** A little. The posters were drawn by lot, so the comparison is fair, but I do not know how many groups were looked at before women became the headline. If it was the best of several, 4.1 is too large and may be luck. The missing result for all voters worries me most. If that is positive too, I would believe in an effect of perhaps 2 points; a second trial that named women beforehand would persuade me.

</details>

## Flashback

**From Lesson [6.3](06-03-measuring-polarization.md) (Measuring polarization):** *(Formal (a), (b) · Exegetical (c).)* An **invented** study in Clandrick asked the same 200 people twice, ten years apart, whether to keep the night ferry:

| | Party A: yes | Party A: no | Party B: yes | Party B: no |
|---|---|---|---|---|
| First year | 40 | 60 | 60 | 40 |
| Tenth year | 10 | 90 | 70 | 30 |

In between, 10 of A's yes-people joined B and 10 of B's no-people joined A, opinions unchanged. Another 20 in A turned from yes to no. Nobody else changed.

(a) With yes = 1 and no = 0, compute for each year the gap between the party means and the spread (standard deviation) of all 200 answers.

(b) How much would the changes of party alone have widened the gap? The changes of opinion alone?

(c) An invented colleague, shown only the table: "The spread has not grown, so nobody changed their mind. People just found the right party." Does the table alone refute this? What does following the same people add? 60 words or fewer.

<details>
<summary>Solution</summary>

(a) *First year.* Means .40 and .60: gap **.20**. Overall 100 of 200 say yes, so the spread is $\sqrt{.5\times.5}=$ **.50**.

*Tenth year.* Means .10 and .70: gap **.60**. Overall 80 of 200 say yes: $\sqrt{.4\times.6}=$ **.49**.

*Check with the lesson's Result:* $(.09+.21)/2+(.60/2)^2=.24=.4\times.6$.

(b) *Party alone:* A has 30 yes, B 70. The gap is .40, up **.20**.

*Opinion alone:* A has 20 yes, B 60. The gap is .40, up **.20**.

Together, the whole .40. (They add exactly because the swap was even: each party kept 100 people.)

**Must hit, strict (a), (b):**

- .20, then .60; .50, then .49; .20 from each route.

**Must hit, strict (c):**

- Yes. Changing party alters nobody's answer, yet the yes total fell from 100 to 80: at least 20 people changed their minds.

- Following people adds the split between the routes. The table would be the same had nobody changed party, 30 in A turned to no and 10 in B to yes.

**Accept:** in (c), "the overall mean fell from .50 to .40". Extra credit: an evenly split yes/no question already shows its largest possible spread, so "has not grown" says nothing.

**Wrong turns:** "The gap trebled, so views spread out": the spread fell slightly. "A table can never tell labels from views": in the lesson's Example 1 the totals at each view stayed put; here they moved.

**Model answer (c):** Yes. Swapping parties changes no answers, but 20 fewer people say yes, so at least 20 changed their minds, and a flat spread cannot rule that out. Following them shows how the gap grew: half by changes of party, half by changes of opinion. The table alone would also fit no change of party.

</details>

## Connections

- **Backward:** the Result joins [6.4](06-04-what-filtering-does-to-a-literature.md)'s exaggeration to [4.2](04-02-sizing-and-clustering-an-experiment.md)'s 2.80 standard errors. The trials of [4.4](04-04-information-and-persuasion-experiments.md) are what a literature looks like when every result was promised in advance.
- **Forward:** Boss problem 6(e) in the [syllabus](../syllabus.md) asks for your own argument about how far to trust one good estimate. To watch re-testing as it happens: in March 2026 the *American Journal of Political Science* opened a format for short critical re-analyses by outsiders.
- **Sideways:** [`philosophy-of-science` 3.3](../../philosophy-of-science/lessons/03-03-replication-error-statistics-and-severe-testing.md) has the argument underneath, on the [likelihood principle](../../philosophy-of-science/reference.md#likelihood-principle) and [severity](../../philosophy-of-science/reference.md#severity-requirement). [`econometrics` 2.7](../../econometrics/lessons/02-07-multiple-testing-specification-search.md) has the arithmetic of the search that a plan makes visible. A plan does for a study what a test set does for a model: it is worth something only if it was fixed before the choosing began, which is the winner's curse of [`machine-learning` 4.1](../../machine-learning/lessons/04-01-model-selection-and-cross-validation.md). [`institutions-and-development` 5.6](../../institutions-and-development/lessons/05-06-the-aid-effectiveness-dispute.md) sent field experiments and their replication here. The same turn in psychology, and what survived it, is [`psychology` 1.4](../../psychology/lessons/01-04-why-famous-findings-failed.md).

## Closing the course

The course began with models that say what should happen, went looking for fair comparisons to test them on (races that nearly tied, rules that changed, lotteries, shocks from elsewhere), and ended by turning the same suspicion on its instruments and its own published record. One question came back in every lesson: compared with what, and who chose? The firmest answers are modest ones. In US elections, a conversation at the door and a letter showing which neighbours voted have raised turnout, by amounts that change with the election ([4.1](04-01-turnout-field-experiments.md)); in Indonesia, villages told that an audit was certain had less money go missing, by an estimate about two standard errors from zero, and whether officials there feared their voters is only hinted at ([5.2](05-02-audits-transparency-and-electoral-punishment.md)); and effects that were picked because they were significant tend to come back smaller ([6.4](06-04-what-filtering-does-to-a-literature.md) and this lesson). Three questions stay open because nobody has yet found a comparison that both sides accept: whether near-ties in the US House are clean ([2.2](02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)), whether income brings democracy ([5.4](05-04-does-income-cause-democracy-the-panel-argument.md)), and which way trade shocks push voters ([5.6](05-06-what-economic-shocks-do-to-votes.md)). Two more would outlive any data, because they ask what a word or a piece of evidence *is*: whether sorting is polarization ([6.3](06-03-measuring-polarization.md)), and whether a plan changes the evidence or only the record of it. What you can carry to the next claim you read is a habit: name the comparison, then ask what would have to be true for it to be fair.
