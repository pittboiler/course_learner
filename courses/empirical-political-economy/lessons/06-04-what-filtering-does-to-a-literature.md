# Empirical Political Economy · Lesson 6.4: What filtering does to a literature

> ⏱ ~15 min · Module 6: Measurement at scale, and the credibility of the literature · Builds on: [`econometrics` 5.4](../../econometrics/lessons/05-04-censoring-truncation-sample-selection.md), [`econometrics` 2.7](../../econometrics/lessons/02-07-multiple-testing-specification-search.md), [4.2](04-02-sizing-and-clustering-an-experiment.md), [4.4](04-04-information-and-persuasion-experiments.md) · Unlocks: [6.5](06-05-the-replication-and-pre-registration-turn.md)

## Why this matters

Suppose reminder letters raise turnout in Tavilon (invented) by exactly 2 points, and every researcher who tests them is honest and careful. Read only the small studies that reached significance, and you will learn that letters raise turnout by 5. The error entered between the studies that were run and the ones you could read.

## The idea

A published literature is a sample, and something selected it. An editor prefers a finding to a blank. An author sees a null and moves on to the next project. Neither is a villain, yet both keep the estimates that came out large and lose the rest.

Why does that push the average up? A noisy study clears the significance line only when luck carries its estimate far from the truth, so the small studies we read are the lucky ones. A precise study clears it without luck.

