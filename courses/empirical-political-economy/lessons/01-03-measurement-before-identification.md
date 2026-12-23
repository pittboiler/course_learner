# Empirical Political Economy · Lesson 1.3: Measurement before identification

> ⏱ ~15 min · Module 1: From a model to an estimate · Builds on: [1.2](01-02-why-political-treatments-are-never-assigned.md), [`econometrics` 3.5](../../econometrics/lessons/03-05-measurement-error-and-simultaneity.md), [`econometrics` 3.4](../../econometrics/lessons/03-04-omitted-variable-bias.md), [`comparative-politics` 3.2](../../comparative-politics/lessons/03-02-measuring-regimes-polity-and-freedom-house.md) · Unlocks: [1.4](01-04-ideal-points-reading-ideology-from-votes.md), [4.1](04-01-turnout-field-experiments.md), [5.1](05-01-measuring-corruption.md), [6.1](06-01-text-as-data-from-documents-to-a-validated-label.md)

## Why this matters

After the 2008 US election, 84 percent of respondents to a large online survey said they had voted. Official records confirmed a vote for 69 percent of respondents. Of those with no recorded vote, about half claimed one. [1.2](01-02-why-political-treatments-are-never-assigned.md) asked who chose the treatment. This lesson asks something that comes first: is the column in the dataset the thing you want to know about, and if not, what does that do to your estimate?

## The idea

Every variable is a report: someone answered a question, scored a country or matched a name to a file. It is truth plus error, and what the error does depends on two things: **where it sits** (in the outcome, the treatment or a control) and **what it moves with** (nothing, the groups you are comparing, or the outcome itself).

[`econometrics` 3.5](../../econometrics/lessons/03-05-measurement-error-and-simultaneity.md) worked the best-behaved cases: pure noise in the only regressor shrinks its slope toward zero, and pure noise in the outcome costs only precision. Political data are often worse behaved. People report what they think they should have done, experts read the news before they score, and the confounder you "controlled for" was measured badly too. That last case is the easiest to miss, and this lesson derives it.

## The measure

