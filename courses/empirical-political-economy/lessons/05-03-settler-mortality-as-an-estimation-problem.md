# Empirical Political Economy · Lesson 5.3: Settler mortality as an estimation problem

> ⏱ ~15 min · Module 5: Corruption, institutions and economic shocks · Builds on: [5.1](05-01-measuring-corruption.md), [`institutions-and-development` 1.4](../../institutions-and-development/lessons/01-04-colonial-origins-and-the-argument-about-it.md), [`econometrics` 3.6](../../econometrics/lessons/03-06-instrumental-variables.md), [3.7](../../econometrics/lessons/03-07-two-stage-least-squares.md), [3.8](../../econometrics/lessons/03-08-weak-instruments-and-late.md) · Unlocks: [5.4](05-04-does-income-cause-democracy-the-panel-argument.md), [5.5](05-05-trade-shocks-building-a-shift-share-exposure.md)

## Why this matters

By one famous estimate, one more point of protection against expropriation, on a scale of 0 to 10, makes a country about two and a half times as rich. Few numbers in the study of institutions are quoted, or fought over, as much. It rests on how fast Europeans died in the colonies. The argument in words, with its critics, is [`institutions-and-development` 1.4](../../institutions-and-development/lessons/01-04-colonial-origins-and-the-argument-about-it.md). This lesson does the arithmetic: where the number comes from, what it would take to explain it away, and what happens when many countries share one death rate.

## The idea