[`econometrics` 5.4](../../econometrics/lessons/05-04-censoring-truncation-sample-selection.md) worked out what cutting off one side of a normal distribution does to its mean; here the thing cut is a body of research. Where [`philosophy-of-science` 3.3](../../philosophy-of-science/lessons/03-03-replication-error-statistics-and-severe-testing.md) asked how likely a published finding is to be *true* (its [positive predictive value](../../philosophy-of-science/reference.md#positive-predictive-value)), we ask how wrong its *size* is.

## The design

You run this design whenever you average what you have read.

**Estimand.** The true effect $\theta$ that a body of studies is about, or the average one if effects differ. (In [1.1](01-01-what-an-empirical-political-economy-paper-claims.md) $\theta$ was a spillover.)

**Comparison.** The studies we can read, standing in for the studies that were run.

**Identifying assumption.** Whether a study was published did not depend on what it found. *In words:* the [file drawer](../reference.md#file-drawer) of unseen studies is no more disappointing than the journals.

**Result.** Let an estimate $X$ be normal around $\theta$ with standard error $s$, and let only estimates above $1.96\,s$ be published. This is the [significance filter](../reference.md#significance-filter), and the average published estimate is

$$E[X\mid X>1.96\,s]=\theta+s\,\frac{\varphi(1.96-\theta/s)}{\Phi(\theta/s-1.96)} ,$$

with $\varphi$ and $\Phi$ the standard normal density and distribution function. The denominator is the chance of being published; the fraction is the [inverse Mills ratio](../../econometrics/reference.md#inverse-mills-ratio) at the cutoff $1.96-\theta/s$. *In words:* the filter adds a bonus, large when a study is weak and almost nothing when it is strong. With $s=1$:

| True effect | Chance of being published | Average published | [Exaggeration](../reference.md#exaggeration-by-power) |
|---|---|---|---|
| 0.5 | .07 | 2.40 | 4.8 times |
| 1 | .17 | 2.49 | 2.5 times |
| 2 | .52 | 2.77 | 1.4 times |
| 3 | .85 | 3.27 | 1.1 times |

Truths that differ sixfold give published averages that differ by about a third. (No effect at all is worse still; the module's [boss problem](../syllabus.md) asks you for it.)

**Size and sign.** If significant results of *either* sign are published, a second error appears. Andrew Gelman and John Carlin ("Beyond Power Calculations", 2014) call the pair [Type M and Type S](../reference.md#type-m-and-type-s-error), for magnitude and sign. At 10 percent power, a significant estimate is on average 3.7 times too large, and about 1 in 22 has the wrong sign. Low power misses effects *and* inflates the ones it finds.

**What would falsify it.** We rarely see the drawer, so we look for its outline.

- *[Counts at the line](../reference.md#caliper-test).* Without a filter, $z$-statistics just above and just below 1.96 are about equally common.
- *[Funnel plot](../reference.md#funnel-plot).* One dot per study: estimate across, standard error down, so precise studies sit at the top. One true effect and no filter give a symmetric funnel. A filter empties the lower corner where small insignificant studies belong, and small studies seem to find more.
- *[p-curve](../reference.md#p-curve).* How do the *significant* p-values spread between 0 and .05? If every true effect is zero, evenly. If effects are real, bunched near zero: at a true effect of two standard errors, 55 percent lie below .01 and 7 percent above .04. If people collected data or adjusted the analysis until it just worked, bunched near .05. The filter alone leaves no mark here: the curve looks only at what passed.
- *[Specification curve](../reference.md#specification-curve).* Show the estimate from every defensible choice at once ([`econometrics` 2.7](../../econometrics/lessons/02-07-multiple-testing-specification-search.md)). It is only as good as its list: a regression with a bad control stays wrong however many neighbours agree with it.

**What else tilts a funnel.** [Effects that really differ](../reference.md#funnel-asymmetry), if small studies are done where effects are large, or are kept small *because* a large effect was expected (Example 2). A tilt says "small studies differ". Only a hole just below the line points to selection at the line.

**What none of them can see.** A bias that all the studies share. A confounded design with a large sample gives tiny p-values, a handsome p-curve and a tidy funnel around the wrong number. Nor can they show what nobody studied, such as the aid projects never evaluated ([`institutions-and-development` 5.6](../../institutions-and-development/lessons/05-06-the-aid-effectiveness-dispute.md)).

**Whom it is about.** A literature, never a single paper. A filter does not show that any one published estimate is wrong.

## The evidence

**A file drawer, opened.** Annie Franco, Neil Malhotra and Gabor Simonovits ("Publication bias in the social sciences: Unlocking the file drawer", *Science*, 2014) had what almost nobody has, a list of what was *run*: 221 survey experiments fielded through one US programme, 2002–2012. *Compared:* published with unpublished, by how clearly results supported the hypotheses. *Assumption:* strong and null studies were otherwise equally publishable; all had passed the same review before anyone saw a result. *Finding:* 56 of 91 studies with strong results were published, and 10 of 48 with null results. That is 62 against 21 percent, a gap of 41 points (standard error 8, our arithmetic). Most of the loss came at the author's desk: nearly 65 percent of the nulls were never written up, against 4 percent of the strong. *Critique.* One programme, one kind of experiment, and somebody had to sort the results (the other 82 were "mixed"). *Reply.* Other methods guess at the missing studies; this one counts them. *Since then*, Philip Moniz, James Druckman and Jeremy Freese (*PNAS*, 2025) find that in the programme's later projects nulls still go unwritten, but substantially less often.

**How weak are the studies?** Vincent Arel-Bundock and coauthors ("Quantitative Political Science Research Is Greatly Underpowered", *Journal of Politics*, 2026; figures from the 2022 version) collect 16,649 tests from 351 meta-analyses. *Compared:* each test's precision with the average effect in its own literature, precise studies counting most. *Assumption:* that average is the true effect behind every test in it. *Finding:* median power is about 10 percent, and one test in ten reaches the customary 80. Among significant results, 15 percent have the opposite sign to the average; the rest are, at the median, 3.0 times too large. That is an [underpowered literature](../reference.md#underpowered-literature), not far from the 3.7 above. *Critique.* Effects vary within a literature, and an author may reasonably have been after a larger one. *Reply.* Multiply every average by five, and a third of the tests still fall short of 50 percent power. And if a filter inflated the averages, true power is lower still. A similar method puts the median in economics at 18 percent or less, over 159 literatures (Ioannidis, Stanley and Doucouliagos, 2017).

**This course's own signature design.** [2.4](02-04-reading-an-rd-study.md) reported that regression-discontinuity papers [bunch past 1.96](../reference.md#bunching-in-published-rd-studies). As the window around the line widens, main results above and below it number 9 to 3, 11 to 4 and 14 to 5 (Stommes, Aronow and Sävje, 2023). The authors suspect low power plus selective publication more than a hunt for the right bandwidth: studies that let a formula choose it bunch at least as much. If so, this is the Result at work: close elections are few.

**Test for a filter; do not assume one.** Isaiah Andrews and Maximilian Kasy (2019) estimate *relative* chances of publication. In laboratory economics and psychology, significant results were over 30 times likelier to appear than insignificant ones; for significant negative employment effects of the minimum wage, about 3 times. And the 1,198 budget-cycle estimates that Andrew Philips (2016) pooled ([3.4](03-04-political-budget-cycles-estimated.md)) show small effects that survive such checks.

**The crux.** When small studies report bigger effects, is that a filter, or a world in which effects differ?

**What would move it.** A list of what was run, from a registry or funder. A drawer full of nulls embarrasses those who say effects differ; an empty one embarrasses those who say filter. The first can reply that the missing nulls tested weaker treatments; the second, that a list of studies omits the regressions tried inside them. Or ask again, in large planned studies whose results appear whatever they are: the [pooled null](../reference.md#pooled-null) of [4.4](04-04-information-and-persuasion-experiments.md), and the [registered reports](../reference.md#registered-report) of [6.5](06-05-the-replication-and-pre-registration-turn.md).

## Picture

![Two funnel plots with the same tilt. On the left a single true effect with hollow dots for unpublished studies filling everything left of a dashed significance line. On the right three clusters of published studies centred on 1, 3 and 6 points, with the same dashed line running through them](assets/06-04-fig1.svg)

Example 2's two worlds, simulated. Both funnels lean the same way, but only in World A do the published studies stop dead at the line.

## Worked examples

**Example 1 (clean): honest studies, wrong literature.** Tavilon's letters raise turnout by 2 points, and only significant positive estimates are published.

*Small studies*, $s=2$. Nothing below $1.96\times2=3.92$ appears. Here $\theta/s=1$, so the chance of publication is $\Phi(-0.96)=0.1685$, and the average published estimate is

$$2+2\cdot\frac{\varphi(0.96)}{\Phi(-0.96)}=2+2\cdot\frac{0.2516}{0.1685}=4.99 .$$

*Large studies*, $s=0.5$. The line is at 0.98 and $\theta/s=4$. The chance is $\Phi(2.04)=0.979$, and the average is $2+0.5\cdot\frac{0.0498}{0.9793}=2.03$.

No published small study can be near the truth: the smallest publishable estimate is almost twice it. One filter, applied to both, corrupted only one.

**Example 2 (hard): two worlds, one funnel.** Ekrisol (invented) has trials of three campaigns. Leaflet trials are large, door-to-door trials small, phone trials in between. The smaller the trials, the bigger the reported effect. Two worlds would give you that:

| | Leaflets | Phone calls | Door visits |
|---|---|---|---|
| Typical standard error $s$ | 0.4 | 1.2 | 2.4 |
| **World A:** true effect | 1 | 1 | 1 |
| average published (significant only) | 1.2 | 3.0 | 5.7 |
| **World B:** true effect | 1 | 3 | 6 |
| average published (everything) | 1.0 | 3.0 | 6.0 |

World A is the Result with $\theta=1$. In World B, each team knew roughly what to hope for and sized its trials to match, so $\theta/s=2.5$ everywhere, a power of about .71. Nothing is missing.

*The standard check cannot separate them.* A regression test for tilt puts $x/s$ on $1/s$; the intercept is zero if small and large studies agree. In 1,000 simulated literatures per world (80 published trials of each campaign, each $s$ within a fifth of the table's), it averages 2.2 in A and 2.5 in B, and rejects zero every time in both.

*The trap.* A reader who sees the tilt, says "file drawer" and trusts only the most precise trials will value every campaign at about 1 point. In World A that is right. In World B it corrects for a filter that is not there, and is wrong about door visits by a factor of six.

*What does separate them.* First, look just below the line. World A has no $z$ between 1.66 and 1.96, against about 82 between 1.96 and 2.26; World B has about 22 and 25. (Real filters leak, so real contrasts are softer.) Second, look within one campaign: in A its smaller trials still report more, in B they do not.

## Watch out

- **You might think** a small study that still reached significance must have found something big, **but actually** a small study can only reach significance with a big *estimate*. The size is the price of admission.
- **You might think** low power means most published findings are false, **but actually** it is a statement about missed and inflated effects. The share that are false depends also on how many tested ideas were true.

## One-liner

> When only significant results are read, weak studies report their luck and strong ones report the effect; so ask what was run, how strong it was, and whether the gap sits just below the line.

## Problems

All data below are **invented**.

**P1 (🟢)** *(Formal: estimator algebra.)* A policy in Tavilon has a true effect of 1.5 points. Estimates are normal around it, and only those above 1.96 standard errors are published.

(a) With a standard error of $s=1$, compute the chance of publication, the average published estimate and the exaggeration (average published over truth). Use $\varphi(0.46)=0.359$ and $\Phi(-0.46)=0.323$.

(b) Do the same with $s=0.5$. Use $\varphi(1.04)=0.232$ and $\Phi(1.04)=0.851$.

(c) The standard error halved. By what factor did the bonus (average published minus truth) shrink? In one sentence, why by more than two?

**P2 (🟡)** *(Formal (a) · Exegetical (b), (c): read the estimate.)* Two literatures from Tavilon, significant results only, one p-value per study:

| p-value | 0 to .01 | .01 to .02 | .02 to .03 | .03 to .04 | .04 to .05 | Total |
|---|---|---|---|---|---|---|
| Leaflet studies | 18 | 9 | 3 | 3 | 3 | 36 |
| Door-visit studies | 4 | 5 | 4 | 7 | 10 | 30 |

(a) If every true effect were zero and nobody searched for significance, how many studies would you expect in each bin, for each literature?

(b) One or two sentences each: what does the shape of each curve suggest, and how strongly?

(c) A minister reads the first row and concludes that leaflets work, and that the average published effect is about the right size. Give one objection to each half of the sentence. 80 words or fewer.

**P3 (🔴)** *(Formal (a)–(c) · Exegetical (d): identification argument.)* Forty estimates of a policy in Ekrisol have been published. Thirty are significant, with mean 4.0 points; ten are not, with mean 0.8. The funder's records show that an insignificant result was one fifth as likely to be published as a significant one.

(a) What is the mean of the published estimates?

(b) To undo the filter, how much should each insignificant estimate count relative to a significant one, and what mean results?

(c) Redo (b) if the relative chance had been one half, and if it had been one tenth.

(d) In 60 words or fewer: what must be true for (b) to recover, on average, the mean of all the studies that were run, and why does the method fail if *no* insignificant result was published?

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) $\theta/s=1.5$, so the cutoff is $1.96-1.5=0.46$. The chance of publication is $\Phi(-0.46)=$ **0.32**. The average is

$$1.5+1\cdot\frac{0.359}{0.323}=1.5+1.11=\mathbf{2.61},$$

an exaggeration of $2.61/1.5=$ **1.7 times**.

(b) $\theta/s=3$, so the cutoff is $1.96-3=-1.04$. The chance is $\Phi(1.04)=$ **0.85**. The average is

$$1.5+0.5\cdot\frac{0.232}{0.851}=1.5+0.136=\mathbf{1.64},$$

an exaggeration of **1.09 times**.

(c) The bonus fell from 1.11 to 0.136, a factor of about **8**. The bonus is $s$ times a ratio, and halving $s$ halves the first factor *and* moves the truth further past the line, which cuts the ratio from 1.11 to 0.27.

**Must hit, strict:**

- (a) and (b): the cutoff is $1.96-\theta/s$, not 1.96; the ratio is multiplied by $s$.

- (c): a factor of about 8, with both reasons: a smaller $s$, and a higher chance of clearing the line.

**Accept:** rounding within 0.02 in the averages; any factor from 7.9 to 8.2. In (c), "the published sample is now nearly the whole sample" for the second reason.

**Wrong turns:** "The estimator is unbiased, so published estimates are right on average." It is unbiased before the filter. Forgetting to multiply by $s$ in (b), which gives 1.77. "Four times the sample, so a quarter of the bonus."

---

**P2** *(Formal (a) · Exegetical (b), (c))*

(a) With no true effects and no searching, p-values are spread evenly, so each bin holds one fifth: about **7** of the 36 leaflet studies ($36/5=7.2$) and **6** of the 30 door-visit studies.

(b) and (c): see the model answers.

**Must hit, strict (a):**

- A flat curve, with 7.2 and 6 per bin.

**Must hit, strict (b):**

- Leaflets: far more below .01 than a flat curve allows (18 against 7), so noise plus a filter cannot be the whole story.

- Door visits: leaning toward .05, as stopping early or adjusting until significant would produce, but 30 values are few. Suggestive, not proof.

**Must hit, strict (c):**

- Against "leaflets work": a bias shared by the studies gives the same steep curve with no effect at all. (Say leaflets went to streets that already voted more.)

- Against "the right size": the curve does not measure size, and if only significant results are read, their average is too high.

**Accept:** in (b), any computed odds. Under a flat curve, 18 or more of 36 below .01 happens about once in 18,000 times; 10 or more of 30 above .04 happens about 6 percent of the time. In (c), any concrete shared bias in place of targeting.

**Wrong turns:** "The door-visit curve leans toward .05, so those authors cheated": a shape in a literature accuses nobody, and this one could be luck. "The door-visit effect is zero": true effects with some searching can give this shape too. "The leaflet curve is steep, so nothing was filtered": the curve sees only what passed the filter, so it cannot say.

**Model answer (b):** Half of the leaflet results lie below .01, where a flat curve would put a fifth, so these are not just lucky draws from nothing. The door-visit results pile up near .05, which is what stopping or adjusting at the line would do, though a pile this size turns up by chance about one time in sixteen.

**Model answer (c):** The curve says that something other than noise is in these studies. It does not say what: if leaflets went to streets that vote more anyway, every study would find an "effect" and the curve would be just as steep. And it says nothing about size. These are the significant results only, and their average is inflated, by more the smaller the studies were.

---

**P3** *(Formal (a)–(c) · Exegetical (d))*

(a) $\dfrac{30\times4.0+10\times0.8}{40}=\dfrac{128}{40}=$ **3.2** points.

(b) An insignificant result had one fifth the chance of appearing, so each one that did appear stands for five, and counts **five times**:

$$\frac{30\times4.0+5\times10\times0.8}{30+5\times10}=\frac{120+40}{80}=\mathbf{2.0}.$$

(c) At one half, weight 2: $\dfrac{120+16}{50}=$ **2.7**. At one tenth, weight 10: $\dfrac{120+80}{130}=$ **1.5**.

**Must hit, strict (a)–(c):**

- 3.2; weight 5 and 2.0; 2.7 and 1.5. The weight is one over the *relative* chance, and it enters the denominator too.

**Must hit, strict (d):**

- Within each group, whether a study was published did not depend on its estimate, so the ten that appeared are like the ones that did not.

- The one-fifth has to be right, and it comes from outside the published estimates (here, the funder).

- With none published there is nothing to weight up: any weight times zero studies is zero.

**Accept:** "publication depends only on whether the result was significant" for the first point. "Dividing by a probability of zero" for the third.

**Wrong turns:** dividing by 40 after reweighting. Weighting the *significant* results by five. "The corrected 2.0 is the policy's effect": it is the average of what the studies estimated, so any bias they share is still in it.

**Model answer (d):** Publication must depend on significance alone: among insignificant results, those that appeared must resemble those that did not. And the one-fifth must be right; part (c) shows how much hangs on it. If no insignificant result appeared, there is nothing to weight up, and the missing group's mean can only be guessed or modelled.

*Where this goes.* This is the simplest case of [correcting for publication](../reference.md#correcting-for-publication). Andrews and Kasy estimate the relative chances from replications or from a meta-analysis when no funder's file exists, and say plainly that the correction does not repair a biased design.

</details>

## Flashback

**From Lesson [6.2](06-02-scaling-and-topics-measures-nobody-labelled.md) (Scaling and topics: measures nobody labelled):** *(Formal (a) · Exegetical (b), (c).)* In the assembly of **invented** Carrendell, members' use of three phrases (times per 1,000 words) depends on $x$, party A's vote share in their district. Three newspapers use them too:

| | "family farms" | "fair wages" | "public safety" | Owner | Town's share for A |
|---|---|---|---|---|---|
| Members | $1+5x$ | $6-5x$ | $2$ | | |
| Paper 1 | 3 | 4 | 2 | Q | 0.3 |
| Paper 2 | 4 | 3 | 6 | Q | 0.7 |
| Paper 3 | 4 | 3 | 2 | R | 0.7 |

(a) Find each paper's slant: the $x$ of a member who would write like it.

(b) A columnist: "Paper 2 hammers 'public safety'. Its owner is pushing party A, and its readers are being misinformed." In 80 words or fewer: what does that phrase show about slant, which two papers bear on owners, which two on readers, and what does slant never measure?

(c) Had a thousand papers shown this pattern, what about readers would stay open? One sentence.

<details>
<summary>Solution</summary>

(a) *Paper 1:* $1+5x=3$ and $6-5x=4$ both give $x=\mathbf{0.4}$. *Papers 2 and 3:* $1+5x=4$ and $6-5x=3$ both give $x=\mathbf{0.6}$. "Public safety" gives no $x$: members use it equally often in every district.

**Must hit, strict (a):**

- 0.4, 0.6, 0.6, with "public safety" left out or given no weight.

**Must hit, strict (b):**

- The phrase shows nothing about [slant](../reference.md#media-slant-index). Paper 3 uses it a third as often and has the same slant.

- *Owners:* 2 and 3, one town and two owners. No difference.

- *Readers:* 1 and 2, one owner and two towns. Slant is higher where A is stronger.

- Slant is likeness of wording, not accuracy.

**Must hit, strict (c):**

- Which way the arrow runs: papers may follow their readers, or have formed them.

**Accept:** in (c), "something else about towns may shape both". In (b), "three papers prove little", if the pairs are right.

**Wrong turns:** comparing papers 1 and 3, which differ in town *and* owner. In (c), "whether there is a link": a thousand papers would show the link, but not its direction.

**Model answer (b):** Members from every kind of district say "public safety" equally often, so it tells us nothing about slant. For owners, compare papers 2 and 3: same town, different owners, same slant. For readers, compare 1 and 2: same owner, more slant toward A where A is stronger. The pattern follows the town, not the owner. And slant compares wording with politicians' wording; it cannot say whether a story is true.

**Model answer (c):** Whether papers suit their readers or have made them, which only a shift in a town's politics from outside the news could show.

</details>

## Connections

- **Backward:** the formula is [`econometrics` 5.4](../../econometrics/lessons/05-04-censoring-truncation-sample-selection.md)'s truncated normal, and the filter is what turns the low power of [4.2](04-02-sizing-and-clustering-an-experiment.md) (its [minimum detectable effect](../reference.md#minimum-detectable-effect)) from a waste into a distortion. The count around 1.96 borrows the logic of [2.2](02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)'s [density test](../reference.md#density-test-for-close-elections), applied to $z$-statistics instead of vote margins.
- **Forward:** [6.5](06-05-the-replication-and-pre-registration-turn.md) turns from detecting the filter to removing it. Deciding on publication before the result exists makes this lesson's identifying assumption true by design. It also uses the exaggeration to ask why a true finding can fail to replicate.
- **Sideways:** [`philosophy-of-science` 3.3](../../philosophy-of-science/lessons/03-03-replication-error-statistics-and-severe-testing.md) promised these tools; its [forking paths](../../philosophy-of-science/reference.md#forking-paths) are selection *inside* a study, where this lesson's filter works *between* studies. Leaving out cases because of their outcome is the same fault in case studies: [truncation on the outcome](../../comparative-politics/reference.md#truncation-on-the-outcome) in `comparative-politics`. [`bayesian-statistics` 3.5](../../bayesian-statistics/lessons/03-05-combining-studies.md) shows the filter at work in medicine, where a pooled result was contradicted by one very large trial.