**Target.** Name the concept before the number. "Voted in the 2008 general election" is sharp. "Democracy" and "corruption" are not, and for them the first question is [construct validity](../reference.md#construct-validity): does the number track this concept, or a neighbour of it? A scale can be precise about the wrong thing. Democracy indices are the standing case ([`comparative-politics` 3.2](../../comparative-politics/lessons/03-02-measuring-regimes-polity-and-freedom-house.md) and [3.3](../../comparative-politics/lessons/03-03-regimes-of-the-world-and-the-alternation-rule.md) build them and show [why they disagree](../../comparative-politics/reference.md#why-codings-diverge)). Name the version you use. [V-Dem](../../comparative-politics/reference.md#v-dem)'s version 16 (March 2026, data to the end of 2025) re-estimates the past, and the project warns against comparing versions.

**Instrument.** Our running measure is a survey answer: "did you vote?" Even the true rate needs a [denominator](../reference.md#turnout-denominators). In November 2024, 156,766,239 ballots were counted: 64.3 percent of eligible voters, but 59.2 percent of residents aged 18 and over (UF Election Lab, file v0.4, some states estimated).

**Error model.** Write the recorded value as $X = X^* + v$, truth plus error. The error is [classical](../../econometrics/reference.md#classical-measurement-error) if $v$ is unrelated to the truth, to the other regressors and to the outcome's own error $\varepsilon$. Then the reliability $\lambda = \mathrm{Var}(X^*)/\mathrm{Var}(X)$ is the share of the recorded variance that is real. A [yes/no variable](../reference.md#misclassified-binary-variable) cannot have classical error: a true yes can only be wrong downward. It needs two rates: $e_0$, the share of true noes recorded as yes, and $e_1$, the share of true yeses recorded as no (`econometrics` writes $a_0$ and $a_1$).

**Result.** [Where the error sits](../reference.md#where-the-error-sits) decides what it does.

| Error sits in | Effect on the coefficient of interest | Shown in |
|---|---|---|
| the outcome, classical | no bias, wider standard errors | `econometrics` 3.5 |
| a yes/no outcome, same rates in both groups | the gap is multiplied by $1-e_0-e_1$ | Example 2 |
| a yes/no outcome, different rates | the gap can shrink, grow, appear or reverse | Example 2 |
| the only regressor, classical | multiplied by $\lambda$ | `econometrics` 3.5 |
| the only regressor, yes/no, errors unrelated to the outcome | shrinks; reverses only if $e_0+e_1>1$ | `econometrics` 3.5 |
| a **control**, classical | part of the omitted-variable bias stays | below |
| a regressor or a control, and [moves with $\varepsilon$](../reference.md#error-that-moves-with-the-outcome) | no guaranteed size or sign | Problem 3 |

*In words:* noise blurs or shrinks. Error that sits in a control, differs across the groups compared, or follows the outcome can create an effect or reverse one.

Take a democracy index, alone in a regression, with signal variance 4 and error variance 1. Then $\lambda = 0.8$, and a true slope of 1.5 shows up as 1.2, if the error is noise. If coders grow stricter over the years, the error is [drift](../reference.md#drift-in-an-index), tied to time, and $\lambda$ does not describe it (the dispute in [`comparative-politics` 4.8](../../comparative-politics/lessons/04-08-explaining-and-measuring-backsliding.md)). Treier and Jackman (2008) find the error in one such index large enough to matter in a regression.

**Result.** A [noisy control](../reference.md#reliability-of-a-control) leaves confounding behind. Let the truth be $Y = \beta D + \delta W + \varepsilon$, where $W$ confounds the treatment $D$, with $\pi$ the slope of $W$ on $D$ and $\rho$ their correlation. Leave $W$ out and the coefficient on $D$ is off by $\delta\pi$ ([1.2](01-02-why-political-treatments-are-never-assigned.md)). You control instead for $\tilde W = W + v$, with classical $v$ and reliability $\lambda$.

By the [Frisch-Waugh-Lovell theorem](../../econometrics/reference.md#frisch-waugh-lovell-theorem), a control works only through the part of it that $D$ does not explain. For $W$ that part has variance $(1-\rho^2)\mathrm{Var}(W)$. For $\tilde W$ it also carries all of $v$. Call the noise's share of it $s$. The coefficient on $\tilde W$ is then attenuated to $\delta(1-s)$, so the control removes only $(1-s)\delta\pi$ of the bias, and $s\,\delta\pi$ stays:

$$s=\frac{\mathrm{Var}(v)}{(1-\rho^2)\mathrm{Var}(W)+\mathrm{Var}(v)}=\frac{1-\lambda}{1-\lambda\rho^2}\;\ge\;1-\lambda .$$

*In words:* a control that is 80 percent reliable removes at most 80 percent of the bias, and less the more closely the confounder moves with the treatment. Taking out $D$ removes signal and leaves the noise untouched. (This assumes one confounder, classical error and a linear model.)

**Validation.** Check it against something recorded by another route: turnout records for a survey answer ([vote validation](../reference.md#vote-validation)), engineers' measurements for villagers' beliefs about corruption ([5.1](05-01-measuring-corruption.md)), a second coder for a judgement. Then report the error *by group*: a difference there can make or reverse a gap.

## The evidence

**Ansolabehere and Hersh** ("Validation: What Big Data Reveal About Survey Misreporting and the Real Electorate", *Political Analysis*, 2012) [measure overreported turnout](../reference.md#overreported-turnout). *Compared:* the answers of 26,181 respondents to a 2008 online survey, the CCES (Cooperative Congressional Election Study), with a commercial file of official voting records. *Assumption:* no voting record means no vote. *Estimates* (Table 1, percent; no standard errors are printed): 84.3 said they voted, 68.5 were validated, and turnout among eligible voters was 61.6. So the 22.7-point gap is 15.8 points of misreporting plus 6.9 of who ends up in the survey. Of validated *nonvoters*, 52.0 percent claimed a vote; of validated voters, 99.1 percent did. The error runs one way. It is commoner among nonvoters who are educated, partisan and interested in politics, the traits that go with voting, so regressions on reported votes overstate them.

*Critique.* Berent, Krosnick and Lupia (*Public Opinion Quarterly*, 2016; abstract), working on another 2008 survey, hold that matching misses many registered voters. The misses pull validated turnout down, so its apparent accuracy is "likely an illusion"; and respondents who can be checked nearly always answered truly. An invented case shows the first point. Take 60 voters, who all say so, and 40 nonvoters, 12 of whom claim a vote. Fail to match 6 of the voters, and the file shows 46 "nonvoters" with 18 claims: 39 percent, where the truth is 30. Ansolabehere and Hersh anticipated the worry: among respondents found in the database, much the same people misreport.

**Enamorado and Imai** (*Public Opinion Quarterly*, 2019) [validate](../reference.md#vote-validation) by an open method. *Compared:* two 2016 surveys with a file of over 180 million voter records, matched by a probability model. *Assumption:* the model's match probabilities are right. In the ANES (American National Election Studies) 76 percent said they voted, in the CCES 84; actual turnout was 57.6 or 58.8, by source. *Estimates* of validated turnout (Table 4, percent, standard errors in parentheses):

| Survey | $N$ | Matched by algorithm | Then reviewed by hand |
|---|---|---|---|
| ANES | 3,649 | 65.0 (1.0) | 59.8 (1.0) |
| CCES | 52,899 | 55.7 (0.4) | 50.3 (0.4) |

They blame mostly overreporting: of nonvoters who *were* found in the file, 31 to 44 percent claimed a vote (Table 6). The critics' high accuracy, they reply, pools these with the far more numerous voters. *What stays untidy:* hand review lowers both figures by about 5 points, which helps the ANES and hurts the CCES, whose patchy addresses, they suspect, make reviewers discard true matches. Under either rule, one survey misses actual turnout by at least 6 points (our arithmetic). (Jackman and Spahn, 2019, give overreporting 6 of the 2012 ANES gap's 13 points, the largest part.)

Karp and Brockington (*Journal of Politics*, 2005), with validated turnout from five countries, find that nonvoters may be likelier to claim a vote where voting is commoner.

**The crux.** Is a respondent who cannot be found in the records a nonvoter or a failed match?

**What would move it.** A match that often missed known voters would embarrass the validators, who can still point to the nonvoters they did find. A survey drawn *from* the voter file, needing no match, would embarrass the critics if it found as many false claims; they could answer that it leaves out the people the records lose.

## Picture

![Line chart: the share of bias a noisy control leaves rises from its floor as confounder and treatment become more correlated, for reliabilities 0.8 and 0.9](assets/01-03-fig1.svg)

Each curve starts at its floor, $1-\lambda$ (dashed), and climbs as the confounder and the treatment move together; the dot is Example 1.

## Worked examples

**Example 1 (clean): the noisy control.** In Bexmoral (invented), $D$ counts civic events a person attends, $W$ is interest in politics and $Y$ counts political acts. The truth is $Y = D + 1.5W + \varepsilon$, with $\mathrm{Var}(D)=1$, $\mathrm{Var}(W)=2$ and $\mathrm{Cov}(D,W)=1$. So $\pi = 1$ and $\rho^2 = 1/(1\times 2) = 0.5$. One survey question measures interest, with an error of variance 0.5.

- *No control:* the coefficient on $D$ is $1 + 1.5\times 1 = 2.5$.
- *Control for true interest:* it is $1$.
- *Control for measured interest:* $\lambda = 2/2.5 = 0.8$. Taking out $D$ leaves $W$ a variance of $2-1 = 1$, beside noise of $0.5$, so $s = 0.5/1.5 = 1/3$. (The formula agrees: $0.2/0.6$.) The coefficient on $D$ is $1 + 1.5/3 = 1.5$.

The tempting answer, 20 percent of the bias left and so 1.3, is wrong. The other coefficient misleads too: measured interest gets $1.5\times\tfrac23 = 1.0$, so interest looks less important than it is. A simulation of 400,000 people with this truth planted returns 2.50, 1.50 and 1.00.

**Example 2 (hard): a gap made by the answers.** Suppose true turnout is 60 percent among graduates and 40 among everyone else, a gap of 20 points.

*Same error in both groups.* Use the real rates from the 2008 CCES: 52 percent of nonvoters claim a vote and 0.9 percent of voters deny one. Graduates report $0.991\times 60 + 0.52\times 40 = 80.26$, the others $0.991\times 40 + 0.52\times 60 = 70.84$. The gap is $9.42 = 20\times(1-0.52-0.009)$, less than half the truth.

*Different error.* In Ubrilo (invented), all voters say so, but 30 percent of graduate nonvoters claim a vote against 10 percent of other nonvoters. The reports are $60 + 0.3\times 40 = 72$ and $40 + 0.1\times 60 = 46$, a gap of **26**. Split it: $20\times(1-0.10) = 18$ comes from real voting, shrunk at the others' error rate, and $40\times(0.30-0.10) = 8$ from the graduates' extra claims.

One question understates the gap in the first case and overstates it in the second. Only validation by group can say which case you are in.

## Watch out

- You might think noise can only hide an effect, **but actually** that is classical error in a lone regressor. Noise in a control can leave a false effect standing.
- You might think half of Americans lie about voting, **but actually** it is half of validated *nonvoters* in one online survey, some perhaps failed matches.
- You might think "controlling for interest" holds interest fixed, **but actually** it holds a survey answer fixed. Ask for the reliability of the controls, not only of the treatment.
- You might think an exact figure for a district can stand in for its residents, **but actually** what holds among districts need not hold among persons ([ecological fallacy](../../social-theory/reference.md#ecological-fallacy), [`social-theory` 1.4](../../social-theory/lessons/01-04-testing-a-social-explanation.md)).

## One-liner

> Ask what the column records before you ask how the treatment was assigned: noise blurs or shrinks an estimate, error in a control leaves confounding behind, and error that follows the groups or the outcome can make an effect or reverse one.

## Problems

**P1 (🟢)** *(Exegetical (a) · Formal (b).)*

(a) For each study, say where the error sits and what the table says it does to the coefficient of interest. One line each.

- (i) Voting is the outcome, compared between two groups. Survey answers overclaim, and the same share of nonvoters claims a vote in each group.
- (ii) Income is the confounder. It enters as a control, as people recall it, with slips unrelated to anything else in the study.
- (iii) Experts who have seen each city's crime figures score how well its police are run. The score is then used to explain crime.

(b) A democracy index has signal variance 3 and error variance 2. The error is classical, and the index is the only regressor. The true slope is 2.5. What slope does the regression show in a large sample?

**P2 (🟡)** *(Exegetical (a), (c) · Formal (b).)* From an **invented** memo by the election office of Bexmoral:

> "Last spring we drew 2,000 people by lot from the housing register and sent them to an evening class on why voting is a citizen's duty. All of them came. In our survey after the election, 68 percent of them told us they had voted, against 60 percent of 2,000 others drawn from the same register. The lot decided who attended, so nothing else can explain the gap. The class raised turnout by 8 points."

(a) The lot was fair and nobody dropped out. What is still wrong with the last sentence? 60 words or fewer.

(b) Suppose the class changed nobody's vote. True turnout was 50 percent in both groups, and everyone who voted says so. What share of nonvoters claimed a vote in each group?

(c) Name the check that could tell the two stories apart, and one weakness of that check. 60 words or fewer.

**P3 (🔴)** *(Formal (a), (b) · Exegetical (c).)* In Ubrilo (invented), provinces with more honest officials prosecute more corruption cases: $Y = \beta X^* + \varepsilon$, where $X^*$ is true honesty, $\beta = 0.5$, and $\varepsilon$ is everything else that moves prosecutions, unrelated to $X^*$. Experts score honesty as $X = X^* + v$. Let $S=\mathrm{Var}(X^*)=2$ and $V=\mathrm{Var}(v)=1$, with $v$ unrelated to $X^*$. But where prosecutions are unusually high the experts read the headlines and mark the province down, so $g=\mathrm{Cov}(v,\varepsilon)=-1.6$.

(a) Show that regressing $Y$ on $X$ gives the slope $\dfrac{\beta S+g}{S+V}$ in a large sample, and compute it.

(b) What would the slope be with the same noise and no headlines ($g=0$)? Below what value of $g$ does the sign reverse?

(c) An invented editorial sees the slope from (a) and argues: "Noise only ever hides effects, so the true effect must be even more negative." Answer it in two sentences.

<details>
<summary>Solutions</summary>

**P1** *(Exegetical (a) · Formal (b))*

(a)

- (i) In a yes/no outcome, with equal rates in both groups. The gap shrinks: it is multiplied by $1-e_0-e_1$ and keeps its sign as long as $e_0+e_1<1$.
- (ii) In a control, classical. The coefficient on the treatment keeps part of the omitted-variable bias, at least the share $1-\lambda$.
- (iii) In the regressor, and it moves with the outcome's own error. No guaranteed size or sign.

(b) $\lambda = \dfrac{3}{3+2} = 0.6$, so the slope is $0.6\times 2.5 = 1.5$.

**Must hit, strict (a):**

- (i) Outcome, same rates, gap shrinks. "No effect, because it is only the outcome" is the row for *classical* error, and a yes/no answer cannot have that.

- (ii) The damage is to the *treatment's* coefficient, and it is leftover confounding, not shrinkage toward zero.

- (iii) The experts have seen the outcome, so the error is tied to it, and the shrinkage rule does not apply.

**Must hit (b):**

- Reliability is signal over total variance, $3/5$, not signal over noise, $3/2$. The slope is multiplied by it.

**Accept:** for (i), "biased toward zero"; for (iii), "reverse causation through the score", if the answer adds that the sign is not guaranteed.

**Wrong turns:** calling (ii) attenuation of the treatment effect. The leftover bias can point either way, since it has the sign of $\delta\pi$.

---

**P2** *(Exegetical (a), (c) · Formal (b))*

(b) Half of each group did not vote. Let $e_0$ be the share of nonvoters who claim a vote.

After the class: $50 + 50\,e_0 = 68$, so $e_0 = 18/50 = 36$ percent.

The others: $50 + 50\,e_0 = 60$, so $e_0 = 10/50 = 20$ percent.

A gap of 8 points appears with no effect on voting at all.

**Must hit, strict (a):**

- The error sits in the outcome: the survey records what people *say*.

- The treatment itself can change that error. A class on the duty to vote gives nonvoters a reason to claim a vote.

- So the lot identifies the class's effect on *reported* voting, not on turnout.

**Must hit, strict (c):**

- Compare both groups' names with official turnout records.

- Its weakness: a voter who cannot be matched is counted as a nonvoter.

**Must hit (b):**

- Divide the extra claims by the *nonvoters* (50), not by the whole group.

**Accept:** in (a), "social desirability", if it is tied to the class rather than to surveys in general. In (c), as a weakness, records that are incomplete, out of date or closed to researchers.

**Wrong turns:** calling the problem selection: the lot rules that out. Asking for a bigger sample: a gap of 8 points with 2,000 in each group is about five standard errors, so chance is not the rival. Asking for a second survey, which repeats the same error.

**Model answer (a):** The lot makes the two groups alike, so the class did cause the gap in *answers*. But the class taught that voting is a duty, which may make nonvoters likelier to say they voted. The 8 points mix any real effect on turnout with an effect on reporting.

**Model answer (c):** Match both groups to the official turnout records and compare recorded votes. A voter whose name or address does not match will count as a nonvoter. Since the lot spreads such failures evenly over the groups, they would shrink a true gap rather than create one.

---

**P3** *(Formal (a), (b) · Exegetical (c))*

(a) The slope is $\mathrm{Cov}(X,Y)/\mathrm{Var}(X)$.

$$\mathrm{Cov}(X^*+v,\ \beta X^*+\varepsilon) = \beta S + \underbrace{\mathrm{Cov}(X^*,\varepsilon)}_{0} + \beta\underbrace{\mathrm{Cov}(v,X^*)}_{0} + \underbrace{\mathrm{Cov}(v,\varepsilon)}_{g} = \beta S + g,$$

and $\mathrm{Var}(X) = S+V$, because $v$ is unrelated to $X^*$. So the slope is

$$\frac{0.5\times 2 - 1.6}{2+1} = \frac{-0.6}{3} = -0.2 .$$

(b) With $g=0$: $1/3 \approx 0.33$, which is $\lambda\beta = \tfrac23\times 0.5$. The numerator is negative when $g < -\beta S = -1$.

**Must hit, strict (a), (b):**

- All four covariance terms considered, with two of them zero for stated reasons.

- $-0.2$; $1/3$; the sign reverses for $g$ below $-1$.

**Must hit, strict (c):**

- The "noise only hides" rule needs an error unrelated to the outcome. This one is built from the outcome.

- The true effect is $+0.5$, so the editorial has the sign wrong.

**Accept:** in (c), any wording that says the scores are partly a record of the prosecutions themselves.

**Wrong turns:** dividing by $S$ instead of $S+V$, which gives $-0.3$. "Correcting" the slope by dividing by the reliability: $-0.2/(2/3) = -0.3$ moves further from the truth.

**Model answer (c):** The rule holds for classical error, which is unrelated to the outcome, but these scores were marked down because prosecutions were high. That error alone turned a true effect of $+0.5$ into $-0.2$, so the real effect is not more negative: it is positive.

</details>

## Flashback

**From Lesson [1.1](01-01-what-an-empirical-political-economy-paper-claims.md) (What an empirical political-economy paper claims):** *(Formal (a) · Exegetical (b).)* In invented Fimbralo every ward has five streets. In some wards, drawn by lot, two streets (also by lot) got a leaflet about the council's budget hearing; the other wards got none. Clerks counted who came, in percent of a street's residents: leafleted streets 9, the other streets of those wards 9, streets in wards without leaflets 5. The council reports: "Leafleted streets came no more than their neighbours. Leaflets do not work."

(a) Let attendance be $y_0+\tau D+\theta\,(\text{share of the ward's other four streets leafleted})$; ignore sampling error. Find $y_0$, $\tau$, $\theta$, and what leafleting every street would add, against none.

(b) 80 words or fewer: how can the council's comparison show zero although leaflets work? What does the last figure in (a) assume that this trial never observed, and which wards would test it?

<details>
<summary>Solution</summary>

(a) *Wards without leaflets:* $y_0=5$.

*No leaflet, in a leafleted ward:* two of the other four streets have one, so $5+\tfrac24\theta=9$ and $\theta=8$.

*Leafleted:* only one of the other four has one, so $5+\tau+\tfrac14\times 8=9$ and $\tau=2$.

*Every street:* $5+2+8=15$, so leaflets everywhere add $\tau+\theta=10$ points. *Check:* the trial's gap should be $\tau-\theta/(n-1)=2-\tfrac84=0$, as reported.

**Must hit, strict (a):**

- $y_0=5$, $\tau=2$, $\theta=8$; 10 points.

**Must hit, strict (b):**

- The leaflets moved the comparison streets too ([interference](../reference.md#interference-between-units)), so these do not show attendance without leaflets.

- The 10 assumes that the straight line holds up to a share of 1. The trial saw only 0, a quarter and a half.

- Wards, drawn by lot, with all five streets leafleted.

**Accept:** in (a), the leafleted wards' gain of 4 points scaled up by 5/2, which uses the same straight line. In (b), "SUTVA fails".

**Wrong turns:** "selection" (both draws were by lot); "misreporting" (clerks counted); "a bigger trial" (it would return the same zero, more precisely); giving 4 as the effect of leaflets everywhere.

**Model answer (b):** The leaflets raised attendance in the comparison streets as well, from 5 to 9. Those streets had two leafleted neighbours out of four, the leafleted ones only one, and that difference hides the leaflet's own 2 points. The 10 assumes that attendance keeps rising in a straight line, but no street had more than half of its neighbours leafleted. Draw some wards by lot and leaflet all five streets.

</details>

## Connections

- **Backward:** [1.1](01-01-what-an-empirical-political-economy-paper-claims.md) named the [estimand](../reference.md#estimand), and a badly recorded outcome changes it: "the effect on what people say" is a different target. [1.2](01-02-why-political-treatments-are-never-assigned.md) listed what choosers knew, and this lesson adds that a control for it works only as well as it is measured. The cases of classical error are [`econometrics` 3.5](../../econometrics/lessons/03-05-measurement-error-and-simultaneity.md)'s.
- **Forward:** [1.4](01-04-ideal-points-reading-ideology-from-votes.md) builds a measure from scratch, legislators' positions from their votes. [4.1](04-01-turnout-field-experiments.md) takes turnout from public records, not answers. [4.6](04-06-measuring-what-nobody-admits.md) designs questions around [social desirability](../reference.md#social-desirability-bias). [5.1](05-01-measuring-corruption.md) sets corruption perceptions beside audits, and [6.1](06-01-text-as-data-from-documents-to-a-validated-label.md) asks what a classifier's mistakes do to a later regression.
- **Sideways:** $e_0$ is the false-positive rate of [`machine-learning` 4.2](../../machine-learning/lessons/04-02-classification-metrics.md) and $e_1$ is one minus recall: a survey answer is a classifier for voting. In [`political-economy` 4.2](../../political-economy/lessons/04-02-career-concerns-and-pandering.md), voters credit an incumbent with only a share $\kappa$ of a surprise in the record, and $\kappa$ has the form of $\lambda$: signal variance over total variance. [`comparative-politics` 4.8](../../comparative-politics/lessons/04-08-explaining-and-measuring-backsliding.md) argues over whether experts' errors are noise or drift.