Rich countries can afford good rules, so comparing rules with incomes proves little ([1.2](01-02-why-political-treatments-are-never-assigned.md)). Daron Acemoglu, Simon Johnson and James Robinson looked for something that moved the rules and touched income no other way. Where Europeans died fast, few settled, and the colony was built for extraction. If those rules lasted, old death rates can serve as an [instrument](../../econometrics/reference.md#instrumental-variable) for today's.

An instrument trades one hard question for two easy regressions. How much less protection goes with more death? How much less income? Divide the second by the first. The division is right only if old deaths reach today's income *through protection and no other way*. No data can show that. But "could there be another way?" is the wrong question, because the answer is always yes. Ask instead: **how strong would the other way have to be?** That one has a number.

## The design

**Estimand.** The effect of one more point of *current* protection against expropriation (scored 0 to 10, averaged over 1985–95) on log income per head in 1995, among former colonies. The treatment is [today's rules, not colonial ones](../../institutions-and-development/reference.md#current-vs-colonial-institutions).

**Comparison.** Colonies where European settlers and soldiers died fast against colonies where they did not.

**Identifying assumption.** Given the controls, old mortality is unrelated to the other causes of today's income, and reaches income only through current protection ([two halves](../../institutions-and-development/reference.md#two-halves-of-exclusion) of one assumption). *In words:* one road, no detours.

**Result.** [The price of a detour](../reference.md#plausible-exogeneity-threshold). Let $Z$ be log mortality, $D$ protection and $Y$ log income. The first stage $\pi_1$ is the slope of $D$ on $Z$; the reduced form $\rho_1$ is the slope of $Y$ on $Z$; the instrument's estimate is $\hat\beta=\rho_1/\pi_1$ ([`econometrics` 3.6](../../econometrics/lessons/03-06-instrumental-variables.md)). Here both slopes are negative. Now let mortality also act on income directly, by $\eta$ per unit of $Z$. Then $\rho_1=\beta\pi_1+\eta$, so

$$\beta=\frac{\rho_1-\eta}{\pi_1}.$$

The effect vanishes exactly when $\eta=\rho_1$. *In words:* to explain the whole estimate away, a detour must be as big as the reduced form itself, and a smaller one costs in proportion. So report the reduced form, in units a critic can judge.

**Why does the instrument give more than least squares?** [Four readings](../reference.md#iv-larger-than-ols):

- *Noise.* With [classical error](../../econometrics/reference.md#classical-measurement-error) in protection, least squares returns $\lambda\beta$, where $\lambda$ is reliability. The instrument repairs that, so $\hat\beta_{OLS}/\hat\beta_{IV}=\lambda$.
- *A detour* with the sign of $\pi_1$: here, old deaths lowering income directly.
- *Confounding that pulls least squares down.* (The usual worry, rich countries buying better rules, pushes it up.)
- *Other countries.* The instrument averages over the places it moved.

The gap alone does not say which.

**[Listing the paths](../reference.md#listing-the-paths).** Judging an instrument is a procedure:

1. Write down every arrow out of the instrument, and whatever may have *set* it.
2. For each, ask what else it predicts: a trait to hold fixed, or a place where the instrument could not have moved the treatment, so that any link to the outcome must be a detour.
3. For what is left, give the size that would matter. That is the formula above.
4. Say what stays untested. (Overidentification tests ask only [whether instruments agree](../../econometrics/lessons/03-07-two-stage-least-squares.md).)

For settler mortality (the rivals' full case is [`institutions-and-development` 1.5](../../institutions-and-development/lessons/01-05-reversal-of-fortune-and-the-rival-deep-determinants.md)):

| Path | Evidence offered | Left open |
|---|---|---|
| Disease lowers income now | with today's malaria held fixed, 0.69 (0.25) | other diseases; and malaria may itself reflect bad rules |
| Settlers brought schooling | historical instruments for both (below) | those need "no detours" too |
| Colonial rules act on their own | the authors' claim is that they lasted | nothing here separates old rules from new |
| Geography set both | with latitude held fixed, 1.00 (0.22) | geography that latitude misses |

**Result.** [Shared records](../reference.md#shared-records-and-the-first-stage). Countries that carry one mortality rate share its error and often much else, so the evidence is nearer the number of *records* than of countries. [Cluster](../../econometrics/reference.md#cluster-robust-variance) by record, as for [precincts in 4.2](../reference.md#design-effect-applied). The estimate stays put; the first-stage $F$ can collapse. *In words:* same answer, less right to it.

With a [weak](../../econometrics/reference.md#instrument-strength-thresholds) first stage, report the [Anderson–Rubin set](../reference.md#anderson-rubin-set): every $b$ for which $Y-bD$ is unrelated to $Z$. *In words:* keep each effect the data cannot rule out. With one instrument it is an ordinary interval only if $F$, computed the same way, passes its critical value. Otherwise it is unbounded, with one gap or none.

**What would falsify it.** No first stage once records count once each. Or old mortality predicting income in places whose institutions it could not have touched.

**Whom it is about.** [Countries whose protection today moved with old mortality](../reference.md#whose-institutions-moved), weighted by how much ([`econometrics` 3.8](../../econometrics/lessons/03-08-weak-instruments-and-late.md)). Not places Europeans would have settled, or avoided, at any death rate; and not countries never colonized.

## The evidence

**The estimate.** Acemoglu, Johnson and Robinson ("The Colonial Origins of Comparative Development", *American Economic Review*, 2001, Table 4). *Compared:* 64 former colonies, by settler mortality. *Assumption:* no detours. *Estimates:* two-stage least squares (2SLS) [0.94 (0.16)](../reference.md#settler-mortality-estimate); first stage −0.61 (0.13); least squares 0.52 (0.06). ([1.2](01-02-why-political-treatments-are-never-assigned.md)'s 0.41 also holds latitude and continent fixed, so it is not the partner of 0.94.) The reduced form is not printed. Our arithmetic makes it $0.94\times(-0.61)\approx-0.57$, and recomputing it from the figures in the paper's appendix agrees: −0.57 (0.08), with a first-stage $F$ of 23. *On the gap,* the authors point to noise in the protection score. Their check uses a second score, limits on the executive, as the instrument: 0.87 (0.16). That repairs only noise the two scores do not share; a common [halo](../reference.md#halo-in-a-perception) survives it.

*Critique (exclusion).* Edward Glaeser and coauthors (*Journal of Economic Growth*, 2004): settlers brought their schooling as well as their rules, and the usual institutions scores are unsuited to the question. *Reply.* Acemoglu, Francisco Gallego and Robinson (*Annual Review of Economics*, 2014): with historical instruments for both, the institutions effect remains, and schooling's falls to the size found in studies of individuals.

**The records.** David Albouy (Comment, *American Economic Review*, 2012) *compares* the same regressions with doubtful rates revised, flagged or dropped, and errors clustered by shared rate. *Assumption:* the rates he flags are the untrustworthy ones. *Finding:* 36 of the 64 countries carry a rate taken from another country; handled his way, the first stage is not robust and valid confidence sets are often infinite. He concludes that the data can neither confirm nor reject the hypothesis. *Reply* (same issue): he discards almost 60 percent of the sample although deaths there are documented, and codes his campaign indicator inconsistently; limiting extreme rates makes the results stronger.

How much of this is sharing alone? The authors reported in 2001 that clustering changed little. Take their rates as given and cluster by the 36 distinct ones (a different 36): in our computation $F$ falls from 23 to 12.5, and the Anderson–Rubin set is still an interval, 0.67 to 1.87. (Tanzania is at 280, as in their data file; the paper prints 145, which gives 0.65 to 1.83.) On that count, the fight is over the rates themselves.

**[Three disputes](../reference.md#three-disputes-about-an-instrument), not one.** *Data:* which rates count. *Strength:* what follows if the first stage is weak. *Exclusion:* are there detours. A strong first stage says nothing about the third. (A 2025 survey of 352 experts, by Buchner and coauthors, found no consensus on the exchange, with a slight lean to Albouy. Opinion is not evidence about an instrument.)

For the toolbox: Conley, Hansen and Rossi (2012) put standard errors on the detour formula; Lee and coauthors (2022) give the $t$ cutoff each $F$ calls for; Lal and coauthors (2024) re-estimated 70 political-science designs and found 2SLS larger than least squares in 97 percent, by a median factor of 3.4. Here it is 1.8.

**The crux.** On exclusion: each doubling of old mortality goes with a third less income (Example 1); how much of that third travels by detour? On the data, it is [whether borrowed rates measure what settlers faced](../../institutions-and-development/reference.md#albouys-critique).

**What would move it.** Independent death records for the borrowed rates: a scatter would embarrass the authors, who hold that good records already exist; a close match, Albouy, who doubts the sources can yield them. And the slope of income on old mortality where institutions could not have responded: a steep one would embarrass the authors, a flat one their critics, though either could answer that such places differ in other ways.

## Picture

![Line falling from 0.94 to zero as the income lost directly per doubling of mortality rises from nothing to 33 percent, with marks at 7, 16 and 33 percent](assets/05-03-fig1.svg)

Whoever doubts the published 0.94 on exclusion must defend a point on this line.

## Worked examples

**Example 1 (clean): what would overturn the published estimate?**

1. *Reduced form:* $0.94\times(-0.61)=-0.573$.
2. *Per doubling of mortality:* $Z$ rises by $\ln 2=0.693$. Protection is $0.61\times0.693=0.42$ points lower, and income is multiplied by $2^{-0.573}=0.67$. (The sample spans over eight doublings, from Australia's 8.55 deaths a year per 1,000 to Mali's 2,940.)
3. *To explain everything away,* set $\eta=-0.573$. Doubling the old death rate must cut today's income by **a third, directly**, with institutions held fixed.
4. *Smaller detours.* A direct loss of 7 percent per doubling ($\eta=-0.1$) leaves $0.473/0.61=0.78$. To get down to the least-squares 0.52 takes $\eta=-0.256$, or 16 percent.
5. *If noise were the whole gap,* $\lambda=0.52/0.94=0.55$: nearly half the variation in measured protection would be error.
6. *Sampling error.* The usual interval is $0.94\pm1.96\times0.16$, or 0.63 to 1.25. Lee and coauthors' nearest tabulated cutoff (2.518, at $F=22.5$; ours is 23) gives 0.54 to 1.34. Both treat 64 countries as 64 independent rates.

Is a third off per doubling absurd, or could disease, schooling and climate add up to it? That is an argument about history and medicine, now with a target.

**Example 2 (hard): 96 provinces, 24 records.** Dabrinel is simulated, and the true effect is 1. Each old death record serves four neighbouring provinces, whose shocks are mostly common. One draw, picked to show the problem, gives a 2SLS estimate of 0.97:

| | Provinces as independent | Clustered by record |
|---|---|---|
| First-stage $F$ | 18.7 | 3.2 |
| 95 percent set | 0.54 to 1.41 | below 1.76, or above 3.58 |

![Number line: a short bar from 0.54 to 1.41, and below it two bars running off both ends with a gap from 1.76 to 3.58; the true effect 1 is marked](assets/05-03-fig2.svg)

The first set is the usual interval, the second Anderson–Rubin's. With 24 records $F$ must pass 4.3; it does not, so the set is unbounded, and it includes zero. Nor was the draw a freak. Over 4,000 draws the conventional interval covers the truth 80 percent of the time, the clustered set 93; the set is unbounded in 48 percent. The estimate never moved. What we may claim did. (This is no model of the 64 countries: their set, above, is bounded.)

## Watch out

- **You might think** a strong first stage defends the instrument, **but actually** it says that mortality predicts protection, not that mortality has no other road to income.
- **You might think** an estimate above least squares proves the instrument removed noise, **but actually** a detour, or a different set of countries, does the same.
- **You might think** clustering repairs borrowed rates, **but actually** it widens the claim honestly and leaves any bias from bad borrowing where it was.
- **You might think** $F$ above 104.7 is a pass mark, **but actually** it is the price of keeping 1.96. Below it, use a larger cutoff or an Anderson–Rubin set.

## One-liner

> An instrument's estimate is one slope over another: the detour that would explain it away is as large as the reduced form, and what you may claim depends on how many independent records lie behind the first stage.

## Problems

**P1 (🟢)** *(Exegetical.)* A customs road crossed invented Quistemor 200 years ago. A paper asks whether good provincial tax offices raise income per head today. Its instrument for the quality of a province's office is the province's distance from the old road, because the first offices opened along it.

(a) List three ways in which old distance could go with today's income without passing through tax offices. At least one must be about how the road came to run where it did. One line each.

(b) For one of them, name evidence that would bear on it. One line.

(c) The authors meet every doubt by reporting a first-stage $F$ of 60. In one sentence: what does that settle, and what does it not?

**P2 (🟡)** *(Formal (a), (b) · Exegetical (c).)* A study of invented Dabrinel (not the simulation above) regresses log income per head on a 0–10 score for protection of property. Least squares gives 0.30. With an old death rate as the instrument, 2SLS gives 0.90. Ignore sampling error.

(a) If classical error in the score were the whole reason for the gap, what would the score's reliability be?

(b) Two independent codings of the same provinces put the reliability at 0.75. Correct the least-squares figure for that much noise. How much of the gap of 0.60 is left?

(c) Give two further explanations of what is left, one line each, saying which way each must push. Would "rich provinces can afford to protect property" be one of them?

**P3 (🔴)** *(Formal (a)–(c) · Exegetical (d).)* In another study of invented Quistemor, the slope of log income on the instrument is 0.30 (0.12) and the slope of protection on the instrument is 0.20 (0.12). Both standard errors are clustered by record, there are many records, and the two estimates are uncorrelated. For a candidate effect $b$, the Anderson–Rubin statistic is

$$T(b)=\frac{(0.30-0.20\,b)^2}{0.12^2+0.12^2\,b^2},$$

and $b$ stays in the 95 percent set if $T(b)\le 3.84$.

(a) Compute the 2SLS estimate and the first-stage $F$ (the squared ratio of slope to standard error).

(b) Which of $b=0$, $1$, $-5$ and $-10$ are in the set?

(c) What does $T(b)$ tend to as $b\to\pm\infty$? What shape is the set, then?

(d) An editor writes: "This set is infinite, so the paper says the effect may be infinite. That is absurd: reject." Answer in two sentences, using the fact that 0 is not in the set.

<details>
<summary>Solutions</summary>

**P1** *(Exegetical, strict)*

**Must hit, strict (a):**

- Three routes from old distance to today's income that bypass the tax offices.

- At least one is about what *set* the instrument: the road was sent through land that was already rich, flat, densely settled or near a port, so distance goes with old wealth. That breaks independence, not only "no other road".

- The others are detours proper: trade, towns, schools, migrants or a later railway that followed the road and still raise income.

**Must hit, strict (b):**

- Evidence that separates this path from tax offices: a trait measured before the road was built, or a place where the road could not have changed the tax office.

**Must hit, strict (c):**

- It settles strength (relevance): distance does predict office quality. It says nothing about detours or about how the route was chosen.

**Accept:** in (b), provinces along a road that was planned and never built (if they are rich too, the route was chosen for wealth); a neighbouring region that the road crossed but that has one uniform tax office (any gradient there is a detour); incomes or population before the road.

**Wrong turns:** in (b), "control for trade today" with no warning that trade may itself be a result of good tax offices, so that the control deletes part of the effect ([1.2](01-02-why-political-treatments-are-never-assigned.md)). In (c), "an $F$ of 60 makes the instrument valid". Listing three versions of one path.

**Model answer:** (a) Merchants' towns grew along the road and still draw trade. Schools opened in those towns and their graduates earn more. The road was routed through the most fertile valleys, which would be richer anyway. (b) Compare provinces near a second route that was surveyed but never built: if they are as rich as those on the road, the surveyors were following wealth. (c) It shows that old distance strongly predicts the quality of today's offices, and leaves open whether distance reaches income in other ways.

---

**P2** *(Formal (a), (b) · Exegetical (c))*

(a) With classical error alone, least squares gives $\lambda\beta$ and the instrument gives $\beta$, so

$$\lambda=\frac{0.30}{0.90}=\frac13 .$$

Two thirds of the variation in the score would have to be noise.

(b) Undo the attenuation: $0.30/0.75=0.40$. Noise explains 0.10 of the gap of 0.60. The remaining $0.90-0.40=0.50$ needs another explanation.

**Must hit, strict (a):**

- The ratio of least squares to 2SLS, $1/3$.

**Must hit, strict (b):**

- Dividing (not multiplying) by 0.75: 0.40, leaving 0.50.

**Must hit, strict (c):**

- Two different kinds of explanation, each with a direction that *widens* the gap: something that pushes 2SLS up or least squares down.

- "Rich provinces can afford it" is not one: it pushes least squares *up*, and would make the gap smaller.

**Accept:** in (c), any two of these. A detour from the instrument to income, with the same sign as the first stage (old deaths lowering income directly), which pushes 2SLS up. An omitted cause that goes with high protection and lowers income, or the reverse, which holds least squares down. A larger effect in the provinces the instrument moved than in provinces on average, which puts 2SLS above the average effect. A reliability estimated too high, because the two codings share errors.

**Wrong turns:** "The instrument is stronger": strength does not raise an estimate. "2SLS is right because it is causal": that assumes what is in question. In (b), $0.30\times0.75$.

**Model answer (c):** Old deaths may have lowered income by a road that skips protection, such as lost schooling; that inflates 2SLS. Or the effect may be larger in the provinces whose protection the old deaths moved. Rich provinces buying protection would push least squares up, so it makes the puzzle worse.

---

**P3** *(Formal (a)–(c) · Exegetical (d))*

(a) $\hat\beta=0.30/0.20=1.5$, and $F=(0.20/0.12)^2=2.78$.

(b) Put each value in:

| $b$ | $(0.30-0.20b)^2$ | $0.0144(1+b^2)$ | $T(b)$ | In the set? |
|---|---|---|---|---|
| 0 | 0.09 | 0.0144 | 6.25 | no |
| 1 | 0.01 | 0.0288 | 0.35 | yes |
| −5 | 1.69 | 0.3744 | 4.51 | no |
| −10 | 5.29 | 1.4544 | 3.64 | yes |

(c) For large $b$ of either sign only the $b^2$ terms matter, so $T(b)\to(0.20/0.12)^2=2.78$: the first-stage $F$. That is below 3.84, so every effect far enough out, positive or negative, stays in. Since 0 and −5 are out, the set is two rays with a gap between them. (Solving $T(b)=3.84$: $b\le-8.1$ or $b\ge0.28$.)

**Must hit, strict (a)–(c):**

- 1.5 and 2.78.

- 0 and −5 out; 1 and −10 in.

- The limit is the first-stage $F$; because it is below the cutoff the set is unbounded in both directions, with a gap.

**Must hit, strict (d):**

- The set lists the effects these data fail to rule out. It does not say that they are likely, or that the effect is infinite.

- Why 0 is out while huge values stay in: the reduced form is clearly not zero ($0.30/0.12=2.5$), but the first stage might be, and dividing by something that may be near zero, of either sign, leaves the size open.

**Accept:** in (c), "the whole line except a middle stretch". In (d), "the paper shows that the instrument moves income, and cannot say how much of that is due to each point of protection".

**Wrong turns:** reporting $1.5\pm$ something and calling the infinite set a mistake: the unbounded set is the honest report. Saying "no effect cannot be rejected", when 0 is out. Reading the gap as the 95 percent interval.

**Model answer (d):** The set holds every effect the data cannot rule out, and very large ones stay in because the first stage may be close to zero, not because anyone finds them plausible. Zero is ruled out, so (if there are no detours) the study does find an effect; what it cannot give is its size.

</details>

## Flashback

**From Lesson [5.1](05-01-measuring-corruption.md) (Measuring corruption):** *(Formal (a) · Exegetical (b).)* Every district of invented Athermoor got one clinic, a bigger one where there is a radio station. Within each row all clinics are alike. Costs are in thousands.

| Districts | Billed | Engineers' estimate | Villagers who say "officials steal" |
|---|---|---|---|
| With radio | 140 | 110 | 48% |
| Without | 50 | 30 | 30% |

(a) Find the amount missing and the log gap in each row, and each measure's difference between rows (with radio minus without). Repeat, supposing that everything really cost a fifth more than the engineers assumed. If nobody knows the right prices, which difference can you still report, and why?

(b) A columnist: "Where people have radio, officials steal more." What besides theft might push the villagers' answers, and which way? What does the spending show, and what kind of corruption would it miss? 70 words or fewer.

<details>
<summary>Solution</summary>

(a) At the higher prices the estimates become 132 and 36.

| | Missing | Log gap | Missing, higher prices | Log gap, higher prices |
|---|---|---|---|---|
| With radio | 30 | $\log(140/110)=0.24$ | 8 | 0.06 |
| Without | 20 | $\log(50/30)=0.51$ | 14 | 0.33 |
| Difference | **+10** | **−0.27** | **−6** | **−0.27** |

Report the difference in log gaps. One factor $k$ on every estimate takes $\log k$ (here 0.18) off each log gap, and cancels. The amount missing falls by $k-1$ times the estimate: by 22 for the big clinics, by 6 for the small ones.

**Must hit, strict (a):**

- $+10$ turns into $-6$; $-0.27$ stays.

- It stays because the error is the same *factor* in both rows.

**Must hit, strict (b):**

- A [halo](../reference.md#halo-in-a-perception): radio carries stories of theft, which pushes answers up at any given level of theft.

- Relative to what was built, *less* is missing with radio.

- [Missing expenditure](../reference.md#missing-expenditure) misses a kickback paid out of an honest price, or a bribe charged to patients.

**Accept:** in (b), something else that goes with radio and shapes opinion, with its direction.

**Wrong turns:** citing the $+10$ for the columnist: its sign hangs on the prices. "Radio keeps officials honest": nobody assigned the stations.

**Model answer (b):** Radio brings news of theft, so people there may say yes more often even if no more is stolen: a halo, pushing the answers up. Set against what was built, less is missing in radio districts, provided one pricing error applies to all. That does not clear their officials: a kickback paid out of an honest price would not show.

</details>

## Connections

- **Backward:** [5.1](05-01-measuring-corruption.md) showed what an opinion score records besides the truth; protection against expropriation is another such score, and part of the gap between 0.52 and 0.94 may be its error. [1.2](01-02-why-political-treatments-are-never-assigned.md) said why 0.52 cannot be read as an effect. The instrument, its thresholds and its compliers are [`econometrics` 3.6](../../econometrics/lessons/03-06-instrumental-variables.md) to [3.8](../../econometrics/lessons/03-08-weak-instruments-and-late.md)'s.
- **Forward:** [5.4](05-04-does-income-cause-democracy-the-panel-argument.md) meets the same authors on income and democracy, compares each country with its own past, and puts two more instruments through the four steps. In [5.5](05-05-trade-shocks-building-a-shift-share-exposure.md) many regions share a few industry shocks, as many countries here share a few death rates, with the same effect on standard errors.
- **Sideways:** [`institutions-and-development` 1.4](../../institutions-and-development/lessons/01-04-colonial-origins-and-the-argument-about-it.md) and [1.5](../../institutions-and-development/lessons/01-05-reversal-of-fortune-and-the-rival-deep-determinants.md) hold the argument and its rivals, and [6.1](../../institutions-and-development/lessons/06-01-colonial-legacies-what-a-boundary-estimate-identifies.md) replaces the instrument with a border inside one territory. Listing the paths is how you argue for the crossed-out arrow in [`econometrics` 3.6](../../econometrics/lessons/03-06-instrumental-variables.md)'s diagram.
