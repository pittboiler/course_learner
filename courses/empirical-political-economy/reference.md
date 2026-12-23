# Empirical Political Economy · Reference Card

> Open book. This card is meant to be open while you work — including during
> quizzes. Nothing here is something you're expected to recall cold.

[`political-economy`](../political-economy/syllabus.md) derives what a set of political rules should produce, and [`econometrics`](../econometrics/syllabus.md) builds the designs that turn data into causal claims; this course joins the two and asks how far the published answers can be trusted. It runs from estimands, chosen treatments, measurement error and positions read from votes (Module 1), through close elections and numbers written in law (2), term limits, electoral reforms, budget cycles and extensions of the vote (3), turnout, campaign money, information, media and vote-buying (4), corruption, audits, settler mortality, income and democracy, and trade shocks (5), to text as data, polarization, and what filtering and re-testing do to a literature (6). The card holds the course's vocabulary; every design with its estimand, comparison, identifying assumption, estimator and what would falsify it; every measure with its target, its instrument, its error and what that error does to an estimate; the studies, the numbers, the dates and the scholars. It is strict on formal results: a formula is stated with the assumptions it needs, and confusing the estimand with the comparison, or the effect of being assigned with the effect of being reached, is an error whatever view you take of the study. It is strict on published numbers: every estimate comes with its standard error or interval, its unit, its sample and its period, and the card says when only an abstract, a working paper or an author's version was read. Arithmetic marked "ours" is the course's own, and invented or simulated cases are labelled. It is verdict-neutral on empirical disputes (whether very close races are clean, what a last term changes, what voter-ID laws do to turnout, whether an extended vote redistributes, whether campaign money, information or a news channel moves votes, whether voters punish corruption, what settler mortality can show, whether income brings democracy, what trade shocks do to votes, whether sorting is polarization, why repeats fail): each side appears at the strength its defenders give it, with the assumption it leans on and the evidence that would embarrass it, and no entry says who is right, about a finding, a law or a party. Facts are as of December 2026. Use the card mid-problem to find what a word or a letter means ([Terms](#terms)), how a design or a formula works ([Designs, measures and results](#designs-measures-and-results)), what a study compares and finds, and who disputes it ([Studies and disputes](#studies-and-disputes)), a closed-form result or a dated figure ([Numbers and formulas](#numbers-and-formulas)), a date ([Timeline](#timeline)), whose claim something is ([Thinkers and works](#thinkers-and-works)), where a borrowed fact is taught ([Assumed, not taught here](#assumed-not-taught-here)), or a common slip ([Pitfalls](#pitfalls)).

## Scope and ownership

One owner per topic; this course cites the rest. The table condenses the syllabus's scope table and the sibling courses the lessons cite. Ceded facts the lessons use without teaching are listed one by one under [Assumed, not taught here](#assumed-not-taught-here).

| Topic | Owner | Here |
|---|---|---|
| The algebra no other course in the library teaches | **This course** | What a noisy control leaves of the confounding ([1.3](lessons/01-03-measurement-before-identification.md)); the vote cutpoint, and what a scale cannot identify ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)); the bias when close races are pushed one way ([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)); the difference in discontinuities ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)); what re-election brings into a last-term estimate ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)); the minimum detectable effect for a proportion and per contact ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)); the persuasion rate ([4.5](lessons/04-05-media-and-persuasion.md)); list and randomized-response estimators and their price ([4.6](lessons/04-06-measuring-what-nobody-admits.md)); the direct effect that would explain an instrument's estimate away ([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)); what comparing a country with itself removes and costs ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)); the shift-share exposure ([5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)); label error in a later comparison ([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)); reference-text and word-frequency scaling ([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)); the published mean under a filter ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)); the chance that a repeat of a filtered result succeeds ([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)) |
| Evidence on politics: incumbency, parties in office, term limits, electoral reforms, budget cycles, suffrage, turnout, campaign money, media, vote-buying, audits, economic shocks and votes | **This course.** Its neighbours state the predictions and the institutions, and point here for the estimates | Modules 2–5, from [2.1](lessons/02-01-the-close-election-rd.md) on |
| Potential outcomes and SUTVA; matching on observables; good and bad controls; omitted-variable bias | [`econometrics` 3.1](../econometrics/lessons/03-01-potential-outcomes-identification.md), [3.2](../econometrics/lessons/03-02-selection-on-observables-propensity-score.md), [3.3](../econometrics/lessons/03-03-regression-anatomy-good-and-bad-controls.md), [3.4](../econometrics/lessons/03-04-omitted-variable-bias.md) | Used, never re-derived. **Owned here:** what politics does to the assumptions: who chose the treatment and what they knew ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)), and treatments that spill over ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [4.7](lessons/04-07-vote-buying-in-the-field.md)) |
| Classical and non-classical measurement error; simultaneity | [`econometrics` 3.5](../econometrics/lessons/03-05-measurement-error-and-simultaneity.md) | Used in [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [1.3](lessons/01-03-measurement-before-identification.md), [4.3](lessons/04-03-campaign-spending.md), [5.1](lessons/05-01-measuring-corruption.md), [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md), [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md). **Owned here:** error in a control, and error that moves with the groups or the outcome, worked for political data ([1.3](lessons/01-03-measurement-before-identification.md), [5.1](lessons/05-01-measuring-corruption.md)) |
| Instrumental variables, two-stage least squares, weak instruments, LATE | [`econometrics` 3.6](../econometrics/lessons/03-06-instrumental-variables.md), [3.7](../econometrics/lessons/03-07-two-stage-least-squares.md), [3.8](../econometrics/lessons/03-08-weak-instruments-and-late.md) | Used in [4.3](lessons/04-03-campaign-spending.md), [4.5](lessons/04-05-media-and-persuasion.md), [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md), [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md), [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md). One special case is stated in [4.1](lessons/04-01-turnout-field-experiments.md): when nobody in the control group can be contacted, the complier effect is the effect on the people contacted |
| Panel fixed effects, first differencing, difference-in-differences, event studies, staggered adoption, synthetic control | [`econometrics` 4.1](../econometrics/lessons/04-01-panel-data-fixed-effects.md), [4.2](../econometrics/lessons/04-02-first-differencing-random-effects.md), [4.3](../econometrics/lessons/04-03-difference-in-differences.md), [4.4](../econometrics/lessons/04-04-event-studies-dynamic-did.md), [4.5](../econometrics/lessons/04-05-staggered-adoption-modern-did.md), [4.6](../econometrics/lessons/04-06-synthetic-control.md) | Applied to politicians in their last term ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)), reforms ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)), elections, which recur ([3.4](lessons/03-04-political-budget-cycles-estimated.md)), the vote ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)), rematches ([4.3](lessons/04-03-campaign-spending.md)), countries ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)) and exposed places ([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)) |
| Regression discontinuity: running variable, bandwidth, local lines, density test | [`econometrics` 4.7](../econometrics/lessons/04-07-regression-discontinuity.md) | Recalled in one paragraph in [2.1](lessons/02-01-the-close-election-rd.md), assumed after that. **Owned here:** close elections and population thresholds as applications ([2.1](lessons/02-01-the-close-election-rd.md)–[2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)) |
| Clustered errors and the design effect; wild cluster bootstrap and randomization inference; multiple testing and specification search | [`econometrics` 2.5](../econometrics/lessons/02-05-clustered-standard-errors.md), [2.6](../econometrics/lessons/02-06-bootstrap-and-few-clusters.md), [2.7](../econometrics/lessons/02-07-multiple-testing-specification-search.md) | Used in [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md), [4.7](lessons/04-07-vote-buying-in-the-field.md), [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md), [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md), [6.4](lessons/06-04-what-filtering-does-to-a-literature.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md). [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) applies the design effect to the minimum detectable effect; it is not derived again |
| Probit; the mean of a truncated normal | [`econometrics` 5.3](../econometrics/lessons/05-03-logit-and-probit.md); [5.4](../econometrics/lessons/05-04-censoring-truncation-sample-selection.md) | A vote as a probit whose regressor is unknown too ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)); published studies as a truncated sample ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)) |
| Hypothesis tests, power, confidence intervals, Bayes' rule, Poisson counts; conditional expectation | [`prob-stat-refresher` 4.3](../prob-stat-refresher/lessons/04-03-hypothesis-testing.md), [1.2](../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md), [2.2](../prob-stat-refresher/lessons/02-02-discrete-distributions.md); [`probability-theory` 5.2](../probability-theory/lessons/05-02-conditional-expectation-properties.md) | Used in [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md), [4.4](lessons/04-04-information-and-persuasion-experiments.md), [4.6](lessons/04-06-measuring-what-nobody-admits.md), [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md), [6.3](lessons/06-03-measuring-polarization.md) |
| Spatial competition, valence, citizen-candidates, agenda setters and pivots | [`political-economy` 2.1](../political-economy/lessons/02-01-the-downsian-spatial-model.md), [2.4](../political-economy/lessons/02-04-valence-and-citizen-candidates.md), [3.5](../political-economy/lessons/03-05-agenda-setters-and-veto-players.md) | Predictions under test: positions from votes ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)), incumbency ([2.1](lessons/02-01-the-close-election-rd.md)), whether parties converge ([2.3](lessons/02-03-do-parties-matter.md)). **Owned here:** polarization measured, and gridlock read from pivots, not from distance ([6.3](lessons/06-03-measuring-polarization.md)) |
| Strategic voting; electoral rules compared as models | [`political-economy` 2.5](../political-economy/lessons/02-05-strategic-voting-and-duvergers-law.md), [2.6](../political-economy/lessons/02-06-electoral-rules-compared-formally.md) | Tested at a threshold ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)) and on reforms ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)) |
| Accountability, career concerns and pandering | [`political-economy` 4.1](../political-economy/lessons/04-01-elections-as-accountability.md), [4.2](../political-economy/lessons/04-02-career-concerns-and-pandering.md) | Tested on last terms ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)), information ([4.4](lessons/04-04-information-and-persuasion-experiments.md)), audits ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)) and economic shocks ([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)) |
| Lobbying, contests, regulatory and media capture | [`political-economy` 4.3](../political-economy/lessons/04-03-lobbying-protection-for-sale.md), [4.5](../political-economy/lessons/04-05-rent-seeking-contests.md), [4.4](../political-economy/lessons/04-04-regulatory-capture.md) | The structural test of protection for sale ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)); campaign money and the price of a connection ([4.3](lessons/04-03-campaign-spending.md)); evidence on captured media ([4.5](lessons/04-05-media-and-persuasion.md)) |
| Political budget cycles as theory | [`political-economy` 4.6](../political-economy/lessons/04-06-political-budget-cycles.md) | The evidence, and why an election year is not a staggered reform ([3.4](lessons/03-04-political-budget-cycles-estimated.md)) |
| Meltzer–Richard; inequality and redistribution | [`political-economy` 5.3](../political-economy/lessons/05-03-the-meltzer-richard-model.md), [5.4](../political-economy/lessons/05-04-the-political-economy-of-inequality.md) | The prediction is stated in one line and tested on extensions of the vote ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)) |
| Turnout models, the uninformed voter, Bayesian persuasion, demand-driven slant | [`political-economy` 1.2](../political-economy/lessons/01-02-turnout-and-the-paradox-of-voting.md), [1.3](../political-economy/lessons/01-03-rational-ignorance-and-the-swing-voters-curse.md), [1.4](../political-economy/lessons/01-04-persuasion-and-the-media.md) | The evidence: closeness and turnout ([4.1](lessons/04-01-turnout-field-experiments.md)), information ([4.4](lessons/04-04-information-and-persuasion-experiments.md)), persuasion rates ([4.5](lessons/04-05-media-and-persuasion.md)), slant as a text measure ([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)) |
| Institutional theory, democratization and coup models, de jure and de facto power | [`institutions-and-development` 1.1](../institutions-and-development/lessons/01-01-what-an-institution-is-and-the-deep-determinants-claim.md), [2.1](../institutions-and-development/lessons/02-01-the-elite-the-citizens-and-the-revolution-constraint.md), [2.2](../institutions-and-development/lessons/02-02-why-promises-fail-and-the-franchise-does-not.md), [2.4](../institutions-and-development/lessons/02-04-de-jure-and-de-facto-power.md), [2.5](../institutions-and-development/lessons/02-05-coups-and-consolidation.md) | Not taught. Cited where a model says why a rule or a vote was chosen ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)) |
| Settler mortality as an argument: the chain of links, the exclusion restriction, the critique and the reply, the rival channels | [`institutions-and-development` 1.4](../institutions-and-development/lessons/01-04-colonial-origins-and-the-argument-about-it.md), [1.5](../institutions-and-development/lessons/01-05-reversal-of-fortune-and-the-rival-deep-determinants.md) | **Owned here:** the computation: the two slopes behind the estimate, what would overturn it, and what shared records do to the first stage ([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)) |
| Corruption as an equilibrium; paying and monitoring officials; clientelism and brokers | [`institutions-and-development` 5.1](../institutions-and-development/lessons/05-01-corruption-as-an-equilibrium.md), [4.4](../institutions-and-development/lessons/04-04-bureaucrats-selection-wages-and-the-honest-official.md), [5.2](../institutions-and-development/lessons/05-02-clientelism-and-vote-buying.md) | Cited. **Owned here:** what a corruption measure and an audit can support ([5.1](lessons/05-01-measuring-corruption.md), [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)); counting an exchange nobody admits to ([4.6](lessons/04-06-measuring-what-nobody-admits.md)); field experiments on it ([4.7](lessons/04-07-vote-buying-in-the-field.md)) |
| Borders as designs; which aid projects get evaluated | [`institutions-and-development` 6.1](../institutions-and-development/lessons/06-01-colonial-legacies-what-a-boundary-estimate-identifies.md), [5.6](../institutions-and-development/lessons/05-06-the-aid-effectiveness-dispute.md) | Cited beside thresholds in a law ([2.4](lessons/02-04-reading-an-rd-study.md), [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)) and beside the file drawer ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)). Experiments here are on voters, not on policy ([4.1](lessons/04-01-turnout-field-experiments.md)) |
| Regime indices and why they disagree; judging decline from scores | [`comparative-politics` 3.2](../comparative-politics/lessons/03-02-measuring-regimes-polity-and-freedom-house.md), [3.3](../comparative-politics/lessons/03-03-regimes-of-the-world-and-the-alternation-rule.md), [4.8](../comparative-politics/lessons/04-08-explaining-and-measuring-backsliding.md) | One step further: what an index's error does to a coefficient ([1.3](lessons/01-03-measurement-before-identification.md)) |
| Small-N comparison, case selection, state capacity, critical junctures, waves of democratization | [`comparative-politics` 1.1](../comparative-politics/lessons/01-01-mills-methods-and-the-two-designs.md), [1.2](../comparative-politics/lessons/01-02-case-selection-and-its-traps.md), [2.1](../comparative-politics/lessons/02-01-what-a-state-is-and-state-capacity.md), [4.5](../comparative-politics/lessons/04-05-waves-of-democratization.md); [`institutions-and-development` 6.4](../institutions-and-development/lessons/06-04-path-dependence-and-critical-junctures.md) | Cited: one unit as another's missing outcome ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)), copied reforms against common shocks ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)), capacity as a confounder ([5.1](lessons/05-01-measuring-corruption.md)), old choices that set both levels ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)) |
| Income and democracy, the dispute in words | [`comparative-politics` 4.1](../comparative-politics/lessons/04-01-modernization-theory.md), [4.2](../comparative-politics/lessons/04-02-modernizations-hard-cases-india-singapore-and-the-gulf.md) | Taken into identification: the panel and the instruments ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)) |
| Rulers who scrap term limits; affective against ideological polarization, defined | [`comparative-politics` 4.7](../comparative-politics/lessons/04-07-backsliding-by-elected-incumbents.md); [4.8](../comparative-politics/lessons/04-08-explaining-and-measuring-backsliding.md) | How officials behave *under* a limit ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)); the measures of polarization ([6.3](lessons/06-03-measuring-polarization.md)) |
| Electoral systems, district magnitude, Duverger observed, why rules get changed | [`political-institutions` 1.3](../political-institutions/lessons/01-03-list-pr-quotas-and-largest-remainders.md), [1.4](../political-institutions/lessons/01-04-list-pr-divisor-methods.md), [1.5](../political-institutions/lessons/01-05-mixed-systems-mmp-and-parallel.md), [2.2](../political-institutions/lessons/02-02-district-magnitude-and-thresholds.md), [2.3](../political-institutions/lessons/02-03-duvergers-law-observed.md), [2.4](../political-institutions/lessons/02-04-districts-and-electoral-reform.md) | Vocabulary. What reforms did ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)); strategic voting at a threshold, and a list's distance from its next seat ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)) |
| Roll calls, agenda control, party discipline, party systems | [`political-institutions` 4.2](../political-institutions/lessons/04-02-committees-and-agenda-control.md), [4.3](../political-institutions/lessons/04-03-parties-organization-and-discipline.md), [4.4](../political-institutions/lessons/04-04-party-systems.md) | Recorded votes as a selected agenda, and discipline that looks like agreement ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)); distance between parties beside other senses of polarization ([6.3](lessons/06-03-measuring-polarization.md)) |
| Presidential government, bailouts, merit hiring, oversight of agencies | [`political-institutions` 3.3](../political-institutions/lessons/03-03-presidential-government.md), [5.2](../political-institutions/lessons/05-02-decentralization-in-practice.md), [6.1](../political-institutions/lessons/06-01-bureaucracy-merit-and-patronage.md), [6.2](../political-institutions/lessons/06-02-delegation-and-oversight.md) | Cases of a chosen treatment ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)); an audit lottery as a police patrol ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)) |
| The China shock in words; who wants protection | [`international-relations` 5.4](../international-relations/lessons/05-04-the-politics-of-trade.md) | The exposure measure behind those findings and what identifies it ([5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)); the evidence on votes ([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)) |
| Naive Bayes, cross-validation, precision and recall; logistic regression, principal components, mixture models, density estimation; language models | [`machine-learning` 3.1](../machine-learning/lessons/03-01-naive-bayes.md), [4.1](../machine-learning/lessons/04-01-model-selection-and-cross-validation.md), [4.2](../machine-learning/lessons/04-02-classification-metrics.md); [`statistical-learning` 2.2](../statistical-learning/lessons/02-02-logistic-regression-and-classification.md), [6.1](../statistical-learning/lessons/06-01-principal-component-analysis.md), [6.3](../statistical-learning/lessons/06-03-mixture-models-and-em.md), [6.4](../statistical-learning/lessons/06-04-density-estimation.md); [`deep-learning` 4.5](../deep-learning/lessons/04-05-llms-self-supervision-and-scaling-laws.md) | Cited. [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) turns documents into a table, applies a classifier those courses own and asks what its labels are valid for; [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) states two scaling estimators and works them on small examples |
| Optimal taxation, and what redistribution *should* be | [`public-economics` 5.1](../public-economics/lessons/05-01-the-linear-income-tax.md), with [4.1](../public-economics/lessons/04-01-the-ramsey-rule.md) and [5.4](../public-economics/lessons/05-04-participation-and-the-eitc.md) | Not taught. [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) asks what newly enfranchised voters got |
| The law of voting rights and of campaign finance | [`constitutional-law` 5.1](../constitutional-law/lessons/05-01-plessy-to-brown.md), [5.3](../constitutional-law/lessons/05-03-race-conscious-government-action.md), [6.5](../constitutional-law/lessons/06-05-money-in-politics-buckley-to-citizens-united.md). *Shelby County*, the coverage formula, poll taxes and the Nineteenth Amendment have no lesson in the library | Each is stated in a sentence, from the official source ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)); spending limits only as a treatment ([4.3](lessons/04-03-campaign-spending.md)) |
| Conflict and sanctions; selection as a model's prediction | [`conflict-and-bargaining` 2.4](../conflict-and-bargaining/lessons/02-04-deterrence-and-selection-effects.md), and [`international-relations`](../international-relations/syllabus.md) | No conflict or sanctions data. The logic of a selected record is borrowed ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)) |
| The replication crisis in the theory of evidence; error rates and severity; the dispute over pre-registration; causal mechanisms | [`philosophy-of-science` 3.1](../philosophy-of-science/lessons/03-01-two-schools-of-statistical-inference.md), [3.3](../philosophy-of-science/lessons/03-03-replication-error-statistics-and-severe-testing.md), [4.2](../philosophy-of-science/lessons/04-02-causal-explanation.md) | Cited. **Owned here:** how wrong a filtered literature's *size* is ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)); what each kind of re-test and each commitment can show ([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)) |
| The ecological fallacy; why people vote, as a problem for rational choice | [`social-theory` 1.4](../social-theory/lessons/01-04-testing-a-social-explanation.md), [6.2](../social-theory/lessons/06-02-rational-choice-sociology.md) | Districts are not persons ([1.3](lessons/01-03-measurement-before-identification.md), [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)); the social-pressure letters as an experiment ([4.1](lessons/04-01-turnout-field-experiments.md)) |
| Mill on the open ballot and the franchise; deliberation and group drift | [`history-of-political-thought` 6.4](../history-of-political-thought/lessons/06-04-mill-representative-government.md); [`political-philosophy` 5.3](../political-philosophy/lessons/05-03-deliberative-vs-aggregative-democracy.md) | Not taught. Pointers from the secret ballot ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)), the vote ([3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)) and polarization ([6.3](lessons/06-03-measuring-polarization.md)) |
| Whether it is permissible to experiment on real elections and voters | No owner in the library. The nearest tools are [`ethics` 2.3](../ethics/lessons/02-03-humanity-autonomy-and-the-lie.md) (using people as means) and [`philosophy-of-economics` 5.2](../philosophy-of-economics/lessons/05-02-repugnant-markets-and-blocked-exchanges.md) (what should not be for sale) | Named as a live constraint on which designs exist, never argued ([4.7](lessons/04-07-vote-buying-in-the-field.md)) |

## Terms

Vocabulary in first-appearance order, glossed as the lessons gloss it. A term with a full entry below links to it; people, studies and places are not terms and have their own entries under [Studies and disputes](#studies-and-disputes) and [Thinkers and works](#thinkers-and-works). *First used* is the first lesson that works with the term in this sense in its body: titles, forward pointers and problems don't count.

**Letters are local.** The lessons reuse letters, so read each with its lesson. $Y$ is always the outcome, $\Phi$ and $\varphi$ are the standard normal distribution function and density, and $\beta$ is always a coefficient, never an error rate of a test. The ones that move:

| Letter | What it stands for, by lesson |
|---|---|
| $a$ | the government's weight on welfare (1.1); share of the strong bare losers turned into winners (2.2); effect in the year after an election (3.4); how money answers a candidate's fixed strength (4.3); cut in offers where a campaign goes (4.7); realignment (5.6); with a subscript, a line's height at zero (2.1) or a text's length effect (6.2) |
| $c$ | midpoint of a vote's two outcomes (1.4); margin a trait costs its holder (2.3); effect in the election year (3.4); contact rate (4.1, 4.2); what voting as told costs a voter (4.7) |
| $C$ | places without the channel (4.5); the *level* of true corruption (5.1); an audit's *finding*, yes or no, or a count of violations (5.2) |
| $\delta$ | the omitted variable's effect on the outcome (1.2, 1.3); the triple-difference coefficient (3.6); weight on the next election (4.7) |
| $D$, $Z$ | $D$: the treatment. $Z$: assignment by lot (4.1); an instrument, there log settler mortality (5.3) |
| $e$ | import-demand elasticity (1.1); what being strong is worth on the outcome (2.2); audience share (4.5); noise in an index (5.1). $e_0$, $e_1$ are always the two error rates of a yes/no variable (1.3, 4.6, 6.1) |
| $F$ | the first-stage statistic (5.3); $F_{ij}$, the share of text $i$'s words that are word $j$ (6.2) |
| $g$ | turnout of the reachable less that of the unreachable when nobody visits (4.1); import growth in an industry per worker there (5.5); gap between the parties' mean views (6.3) |
| $G$ | gap in voting scores between the parties' bare winners (2.3); something besides corruption that judges notice (5.1) |
| $h$ | bandwidth (2.1, 2.4); offers pushed next door (4.7); halo (5.1) |
| $J$ | countries available as a comparison (3.2); harmless items on a list (4.6). $J_0$, $J_1$: the jump before and after a reform (2.5) |
| $k$ | members of a group who are treated (1.1); close races won (2.2); pairs of precincts (4.2); how money answers news (4.3); true costs over the engineers' figure (5.1); support lost per point of believed corruption (5.2); an industry (5.5) |
| $\kappa$ | what quality is worth to the outcome (2.3); agreement beyond chance (6.1) |
| $\lambda$ | reliability (1.3, 2.2, 5.3); how far a winning class sits from the average, $\varphi(z)/\Phi(z)$ (3.1), or the like for covered counties (3.6); $\hat\lambda$, the share who say yes under randomized response (4.6) |
| $L$ | a last permitted term (3.1); a state that lost a literacy test (3.6); workers (5.5) |
| $m$ | income a reform adds (1.2); what voters already believed (5.2); published size over true size (6.5) |
| $M$ | margin of victory (2.1–2.4); official count minus the number in the law (2.5); a machine's label (6.1) |
| $p$ | a p-value; turnout without the treatment (4.2); the device says "answer truthfully" (4.6); punishment of whoever governs (5.6); share of documents that truly have a property (6.1); a party's share (6.3) |
| $\pi$ | slope of the omitted variable on the treatment, a head start (1.2, 1.3); a voter's belief that she would be found out (4.7); $\pi_1$, the first stage (5.3) |
| $q$ | a candidate's fixed strength (4.3); share of towns found corrupt (5.2); share of documents *labelled* yes (6.1) |
| $r$ | margin earned per unit of quality (2.3); the device says "say yes" (4.6); a place (5.5) |
| $\rho$ | correlation of a confounder and the treatment (1.3); mean earnings over the decisive voter's (3.5); share of variation that lies between precincts (4.2); persistence (5.4); $\rho_1$, the reduced form (5.3) |
| $s$ | noise's share of what a control adds (1.3); party pressure (1.4); share of races that are strong (2.2); quality's share of the variance of margins (2.3); spending (4.3); prevalence (4.6); a standard error (4.4, 6.4); $s_{rk}$, an industry's share of a place's workers (5.5); $s_0$, $s_1$, the shares who run again (2.1) |
| $\theta$ | the spillover (1.1); the true effect a literature is about (6.4, 6.5) |
| $T$ | the total effect (1.2); places with the channel (4.5); number of periods (5.4) |
| $v$ | the error in a recorded value (1.3); strength of a rising party (3.2); spending for unrelated reasons (4.3) |
| $w$ | how far a belief moves toward the news (4.4, 5.2); share of the variation in income that lies between countries (5.4); $w^2$, the average variance inside a party (6.3) |
| $x$ | a member's position (1.4); $sa$, the share of races moved (2.2); news about the race (4.3); the score a voter is told (4.4); a text's position (6.2) |
| $y$ | earnings before tax (3.5); share of people who act (4.5) |

**Words that change sense.** *Selection* is who gets treated (1.2), what gets into the record (1.2), whom voters keep in office (3.1, 5.2) or which results get printed (6.4). An *instrument* is what a measure is made of (1.3, 1.4, 4.6, 5.1, 6.1–6.3) or an instrumental variable (4.3, 4.5, 5.3–5.6, 6.2). *Reduced form* is a test of a prediction's direction (1.1) or the slope of the outcome on an instrument (5.3). A *control* is a variable held fixed or a group left alone. *Sorting* is getting onto the winning side of zero (2.2) or party labels coming to match views (6.3). *Exposure* is how hard one national event bites in a place: a ballot law (3.2) or a trade shock (5.5, 5.6). *Punishment* is what release costs the corrupt beyond the clean (5.2) or votes lost by whoever governs (5.6). A *design effect* is the price of clusters (4.2); a *list design effect* is a broken list (4.6). A *record* is an archive (1.2), a household's voting history (4.1) or one source for a death rate (5.3). *Persuasion* is a changed vote (4.4, 4.5), not the choice of which evidence to show. A *tilt* is a slope of aid on a group's share (3.6) or small studies finding more than large ones (6.4).

| Term | Means | First used |
|---|---|---|
| [estimand](#estimand) | the quantity a study is after, written down before the design: whose outcome, under what against what, averaged over whom | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| $Y(1)$, $Y(0)$ | a unit's outcome with the treatment and without it; only one of the two is ever seen | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| contrast / comparison | the two states set against each other for the *same* unit / the units the data actually line up, a stand-in for the contrast | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| target parameter | which average of the individual effects is wanted: over the treated (ATT) or over everyone (ATE) | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| identifying assumption | what must be true for the comparison to stand in for the outcome nobody saw; a *design* is the argument that it does | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| [interference](#interference-between-units) (spillover) | one unit's treatment changes another unit's outcome | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| [effect of treating everyone](#effect-of-treating-everyone) | everyone treated against no one; with spillovers a fair trial can miss it, even in sign | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| [diffusion](#diffusion-as-interference) / common shock | a neighbour's reform makes yours likelier / one event moves many places, whatever their neighbours do | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| total effect / [mechanism](#mechanism-test) | everything the treatment does, by every path / one path by which it does it | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| [reduced-form / structural test](#reduced-form-and-structural-tests) | checks the direction of a model's prediction / estimates the model's own equation and recovers its parameters | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| organized industry, $I=1$ | in the [protection-for-sale test](#protection-for-sale-test), an industry with a lobby | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| [credibility revolution](#credibility-revolution) | the turn to research designs that make one stated effect believable; what it gave up is in dispute | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| crux / what would move it | the point on which two readings of the same evidence part / evidence that would embarrass one side, with the reply that side still has | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| [selection into political treatment](#selection-into-political-treatment) | somebody [chose the treatment](#who-chose-the-treatment) knowing something about the outcome, so the treated would have differed from the rest anyway | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| [selection into the record](#selection-into-the-record) | the choice decides whether a case is seen at all; no control brings back the missing cases | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| [cross-country regression](#cross-country-regression) | an outcome regressed on a political treatment and some controls, with countries as units | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| protection against expropriation | a score from 0 to 10 for how safe property is from seizure, higher is safer; averaged over 1985–95 in the study used | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| short coefficient, $\beta+\delta\pi$ | the slope with a variable left out: the coefficient with it included, plus the omitted-variable bias | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| [confounder / mediator](#confounder-and-mediator-at-once) | moves both treatment and outcome, from upstream / lies on the path from treatment to outcome, so holding it fixed deletes part of the effect | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| head start, $\pi$ | how much richer the reforming places already were | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| [bracketing](#bracketing-by-controls) | two regressions with errors of opposite sign, so that the truth lies between them; it needs an argument about who was richer *before* | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| [stability](#extreme-bounds-and-robustness) | how little an estimate moves as the controls change; it does not say who chose the treatment | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| target / instrument | the concept a measure is meant to record / what is actually recorded, here a survey answer; not an instrumental variable | [1.3](lessons/01-03-measurement-before-identification.md) |
| [construct validity](#construct-validity) | whether the number tracks this concept, or a neighbour of it | [1.3](lessons/01-03-measurement-before-identification.md) |
| error model | a statement of how the recorded value departs from the truth | [1.3](lessons/01-03-measurement-before-identification.md) |
| classical error | error unrelated to the truth, to the other regressors and to the outcome's own error ([owner](../econometrics/reference.md#classical-measurement-error)) | [1.3](lessons/01-03-measurement-before-identification.md) |
| [reliability](#reliability-of-a-control), $\lambda$ | the share of a recorded variable's variance that is real; a control with reliability $\lambda$ leaves at least $1-\lambda$ of the bias | [1.3](lessons/01-03-measurement-before-identification.md) |
| error rates [$e_0$, $e_1$](#misclassified-binary-variable) | share of true noes recorded as yes / share of true yeses recorded as no | [1.3](lessons/01-03-measurement-before-identification.md) |
| [drift](#drift-in-an-index) | error tied to time, as when coders grow stricter over the years | [1.3](lessons/01-03-measurement-before-identification.md) |
| [vote validation](#vote-validation) / validated nonvoter | checking a survey answer against official turnout records / a respondent for whom no vote is found there | [1.3](lessons/01-03-measurement-before-identification.md) |
| [overreported turnout](#overreported-turnout) | people who did not vote saying that they did | [1.3](lessons/01-03-measurement-before-identification.md) |
| turnout [denominators](#turnout-denominators) | ballots over eligible voters, or over all residents aged 18 and over; the second is lower | [1.3](lessons/01-03-measurement-before-identification.md) |
| hand review | a person goes over the doubtful matches after an algorithm has proposed them | [1.3](lessons/01-03-measurement-before-identification.md) |
| [ideal point](#ideal-point-estimation) | the policy a member would pick on one left–right line; a scale delivers a position that summarizes how they *vote* | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| roll call | a recorded vote, member by member | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| [cutpoint](#cutpoint) | halfway between what yes leads to and what no leads to; a vote shows which side of it a member probably stands on | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| [normalization](#scale-identification) | fixing a scale's zero, unit and direction by choice, because the votes cannot | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| [discipline / agreement](#discipline-or-agreement) | voting together because leaders press / because views coincide; constant pressure looks the same as distance | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| party-line vote | here, one on which each party votes as one, on opposite sides | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| [selected agenda](#selected-agenda) | recorded votes are the questions somebody let come to a vote | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| [bridging members](#bridging-members) | members who voted in both chambers or both periods, used to put two scales on one ruler, if they did not move | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| rating | the share of an interest group's chosen votes on which a member took its side; it can show [artificial extremism](#artificial-extremism) | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| [DW-NOMINATE](#dw-nominate) / House gap | a scale of Congress from −1 to 1 built from roll calls, one position per member for a whole career / the difference between the parties' mean positions | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| replacement | an average that moves because members leave and others arrive, not because anyone changes | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| lopsided vote / switcher / whip count | a vote won so widely that leaders had little reason to press / a member who changes party / a party's own tally of intentions before the floor vote | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| [close-election design](#close-election-design) | districts a party barely won set against districts it barely lost: a regression discontinuity on the vote margin | [2.1](lessons/02-01-the-close-election-rd.md) |
| running variable, $M$ / cutoff | the number that decides treatment, here the party's [margin of victory](#margin-of-victory) in points / the value where treatment switches on, here zero | [2.1](lessons/02-01-the-close-election-rd.md) |
| bandwidth (window), $h$ | how far from zero, on each side, the regression looks | [2.1](lessons/02-01-the-close-election-rd.md) |
| bare winner / bare loser | a side whose margin is just above / just below zero | [2.1](lessons/02-01-the-close-election-rd.md) |
| continuity at zero | average potential outcomes change smoothly as the margin passes zero; [weaker than a coin toss](#continuity-and-local-randomization) | [2.1](lessons/02-01-the-close-election-rd.md) |
| [incumbency advantage](#incumbency-advantage) / [disadvantage](#incumbency-disadvantage) | here, what narrowly winning a district adds to / takes from the *party's* result there next time | [2.1](lessons/02-01-the-close-election-rd.md) |
| [personal / partisan advantage](#personal-and-partisan-advantage) | the part that goes with the member (name, record, staff) / with the *label*, being the party in office | [2.1](lessons/02-01-the-close-election-rd.md) |
| [party-level / candidate-level outcome](#party-level-and-candidate-level-outcomes) | how the party does next time, whoever runs / how the same person does, if they run | [2.1](lessons/02-01-the-close-election-rd.md) |
| steady / drawn in | this lesson's words for candidates who would run again either way / only after a win; [keeping only those who ran](#conditioning-on-running-again) mixes them | [2.1](lessons/02-01-the-close-election-rd.md) |
| [sorting](#sorting-at-the-threshold), manipulation | getting onto the winning side of zero by any route, from hard campaigning to good lawyers; fraud is only one of them | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| precise control | being able to choose the side of zero, as against moving the expected vote, which is harmless | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| [density test](#density-test-for-close-elections) | asks whether the number of races per point of margin steps at zero | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| [exact p-value](#exact-binomial-test) | the chance, if every close race were equally likely to fall either way, of a split at least this lopsided in either direction | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| [net movement](#net-movement-only) | races moved to the winning side minus races moved away; all that a count can see | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| predetermined trait, [balance](#balance-on-predetermined-traits) | something settled before the election / the check that no such trait jumps at zero | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| [power](#power-of-a-density-test) | the chance that a test finds an effect that is really there; without it a pass means little | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| [equivalence test](#equivalence-test-for-balance) | makes "the jump is large" the null, so that a small sample no longer passes by default | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| [convergence / no commitment](#convergence-and-no-commitment-tested) | both parties end at one position / the winner does what they wanted all along; *partial* convergence is a third case, part of the way | [2.3](lessons/02-03-do-parties-matter.md) |
| [affect / elect](#affect-or-elect) | the part of a bare win's later effect that moves the members themselves / the part due only to a different party being likelier to hold the seat | [2.3](lessons/02-03-do-parties-matter.md) |
| near-tie | a race with a margin close to zero | [2.3](lessons/02-03-do-parties-matter.md) |
| ADA score | Americans for Democratic Action's rating of a member's votes, 0 to 100, higher is more liberal | [2.3](lessons/02-03-do-parties-matter.md) |
| [characteristic race](#characteristic-race-design) | a close race between a candidate with a trait and one without; it estimates the effect on the district of [electing that candidate](#effect-of-electing-a-type), not of the trait | [2.3](lessons/02-03-do-parties-matter.md) |
| [compensating differential](#compensating-differential) | whatever let a candidate whom voters mark down for a trait still finish level | [2.3](lessons/02-03-do-parties-matter.md) |
| [no detectable effect](#no-detectable-effect-is-not-zero) | an interval that includes zero; it says which effects are ruled out, not that there is none | [2.3](lessons/02-03-do-parties-matter.md) |
| log point | a difference of natural logs. 2.3 counts in hundredths ("−8 to +14"); from 2.5 on a log point is a whole unit, so 0.207 is 23 percent and a doubling is 0.69 | [2.3](lessons/02-03-do-parties-matter.md) |
| local line / [global polynomial](#global-polynomial-weights) | a line fitted on each side to races inside the window / a curve fitted to every race, landslides included | [2.4](lessons/02-04-reading-an-rd-study.md) |
| order | how much the fitted curve may bend: 1 is a line, 2 a quadratic, 3 a cubic | [2.4](lessons/02-04-reading-an-rd-study.md) |
| coverage | how often an interval contains the truth over repeated samples | [2.4](lessons/02-04-reading-an-rd-study.md) |
| [optimal window](#bias-at-the-optimal-bandwidth) | the one that minimizes the estimate's mean squared error; it still leaves a bias of about half a standard error | [2.4](lessons/02-04-reading-an-rd-study.md) |
| [robust bias-corrected interval](#robust-bias-corrected-interval) | subtracts an estimate of the bias, then widens for having estimated it; "robust" is about bias, not heteroskedasticity, and it is no guard against sorting | [2.4](lessons/02-04-reading-an-rd-study.md) |
| [placebo cutoff](#placebo-cutoff) / [placebo outcome](#placebo-outcome) | a margin where nobody's status changes / something settled before the vote; neither should jump | [2.4](lessons/02-04-reading-an-rd-study.md) |
| [donut](#donut-rd) | the same estimate with the races closest to zero left out | [2.4](lessons/02-04-reading-an-rd-study.md) |
| [tied race](#effect-at-a-tied-race) | the race every row of an RD table is about, however wide its window | [2.4](lessons/02-04-reading-an-rd-study.md) |
| [lottery benchmark](#lottery-benchmark) | exact ties settled by lot, an experiment against which the usual regression can be checked | [2.4](lessons/02-04-reading-an-rd-study.md) |
| [bunching](#bunching-in-published-rd-studies) | published results piling up just past $t=1.96$ | [2.4](lessons/02-04-reading-an-rd-study.md) |
| [specification curve](#specification-curve) | every defensible estimate, sorted and shown at once; all its rows share the design's assumption | [2.4](lessons/02-04-reading-an-rd-study.md) |
| [population threshold](#population-threshold-design) | a number of residents or voters written in a law, at which a rule switches; not a minimum vote share for winning seats | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| [compound treatment](#compound-treatment) | two or more things that switch at the same place, so that the jump belongs to the bundle | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| [difference in discontinuities](#difference-in-discontinuities) | the jump after a reform minus the jump before it, $J_1-J_0$; the old jump prices the other rule | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| [inventory of rules](#inventory-of-rules-at-a-number) | a list, read from the law and not the data, of everything that switches at the number | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| town-year, canton-year, state-year | one place in one year, the usual unit of a panel; many of them do not make many independent places | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| runoff / desertion | a second round between the top two if nobody wins a majority / leaving a candidate expected to lose for one of the front-runners | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| [seat margin](#seat-margin-under-pr) | under proportional rule, how many votes a list is from its next seat, by the shortest route | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| [marginal seat](#marginal-seat-and-majority) | the last seat awarded; when it also makes or breaks a majority, two treatments arrive together | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| last term / [last-term effect](#last-term-effect) | a term after which the rules bar the holder from running again / what that bar does to how the *same* official behaves | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| binding limit | a term limit that bars this person at the next election | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| [type / luck](#luck-that-does-not-repeat) | what is permanent about a politician / what is drawn afresh each term; voters reward both, and only the first lasts | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| [selection out of office](#selection-out-of-office) | the types voters like survive, so last-termers are a chosen group | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| [between / within politicians](#between-and-within-politicians) | last-termers against first-termers / each politician against their own earlier term (*politician effects*) | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| ["accountability" / "competence"](#accountability-and-competence-separated) | first-termers who may run / second-termers who may not, each against first-termers who may not; the second bundles who survives with what they learned | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| difference-in-differences (DiD) | the change where the rule changed minus the change where it did not ([owner](../econometrics/reference.md#difference-in-differences)) | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| event study, pre-trend | the same contrast drawn year by year / a gap already moving before the reform | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| [exposure](#exposure-design-for-national-reforms) | how hard a nationwide reform bites in a place, measured beforehand | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| [endogenous electoral reform](#endogenous-electoral-reform) | those in office change the rule *because* a challenger is growing, so the estimate also picks up the challenger's growth | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| [triple difference](#triple-difference) | a DiD minus the same DiD among places the reform did not cover | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| [failed-reform placebo](#failed-reform-placebo) | the "effect" of reforms proposed and defeated, which should be nothing | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| synthetic control | a weighted mix of countries that did not reform, built to track the [one that did](#one-reforming-country) | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| *inquilino* | a resident worker on a large Chilean estate | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| [staggered reform](#staggered-political-reform) | many places adopt one law on different dates and keep it | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| two-way fixed effects | a regression with an effect for every place and an effect for every period | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| clean / forbidden comparison | adopters against places not yet or never treated / late adopters against early ones, who already have the law | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| negative weight | a place-period's *effect* that enters the two-way coefficient with a minus sign, typically an early adopter's latest; the weights on the two-group comparisons themselves are never negative | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| imputation estimator | fits place and period effects on untreated data only, predicts each treated place's missing outcome and averages the gaps | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| lopsided calendar | few early adopters and most places adopting near the very end; it can reverse the usual [direction of error](#which-way-the-two-way-coefficient-errs) | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| [copied adoption](#copied-adoption) / [bundled reform](#bundled-reform) | places without the law imitate those with it / one act changes several rules at once | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| strict voter-ID law | a voter without ID cannot cast a regular ballot | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| political budget cycle, [tested](#budget-cycle-test) | spending, borrowing or their mix moving with the election calendar | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| [recurring treatment](#recurring-treatment) | one that switches on, off and on again, as elections do; a reform is adopted and stays | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| balance | revenue minus spending, here in percent of GDP; a *negative* coefficient means a worse balance | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| [total / composition](#total-against-composition) | how much is spent / what the money buys | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| [new / old democracy](#new-and-old-democracies-cycle-estimates) | in Brender and Drazen, a country in its first four elections after the transition / one that was democratic throughout the period it is observed | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| election held on schedule | held when the legal term expected; the answer to [chosen dates](#endogenous-election-dates) | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| [year-after effect](#year-after-contamination), $a$ | the cutback or continuation in the year after an election; it contaminates the comparison for the next place to vote | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| [staggered local calendars](#staggered-local-calendars) | towns or regions under one national economy that vote in different years | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| [decisive voter](#decisive-voter-not-median-citizen) | the middle *voter* by earnings, whose preferred tax wins a majority vote; she need not be the middle citizen | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| $\rho$, $t^*$ | mean earnings of *all* adults over the decisive voter's / the tax rate she chooses, zero unless $\rho>1$ | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| [extension of the vote](#franchise-extension-test) down the ladder | letting in people with lower incomes; it changes who is in the middle and leaves everyone's income alone | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| union | in rural England and Wales, a group of parishes whose elected board set relief for the poor | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| right / vote cast | being allowed to vote / voting; 3.6 adds [being on the roll](#right-registration-and-vote-cast) between them | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| [enfranchising a group](#enfranchisement-of-a-group) | extending the vote along a line other than income; it can change preferences, representation and income at once | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| [pot / shares](#who-got-it-against-how-much) | how much is spent in total / who gets it | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| test or device | the Voting Rights Act's term for literacy tests and similar conditions on registering | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| [coverage formula](#coverage-formula) | the Act's rule for which places came under it: a test kept in November 1964 *and* under half of voting-age residents registered or voting then | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| test state | in Cascio and Washington, one of the seven Southern states that lost a literacy test | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| Ashenfelter's dip | a rule that picks places having a bad year, whose recovery then looks like an [effect](#coverage-selects-on-the-outcome) | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| assigned / contacted | drawn for a visit, call or letter, reached or not / actually spoken to; [only the first](#contacted-versus-control-comparison) was decided by lot | [4.1](lessons/04-01-turnout-field-experiments.md) |
| intent-to-treat effect (ITT) | the effect of being *assigned*, or of being sent something | [4.1](lessons/04-01-turnout-field-experiments.md) |
| complier effect, $\tau_c$ | the effect of being *contacted*, among people who can be reached (the *reachable*): the ITT over the contact rate | [4.1](lessons/04-01-turnout-field-experiments.md) |
| [contact rate](#contact-rate), $c$ | the share of the assigned who were reached | [4.1](lessons/04-01-turnout-field-experiments.md) |
| [placebo message](#placebo-contact-design) | an unrelated message delivered the same way, so that people who open the door are compared with people who open the door | [4.1](lessons/04-01-turnout-field-experiments.md) |
| [social-pressure mailing](#social-pressure-effect) | a letter showing the household's voting record, or the neighbours' too, with the promise of an update | [4.1](lessons/04-01-turnout-field-experiments.md) |
| arm / baseline rate, $p$ | one of the groups an experiment compares / turnout expected without the treatment | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| [minimum detectable effect](#minimum-detectable-effect) (MDE) | the smallest true effect a planned test will find four times in five: 2.8 standard errors | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| intra-cluster correlation, $\rho$ | the share of all variation in the outcome that lies between precincts, not inside them | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| [design effect](#design-effect-applied) / effective sample size | how many times larger whole-precinct assignment makes the variance / the independent voters the sample is worth | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| [blocking](#blocking-on-past-turnout), matched pair | grouping places alike beforehand and tossing the coin inside each group; it removes noise, not bias | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| [randomization inference](#exact-test-for-matched-pairs) | recompute the result under every way the draw could have fallen, and see how unusual the actual one is | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| [resolution](#reading-a-null-by-what-it-could-detect) | this lesson's picture for the MDE: a scale that reads to 50 grams says a letter weighs nothing | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| pairing, rematch | the same two candidates in the same district whenever they meet, the unit of the [repeat-challenger design](#repeat-challenger-design) | [4.3](lessons/04-03-campaign-spending.md) |
| fixed strength, $q$ / [news](#spending-follows-news), $x$ | what a candidate would win without spending, the same at every meeting / anything between meetings that moves the expected result | [4.3](lessons/04-03-campaign-spending.md) |
| [rival's spending held fixed](#rival-response-to-spending) | the effect of a candidate's own money alone; what is left once the rival answers is another effect | [4.3](lessons/04-03-campaign-spending.md) |
| [price of a vote](#price-of-a-vote) / [of a connection](#price-of-a-connection) | votes gained per unit of spending / what a lobbyist's tie to one politician earns | [4.3](lessons/04-03-campaign-spending.md) |
| [information experiment](#information-experiment) | chance decides who is given a fact about a politician's record | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| [good / bad news](#good-news-bad-news-relative-to-priors) | a fact better / worse than *this voter* expected; praise can be bad news | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| prior, $\mu$ / weight, $w$ | the voter's best guess before the news / how far it moves toward the news, from 0 to 1, more the less sure they were | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| [inverse-variance pooling](#inverse-variance-pooling) | averaging trials with more weight on the precise ones; the [pooled null](#pooled-null) is then read by its interval | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| [coordinated trials](#coordinated-trials) | several teams, one kind of treatment, the same outcomes, and a promise to publish every result | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| private / public arm | a fact given to one voter alone / shown where others see it too | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| [decay](#persuasion-decay) | an effect measured at once that has faded by the vote | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| [persuasion rate](#persuasion-rate), $f$ | the share who act because of a message, among people it reaches who would not have acted without it | [4.5](lessons/04-05-media-and-persuasion.md) |
| vote effect | the change in a party's share, among *everybody*, where the channel is available | [4.5](lessons/04-05-media-and-persuasion.md) |
| [audience share](#audience-share), $e$ / [already persuaded](#already-persuaded-share), $y_0$ | the share a message reaches / the share who would act with no message at all | [4.5](lessons/04-05-media-and-persuasion.md) |
| [entry](#channel-entry-design) / [channel position](#channel-position-instrument) | comparing places as a channel arrives / using its number in the line-up as an instrument for watching it | [4.5](lessons/04-05-media-and-persuasion.md) |
| casual (marginal) viewers | those whose watching depends on where the channel sits, not [all its viewers](#marginal-viewers-against-the-whole-channel) | [4.5](lessons/04-05-media-and-persuasion.md) |
| [media capture](#media-capture-evidence) | a government buying silence from news outlets; not an industry capturing its regulator | [4.5](lessons/04-05-media-and-persuasion.md) |
| prevalence, $s$ | the share of a population of whom something is true | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| [social-desirability bias](#social-desirability-bias) | people denying what might shame them or get them into trouble | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| [list experiment](#list-experiment): short / long list | people report only *how many* items are true of them: $J$ harmless ones / the same plus the sensitive one | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| [randomized response](#randomized-response) | a private coin or die tells the respondent whether to answer truthfully or give a set reply | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| [endorsement experiment](#endorsement-experiment) | rating a policy with or without hearing that a group backs it; it measures support, not a share of people | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| [list design effect](#list-design-effect) | the extra item changes how the harmless ones are answered; an [impossible count](#impossible-counts-test) gives it away | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| [floor / ceiling effect](#floor-and-ceiling-effects) | hiding the secret when no harmless item / every harmless item is true of you; both lower the estimate | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| total error | the square root of squared bias plus variance: a [noisy, less biased](#price-of-indirect-questions) answer can lose to a precise wrong one | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| [displacement](#displacement-as-interference) | a campaign pushes offers of money into the villages next door | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| [two-stage randomization](#two-stage-randomization) | draw districts first, then villages inside some of them, so that left-out villages can be compared with *untouched* districts | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| [share of votes cast / of registered voters](#share-of-votes-cast-against-share-of-registered) | falls if supporters switch or stay home / tells the two apart | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| stronghold | a district where one party expects a large lead | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| corruption | public office used for private gain, embezzlement included; wider than the bribe-and-favour sense of [`institutions-and-development` 5.1](../institutions-and-development/lessons/05-01-corruption-as-an-equilibrium.md) | [5.1](lessons/05-01-measuring-corruption.md) |
| [amount / prevalence; level / change](#choosing-a-corruption-measure) | money lost or officials involved; how much there is or whether it moved. A measure of one is not a measure of the others | [5.1](lessons/05-01-measuring-corruption.md) |
| [perception index](#perception-index) / [halo](#halo-in-a-perception), $h$ | averaged opinion of how corrupt a place is / how far something else, such as business activity, leaks into the score | [5.1](lessons/05-01-measuring-corruption.md) |
| [missing expenditure](#missing-expenditure) | log of reported cost minus log of engineers' estimate; [tracking](#expenditure-tracking-survey) asks how much of a grant arrives | [5.1](lessons/05-01-measuring-corruption.md) |
| normal losses | material honestly wasted; counted as missing unless the benchmark allows for it | [5.1](lessons/05-01-measuring-corruption.md) |
| [capacity as a confounder](#capacity-as-a-confounder) | an able state changes both the thing measured and how well it gets measured | [5.1](lessons/05-01-measuring-corruption.md) |
| [release](#effect-of-disclosure) | publishing an audit report before the vote and not after; not the same as being corrupt | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| [punishment](#electoral-punishment) | what release does to mayors found corrupt minus what it does to mayors found clean | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| [audit lottery](#audit-lottery-design) / [audit threat](#audit-threat-experiment) | a draw decides which towns are audited, and when / chance decides which villages are told that an audit is certain | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| sanctioning / selection | voters dropping a mayor to discipline / to replace a bad type; [lost votes alone](#sanctioning-or-selection-from-votes) cannot tell them apart | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| [news](#news-relative-to-priors), $R-m$ | the corruption reported minus what voters already believed; no news, no effect | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| [detour](#plausible-exogeneity-threshold), $\eta$ | a direct effect of the instrument on the outcome that skips the treatment; the threshold is the size that would explain the whole estimate away | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| first stage, $\pi_1$ / reduced form, $\rho_1$ | slope of the treatment on the instrument / slope of the outcome on the instrument; the estimate is $\rho_1/\pi_1$ | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| borrowed rate | a death rate given to a country from another's record; [countries that share a record](#shared-records-and-the-first-stage) are not independent evidence | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| [Anderson–Rubin set](#anderson-rubin-set) | every effect the data cannot rule out, honest when the first stage is weak; it can be unbounded | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| country effects | each country compared with [itself at other dates](#within-country-estimate), net of world trends | [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md) |
| [pooled / between / within slope](#pooled-between-within) | all observations at once / country averages against each other / departures from each country's own average; the first is a weighted average of the other two | [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md) |
| [fixed history / moving cause](#fixed-history-and-moving-causes) | what country effects remove / what they leave in | [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md) |
| persistence, $\rho$ / [long-run effect](#long-run-effect-with-a-lag) | how much of last period's score carries over / $\beta/(1-\rho)$, what a lasting rise adds in the end; [short panels](#short-panel-persistence-bias) put both too low | [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md) |
| [shift-share exposure](#shift-share-exposure) (Bartik), $B_r$ | national or world shocks to industries, averaged with a place's own industry shares as weights | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| commuting zone | a group of US counties treated as one local labour market; a *zone-period* is one of them over one stretch of years | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| [exogenous shares](#exogenous-shares) / [exogenous shocks](#exogenous-shocks) | two separate reasons to believe the design: places' industry mixes are unrelated to other changes / industries' shocks are as good as random, and many | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| [incomplete shares](#share-sum-control), $S_r<1$ | only some industries can be shocked, so exposure also records how big that sector is; control for $S_r$ | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| effective number of shocks | how many equal shocks the uneven ones are worth | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| [document-term matrix](#document-term-matrix) | one row per document, one column per word, counts in the cells; word order is lost | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| [stopwords, stemming](#stopwords-and-stemming) | very common words dropped / endings cut so that related forms count as one; choices that can change the findings | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| [tf-idf](#tf-idf-weighting) | a word's count times the log of documents over documents containing it; a word found everywhere weighs nothing | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| [dictionary](#dictionary-method) / [classifier](#supervised-text-classification) / [language-model label](#language-model-annotation) | label by word list / by a rule learned from hand-labelled documents / by asking a language model | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| [label error](#label-error-in-regression) | mistakes at equal rates in both groups shrink a gap; mistakes at unequal rates can create one | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| [Cohen's $\kappa$](#intercoder-agreement) | agreement between two coders beyond what chance would give | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| [validation](#label-validation) | do people agree, does the machine agree with them, are its error rates equal across groups, and are the [hand codes carried into the estimate](#hand-coded-correction)? | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| [reference text](#reference-text-scaling) (Wordscores) | a text whose position is supplied from outside; others are placed by the words they share with it | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| [raw score](#raw-score-bunching) / [stretching](#rescaling-text-scores) | a weighted average of the references' positions, bunched toward the middle / the rule that spreads scores back out, which is a choice | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| [word-frequency scaling](#word-frequency-scaling) (Wordfish) | no references: finds the one line that best separates texts' word use, and leaves you to [name it](#naming-the-dimension) | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| [slant](#media-slant-index) | how far a newspaper's phrases resemble those of one party's members of Congress | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| [topic model](#topic-model) | finds groups of words that keep company; you choose [how many](#number-of-topics) and [name them](#naming-topics) | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| [divergence](#party-divergence) / [sorting](#partisan-sorting) | people's views spreading out / party labels and views coming to match, which needs no more spread | [6.3](lessons/06-03-measuring-polarization.md) |
| [affective polarization](#affective-polarization) | each side feeling colder toward the other than toward its own, read off a 0–100 [feeling thermometer](#feeling-thermometer) | [6.3](lessons/06-03-measuring-polarization.md) |
| spread / gap / [overlap](#party-overlap) | standard deviation of everybody's views / distance between the parties' means / the share of the two parties' distributions that coincides | [6.3](lessons/06-03-measuring-polarization.md) |
| [gridlock interval](#gridlock-interval) | the policies nobody can change, set by two pivotal members and not by the distance between parties | [6.3](lessons/06-03-measuring-polarization.md) |
| [who counts as a partisan](#partisan-composition-effect) | if lukewarm members stop naming a party, the average of those left hardens with no one changing | [6.3](lessons/06-03-measuring-polarization.md) |
| [file drawer](#file-drawer) / [significance filter](#significance-filter) | studies run and never seen / a rule that prints only results past a line | [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| [exaggeration](#exaggeration-by-power) (Type M) / [Type S](#type-m-and-type-s-error) | how many times too large the average published estimate is / the chance that a significant one has the wrong sign | [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| [funnel plot](#funnel-plot) / [p-curve](#p-curve) / [counts at the line](#caliper-test) | estimates against their precision / the spread of significant p-values below .05 / results just above against just below 1.96 | [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| [reproduce / robust / replicate](#kinds-of-replication) | same data and code, same numbers / same data, other reasonable choices / new data, same finding | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| [registry entry](#study-registry) / [pre-analysis plan](#pre-analysis-plan) / [registered report](#registered-report) | says the study exists; need not fix the analysis or come first / fixes outcomes, sample and model before the data / the journal decides before there are results | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| [exploratory](#exploratory-and-confirmatory) | found outside the plan; a lead to test, not worthless | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |

## Designs, measures and results

**Module 1 · From a model to an estimate (lessons 1.1–1.4)**

### Estimand

**The quantity a study is after, written down before any design: whose outcome, under what against what, averaged over whom** ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)).

Fill four blanks. Here $Y(1)$ and $Y(0)$ are one unit's outcomes with the treatment and without it ([potential outcomes](../econometrics/reference.md#potential-outcomes)); only one of the two is ever seen.

| Blank | It answers | Running case (invented Ambrelow) |
|---|---|---|
| Population | whose outcomes? | mayors now in their last allowed term |
| Treatment and contrast | what against what, *for the same unit*? | being barred from running again, against being allowed to, for the same mayor |
| Outcome | recorded how, in what unit, when? | padding of contracts, percent of contract value, over the term's last two years |
| Target parameter | which average of $Y(1)-Y(0)$? | the average over last-term mayors, the [effect on the treated](../econometrics/reference.md#ate-att-and-atc) (ATT) |

- **The comparison is something else.** The data line up last-term mayors against *other* mayors. That is a stand-in for the estimand, and a design is the argument that the stand-in is fair.
- **One table holds several numbers.** Six invented towns, three of them treated: the gap in the data is 5, the ATT 2, the [selection](#selection-into-political-treatment) 3 (so $5=2+3$), and the average effect over all six is 13/6. Lifting the bar where it binds is a question for the 2; binding every town instead of none, for the 13/6. The headline 5 answers neither.
- **Whom it is about:** the population the design delivers. Peter Aronow and Cyrus Samii (2016) show that a multiple regression weights each unit by how much its treatment varies once the controls are accounted for, so a worldwide sample need not give a worldwide answer.
- **A badly recorded outcome changes the estimand:** "the effect on what people say" is another target than "the effect on what they do" ([1.3](lessons/01-03-measurement-before-identification.md)).
- **Later uses:** "incumbency advantage" names three estimands ([2.1](lessons/02-01-the-close-election-rd.md)); two comparisons with one estimand can give opposite signs ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)); total spending or its mix, by month or by year ([3.4](lessons/03-04-political-budget-cycles-estimated.md)).
- **Trap:** writing "treated places against untreated places" as the contrast. That is the comparison.

*Lessons:* [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [1.3](lessons/01-03-measurement-before-identification.md), [2.1](lessons/02-01-the-close-election-rd.md), [3.1](lessons/03-01-term-limits-and-accountability-tested.md), [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [3.4](lessons/03-04-political-budget-cycles-estimated.md)

### Interference between units

**One unit's treatment changes another unit's outcome, so the untreated no longer show what happens without treatment** ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)). It breaks the no-interference half of [SUTVA](../econometrics/reference.md#sutva).

**A model.** Groups have $n$ members, $k$ of them treated at random ($1\le k\le n-1$). Member $i$'s outcome is

$$Y_i=y_0+\tau D_i+\theta\,(\text{share of the other } n-1 \text{ members treated}),$$

where $D_i$ is 1 if $i$ is treated, $y_0$ is the level with no treatment anywhere, $\tau$ is what a unit's own treatment does, and $\theta$ is what treating all the others does.

A treated member sees a share $(k-1)/(n-1)$ of the others treated, an untreated one $k/(n-1)$. So, whatever $k$ is,

$$E[Y\mid D=1]-E[Y\mid D=0]=\tau-\frac{\theta}{n-1}.$$

- **In words:** the trial compares neighbours inside a market that the treatment has already changed. It is not the [effect of treating everyone](#effect-of-treating-everyone), $\tau+\theta$, and the two can have opposite signs.
- **Randomization does not repair it.** A lottery removes selection, not interference, and a bigger trial returns the same wrong number more precisely.
- **Where politics breaks it:** campaigns borrow volunteers from the next district; lobbyists move next door; [reforms are copied](#diffusion-as-interference).
- **What would show it:** untreated units whose outcomes vary with how many neighbours are treated; groups with no treatment at all that sit at another level than the untreated units of treated groups.
- **Assumes** spillovers that are linear in the share treated and stay inside known groups.
- **Later:** [4.7](lessons/04-07-vote-buying-in-the-field.md) measures it, with a [two-stage randomization](#two-stage-randomization) and [displacement](#displacement-as-interference) of vote-buying.
- **Notation:** $\theta$ is the spillover only here, and $y_0$ is an intercept, not the potential outcome $Y(0)$.

*Lessons:* [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [1.3](lessons/01-03-measurement-before-identification.md), [4.7](lessons/04-07-vote-buying-in-the-field.md)

### Effect of treating everyone

**What a policy applied to every unit does, against applying it to none: the estimand of a national rollout** ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)).

$$\tau+\theta ,$$

with $\tau$ the effect of a unit's own treatment and $\theta$ the effect of having all the other members of its group treated ([interference between units](#interference-between-units)).

**Example** (invented Quandimo: markets of four districts, two of them canvassed by lot, $y_0=50$ percent, $\tau=2$, $\theta=-3$ because volunteers are borrowed from the neighbours):

| | Support, percent |
|---|---|
| Canvassed district | $50+2-3\cdot\tfrac13=51$ |
| Uncanvassed district in the same market | $50-3\cdot\tfrac23=48$ |
| What the trial reports | $+3$ |
| Canvass everywhere | $50+2-3=49$ |
| What the policy is worth | $-1$ |

- **How to estimate it:** draw whole groups by lot, all members treated or none.
- **It leans on the straight line** if no group in the trial was fully treated: the step up to a share of 1 is then an extrapolation.
- **Trap:** a national rollout is not the trial's effect times the number of places.

*Lessons:* [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)

### Diffusion as interference

**When the outcome is itself a reform, a neighbour's reform can make yours likelier, so your outcome depends on what was done elsewhere** ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)).

- **It is interference, not confounding:** nothing outside need have moved both places.
- **Its rival is a [common shock](../comparative-politics/reference.md#diffusion-vs-common-shocks),** which moves places whatever their neighbours do. To tell them apart, look at places the shock reached and the neighbours did not ([`comparative-politics` 1.2](../comparative-politics/lessons/01-02-case-selection-and-its-traps.md), [`comparative-politics` 4.5](../comparative-politics/lessons/04-05-waves-of-democratization.md)).
- **Same problem, older name:** [Galton's problem](../comparative-politics/reference.md#galtons-problem). Cases that copy one another are not separate cases.
- **What it does to a comparison group** when places adopt at different dates is [copied adoption](#copied-adoption) ([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)).

*Lessons:* [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)

### Simulated map contrast

**A district map is judged against the spread of maps that a neutral rule would have drawn** ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)).

- **What is simulated is the missing outcome:** the seats the same votes would have given under another map.
- **So the argument moves.** The identifying assumption is that the rule really is neutral.
- **Maps, seats and wasted votes** are [`political-institutions` 2.4](../political-institutions/lessons/02-04-districts-and-electoral-reform.md)'s; see its [efficiency gap](../political-institutions/reference.md#efficiency-gap).
- **A relative:** a rule that binds everyone at once leaves no untreated unit either, so only time or a model can supply the comparison.

*Lessons:* [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)

### Mechanism test

**A further prediction that only one explanation of an effect makes** ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)).

- **Two claims, two kinds of evidence.** "The limit raised padding" is a [total effect](../institutions-and-development/reference.md#total-effect-and-carrier): it adds up every path. "It did so because mayors stopped fearing voters" is a claim about one path.
- **Example:** if re-election had been disciplining mayors, the rise should disappear where voters could never have seen the contracts. If last-term mayors are simply older and tired of the job, it should not.
- **Where mechanisms come from a model:** a paper may identify the total effect by a lottery and split it into paths with a structural model. The split then rests on the model, not on the lottery ([the audit study](#three-claims-in-the-brazilian-audit-study)).
- **Trap:** a larger or more precise total effect is not evidence for a mechanism.
- **In philosophy of science** this is a difference-maker against a [mechanism](../philosophy-of-science/reference.md#mechanisms) ([`philosophy-of-science` 4.2](../philosophy-of-science/lessons/04-02-causal-explanation.md)).

*Lessons:* [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)

### Reduced-form and structural tests

**Two ways to test one model: check the direction of a prediction, or estimate the model's own equation and recover its parameters** ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)).

| | Reduced-form test | Structural test |
|---|---|---|
| Asks | does the outcome move the way the model says? | which parameter values make the model's equation fit? |
| Example | are organized industries better protected? | what weight does the government put on welfare? ([protection for sale](#protection-for-sale-test)) |
| Delivers | a sign, perhaps a size | parameters a design alone cannot give |
| Can fail by | the wrong sign | impossible parameters, such as a negative share |
| Leans on | the comparison | the comparison *and* the model being the right one |

- **Trap:** the predicted signs support every model that predicts those signs.
- **Trap (words):** "reduced form" here means testing a model's direction. In an instrumental-variables study it means the regression of the outcome on the instrument ([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)).

*Lessons:* [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)

### Protection-for-sale test

**Regress industries' protection on the terms of the Grossman-Helpman tariff formula, then solve the coefficients for the government's weight on welfare** ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)). The model and its [tariff formula](../political-economy/reference.md#grossman-helpman-tariff) are [`political-economy` 4.3](../political-economy/lessons/04-03-lobbying-protection-for-sale.md)'s.

$$\frac{t}{1+t}\,e=c_1z+c_2Iz,\qquad c_1=\frac{-\alpha_L}{a+\alpha_L},\quad c_2=\frac{1}{a+\alpha_L}\qquad\Longrightarrow\qquad \alpha_L=-\frac{c_1}{c_2},\quad a=\frac{1+c_1}{c_2}.$$

| Symbol | Means |
|---|---|
| $t$ | the industry's tariff (or its equivalent in other protection) |
| $e$ | the elasticity of import demand |
| $z$ | domestic output over imports |
| $I$ | 1 if the industry is organized to lobby, 0 if not |
| $\alpha_L$ | the share of the population in organized industries |
| $a$ | the government's weight on welfare relative to contributions |

- **Estimand:** $a$ and $\alpha_L$. **Comparison:** protection against $z$, organized and unorganized industries apart.
- **Identifying assumption, in words:** the industry traits that predict output and organization are unrelated to whatever else moves protection, and this is the right equation.
- **What the model demands:** $c_1<0<c_2$ and $c_1+c_2>0$. More output per unit of imports means *less* protection for an unorganized industry and *more* for an organized one.
- **What would falsify it:** $c_1\ge 0$, or an implied $\alpha_L$ outside 0 to 1, by more than sampling error allows.
- **Trap:** $a$ is roughly one over $c_2$. When $c_2$ is near zero, a small error in it is a huge error in $a$.
- **Trap:** the regression contains no contributions. It only sorts industries by whether they have a lobby.
- **Run on data:** [Goldberg and Maggi](#goldberg-and-maggi-on-us-protection), with its critique.

*Lessons:* [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)

### Who chose the treatment

**The first question to ask of any political treatment: who picked it, and what did they know about the outcome?** ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)). Ask it before looking at the list of controls.

The sign answers: *with no treatment*, would the treated have had a higher (up) or a lower (down) outcome than the untreated?

| Treatment (outcome) | Who chose | What they knew | Sign |
|---|---|---|---|
| A party wins office (its favoured spending) | voters | what they already want from government | up |
| An incumbent's campaign money (own vote share) | the campaign, its donors | how serious the challenge is | down; up if donors back likely winners |
| A new electoral rule (seats of the parties that wrote it) | the legislature in office | its own forecast under each rule | unknown until you know the forecast |
| An audit (irregularities a year later) | auditors following tips | where trouble was reported | up; none if drawn by lottery |
| Grants to swing districts (how far votes move, either way) | the governing party | where votes can move | up |
| Constitutional form, or a dictator's legislature (regime survival) | founders, or the ruler | how secure they already were | unknown: strong rulers and threatened ones both have reasons |
| A border (conflict, identity) | treaty makers, armies | who lived where, what could be held | unknown without the history |
| A bailed-out region (its later borrowing) | the central government | who was already in trouble | up |
| A nonviolent campaign (success) | the campaigners | how likely the security forces were to defect | up, if peaceful methods are chosen where the odds are good |

- **Each sign is an argument, not a finding.** It follows from a theory of the choice; change the theory and the sign can flip.
- **"Unknown" is an honest entry.** Say which fact would settle it.
- **In a formula** it is the sign of $\delta\pi$ in [selection into political treatment](#selection-into-political-treatment).
- **Treatments nobody could quite choose** are what the rest of the course looks for: a [close election](#close-election-design) ([2.1](lessons/02-01-the-close-election-rd.md)), a reform [imposed from outside](#reform-imposed-from-outside) ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)), a random draw of whom to visit ([4.1](lessons/04-01-turnout-field-experiments.md)), an [audit drawn by lottery](#audit-lottery-design) ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)). In a politician's last term, the voters chose ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)).
- **Trap:** answering with the treatment's *effect* ("audits deter fraud, so down"). The sign is about what would have happened without it.

*Lessons:* [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [2.1](lessons/02-01-the-close-election-rd.md), [3.1](lessons/03-01-term-limits-and-accountability-tested.md), [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [4.1](lessons/04-01-turnout-field-experiments.md)

### Selection into political treatment

**Somebody chose the treatment with an eye on the outcome, so the treated would have differed from the rest anyway** ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md); named in [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)). It is [`econometrics`](../econometrics/reference.md#selection-bias)' selection bias when it comes from a political choice.

$$\underbrace{E[Y\mid D=1]-E[Y\mid D=0]}_{\text{gap in the data}}=\text{effect on the treated}+\underbrace{E[Y(0)\mid D=1]-E[Y(0)\mid D=0]}_{\text{selection}} ,$$

where $D$ is 1 for the treated and $Y(0)$ is the outcome without treatment.

**With one variable left out.** If the chooser acted on $W$, the coefficient on $D$ without $W$ is $\beta+\delta\pi$: $\beta$ is the coefficient on $D$ with $W$ held fixed, $\delta$ the effect of $W$ on the outcome, $\pi$ the slope of $W$ on $D$ ([omitted-variable bias](../econometrics/reference.md#omitted-variable-bias)).

**Example** (invented Astimund: an auditor picks three towns of eight by their tips; a tip is worth one irregular contract). Audited towns show 6 irregular contracts on average, the others 4, a gap of $+2$. Audited towns had $\pi=4$ more tips and $\delta=1$, so $2=\beta+4$ and $\beta=-2$: the audits work.

- **A control helps** only if it holds what the chooser knew, recorded before the choice. In Astimund the tips are all the auditor knew that mattered.
- **When the outcome also feeds back into the treatment** ([simultaneity](../econometrics/reference.md#simultaneity)), no list of controls unmixes the two relationships.
- **Three senses of "selection":** choosers select treatments (here); [researchers select cases](../comparative-politics/lessons/01-02-case-selection-and-its-traps.md); voters select politicians, as in [selection out of office](#selection-out-of-office) ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)).
- **Trap:** "selected" does not mean "no effect". It means the comparison is off.
- **Trap:** a small standard error says how well the *association* is known, not who chose.

*Lessons:* [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [2.1](lessons/02-01-the-close-election-rd.md), [3.1](lessons/03-01-term-limits-and-accountability-tested.md), [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)

### Endogenous inequality

**Nobody chose a country's inequality, but it is the product of past policy and past conflict** ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)).

- **So a regression on inequality runs both ways,** whether the outcome is redistribution or democratic breakdown: the outcome's own past helped to make the regressor ([simultaneity](../econometrics/reference.md#simultaneity)).
- **Where it bites:** cross-country tests of whether unequal countries redistribute more ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)), and of whether [inequality](../institutions-and-development/reference.md#inequality-and-consolidation) makes democracies [break down](../institutions-and-development/reference.md#houle-on-inequality-and-breakdown) ([`institutions-and-development` 2.5](../institutions-and-development/lessons/02-05-coups-and-consolidation.md)).

*Lessons:* [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)

### Selection into the record

**Sometimes a choice decides whether a case is seen at all, so the archive holds only what somebody let happen** ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)).

- **The standing example:** a crisis enters the archive only when a commitment has already failed to keep a challenger at home. The archive can therefore make the best commitments look worst. The model and its arithmetic are [`conflict-and-bargaining` 2.4](../conflict-and-bargaining/lessons/02-04-deterrence-and-selection-effects.md)'s ([selection effect in crises](../conflict-and-bargaining/reference.md#selection-effect-in-crises)).
- **No control brings back the missing cases.** The remedy is a list that does not depend on the outcome.
- **Random treatment does not protect you** if the treatment changes who is recorded: averages over the file then divide by different kinds of unit in the two groups.
- **In `econometrics`' terms** the archive is a sample cut by a [collider](../econometrics/reference.md#collider-bias).
- **A cousin, one step on:** recorded votes are a [selected agenda](#selected-agenda) ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)).

*Lessons:* [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)

### Cross-country regression

**Regress an outcome of countries on their institutions, or another political trait, with controls** ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)). It is the standard design on trial in that lesson.

- **Estimand:** the effect of the treatment on the outcome, by every path together, for a stated population of countries.
- **Comparison:** treated against untreated countries with the same recorded controls.
- **Identifying assumption** ([conditional independence](../econometrics/reference.md#conditional-independence-assumption)), in words: everything the choosers knew that matters for the outcome is in the controls.
- **Estimator:** the least-squares coefficient on the treatment. With one variable $W$ left out it is $\beta+\delta\pi$ ([selection into political treatment](#selection-into-political-treatment)).
- **What would falsify it:** a treatment that "predicts" an outcome fixed before it happened; treated and untreated countries that differ, controls held fixed, on something the chooser is known to have looked at.
- **Whom it is about:** countries with counterparts among the untreated. For the rest the straight line fills in.
- **Cases:** [property protection and income](#property-protection-and-income-by-least-squares); [constitutions and spending](#constitutions-and-spending-dispute).
- **Alternatives in this course:** reforms inside one country ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)); each country against its own past ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)); an instrument ([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)).
- **Trap:** a coefficient that is stable or precise is still an association unless the assumption holds.

*Lessons:* [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)

### Confounder and mediator at once

**Income can be both a reason a place reforms and a result of the reform, so "control for GDP" fails twice** ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)).

**Set-up.** $D=1$ for places that reform. $W_0$ is income before, with slope $\pi$ on $D$ (the reformers' head start). Reform adds $m$, so income today is $W=W_0+mD$. The outcome is $Y=\beta D+\delta W+u$, with $u$ unrelated noise. The **total effect** of reform is

$$T=\beta+\delta m ,$$

the direct part $\beta$ plus the part that runs through growth.

| Income control | Coefficient on $D$ | What happened |
|---|---|---|
| none | $T+\delta\pi$ | income is a confounder: reform is credited with the head start |
| income today | $T-\delta m=\beta$ | income is a mediator: reform is denied the growth it caused |
| income *before* the reform | $T$ | head start removed, growth kept |

- **Why:** substitute for $W$ to get $Y=TD+\delta W_0+u$.
- **The third line needs** $W_0$ to be the only confounder, and [well measured](#reliability-of-a-control) ([1.3](lessons/01-03-measurement-before-identification.md)).
- **The second line needs more:** earlier income must matter only through today's, and nothing unseen may move both today's income and $Y$ (else fixing it opens a [collider](../econometrics/reference.md#collider-bias) path). Otherwise what is left is not even $\beta$.
- **Rule:** date the control before the choice. Good and bad controls in general are [`econometrics` 3.3](../econometrics/lessons/03-03-regression-anatomy-good-and-bad-controls.md)'s.
- **Trap:** calling the coefficient with today's income "the effect once income is accounted for". It is the effect with the growth part removed.

*Lessons:* [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)

### Bracketing by controls

**Two regressions, one without income and one with today's income, have the true total effect between them only in one of two cases** ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)).

In the symbols of [confounder and mediator at once](#confounder-and-mediator-at-once), the two errors are $+\delta\pi$ and $-\delta m$. So for $\delta\ne 0$,

$$T \text{ lies between the two coefficients}\iff m\pi\ge 0 .$$

*In words:* if reformers were already richer and reform enriches, the truth is in between. If *poorer* places reform and reform enriches, both coefficients miss on the same side.

**Example** (invented Sibarun: $\beta=0.2$, $\delta=0.5$, $m=0.6$, so $T=0.5$):

| Who reforms | No control | Income today | Income before |
|---|---|---|---|
| richer provinces ($\pi=0.8$) | 0.9 | 0.2 | 0.5 |
| poorer provinces ($\pi=-0.8$) | 0.1 | 0.2 | 0.5 |

- **Which row you are in** depends on who was richer *before*. The two regressions reveal only the sum $m+\pi$ (times $\delta$), never the split.
- **Trap:** "one number ignores income, the other takes account of it, so the truth is somewhere between."

*Lessons:* [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)

### Extreme bounds and robustness

**Ways of asking how much a coefficient moves when the list of controls changes** ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)).

| Study (abstracts read) | What it does | What it reports |
|---|---|---|
| Ross Levine and David Renelt, "A Sensitivity Analysis of Cross-Country Growth Regressions" (*American Economic Review*, 1992) | varies the controls and looks at the extremes | almost every reported relation is fragile; two are robust, growth with the investment share and the investment share with trade |
| Xavier Sala-i-Martin, "I Just Ran Two Million Regressions" (*American Economic Review*, 1997) | takes the whole distribution of estimates | many variables are strongly related to growth |

- **Both measure stability** of a partial correlation. Neither asks [who chose the treatment](#who-chose-the-treatment), and neither identifies an effect.
- **Trap:** fragile is not zero, and robust is not causal.
- **A later relative:** the [specification curve](#specification-curve) ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)).

*Lessons:* [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)

### Construct validity

**Does the recorded number track the concept you mean, or a neighbour of it?** ([1.3](lessons/01-03-measurement-before-identification.md)). Ask it before precision: a scale can give a steady answer about the wrong thing.

- **Sharp targets need it least** ("voted in the 2008 general election"). "Democracy" and "corruption" need it most.
- **The standing case** is the democracy index, built and compared in [`comparative-politics` 3.2](../comparative-politics/lessons/03-02-measuring-regimes-polity-and-freedom-house.md) and [`comparative-politics` 3.3](../comparative-politics/lessons/03-03-regimes-of-the-world-and-the-alternation-rule.md), which show [why codings diverge](../comparative-politics/reference.md#why-codings-diverge).
- **Name the version you use.** [V-Dem](../comparative-politics/reference.md#v-dem)'s version 16 (March 2026, data to the end of 2025) re-estimates the past, and the project warns against comparing values across versions.

| Where it returns | The question |
|---|---|
| [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) | can a position that summarizes *votes* stand for what a member *wants*? |
| [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) | is education "broad" spending and roads "targeted"? |
| [5.1](lessons/05-01-measuring-corruption.md) | which [corruption measure](#choosing-a-corruption-measure): amount or prevalence, level or change? |
| [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) | if experts split on "populist", a model that matches one school is not thereby valid |
| [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) | does a scale or a topic correspond to the thing you name it after? |

- **Trap:** high reliability is not validity. Reliability is about noise; validity is about the target.

*Lessons:* [1.3](lessons/01-03-measurement-before-identification.md), [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md), [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [5.1](lessons/05-01-measuring-corruption.md), [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md), [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)

### Turnout denominators

**The same ballots give different turnout rates, depending on who is counted as a possible voter** ([1.3](lessons/01-03-measurement-before-identification.md)).

US general election of 5 November 2024, 156,766,239 ballots counted:

| Denominator | People | Turnout |
|---|---|---|
| Eligible voters | 243,803,423 | 64.3 percent |
| Residents aged 18 and over | 264,798,961 | 59.2 percent |

*Source:* UF Election Lab, file v0.4, some states estimated.

- **The difference:** the eligible population leaves out non-citizens and people barred for a felony under state law, and adds eligible voters overseas.
- **Neither is turnout of *registered* voters,** the people in the turnout experiments of [4.1](lessons/04-01-turnout-field-experiments.md).
- **Trap:** "turnout was 64 percent" is unfinished. Say of whom.

*Lessons:* [1.3](lessons/01-03-measurement-before-identification.md)

### Where the error sits

**What measurement error does to an estimate depends on which variable it is in and on what it moves with** ([1.3](lessons/01-03-measurement-before-identification.md)).

Write a recorded value as $X=X^*+v$, truth plus error. The error is [classical](../econometrics/reference.md#classical-measurement-error) if $v$ is unrelated to the truth, to the other regressors and to the outcome's own error $\varepsilon$. The **reliability** $\lambda=\mathrm{Var}(X^*)/\mathrm{Var}(X)$ is then the share of the recorded variance that is real. For a yes/no variable, $e_0$ and $e_1$ are the [two error rates](#misclassified-binary-variable).

| Error sits in | Effect on the coefficient of interest | Shown in |
|---|---|---|
| the outcome, classical | no bias, wider standard errors | [`econometrics` 3.5](../econometrics/lessons/03-05-measurement-error-and-simultaneity.md) |
| a yes/no outcome, same rates in both groups | the gap is multiplied by $1-e_0-e_1$ | [1.3](lessons/01-03-measurement-before-identification.md), Example 2 |
| a yes/no outcome, different rates | the gap can shrink, grow, appear or reverse | [1.3](lessons/01-03-measurement-before-identification.md), Example 2 |
| the only regressor, classical | multiplied by $\lambda$ | [`econometrics` 3.5](../econometrics/lessons/03-05-measurement-error-and-simultaneity.md) |
| the only regressor, yes/no, errors unrelated to the outcome | shrinks; reverses only if $e_0+e_1>1$ | [`econometrics` 3.5](../econometrics/lessons/03-05-measurement-error-and-simultaneity.md) |
| a **control**, classical | part of the omitted-variable bias stays ([formula](#reliability-of-a-control)) | [1.3](lessons/01-03-measurement-before-identification.md) |
| a regressor or a control, and it moves with $\varepsilon$ | [no guaranteed size or sign](#error-that-moves-with-the-outcome) | [1.3](lessons/01-03-measurement-before-identification.md) |

- **In words:** noise blurs or shrinks. Error that sits in a control, differs across the groups compared, or follows the outcome can create an effect or reverse one.
- **Example:** a democracy index, alone in a regression, with signal variance 4 and error variance 1 has $\lambda=0.8$. A true slope of 1.5 shows up as 1.2.
- **A lottery does not guarantee the outcome measure.** If the treatment changes what people *report*, the design identifies the effect on reports.
- **Report the error by group.** A difference there can make or reverse a gap.
- **Trap:** "noise can only hide an effect" is true of classical error in a lone regressor, and not in general.
- **Trap:** reliability is signal over *total* variance, not signal over noise.

*Lessons:* [1.3](lessons/01-03-measurement-before-identification.md)

### Misclassified binary variable

**A yes/no variable recorded with error is described by two rates, not by a variance** ([1.3](lessons/01-03-measurement-before-identification.md)).

- $e_0$: the share of true noes recorded as yes (the false-positive rate).
- $e_1$: the share of true yeses recorded as no (one minus [recall](../machine-learning/reference.md#recall)).

`econometrics` writes them $a_0$ and $a_1$. The error cannot be [classical](../econometrics/reference.md#classical-measurement-error): a true yes can only be wrong downward.

**As an outcome.** If a share $p$ is truly yes, the recorded share is $p(1-e_1)+(1-p)e_0$. For groups 1 and 0 with true shares $p_1$ and $p_0$:

$$\text{same rates:}\quad \text{recorded gap}=(p_1-p_0)(1-e_0-e_1),$$

$$\text{false yeses only, at rates } e_0^{(1)}, e_0^{(0)}:\quad \text{recorded gap}=(p_1-p_0)\big(1-e_0^{(0)}\big)+(1-p_1)\big(e_0^{(1)}-e_0^{(0)}\big).$$

*In words:* equal errors shrink a gap; unequal ones add a piece of their own, which can enlarge it, hide it or make one from nothing.

| True turnout 60 and 40 percent | Recorded | Gap |
|---|---|---|
| Same rates in both groups ($e_0=0.52$, $e_1=0.009$, the 2008 survey's) | 80.26 and 70.84 | $9.42=20\times0.471$ |
| False claims at 0.30 and 0.10, no denials (invented) | 72 and 46 | $26=18+8$ |

**As the only regressor,** with errors unrelated to the outcome: the slope shrinks, and its sign reverses only if $e_0+e_1>1$ ([`econometrics` 3.5](../econometrics/lessons/03-05-measurement-error-and-simultaneity.md) has the factor).

- **Who uses it:** denials of a sensitive act, with $e_0\approx0$ ([4.6](lessons/04-06-measuring-what-nobody-admits.md)); random miscoding of which towns had a channel ([4.5](lessons/04-05-media-and-persuasion.md)); a classifier's labels ([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md), [label error in a regression](#label-error-in-regression)).
- **Trap:** "errors in a yes/no answer only shrink a gap" needs equal rates in both groups. Correct each group with its own rates.

*Lessons:* [1.3](lessons/01-03-measurement-before-identification.md), [2.1](lessons/02-01-the-close-election-rd.md), [4.5](lessons/04-05-media-and-persuasion.md), [4.6](lessons/04-06-measuring-what-nobody-admits.md), [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)

### Error that moves with the outcome

**An error in a regressor or a control that is tied to the outcome's own shock follows no rule: neither the size nor the sign of the damage is fixed** ([1.3](lessons/01-03-measurement-before-identification.md)).

Let the truth be $Y=\beta X^*+\varepsilon$ and the record $X=X^*+v$, with $v$ unrelated to $X^*$. Let $S=\mathrm{Var}(X^*)$, $V=\mathrm{Var}(v)$ and $g=\mathrm{Cov}(v,\varepsilon)$. In a large sample,

$$\text{slope of } Y \text{ on } X=\frac{\beta S+g}{S+V}.$$

- **With $g=0$** this is ordinary attenuation, $\lambda\beta$ with $\lambda=S/(S+V)$.
- **With $\beta>0$** the sign reverses once $g<-\beta S$.
- **Typical source:** judges who score after seeing the outcome, or news of it.
- **An error in the *outcome*** that moves only with $\varepsilon$ does not bias the slope: it just joins the noise.
- **Later:** a perception index that listens to the very outcome under study ([5.1](lessons/05-01-measuring-corruption.md); compare the [halo](#halo-in-a-perception), which works through something else the judges notice).
- **Trap:** "noise only hides effects, so the truth must be larger." That rule is for $g=0$.
- **Trap:** dividing the slope by the reliability to "correct" it. With $g\ne0$ that can move it further from the truth.

*Lessons:* [1.3](lessons/01-03-measurement-before-identification.md), [5.1](lessons/05-01-measuring-corruption.md)

### Drift in an index

**An error that changes steadily over time instead of averaging out** ([1.3](lessons/01-03-measurement-before-identification.md)).

- **Example:** if coders grow stricter over the years, their error is tied to time. The reliability $\lambda$ describes noise, so it does not describe this damage.
- **The live dispute** is whether expert-coded democracy scores drift: [`comparative-politics` 4.8](../comparative-politics/lessons/04-08-explaining-and-measuring-backsliding.md) sets out both sides.
- **Even plain noise can matter:** Shawn Treier and Simon Jackman, "Democracy as a Latent Variable" (*American Journal of Political Science*, 2008; abstract read), find the error in the Polity indicators large enough to matter when the score is a regressor.

*Lessons:* [1.3](lessons/01-03-measurement-before-identification.md)

### Reliability of a control

**A badly measured control removes only part of the confounding, and less than its reliability suggests** ([1.3](lessons/01-03-measurement-before-identification.md)).

**Set-up.** The truth is $Y=\beta D+\delta W+\varepsilon$. $W$ confounds the treatment $D$: $\pi$ is the slope of $W$ on $D$ and $\rho$ their correlation. You control instead for $\tilde W=W+v$, with $v$ classical and reliability $\lambda=\mathrm{Var}(W)/\mathrm{Var}(\tilde W)$. Then

$$\text{coefficient on } D=\beta+s\,\delta\pi,\qquad \text{coefficient on } \tilde W=\delta(1-s),$$

$$s=\frac{\mathrm{Var}(v)}{(1-\rho^2)\mathrm{Var}(W)+\mathrm{Var}(v)}=\frac{1-\lambda}{1-\lambda\rho^2}\;\ge\;1-\lambda .$$

- **In words:** $s$ is the share of the bias $\delta\pi$ that stays. A control that is 80 percent reliable removes *at most* 80 percent of the bias, and less the more closely the confounder moves with the treatment.
- **Why:** a control works only through the part of it that $D$ does not explain ([Frisch-Waugh-Lovell](../econometrics/reference.md#frisch-waugh-lovell-theorem)). Taking out $D$ removes signal and leaves the noise untouched.

| Share of the bias left, $s$ | $\rho^2=0$ | $0.25$ | $0.5$ | $0.75$ |
|---|---|---|---|---|
| $\lambda=0.8$ | 0.20 | 0.25 | 0.33 | 0.50 |
| $\lambda=0.9$ | 0.10 | 0.13 | 0.18 | 0.31 |

(At $\rho=0$ the floor $1-\lambda$ is reached, but then $\pi=0$ and there is no bias to remove.)

- **Example** (invented Bexmoral: $\beta=1$, $\delta=1.5$, $\pi=1$, $\mathrm{Var}(W)=2$, $\mathrm{Var}(v)=0.5$, $\rho^2=0.5$): no control gives 2.5; the noisy control gives $1+1.5/3=1.5$, not 1; and the control's own coefficient is 1.0 instead of 1.5.
- **The leftover has the sign of $\delta\pi$.** It is confounding, not shrinkage of the treatment effect, so it can point either way.
- **Assumes** one confounder, classical error and a linear model.
- **Where it returns:** controlling for income before a reform ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)); adjusting for a trait that fails a balance test ([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)); holding a halo's source fixed ([5.1](lessons/05-01-measuring-corruption.md)); the same loss of signal when country averages are taken out of noisily measured income ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)).
- **Trap:** never write "leaves $1-\lambda$". Write "at least $1-\lambda$".
- **Trap:** "we controlled for interest" holds a survey answer fixed, not interest. Ask for the reliability of the controls, not only of the treatment.
- **Trap:** the coefficient on a noisy control understates how much the thing itself matters.

*Lessons:* [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [1.3](lessons/01-03-measurement-before-identification.md), [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [5.1](lessons/05-01-measuring-corruption.md), [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)

### Vote validation

**Checking survey answers about voting against the official record of the same person** ([1.3](lessons/01-03-measurement-before-identification.md)).

- **Target:** did this person vote in a named election?
- **Instrument:** a match of respondents to a voter file, by name, address, birth date and the like; doubtful matches may then be reviewed by hand.
- **Assumption:** no record found means no vote (or, in a probability model, that the match probabilities are right).
- **What it yields:**

$$\underbrace{\text{reported}-\text{actual turnout}}_{\text{the survey's miss}}=\underbrace{(\text{reported}-\text{validated})}_{\text{misreporting}}+\underbrace{(\text{validated}-\text{actual})}_{\text{who ends up in the survey}}.$$

- **Error model:** an unmatched voter is filed as a nonvoter, so a failed match and a false report look the same.

| Invented survey of 100, everyone found | The same, with 6 voters unmatched |
|---|---|
| 60 voters, all say so; 40 nonvoters, 12 claim a vote: 30 percent | 46 "nonvoters", 18 claims: 39 percent |

- **What would falsify the assumption:** known voters who often go unmatched; incomplete or out-of-date files.
- **Whom it is about:** the respondents of that survey who could be put to the match.
- **The estimates:** [overreported turnout](#overreported-turnout) (2008). **The argument over them:** [failed match or false report](#failed-match-or-false-report) (2008 and 2016).
- **The same idea elsewhere:** engineers' measurements against villagers' beliefs about corruption ([5.1](lessons/05-01-measuring-corruption.md)); a second coder for a judgement ([intercoder agreement](#intercoder-agreement), [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)).

*Lessons:* [1.3](lessons/01-03-measurement-before-identification.md)

### Ideal point estimation

**Placing legislators on a line from nothing but their recorded yes and no votes** ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)).

- **Target:** a member's *ideal point*, the policy they would pick on one left-right line.
- **Instrument:** a table of members by recorded votes. Not every vote is recorded, and [somebody chose the questions](#selected-agenda).
- **Error model.** Member $i$ stands at $x_i$. Yes leads to the outcome $o_y$, no to $o_n$. The member dislikes each by its [squared distance](../political-economy/reference.md#euclidean-and-quadratic-utility) from $x_i$, plus a random shock for everything the line leaves out; the difference between the two shocks is normal, with mean 0 and standard deviation $\sigma$. Then

$$\Pr(\text{yes})=\Phi\big(b\,(x_i-c)\big),\qquad c=\frac{o_y+o_n}{2},\qquad b=\frac{2(o_y-o_n)}{\sigma},$$

with $\Phi$ the standard normal distribution function and $c$ the [cutpoint](#cutpoint).

- **In words:** the [spatial model](../political-economy/reference.md#downsian-model) run in reverse. There positions are known and votes predicted; here votes are known and positions wanted. It is a [probit](../econometrics/reference.md#latent-variable-model) whose regressor is unknown too.
- **What it delivers** is a position that summarizes how someone *votes*. Whether that stands for what they want is a question of [construct validity](#construct-validity).
- **What the votes cannot fix:** the [origin, unit and direction](#scale-identification); whether a party [agrees or obeys](#discipline-or-agreement).
- **Validation:** does the score predict votes not used to build it? Does it agree with a scale from another source, such as Adam Bonica's from campaign contributions (2014)? Neither check separates preference from pressure: a member who obeys is predictable too.
- **Key works:** Keith Poole and Howard Rosenthal (1985; *Congress*, 1997); Joshua Clinton, Simon Jackman and Douglas Rivers (2004), who show how to report each position's uncertainty. The standing application is [DW-NOMINATE](#dw-nominate).
- **Trap:** a member scored 0.8 is not thereby "an extremist". They stand further from the middle of *this* scale, on the questions that came to a vote.

*Lessons:* [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)

### Cutpoint

**The point halfway between what yes leads to and what no leads to: members on one side lean yes, on the other no** ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)).

$$c=\frac{o_y+o_n}{2},\qquad\text{because}\qquad -(x-o_y)^2+(x-o_n)^2=2(o_y-o_n)(x-c),$$

where $x$ is a member's position and $o_y$, $o_n$ are the outcomes of yes and of no.

- **What a vote reveals:** which side of $c$ a member probably stands on. The sign of the slope $b=2(o_y-o_n)/\sigma$ says which side voted yes ($\sigma$ is the spread of the shocks).
- **What it does not reveal:** the bill (a small change with little noise and a big change with much noise give the same $b$), or how much anyone cared.
- **Without shocks every cut is clean,** and enough cuts give the order. A member alone on one side of a clean cut must stand at an end of the line.

| Member (invented) | Vote 1 | Vote 2 | Vote 3 |
|---|---|---|---|
| A | yes | no | yes |
| B | yes | yes | no |
| C | no | no | yes |
| D | yes | yes | yes |

Vote 1 isolates C and vote 3 isolates B, so they are the ends; vote 2 sets A with C and D with B. The order is C, A, D, B, or its mirror image.

- **Trap:** the cutpoint is not the status quo and not the bill. It is the midpoint of the two outcomes.
- **Notation:** $c$ is a contact rate in [4.1](lessons/04-01-turnout-field-experiments.md) and [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md), and `econometrics` uses it for a regression-discontinuity cutoff.

*Lessons:* [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)

### Scale identification

**The origin, the unit and the direction of a scale are chosen, not found** ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)).

In $\Pr(\text{yes})=\Phi(b(x-c))$, with position $x$, cutpoint $c$ and slope $b$, pick any $p$ and any $q\ne0$ and replace

$$x\to p+qx,\qquad c\to p+qc,\qquad b\to b/q .$$

Then $b(x-c)$ is unchanged, and so is every probability. With $q<0$ the scale is flipped.

| | What the votes give |
|---|---|
| Without shocks | the order, up to its mirror image, and no distances at all |
| With shocks | also *relative* distances, but these lean on the assumed shape of the noise |
| Never | the zero, the unit, the direction |

- **A normalization fixes them by decree:** say mean 0, variance 1, and a named member on the right. A probit's error variance is fixed the same way ([`econometrics` 5.3](../econometrics/lessons/05-03-logit-and-probit.md)), and a principal component's sign is as arbitrary ([`statistical-learning` 6.1](../statistical-learning/lessons/06-01-principal-component-analysis.md)).
- **Example:** positions 0, 1, 2, 10 and positions 0, 7, 8, 9 fit the same twelve clean votes. Whether the last or the first member is the outlier, the votes do not say.
- **Two scales** have two arbitrary origins and units, so comparing them needs [bridging members](#bridging-members).
- **Later:** scaling documents by their words meets the same shift, stretch and flip ([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)).
- **Trap:** "0.4" means nothing alone, and a score on a 0 to 100 relabelling is not a percentage of anything.

*Lessons:* [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md), [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)

### Discipline or agreement

**If leaders push every vote equally, the votes look exactly like those of undisciplined parties that stand further apart** ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)).

Let leaders push every vote by the same $s$, rightward in the right-hand party and leftward in the other. With position $x_i$, cutpoint $c$ and slope $b$,

$$\Pr(\text{yes})=\Phi\big(b\,(x_i\pm s-c)\big),$$

which is what parties $2s$ further apart would produce with no pressure at all. *In words:* no number of such votes separates pressure from distance.

- **It is the algebra behind** [`political-institutions` 4.3](../political-institutions/lessons/04-03-parties-organization-and-discipline.md)'s warning that [cohesion](../political-institutions/reference.md#rice-index) is not [discipline](../political-institutions/reference.md#party-discipline).
- **A cutpoint for each party** is the same thing again. Constant pressure hides in *positions*; only pressure that varies from vote to vote needs a second cutpoint.
- **What can separate them:** votes without pressure; members who change party; intentions recorded before the whips went to work.
- **A switch of party** removes one push and adds the other, so with unchanged views a score moves by $2s$, not $s$.
- **Pressure on only some votes is no kinder:** a single whipped vote can blur the order.
- **How much is pressure, in fact:** the [party influence dispute](#party-influence-dispute).
- **Trap:** a perfect party-line record is left alike by pressure, by agreement and by a [filtered agenda](#selected-agenda).

*Lessons:* [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)

### Selected agenda

**Recorded votes are a sample of questions, chosen by whoever controls the agenda** ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)).

- **Change the questions and measured distance changes, with nobody moving.** Invented Wexalon has two Poplar members, at $-3$ and $-1$, and two Sundial members, at 2 and 4, who vote without error:

| Session | Cutpoints | Party-line votes | Disagreement within a party | Disagreement across parties |
|---|---|---|---|---|
| First | $-2$, 0.5, 3 | 1 of 3 | one vote in 3 | two votes in 3, on average |
| Second | 0, 0.5, 1 | 3 of 3 | none | every vote |

- **Blocking or agreeing?** A majority party that rarely loses may be [keeping bills that would split it](../political-institutions/reference.md#negative-agenda-control) off the floor, or may agree with the chamber ([the two readings](../political-institutions/reference.md#cartel-gatekeeping-or-floor-median), [`political-institutions` 4.2](../political-institutions/lessons/04-02-committees-and-agenda-control.md)). The votes cannot say: they are the ones that got through.
- **Fit is no protection.** A majority that allows only votes it will win can yield a scale that fits perfectly and is wrong.
- **The check:** a question put in both periods. If nobody moved, it splits the members as before.
- **Later:** one of the things mixed into the congressional [party gap](#dw-nominate) ([6.3](lessons/06-03-measuring-polarization.md)).

*Lessons:* [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md), [6.3](lessons/06-03-measuring-polarization.md)

### Bridging members

**People who voted in two chambers or periods, used to put two separate scales on one ruler** ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)).

Two scales of the same thing differ by a shift $p$ and a stretch $q$. If $\ell$ is a score on the first and $u$ on the second,

$$u=p+q\,\ell .$$

- **Two bridging members** are enough to compute $p$ and $q$. **A third is the first test,** because a line passes through any two points.
- **Assumptions:** the bridging members did not move, and neither did the pressure on them; the two sets of votes measure the same thing.
- **When a third member misses the line,** either assumption may have failed, or the scores are noisy. The miss does not say who moved.
- **In Congress,** overlapping careers do this work ([DW-NOMINATE](#dw-nominate)).
- **Not in the lesson, abstract only:** Michael Bailey (2007) bridges institutions, linking the Court, Congress and the presidency through people who took positions on the same questions.
- **Trap:** with two bridges a perfect fit is automatic and proves nothing.

*Lessons:* [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md), [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)

### Artificial extremism

**Interest-group ratings that pile up at 0 and 100 because the chosen votes all cut near the middle** ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)). A rating is the share of a group's chosen votes on which a member took its side.

Eight members stand at $-4,-3,-2,-1,1,2,3,4$, and the group sides with the right:

| Four cutpoints | Ratings, left to right |
|---|---|
| $-3.5,\ -1.5,\ 1.5,\ 3.5$ | 0, 25, 25, 50, 50, 75, 75, 100 |
| any four between $-1$ and 1 | 0, 0, 0, 0, 100, 100, 100, 100 |

- **The members are the same.** Only the questions moved.
- **The term** is James Snyder's, "Artificial Extremism in Interest Group Ratings" (*Legislative Studies Quarterly*, 1992; abstract read), who finds it in ratings of Congress.
- **Not in the lesson, abstract only:** Tim Groseclose, Steven Levitt and James Snyder (1999) show that a group's yearly ratings can also shift and stretch from year to year and between chambers, and adjust for it.
- **Trap:** a member rated 100 is not at the end of the line. They stand to one side of every cut the group chose.

*Lessons:* [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)

**Module 2 · Close elections and the regression-discontinuity design (lessons 2.1–2.5)**

### Close-election design

**A regression discontinuity (RD) on the vote margin: districts a party barely won, set against districts it barely lost** ([2.1](lessons/02-01-the-close-election-rd.md)). The machinery is [`econometrics`'](../econometrics/reference.md#regression-discontinuity) ([`econometrics` 4.7](../econometrics/lessons/04-07-regression-discontinuity.md)), which writes $X$ for the running variable and $c$ for the cutoff. Here the running variable is $M$, the party's [margin of victory](#margin-of-victory), and $c=0$.

- **Estimand:** $\tau=E[Y(1)-Y(0)\mid M=0]$, the effect on the party's result $Y$ in a district at the next election of having narrowly won it now ($M>0$, so $D=1$) and not narrowly lost it.
- **Comparison:** bare wins against bare losses.
- **Identifying assumption:** $E[Y(1)\mid M=m]$ and $E[Y(0)\mid M=m]$ are continuous in $m$ at zero. In words: nothing else about districts jumps exactly where winning does. That is [weaker than a coin toss](#continuity-and-local-randomization).
- **Estimator:** fit $a_-+b_-M$ to races with $-h\le M<0$ and $a_++b_+M$ to races with $0<M\le h$, where $h$ is the bandwidth (the window). Then

$$\hat\tau=\hat a_+-\hat a_- ,$$

the gap between the two lines *at zero*. One regression of $Y$ on $D$, $M$ and $D\times M$ within the window gives the same number as the coefficient on $D$.

- **What would falsify it:** a jump at zero in something settled before the election; the party's share at the *previous* election is the natural check. The two standard tests are the [density test](#density-test-for-close-elections) and [balance](#balance-on-predetermined-traits).
- **Whom it is about:** districts near a tie, and there are few. Of 435 US House races, 6 had a margin under 1 point in 2024 and 11 in 2022; under 5 points, 37 in each year (margins as a share of all votes for candidates). It is silent about safe seats ([effect at a tied race](#effect-at-a-tied-race)).
- **What the jump bundles:** person, label and office together ([personal and partisan advantage](#personal-and-partisan-advantage)). A win also changes who runs later, so a jump two elections on is no longer the effect of this win alone.
- **Check (2.1 Example 1, invented):** the left line reaches zero at 45.25, the right one at 52, so the jump is 6.75 points of vote share.
- **The same design with another outcome or another line:** votes and spending ([affect or elect](#affect-or-elect)), the kind of person who won ([characteristic race](#characteristic-race-design)), numbers written in law ([population thresholds](#population-threshold-design)).
- **Trap:** compare the two heights at zero, not the raw averages of the two sides.
- **Trap:** the slopes $b_-$ and $b_+$ describe how districts with different margins differ. They are not effects of anything.

*Lessons:* [2.1](lessons/02-01-the-close-election-rd.md), [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [2.3](lessons/02-03-do-parties-matter.md), [2.4](lessons/02-04-reading-an-rd-study.md), [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)

### Reelection rate is not an effect

**The share of sitting members who win again says how often they win, not what holding office did for them** ([2.1](lessons/02-01-the-close-election-rd.md)).

- **The figure:** about 96 percent of the US House members who sought reelection in 2024 won it.
- **No comparison group.** Members sit where they or their party were already strong, so many would win without the advantages of office ([selection into political treatment](#selection-into-political-treatment)).
- **Self-selected.** Members who expect to lose can retire before the count, so the rate describes those who chose to run.
- **What the question needs:** the same districts had the other side won last time, which is what the [close-election design](#close-election-design) approximates.
- **Trap:** an even chance for a newcomer is an assumed benchmark, not a counterfactual.

*Lessons:* [2.1](lessons/02-01-the-close-election-rd.md)

### Incumbency advantage

**What holding a seat adds to the next result: one name for at least three estimands** ([2.1](lessons/02-01-the-close-election-rd.md)). Say which one, and on which scale (share of the vote, or chance of winning).

| Whose | Comparison | Example |
|---|---|---|
| the *party's* | its next result after barely winning, against barely losing, the seat, whoever its nominee is | [Lee 2008](#lee-2008-on-the-us-house) |
| the *candidate's* | the same person's next result after barely winning, against barely losing | Uppal 2009, Indian state elections (a disadvantage; abstract only) |
| the sitting *legislator's* | how much better she does than the same party's candidate would for an open seat | Gelman and King 1990, by regression, not RD |

- **The sign is not fixed.** Where the jump is negative it is an [incumbency disadvantage](#incumbency-disadvantage).
- **Its second life.** The rise in the party's chance of holding the seat next time, $\Delta w$, is one of the two factors in *elect* ([2.3](lessons/02-03-do-parties-matter.md); [affect or elect](#affect-or-elect)).
- **In the models' terms:** the personal part is a [valence](../political-economy/reference.md#valence) edge that comes with office ([`political-economy` 2.4](../political-economy/lessons/02-04-valence-and-citizen-candidates.md)). Voters who keep good members ([sanctioning and selection](../political-economy/reference.md#sanctioning-and-selection), [`political-economy` 4.1](../political-economy/lessons/04-01-elections-as-accountability.md)) make sitting members better on average *before* office adds anything.
- **Trap:** the party's 7.7 points in Lee is not what a sitting *member* gains.

*Lessons:* [2.1](lessons/02-01-the-close-election-rd.md), [2.3](lessons/02-03-do-parties-matter.md)

### Margin of victory

**A side's share of the vote minus its strongest rival's** ([2.1](lessons/02-01-the-close-election-rd.md)). Zero is the line between losing and winning.

- **State the denominator:** all votes for candidates, or only the top two. The course's House counts use all votes for candidates.
- **Margin against distance from 50.** In a two-party race a margin of 5 points is a share 2.5 points above 50. A change of $x$ in one side's share moves the margin by $2x$.
- **Whose margin matters** for some tests: [which margin to test](#which-margin-to-test).
- **Cousins:** votes from the next seat under proportional representation ([seat margin](#seat-margin-under-pr)); an official count minus a number in a law ([population threshold](#population-threshold-design)).
- **Trap:** an *effect* in points of share and one in points of margin differ by a factor of two in a two-party race.

*Lessons:* [2.1](lessons/02-01-the-close-election-rd.md)

### Personal and partisan advantage

**What the jump at zero adds together: the person who holds the seat, and the label it is held under** ([2.1](lessons/02-01-the-close-election-rd.md)). The person brings a name, a record and staff; the label is being the party in office; the office itself brings more.

**The arithmetic of the double count.** Take two-party races for seats that were *open* at the first election. Holding the seat adds $w$ points of vote share to the party that holds it, whoever runs. A member who runs again adds a further $g$. A share $r$ of members run again, whichever party won. Apart from these, the expected next share is smooth in the margin. Then

$$\text{jump at zero}=(v+w+rg)-(v-w-rg)=2w+2rg ,$$

where $v$ is the party's expected next share at a margin of zero before anyone's advantage is added. After a bare loss it is the *rival* that has $w+rg$, and shares sum to 100.

- **Why twice.** At the next election each side of the line has its own incumbent (Robert Erikson and Rocío Titiunik 2015; abstract only). This is not special to open seats. They use seats open at the first election for another reason: no sitting member's quality then muddies the count.
- **Separating the parts** needs races in which one changes and the other does not. Where members may not return, $r=0$ and the jump is $2w$. Anthony Fowler and Andrew Hall (2014; abstract only) combine close races with [term limits](#term-limit-test) in US state legislatures. They find a personal advantage, and a partisan one they cannot tell from zero.
- **What the subtraction assumes:** the label is worth the same $w$ in both kinds of district. The $g$'s need not be equal, since $g$ never enters where $r=0$.
- **How that could fail:** a member who may not run again also behaves differently, which is the very point of the explanation offered for [Brazil](#incumbency-disadvantage).
- **The crux (2.1):** what produces the jump, the person or the label? Close races alone cannot say, because both change at zero.
- **Trap:** a jump of $w+rg$ forgets that the loser's side faces an incumbent next time.

*Lessons:* [2.1](lessons/02-01-the-close-election-rd.md)

### Party-level and candidate-level outcomes

**The party's next result and the same candidate's next result answer different questions** ([2.1](lessons/02-01-the-close-election-rd.md)).

- **Party level:** the party usually contests the district again, so a result is recorded whoever its nominee is. Nothing goes missing.
- **Candidate level:** a beaten candidate often quits. Either count not running as not winning, which gives a sound estimate of a *mixed* thing (the effect on running *and* winning), or keep only those who ran and face [the selection that follows](#conditioning-on-running-again).
- **Why Lee chose the party:** candidates drop out selectively, and he notes that this would spoil even a true experiment ([Lee 2008](#lee-2008-on-the-us-house)).
- **Elsewhere in the module:** the Finnish and Colombian [lotteries](#lottery-benchmark) follow candidates, the Brazilian [mayoral study](#incumbency-disadvantage) follows parties and counts not running as not winning.

*Lessons:* [2.1](lessons/02-01-the-close-election-rd.md)

### Conditioning on running again

**Keeping only the candidates who ran next time breaks the comparison, because winning changes who runs** ([2.1](lessons/02-01-the-close-election-rd.md)).

Suppose winning raises the share who run again from $s_0$ to $s_1$, and nobody runs *only* after losing. Call those who would run either way *steady*, and those who run only after a win *drawn in*. Among candidates who ran, the winners' success rate minus the losers' is

$$\tau_{\text{steady}}+\frac{s_1-s_0}{s_1}\,\bigl(p_{\text{drawn}}-p_{\text{steady}}\bigr),$$

where $\tau_{\text{steady}}$ is the effect of winning on steady candidates and the $p$'s are the two groups' success rates after a win.

- **In words:** the comparison adds to the effect a term for *who else is now in the sample*. Continuity no longer helps, since the mix of people jumps at zero.
- **Direction:** upward if the drawn-in do better than the steady after a win, downward if they do worse.
- **What kind of mistake:** running again is a result of winning, so this is a [bad control](../econometrics/reference.md#good-and-bad-controls), and it lets [selection bias](../econometrics/reference.md#selection-bias) back in.
- **What can still be said** about the steady: [bounds](#bounds-for-candidates-who-run-either-way).
- **Cousin in 3.1:** who reaches a second term is itself a result of the last election ([selection out of office](#selection-out-of-office)).
- **Trap:** "restrict to those who ran again, so that you compare like with like." It does the opposite.

*Lessons:* [2.1](lessons/02-01-the-close-election-rd.md), [2.3](lessons/02-03-do-parties-matter.md), [3.1](lessons/03-01-term-limits-and-accountability-tested.md)

### Bounds for candidates who run either way

**How far the effect on candidates who would run win or lose can be pinned down when nobody can tell who they are** ([2.1](lessons/02-01-the-close-election-rd.md)).

Assume nobody runs only after losing. Of every 100 bare winners $R_1$ run again and $W_1$ win; of every 100 bare losers $R_0$ run and $W_0$ win. Rates are taken as flat near zero, and sampling error is set aside. Then $R_0$ in each 100 are steady, and their number $V$ of the winners' $W_1$ victories satisfies

$$\max\bigl(0,\;W_1-(R_1-R_0)\bigr)\ \le\ V\ \le\ \min(W_1,\,R_0),\qquad \tau_{\text{steady}}=\frac{V}{R_0}-\frac{W_0}{R_0}.$$

- **In words:** at worst every drawn-in candidate won, and the steady get what is left; at best the steady won whenever they could.
- **Check (2.1 Example 2, invented):** $R_1=90$, $W_1=63$, $R_0=60$, $W_0=36$. The steady win between $33/60=0.55$ and $1$ after a win, against $0.60$ after a loss, so the effect lies between $-0.05$ and $+0.40$. The bounds do not settle its sign.
- **The tempting answer** in that example, $63/90-36/60=+0.10$, is compatible with office *hurting* the steady by $0.04$.
- **Who singles the group out:** Lee, in a footnote (2008).
- **Trap:** a wide interval of this kind is not sampling error. More races do not narrow it.

*Lessons:* [2.1](lessons/02-01-the-close-election-rd.md)

### Density test for close elections

**Count how many close races fall on each side of zero. A lopsided split suggests that somebody can place races on the winning side** ([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)). In general form it is the [McCrary density test](../econometrics/reference.md#mccrary-density-test) of [`econometrics` 4.7](../econometrics/lessons/04-07-regression-discontinuity.md).

- **Estimand:** the jump at $M=0$ in the density of the margin $M$, that is, in how many races land at each margin. Under a sound design it is zero.
- **Comparison:** bare wins against bare losses, within half a point or so.
- **Identifying assumption being tested:** no one can place a race *precisely* on the winning side ([sorting](#sorting-at-the-threshold)).

| Version | How | When |
|---|---|---|
| raw count | wins against losses, [exact binomial test](#exact-binomial-test) | only in a narrow window |
| McCrary (2008) | fit the density on each side, compare the heights at zero | wider windows |
| Cattaneo, Jansson and Ma (2020) | the same comparison without bins | wider windows |

- **Why not count in a wide window:** a party that usually wins has more races at $+5$ than at $-5$ with no sorting at all.
- **What a failed test shows:** the units differ at zero, which is evidence of sorting. It does not size the bias in the outcome ([one-way sorting bias](#one-way-sorting-bias)), and does not say how the races were moved or that anyone broke a rule.
- **What a passed test shows:** this many races showed no net movement. See [net movement only](#net-movement-only) and [power](#power-of-a-density-test).
- **Whom it is about:** each set of elections separately.
- **Relatives:** towns just above and below a legal number ([sorting in official counts](#sorting-in-official-counts)); published test statistics just above and below 1.96 ([caliper test](#caliper-test), [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)).
- **Trap:** a passed density test does not clear the design. Ask how large a movement it could have missed.

*Lessons:* [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [2.1](lessons/02-01-the-close-election-rd.md), [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)

### Sorting at the threshold

**Getting onto the winning side of zero by any route: hard campaigning, good lawyers, control of the count, fraud** ([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)). "Manipulation" in this literature means the same thing. Fraud is only one of its routes.

- **Harmless and harmful.** Money, effort and lawyers may all move the vote, as long as nobody can aim for 50.1 percent and be sure of not getting 49.9. David Lee and Thomas Lemieux's guide (2010) draws the line there: influence is harmless, *exact control* is not.
- **Why it matters:** if the better-equipped side can turn a narrow loss into a narrow win, the jump at zero mixes what winning does with what kind of candidate wins close fights.
- **What it does to an estimate:** [one-way sorting bias](#one-way-sorting-bias). The sign depends on what the moved races carry: a strength inflates the estimate, a handicap deflates it.
- **How it is looked for:** a count or density ([density test](#density-test-for-close-elections)) and traits fixed beforehand ([balance](#balance-on-predetermined-traits)).
- **Where it was argued over:** [the postwar US House](#us-house-imbalance).
- **What does not cure it:** a smaller window, since sorting at zero sits inside every window; more control variables; a "robust" interval. A [donut](#donut-rd) helps only under its own assumption.
- **It threatens** both designs of [2.3](lessons/02-03-do-parties-matter.md) as well: for the party comparison look at the district's votes *before* this election, for the characteristic race at the candidates' other measured traits.
- **Trap:** the same word has another subject in [`comparative-politics` 3.4](../comparative-politics/lessons/03-04-hybrid-regimes.md), where "manipulation" is what rulers do to elections.

*Lessons:* [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [2.1](lessons/02-01-the-close-election-rd.md), [2.3](lessons/02-03-do-parties-matter.md)

### Exact binomial test

**The chance that $n$ fair coin tosses would split at least as unevenly as what you saw, in either direction** ([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)).

For $k$ wins in $n$ close races, with $k>n/2$, if each race is equally likely to fall on either side, independently of the others,

$$p=2\Pr\!\left(\text{Bin}(n,\tfrac12)\ge k\right).$$

- **Normal approximation:** mean $n/2$, standard deviation $\sqrt{n/4}$, so $z=\dfrac{k-n/2}{\sqrt{n/4}}$. Its p-value runs too small when races are few, because a count moves in whole steps and the normal curve does not.
- **The repair:** the [continuity correction](../prob-stat-refresher/reference.md#continuity-correction), $z=\dfrac{(k-n/2)-\frac12}{\sqrt{n/4}}$, closes nearly all of the gap.
- **Check (2.2 Example 1, invented):** 41 of 64. Uncorrected $z=2.25$ and p = 0.024; exact p = 0.033; corrected p = 0.034. And 41 is the *smallest* count of 64 that rejects at 5 percent.
- **Another landmark:** with 40 races the exact 5 percent test rejects at 27 or more wins, or at 13 or fewer.
- **For counts of towns** just above and just below a number in a law, the test is the same ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)).
- **Trap:** include the whole tail ($k$ *and* everything beyond it), and double it.
- **Trap:** p is not the probability that there was no sorting.
- **Trap:** the test takes the races as independent. Say so.

*Lessons:* [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)

### One-way sorting bias

**How far a close-election estimate is off when some strong bare losers are turned into winners** ([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)).

On each side of zero a share $s$ of races has a trait, call it "strong", worth $e$ on the outcome whoever wins. A share $a$ of the strong bare losers is moved to the winning side, and nobody else moves. Write $x=sa$. Then

$$\frac{\text{wins}}{\text{losses}}=\frac{1+x}{1-x},\qquad \text{jump in the strong share}=\frac{2x(1-s)}{1-x^2},\qquad \text{bias}=e\cdot\frac{2x(1-s)}{1-x^2}.$$

- **Where it comes from.** Start with a mass of 1 on each side. Afterwards the winners are $1+x$, of whom $s+x$ are strong; the losers are $1-x$, of whom $s-x$ are strong. Movers are added to one side *and* taken from the other.
- **In words:** the same movement makes the count lopsided and the winners stronger, and the estimate credits winning with what strength did.
- **Reading a ratio backwards:** a ratio $R$ of wins to losses gives $x=(R-1)/(R+1)$ and $a=x/s$.
- **Sign:** if the trait is a handicap ($e<0$), the estimate is too *low*.
- **When it does not apply:** if the movers are an ordinary mix, strong in the same proportion $s$ as everyone else, the ratio is the same and the bias is zero. The count cannot tell the two stories apart; the trait, compared at zero, can.
- **Check (2.2 Example 2, invented):** $s=\frac14$, $a=\frac12$, $e=0.4$, 640 bare wins and 640 bare losses on election night. The count becomes 720 against 560 ($9/7$), the strong share jumps by $4/21=0.19$, and the estimate reports $8/105=0.076$ where the truth is zero.
- **Trap:** $x$ is the share of *all* bare losers who were moved, $a$ the share of the strong ones.

*Lessons:* [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [2.4](lessons/02-04-reading-an-rd-study.md)

### Net movement only

**A count of races records how many crossed zero on balance. It does not record which ones** ([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)).

- **First blind spot, direction:** if reversals run in opposite directions the count can stay level, at any sample size, while the *kind* of race on each side still differs.
- **Second blind spot, type:** a lopsided count looks the same whether the moved races were special or an ordinary mix, and only the first biases the estimate ([one-way sorting bias](#one-way-sorting-bias)).
- **A real case of cancelling:** in postwar US House races the *Democratic* margin shows no jump although the incumbent party's does ([which margin to test](#which-margin-to-test)).
- **Hence a second check:** [balance on predetermined traits](#balance-on-predetermined-traits).
- **Trap:** "the density is smooth, so nobody sorted."

*Lessons:* [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)

### Balance on predetermined traits

**Run the same regression discontinuity on something fixed before the election. It should not jump at zero** ([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)). In 2.4's words it is a [placebo outcome](#placebo-outcome).

- **Estimand:** the jump at $M=0$ in a trait the result cannot have changed. Under a sound design it is zero.
- **Traits used:** which party held the seat, past spending, money raised, candidates' experience, expert ratings.
- **What it tests:** a *jump at zero*, not any difference inside a window. A slope makes bare winners and losers differ inside every window ([continuity and local randomization](#continuity-and-local-randomization)). So fit lines; do not only compare means.
- **Many traits, many chances.** Correct for how many were tested ([false discovery rate](../econometrics/reference.md#false-discovery-rate), [`econometrics` 2.7](../econometrics/lessons/02-07-multiple-testing-specification-search.md)).
- **What a failure shows:** the units differ at zero. An imbalance in one trait is not the size of the bias, which depends on what that trait, and whatever travels with it, is worth on the outcome.
- **Why controlling for the trait is no cure:** it repairs only what was recorded, and a control recorded with [reliability](#reliability-of-a-control) $\lambda$ leaves at least $1-\lambda$ of the bias ([1.3](lessons/01-03-measurement-before-identification.md)).
- **What a pass shows:** nothing jumped *among the traits measured*, as far as this many races can tell. An [equivalence test](#equivalence-test-for-balance) asks more.
- **Which units?** In a [characteristic race](#characteristic-race-design), balance across districts says nothing about the two *candidates* ([district balance is not candidate balance](#district-balance-is-not-candidate-balance)).
- **Trap:** a trait measured *after* the election is no balance check: winning may have changed it.

*Lessons:* [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [2.4](lessons/02-04-reading-an-rd-study.md)

### Equivalence test for balance

**A test whose null is that the jump is large, so that passing it takes evidence** ([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)). Proposed for this design by Erin Hartman (2021); the lesson uses only the idea.

- **The trouble it answers:** failing to reject "no jump" is not evidence of no jump. With few races the usual test passes by default.
- **What turning the null round does:** a small sample now *fails* to pass.
- **Used for** predetermined traits and for the density.
- **What it needs from you:** a statement of how large a jump would matter.
- **Trap:** it is an addition to a check on traits, not a replacement. A precisely even count still says nothing about which races moved ([net movement only](#net-movement-only)).

*Lessons:* [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)

### Which margin to test

**The same races give two densities: that of one party's margin, and that of the margin of the party already holding the seat** ([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)).

- **In postwar US House races** (Caughey and Sekhon 2011) the density of the *Democratic* margin does not jump at zero, because each party's edge in the seats it already holds cancels the other's. The density of the *incumbent party's* margin does, with $t$ above 4.
- **The general point:** state who could be doing the sorting, then put *their* margin on the axis.
- **The dispute this belongs to:** [the US House imbalance](#us-house-imbalance).
- **Trap:** quoting a smooth density without saying whose margin it is.

*Lessons:* [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)

### Continuity and local randomization

**Two different assumptions: that averages run smoothly through zero, or that inside some window winning is as good as drawn by lot** ([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)).

| | Continuity | Local randomization |
|---|---|---|
| Says | average potential outcomes have no jump at $M=0$ | in a window around zero, which side a race falls on is unrelated to its potential outcomes |
| Bare winners and losers may differ | yes, at any distance from zero, if the difference shrinks to nothing at zero | no, not inside the window |
| Tested by | a jump *at zero* in the density or in a predetermined trait | a difference in means inside the window |

- **Which one the design needs:** continuity, the weaker of the two ([2.1](lessons/02-01-the-close-election-rd.md), [`econometrics` 4.7](../econometrics/lessons/04-07-regression-discontinuity.md)).
- **Brandon de la Cuesta and Kosuke Imai's argument** (2016): much testing of close elections checks the second assumption and takes the result for the first. A difference in means then mistakes a slope for a jump.
- **What can be answered:** a line fitted over a wider window can smooth over trouble that sits within half a point.
- **Their re-analysis** of the House data is under [US House imbalance](#us-house-imbalance).
- **Trap:** "bare winners and losers differ, so the design is broken." It fails only if something *jumps* at zero.

*Lessons:* [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)

### Power of a density test

**How often a count of close races would catch real sorting. With few races, seldom** ([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)).

The table gives the chance that the exact 5 percent test rejects, for a given true chance of winning each close race.

| True chance | 40 races | 64 | 100 | 400 | 1,280 |
|---|---|---|---|---|---|
| 0.60 | 0.21 | 0.30 | 0.46 | – | – |
| $9/16$ (2.2 Example 2: half the strong bare losers moved) | – | 0.13 | – | 0.68 | 0.99 |

- **How to compute it:** find the smallest count that rejects, then add up $\text{Bin}(n,\pi)$ over both rejection tails, where $\pi$ is the true chance ([power](../prob-stat-refresher/reference.md#type-i-and-type-ii-error-power), [`prob-stat-refresher` 4.3](../prob-stat-refresher/lessons/04-03-hypothesis-testing.md)).
- **How to use it:** before reading a pass, ask what size of movement this many races could have missed.
- **The honest sentence** after a pass with few races is "we could not have detected even a sizeable edge", not "there is no sorting".
- **Same habit elsewhere:** [reading a null by what it could detect](#reading-a-null-by-what-it-could-detect) ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)).
- **Trap:** more races repair the power of the count. They do not repair its blindness to [which races moved](#net-movement-only).

*Lessons:* [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [2.4](lessons/02-04-reading-an-rd-study.md)

### Convergence and no commitment tested

**Three theories of what parties do once elected, told apart by two numbers** ([2.3](lessons/02-03-do-parties-matter.md)). The theories are [`political-economy`'s](../political-economy/reference.md#convergence) ([`political-economy` 2.1](../political-economy/lessons/02-01-the-downsian-spatial-model.md), [`political-economy` 2.4](../political-economy/lessons/02-04-valence-and-citizen-candidates.md)).

| Theory | Gap $G$ now between the two parties' bare winners | Does electoral strength move a party's members (*affect*)? |
|---|---|---|
| Full [convergence](../political-economy/reference.md#convergence): promises bind and both parties chase the median voter | none | both parties' alike, if at all |
| Partial convergence: parties care about policy and go part of the way ([policy-motivated candidates](../political-economy/reference.md#policy-motivated-candidates)) | some | yes, toward their party's own ideal |
| No commitment: the winner does what she wanted all along ([citizen-candidates](../political-economy/reference.md#citizen-candidate-model)) | wide | no |

- **Why close races can test this:** a bare win changes the party and leaves the voters nearly as they were.
- **What each number does.** The gap $G$ alone counts for or against *full* convergence only. The split of the later effect ([affect or elect](#affect-or-elect)) separates the other two.
- **No theory here is "the null".** Each makes predictions.
- **Evidence:** [the US House](#lee-moretti-and-butler-on-the-us-house), read by its authors as no commitment; [US cities](#party-effect-by-setting), where the same split is read as convergence.
- **Trap:** a jump in later votes does not prove no commitment. Partial convergence produces one too.
- **Trap:** *affect* near zero means only what its interval allows. Partial convergence with a small pull may sit inside it.

*Lessons:* [2.3](lessons/02-03-do-parties-matter.md)

### Affect or elect

**Do voters change what members do (*affect*), or only which member they get (*elect*)?** ([2.3](lessons/02-03-do-parties-matter.md)). The split is David Lee, Enrico Moretti and Matthew Butler's (2004).

- **Estimand:** the effect of a party's bare win today on how the district's member votes *after the next election*. The wait matters, because holding the seat also makes the party stronger next time ([incumbency advantage](#incumbency-advantage)).
- **Comparison:** districts barely won against barely lost, on three outcomes: votes now, who holds the seat next, votes next.
- **Identifying assumption:** average potential outcomes pass smoothly through $M=0$. For the split, one thing more: the gap between the parties' members today is the gap that will hold next time.
- **Estimator.** Let $G$ be the jump in voting scores now, $\Delta w$ the jump in the party's chance of winning the next election, and *total* the jump in scores after it. Then

$$\text{total}=\underbrace{G\,\Delta w}_{\text{elect}}+\text{affect}.$$

- **Why.** If members vote at fixed positions $x_H$ and $x_B$, a bare win moves the expected later score by $\Delta w\,(x_H-x_B)=G\,\Delta w$. Anything beyond that is movement *within* parties.
- **In words:** work out how far the later votes should shift just because a different party is likelier to hold the seat. The remainder is what strength did to the members themselves.
- **Predictions:** full convergence says $G=0$; no commitment says *affect* $=0$.
- **What would falsify it:** a jump at zero in how the district's member voted *before* this election; [sorting](#sorting-at-the-threshold).
- **Whom it is about:** competitive seats.
- **Affect is a remainder.** It collects whatever moves scores within a party, not only electoral strength. Seniority is the case argued over ([US House entry](#lee-moretti-and-butler-on-the-us-house)), and it can hide a pull that strength exerts.
- **Check (2.3 Example 1, invented):** scores now 70 and 20, chances of holding the seat 0.60 and 0.30, scores next term 53 and 35. Total 18, $G=50$, $\Delta w=0.30$, so *elect* is 15 and *affect* 3.
- **Trap:** *affect* $=0$ does not mean that voters have no influence. It runs through whom they elect.
- **Trap:** take $G$ from today's bare winners, not from next term's members.

*Lessons:* [2.3](lessons/02-03-do-parties-matter.md), [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)

### Effect of electing a type

**What happens to a district that elects a person with some trait in a close race. It is not yet the effect of the trait** ([2.3](lessons/02-03-do-parties-matter.md)).

- **Identified by** continuity at zero alone, like any [close-election](#close-election-design) effect.
- **To call it the trait's effect** takes one more assumption: two candidates who finish level differ in nothing else that matters for the outcome.
- **What stands between the two:** whatever let this candidate finish level came into office too ([compensating differential](#compensating-differential)).
- **How to phrase a finding.** Supported: "electing the candidate with the trait, in such a race, changed the outcome in that town by so much." Not supported: "people with the trait govern so."
- **A fair estimand in its own right.** Brollo and Troiano's title asks what happens *when a woman wins* ([their study](#brollo-and-troiano-on-women-mayors)).
- **Trap:** a larger sample does not turn the first sentence into the second.

*Lessons:* [2.3](lessons/02-03-do-parties-matter.md)

### Characteristic race design

**A close-election RD in which one candidate has a trait and the other does not: a woman against a man, a teacher against a non-teacher** ([2.3](lessons/02-03-do-parties-matter.md)).

- **Estimand:** the effect on the district of [electing the one with the trait](#effect-of-electing-a-type), in a race that close.
- **Comparison:** districts such a candidate barely won against districts she barely lost. $M$ is *her* margin.
- **Identifying assumption:** continuity at zero for the district effect; for the trait's own effect, that level candidates differ in nothing else that matters.
- **Estimator:** the jump at zero, as in any RD. In the lesson's simple model it converges to $\tau+\kappa\,\dfrac{s\,c}{r}$: the trait's effect $\tau$ plus a compensation term whose symbols are under [compensating differential](#compensating-differential).
- **What would falsify it:** a jump at zero in the candidates' other *measured* traits. The unmeasured ones cannot be checked.
- **Whom it is about:** candidates who drew level, not landslides, and not the typical holder of the trait.
- **Example:** [women mayors in Brazil](#brollo-and-troiano-on-women-mayors).
- **The crux (2.3):** what does a bare winner bring into office besides the thing being studied? Closeness is meant to make the *districts* alike. It does not by itself make the *people* alike.
- **What would move it:** experiments that measure what voters hold against the trait, and evidence on whether the offsetting qualities change the outcome. Defenders can restate the estimand as the district's.
- **Trap:** Marshall's objection covers this design. It does not cover races between parties, where the winner's party is itself the treatment.

*Lessons:* [2.3](lessons/02-03-do-parties-matter.md)

### Compensating differential

**Whatever let a candidate whom voters mark down finish level all the same** ([2.3](lessons/02-03-do-parties-matter.md)). The term and the general result are John Marshall's (2024; abstract only). The formula below is the lesson's own simple version.

**Setup.** The trait costs $c$ of margin (negative if voters favour it). A unit of quality earns $r$ of margin. $\Delta Q$ is the quality difference between the two candidates and $u$ is luck, both normal around zero with standard deviations $\sigma_Q$ and $\sigma_u$. So $M=-c+r\,\Delta Q+u$. The trait changes the outcome by $\tau$, the winner's quality by $\kappa$ a unit. The jump at zero is

$$\tau+\kappa\,E[\Delta Q\mid M=0]=\tau+\kappa\,\frac{s\,c}{r},\qquad s=\frac{r^2\sigma_Q^2}{r^2\sigma_Q^2+\sigma_u^2}.$$

- **In words:** she has made up $c$ from somewhere. On average a share $s$ of it is quality ($s$ is quality's share of the variance of margins), and that quality takes office with her.
- **Sign:** with $\kappa>0$ the bias has the sign of the cost. If voters *favour* the trait, its holders who finish level are weaker than their rivals and the estimate is too low.
- **When it vanishes:** the trait costs no votes ($c=0$), or nothing that offsets the cost matters for the outcome ($\kappa=0$).
- **When it does not:** with more data, or in a narrower window, which only homes in on the biased number.
- **Why it arises:** [collider bias](../econometrics/reference.md#collider-bias). Trait and quality both cause closeness, and the design selects on closeness.
- **Check (2.3 Example 2, invented):** $c=0.06$, $r=0.3$, $\sigma_Q=0.5$, $\sigma_u=0.1$, $\tau=0.05$, $\kappa=0.5$. Then $s=0.692$, the level candidate brings $0.138$ units of extra quality, and the jump is $0.119$, more than twice the trait's effect.
- **Turned into a sensitivity check:** [penalty needed to explain it all](#penalty-needed-to-explain-it-all).
- **Trap:** not all of the gap was made up by quality. The share $1-s$ was luck, which does not take office.

*Lessons:* [2.3](lessons/02-03-do-parties-matter.md)

### District balance is not candidate balance

**A clean table of district traits says nothing about the two candidates** ([2.3](lessons/02-03-do-parties-matter.md)).

- **Two units.** Near zero the design compares like *towns*. Whether the two *people* are alike is a separate question, and in a [characteristic race](#characteristic-race-design) it is the one that matters.
- **Seen in a simulation** (2.3 Example 2, invented): across all races the two kinds of candidate are equally good; within a point of zero their quality differs by 0.137. A district trait meanwhile jumps by only $-0.007$ (standard error 0.052), so the usual balance table passes.
- **What can be checked:** the candidates' *measured* traits, as Brollo and Troiano do for party, schooling and experience.
- **What cannot:** the unmeasured ones, as those authors grant.
- **Trap:** "the towns are balanced, so the difference is the trait."

*Lessons:* [2.3](lessons/02-03-do-parties-matter.md)

### No detectable effect is not zero

**Read a null by its interval: which sizes does it rule out?** ([2.3](lessons/02-03-do-parties-matter.md))

- **The course's example.** A bare Democratic win changes city spending per head by an estimated 0.028 in logs (standard error 0.055). The 95 percent interval runs from about $-8$ to $+14$ log points (the lesson's arithmetic), so a later study's 6 percent sits inside it ([party effect by setting](#party-effect-by-setting)).
- **Consequence:** the two studies do not contradict each other merely because one is significant and the other is not.
- **Relatives:** [reading a null by what it could detect](#reading-a-null-by-what-it-could-detect) ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)), [pooled null](#pooled-null) ([4.4](lessons/04-04-information-and-persuasion-experiments.md)), and the narrow row of an RD table ([bandwidth sensitivity](#bandwidth-sensitivity)).
- **Trap:** "no detectable effect" is a finding about a study's precision as well as about the world.

*Lessons:* [2.3](lessons/02-03-do-parties-matter.md)

### Penalty needed to explain it all

**How large the trait's cost in votes would have to be for compensation alone to produce the estimate** ([2.3](lessons/02-03-do-parties-matter.md)).

Set the trait's own effect to zero in the [compensating-differential](#compensating-differential) formula and solve for the cost:

$$c^*=\frac{\hat\tau\,r}{\kappa\,s},$$

where $\hat\tau$ is the estimated jump, $r$ the margin a unit of quality earns, $\kappa$ what a unit of quality does to the outcome, and $s$ quality's share of the variance of margins.

- **How to use it:** it turns an objection into a number. If nobody believes that voters mark the trait down by $c^*$, compensation of this kind cannot be the whole story. If they might, the estimate says little about the trait.
- **With an outside figure for $c$** (say from a survey experiment), subtract $\kappa\,s\,c/r$ and see what is left.
- **What it rests on:** the values of $r$, $\kappa$ and the two standard deviations; quality being the only thing that offsets the cost; the normal model; and, with a survey figure, that the cost in the survey is the cost in these elections.
- **Trap:** what is left is the trait's effect only *if* those inputs are right, and before counting sampling error in the estimate and in $c$.

*Lessons:* [2.3](lessons/02-03-do-parties-matter.md)

### How to read an RD table

**Five questions to put to any table of regression-discontinuity estimates** ([2.4](lessons/02-04-reading-an-rd-study.md)). Every row aims at one quantity, the jump at zero. Rows differ in how much they lean on races far from zero to guess what happens there.

1. **What jumps, and for whom?** The outcome and its unit; the party or the person; races at a tie ([effect at a tied race](#effect-at-a-tied-race)).
2. **How many races lie *inside the window*?** Not how many are in the dataset.
3. **Does [halving the window](#bandwidth-sensitivity) move the estimate by more than noise?**
4. **Does anything jump that should not?** A [placebo cutoff](#placebo-cutoff) tests the fit, a [placebo outcome](#placebo-outcome) the comparison.
5. **Who chose the window, and does the interval allow for bias?** See [bias at the optimal bandwidth](#bias-at-the-optimal-bandwidth) and the [robust interval](#robust-bias-corrected-interval).

- **Vocabulary.** *Window* or bandwidth $h$: how far from a tie the regression looks on each side. *Local line*: a straight line fitted on each side inside the window. *Global polynomial*: a curve fitted to every race, landslides included. *Order*: the highest power in the curve.
- **A specification curve** ([`econometrics` 2.7](../econometrics/lessons/02-07-multiple-testing-specification-search.md)), every defensible window and order, sorted, shows how much the author's choice mattered. It cannot show that the design is valid, since all its rows share one assumption.
- **What no row repairs:** a failure of continuity. [Sorting](#sorting-at-the-threshold) at zero sits inside every window, so a flat, corrected table can still be wrong.
- **Trap:** the smallest standard error belongs to the row that borrows most. It counts noise, not bias.

*Lessons:* [2.4](lessons/02-04-reading-an-rd-study.md)

### Effect at a tied race

**Every row of an RD table estimates the effect for a race at a margin of zero, however wide its window** ([2.4](lessons/02-04-reading-an-rd-study.md)).

- **What changing $h$ changes:** how well the number is approximated, not what it is.
- **What a wide window does:** it borrows landslides to estimate the effect *at a tie*.
- **What is not in the data at any bandwidth:** what winning does for a landslide winner.
- **The same limit at a legal number:** the effect is for towns near that number ([population threshold](#population-threshold-design)).
- **An experiment at the same point:** where exact ties are settled by lot ([lottery benchmark](#lottery-benchmark)).
- **Trap:** "the wide row is about more races, so it generalizes better."

*Lessons:* [2.4](lessons/02-04-reading-an-rd-study.md)

### Bandwidth sensitivity

**How far an estimate moves when the window around zero is narrowed or widened** ([2.4](lessons/02-04-reading-an-rd-study.md)). The bias formula and the trade behind it are [`econometrics`'](../econometrics/reference.md#bandwidth-and-the-rd-bias-variance-trade) ([`econometrics` 4.7](../econometrics/lessons/04-07-regression-discontinuity.md)): a narrower window cuts bias and costs precision.

Halve the window and compare the move with its noise. The two rows share races, so if the wide fit is right the change has a standard error of about

$$\sqrt{s_{\text{narrow}}^2-s_{\text{wide}}^2},$$

where the $s$'s are the two rows' standard errors. It is the *difference* of the squares, by the logic of the [Hausman test](../econometrics/reference.md#hausman-test) (straight lines on each side, evenly weighted races, equal error variance).

- **A move larger than its noise** says that the wide row leans on races far from zero, where a bend in the outcome can pass for a jump.
- **What it does not say:** that the narrow row is right, or that the effect is zero.
- **Neither a quiet check nor a loud one is proof.** In simulated Hestimor (invented; planted jump 0.080):

| Window $h$ | 0.05 | 0.10 | 0.20 | 0.40 |
|---|---|---|---|---|
| Races inside | 237 | 514 | 1,050 | 1,946 |
| Estimate | 0.094 | 0.108 | 0.064 | 0.050 |
| Standard error | 0.036 | 0.026 | 0.018 | 0.013 |
| Bias built in | 0.000 | −0.001 | −0.005 | −0.021 |

From 0.40 to 0.20 the move is 0.014 against noise of 0.012: no alarm, though the 0.40 row is biased and its interval (0.024 to 0.076) misses the truth. From 0.20 to 0.10 the move is 0.044 against 0.019: an alarm, though the bias in both rows is tiny.

- **The crux when two windows disagree:** is the narrow one less biased, or merely noisier?
- **What would move it:** a [benchmark at the cutoff](#lottery-benchmark); more races near zero; a bound on how sharply the outcome can bend, argued before looking.
- **Published cases:** the [Finnish councils](#lottery-benchmark); the [Italian deficit estimate](#fiscal-rule-relaxation-estimate), which nearly halves as the window widens.
- **Trap:** "the intervals overlap, so the rows agree." They share races, so shared noise cancels in the change.
- **Trap:** reading an insignificant narrow row as no effect. Its interval is wide: read [what it rules out](#no-detectable-effect-is-not-zero).
- **Trap:** a stable estimate is a check on the *fit*. It cannot see that the two sides differed beforehand ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)'s flashback).

*Lessons:* [2.4](lessons/02-04-reading-an-rd-study.md), [2.1](lessons/02-01-the-close-election-rd.md), [3.1](lessons/03-01-term-limits-and-accountability-tested.md)

### Bias at the optimal bandwidth

**The window that is best for the estimate is too wide for its interval: it leaves a bias of half a standard error** ([2.4](lessons/02-04-reading-an-rd-study.md)).

With a straight line on each side, write the leading bias as $Bh^2$ and the variance as $V/h$, where $h$ is the window and $B$, $V$ do not depend on it. Mean squared error is $B^2h^4+V/h$. Setting its derivative to zero,

$$4B^2h^3=\frac{V}{h^2}\ \Longrightarrow\ B^2h^4=\frac14\cdot\frac Vh ,\qquad\text{so}\quad \frac{|\text{bias}|}{\text{standard error}}=\frac12 .$$

**Coverage** of the nominal 95 percent interval, if the ratio of bias to standard error is $\rho$ and $\Phi$ is the standard normal distribution function:

$$\Phi(1.96-\rho)-\Phi(-1.96-\rho).$$

| Window | $\rho$ | Coverage | Length of the interval |
|---|---|---|---|
| the optimum | $0.5$ | 0.921 | – |
| half the optimum | $0.088$ | 0.949 | 41 percent longer |
| $\lambda$ times the optimum | $\lambda^{5/2}/2$ | from the formula | multiplied by $1/\sqrt\lambda$ |

- **Assumptions:** leading order only, $B$ not zero, and a window set as if curvature and noise were known.
- **Whatever $V$ and $B$ are,** the half stays. In 6,000 simulated studies at each window coverage was 0.92 and 0.95.
- **Not new here:** the same balance (squared bias a quarter of the variance) is [`statistical-learning` 6.4](../statistical-learning/lessons/06-04-density-estimation.md)'s for a density in one dimension. The coverage step is this lesson's.
- **What to do about it:** a narrower window, or a [robust bias-corrected interval](#robust-bias-corrected-interval).
- **Trap:** "optimal" means optimal for mean squared error, not for coverage.
- **Trap:** a shorter interval is not better news if it is centred on the wrong number.

*Lessons:* [2.4](lessons/02-04-reading-an-rd-study.md)

### Robust bias-corrected interval

**An RD interval that subtracts an estimate of the bias, then widens the standard error because the bias had to be estimated** ([2.4](lessons/02-04-reading-an-rd-study.md)). Sebastian Calonico, Matias Cattaneo and Rocío Titiunik (2014).

- **Problem it answers:** the ordinary interval at an automatically chosen window covers too little ([bias at the optimal bandwidth](#bias-at-the-optimal-bandwidth)).
- **How to read one:** it is centred on the *corrected* estimate, so the printed conventional estimate need not sit in its middle. The [Brazilian mayoral](#incumbency-disadvantage) and [US city](#party-effect-by-setting) intervals on this card are of this kind.
- **"Robust" to what:** to bias from curvature. Not to [heteroskedasticity](../econometrics/reference.md#heteroskedasticity), and not to sorting.
- **Not a cure-all.** On the Finnish data it covers zero at one automatic window and still rejects zero at the other ([lottery benchmark](#lottery-benchmark)). Both cover zero once the bias is estimated in an equally narrow window.
- **Trap:** "robust" does not mean that the result is safe.

*Lessons:* [2.4](lessons/02-04-reading-an-rd-study.md)

### Flexible fit absorbs a jump

**A curve that is free to bend can climb steeply near zero and call a real jump a slope** ([2.4](lessons/02-04-reading-an-rd-study.md)).

- **What flexibility buys:** less bias from curvature.
- **What it costs:** noise at the edge. With margins spread evenly over the window and a separate polynomial of order $p$ on each side, the standard error at zero grows in proportion to $p+1$. Against a line, a quadratic multiplies it by 1.5 and a cubic by 2.
- **A published case:** with a flexible function of longitude and latitude, [Dell's](../institutions-and-development/reference.md#dell-mita-estimate) consumption gap stays about as large but loses significance ([`institutions-and-development` 6.1](../institutions-and-development/lessons/06-01-colonial-legacies-what-a-boundary-estimate-identifies.md)).
- **The opposite worry,** a smooth trend passing for a jump, is the [critique](../institutions-and-development/reference.md#spatial-noise-critique) of her design. A table can be suspected of either.
- **Trap:** "significance vanished under the flexible fit, so there was no jump." Look at whether the *estimate* moved or only its standard error.

*Lessons:* [2.4](lessons/02-04-reading-an-rd-study.md)

### Global polynomial weights

**A polynomial fitted to every race makes the estimate at zero a weighted average of all outcomes, landslides included** ([2.4](lessons/02-04-reading-an-rd-study.md)).

- **Where the weights come from:** the margins and the order of the polynomial, not the outcomes. Far races can get large, even *negative*, weights.
- **Seen in simulated data** (Hestimor, order five): the most lopsided win counts as $-8.6$ average races in the estimate of what happens at a tie. In a local line with $h=0.10$ it counts as zero.
- **Seen in Lee's House races** (6,558 races, 1948–1998; Democratic share next time), refitted by Andrew Gelman and Guido Imbens (2019):

| Fit | Jump (standard error) |
|---|---|
| global polynomials, orders one to six | from 0.043 (0.013) to 0.118 (0.006), up and down as the order rises |
| local line | 0.082 (0.008) |
| local quadratic | 0.070 (0.011) |

- **Critique:** one dataset; the trouble needs stretches of margin with few races, or an outcome that bends in the wrong place; and the authors say themselves that their arguments are not formal results.
- **Reply:** the output cannot tell you which order is right. A window can at least be argued about.
- **"Global"** means all margins, not all countries.
- **Trap:** a landslide says little about a tie, however precise it makes the estimate look.

*Lessons:* [2.4](lessons/02-04-reading-an-rd-study.md), [2.1](lessons/02-01-the-close-election-rd.md)

### Placebo cutoff

**The same regression at a margin where nobody's status changes. A jump there was made by a bend, or by chance** ([2.4](lessons/02-04-reading-an-rd-study.md)).

- **What it tests:** the *fit*, not the comparison.
- **How to run it:** choose a fake cutoff on one side of zero, with a window that does not reach across the real one, or the real jump leaks in.
- **Where it earned its place:** in the Finnish study the count of candidates and, on the whole, the balance checks looked fine. The placebo cutoffs did not: they cast doubt on straight lines at just the automatic windows ([lottery benchmark](#lottery-benchmark)).
- **Relatives:** a placebo date or a failed reform ([failed-reform placebo](#failed-reform-placebo), [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)); simulated noise at a border ([`institutions-and-development` 6.1](../institutions-and-development/lessons/06-01-colonial-legacies-what-a-boundary-estimate-identifies.md)).
- **Trap:** a jump at a placebo cutoff shows that this fit cannot be trusted. It leaves the effect unknown, not zero.

*Lessons:* [2.4](lessons/02-04-reading-an-rd-study.md)

### Placebo outcome

**The same regression on something settled before the vote** ([2.4](lessons/02-04-reading-an-rd-study.md)). It is [balance on predetermined traits](#balance-on-predetermined-traits) under another name.

- **What it tests:** the *comparison*. The true jump is zero, so a jump says that the two sides already differed.
- **Or that the fit bends.** To tell the two apart, rerun *the placebo outcome itself* at narrower windows, or with a bias-corrected interval. A jump that fades was a bend; one that stays is a real difference between the two sides.
- **Classic choice:** who won, or the party's share, last time. [Lee's](#lee-2008-on-the-us-house) gap on the previous election's share is 0.002 (standard error 0.011).
- **Why controls do not answer it:** they adjust only for what is measured, in the form the author gave them, and a jump in one thing that matters makes a jump in unmeasured ones more likely.
- **Trap:** do not subtract the placebo's jump from the main one. A point of past wins need not be worth a point of future ones ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)'s flashback).

*Lessons:* [2.4](lessons/02-04-reading-an-rd-study.md), [3.1](lessons/03-01-term-limits-and-accountability-tested.md)

### Donut RD

**Drop the races closest to zero, where recounts and litigation bite, and see whether the estimate survives** ([2.4](lessons/02-04-reading-an-rd-study.md); the general version is [`econometrics` 4.7](../econometrics/lessons/04-07-regression-discontinuity.md)'s).

- **Aimed at:** sorting right at the line, by whatever route, and in [official counts](#sorting-in-official-counts) at towns nearest a legal number.
- **What it needs:** lines that stay straight across the hole, and units beyond it that were alike beforehand.
- **Price:** the lines are carried further, so noise and any bias from a bend both grow.
- **Whom it is about:** it still aims at a tie, by extrapolation. It is not an estimate "for safer seats".
- **Trap:** an estimate that changes when the hole is cut may have been moved by sorting or by a steep climb near zero. The hole alone does not say which.

*Lessons:* [2.4](lessons/02-04-reading-an-rd-study.md), [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md), [3.1](lessons/03-01-term-limits-and-accountability-tested.md)

### Population-threshold design

**A regression discontinuity whose running variable is an official count minus a number written in a law** ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)). Above so many residents or voters a town gets a larger council, a better-paid mayor, a different ballot.

- **Estimand:** the effect of one rule on one outcome, for places near the number at which the rule switches.
- **Comparison:** places just above the number against places just below it, on the count the law itself uses (in Brazil's ballot rule, registered voters and not residents).
- **Identifying assumption:** at the number only this rule changes, and no place chose its side by adjusting its count. In words: without the rule, average outcomes would have run smoothly through the number.
- **Estimator:** the gap between the two lines at the number, as in the [close-election design](#close-election-design) and [`econometrics` 4.7](../econometrics/lessons/04-07-regression-discontinuity.md). If crossing the number only makes the rule *more likely*, divide by the jump in take-up ([fuzzy RD](../econometrics/reference.md#fuzzy-rd)).
- **What would falsify it:** a second rule at the same number, found by [reading the law](#inventory-of-rules-at-a-number); more places than expected just on the favoured side ([sorting in official counts](#sorting-in-official-counts)); a jump in census traits that the rule cannot have changed.
- **Whom it is about:** towns of about that size, in that country, in those years ([a threshold has dates](#a-threshold-has-dates)).
- **Two differences from a tied vote.** Nobody chooses a tie, but somebody chose the number, and lawmakers hang several rules on one number. And a count, unlike a secret ballot, can be produced by the very town it classifies.
- **The question to carry over from 1.2:** [who chose the treatment](#who-chose-the-treatment) becomes who chose the number, and what else did they attach to it?
- **Examples:** [one ballot or two in Brazil](#strategic-voting-estimated); [deficit limits in Italy](#fiscal-rule-relaxation-estimate).
- **Trap:** a number in a law is not a lottery.
- **Trap:** in [`political-institutions` 2.2](../political-institutions/lessons/02-02-district-magnitude-and-thresholds.md) a "threshold" is something else, a minimum vote share for winning seats.

*Lessons:* [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md), [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)

### Compound treatment

**Two or more rules that switch at the same number, so that the jump belongs to all of them together** ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)). The same worry arises at a border, a threshold in space: [`institutions-and-development`'s entry](../institutions-and-development/reference.md#compound-treatment) ([`institutions-and-development` 6.1](../institutions-and-development/lessons/06-01-colonial-legacies-what-a-boundary-estimate-identifies.md)).

- **What the jump then estimates:** the effect of the bundle, for places near the number.
- **How common it is:** in 13 German states, of 759 cases where a policy switches at a population number, only 94 have no other policy switching there (Eggers, Freier, Grembi and Nannicini 2018).
- **Remedies:** another number at which the rule switches alone; or, if the rules have different dates, a [difference in discontinuities](#difference-in-discontinuities).
- **What does not help.** More years of the same pair do not separate the pair. Nor does a control variable: just above the number every town has the second rule and just below none does, so there is nothing to compare.
- **Built into arithmetic:** one more seat for a list can arrive together with the end of another list's majority ([marginal seat and majority](#marginal-seat-and-majority)).
- **Not the same as a channel.** If the one rule changes *who runs*, that is still that rule's effect, though not the mechanism you had in mind ([Fujiwara](#strategic-voting-estimated)).
- **Trap:** census traits can be perfectly balanced and the treatment still compound. The check is in the law, not in the data.

*Lessons:* [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)

### Difference in discontinuities

**The jump at a number after a reform, minus the jump there before it** ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)). Use the old jump to price the other rule, then subtract it.

- **Setting:** a second rule has always switched at the number, and a reform adds the rule you want to study.
- **Estimand:** the effect of the reformed rule on places near the number *that also have the second rule*.
- **Comparison:** the same number, before against after.
- **Estimator.** With $J_0$ the jump in the outcome before the reform and $J_1$ the jump after it,

$$\hat\tau=J_1-J_0 .$$

By sides it is the change just above the number minus the change just below it.

- **Identifying assumption:** the second rule's effect at the number is the same in both periods, and nothing else new switches there. This is [parallel trends](../econometrics/reference.md#parallel-trends) asked only of the *jump*: large towns and small ones may drift apart, but towns on either side of the number may not.
- **If the second rule's effect has changed,** the estimate is off by exactly that change.
- **What would falsify it:** a jump that was already moving before the reform; a third rule that arrived with the reform; sorting that began or changed with it.
- **Whom it is about:** places near the number that live under the other rule. It is silent on how the two rules interact, because no place has the new rule without the old one.
- **Read backwards.** If the reform makes the rule *stop* switching at the number, the rule's effect is the old jump minus the new one, and the estimate is about the side whose rule changed ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)'s flashback).
- **Check (2.5 Example 1, invented):** investment as a percentage of the budget at 6,000 residents. Before a borrowing cap 20.5 below and 22.0 above, so $J_0=+1.5$ (the larger council alone). After it 21.0 and 20.0, so $J_1=-1.0$ (council and cap). The cap: $-2.5$ points. By sides, $-2.0-0.5=-2.5$.
- **Relation to the parent design:** [difference-in-differences](../econometrics/reference.md#difference-in-differences) applied to a jump ([`econometrics` 4.3](../econometrics/lessons/04-03-difference-in-differences.md)).
- **Published case:** [Italian deficit limits](#fiscal-rule-relaxation-estimate).
- **Trap:** it removes the other rule's *jump*, not the other rule.
- **Trap:** an old rule can produce a gap today. What a rule with a steady effect cannot explain is a *change* in the gap.

*Lessons:* [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md), [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)

### Inventory of rules at a number

**A list, made from the law and not from the data, of everything that switches at a number** ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)).

1. Which count does the law use, and who produces it?
2. What else switches at this number, in national and in regional rules?
3. Since when does each rule apply?
4. Is there another number, or an earlier period, at which one rule switches alone?
5. Are there more places than expected just above, or just below?
6. Do traits settled before the rule jump at the number?

- **Why the law and not the data:** a second rule leaves no mark on a balance table.
- **What it decides:** a number with one rule supports a plain RD. A number with an old rule and a new one supports a [difference in discontinuities](#difference-in-discontinuities). A number whose rules have always switched together supports only an estimate of the [bundle](#compound-treatment).
- **What would move the dispute over such a design:** the inventory, the jump *before* the rule existed, and counts the town could not touch.
- **Trap:** a lesson or paper that names one rule at a number has not shown that there is only one.

*Lessons:* [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)

### A threshold has dates

**The number in a law changes, so an estimate belongs to the years in which that number held** ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)).

- **French communes** elected councils from party lists if they had 3,500 residents or more. From 2014 the number was 1,000. Since March 2026 there is none.
- **Use one:** say for which years an estimate holds.
- **Use two:** a change of date is what makes a [difference in discontinuities](#difference-in-discontinuities) possible.
- **Trap:** quoting a legal number in the present tense from a study of an earlier rule.

*Lessons:* [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)

### Sorting in official counts

**More towns than expected just on the favoured side of a legal number, because a town has a hand in its own count** ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)).

- **Measured** by Andrew Eggers, Ronny Freier, Veronica Grembi and Tommaso Nannicini (*American Journal of Political Science*, 2018; accepted manuscript read), pooled over thresholds. The figure is the jump in the density of towns at the number, in log points:

| Country | Jump (standard error) |
|---|---|
| France | 0.238 (0.014) |
| Italy | 1.328 (0.136), almost four times as many towns just above as just below |

- **Possible routes:** fraud, choosing how carefully to count, recruiting residents.
- **How to check:** the counts just above and just below ([exact binomial test](#exact-binomial-test)) or a density test; traits settled beforehand.
- **Remedies:** a count the town does not produce, such as the national census; a [donut](#donut-rd); comparing the pile-up before and after a reform.
- **What a difference in discontinuities does about it:** an old, steady pattern of sorting is subtracted along with the other rule. A pattern that began with the reform is not.
- **The authors' own conclusion:** such designs may still be the best available for some questions.
- **Trap:** bunching shows that towns sort. It does not show the route, the motive, or the direction of the bias. Never "the towns cheated".

*Lessons:* [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)

### Seat margin under PR

**How many votes separate a list from its next seat, as a share of the votes cast** ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)). Under proportional representation (PR) no party need be near 50 percent, but each list is always some number of votes from one more seat.

- **As a design:** the running variable is that distance, and the treatment is one more seat for that list. *Comparison:* councils where the list just won its next seat against councils where it just missed. *Assumption:* near a seat change nothing else jumps. *Falsified by* another change at the same margin, such as a [majority lost](#marginal-seat-and-majority), or a jump in traits settled before. *About* councils near a seat change for that list.
- **How to compute it with [D'Hondt](../political-institutions/lessons/01-04-list-pr-divisor-methods.md)** (divide each list's votes by 1, 2, 3, …; the largest quotients win): compare the list's next quotient with the quotient that holds the last seat, and find the *shortest* route past it. When the votes come from the rival, the rival's quotient falls too, so put $x$ on both sides.
- **Check (2.5 Example 2, invented):** five seats, 10,000 votes. Kettle has 4,800, Teasel 3,100, a third list 2,100; seats 3, 1, 1. The last seat goes to Kettle's 1,600 and Teasel's 1,550 just misses.
  - From people who stayed home: $(3100+x)/2>1600$, so 101 votes.
  - Taken from Kettle: $(3100+x)/2>(4800-x)/3$, so 61 votes, or 0.6 percent. That is the seat margin, although Teasel trails Kettle by 17 points.
- **In use:** Olle Folke (2014; abstract only), Swedish councils. A small party's seats move immigration and environmental policy but not taxes.
- **Trap:** a close race under PR is not one between two lists of similar size. It is one in which a few votes would move a seat.

*Lessons:* [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)

### Marginal seat and majority

**The seat that one list gains is taken from another, and may take that list's majority with it** ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)).

- **A compound treatment built into the arithmetic.** In the [seat-margin example](#seat-margin-under-pr) Kettle falls from three of five seats to two. "One more Teasel seat" and "no Kettle majority" arrive at the same threshold.
- **No census check would reveal it.** Only counting the seats does.
- **Remedy:** keep councils in which the marginal seat makes or breaks no majority.
- **What remains even then:** the estimate is for a seat *moved* from one list to another, never for a seat added.
- **Trap:** reading a seat-margin estimate as the effect of a party's *presence*, with nobody losing anything.

*Lessons:* [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)

**Module 3 · Rules, reforms and accountability (lessons 3.1–3.6)**

### Term-limit test

**Compare the same politician in a term when they can run again and in the last term they are allowed** ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)). It tests what the [accountability models](../political-economy/reference.md#term-limits) predict for a last term.

- **Estimand:** the [last-term effect](#last-term-effect), for officials who reached a last term.
- **Comparison:** a politician's last permitted term ($L_{it}=1$) against that politician's own earlier term ($L_{it}=0$), for politician $i$ in term $t$.
- **Identifying assumption:** apart from the missing election, the same politician would have behaved the same in both terms. In words: no trend, no gain from experience, and a first term that was typical of them.
- **Estimator:** regress the outcome $Y$ on $L_{it}$ with an effect for each politician ([unit fixed effect](../econometrics/reference.md#unit-fixed-effect)). With two terms each this is [first differencing](../econometrics/reference.md#first-differencing):

$$\hat\tau=\frac1n\sum_{i=1}^{n}\bigl(Y_{i,\text{last}}-Y_{i,\text{first}}\bigr),\qquad \text{s.e.}=\frac{\text{standard deviation of the changes}}{\sqrt n}.$$

- **Who counts:** only the $n$ politicians seen in both kinds of term. Those who lost, or served once, contribute nothing.
- **What would falsify it:** among politicians who can still run, a change from one term to the next as large as the one credited to the limit.
- **What it leaves in:** [luck that does not repeat](#luck-that-does-not-repeat). The repair is to subtract the change of politicians re-elected by the same kind of voters who can *still* run again.
- **A last term is not only a last term.** Experience, a party that still cares about its label and hopes of another office travel with it. A last-termer also faces no election *and* has survived one ([accountability and competence, separated](#accountability-and-competence-separated)).
- **Whom it is about:** officials who won re-election and then met a binding limit.
- **Another use of term limits:** in close races, seats whose member may not return leave only the party label to carry over ([personal and partisan advantage](#personal-and-partisan-advantage), [2.1](lessons/02-01-the-close-election-rd.md)).
- **Evidence:** [state legislators](#legislators-last-term-estimates), [US governors](#us-governors-term-limit-estimates). [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) turns to mayors and audits.
- **Trap:** "politician effects deal with selection." They remove only what is permanent about a politician.

*Lessons:* [3.1](lessons/03-01-term-limits-and-accountability-tested.md), [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [2.1](lessons/02-01-the-close-election-rd.md), [2.3](lessons/02-03-do-parties-matter.md), [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)

### Last-term effect

**What being barred from running again does to what an official does** ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)).

- **Estimand:** for officials barred from running again, what they do in that term, against what the *same* officials would have done in it with another election ahead. It is an [effect on the treated](../econometrics/reference.md#ate-att-and-atc).
- **Whom it is about:** officials who won re-election and then met a limit. In 2026, 37 of the 50 US states limit how long a governor may serve (Ballotpedia, read 22 December 2026). Virginia alone allows no second term in a row, so there every governor is barred from the next election from the first day.
- **What it is not:** the effect of having, adopting or abolishing a limit ([serving under a limit is not removing one](#serving-under-a-limit-is-not-removing-one)).
- **What theory signs:** [effort, not policy](#effort-is-signed-policy-is-not).
- **How it is estimated:** the [term-limit test](#term-limit-test).

*Lessons:* [3.1](lessons/03-01-term-limits-and-accountability-tested.md)

### Effort is signed, policy is not

**The accountability models say which way effort moves in a last term. They do not say which way policy moves** ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)).

- **Effort falls:** with no election ahead, the reward for costly effort is gone ([`political-economy` 4.1](../political-economy/lessons/04-01-elections-as-accountability.md)).
- **Policy can go either way:** a politician who no longer needs votes may shirk, or may stop [pandering](../political-economy/reference.md#pandering) ([`political-economy` 4.2](../political-economy/lessons/04-02-career-concerns-and-pandering.md)).
- **So** "spending rose in last terms" is neither good nor bad news by itself.
- **Use it when reading a study:** ask whether the outcome measures work (attendance, bills carried) or a stance (spending, taxes, votes left or right).
- **Trap:** calling every last-term change shirking.

*Lessons:* [3.1](lessons/03-01-term-limits-and-accountability-tested.md)

### Between and within politicians

**Two comparisons drawn from the same data, with opposite errors and sometimes opposite signs** ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)).

**Set-up.** A first-term outcome is a mean, plus a *type* that is permanent, plus *luck* drawn afresh each term. Both are normal and independent, with variances $\sigma^2_{\text{type}}$ and $\sigma^2_{\text{luck}}$ that sum to $\sigma^2$. Voters reward a *low* outcome, such as a tax rate: they re-elect whoever falls below a bar $z$ standard deviations above the mean. Let $\lambda=\varphi(z)/\Phi(z)$, the normal density over the cumulative probability, and let $\tau$ be the true last-term effect. The re-elected averaged $\lambda\sigma$ below the whole class.

| Comparison | What it estimates | What goes wrong |
|---|---|---|
| Last-termers against *all* first-termers | $\tau-\lambda\,\sigma^2_{\text{type}}/\sigma$ | [selection out of office](#selection-out-of-office) |
| Each politician against their own first term | $\tau+\lambda\,\sigma^2_{\text{luck}}/\sigma$ | [luck that does not repeat](#luck-that-does-not-repeat) |

- **If voters reward a *high* outcome,** both error terms change sign.
- **Without the normal model:** let $G$ be the re-elected's first-term average minus the whole class's, and $p$ the share of $G$ that is type. Then the first comparison gives $\tau+pG$ and the second $\tau-(1-p)G$. They are the two ends of a range that holds $\tau$, if nothing else changes between terms.
- **Accounting identity in any sample:** across $=$ within $+$ (survivors' first-term average $-$ everyone's first-term average). Invented Norrimund, attendance in percent: $+4=-3+7$.
- **Numbers (3.1 Example 2, invented):** $\sigma_{\text{type}}=0.8$, $\sigma_{\text{luck}}=0.6$, $z=0$, so $\lambda=0.798$. With a true effect of $0.3$ the first comparison gives $-0.211$ and the second $0.587$.
- **Trap:** averaging the two comparisons. That assumes $p=\tfrac12$.
- **Notation:** this $\lambda$ is not the reliability $\lambda$ of [1.3](lessons/01-03-measurement-before-identification.md).

*Lessons:* [3.1](lessons/03-01-term-limits-and-accountability-tested.md), [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)

### Selection out of office

**Last-termers are the politicians voters chose to keep, so they are not a fair sample of the class they entered with** ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)).

- **The error it puts into a comparison of groups:** $-\lambda\,\sigma^2_{\text{type}}/\sigma$ when voters reward a low outcome. Here $\sigma^2_{\text{type}}$ is the variance of what is permanent about a politician, $\sigma$ the standard deviation of the outcome, and $\lambda=\varphi(z)/\Phi(z)$ for a re-election bar $z$ standard deviations above the mean ([set-up](#between-and-within-politicians)).
- **Direction:** it makes last-termers look like whatever voters like, whatever a last term does.
- **Cure:** politician effects. Type is the same in both terms and cancels.
- **What the cure leaves:** [luck](#luck-that-does-not-repeat).
- **The general problem:** [selection into political treatment](#selection-into-political-treatment). Here the selectors are the voters.

*Lessons:* [3.1](lessons/03-01-term-limits-and-accountability-tested.md)

### Luck that does not repeat

**Voters re-elect after a lucky term, and the luck is gone the next term. So the last term looks worse, by the voters' standard, even if a last term changes nothing** ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)). It is regression to the mean.

- **Size:** each politician against their own first term estimates $\tau+\lambda\,\sigma^2_{\text{luck}}/\sigma$ when voters reward a low outcome. Here $\tau$ is the true effect, $\sigma^2_{\text{luck}}$ the variance of what is drawn afresh each term, $\sigma$ the standard deviation of the outcome, and $\lambda=\varphi(z)/\Phi(z)$ for a bar $z$ standard deviations above the mean.
- **Politician effects do not remove it,** because luck is not fixed. Past outcomes decide who is treated, which [strict exogeneity](../econometrics/reference.md#strict-exogeneity) rules out ([`econometrics` 4.1](../econometrics/lessons/04-01-panel-data-fixed-effects.md)).
- **A larger sample does not help.** It pins down the wrong number more tightly.
- **What exposes it:** politicians re-elected by the same kind of voters who can still run again. Their change shows how much a good first term fades by itself; subtract it.
- **In print:** Fouirnaies and Hall raise it about their own [legislators](#legislators-last-term-estimates).
- **The same thing in a law:** a rule that picks places after one bad year ([coverage selects on the outcome](#coverage-selects-on-the-outcome), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)).

*Lessons:* [3.1](lessons/03-01-term-limits-and-accountability-tested.md), [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

### Serving under a limit is not removing one

**A last-term estimate describes officials serving under a limit. It does not say what abolishing the limit would do** ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)).

- **A different treatment:** abolition would also change *who* serves, and for how long.
- **Reach:** only the members now in a last term are touched by the estimate. If they are a share $s$ of the assembly and the last-term effect is $\tau$, giving them another election ahead moves the assembly's average by $-s\tau$, not by $-\tau$.
- **Last terms remain without a limit:** members still retire.
- **Elsewhere:** the estimate comes from the places studied, where rewards for effort may differ.
- **What the authors say:** Fouirnaies and Hall state that their estimates do not show what limits do to a legislature's total work.
- **Not this subject:** rulers who scrap a limit to stay on ([`comparative-politics` 4.7](../comparative-politics/lessons/04-07-backsliding-by-elected-incumbents.md)).

*Lessons:* [3.1](lessons/03-01-term-limits-and-accountability-tested.md)

### Accountability and competence, separated

**Compare a one-term rule with a two-term rule, and you can vary the election ahead and the election survived one at a time** ([3.1](lessons/03-01-term-limits-and-accountability-tested.md); design of Alt, Bueno de Mesquita and Rose, 2011).

**Set-up.** Governors under a one-term rule spend $\mu$ on average. Being able to run again adds $a$. Second-term governors differ from first-term ones by $s$, because of who survives an election, and by $e$, because of experience.

| Average spending | First term | Second term |
|---|---|---|
| One-term rule | $\mu$ (may not run) | none |
| Two-term rule | $\mu+a$ (may run) | $\mu+s+e$ (may not run) |

- **Accountability,** $a$: first terms under the two-term rule minus first terms under the one-term rule. Same term, different prospects.
- **"Competence,"** $s+e$: second terms under the two-term rule minus terms under the one-term rule. Same prospects, different terms.
- **Identifying assumption:** apart from the rule the two sets of states would spend alike ($\mu$ is the same), nothing else that moves budgets changed with the rule, and the rule does not change who runs in the first place.
- **Inside two-term states alone,** second terms minus first terms give $s+e-a$. The two effects can cancel.
- **What it cannot do:** split $s$ from $e$. The authors say so.
- **What would falsify it:** a change in who runs for governor when the rule changes.
- **Whom it is about:** the 14 states that moved from one term to two.
- **The model behind it:** [sanctioning and selection](../political-economy/reference.md#sanctioning-and-selection) ([`political-economy` 4.1](../political-economy/lessons/04-01-elections-as-accountability.md)), where "competence" covers selection only.
- **Estimates:** [US governors](#us-governors-term-limit-estimates).
- **Trap:** reading a second-minus-first gap near zero as "voters have no hold on governors".

*Lessons:* [3.1](lessons/03-01-term-limits-and-accountability-tested.md)

### Diff-in-diff on an electoral reform

**Take the change in an outcome where the rule changed, subtract the change over the same years where it did not, and credit the rule with the rest** ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)). The method is [`econometrics`'](../econometrics/reference.md#difference-in-differences) ([`econometrics` 4.3](../econometrics/lessons/04-03-difference-in-differences.md)).

- **Estimand:** the effect of the new rule on policy, in the places that adopted it, when they did.
- **Comparison:** reforming places (group 1) against non-reforming ones (group 0), before and after.
- **Identifying assumption:** without the reform, average outcomes in the two groups would have [moved in parallel](../econometrics/reference.md#parallel-trends). In words: whatever made these places reform was not also changing their policy.
- **Estimator:** with $\bar Y$ the group average of the outcome,

$$\hat\tau=(\bar Y_{1,\text{post}}-\bar Y_{1,\text{pre}})-(\bar Y_{0,\text{post}}-\bar Y_{0,\text{pre}}).$$

- **What it forgives:** reformers may *be* different. They may not have been *moving* differently.
- **What would falsify it:** gaps already moving before the rule changed (an [event study](../econometrics/reference.md#event-study) draws them), or an "effect" of [reforms that were defeated](#failed-reform-placebo).
- **How it goes wrong here:** [endogenous electoral reform](#endogenous-electoral-reform).
- **If the reform hits a whole country at once:** [compare by exposure](#exposure-design-for-national-reforms). **If one country reforms:** [synthetic control](#one-reforming-country). **If places reform at many dates:** [staggered reform](#staggered-political-reform).
- **Trap:** a flat pre-period does not prove parallel trends. It rules out only the drift it [could have caught](../econometrics/reference.md#minimum-detectable-violation).

*Lessons:* [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)

### Endogenous electoral reform

**A rule changed by the people it will elect, because of something that was already changing** ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)).

**Result.** Let $v$ be the strength of a rising party in points of the vote, worth $\beta$ to the outcome per point, with everything else parallel. Let $\Delta v_1$ and $\Delta v_0$ be its growth where the rule changed and where it did not, growth that would have come without the reform. Then difference-in-differences has mean

$$E[\hat\tau]=\tau+\beta(\Delta v_1-\Delta v_0),$$

with $\tau$ the reform's effect.

- **In words:** if the old parties change the rule *because* a challenger is growing, the estimate also picks up the challenger's growth.
- **Direction:** the sign of $\beta$, when the challenger grows faster among the reformers.
- **Why expect it:** the [seat-maximizing view of reform](../political-institutions/reference.md#seat-maximizing-view-of-reform) ([`political-institutions` 2.4](../political-institutions/lessons/02-04-districts-and-electoral-reform.md)). Parties rewrite rules when they expect to gain, or to lose less.
- **How it looks in an event study:** the gap was already widening before the reform, and goes on at the same speed (3.2 Example 2: a reform that does nothing shows $+5$).
- **Controlling for the rival's share is not a safe repair.** A real reform may change that share too, and then the control [deletes part of the effect](#confounder-and-mediator-at-once). Among the Swiss cantons the left's seats rose by 6.6 points (2.4) after the switch.
- **What helps:** ask [who changed the rule](#who-changed-the-rule); look for [imposed](#reform-imposed-from-outside) and [defeated](#failed-reform-placebo) reforms; get the challenger's vote *before* each reform.
- **Many adoption dates do not remove it** ([adoption follows seat interests](#adoption-follows-seat-interests), [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)).

*Lessons:* [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md), [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)

### Who changed the rule?

**Sort reforms by who chose them and what that chooser stood to gain in seats** ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)). It is the question [who chose the treatment](#who-chose-the-treatment), put to electoral rules.

| Chooser | Stake in seats |
|---|---|
| A majority that expects to gain | largest |
| Voters, by popular initiative | smaller |
| [An outsider](#reform-imposed-from-outside), such as a court or a central government | none of its own |
| A rule about something else, such as a [population count](#population-threshold-design) or a shortage of machines | none |

- **How to use it:** [parallel trends](../econometrics/reference.md#parallel-trends) gets easier to believe down the table. It is never automatic: why *these* places?
- **Cases:** eleven Swiss cantons by popular initiative and Ticino by the federal government ([Swiss cantons](#proportional-rule-and-spending)); Chile's ballot law, which Baland and Robinson think was probably President Ibáñez's gamble to upset the existing balance ([secret ballot](#secret-ballot-reform-estimates)); [Brazil's voting machines](#electronic-voting-in-brazil).
- **Two answers in [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md):** male voters and legislators chose the dates of women's suffrage; Congress chose the [coverage formula](#coverage-formula).

*Lessons:* [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

### Reform imposed from outside

**A new rule ordered by someone with no seat at stake** ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)).

- **What it buys:** the local parties' hopes and fears did not pick the reform, which removes the usual form of [endogenous reform](#endogenous-electoral-reform).
- **What it does not buy:** randomness. Outsiders step in somewhere for a reason, such as a crisis or fast growth.
- **The real case:** after violence in 1890 the Swiss federal government imposed proportional rule on Ticino, the only one of the 23 switching cantons that did not choose it.
- **Whom the estimate is about:** the places the outsider picked ([imposed and chosen reforms compared](#imposed-and-chosen-reforms-compared)).
- **Trap:** "a court decided, so the places are as good as random."

*Lessons:* [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)

### Exposure design for national reforms

**When everyone is treated on one day, compare places by how hard the reform bites** ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)).

- **Estimand:** how much more the outcome changed per unit of exposure.
- **Exposure:** measured before the reform. In Chile, resident estate workers (*inquilinos*) per registered voter.
- **Comparison:** changes in more exposed places against changes in less exposed ones.
- **Identifying assumption:** without the reform, both would have moved alike.
- **Estimator:** the coefficient on exposure times "after", with place and period effects, or province-by-period effects.
- **What would falsify it:** exposure that already predicts changes before the reform.
- **Whom it is about:** differences *between places*. It is silent on what moved them all ([not the national effect](#exposure-estimate-is-not-the-national-effect)).
- **Also used by:** the study of [poor relief after 1894](#english-franchise-spending-studies), with inequality as the exposure ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)); [shift-share exposure](#shift-share-exposure) is a relative.
- **Trap:** "a nationwide reform has no control group, so nothing can be learned." It has degrees of exposure.

*Lessons:* [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)

### Exposure estimate is not the national effect

**A comparison of more with less exposed places cannot say what moved all of them** ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)).

**Chile, 1957 to 1965** (Baland and Robinson 2008). The right's average vote share:

| Municipalities with | 1957 | 1965 | Change |
|---|---|---|---|
| few *inquilinos* | 0.321 | 0.159 | $-0.162$ |
| many *inquilinos* | 0.491 | 0.188 | $-0.303$ |

- **The estimate:** $-0.303-(-0.162)=-0.141$. The right lost 14 points *more* where they were many.
- **The wrong reading:** "the secret ballot cost the right 14 points."
- **How much the design can account for:** at mean exposure, $0.435\times0.165=7.2$ of the 23.3 points lost on average, or 31 percent (19 to 42 over the 95 percent interval). Even that holds only if places with no *inquilinos* were untouched by the reform.
- **The rest** happened everywhere, and this design cannot say why.
- **The general form:** with a coefficient $\delta$ per unit of exposure and mean exposure $\bar x$, the design accounts for $\delta\bar x$ of the average change, if zero exposure means zero effect.

*Lessons:* [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)

### Triple difference

**The difference-in-differences where the rule changed, minus the same contrast for places the reform left out** ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)).

- **Why:** exempt places in a reforming state, set against similar places elsewhere, show what *else* was happening in that state.
- **Two uses:** as a test of [parallel trends](../econometrics/reference.md#parallel-trends) and, subtracted, as a correction.
- **Identifying assumption:** the other shock hit exempt and covered places alike, and the reform did not spill over onto the exempt ones.
- **What would falsify it:** signs that the shock was special to covered places.
- **As a difference in slopes ([3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)):** when places differ in degree and not in kind, compare how the outcome's *slope* on exposure changed. Let $b_c$ be county $c$'s exposure, $L_s=1$ in states $s$ whose rule changed and $P_t=1$ after the change. In

$$Y_{cst}=a_c+d_{st}+\gamma\,P_tb_c+\delta\,L_sP_tb_c+\varepsilon_{cst},$$

$\delta$ is the change in the slope of $Y$ on $b_c$ in the changed states, minus that change elsewhere. The state-by-year effects $d_{st}$ let whole states drift apart, as long as the *tilt* toward some counties would have changed alike.
- **What it then measures:** [who got it, not how much](#who-got-it-against-how-much). It is a gap between gaps, not a comparison with a place of the same exposure elsewhere.
- **What biases it:** a second cause that changes the tilt in one group of states. A shock that hits all counties of a state alike does not.

*Lessons:* [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md), [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)

### Failed-reform placebo

**Reforms that were proposed and defeated should show no "effect"** ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)).

- **What it tests:** if demand for change drives both the reform and policy, defeated attempts should be followed by the same change in policy.
- **In the Swiss cantons:** failed attempts were not followed by more education or welfare spending. In log points, after failed initiatives education moved by $-0.053$ (0.059) and welfare by $-0.091$ (0.125); after failed petitions, by $0.035$ (0.046) and $-0.087$ (0.037) (Funk and Gathmann 2013, early version, Table 5).
- **What the other side can say:** the *threat* of reform already changes behaviour. Timing would tell. A threat opens the gap when the switch is proposed and closes it after the defeat; a growing rival opens it in step with the rival's vote, whatever the date of the proposal.
- **Trap:** subtracting the placebo gap whole. That assumes whatever drove it grew equally in both groups.

*Lessons:* [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [3.4](lessons/03-04-political-budget-cycles-estimated.md)

### One reforming country

**With a single reformer, build its comparison from a weighted average of countries that did not reform** ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)). The method, the [synthetic control](../econometrics/reference.md#synthetic-control), is [`econometrics` 4.6](../econometrics/lessons/04-06-synthetic-control.md)'s.

- **Estimand:** the gap between the reformer and its weighted donors after the reform.
- **Identifying assumption:** the weights that matched it before would have matched it after. In words: it had no reason of its own to diverge.
- **Inference:** treat each donor as if it had reformed, and rank the ratios of post-reform to pre-reform error. With $J$ donors the smallest possible p-value is

$$\frac{1}{J+1},$$

[fixed before any data are seen](../econometrics/reference.md#discreteness-floors-on-p-values). Reaching 0.05 takes 19 donors.
- **What the rank says:** that the gap is unusual. Not why the country reformed. A crisis that only the reformer had produces the same rank, and more donors do not help.
- **Whom it is about:** that country.

*Lessons:* [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)

### Imposed and chosen reforms compared

**One reform, two estimates: one from places that chose it, one from places that had it imposed. A gap between them has two readings** ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)).

- **Bias:** the challenger was growing faster where parties chose the reform. If a point of the challenger's vote is worth $\beta$ to the outcome, and the effect is the same everywhere, a gap of $g$ between the estimates means extra growth of $g/\beta$ points.
- **Different effects:** parties adopt a reform where it will change most. Then both numbers may be right, each for its own places.
- **What would tell them apart:** the challenger's vote before and after the reform in both sets of places; gaps to the comparison group that were already opening; defeated reforms in places like the choosers.
- **Trap:** calling the imposed estimate *the* effect because the outsider was neutral.

*Lessons:* [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)

### Staggered political reform

**One reform, many places, many starting dates** ([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)). Voter-ID laws, recall elections, direct primaries, campaign-finance limits and civil-service laws spread across US states this way; proportional rule spread across Swiss cantons.

- **Estimand:** the average effect of having the law, over the state-years that have it. There is a separate effect for each adoption date in each year, and "the effect" is a weighted average of them. Ask whose.
- **Comparison:** each group of adopters against places *not yet* treated, or never treated, over the same years.
- **Identifying assumption:** without the law, each group of adopters would have moved in parallel with the places not yet treated, and nobody reacts to the law before having it. In words: a place's adoption date tells you nothing about where its outcome was heading.
- **Estimator:** for the group adopting at date $a$, its effect in year $t$ is its change from year $a-1$ to $t$, minus the same change among places untreated in $t$. Then average with stated weights (Callaway and Sant'Anna, 2021; Sun and Abraham, 2021). Borusyak, Jaravel and Spiess (2024) instead impute each treated place's missing outcome from untreated data. The estimators are [`econometrics` 4.5](../econometrics/lessons/04-05-staggered-adoption-modern-did.md)'s.
- **The old way:** the two-way regression, with an effect for every place and every year, also uses late adopters against early ones ([which way it errs](#which-way-the-two-way-coefficient-errs)). Where effects are the same across groups and over time, it was fine.
- **What no estimator repairs:** [adoption that follows seats](#adoption-follows-seat-interests), [copied adoption](#copied-adoption), [bundled laws](#bundled-reform), [an unclear date](#which-date-is-the-treatment-date).
- **What would falsify it:** effects "before" adoption, or a change among the not-yet-treated that coincides with a neighbour's law.
- **Whom it is about:** adopters, weighted by how long they are observed, so early adopters count most.
- **Vocabulary:** "treated" means "has the law", not "obeys it".
- **Trap:** an election is not a reform of this kind. It switches off and comes back ([recurring treatment](#recurring-treatment)).

*Lessons:* [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md), [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [3.4](lessons/03-04-political-budget-cycles-estimated.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

### Which way the two-way coefficient errs

**Effects that grow after adoption make the old regression too small; effects that fade make it too large** ([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)). The first statement below is exact. The second needs conditions.

- **The forbidden comparison,** late adopters against early ones who already have the law, estimates exactly

$$\text{the late adopters' effect}\;-\;\text{the change in the early adopters' effect}.$$

- **The whole coefficient** errs the same way if all groups follow one path of effects, *except* under a lopsided calendar (few early adopters, most places near the very end). If paths differ between groups, neither direction is guaranteed.
- **Two sets of weights, never to be mixed up.** As an average of two-group *comparisons*, the coefficient has positive weights that sum to one ([Goodman-Bacon decomposition](../econometrics/reference.md#goodman-bacon-decomposition)). As an average of *effects*, some state-years, typically an early adopter's latest, can get a [negative weight](../econometrics/reference.md#negative-weights-under-staggered-adoption).

| 3.3 Example 1 (invented; adoption in periods 2 and 4 of four, one province never) | True average | Two-way coefficient |
|---|---|---|
| Growing effects 2, 3, 4 | 2.75 | 2.1 |
| Fading effects 4, 3, 2 | 3.25 | 3.9 |

- **Which is normal?** Moving effects are. Candidates suited to an open primary take several elections to appear, so that effect grows. A party hurt by a rule finds a way around it, so that effect fades.
- **Used in [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md):** suffrage's effects build as women's turnout climbs, and a null from this regression does not settle the matter.
- **Repair:** clean comparisons only ([staggered political reform](#staggered-political-reform)).
- **Trap:** taking an insignificant re-estimate as proof of negative weights. See how far the *estimate* moved.

*Lessons:* [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

### No untreated left

**Once every place has adopted, later effects cannot be estimated without a further assumption** ([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)).

- **Why:** the comparison needs places that show what would have happened without the law. After the last adoption there are none.
- **True of every estimator.** Software that prints a number for those years has added an assumption, whatever it says.
- **Case:** after the 19th Amendment (ratified 18 August 1920) no US state was without women's suffrage, so in data running to 1930 late adopters are compared with early ones ([3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)).

*Lessons:* [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

### Adoption follows seat interests

**Places adopt a rule when it suits those in office, so the outcome may already have been moving** ([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)).

- **What it breaks:** parallel trends. A comparison with later adopters credits the law with whatever drove its adoption.
- **The warning case:** partisan competition rose *before* US states adopted civil-service laws ([`political-institutions` 6.1](../political-institutions/lessons/06-01-bureaucracy-merit-and-patronage.md)).
- **No staggered estimator repairs it.** A clean event study may *reveal* it, as movement before adoption. Revealing is not repairing.
- **Same worry with one date:** [endogenous electoral reform](#endogenous-electoral-reform) ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)), which has the bias formula. Why parties act: the [seat-maximizing view](../political-institutions/reference.md#seat-maximizing-view-of-reform).

*Lessons:* [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)

### Copied adoption

**Places without the law imitate places that have it, so the control group is partly treated** ([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)). It is a breach of [SUTVA](../econometrics/reference.md#sutva), and one form of [diffusion as interference](#diffusion-as-interference) ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)).

- **What it does (3.3 Example 2, invented).** The true effect is 4 in every period with the law. A province that has not adopted copies half of it one period early. The early adopter's estimate that period, against two provinces not yet treated, falls to 3. The copier's own estimate, from the period before its law, is 2, because its baseline already contains the copying. And its gap before adoption looks like a failed pre-trend test.
- **A clean estimator does not see it.** It can drop places that have a law, not places that imitate one.
- **Repairs:** date the treatment from the first imitation; or use a holdout too far away to copy, and argue why it is still comparable.
- **Its rival, a common shock:** one shock that hits every place also bunches adoption dates, with no copying at all ([diffusion against common shocks](../comparative-politics/reference.md#diffusion-vs-common-shocks), [Galton's problem](../comparative-politics/reference.md#galtons-problem)). A map of adoption cannot tell the two apart. What can: an outcome that moves when a *neighbour's* law starts, in places the shock missed.
- **Trap:** "I used a modern estimator, so my control group is clean."

*Lessons:* [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md), [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)

### Bundled reform

**One act changes several rules at once, so the estimate belongs to the act** ([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)).

- **Example:** one election act changes ID, registration and early voting together.
- **What to write:** "the act changed turnout by ...", never "the ID rule changed turnout by ...".
- **Its cousin at a cutoff:** the [compound treatment](#compound-treatment) of [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md), where several rules switch at one number.
- **Repair:** none from the choice of estimator. The estimand *is* the act.

*Lessons:* [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)

### Which date is the treatment date

**Passed, in force, first used, or suspended by a court: pick one and defend it** ([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)).

- **If people act early,** the year before the law is in force is already changed. In a 3.5 Flashback (invented Olumbrel) governments rush to hire once a merit law is passed. Dated from its coming into force the law seems to cut hiring by 12 and 10 per 10,000 residents; dated from its passing, with only provinces that have passed nothing as controls, by 6 and 6.
- **But check the story.** If the jump came first and caused the law, the year before force is the right start. *When* the outcome moved tells the two apart.
- **A real tangle:** North Carolina's strict photo-ID law was in force for the 2016 primary and suspended for the 2016 and 2018 general elections ([voter-ID estimates](#voter-id-turnout-estimates)). A wrong first year for Arizona was one of the errors found in an earlier study.

*Lessons:* [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md), [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)

### Average effect and affected minority

**A change confined to a few people barely moves an average over everyone** ([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)).

**Result.** Suppose a law changes the turnout of registered voters who have ID by $m$ points, and that of the share $q$ who lack it by $m+g$. Overall turnout changes by

$$(1-q)\,m+q\,(m+g)=m+qg .$$

- **What each design sees:** a comparison of the two groups estimates $g$. It cannot tell you $m$, because whatever moves both groups alike drops out. A national average estimates $m+qg$. It says little about $g$.
- **How little:** $g$ cannot exceed 100 points. With $q=0.03$ and $m=0$, no deterrent, however severe, moves the average by more than 3 points.
- **So two studies can both be right:** one finds no large change in the average, the other a gap among the few.
- **Trap:** "no detectable effect on turnout, so nobody was kept from voting."
- **Trap:** quoting the gap $g$ as the law's effect on turnout.

*Lessons:* [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)

### Kinds of replication

**Three different ways of trying a finding again: rerun the same work, redo it with other choices, or bring new data** ([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)).

| Kind | What changes | The question |
|---|---|---|
| Reproduce | nothing: same data, same code | same numbers? |
| Robust | other reasonable choices, same data | same conclusion? |
| Replicate | new data, fresh or existing but unused by the original | same finding? |

- **Many papers say "replication" for all three.** Ask which.
- **Assumption of any re-test:** it differs from the original only in the respect being tested. If the second study also changed the letter it sent, a different answer has two explanations.
- **What each can catch:** [failure and its test](#failure-and-its-test). None of the three catches a bad comparison ([what re-testing cannot show](#what-re-testing-cannot-show)).
- **In [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md):** the [re-estimation of forty-nine panel studies](#reanalysis-of-panel-studies) and the re-analysis of the first [voter-ID study](#voter-id-turnout-estimates) are both of the second kind, on the same data.
- **Rates found in 2026:** [robustness and replication rates](#robustness-and-replication-rates-2026).
- **The crisis itself:** [replication crisis](../philosophy-of-science/reference.md#replication-crisis) ([`philosophy-of-science` 3.3](../philosophy-of-science/lessons/03-03-replication-error-statistics-and-severe-testing.md)).

*Lessons:* [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md), [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)

### Budget-cycle test

**Compare a place's budget in its election year with its other years, and check whether places that did not vote that year moved as well** ([3.4](lessons/03-04-political-budget-cycles-estimated.md)).

- **Estimand:** what a government spends, or borrows, in an election period, minus what it would have spent or borrowed then with no election near. Say two things more: the *total* or the [*composition*](#total-against-composition), and against a normal year or against the year after.
- **Comparison:** places voting this year against places not voting this year, each from its own usual level.
- **Identifying assumption:** without the election, places voting this year would have changed as the others did, and nobody chose the date because of the budget or the economy. In words: the calendar tells you who votes this year, and nothing else about the year.
- **Estimator:** the coefficient on "votes this year", with an effect for every place and every year. Add an indicator for "voted last year" ([why](#year-after-contamination)).
- **What would falsify it:** the same movement in years with no election near, or in items no voter could notice.
- **Whom it is about:** governments in the sample that hold contested elections on dates we know.

**Three theories, three fingerprints** ([`political-economy` 4.6](../political-economy/lessons/04-06-political-budget-cycles.md); [political budget cycles](../political-economy/reference.md#political-budget-cycles)):

| Theory | Fingerprint |
|---|---|
| [Voters can be fooled](../political-economy/reference.md#opportunistic-cycles) | a boom before the vote, whoever governs |
| [Governments signal competence](../political-economy/reference.md#competence-signaling) | visible items move before the vote, most where voters cannot see the cost |
| [Parties want different things](../political-economy/reference.md#rational-partisan-cycles) | movement *after* the vote, in the winner's direction |

- **A visible rise before the vote** does not separate the first two.
- **Evidence:** [new and old democracies](#new-and-old-democracies-cycle-estimates), [Russian regions](#monthly-budget-cycles-in-russian-regions).
- **Trap:** a change in a balance is not a motive.

*Lessons:* [3.4](lessons/03-04-political-budget-cycles-estimated.md)

### Recurring treatment

**A treatment that switches on, off and on again for the same unit, as an election year does** ([3.4](lessons/03-04-political-budget-cycles-estimated.md)).

- **Not staggered adoption.** A reform is adopted and stays ([staggered political reform](#staggered-political-reform)). Repairs that look for places *not yet* treated do not carry over as they stand.
- **Its own problem:** last year's treated town is this year's comparison ([year-after contamination](#year-after-contamination)).
- **How common:** of the 49 panel studies re-estimated by Chiu and coauthors, 27 had a treatment that switches on and off ([reanalysis](#reanalysis-of-panel-studies)).

*Lessons:* [3.4](lessons/03-04-political-budget-cycles-estimated.md), [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)

### Total against composition

**The sum spent, or the balance, against what the money is spent on** ([3.4](lessons/03-04-political-budget-cycles-estimated.md)).

- **Why it matters:** a government can shift money toward what voters see, cut what they do not, and leave the total alone. That is a cycle with a flat balance.
- **Arithmetic:** if an item with share $w$ of spending rises by $x$ percent and the total is unchanged, the rest falls by $wx/(1-w)$ percent.
- **Evidence:** in Colombian municipalities, spending targeted at voters rises before elections while other spending contracts (Drazen and Eslava, 2010; abstract).
- **Elsewhere in the module:** proportional rule is predicted to move the mix and not the total ([Swiss cantons](#proportional-rule-and-spending)); [who got it against how much](#who-got-it-against-how-much) is the same distinction between recipients.
- **Trap:** evidence about the total does not support a sentence about *any* cycle.

*Lessons:* [3.4](lessons/03-04-political-budget-cycles-estimated.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

### Year effects absorb a national election

**If every place votes in the same years, "election year" is a sum of year dummies, and its coefficient cannot be estimated** ([3.4](lessons/03-04-political-budget-cycles-estimated.md)).

- **In words:** the election's effect cannot be told from anything else that happened that year.
- **Dropping the year effects does not solve this.** It hides it, by crediting the election with the whole year.
- **Case:** every seat in the US House is contested on the same November day, every second year, so no comparison of districts can show what an election year does to federal spending.
- **Cure:** places that vote at different times ([staggered local calendars](#staggered-local-calendars)).

*Lessons:* [3.4](lessons/03-04-political-budget-cycles-estimated.md)

### Year-after contamination

**A place that voted last year may be paying the bill now, so it is a poor comparison for a place voting now** ([3.4](lessons/03-04-political-budget-cycles-estimated.md)).

**Result.** An election adds $c$ to spending in its own year and $a$ in the year after. Two towns each vote once, a year apart. With an effect for each town and each year, the estimate is

$$\hat\beta=c-\frac a2 .$$

- **Direction:** if the town that has voted is now cutting back ($a<0$), the cycle looks larger than it is.
- **With more places** the weight changes, not the logic. If last year's voters are a share $q$ of the comparison group and everyone else is having a normal year, voters minus non-voters gives $c-qa$.
- **Repair:** add an indicator for "voted last year".
- **Which number is "the cycle"?** With $c=3$ and $a=-2$: 3 against a normal year; 5 from the top to the bottom; the uncorrected 4 is neither. Over the whole cycle the vote adds $c+a$.
- **Trap:** "year effects take care of timing." They remove only what the places share. A neighbour's hangover is not shared.

*Lessons:* [3.4](lessons/03-04-political-budget-cycles-estimated.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

### Staggered local calendars

**Towns or regions that vote in different years under one national economy** ([3.4](lessons/03-04-political-budget-cycles-estimated.md)).

- **What they buy:** a comparison within the same year. National shocks drop out, and the [election can be told from the year](#year-effects-absorb-a-national-election).
- **What they do not cure:** [year-after contamination](#year-after-contamination).
- **The price:** the answer is about local budgets, which often have little room to borrow.
- **Not to be confused with** staggered *adoption* ([recurring treatment](#recurring-treatment)).

*Lessons:* [3.4](lessons/03-04-political-budget-cycles-estimated.md)

### Endogenous election dates

**Dates a government can choose, and may choose when times are good** ([3.4](lessons/03-04-political-budget-cycles-estimated.md)).

- **What goes wrong:** good times bring in revenue, so an election year differs for reasons that are not the election.
- **Repair:** dates fixed by law, or only elections held on schedule.
- **In the data:** in new democracies the election-year effect on the balance is $-0.839$ (0.325) percent of GDP for elections held on schedule and $-0.931$ (0.468) for the others ([Brender and Drazen](#new-and-old-democracies-cycle-estimates)).
- **The general question:** [who chose the treatment](#who-chose-the-treatment).

*Lessons:* [3.4](lessons/03-04-political-budget-cycles-estimated.md)

### Short cycle in annual data

**A boom before the vote and a bust after it can fall in the same calendar year and cancel** ([3.4](lessons/03-04-political-budget-cycles-estimated.md)).

**Result.** A region spends $b$ extra in each of the two months ending with the election and $b$ less in each of the two months after. The election is at the end of month $m$ of the calendar year. That year's total changes by

$$b\,\bigl[\min(m,2)-\min(12-m,2)\bigr],$$

which is $+2b$ for December, $+b$ for November, $0$ for February to October and $-b$ for January.

- **In real data:** Brender and Drazen find $-0.546$ (0.167) percent of GDP for votes in the second half of the year and $-0.162$ (0.165) for votes in the first half. The gap has the expected sign, though it is not itself clearly significant.
- **What to conclude from a small annual estimate:** it need not conflict with a large monthly one, and it does not prove that one is hidden there. A weak cycle gives a small number too. Only monthly data, or annual data split by when in the year the vote falls, can tell.
- **Trap:** treating the annual figure as the monthly one divided by twelve. The lean months cancel the boom.

*Lessons:* [3.4](lessons/03-04-political-budget-cycles-estimated.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

### Difference between two estimates

**To say that two groups differ, test the gap between their estimates, not whether each one is significant** ([3.4](lessons/03-04-political-budget-cycles-estimated.md)).

For independent estimates $\hat\beta_1$ and $\hat\beta_2$ with standard errors $s_1$ and $s_2$,

$$z=\frac{\hat\beta_1-\hat\beta_2}{\sqrt{s_1^2+s_2^2}} .$$

- **When they are independent:** the groups share no units. If they do, the covariance is needed too.
- **Read it:** beyond 1.96 in size, the gap is distinguishable from zero at the 5 percent level.
- **Trap:** "one is significant and the other is not, so they differ." Two estimates can fall on either side of the line and be statistically indistinguishable.
- **Trap:** adding the standard errors instead of their squares.

*Lessons:* [3.4](lessons/03-04-political-budget-cycles-estimated.md)

### Decisive voter, not median citizen

**The model's variable is mean income over the income of the middle *voter*. She is the middle citizen only if everyone votes** ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)).

- **Two populations, one ratio.** Write $\bar y$ for mean earnings before any tax over *all* adults, voting or not, since everyone pays and receives. Write $y_v$ for the earnings of the voter in the middle, when those who *vote* are ranked by earnings. The ratio is $\rho=\bar y/y_v$.
- **What an extension of the vote moves:** $y_v$. The mean stays where it was.
- **What does not enter:** the number of voters, the poverty of the voters added, or inequality as such.
- **Whose votes:** votes cast, not rights. If the newly entitled stay home, $y_v$ barely moves ([right, registration and vote cast](#right-registration-and-vote-cast); [turnout-weighted median](../political-economy/reference.md#turnout-weighted-median)).
- **Trap:** using the median citizen at every stage, which hides the reform.
- **Trap:** using the mean of the voters instead of the mean of everyone.
- **Notation:** $\rho$ is a ratio here, not a correlation.

*Lessons:* [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [4.1](lessons/04-01-turnout-field-experiments.md)

### Franchise extension test

**Extend the vote down the income ladder and you change who is in the middle of the voters, while the ladder itself stays put** ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)). It is a sharper test of the [Meltzer–Richard model](../political-economy/reference.md#meltzer-richard-model) ([`political-economy` 5.3](../political-economy/lessons/05-03-the-meltzer-richard-model.md)) than comparing countries.

**The prediction.** A tax takes the same share of everyone's earnings and pays it back in equal amounts. With $\rho=\bar y/y_v$, mean earnings over the [decisive voter's](#decisive-voter-not-median-citizen), the chosen rate is

$$t^*=\frac{\rho-1}{2\rho-1}\ \text{ if }\rho>1,\qquad t^*=0\ \text{ otherwise.}$$

- **Estimand:** the effect on taxes and transfers of extending the vote down the income ladder.
- **Comparison:** places where a rule kept out many poor adults against places where it kept out few, before and after it fell.
- **Identifying assumption:** without the extension, spending in the two kinds of place would have moved in parallel. In words: nothing else that helps the poor arrived in the same places at the same time.
- **What the model predicts:** [no change](#no-response-until-below-the-mean) until the decisive voter falls below the mean; from there on, the poorer she is, the higher the tax; and, on a condition, [a larger response in more unequal places](#interaction-as-a-prediction).
- **Which extensions qualify:** property, literacy and poll-tax rules, because they sort people by income or something close to it. A [group defined otherwise](#enfranchisement-of-a-group) is [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)'s subject.
- **Two cautions:** in the US South, literacy tests and poll taxes also kept Black citizens from voting. And a right to vote is not a vote cast.
- **What would falsify it:** the decisive voter falls well below the mean, votes, is not blocked, and taxes and transfers stay put.
- **Whom it is about:** places whose rules fell, when they fell.
- **Not tested here:** *why* rulers extend the vote ([`institutions-and-development` 2.1](../institutions-and-development/lessons/02-01-the-elite-the-citizens-and-the-revolution-constraint.md), [`comparative-politics` 4.3](../comparative-politics/lessons/04-03-structural-paths-classes-and-democracy.md)). But a [vote conceded to calm unrest](../institutions-and-development/reference.md#franchise-as-commitment) arrives with the unrest, which may move spending by itself.
- **Example (invented Tasquorel):** earnings 30, 12, 8, 6, 4, 2 and 1, mean 9. When the three richest vote, the decisive voter earns 12 and the tax is 0. When all vote, she earns 6, so $\rho=3/2$ and the tax is $1/4$.
- **Trap:** "more voters, more spending." The model says where on the ladder the new middle voter stands.

*Lessons:* [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

### No response until below the mean

**While the decisive voter still earns more than the mean, extending the vote changes nothing in the model** ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)).

- **Why:** $t^*=0$ whenever $\rho=\bar y/y_v\le1$, where $\bar y$ is mean earnings and $y_v$ the decisive voter's. She would pay in more than she got back.
- **What follows for a study:** an extension that leaves her above the mean cannot test the model, whatever it finds.
- **A null there is not support either.** Other accounts predict no change too.
- **How long the flat stretch can be:** let a share $x$ of adults earn more than $x^{-1/2}$, so that the mean is 2, and let the richest share $v$ vote. Then $\rho=\sqrt{2v}$, and the tax stays at zero until half of all adults have the vote.
- **Ask first:** where did the old decisive voter stand, and where does the new one?

*Lessons:* [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)

### Interaction as a prediction

**A test of whether an extension does *more* in some places, here more unequal ones, instead of what it does on average** ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)).

- **The prediction and its condition:** if the old decisive voter was *above* the mean, the response is larger where the new one is further below it, as in more unequal places. Then the whole response is the new rate.
- **If the old one was already below the mean,** more inequality can mean a *smaller* response, because $t^*=(\rho-1)/(2\rho-1)$ flattens toward ½ as $\rho$, mean earnings over the decisive voter's, grows.

| Ladder of earnings (mean 9 in both) | Richest three vote | All seven vote | Response |
|---|---|---|---|
| 30, 12, 8, 6, 4, 2, 1 | 0 | $1/4$ | $0.25$ |
| 46, 5, 4, 3, 2, 2, 1 (more unequal) | $4/13$ | $2/5$ | $0.09$ |

- **What the estimate is:** a gap between two kinds of place, never the reform's whole effect ([exposure is not the national effect](#exposure-estimate-is-not-the-national-effect)).
- **Used where** no place was left unreformed, as in [England and Wales after 1894](#english-franchise-spending-studies).

*Lessons:* [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)

### Is it the model's redistribution?

**Three questions to put to any study before counting a rise in spending as Meltzer and Richard's tax and transfer** ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)).

1. Who pays, in proportion to what? (In the model: everyone, in proportion to earnings.)
2. Who receives: everyone equally, or a group? (In the model: equal amounts.)
3. Does spending follow the decisive voter's *relative* income, or just the number of voters? (In the model: her relative income.)

- **Why they matter:** [several rivals](#rivals-to-the-median-voter-account) predict a rise in welfare spending too. A reduced form is not a mechanism.

*Lessons:* [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

### True within, false across

**The model can hold in every country while the correlation across countries has the wrong sign, if who votes differs with inequality** ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)).

**Three invented countries,** seven citizens each, mean earnings 9. The model holds in each.

| | Who votes | Mean/median | Decisive voter | Tax | Tax if all voted |
|---|---|---|---|---|---|
| P | everyone | 1.29 | 7 | 0.18 | 0.18 |
| Q | all but the poorest two | 1.50 | 8 | 0.10 | 0.25 |
| R | the richest three | 2.25 | 12 | 0 | 0.36 |

- **Across countries:** more inequality, *less* redistribution (slope $-0.17$, correlation $-0.97$). **Within Q and R:** extending the vote raises the tax.
- **What it shows:** a negative slope between countries does not refute the model.
- **What it does not show:** that this happened in any real sample. "Turnout explains it" has to be demonstrated.
- **Related:** comparing countries with one another or each with [its own past](#within-country-estimate) ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)); why inequality is nobody's treatment ([endogenous inequality](#endogenous-inequality), [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)).

*Lessons:* [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)

### Rivals to the median-voter account

**Six other stories about what follows an extension of the vote, with the evidence that would tell each apart** ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)). The first five are [`political-economy` 5.4](../political-economy/lessons/05-04-the-political-economy-of-inequality.md)'s, the last [`institutions-and-development` 2.4](../institutions-and-development/lessons/02-04-de-jure-and-de-facto-power.md)'s. No study in the lesson separates them all.

| Rival | After the vote is extended | What would tell |
|---|---|---|
| [Turnout skew](../political-economy/reference.md#turnout-weighted-median) | the new voters stay home; the decisive voter barely changes | spending that follows votes cast, not rights |
| [Mobility beliefs](../political-economy/reference.md#prospect-of-upward-mobility) | they expect to rise above the mean | telling some of them the odds |
| Second dimension | they vote on religion or nation | a separate vote on taxes, same people |
| [Probabilistic voting](../political-economy/reference.md#probabilistic-voting) | parties court whoever switches most readily | policy that tracks the swing group's income |
| Fairness beliefs | they oppose transfers they think undeserved | support that moves with the believed *cause* of poverty |
| [Captured democracy](../institutions-and-development/reference.md#captured-democracy) | they vote for taxes; elites undo it by other means | elite money and effort rising after the reform |

- **On mobility beliefs:** Alberto Alesina, Stefanie Stantcheva and Edoardo Teso (2018; abstract; five countries) find that pessimistic information raised support for redistribution among left-wing respondents, not right-wing ones.
- **How to use the table:** a finding that fits a rival is not proof of it. Name one fact that would make you doubt the match, such as elite spending that was already climbing before the reform.

**The crux.** Does policy follow the *income* of the decisive voter, or the *organization* of whoever is newly inside?

**What would move it.** An extension along income alone, with votes cast observed and transfers as the outcome. Transfers that rose even where the decisive voter stayed above the mean would embarrass the income account; it can reply that few studies measure her income. Transfers that rose in step with her fall below the mean, whoever was organized, would embarrass the other; it can reply that extensions bring organizers with them.

*Lessons:* [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

### Within-country estimate

**Compare each country with its own past, net of world trends, instead of with other countries** ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)). It is a [unit fixed effect](../econometrics/reference.md#unit-fixed-effect) ([`econometrics` 4.1](../econometrics/lessons/04-01-panel-data-fixed-effects.md)) at the level of nations.

- **Question it asks:** when a country is richer than *its own* average, is it soon more democratic than *its own* average?
- **Identifying assumption:** whatever else moves democracy is fixed for each country, or common to all countries in a given year, or unrelated to the timing of its income.
- **What it removes:** [causes that acted long ago](#fixed-history-and-moving-causes) and still set both levels. Not causes that *move* during the sample.
- **What it costs:** more blur from noisy income, blindness to [slow effects](#slow-effects-and-short-steps), and a [bias in short panels](#short-panel-persistence-bias).
- **Whom it is about:** countries whose income moved relative to their own average. One that grew in step with the world contributes little.
- **The case:** Acemoglu, Johnson, Robinson and Yared (2008), up to 150 countries in five-year steps, 1960–2000; democracy scored 0 to 1, five years after log income per head.

| What is compared | Last score included | Last score left out |
|---|---|---|
| Countries with one another | 0.072 (0.010) | 0.233 (0.013) |
| Each country with itself | 0.010 (0.035) | 0.044 (0.051) |

- **Read down a column, never across.** Slopes are per unit of log income: a doubling is 0.69.
- **An [absent within effect](#absent-within-effect) is not an absent effect.** The dispute is [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)'s.
- **Used in [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)** as the contrast to pooled regressions of redistribution on inequality.

*Lessons:* [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md), [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)

### Right, registration and vote cast

**Three stages of having the vote: a legal right, a name on the roll, a ballot cast. A study picks one as its treatment** ([3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)).

- **The gap can be nearly a century wide.** The US Constitution barred race discrimination in voting from 1870 ([`constitutional-law` 5.1](../constitutional-law/lessons/05-01-plessy-to-brown.md)). Just before the Voting Rights Act of 1965, under 8 percent of Mississippi's Black adults were registered. By 1967 the rate was above 50 percent in every Southern state (US Commission on Civil Rights, 1968).
- **What to ask of an estimate:** per right granted, per person registered, or per vote cast? One is not another.
- **After the 19th Amendment** votes arrived over a generation ([turnout growth](#turnout-growth-after-enfranchisement)).
- **In theory:** the gap between a right and a say in policy is [de jure against de facto power](../institutions-and-development/reference.md#de-jure-and-de-facto-power) ([`institutions-and-development` 2.4](../institutions-and-development/lessons/02-04-de-jure-and-de-facto-power.md)).
- **What brings the registered to the polls** is [4.1](lessons/04-01-turnout-field-experiments.md)'s question.

*Lessons:* [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

### Enfranchisement of a group

**Giving the vote to people defined by something other than income, such as sex or race** ([3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)). Ask which of three things the extension moves.

- **Preferences:** what the middle voter wants. Women and men mostly share households, so women's suffrage hardly moves the middle voter's place in the income distribution. It may change her tastes.
- **Representation:** officials gain a reason to court a group concentrated in particular places. The Voting Rights Act brought in people with a shared history, living in particular counties.
- **Income:** the decisive voter's income relative to the mean. Black Southerners were on average poorer, so the Act moved this too.
- **Estimand:** the effect on public spending, in total and by recipient, of enfranchising the group.
- **What such studies cannot isolate:** the income mechanism of [Meltzer and Richard](#franchise-extension-test).
- **What they can support, if the designs hold:** policy follows who votes, a premise the model shares with [its rivals](#rivals-to-the-median-voter-account).
- **The crux:** when a newly enfranchised group gains spending, is policy following its preferences, its numbers in one place, or its income?
- **What would move it:** extensions in which one of the three changes alone. Spending that moved as much where newcomers were scattered as where they were concentrated would embarrass the representation reading; its defenders point to the [district result](#voting-rights-act-transfer-estimates). Spending that moved as much where newcomers were no poorer would embarrass the income reading; its defenders answer that taxes and cash grants, not health budgets, are their test.
- **Evidence:** [women's suffrage](#womens-suffrage-spending-estimates), [the Voting Rights Act](#voting-rights-act-transfer-estimates), and the reverse case, [removal of the vote](#removal-of-the-vote).

*Lessons:* [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md), [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)

### Who got it against how much

**Two outcomes that are easy to confuse: how a total is divided, and how big the total is** ([3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)).

- **What a [triple difference](#triple-difference) with state-by-year effects measures:** *who*. Those effects absorb every state's total, so the estimate is about shares and is silent on the pot.
- **Example (invented).** After a reform, transfers per head by the group's share of the county:

| Group's share, percent | 10 | 20 | 30 | 40 | Mean change |
|---|---|---|---|---|---|
| Ummerlune (reformed), from 100 | 94 | 98 | 102 | 106 | 0 |
| Bilorand (did not), from 100 | 106.5 | 107.5 | 108.5 | 109.5 | $+8$ |

- *How much?* The reforming province did less. *Who?* The slope is $0.4$ against $0.1$, so $\hat\delta=0.3$ per percentage point.
- **What each theory predicts:** Meltzer and Richard predict how much. Most of the evidence on enfranchised groups is about who.
- **Trap:** "the reform raised aid." Aid *moved*.
- **Trap:** reading $\hat\delta$ times a county's share as aid gained against a county with the same share elsewhere. It is a gap between gaps: how much more the difference from a county with none of the group grew.

*Lessons:* [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md), [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)

### Coverage selects on the outcome

**A rule that picks places because their outcome was low in one year also picks places that were merely having a bad year** ([3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)). It is Ashenfelter's dip ([`econometrics` 4.3](../econometrics/lessons/04-03-difference-in-differences.md)), built into a statute.

**Result.** Let the outcome be a lasting level plus this year's luck, normal and independent, with variances $\sigma^2_{\text{level}}$ and $\sigma^2_{\text{luck}}$, and $s^2=\sigma^2_{\text{level}}+\sigma^2_{\text{luck}}$. A law covers every place below a bar $z$ standard deviations from the mean ($z$ is negative for a bar below it), and does nothing. Difference-in-differences from the selection year to a later one then gives

$$(\lambda_c+\lambda_u)\,\frac{\sigma^2_{\text{luck}}}{s},\qquad \lambda_c=\frac{\varphi(z)}{\Phi(z)},\quad \lambda_u=\frac{\varphi(z)}{1-\Phi(z)},$$

where $\varphi$ and $\Phi$ are the normal density and cumulative probability. The first term is the covered places' recovery, the second the others' fall.

- **Example (invented turnout data):** level 55 with standard deviation 8, luck 6, bar at 50. So $s=10$, 31 percent of counties are covered, and the law that does nothing shows $+5.9$ points.
- **What gives it away:** a dip in the selection year *alone*. The gap between the groups is 10.6 points in three other years and 16.5 in that one.
- **Repair:** a base year before the selection year, and a look at several earlier years.
- **Does it undo the real evidence?** Finding a *possible* bias is not finding that it is present. [Cascio and Washington's](#voting-rights-act-transfer-estimates) base year is 1960 and their 1964 estimate is $0.0001$ (0.0009): no dip. The real formula also required a test, and low turnout there was old.
- **Same mechanism:** [luck that does not repeat](#luck-that-does-not-repeat) ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)).

*Lessons:* [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

### Turnout growth after enfranchisement

**The right arrives on one day, but new voters' turnout can climb for a generation, so the effect grows** ([3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)).

**Result.** Men's ideal amounts of some spending are spread evenly from 0 to 10, women's from $g$ to $10+g$, with $0<g\le5$. There are as many women as men, and women vote at $p$ times men's rate, $0<p\le1$. If the median voter sets spending, the law raises it by

$$\frac{pg}{1+p}.$$

- **In words:** spending can rise for decades with nobody's preferences changing. Only $p$ has moved.
- **What the Meltzer–Richard model says here:** no change in the tax, if the new voters' incomes are spread as the old voters' are. The decisive voter's relative income has not moved.
- **What it does to an estimate:** growing effects tend to make a two-way regression on staggered laws err low ([with the conditions](#which-way-the-two-way-coefficient-errs)).

*Lessons:* [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

**Module 4 · Voters, campaigns and persuasion (lessons 4.1–4.7)**

### Get-out-the-vote experiment

**A field experiment that draws lots to decide which registered voters a campaign tries to reach, then reads their turnout from public records** ([4.1](lessons/04-01-turnout-field-experiments.md)).

- **Estimands, two.** The **intent-to-treat effect** (ITT): the change in turnout from being *assigned* a visit. The **complier effect**: the change from being *contacted*, among people who can be reached.
- **Comparison:** everyone assigned ($Z=1$) against everyone not assigned ($Z=0$), whether or not the door opened.
- **Identifying assumption:** the draw is fair; assignment moves turnout only through contact ([exclusion](../econometrics/reference.md#exclusion-restriction)); nobody's turnout depends on who else was assigned ([no interference](../econometrics/reference.md#sutva)). The ITT does not need the second.
- **Estimator:**

$$\tau_{\text{ITT}}=\bar Y_{Z=1}-\bar Y_{Z=0},\qquad \tau_c=\frac{\tau_{\text{ITT}}}{c},$$

where $\bar Y$ is a group's turnout and $c$ the [contact rate](#contact-rate). The standard error of $\tau_c$ is that of $\tau_{\text{ITT}}$ divided by $c$ (taking $c$ as known).

- **In `econometrics`' terms** it is a [Wald estimator](../econometrics/reference.md#wald-estimator). Nobody in the control group is visited, so there are no always-takers; the [compliers](../econometrics/reference.md#complier) are the reachable, and this [LATE](../econometrics/reference.md#late) is the effect on the people actually contacted.
- **What would falsify it:** turnout in *earlier* elections that differs by assignment; control households that were visited after all.
- **Whom it is about:** registered voters on a list, in one place and one election; for $\tau_c$, only those who can be reached.

**Example** (invented Westrimund: 12,000 voters assigned, 12,000 not, 30 percent reached): turnout is 36.5 against 35.0 percent, so the ITT is 1.5 points (standard error 0.62) and the complier effect $1.5/0.30=5.0$ points (2.1), 95 percent interval 1.0 to 9.0.

- **Say which effect:** assigned, sent or contacted. At New Haven they were 2.4 and 8.7 points ([the canvass](#new-haven-canvass-1998)).
- **Housemates talk.** In two experiments about 60 percent of a visit's effect passed to the other voter in the home (David Nickerson, *American Political Science Review*, 2008; abstract only): a reason to assign households, not people.
- **How large must it be?** [Minimum detectable effect](#minimum-detectable-effect) ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)).
- **Trap:** dropping the unreached from the assigned group. The draw made the two *whole* groups alike; [this](#contacted-versus-control-comparison) undoes it.

*Lessons:* [4.1](lessons/04-01-turnout-field-experiments.md), [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)

### Contact rate

**The share $c$ of the people assigned to a visit or call who were actually reached** ([4.1](lessons/04-01-turnout-field-experiments.md)).

- **What it does:** an effect of contact arrives at the group assigned shrunk to $c$ times its size. So $\tau_c=\tau_{\text{ITT}}/c$ ([get-out-the-vote experiment](#get-out-the-vote-experiment)), and the smallest effect of contact an experiment can detect grows by $1/c$ ([MDE per contact](#mde-per-contact)).
- **Real sizes:** 27.9 percent in New Haven's canvass of 1998; 5 percent in Denver in 2002.
- **For a letter there is often no $c$.** If nobody records who read it, only the effect of being *sent* it can be known ([social-pressure effect](#social-pressure-effect)).
- **Reaching more people** raises the ITT in proportion only if a visit moves the newly reached as much as it moved the others. How often they vote anyway does not matter.
- **As a check:** in a [placebo-contact design](#placebo-contact-design) the rates should match across messages.
- **Trap:** multiplying by $c$ where you should divide.

*Lessons:* [4.1](lessons/04-01-turnout-field-experiments.md), [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md), [4.3](lessons/04-03-campaign-spending.md)

### Contacted-versus-control comparison

**Setting the people who were reached against the whole control group: the tempting comparison, and a biased one** ([4.1](lessons/04-01-turnout-field-experiments.md)).

Suppose reachable people vote $g$ more often than unreachable people when nobody visits. The contacted are all reachable; a share $1-c$ of the control group is not. The comparison therefore finds

$$\tau_c+(1-c)\,g ,$$

with $\tau_c$ the effect of contact and $c$ the [contact rate](#contact-rate).

- **In words:** the effect, plus a gap in habits that no visit caused.
- **It is right only if** everyone can be reached ($c=1$) or being reachable has nothing to do with voting ($g=0$).
- **Example** (invented Bramisol, $c=0.25$): the contacted vote at 52 percent, the control group at 42, the whole assigned group at 43. The memo claims 10 points. The ITT is 1, the effect of contact $1/0.25=4$. Unvisited, the reachable would have voted at 48 and the unreachable at 40, so $g=8$ and the bias is $0.75\times8=6$. A visit that did nothing would be credited with 6.
- **Repair:** compare whole groups, then divide by $c$.
- **A published cousin:** New Haven's gap of 14.6 points sets the contacted against *everyone not contacted*, control group included.

*Lessons:* [4.1](lessons/04-01-turnout-field-experiments.md)

### Placebo-contact design

**Half the doors get the message under study, half an unrelated one, and people who opened to one are compared with people who opened to the other** ([4.1](lessons/04-01-turnout-field-experiments.md)).

- **Estimand:** the effect of the message on people who open.
- **Estimator:** the plain difference in turnout between the two sets of openers. *Do not divide by the contact rate:* everyone compared was contacted.
- **Identifying assumption:** nobody knows at the door which message is coming, so the openers are alike; the placebo itself does not move turnout.
- **Why the unreached can be dropped here:** the same kind of person is dropped from both groups.
- **What would falsify it:** contact rates that differ between the messages. Equal rates do not prove that the openers are alike.
- **When it is more precise.** With the same number of attempts, its variance is $\dfrac{4c}{1+1/m}$ times that of the usual design, where the untouched control group is $m$ times as large as the treated one and $c$ is the [contact rate](#contact-rate). So with *equal* groups the placebo wins when $c<\tfrac12$; with more controls the line falls, toward $\tfrac14$.
- **Example:** Denver, 2002 (David Nickerson, "Scalable Protocols Offer Efficient Design for Field Experiments", *Political Analysis*, 2005; article read). Of 283 people who heard a voting message 47.7 percent voted; of 279 who heard about recycling, 39.1: a gap of 8.6 points (standard error 4.1). Measured against a control group nobody approached, the same canvass gives 17.7 (18.2), because only 5 percent of the assigned were reached.
- **Trap:** quoting the $\tfrac12$ without the equal groups.

*Lessons:* [4.1](lessons/04-01-turnout-field-experiments.md)

### Minimum detectable effect

**The smallest true effect that a planned test will find four times in five** ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)). Written MDE.

$$\text{MDE}=2.8\times\text{s.e.}$$

for a two-sided 5 percent test with [power](../prob-stat-refresher/reference.md#type-i-and-type-ii-error-power) 0.8, where s.e. is the standard error the design will have.

*Where 2.8 comes from:* to reject zero the estimate must land 1.96 standard errors away from it. To land there 80 percent of the time, its centre must sit another 0.84 further out. $1.96+0.84=2.80$.

| Design | MDE | Entry |
|---|---|---|
| a share $p$, $n$ voters in each arm, assigned one by one | $2.8\sqrt{2p(1-p)/n}$ | [for a proportion](#mde-for-a-proportion) |
| effect of contact, share $c$ reached | the MDE for assignment, divided by $c$ | [per contact](#mde-per-contact) |
| whole precincts of $\bar n$ voters | times $\sqrt{1+(\bar n-1)\rho}$ | [design effect](#design-effect-applied) |
| precincts paired on past turnout | times $\sqrt{(1-\rho)+\bar n\rho(1-R^2)}$ | [blocking](#blocking-on-past-turnout) |
| $K$ pooled trials with standard errors $s_k$ | $2.8\big/\sqrt{\sum_k 1/s_k^2}$ | [pooling](#inverse-variance-pooling) |

($\rho$: share of the variation in the outcome that lies between precincts. $R^2$: share of *that* variation which past turnout explains.)

- **Size for assignment first,** since that is where chance enters, and for contact second.
- **Two uses:** before an experiment, to size it; after a null, [to read it](#reading-a-null-by-what-it-could-detect).
- **Whom it is about:** the people and places the plan assumed. A $\rho$ borrowed from another country sizes another country's experiment.
- **What would falsify the sizing:** a baseline, contact rate or $\rho$ in the data far from the plan.
- **Limits:** 80 percent is a convention, and 2.8 rests on the bell curve. With few clusters it is too kind; use an [exact test](#exact-test-for-matched-pairs).
- **Trap:** an estimate need not exceed the MDE to be significant. That line is 1.96 standard errors.
- **Trap:** the MDE says what a study would seldom *miss*. What it *rules out* is read from the interval ([pooled null](#pooled-null)).
- **Trap (words):** many books write power as $1-\beta$. In this course $\beta$ is always a coefficient.

*Lessons:* [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md), [3.4](lessons/03-04-political-budget-cycles-estimated.md), [4.4](lessons/04-04-information-and-persuasion-experiments.md), [4.6](lessons/04-06-measuring-what-nobody-admits.md), [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md), [6.4](lessons/06-04-what-filtering-does-to-a-literature.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### MDE for a proportion

**The minimum detectable effect on a share such as turnout, with voters assigned one by one** ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)).

$$\text{MDE}\approx2.8\sqrt{\frac{2p(1-p)}{n}},\qquad n=2p(1-p)\left(\frac{2.8}{e}\right)^2 ,$$

where $n$ is the number of voters *in each arm*, $p$ the share who act without the treatment, and $e$ the effect you want to detect, as a share (one point is 0.01). Each arm's share has variance $p(1-p)/n$, taken to be the same in both arms, and a difference adds the two.

- **Square-root law:** half the effect needs four times the voters, a third of it nine times.
- **Example** (invented Zephimund, $p=0.20$, $n=6{,}400$): $2.8\times0.00707=0.0198$, or 1.98 points. To detect 1 point takes 25,088 voters per arm. With 6,400, a true effect of 1 point is found only 29 percent of the time.
- **Trap:** entering points where the formula wants a share.

*Lessons:* [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)

### MDE per contact

**An effect of contact must be larger to be seen, because it reaches only some of those assigned** ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)).

$$\text{MDE}_{\text{contact}}=\frac{\text{MDE}_{\text{assignment}}}{c},$$

with $c$ the [contact rate](#contact-rate).

- **Example** (invented Zephimund again): 1.98 points for assignment and a quarter of the doors open, so $1.98/0.25=7.9$ points for contact.
- **To plan for a hoped-for effect of contact,** multiply it by $c$ first. Four points per contact at $c=0.25$ is 1 point per assignment: size for that.
- **Intervals too:** the interval for contact is the interval for assignment with both ends divided by $c$.
- **Trap:** *multiplying* the MDE by $c$. That makes a half-delivered treatment look easier to detect.

*Lessons:* [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)

### Design effect applied

**What assigning whole precincts, and not voters one by one, does to the smallest effect an experiment can detect** ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)).

The variance is multiplied by the [Moulton factor](../econometrics/reference.md#moulton-factor), derived in [`econometrics` 2.5](../econometrics/lessons/02-05-clustered-standard-errors.md), and the [MDE](#minimum-detectable-effect) by its square root:

$$F=1+(\bar n-1)\rho,\qquad \text{MDE}_{\text{precincts}}=\sqrt F\times\text{MDE}_{\text{one by one}} .$$

Here $\bar n$ is voters per precinct and $\rho$ the share of all variation in the outcome that lies *between* precincts (`econometrics`' $\rho_u$; not the income ratio called $\rho$ in [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)).

- **Unequal precincts make it worse:** $F=1+\big((1+v^2)\bar n-1\big)\rho$, where $v$ is the standard deviation of precinct size over its mean.
- **Example** (invented Zephimund: 6,400 voters per arm in 40 precincts of 160, $p=0.20$, $\rho=0.02$): $F=1+159(0.02)=4.18$, so the MDE goes from 1.98 to 4.05 points, or 16.2 per contact at $c=0.25$. The [effective sample size](../econometrics/reference.md#effective-sample-size) is 1,531 voters. With $v=0.5$, $F=4.98$ and the MDE is 4.42.
- **A small $\rho$ is not harmless.** Here 0.02 means that precinct turnout varies around 20 percent with a standard deviation of under 6 points.
- **Why pay it:** if neighbours talk, whole precincts protect the assumption of [no interference](#interference-between-units).
- **What gets it back:** [blocking on past turnout](#blocking-on-past-turnout). Ignoring the precincts in the analysis does not: in simulations with no effect at all, a test that treats these voters as independent "finds" one about a third of the time.
- **The same logic elsewhere:** countries that share one mortality record ([shared records](#shared-records-and-the-first-stage), [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)); places that share an industry's shock ([shift-share standard errors](#shift-share-standard-errors), [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)).
- **Trap:** clustering the standard errors reports the noise honestly. It repairs no bias.
- **Trap (words):** nothing to do with a [list design effect](#list-design-effect) ([4.6](lessons/04-06-measuring-what-nobody-admits.md)).

*Lessons:* [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md), [4.6](lessons/04-06-measuring-what-nobody-admits.md), [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md), [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)

### Blocking on past turnout

**Pair precincts that turned out alike last time, then toss a coin inside each pair** ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)).

If past turnout explains a share $R^2$ of the variation *between* precincts, the variance factor falls

$$\text{from } (1-\rho)+\bar n\rho\quad\text{to}\quad(1-\rho)+\bar n\rho\,(1-R^2),$$

with $\bar n$ voters per precinct and $\rho$ as in [design effect applied](#design-effect-applied); the first expression is $1+(\bar n-1)\rho$ rearranged.

- **Example** (invented Zephimund: $\bar n=160$, $\rho=0.02$, $R^2=\tfrac34$): $0.98+3.2\times\tfrac14=1.78$ in place of 4.18, and the MDE falls from 4.05 to 2.64 points. Without pairing that would take 94 precincts per arm in place of 40.
- **The coin still justifies the comparison.** Pairing removes noise, not bias.
- **If old turnout predicts badly this time,** precision is lost, not validity.
- **Real case:** in Michigan in 2006 households were sorted in postal order into 10,000 cells of 18 neighbours, and in each cell chance picked two for each mailing ([social-pressure effect](#social-pressure-effect)).
- **Later:** the information trials of [4.4](lessons/04-04-information-and-persuasion-experiments.md) compare voters within such blocks.
- **With few pairs,** test by [re-tossing the coins](#exact-test-for-matched-pairs).

*Lessons:* [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md), [4.4](lessons/04-04-information-and-persuasion-experiments.md)

### Exact test for matched pairs

**Flip the sign of each pair's difference every way the coins could have fallen, and see how rare the actual total is** ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)). It is [randomization inference](../econometrics/reference.md#randomization-inference) with pairs; no bell curve is needed.

- **How:** $k$ pairs give $2^k$ equally likely patterns of signs if the treatment did nothing to anyone. The p-value is the share of patterns whose total is at least as far from zero as the actual one.
- **Smallest possible two-sided p-value:**

$$\frac{2}{2^k}.$$

  Five pairs can never reach 5 percent (0.0625); six can (0.031).
- **Assumes** only the coins, and is the test to use when clusters are too few for the 2.8 of the [minimum detectable effect](#minimum-detectable-effect).
- **For regressions** with few clusters, [`econometrics` 2.6](../econometrics/lessons/02-06-bootstrap-and-few-clusters.md) adds the [wild cluster bootstrap](../econometrics/reference.md#wild-cluster-bootstrap).
- **Example** ([4.7](lessons/04-07-vote-buying-in-the-field.md)): in Benin in 2001 the village given the clientelist message favoured the sponsor in all eight districts. If a coin had decided which village got which message, eight out of eight, either way, has probability $2/2^8=2/256$ ([randomized platforms](#randomized-platforms)).

*Lessons:* [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md), [4.7](lessons/04-07-vote-buying-in-the-field.md)

### Power at the estimated effect

**"Observed power", computed as if the estimate just obtained were the true effect, only restates the p-value** ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)).

- **Why it adds nothing:** it depends on the estimate and its standard error only through their ratio, as the p-value does. An estimate exactly on the 5 percent line always has an observed power of one half.
- **What is legitimate after the fact:** a detectable effect worked out from the design and the spread of the outcomes, without using the estimated effect. The [six coordinated trials](#six-coordinated-trials-on-performance-information) of [4.4](lessons/04-04-information-and-persuasion-experiments.md) did this: a change of about 5 points of vote choice, with power 0.8.
- **Better still,** [read the interval](#reading-a-null-by-what-it-could-detect).
- **Trap:** "the study had low power, as its observed power shows."

*Lessons:* [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)

### Reading a null by what it could detect

**Ask of an insignificant result whether the design would have noticed the effect you care about** ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)).

1. *The 95 percent interval:* which effects do the data still allow?
2. *2.8 standard errors:* which effects could the plan [count on finding](#minimum-detectable-effect)?

A null is informative when the whole interval lies among effects too small to matter.

**Worked case.** Thomas Fujiwara and Leonard Wantchekon, "Can Informed Public Deliberation Overcome Clientelism?" (*American Economic Journal: Applied Economics*, 2013; article read). *Compared:* turnout in official returns, 12 villages with town meetings against 33 with rallies, Benin's presidential election of March 2006, assigned by lot within small groups of villages.

| | Points of turnout |
|---|---|
| Estimate (standard error) | 1.5 (5.9); p = 0.76 by randomization inference; 81.9 percent in rally villages |
| 95 percent interval (our arithmetic) | about −10 to +13 |
| Reliably detectable (ours) | about 16.5 at best, when turnout could rise by at most 18.1 |
| To detect 3 points (ours) | about thirty times as many villages, some 1,360 |

- **So** "no effect on turnout" here means "nothing enormous".
- **In the authors' defence:** they print the p-value, call the estimate insignificant, and note that turnout was already high and that there was no time left to register. The unit was right, too: a meeting is for a village.
- **What arithmetic cannot settle:** which effect would have been worth detecting. A campaign, a government and a theorist will answer differently, so name the effect before the data.
- **What would move the reading of a null:** an interval lying wholly among effects all sides call too small would embarrass anyone who dismisses every null as weak. A larger study that finds a real effect inside the old interval would embarrass anyone who read "insignificant" as "none".
- **Relatives:** [no detectable effect is not zero](#no-detectable-effect-is-not-zero) ([2.3](lessons/02-03-do-parties-matter.md)); the [pooled null](#pooled-null) ([4.4](lessons/04-04-information-and-persuasion-experiments.md)). In philosophy of science it is [Neyman's point](../philosophy-of-science/reference.md#neyman-pearson-tests) about power.
- **What the meetings did to votes:** [randomized platforms](#randomized-platforms).

*Lessons:* [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)

### Campaign spending endogeneity

**Why money and votes go together even where money wins no votes** ([4.3](lessons/04-03-campaign-spending.md)). Nobody draws lots for campaign money; donors and candidates choose it while watching the polls.

| Route | In words | Name |
|---|---|---|
| Quality | strong candidates attract donors and would do well without them | [omitted variable](../econometrics/reference.md#omitted-variable-bias) |
| Closeness | a close [contest](../political-economy/reference.md#contest-success-function) draws spending from both sides | [simultaneity](../econometrics/reference.md#simultaneity) |
| Reply | each side answers the other's spending | simultaneity; see [rival response](#rival-response-to-spending) |

- **So the expected vote moves the money** as well as the money the vote. It is [who chose the treatment](#who-chose-the-treatment) ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)) with donors as the choosers.
- **Designs that answer it:** the same pair of candidates twice ([repeat challengers](#repeat-challenger-design)); an instrument, such as a donation ban ([price of a vote](#price-of-a-vote)); a jump in a legal cap ([spending limits](#spending-limits-evidence)). Robert Erikson and Thomas Palfrey (*American Political Science Review*, 2000; abstract only) argue from a model that the confounding should fade in races expected to be close, so those are the ones to study.
- **Trap:** the sign of the bias depends on *which* donors move the money. For an incumbent under threat it can run the other way ([spending follows news](#spending-follows-news)).

*Lessons:* [4.3](lessons/04-03-campaign-spending.md)

### Rival response to spending

**A candidate's money has two effects: with the rival's spending held fixed, and after the rival has answered** ([4.3](lessons/04-03-campaign-spending.md)).

Let a unit of either side's spending be worth $\beta$ points to that side, and let the rival add $r$ units for each unit the candidate adds. Then a unit of the candidate's spending brings

| Rival | Effect |
|---|---|
| held fixed (the lesson's estimand) | $\beta$ |
| answers as usual | $\beta(1-r)$ |

- **What a regression returns:** with the rival's spending left out, and the rest of it unrelated to the candidate's, the second. That is a correct answer to another question, not an error.
- **When not to use the second:** for a policy that changes the rival's usual answer, such as a [cap on spending](#spending-limits-evidence), which binds both sides and also changes who runs.
- **Assumes** money is worth the same to both sides, and that nothing else moves the vote.
- **The models:** rivals who spend against each other are [`political-economy` 4.5](../political-economy/lessons/04-05-rent-seeking-contests.md)'s. In a [lopsided contest](../political-economy/reference.md#asymmetric-contests) both spend less than in an even one.
- **Trap:** calling an estimate "biased" without saying for which of the two effects.

*Lessons:* [4.3](lessons/04-03-campaign-spending.md)

### Repeat-challenger design

**Compare the same two candidates at two meetings: the change in the vote against the change in the money** ([4.3](lessons/04-03-campaign-spending.md)). It is [first differencing](../econometrics/reference.md#first-differencing) ([`econometrics` 4.2](../econometrics/lessons/04-02-first-differencing-random-effects.md)) with a pairing as the unit.

- **Estimand:** the change in a candidate's vote share from one more unit of her own spending, *with the rival's spending held fixed*.
- **Comparison:** one pair of candidates, at one meeting and at a later one.
- **Identifying assumption, in words:** between the meetings, whatever else changed the expected result did not also change the spending.
- **Estimator:** the slope of the change in the vote on the change in spending. Its error is under [spending follows news](#spending-follows-news).
- **What it removes:** everything fixed about both candidates and their district.
- **What it leaves:** what has happened to them since.
- **What would falsify it:** changes in spending that line up with changes in *pre-campaign* polls or race ratings.
- **Whom it is about:** pairs who meet again, mostly losers who thought it worth another try against winners who stayed. In the US data below, about 15 percent of House races.

**Example** (invented Crestaval, three challengers who each meet an incumbent twice, the incumbents' spending unchanged): race against race, the first meetings give 1.25 points per unit; pair against itself, 0.5 in every pairing. The rest was who the challengers are: the stronger, the more she raised.

- **Run on data:** [Levitt on US House rematches](#levitt-on-us-house-rematches).
- **Trap:** fixing the candidates need not bring you closer to the truth ([errors that cancel](#spending-follows-news)).

*Lessons:* [4.3](lessons/04-03-campaign-spending.md), [4.5](lessons/04-05-media-and-persuasion.md)

### Spending follows news

**Comparing a pair with itself can still fail, because money reacts to what has changed since the last meeting** ([4.3](lessons/04-03-campaign-spending.md)).

At each meeting a candidate spends $s=aq+kx+v$ and wins $\beta s+q+x$ plus noise.

| Symbol | Means |
|---|---|
| $\beta$ | the true effect of a unit of spending, the rival's held fixed |
| $q$ | fixed strength, in points of the vote |
| $x$ | news that moves the expected result, in points, fresh at each meeting, variance $V_x$ |
| $v$ | spending for unrelated reasons, fresh at each meeting, variance $V_v$ |
| $a$, $k$ | how money answers strength, and news |

With the rival's spending unchanged, regressing the change in the vote on the change in spending gives

$$\beta+\frac{k\,V_x}{k^2V_x+V_v}.$$

| Money and news | The estimate is |
|---|---|
| ignores news, $k=0$ | right |
| chases good news, $k>0$ | too large |
| is rushed to trouble, $k<0$ | too small |

- **The cross-section** has this error and one about strength: with $V_q$ the variance of $q$, it gives $\beta+\dfrac{aV_q+kV_x}{a^2V_q+k^2V_x+V_v}$.
- **The two errors can cancel.** If the strong raise more ($a>0$) and money is also rushed to trouble ($k<0$), differencing removes one of them and can take you *further* from the truth.
- **The check:** do changes in spending track polls taken *before* the campaign?
- **When both sides' money answers the same news,** use the formula under [incumbent-challenger asymmetry](#incumbent-challenger-spending-asymmetry).
- **Trap:** offering news as the reason why an estimate is *small* without saying which way the money ran. If donors back rising challengers, it makes the estimate too large.

*Lessons:* [4.3](lessons/04-03-campaign-spending.md), [4.5](lessons/04-05-media-and-persuasion.md)

### Incumbent-challenger spending asymmetry

**Across races, challengers' money goes with many more votes and incumbents' with hardly any. The two can be equally effective all the same** ([4.3](lessons/04-03-campaign-spending.md)).

- **The old puzzle:** Gary Jacobson (*American Political Science Review*, 1978; abstract only) reported it for the US races of 1972 and 1974.
- **How equal effects produce it.** Let a unit be worth $\beta$ to either side, and let each point of news favouring the challenger bring $k$ more units from *both* sides: her donors see a chance, he is worried. With $V_x$ the variance of news and $V_v$ that of each side's unrelated spending, a unit from either side signals

$$w=\frac{k\,V_x}{2k^2V_x+V_v}$$

  points of good news for the challenger. With both sides in the regression, her coefficient is $\beta+w$, and what his money seems to win for him is $\beta-w$.
- **Example** (invented Cadumel, $\beta=0.5$, $k=0.5$, $V_x=4$, $V_v=2$): $w=2/4=0.5$. So the challenger's money seems worth 1.0 and the incumbent's 0, in a world where both are worth 0.5. Across races, with fixed strength (variance 16) drawing money as news does, $w=0.83$ and the estimates are 1.33 and −0.33.
- **What gives it away:** a poll from before the campaign.
- **Evidence against a real asymmetry:** [Levitt's rematches](#levitt-on-us-house-rematches), 0.30 (0.19) and 0.09 (0.13) points per 100,000 dollars; Alan Gerber's instruments for US Senate spending (*American Political Science Review*, 1998; abstract only), which find the two sides' money about equally productive.
- **Trap:** this $w$ is for two sides that answer the same news. The one-sided formula is under [spending follows news](#spending-follows-news).

*Lessons:* [4.3](lessons/04-03-campaign-spending.md)

### Differencing and recording error

**Taking differences throws away the spread between candidates and keeps all of the error in the records** ([4.3](lessons/04-03-campaign-spending.md)).

Let a candidate's true spending vary around her own average with variance $W$, afresh at each meeting, and let each record carry an unrelated error with variance $u$. Differencing multiplies a true effect by

$$\frac{W}{W+u}.$$

*Why:* recorded changes have variance $2W+2u$, of which only $2W$ is real.

- **Compare $u$ with $W$,** which is how much spending varies *for the same candidate*, not with the spread across candidates.
- **It pulls toward zero only.** General statement: [classical measurement error](../econometrics/reference.md#classical-measurement-error) and [`econometrics` 4.2](../econometrics/lessons/04-02-first-differencing-random-effects.md).
- **How large is $u$?** Levitt's answer for the US House is that federal law makes campaigns itemize what they spend.
- **Trap:** "differencing makes noise worse, so the estimate is worthless." Ask how much worse it would have to be.

*Lessons:* [4.3](lessons/04-03-campaign-spending.md)

### Information experiment

**A trial in which chance decides who is given a fact, usually about how an incumbent has performed** ([4.4](lessons/04-04-information-and-persuasion-experiments.md)). It is the [turnout experiment](#get-out-the-vote-experiment) with a fact in place of a visit.

- **Estimand:** the average effect on voting for the incumbent of being *given* the fact, separately for people to whom it is [good news and bad news](#good-news-bad-news-relative-to-priors). "Given", not read or believed: an intent-to-treat effect.
- **Comparison:** voters assigned the fact against voters assigned none, within the same randomization block.
- **Identifying assumption:** assignment is random, only the information differs, and it does not leak ([no interference](#interference-between-units)). A leaflet passed over the fence treats the neighbour too, and the difference shrinks.
- **Estimator:** the difference in mean votes within blocks, averaged; across trials, a [pooled estimate](#inverse-variance-pooling).
- **What would falsify it:** treated and control voters who already differed; control voters who heard the news; treated voters who, asked later, cannot say what they were told. Then the trial tested the delivery, not the fact.
- **Whom it is about:** voters in these places, given this message, in this way, this close to an election.
- **What it does not say:** whether voters punish or [infer a bad type](../political-economy/reference.md#sanctioning-and-selection). The model of accountability is [`political-economy` 4.1](../political-economy/lessons/04-01-elections-as-accountability.md)'s.
- **Results:** [six coordinated trials](#six-coordinated-trials-on-performance-information). Audits made *public* are [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)'s ([effect of disclosure](#effect-of-disclosure)).

*Lessons:* [4.4](lessons/04-04-information-and-persuasion-experiments.md)

### Good news, bad news relative to priors

**News is good or bad only against what the voter expected** ([4.4](lessons/04-04-information-and-persuasion-experiments.md)). The version for audits is [news relative to priors](#news-relative-to-priors) ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)).

Let $\mu$ be a voter's best guess about performance and $x$ the score she is told. If her uncertainty and the score's error are both bell-shaped, her new guess is

$$\mu+w\,(x-\mu),\qquad w=\frac{\text{variance of her prior}}{\text{variance of her prior}+\text{variance of the score's error}},$$

so $0<w<1$, and $w$ is larger the less sure she was. *In words:* the surprise, times how open she was to it.

**Example** (invented Callorund: every incumbent scores 5 out of 10, a point of opinion is worth 4 points of the vote, $w=\tfrac12$):

| Voter | Expected | New guess | Effect on the incumbent's vote |
|---|---|---|---|
| doubter | 3 | 4 | $+4$ |
| admirer | 7 | 6 | $-4$ |
| admirer who is surer, $w=\tfrac14$ | 7 | 6.5 | $-2$ |

Half of each of the first two and the average is 0; with 70 percent doubters it is $+1.6$, with 30 percent $-1.6$.

- **So a null average can hide opposite reactions.** Plan the split by news against priors beforehand, or it becomes a search for whichever subgroup worked.
- **In the real trials** five sorted news by the voter's own prior; the Mexican one, with no baseline survey, split at the median score. Both halves sit near zero ([six trials](#six-coordinated-trials-on-performance-information)).
- **In Mexico's official returns** the incumbent party's gain was larger where voters had been less sure, and smaller where the audit was worse than they had expected.
- **Same rule elsewhere:** weighting by precision is also [inverse-variance pooling](#inverse-variance-pooling); in `robotics` $w$ is the Kalman gain ([`robotics` 4.5](../robotics/lessons/04-05-localization.md)).
- **Trap:** "good news" is not whatever praises the incumbent. A poor score is good news to someone who expected a worse one.
- **Trap (notation):** $\mu$ is a prior *mean* here; in [`political-economy` 1.4](../political-economy/lessons/01-04-persuasion-and-the-media.md) it is a prior probability.

*Lessons:* [4.4](lessons/04-04-information-and-persuasion-experiments.md), [4.6](lessons/04-06-measuring-what-nobody-admits.md)

### Inverse-variance pooling

**Average several independent estimates, counting each by one over its squared standard error** ([4.4](lessons/04-04-information-and-persuasion-experiments.md)).

$$\hat\beta=\frac{\sum_k \hat\beta_k/s_k^2}{\sum_k 1/s_k^2},\qquad \text{s.e.}(\hat\beta)=\frac{1}{\sqrt{\sum_k 1/s_k^2}},$$

where trial $k$ of $K$ reports $\hat\beta_k$ with standard error $s_k$.

| Weighting | Standard error | Best for |
|---|---|---|
| inverse variance | $1\big/\sqrt{\sum_k 1/s_k^2}$ | an effect that is the same everywhere: no other weighting is more precise |
| every trial equal | $\sqrt{\sum_k s_k^2}\,\big/K$ | the plain average over places, when effects differ |

- **If effects differ,** inverse variance leans toward wherever the precise trials happened to be.
- **Do the trials agree?** Add up $\big((\hat\beta_k-\hat\beta)/s_k\big)^2$. If all share one effect the sum averages $K-1$.
- **Example** (six invented towns, estimates 1.5, −0.5, 1.0, 2.0, −2.0, 1.0; standard errors 1, 1, 1, 2, 2, 2): the weights sum to 3.75, so the pool is $2.25/3.75=0.60$ with standard error 0.52, 95 percent interval −0.4 to 1.6. The spread is 4.4 against an expected 5. Equal weights give 0.50 (0.65).
- **What the pool can detect:** $2.8/\sqrt{3.75}\approx1.45$ points, when the best single town could detect only 2.8 ([MDE](#minimum-detectable-effect)).
- **Assumes** independent trials, and that *all* of them are in. A pool of the successes is a pool of a [filtered literature](#significance-filter) ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)).
- **Trap:** the [six coordinated trials](#six-coordinated-trials-on-performance-information) weighted their six *equally*, not by precision.

*Lessons:* [4.4](lessons/04-04-information-and-persuasion-experiments.md), [4.6](lessons/04-06-measuring-what-nobody-admits.md)

### Pooled null

**A pooled estimate that cannot be told from zero, reported by the effects its interval rules out and those it leaves in** ([4.4](lessons/04-04-information-and-persuasion-experiments.md)).

- **How to read it:** compare each claim with the *ends of the [interval](../prob-stat-refresher/reference.md#confidence-interval)*, not with the estimate and not with zero.
- **Standard case,** [six coordinated trials](#six-coordinated-trials-on-performance-information), votes for the incumbent: good news 0.62 points (95 percent interval −1.95 to 3.19), bad news 0.36 (−2.80 to 3.51). Good news worth more than 3.2 points is ruled out; effects of up to about 3 points either way are not.
- **Two different numbers.** The pool *would seldom miss* an effect of about 5 points; what it *rules out* is read from the interval, and starts nearer. One is 2.8 standard errors from zero, the other 1.96 from the estimate.
- **A zero can be made of two reactions** ([good news, bad news](#good-news-bad-news-relative-to-priors)). A planned split whose halves both sit near zero limits that possibility without abolishing it: there, opposite effects of 4 points are ruled out, of 2 points not.
- **The crux of the standard case:** is the average near zero because voters do not respond to such facts, or because this delivery never moved their beliefs? On average it did not detectably change what voters thought of politicians' honesty and effort.
- **What would move it:**
  - Trials that first show a change in beliefs and then look for votes. If beliefs move and votes do not, "weak delivery" is in trouble; its defenders can reply that one belief is a small part of a vote.
  - The same facts delivered publicly, at scale, in several places. If votes then move, "voters do not respond" is in trouble; its defenders can reply that a public campaign also changes what newspapers and politicians do.
- **Later:** [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) uses planned pools as a check on [the file drawer](#file-drawer).
- **Trap:** "information does not matter." It is a finding about this message, delivered this way.

*Lessons:* [4.4](lessons/04-04-information-and-persuasion-experiments.md), [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md), [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)

### Coordinated trials

**Several teams run the same kind of treatment and measure the same outcomes in different places, by a plan fixed in advance, and publish whatever comes out** ([4.4](lessons/04-04-information-and-persuasion-experiments.md)).

- **What it adds to one trial:** size, through [pooling](#inverse-variance-pooling); one kind of treatment, the same outcomes and one analysis everywhere, fixed before the results; and a promise to publish every result, so the pool is not a pool of the successes.
- **Sites replicate one another,** so luck can be told from place ([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)).
- **"The same" has limits.** In the [six information trials](#six-coordinated-trials-on-performance-information) the *kind* of treatment and the outcomes were shared; what the message said varied by country.
- **Relatives:** the [pre-analysis plan](#pre-analysis-plan) and the [registered report](#registered-report) ([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)); what selection does to a pool is [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)'s.
- **Trap:** size alone does not cure selection. More voters in one published trial is not coordination.

*Lessons:* [4.4](lessons/04-04-information-and-persuasion-experiments.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Persuasion decay

**An effect measured straight after a message can be mostly gone by election day** ([4.4](lessons/04-04-information-and-persuasion-experiments.md)).

- **Why it matters:** survey experiments ask at once, field experiments at the vote. An effect that halves every week is $\beta\,(1/2)^t$ after $t$ weeks. The halving is an illustration, not an estimate.
- **Where it was seen:** Joshua Kalla and David Broockman (2018; abstract only) find that contact long before an election, measured at once, has effects that then fade ([minimal persuasion](#minimal-persuasion-finding)).
- **Where it was not:** one ten-minute doorstep conversation in South Florida moved attitudes toward transgender people for at least three months (David Broockman and Joshua Kalla, *Science*, 2016; abstract only).
- **It is one candidate among several.** Survey and field experiments also differ in who is asked, how the message arrives, whether the other side replies, and what counts as the outcome.
- **Trap:** using decay to reconcile two findings before anyone has measured it.

*Lessons:* [4.4](lessons/04-04-information-and-persuasion-experiments.md)

### Persuasion rate

**Among people a message reaches who would not have acted without it, the share who act because of it** ([4.5](lessons/04-05-media-and-persuasion.md)). It puts messages with different audiences on one scale.

$$f=\frac{y_T-y_C}{e_T-e_C}\cdot\frac{1}{1-y_0},\qquad y_0=y_C-e_C\,\frac{y_T-y_C}{e_T-e_C}.$$

| Symbol | Means |
|---|---|
| $T$, $C$ | places (or groups) with and without the message |
| $y$ | the share who act: vote, or vote for a party |
| $e$ | the [audience share](#audience-share): those the message reaches |
| $y_0$ | the share who would act with no message at all ([already persuaded](#already-persuaded-share)) |

- **In words:** scale the vote effect up by how few extra people were reached, then by how few of them were left to persuade. The first factor is a [Wald estimate](../econometrics/reference.md#wald-estimator), the effect per person reached.
- **Where it comes from:** $y_j=y_0+e_jf(1-y_0)$ for $j=T,C$, subtracted and solved.
- **Identifying assumption:** the design's own ([entry](#channel-entry-design), [position](#channel-position-instrument), a lottery), plus one common $f$ for everybody reached and not already won, and nobody put off.
- **What would falsify the extra part:** listeners whose own starting point differs from everyone's.
- **Usual shortcut:** $y_C$ in place of $y_0$. It is harmless when hardly anyone is reached in the comparison places.
- **Without the common $f$,** the averages give only a [range](#persuasion-bounds).

**Example** (invented Hulverane): a station is heard by 45 percent where the signal is strong and 15 percent elsewhere; 27 and 24 percent support party A.

- *Vote effect:* 0.03. *Per person reached:* $0.03/0.30=0.10$. *Already persuaded:* $0.24-0.15\times0.10=0.225$.
- *Persuasion rate:* $0.10/0.775=0.129$, or 0.132 with the shortcut.

Three votes in a hundred and one persuadable listener in eight are the same fact.

- **For a two-party vote share** new voters move the denominator too, and a further correction is needed.
- **Trap:** a persuasion rate is not a swing. It is multiplied by a small extra audience, and by the share of it not already won.
- **Trap:** "persuasion" here is a changed act; in [`political-economy` 1.4](../political-economy/lessons/01-04-persuasion-and-the-media.md) it is choosing what evidence to show.

*Lessons:* [4.5](lessons/04-05-media-and-persuasion.md), [4.7](lessons/04-07-vote-buying-in-the-field.md)

### Audience share

**The share of people a message is counted as reaching, $e$ in the [persuasion rate](#persuasion-rate)** ([4.5](lessons/04-05-media-and-persuasion.md)).

- **It has several definitions, and the rate depends on the one chosen.** For the [Fox News entry study](#fox-news-by-entry):

| Audience means | Persuasion rate reported |
|---|---|
| people who recalled watching in the past week | 3 to 8 percent |
| people whose diaries show at least half an hour | 12 to 28 percent |

- **Rule:** never quote a rate without its definition of the audience.
- **Trap (words):** this course does not call it "exposure", which is [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)'s word for a [shift-share](#shift-share-exposure).

*Lessons:* [4.5](lessons/04-05-media-and-persuasion.md)

### Already persuaded share

**The people who would have acted with no message at all, and so could not be won by it: $y_0$ in the [persuasion rate](#persuasion-rate)** ([4.5](lessons/04-05-media-and-persuasion.md)).

- **Nobody observes it.** What the comparison places show, $y_C$, is $y_0$ plus whatever the message did to people reached *there*.
- **It should be the starting point of the people *reached*,** not of everyone, and the two can differ.

**Example** (invented Cambreline): half the households get a radio by lot and nobody else can hear the station. A quarter of those given one listen; 52 percent of them support party A against 50 of the rest. The listeners' gain is $0.02/0.25=0.08$.

| Listeners' own support | Would have anyway | Rate |
|---|---|---|
| (everyone's starting point, 50 percent) | 50 | $8/50=16$ percent |
| 78 percent | 70 | $8/30=27$ percent |
| 38 percent | 30 | $8/70=11$ percent |

- **The repair** is possible here because listeners' support can be observed and nobody without a radio could listen: subtract the gain from what listeners say.
- **When some people listen everywhere,** averages alone cannot do this ([persuasion bounds](#persuasion-bounds)).
- **Trap:** dividing by everyone's starting point assumes that listeners start where everyone starts.

*Lessons:* [4.5](lessons/04-05-media-and-persuasion.md), [4.7](lessons/04-07-vote-buying-in-the-field.md)

### Channel entry design

**Compare the change in the vote where a new channel arrived with the change where it did not** ([4.5](lessons/04-05-media-and-persuasion.md)). It is a [difference-in-differences](../econometrics/reference.md#difference-in-differences) on a rollout.

- **Estimand:** the effect on a town's vote of having the channel available.
- **Identifying assumption:** without the channel, both kinds of town would have moved alike ([parallel trends](../econometrics/reference.md#parallel-trends)).
- **Entry is chosen, not drawn.** Companies add channels where the system has room and the market looks promising. In the [Fox News study](#fox-news-by-entry) larger cable systems and, given size, more Republican areas got the channel first. Its claim is therefore conditional: among similar systems in the same area, who got it was as good as chance.
- **Estimator:** the difference of changes, with controls for the cable system and effects for the area.
- **What would falsify it:** the two kinds of town already moving apart *before* the channel came.
- **Whom it is about:** everyone in towns that got the channel early, viewers or not.
- **With two elections and one window of entry** this is a two-by-two, not [staggered adoption](#staggered-political-reform) ([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)).
- **Trap:** controls do not make entry random. They choose which towns to compare, so look at what those towns did before entry, on the best data there is.
- **Trap:** a gap in *levels* between the two kinds of town is allowed. A gap in changes is not.

*Lessons:* [4.5](lessons/04-05-media-and-persuasion.md)

### Channel position instrument

**Use a channel's number in the cable line-up, which changes how often people stumble on it, to move viewing** ([4.5](lessons/04-05-media-and-persuasion.md)).

- **Estimand:** the effect on the vote of a little more viewing.
- **Comparison:** places where the channel has a low number against places where its number is high.
- **Identifying assumption** ([instrument](../econometrics/reference.md#instrumental-variable), [exclusion](../econometrics/reference.md#exclusion-restriction)): the number is unrelated to local politics, and affects votes only by changing how much people watch.
- **Estimator:** the effect of the number on votes over its effect on minutes watched.
- **What would falsify it:** numbers that predict votes cast *before the channel existed*. Showing that the number predicts viewing tests another thing, its strength.
- **Whom it is about:** casual viewers, whose watching depends on where the channel sits ([compliers](../econometrics/reference.md#late)). Devoted viewers find it at any number.
- **Run on data:** [Fox News by position](#fox-news-by-position). What it says about the *whole* channel is a [further question](#marginal-viewers-against-the-whole-channel).

*Lessons:* [4.5](lessons/04-05-media-and-persuasion.md)

### Persuasion bounds

**What the data alone allow for the persuasion rate when people differ in how open they are** ([4.5](lessons/04-05-media-and-persuasion.md)). Sung Jae Jun and Sokbae Lee, "Identifying the Effect of Persuasion" (*Journal of Political Economy*, 2023; preprint read).

Drop the common rate. Assume only that the design is sound and that the message puts nobody off. In the symbols of the [persuasion rate](#persuasion-rate), the rate for *everyone* who would not have acted anyway lies between

$$\frac{y_T-y_C}{1-y_C}\quad\text{and}\quad\frac{\min(1,\,y_T+1-e_T)-\max(0,\,y_C-e_C)}{1-\max(0,\,y_C-e_C)} .$$

- **Why it is wide:** the comparison reveals persuasion only among people whose listening *depends* on the signal. Those who never listen, and those who listen anywhere, are never seen both ways.
- **It collapses to one number** only when everyone is reached in one place and nobody in the other, $e_T-e_C=1$.
- **Real case:** New Haven's canvass ([4.1](lessons/04-01-turnout-field-experiments.md)) has a usual rate of 15.6 percent. The data confine the rate for all voters only to between 4.3 and 100 percent.
- **What needs no such bounds:** the effect *per person reached*, for people reached because of the signal.
- **Trap:** a bigger sample does not narrow the range. It comes from what is never observed.
- **Trap:** the middle of the range is not a best guess.

*Lessons:* [4.5](lessons/04-05-media-and-persuasion.md)

### Social-desirability bias

**People deny in a survey what might shame them or get them into trouble, so the count comes out too low** ([4.6](lessons/04-06-measuring-what-nobody-admits.md)).

If a share $s$ of the population has the trait, a share $\ell$ of those people deny it, and hardly anyone confesses falsely, then

$$\text{the direct question reports } s(1-\ell),\qquad\text{a bias of } -\ell s .$$

- **In the terms of [1.3](lessons/01-03-measurement-before-identification.md)'s [two error rates](#misclassified-binary-variable):** the share of true yeses recorded as no is $e_1=\ell$, and $e_0\approx0$.
- **It is not [classical error](../econometrics/reference.md#classical-measurement-error).** It runs one way, and more interviews only make the wrong number more precise.
- **For things people like to claim** it runs upward: [overreported turnout](#overreported-turnout) ([1.3](lessons/01-03-measurement-before-identification.md)).
- **Refusals** are a second, separate problem.
- **Nobody knows $\ell$ beforehand,** and the choice between methods turns on it ([price of indirect questions](#price-of-indirect-questions)).
- **Where it bites:** offers of money for votes; bribes ([bribe surveys](#bribe-surveys), [5.1](lessons/05-01-measuring-corruption.md)); saying in an interview, where it costs nothing, that one would punish a corrupt politician ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)); offers reported after a campaign has taught people what to answer ([4.7](lessons/04-07-vote-buying-in-the-field.md)).
- **Remedies:** a [list experiment](#list-experiment), [randomized response](#randomized-response), an [endorsement experiment](#endorsement-experiment), or a record.

*Lessons:* [4.6](lessons/04-06-measuring-what-nobody-admits.md), [1.3](lessons/01-03-measurement-before-identification.md), [5.1](lessons/05-01-measuring-corruption.md), [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)

### List experiment

**Half the sample counts how many harmless items are true of them, the other half counts the same items plus the sensitive one; the difference in means is the share with the secret** ([4.6](lessons/04-06-measuring-what-nobody-admits.md)).

- **Target:** a prevalence $s$, for the population sampled. Never an answer about one person.
- **Estimator,** with $\bar Y$ a group's mean count, $V$ its variance and $n$ its size:

$$\hat s=\bar Y_{\text{long}}-\bar Y_{\text{short}},\qquad \text{s.e.}=\sqrt{\frac{V_{\text{long}}}{n_{\text{long}}}+\frac{V_{\text{short}}}{n_{\text{short}}}} .$$

- **In words:** the groups were made alike by lot, so the longer list can average more only because of the people for whom the extra item is true.
- **Assumptions beyond the lot** (Graeme Blair and Kosuke Imai, *Political Analysis*, 2012): no [list design effect](#list-design-effect); no lies inside the list, likeliest at [the two ends](#floor-and-ceiling-effects).
- **What would falsify it:** [impossible counts](#impossible-counts-test), or a known total that it misses.

**Example** (invented Istermoy, 1,000 people per group): the short list averages 1.32 (variance 0.66), the long one 1.50 (0.81). So $\hat s=0.18$, standard error $\sqrt{(0.81+0.66)/1000}=0.038$. Asked directly, 7 percent say yes (0.8). The gap is 11 points (3.9), which this survey could only just have found.

**Reading it beside a direct question** (report both):

| The list figure is | It suggests |
|---|---|
| above the direct one | concealment, if the gap is large for its standard error and the list passes its test |
| close to it | weak evidence of honesty: lists leave bias behind too |
| below it, for something people hide | trouble with the list, or noise |

- **A real gap:** after Nicaragua's 2008 municipal elections 2 percent of registered voters said directly, and 24 percent through a list, that they had been *offered* a gift or service for their vote (Ezequiel Gonzalez-Ocantos and coauthors, *American Journal of Political Science*, 2012; abstract only, no standard error seen).
- **Its cost:** [price of indirect questions](#price-of-indirect-questions). **Its record:** [264 pairs](#list-and-direct-answers-compared), [Mississippi](#mississippi-validation).
- **An ancestor:** D. Raghavarao and W. T. Federer's block totals (1979).
- **Trap:** fix the verb. Being *offered* money, *taking* it, *voting* for it and [turning out](../institutions-and-development/reference.md#vote-buying-and-turnout-buying) for it are four targets. A quarter of Nicaragua's voters did not "sell their votes".

*Lessons:* [4.6](lessons/04-06-measuring-what-nobody-admits.md)

### List design effect

**Adding the sensitive item changes how people answer the harmless ones** ([4.6](lessons/04-06-measuring-what-nobody-admits.md)).

- **What it breaks:** the first of the [list experiment](#list-experiment)'s two assumptions. The difference in means then measures nothing in particular, and can err either way.
- **How to look for it:** the [impossible-counts test](#impossible-counts-test). It sees some cases, not all.
- **Example** (invented Celumbar): the lists have equal means, so $\hat s=0$, yet 5 percent said yes directly and 4 points more people answer "none" on the long list. The list did not find zero. It broke.
- **Trap (words):** not the [design effect](#design-effect-applied) of [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md), which is about clusters.

*Lessons:* [4.6](lessons/04-06-measuring-what-nobody-admits.md)

### Floor and ceiling effects

**At the two ends of a list a truthful count gives the answer away, so people shade it** ([4.6](lessons/04-06-measuring-what-nobody-admits.md)).

| End | Who | What she says | Why |
|---|---|---|---|
| floor | has the trait; no harmless item is true of her | "none" and not "one" | "one" feels like a confession |
| ceiling | has the trait; every harmless item is true of her | one fewer than the full count | the full count *is* a confession |

- **Direction:** both push the [list estimate](#list-experiment) *down*.
- **What a floor costs:** the share at zero, times the share of them who have the trait, times the share of *those* who lie.
- **Cure:** few people at either end. Mix common items with rare ones, ideally ones that seldom go together, which also cuts the variance.
- **The [impossible-counts test](#impossible-counts-test) does not see it.** A count lowered by one leaves no impossible pattern.
- **Trap:** choosing only rare items "so that nobody feels singled out", or only common ones. The first fills the floor, the second the ceiling.

*Lessons:* [4.6](lessons/04-06-measuring-what-nobody-admits.md)

### Impossible-counts test

**One more item can raise a person's count by 0 or 1 and by nothing else, so some patterns cannot occur unless the harmless answers were disturbed** ([4.6](lessons/04-06-measuring-what-nobody-admits.md)).

For every $y$, writing the *shares* of people whose count is at most that number,

$$\text{short}(\le y-1)\;\le\;\text{long}(\le y)\;\le\;\text{short}(\le y).$$

- **In words:** "at most $y$" cannot be commoner on the long list than on the short one, nor rarer than "at most $y-1$" on the short one.
- **A breach too large for chance** means a [list design effect](#list-design-effect). Allow for the number of comparisons made.
- **A pass proves little.** Small samples hide breaches, so do shifts that cancel, and lies at the [ends of the list](#floor-and-ceiling-effects) leave nothing impossible.

**Example** (invented Celumbar, 2,000 people per list), percent with at most that count:

| | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Short list | 16 | 58 | 94 | 100 |
| Long list | 20 | 60 | 90 | 98 |

The first two columns breach the right-hand limit. At zero the gap is 4 points, 3.3 standard errors.

- **In practice:** of 166 lists that could be tested, 160 passed ([264 pairs](#list-and-direct-answers-compared)). [Mississippi's](#mississippi-validation) did not.
- **Source:** Blair and Imai (2012).

*Lessons:* [4.6](lessons/04-06-measuring-what-nobody-admits.md)

### Randomized response

**A private coin or die decides whether the respondent answers truthfully or gives a set reply, so a yes convicts nobody** ([4.6](lessons/04-06-measuring-what-nobody-admits.md)).

*Forced version.* The device says "answer truthfully" with probability $p$, "say yes, whatever the truth" with probability $r$, and otherwise "say no". If a share $\hat\lambda$ of $n$ people say yes,

$$\hat s=\frac{\hat\lambda-r}{p},\qquad \text{s.e.}=\frac1p\sqrt{\frac{\hat\lambda(1-\hat\lambda)}{n}} .$$

- **In words:** take away the yeses the device ordered, then scale up for those who never got to speak for themselves.
- **Assumption:** people obey the device. A check question about the coin tests it.
- **What one yes reveals,** by [Bayes' theorem](../prob-stat-refresher/reference.md#bayes-theorem): $\Pr(\text{trait}\mid\text{yes})=s(p+r)/\lambda$. That raises the odds: grounds for suspicion, not proof.
- **Real case,** [Mississippi](#mississippi-validation): heads meant "say yes", so $p=r=\tfrac12$. Of those who answered 68.5 percent said yes, hence $(0.685-0.5)/0.5=37$ percent.
- **Warner's original** (Stanley Warner, *Journal of the American Statistical Association*, 1965) is another device: it randomizes *which of two opposite questions* is answered. If the sensitive one comes up with probability $p\ne\tfrac12$, then $\hat s=\dfrac{\hat\lambda-(1-p)}{2p-1}$.
- **Trap:** using one version's formula for the other. Ask what a person *without* the trait says in each case.
- **Trap (notation):** $p$ is no p-value here, and $\lambda$ is not the [reliability](#reliability-of-a-control) of [1.3](lessons/01-03-measurement-before-identification.md).

*Lessons:* [4.6](lessons/04-06-measuring-what-nobody-admits.md), [5.1](lessons/05-01-measuring-corruption.md)

### Endorsement experiment

**Everyone rates a policy; a random half first hears that some group backs it; the difference is support for the group** ([4.6](lessons/04-06-measuring-what-nobody-admits.md)).

- **Target:** *support*, on a rating scale. It never asks about the secret, and does not count how many people did something.
- **Identifying assumption:** the draw is fair, and the endorsement moves the rating only through what people think of the endorser.
- **To turn it into a share** takes a statistical model (Will Bullock, Kosuke Imai and Jacob Shapiro, *Political Analysis*, 2011; abstract only).
- **In [Mississippi](#mississippi-validation)** it missed by 2.8 points on average, but typically by 10.7: right on average, noisy county by county.
- **Trap:** reading the effect as the share who support the group.

*Lessons:* [4.6](lessons/04-06-measuring-what-nobody-admits.md)

### Price of indirect questions

**Cover is noise, and noise is paid for in respondents** ([4.6](lessons/04-06-measuring-what-nobody-admits.md)).

With $N$ people in all:

| Method | Variance | Bias |
|---|---|---|
| direct question | $d(1-d)/N$, at most $1/(4N)$, where $d=s(1-\ell)$ is the share who say yes | $-\ell s$ |
| [list](#list-experiment), split evenly | $2(V_{\text{long}}+V_{\text{short}})/N$ | none, if its assumptions hold |
| [randomized response](#randomized-response), forced | $\lambda(1-\lambda)/(Np^2)$ | none, if people obey the device |

($s$: true share; $\ell$: share of those who deny it; other symbols as in the linked entries.)

- **Typical ratio:** a list is about 14 times as variable as a direct question when half the population has the trait (Graeme Blair, Alexander Coppock and Margaret Moor, 2020). A rare yes is cheap to measure directly, so the ratio is then larger: 45 in invented Istermoy, where 7 percent say yes.
- **Judge by total error,** $\sqrt{\text{bias}^2+\text{variance}}$ ([bias-variance decomposition](../statistical-learning/reference.md#bias-variance-decomposition)). The direct question is precise about the wrong number, the list vague about the right one. In a small survey the wrong number can be closer.
- **Where the two tie:** $N^*=\dfrac{2(V_{\text{long}}+V_{\text{short}})-d(1-d)}{(\ell s)^2}$. Below it the direct question has the smaller total error, above it the list.
- **The catch:** $N^*$ rests on $\ell$, which nobody knows before the survey, and on the list's being unbiased.
- **Trap:** "the list, because it is unbiased", or "the direct question, because it is precise". Precision is not closeness.

*Lessons:* [4.6](lessons/04-06-measuring-what-nobody-admits.md)

### Displacement as interference

**Offers pushed out of campaign villages into the villages next door: the treatment changes its own comparison group** ([4.7](lessons/04-07-vote-buying-in-the-field.md)). It is [interference between units](#interference-between-units) ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)), here measured.

Let $\tau_{\text{in}}$ be the campaign's effect in villages that get it and $\tau_{\text{next}}$ its effect in untreated villages of the same district, *both against districts with no campaign at all*. Comparing villages inside a district finds

$$\tau_{\text{in}}-\tau_{\text{next}} .$$

| Neighbours | The inside comparison |
|---|---|
| offers fall by $a$ in campaign villages and rise by $h$ next door | finds $-(a+h)$: the harm next door is counted as success |
| move the *same* way | hides some or all of the effect |
| do not move | is right |

**Example** (invented Cimberel, offers per 100 voters): 20 in untouched districts; in half-treated ones 14 in campaign villages and 26 in the rest. Inside the district, $14-26=-12$. Against untouched districts, $\tau_{\text{in}}=-6$ and $\tau_{\text{next}}=+6$. The district as a whole: $(14+26)/2=20$, no change.

- **The same-way case is real:** gifts from challengers in [Uganda](#anti-vote-buying-campaigns), $0.06-0.05=0.01$ standard deviations inside parishes.
- **Cure:** [two draws](#two-stage-randomization).
- **Also in an audit lottery:** untreated places can be reached by what moved out of the treated ones ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)).
- **Trap:** a lottery makes neighbouring villages alike beforehand. It does not keep the campaign out of them.

*Lessons:* [4.7](lessons/04-07-vote-buying-in-the-field.md), [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)

### Two-stage randomization

**Draw districts first, leaving some untouched; then, inside some of the others, draw which villages are left out** ([4.7](lessons/04-07-vote-buying-in-the-field.md)).

- **Estimand:** the effect of assigning a *place* to the campaign, on the place itself and on its untreated neighbours.
- **Comparison:** each kind of village against the untouched districts.
- **Identifying assumption:** both draws are fair, and nothing leaks *between* districts.
- **Estimator:** differences in means, with errors [clustered](../econometrics/reference.md#cluster-robust-variance) by district, the unit of the first draw ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)).

| Question | Comparison |
|---|---|
| what did the campaign do where it went? | campaign villages against untouched districts |
| what did it do next door? | left-out villages against untouched districts |
| what would treating *everyone* do? | fully treated districts against untouched ones ([effect of treating everyone](#effect-of-treating-everyone)) |

- **What it catches:** left-out villages that differ from untouched ones. That falsifies the simple comparison inside a district ([displacement](#displacement-as-interference)).
- **What would falsify the design itself:** a leak from one district to another.
- **Be wary** of offers that fall only in a survey, after a campaign has taught people what to answer ([social desirability](#social-desirability-bias)).
- **Whom it is about:** places where a party or civic group agreed to take part, in one campaign and one election, before parties adapt.
- **Real case:** Uganda, 918 parishes, a third with no campaign; in the rest, the share of polling stations treated was itself drawn ([anti-vote-buying campaigns](#anti-vote-buying-campaigns)).

*Lessons:* [4.7](lessons/04-07-vote-buying-in-the-field.md)

### Share of votes cast against share of registered

**The same votes divided by those who voted, or by everyone on the register** ([4.7](lessons/04-07-vote-buying-in-the-field.md)).

- **Why it matters:** a party's share *of votes cast* falls if its supporters switch, and also if they stay home. Per *registered* voter the two can be told apart.

**Example** (invented Kestimune, per 100 registered voters):

| Villages | Party A | Party B | Stayed home | A's share of votes cast |
|---|---|---|---|---|
| without the campaign | 36 | 28 | 36 | $36/64=56.25$ percent |
| with it | 30 | 30 | 40 | $30/60=50.0$ percent |

A is down 6 per 100 registered: B is up 2, and 4 more stay home.

- **How much of the 6.25 points is staying home?** Take those four first and it is 2.9, with 3.3 from switching. Take the switchers first and it is 3.1 and 3.1. The split depends on the order.
- **These are net flows.** Totals never show who moved.
- **What each part points to:** [paying for votes and paying for turnout](../institutions-and-development/reference.md#vote-buying-and-turnout-buying) are different trades. If a party had been paying opponents for *votes*, refusing the money frees them to switch. If it had been paying passive supporters to *turn out*, refusing it keeps them home.
- **A letter about ballot secrecy** could reach only the first trade, since anyone can see who turned out ([secrecy and monitoring experiments](#secrecy-and-monitoring-experiments)).
- **Relative:** [turnout denominators](#turnout-denominators) ([1.3](lessons/01-03-measurement-before-identification.md)).
- **Trap:** "its share fell, so its voters went to the rival."

*Lessons:* [4.7](lessons/04-07-vote-buying-in-the-field.md)

### Experiments that could change a result

**A field experiment on an election can alter who governs people who never agreed to take part** ([4.7](lessons/04-07-vote-buying-in-the-field.md)).

- **The arithmetic** worth doing first:

$$\text{worst case in votes}=\text{units treated}\times\text{voters per unit}\times\text{effect},$$

  with every added vote going the same way. Compare it with the margin that must not be reached. Use the upper end of the plausible effect, not only the expected one.
- **What a review board weighs:** the risk to *participants*. A changed result falls on everybody.
- **Ways to lower the risk, each with a price:**

| Change | Price |
|---|---|
| fewer places treated | precision ([minimum detectable effect](#minimum-detectable-effect)) |
| only strongholds, or races not expected to be close | the study speaks only of such places |
| saying who sent the message, and why | it may change the response |

- **How others drew the line.** Leonard Wantchekon argued that his 2001 study in Benin could not change the result: the national race was lopsided, and all eight districts were strongholds ([randomized platforms](#randomized-platforms)). The [Montana mailer](#montana-mailer) is the standing dispute.
- **The profession's rule:** the American Political Science Association's principles of 2020 ask researchers to weigh effects on political processes as well as on participants, and to answer for more than a review board requires.
- **Where the argument goes on:** influencing people without telling them is [`ethics` 2.3](../ethics/lessons/02-03-humanity-autonomy-and-the-lie.md)'s ([mere means and possible consent](../ethics/reference.md#mere-means-and-possible-consent), [deception](../ethics/reference.md#deception-and-coercion-as-mere-means)); whether votes should be tradable is [`philosophy-of-economics` 5.2](../philosophy-of-economics/lessons/05-02-repugnant-markets-and-blocked-exchanges.md)'s ([blocked exchanges](../philosophy-of-economics/reference.md#blocked-exchanges)).
- **No verdict here:** this course supplies the arithmetic and the questions.

*Lessons:* [4.7](lessons/04-07-vote-buying-in-the-field.md)

**Module 5 · Corruption, institutions and economic shocks (lessons 5.1–5.6)**

### Choosing a corruption measure

**Start from the purpose, then ask what the measure's error goes with** ([5.1](lessons/05-01-measuring-corruption.md)). Nobody counts corrupt acts, so every measure watches something nearby.

**First settle the target.** Corruption here is public office used for private gain, which is wider than the sale of a government good for a bribe in [`institutions-and-development` 5.1](../institutions-and-development/lessons/05-01-corruption-as-an-equilibrium.md). Then choose: *amount or prevalence* (money lost, or officials involved), *level or change*. A measure of one is not a measure of the others ([construct validity](#construct-validity)).

| Measure | Built from | Its error goes with | Good for |
|---|---|---|---|
| [Perception index](#perception-index) | expert and business opinion, averaged | whatever else shapes opinion: income, growth, scandals, press freedom | what decision-makers believe; broad comparisons, allowing for its margins |
| [Missing expenditure](#missing-expenditure), [tracking](#expenditure-tracking-survey) | the books against an independent count | the benchmark: engineers' prices, normal losses, lost receipts | one programme, in money; differences between groups |
| [Surveys of bribes paid](#bribe-surveys) | people who paid | silence; those who gave up are not asked | petty corruption, the price of a bribe |
| [Convictions](#convictions-as-enforcement) | courts | how hard anyone looked | enforcement |

- **Why the third column matters most:** an error that goes with nothing blurs or shrinks an estimate. An error that goes with income, or with how hard anyone looked, can invent a finding ([halo](#halo-in-a-perception)).
- **Validation:** check a measure against something counted another way in the same places, as [Olken did](#perceptions-against-measured-spending).
- **Trap:** taking any one row for corruption itself. Each watches something nearby.

*Lessons:* [5.1](lessons/05-01-measuring-corruption.md)

### Perception index

**A score for how corrupt a country's public sector *looks* to experts and businesspeople, averaged over several sources** ([5.1](lessons/05-01-measuring-corruption.md)).

- **Target:** beliefs. It does not count bribes. Where belief is the target, it is the right measure.
- **The standing example:** Transparency International's index for 2025, published 10 February 2026. It covers 182 countries, from 0 (highly corrupt) to 100 (very clean), and averages at least three of 13 sources.
- **Margins:** each score has a **90 percent** interval. Mexico, 27 (24.6 to 29.4), and Nigeria, 26 (23.6 to 28.4), hold different ranks and overlapping intervals.
- **Score, not rank.** A rank also moves when *other* countries are added, dropped or rescored, so the producers point readers to the score.
- **Error model:** true corruption, plus whatever else the judges notice, plus noise ([halo](#halo-in-a-perception)).
- **How far it tracks experience** is disputed: [perception indices and experienced bribery](#perception-indices-and-experienced-bribery).
- **Trap (direction):** on the published scale a higher number is *cleaner*. In 5.1's formulas a higher $P$ is *more* corrupt.
- **Who builds and uses such indices:** [`institutions-and-development`'s card](../institutions-and-development/reference.md#perception-index).

*Lessons:* [5.1](lessons/05-01-measuring-corruption.md)

### Missing expenditure

**What the books say a project cost, set against an independent estimate of what is actually there** ([5.1](lessons/05-01-measuring-corruption.md)).

$$g=\log(\text{reported cost})-\log(\text{engineers' estimate}).$$

- **Reading $g$:** it lies between the loss as a share of the bill, $1-e^{-g}$, and the loss as a share of what was built, $e^{g}-1$. A road billed at 60 and worth 45 has $g=0.288$: 25 percent of the bill, 33 percent of the road.
- **How the benchmark is built** (Benjamin Olken's Indonesian roads): engineers took core samples to estimate rock, sand and gravel, priced them at local suppliers and added wages. Four test roads showed how much material building loses without any theft.

**What an error in the benchmark does.** If true costs are $k$ times the engineers' figure on every project, every gap is too large by $\log k$. The *level* is wrong, and the *difference* between two groups of projects is untouched. *In words:* trust the comparison before the level.

**Example** (invented Moskerane, three roads told of an audit and three not; true costs 10 percent above the engineers' figure):

| Mean log gap | No audit | Audit | Difference |
|---|---|---|---|
| Engineers' prices right | 0.327 | 0.141 | $-0.186$ |
| Costs 10 percent higher everywhere | 0.232 | 0.046 | $-0.186$ |
| Costs 10 percent higher only where there was no audit | 0.232 | 0.141 | $-0.090$ |

- **What breaks the comparison:** prices or losses that differ between the groups (third row).
- **What it gets wrong in both directions:** it counts waste as theft, and it misses a kickback paid out of an honest price.
- **As an outcome** it carries the [audit-threat experiment](#audit-threat-experiment) ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)); as a yardstick, the check on [villagers' opinions](#perceptions-against-measured-spending).
- **Trap:** the level is not a theft rate.
- **Other uses:** [`institutions-and-development`'s card on audit-based measures](../institutions-and-development/reference.md#audit-based-measure).

*Lessons:* [5.1](lessons/05-01-measuring-corruption.md), [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md), [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)

### Expenditure tracking survey

**Follow one grant from the treasury to the place it is meant for, and record what arrives** ([5.1](lessons/05-01-measuring-corruption.md)).

- **Needs two ledgers:** what was owed or released, and what was received.
- **Recorded as** the share of the entitlement that arrives, or the amount that does not. [The two can move differently](#share-and-amount-missing).
- **Its error goes with the benchmark:** what counts as the entitlement, and receipts that were lost rather than stolen.
- **The case:** Uganda's per-pupil school grant ([Reinikka and Svensson](#share-and-amount-missing)).
- **Trap:** it covers one grant, not a country's education budget.

*Lessons:* [5.1](lessons/05-01-measuring-corruption.md)

### Bribe surveys

**Ask firms or households what they paid** ([5.1](lessons/05-01-measuring-corruption.md)).

- **Good for** petty corruption and the price of a bribe.
- **Two gaps, each with a direction:**
  - *Silence.* Some payers will not admit it, which pulls the figure down. Hence covered questions, such as [list experiments](#list-experiment) and [randomized response](#randomized-response) ([4.6](lessons/04-06-measuring-what-nobody-admits.md); [social desirability](#social-desirability-bias)).
  - *Those who gave up.* A shop that stopped trying for a licence never paid, and is not in the answers.
- **Against opinion:** reported experience of bribery predicts perception indices only weakly ([the dispute](#perception-indices-and-experienced-bribery)).
- **Trap:** reading a survey of payers as a measure of all corruption. Embezzlement and padded contracts have no payer to ask.

*Lessons:* [5.1](lessons/05-01-measuring-corruption.md)

### Convictions as enforcement

**Court records count the catching as well as the crime** ([5.1](lessons/05-01-measuring-corruption.md)).

If only the guilty are convicted,

$$\text{convictions per official}=\text{share who are corrupt}\times\text{share of the corrupt who are caught}.$$

- **So a rise can mean** more corruption, more enforcement, or both. One number cannot say which factor moved.
- **Good for** judging enforcement itself, read beside the number of cases opened.
- **What hides in the second factor:** how far courts and police reach ([capacity as a confounder](#capacity-as-a-confounder)).
- **Trap:** reading the count as prevalence.

*Lessons:* [5.1](lessons/05-01-measuring-corruption.md)

### Halo in a perception

**The part of an expert score that comes from something other than the thing scored, such as how well business is doing** ([5.1](lessons/05-01-measuring-corruption.md)).

Let the index be $P=C+hG+e$ (higher means more corrupt) and the truth $Y=\beta C+\gamma G+u$.

| Symbol | Means |
|---|---|
| $C$ | true corruption, variance $V_C$ |
| $G$ | something else that judges notice, variance $V_G$ |
| $h$ | the halo: how much of $G$ leaks into the score |
| $e$ | noise, variance $V_e$ |
| $\beta,\ \gamma$ | effects of $C$ and of $G$ on the outcome |

With $C$, $G$, $e$ and $u$ unrelated, a large sample gives the slope of $Y$ on the index alone as

$$\frac{\beta V_C+h\,\gamma\,V_G}{V_C+h^2V_G+V_e}.$$

- **In words:** noise and halo in the denominator shrink the answer; the halo in the numerator adds a piece that has nothing to do with corruption. That piece is [omitted-variable bias](../econometrics/reference.md#omitted-variable-bias), with $G$ omitted.
- **No halo ($h=0$):** [classical error](../econometrics/reference.md#classical-measurement-error), and the slope only shrinks. Attenuation is the *optimistic* case.
- **With a halo** it can shrink, grow or change sign. If corruption does nothing ($\beta=0$), it takes the sign of $h\gamma$.
- **Holding $G$ fixed** leaves $\beta V_C/(V_C+V_e)$: the halo is gone, the shrinkage stays. It needs $G$ to be known and [well measured](#reliability-of-a-control).

**Example** (invented Colundra: $\beta=-0.5$, $\gamma=1$, $V_C=V_G=1$, $V_e=0.36$):

| Index | Slope |
|---|---|
| halo $h=0.8$ | $0.3/2=+0.15$: the sign is reversed |
| no halo, or $G$ held fixed | $-0.5/1.36=-0.37$ |
| halo $0.8$, corruption harmless | $0.8/2=+0.40$ |

The slope passes through zero at $h=0.5$. The index's correlation with true corruption is 0.71, which is no defence: what matters is what the rest of it goes with.

- **An instrument** cures noise. It cures a halo only if it is unrelated to whatever else the raters noticed. Two scores with a common halo cannot repair each other ([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)).
- **A cousin:** judges who score the outcome itself ([error that moves with the outcome](#error-that-moves-with-the-outcome)).
- **Notation:** $h$ is a bandwidth in Module 2, and $C$ is an audit's *finding* in [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md).
- **Trap:** "measurement error makes my estimate conservative." Only if the error is unrelated to everything else in the equation.

*Lessons:* [5.1](lessons/05-01-measuring-corruption.md), [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)

### Capacity as a confounder

**A weak state may leak more money *and* catch fewer thieves, so its court records look clean** ([5.1](lessons/05-01-measuring-corruption.md)).

- **[State capacity](../comparative-politics/reference.md#state-capacity)** ([`comparative-politics` 2.1](../comparative-politics/lessons/02-01-what-a-state-is-and-state-capacity.md); here, how far courts and police reach) can move three things at once: corruption, its detection, and growth.
- **For convictions:** it is the second factor in [convictions per official](#convictions-as-enforcement).
- **For an index:** if capacity also helps growth, an index that tracks capacity goes with growth whatever bribes do. Here capacity plays the part of $G$ in the [halo formula](#halo-in-a-perception).
- **Trap:** "few convictions, clean government."

*Lessons:* [5.1](lessons/05-01-measuring-corruption.md)

### Audit-lottery design

**A lottery decides whose books are opened and when, so towns whose report came out just *before* an election can be compared with towns whose report came out just *after* it, at the same finding** ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)).

- **Estimand:** the [effect of disclosure](#effect-of-disclosure) on whether the mayor is re-elected, at a given finding. It is not the effect of being corrupt.
- **Comparison:** same finding, different side of the election date. The second mayor shows how the first would have done had voters not been told.
- **Identifying assumption:** at a given finding, towns audited before and after the vote would have voted alike without the reports, and auditors would have found the same on either date. *In words:* the calendar is random; the corruption is not.
- **Estimator:** [electoral punishment](#electoral-punishment), the coefficient on release times finding.
- **What would falsify it:** traits fixed before the audit, such as the mayor's last margin, that differ across the election date; or average findings that do.
- **Whom it is about:** mayors allowed to run again, in the kind of town that was in the draw, at that election.

**Two tempting comparisons that fail:**

| Comparison | What goes wrong |
|---|---|
| Corrupt against clean, among reports already out | mixes disclosure with everything else about corrupt towns |
| Audited against never audited | loses the finding: nobody knows what the other books would have shown |

- **Why a lottery at all:** a scandal usually surfaces because someone wanted it to, so mayors hit by scandal differ beforehand ([selection into political treatment](#selection-into-political-treatment)). In [`political-institutions` 6.2](../political-institutions/lessons/06-02-delegation-and-oversight.md)'s terms the lottery is a [police patrol and a scandal a fire alarm](../political-institutions/reference.md#police-patrols-and-fire-alarms).
- **The study:** [Brazil, 2004](#ferraz-and-finan-on-brazils-audits). The same lotteries also show what a past audit does to later conduct ([three claims in one paper](#three-claims-in-the-brazilian-audit-study), [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)).
- **Its sister design** draws lots over the *threat* of an audit and studies officials, not voters: the [audit-threat experiment](#audit-threat-experiment).
- **Trap:** "the lottery randomized everything in the study." It drew the date. Corruption and radio stations belong to the towns.

*Lessons:* [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md), [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [3.1](lessons/03-01-term-limits-and-accountability-tested.md), [3.4](lessons/03-04-political-budget-cycles-estimated.md), [5.1](lessons/05-01-measuring-corruption.md)

### Effect of disclosure

**What telling voters what an audit found does to the vote, as against what being corrupt does** ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)).

- **Contrast:** the report published before voters choose, against the same finding published after.
- **Two versions:** the *average* effect of release over all findings, and [punishment](#electoral-punishment), the effect on mayors found corrupt minus the effect on mayors found clean.
- **It is a total effect.** It runs through every use made of the report, whether by voters, by a rival or by the mayor's own campaign.
- **The gap between corrupt and clean mayors when voters were *not* told** has no causal reading.
- **Trap:** calling it "the effect of corruption on votes".

*Lessons:* [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)

### Electoral punishment

**How much more release costs a mayor found corrupt than a mayor found clean** ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)).

Let $A=1$ if the report came out before the vote, $C=1$ if it found corruption, and $\bar Y$ the share of mayors re-elected in a cell. Then

$$\text{punishment}=\bigl(\bar Y_{A=1,C=1}-\bar Y_{A=0,C=1}\bigr)-\bigl(\bar Y_{A=1,C=0}-\bar Y_{A=0,C=0}\bigr),$$

which is the coefficient on $A\times C$ when $Y$ is regressed on $A$, $C$ and $A\times C$. It is a [difference-in-differences](../econometrics/reference.md#difference-in-differences) in form, with a lottery behind one of the differences.

**The average can hide it.** If a share $q$ is found corrupt in each group,

$$\text{average effect of release}=\text{effect on the clean}+q\times\text{punishment}.$$

*In words:* release that helps clean mayors and hurts corrupt ones can average out to nothing.

**Example** (invented Oxtremel: 400 towns, 50 in each of eight cells; percent re-elected, report after to report before):

| | No radio | Radio | Both |
|---|---|---|---|
| Corrupt | 56 to 52: $-4$ | 56 to 36: $-20$ | $-12$ |
| Clean | 48 to 48: $0$ | 48 to 60: $+12$ | $+6$ |
| **Punishment** (s.e.) | $-4$ (14.1) | $-32$ (13.9) | $-18$ (9.9) |

- **Average effect:** $6+\tfrac12(-18)=-3$ points (5.0). A headline would say that audits do nothing.
- **The tempting comparison,** corrupt against clean among released reports, gives $44-54=-10$. It understates $-18$, because where voters were not told, corrupt mayors were 8 points *more* likely to win.
- **Standard error,** with independent cells of $n$ towns: the square root of the sum of $\bar Y(1-\bar Y)/n$ over the four cells. (Last column: half the root of the sum over all eight.)
- **If the finding is a count** of violations, the coefficient is *per extra violation*.
- **What it does not say** is why voters did it: [sanctioning or selection](#sanctioning-or-selection-from-votes).
- **Trap:** reading a small average effect as "voters do not respond". Split by what the report said first.

*Lessons:* [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md), [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)

### Sanctioning or selection from votes

**A lost election fits both motives a voter can have: to discipline, and to replace a bad type. Votes alone cannot tell them apart** ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)).

- **The two motives** are [sanctioning and selection](../political-economy/reference.md#sanctioning-and-selection), modelled in [`political-economy` 4.1](../political-economy/lessons/04-01-elections-as-accountability.md). Both predict the same lost votes.
- **Where they part:** sanctioning works through fear, so it should also show in what officials *do* when they expect an audit and can still run ([last-term tests](#term-limit-test), [3.1](lessons/03-01-term-limits-and-accountability-tested.md)).

| Hint that fear matters | Estimate | Why it is only a hint |
|---|---|---|
| Certain audits cut missing spending further where the village head faced an election within two years ([Olken](#olken-on-audited-village-roads)) | $-0.306$ log points (0.176), 428 villages | election dates were not drawn by lot |
| Brazilian mayors who could run again misappropriated 27 percent less than mayors who could not (Ferraz and Finan 2011; abstract only) | 27 percent | who is in a last term was not drawn by lot |

- **Trap:** reading either motive off a lost election.

*Lessons:* [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md), [3.1](lessons/03-01-term-limits-and-accountability-tested.md)

### Audit-threat experiment

**Randomize the *chance* of being audited, announce it before the money is spent, and measure how much goes missing** ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)). It estimates deterrence, the other margin of an audit.

- **Estimand:** the effect on [missing expenditure](#missing-expenditure) of a certain audit against the usual chance. In [`institutions-and-development` 4.4](../institutions-and-development/lessons/04-04-bureaucrats-selection-wages-and-the-honest-official.md)'s model it moves the detection chance $p$ ([evidence card](../institutions-and-development/reference.md#audit-probability-evidence)).
- **Comparison:** projects told in advance that an audit is certain, against projects at the usual chance.
- **Identifying assumption:** the draw; and no leakage from told to untold places. Officials in neighbouring villages talk, so whole subdistricts are assigned together and errors are [clustered](../econometrics/reference.md#cluster-robust-variance) there.
- **Estimator:** the difference in mean log gap between the two groups.
- **What would falsify it:** places that already differed before the announcement; conduct that changes in untold neighbours.
- **Whom it is about:** projects of that programme, under one announced audit. That is not a permanent policy.
- **The study:** [Olken's village roads](#olken-on-audited-village-roads).
- **Trap:** "this design has no politics in it." In Indonesia the findings were read out at a village meeting, so fear of voters and neighbours is part of the threat.

*Lessons:* [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md), [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)

### News relative to priors

**A report changes votes only by as much as it differs from what voters already believed, among those who take it in and believe it** ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)).

For voters who share a prior belief, suppose a report moves the mayor's support by

$$-k\,w\,d\,(R-m).$$

| Symbol | Means | If it is zero |
|---|---|---|
| $k$ | support lost per point of believed corruption | nobody minds |
| $d$ | share of voters who take the report in | nobody read it |
| $w$ | how far their belief moves toward the report | nobody believed it |
| $R-m$ | corruption reported, minus what voters already believed | everybody knew |

*In words:* a report matters only through its news. So a zero has **four readings**, and two more lie outside the formula: the setting, and [which results get published](#significance-filter) ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)).

**Example** (invented Cumbrisol, $k=0.6$ points of support per point of the budget believed wasted):

- *Survey.* Two imaginary mayors waste 50 percent and nothing, and respondents take both as given: $0.6\times50=30$ points.
- *Flier.* The report says 25 where voters expected 20; four in ten read it and move halfway: $-0.6\times0.5\times0.4\times5=-0.6$ points.
- A factor of 50 with one $k$: 10 times the contrast, 2 times the belief, 2.5 times the reach. With 2,000 voters per arm the trial's standard error is 1.6 points and its [minimum detectable effect](#minimum-detectable-effect) 4.4, so it would report "no effect".
- *Where it stops.* The two results *can* coexist among voters who punish. Voters who mind only when an interviewer asks would give 30 and 0, and this trial could not tell 0 from $-0.6$.

**Around the formula.** It is a device of this course for sorting explanations, not a published result.

- **Its twin:** [good news and bad news relative to priors](#good-news-bad-news-relative-to-priors) ([4.4](lessons/04-04-information-and-persuasion-experiments.md)) derives the weight $w$ from how unsure the voter was, and shows opposite reactions cancelling.
- **Field evidence that the prior matters:** the Mexican trial of [4.4](lessons/04-04-information-and-persuasion-experiments.md) ([coordinated trials](#coordinated-trials)), where the incumbent party's gain was larger where voters had been less sure and smaller where the audit was worse than they expected.
- **Trap:** a flier that moves nobody shows that *this dose of this news* did not move them, not that voters do not care.

*Lessons:* [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md), [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)

### Plausible exogeneity threshold

**How strong an instrument's *direct* effect on the outcome would have to be to explain its estimate away** ([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)). "Could there be another way?" is always answered yes. "How strong would it have to be?" has a number.

$Z$ is the instrument, $D$ the treatment, $Y$ the outcome. The first stage $\pi_1$ is the slope of $D$ on $Z$; the reduced form $\rho_1$ is the slope of $Y$ on $Z$; the instrument's estimate is $\hat\beta=\rho_1/\pi_1$ ([`econometrics` 3.6](../econometrics/lessons/03-06-instrumental-variables.md)). Let $Z$ also act on $Y$ directly, by $\eta$ per unit of $Z$. Then $\rho_1=\beta\pi_1+\eta$, so

$$\beta=\frac{\rho_1-\eta}{\pi_1}.$$

- **In words:** the effect vanishes exactly when $\eta=\rho_1$. To explain the whole estimate away, a detour must be as big as the reduced form itself, and a smaller one costs in proportion.
- **So report the reduced form,** in units a critic can judge.

**For [settler mortality](#settler-mortality-estimate)** ($\pi_1=-0.61$, $\rho_1\approx-0.573$, our arithmetic from the published figures). Per doubling of the old death rate, protection is 0.42 points lower and income is multiplied by $2^{-0.573}=0.67$.

| Direct loss of today's income per doubling | $\eta$ | What is left of 0.94 |
|---|---|---|
| none | 0 | 0.94 |
| 7 percent | $-0.1$ | 0.78 |
| 16 percent | $-0.256$ | 0.52, the least-squares figure |
| a third | $-0.573$ | 0 |

- **It ignores sampling error.** Timothy Conley, Christian Hansen and Peter Rossi ("Plausibly Exogenous", 2012) put standard errors on it.
- **Same bias, other form:** $\eta/\pi_1$ is the [exclusion bias](../econometrics/reference.md#weak-instrument) of [`econometrics` 3.8](../econometrics/lessons/03-08-weak-instruments-and-late.md).
- **Trap:** the third is a cut in *income*, not in log income.
- **Trap:** the threshold does not say whether such a detour exists. That is an argument about history and medicine, now with a target.

*Lessons:* [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md), [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)

### IV larger than OLS

**Four reasons an instrument can return more than least squares; the gap alone does not say which** ([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)).

| Reading | What happens | Condition |
|---|---|---|
| Noise in the treatment | least squares returns $\lambda\beta$; the instrument repairs that | [classical error](../econometrics/reference.md#classical-measurement-error), with reliability $\lambda$ |
| A [detour](#plausible-exogeneity-threshold) | the instrument's estimate is pushed up | the direct effect has the sign of the first stage (when the effect is positive) |
| Confounding that pulls least squares *down* | least squares is too low | the omitted cause goes with a high treatment and a low outcome, or the reverse |
| Other units | the instrument averages over the places it moved ([compliers](#whose-institutions-moved)) | the effect is larger there |

- **If noise were the whole story,** $\hat\beta_{OLS}/\hat\beta_{IV}=\lambda$. For [settler mortality](#settler-mortality-estimate) $0.52/0.94=0.55$: nearly half the variation in measured protection would be error.
- **What does not help:** the usual worry, rich countries buying better rules, pushes least squares *up*.
- **The authors' check on noise:** a second score, limits on the executive, as the instrument for protection gives 0.87 (0.16). That repairs only noise the two scores do not share; a common [halo](#halo-in-a-perception) survives it.
- **How usual it is:** Apoorva Lal and coauthors (*Political Analysis*, 2024) re-estimated 70 political-science designs. The instrument's estimate was larger in 97 percent, by a median factor of 3.4. For settler mortality the factor is 1.8.
- **Trap:** "larger than least squares, so the instrument removed the noise."

*Lessons:* [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)

### Listing the paths

**A four-step procedure for judging an instrument's [exclusion restriction](../econometrics/reference.md#exclusion-restriction)** ([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)).

1. **List.** Write down every arrow out of the instrument, and whatever may have *set* it.
2. **Look for traces.** For each, ask what else it predicts: a trait to hold fixed, or a place where the instrument could *not* have moved the treatment, so that any link to the outcome there must be a detour.
3. **Size it.** For what is left, give the size that would matter ([threshold](#plausible-exogeneity-threshold)).
4. **Say what stays untested.**

**Applied to settler mortality** (estimate 0.94; the rivals' full case is [`institutions-and-development` 1.5](../institutions-and-development/lessons/01-05-reversal-of-fortune-and-the-rival-deep-determinants.md)'s):

| Path | Evidence offered | Left open |
|---|---|---|
| Disease lowers income now | with today's malaria held fixed, 0.69 (0.25) | other diseases; malaria may itself reflect bad rules |
| Settlers brought schooling | historical instruments for both | those need "no detours" too |
| Colonial rules act on their own | the authors' claim is that they lasted | nothing here separates old rules from new |
| Geography set both | with latitude held fixed, 1.00 (0.22) | geography that latitude misses |

- **Run again in [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)** on the savings rate as an instrument for income ([instruments for income](#instruments-for-income)).
- **"What set it" and "where it leads"** are the [two halves of exclusion](../institutions-and-development/reference.md#two-halves-of-exclusion).
- **Trap:** a control closes only the route it measures, and may itself be a result of the treatment ([confounder and mediator at once](#confounder-and-mediator-at-once)).
- **Trap:** [overidentification tests](../econometrics/reference.md#j-test) ask only whether instruments agree. Two can fail together.

*Lessons:* [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md), [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md), [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)

### Shared records and the first stage

**When many units carry one recorded value of the instrument, the evidence is nearer the number of *records* than of units** ([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)).

- **What to do:** [cluster](../econometrics/reference.md#cluster-robust-variance) by record, as for voters who share a precinct ([design effect](#design-effect-applied), [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)).
- **What happens:** the estimate stays put; the first-stage $F$ can collapse. *In words:* same answer, less right to it.

**Simulated** (invented Dabrinel: 96 provinces, 24 records of four, true effect 1; one draw, picked to show the problem; estimate 0.97):

| | Provinces as independent | Clustered by record |
|---|---|---|
| First-stage $F$ | 18.7 | 3.2 (must pass 4.3) |
| 95 percent set | 0.54 to 1.41 | below 1.76, or above 3.58 |

Over 4,000 draws the conventional interval covers the truth 80 percent of the time and the clustered [Anderson-Rubin set](#anderson-rubin-set) 93; the set is unbounded in 48 percent.

**On the settler data** (our computation, from the rates in the 2001 paper): the 64 countries carry 36 distinct rates. Clustering by them takes $F$ from 23 to 12.5, and the set is *still an interval*, 0.67 to 1.87. The authors reported in 2001 that clustering changed little.

- **So sharing alone** does not make that set unbounded. David Albouy's often infinite sets come with his revised rates ([three disputes](#three-disputes-about-an-instrument)).
- **Data note:** Tanzania is at 280, as in the authors' data file. The paper prints 145, which gives 0.65 to 1.83.
- **Trap: two different 36s.** There are 36 distinct rates among the 64 countries, and 36 countries whose rate was taken from another country.
- **Trap:** clustering widens the claim honestly. It leaves any bias from *bad* borrowing where it was.
- **The same logic** with industries in place of records: [shift-share standard errors](#shift-share-standard-errors) ([5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)).

*Lessons:* [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)

### Anderson-Rubin set

**Every candidate effect $b$ for which $Y-bD$ is unrelated to the instrument $Z$** ([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)). *In words:* keep each effect the data cannot rule out.

With one instrument, keep $b$ if

$$T(b)=\frac{(\hat\rho_1-b\,\hat\pi_1)^2}{\operatorname{Var}(\hat\rho_1-b\,\hat\pi_1)}\le \text{the critical value},$$

where $\hat\rho_1$ and $\hat\pi_1$ are the estimated reduced form and first stage (3.84 at 95 percent in a large sample).

- **Why use it:** if there are no detours, its coverage is right [however weak](../econometrics/reference.md#instrument-strength-thresholds) the first stage.
- **Its shape,** with one instrument:

| First-stage $F$, computed the same way | The set |
|---|---|
| passes the critical value | an ordinary interval |
| does not pass | unbounded: two rays with one gap between them, or the whole line |

It always contains the instrument's own estimate, so it is never empty.

- **The alternative** is to keep the $t$-interval and enlarge its cutoff to suit $F$ (David Lee and coauthors, 2022). At $F=22.5$ the 95 percent cutoff is 2.518, not 1.96. Only above about 104.7 is 1.96 right.
- **Trap:** treating 104.7 as a pass mark. It is the price of keeping 1.96; below it, use a larger cutoff or this set.
- **Trap:** it does nothing about a detour.
- **The test itself** is [`econometrics` 3.8](../econometrics/lessons/03-08-weak-instruments-and-late.md)'s.

*Lessons:* [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)

### Whose institutions moved

**The settler-mortality estimate describes former colonies whose protection *today* moved with old mortality, weighted by how much** ([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)).

- **Not described:** places Europeans would have settled, or avoided, at any death rate; and countries never colonized.
- **The general rule** is the [local average treatment effect](../econometrics/reference.md#late) of [`econometrics` 3.8](../econometrics/lessons/03-08-weak-instruments-and-late.md): an instrument averages over the units it moved.
- **Why it matters for the gap over least squares:** if the effect is larger where mortality moved institutions, the instrument's estimate can exceed the average effect with nothing wrong ([IV larger than OLS](#iv-larger-than-ols)).
- **Which institutions:** the treatment is current protection, not colonial rules ([current vs colonial institutions](../institutions-and-development/reference.md#current-vs-colonial-institutions)).
- **Trap:** carrying 0.94 to a country that was never in the comparison.

*Lessons:* [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)

### Pooled, between, within

**The slope across all the data is a weighted average of two others: the slope across countries' averages, and the slope inside countries** ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)).

$$\hat\beta_{\text{pooled}}=w\,\hat\beta_{\text{between}}+(1-w)\,\hat\beta_{\text{within}}$$

| Symbol | Means |
|---|---|
| $\hat\beta_{\text{between}}$ | the slope using only countries' averages |
| $\hat\beta_{\text{within}}$ | the slope using only departures from each country's own average ([country effects](../econometrics/reference.md#within-transformation)) |
| $w$ | the share of the variation (sum of squares) in the regressor that lies between countries |

- **In words:** the pooled slope answers two questions at once. Income varies mostly between countries, so it mostly answers the first.
- **Exact in the sample,** with one regressor. It is algebra, not an assumption.
- **Neither piece is causal by itself.** Between slopes carry every lasting difference; within slopes still carry [causes that move](#fixed-history-and-moving-causes).

**Example** (invented Darvolin, three regions over three decades; openness of government is a fixed history plus $0.5\times$ income):

| | Income | Openness |
|---|---|---|
| North | 2, 3, 4 | 1, 1.5, 2 |
| Centre | 4, 5, 6 | 5, 5.5, 6 |
| South | 6, 7, 8 | 9, 9.5, 10 |

Within: 0.5, the planted effect. Between, from the averages (3, 1.5), (5, 5.5) and (7, 9.5): 2. Income varies by 24 between regions and 6 within, so $w=0.8$, and pooled is $0.8\times2+0.2\times0.5=1.7$.

- **It is** the Simpson's paradox of [`econometrics` 4.1](../econometrics/lessons/04-01-panel-data-fixed-effects.md), written as an average.
- **On real data:** [income and democracy](#income-and-democracy-panel-dispute).
- **Trap:** calling the pooled slope "the effect" when $w$ is near 1.

*Lessons:* [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)

### Fixed history and moving causes

**Country effects delete every cause that stands still. They do nothing about a cause that moves during the sample** ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)).

| Cause | Removed by |
|---|---|
| adds the same amount to one place in every period (who settled it, where its borders fell) | country effects |
| adds the same amount to every place in one period (a world trend) | year effects |
| starts partway through, in some places only (a port) | neither |
| an old trait whose *influence* grows | neither |

**Example** (Darvolin, from [pooled, between, within](#pooled-between-within)): in decade 3 a port opens in Centre. It adds 3 to income and, by itself, 3 to openness. The within slope doubles from 0.5 to 1.0. With decade effects it is 1.5, since only Centre has a port.

- **The 2008 authors say as much:** their estimates mislead if a [critical juncture](../comparative-politics/reference.md#critical-juncture) falls *inside* the sample.
- **What to do about movers:** an [instrument for income](#instruments-for-income).
- **Trap:** "country effects control for history." They control for history that stands still.

*Lessons:* [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md), [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)

### Slow effects and short steps

**An effect that takes generations sits mostly in a country's average, which country effects delete** ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)).

- **The worry:** if income works over fifty years, five-year steps never see most of it. A zero inside countries is then what a slow effect would look like too.
- **The reply on offer:** longer steps. In 25-year steps from 1875 to 2000 (25 countries, another democracy index), the within slope is $-0.020$ (0.093).
- **How strong is the reply?** That interval reaches 0.16, and the pooled slope in the same table is only 0.116. So it does not exclude the pooled slope.
- **The conceptual version is the crux of the [dispute](#income-and-democracy-panel-dispute):** are the lasting causes that make rich countries democratic separate from income, or are they income working slowly?
- **Trap:** "no effect within countries" without the horizon. Say *in five-year steps*.

*Lessons:* [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)

### Long-run effect with a lag

**If the outcome depends on its own past, a lasting change in the cause goes on adding up** ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)).

If a regression includes last period's outcome with coefficient $\rho$, and the cause adds $\beta$ each period, a lasting rise adds in the long run

$$\frac{\beta}{1-\rho}\qquad(0\le\rho<1).$$

- **Check:** $\beta=0.10$ and $\rho=0.70$ give $0.10/0.30=0.33$.
- **It is fragile near 1.** Small errors in $\rho$ become large errors in the long run, and both usual regressions get $\rho$ wrong: pooling too high, a short panel with country effects [too low](#short-panel-persistence-bias).
- **Trap:** comparing a slope from a regression *with* the last score in it to one *without*. The first is one period's effect; the second also carries what earlier values of the cause did.
- **Notation:** $\rho$ is persistence here, a correlation in [1.3](lessons/01-03-measurement-before-identification.md), and $\rho_1$ is a reduced form in [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md).

*Lessons:* [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)

### Short-panel persistence bias

**With unit effects and few periods, the estimated effect of last period's outcome on this period's is too low, however many units there are** ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md); Stephen Nickell, 1981).

$$\hat\rho-\rho\approx-\frac{1+\rho}{T},$$

where $\rho$ is the true coefficient on last period's outcome and $T$ the number of periods used.

- **Why:** last period's score contains last period's shock, and subtracting averages puts minus a $T$-th of that shock into this period's error.
- **In words:** a short panel makes democracy look forgetful, which shrinks the [long-run effect](#long-run-effect-with-a-lag) too.
- **Cures:** more periods, or older scores as instruments for the lag (Manuel Arellano and Stephen Bond, 1991; the idea is in [`econometrics` 4.2](../econometrics/lessons/04-02-first-differencing-random-effects.md)).

**Simulated** (150 countries, fixed histories that raise both income and democracy; averages over 200 panels, 40 for the last row):

| | Income | Persistence | Long run |
|---|---|---|---|
| Truth | 0.10 | 0.70 | 0.33 |
| Pooled | 0.198 | 0.92 | 2.5 |
| Country effects, 7 periods | 0.088 | 0.42 | 0.15 |
| Country effects, 40 periods | 0.099 | 0.65 | 0.29 |

- **How good is the rule of thumb?** For seven periods it predicts a fall in persistence of $1.7/7=0.24$. The full formula gives the 0.28 seen here.
- **Pooling errs the other way:** it mistakes lasting histories for persistence.
- **Trap:** reading a low estimate from a few periods as proof that the past matters little.

*Lessons:* [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md), [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)

### Instruments for income

**Two outside shifters of national income, tried because country effects cannot handle causes that move. Their authors call neither perfect** ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md); Acemoglu, Johnson, Robinson and Yared 2008).

- **Estimand:** the effect on a democracy score, 0 to 1, of the income changes that the instrument predicts.
- **Comparison:** each country with itself, 1960–2000, last score left out, two-stage least squares.
- **Identifying assumption:** the instrument [reaches democracy only through income](../econometrics/reference.md#exclusion-restriction).

| Instrument | Estimate | Its fair partner (within, same table) | Main doubt |
|---|---|---|---|
| The country's past savings rate | $-0.035$ (0.094), 900 observations | 0.044 (0.051) | savings also reflect who holds wealth, the regime in power, or one people see coming |
| Trading partners' income, weighted by trade | $-0.213$ (0.150), 906 observations | 0.038 (0.045) | partners' *democracy* travels with their income |

Slopes are per log point of income. Both first stages have a $t$ near 5.

- **[The four steps](#listing-the-paths) run on savings:** adding labour's share of income, or three past democracy scores, still gives a slope just below zero. To hide an effect as large as the pooled 0.233, ten points more saving would have to lower the score *directly* by 0.036 (our arithmetic). Savings that respond to a regime change people expect stay untested.
- **For partners' income:** controlling for partners' democracy shows no effect of it, in a noisy test.
- **What the intervals exclude:** the pooled 0.233, but not a modest positive effect (the second runs from $-0.51$ to 0.08).
- **The second is already a [shift-share](#shift-share-exposure):** fixed weights times shocks from elsewhere.
- **Trap:** setting $-0.035$ or $-0.213$ beside estimates that include the last score.
- **Trap:** "the instruments agree, so both are valid." They could fail in different ways, or together.

*Lessons:* [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md), [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)

### Absent within effect

**A zero inside countries is not a zero effect. It has at least four other readings** ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)).

| The effect may be | Why the within slope misses it | What bears on it |
|---|---|---|
| small | the interval is wide | read the interval, not the estimate |
| slow | it sits in the country's average, which was subtracted | [longer steps, longer panels](#slow-effects-and-short-steps) |
| blurred | subtracting averages keeps the noise in income and drops most of the signal ([attenuation](../econometrics/reference.md#classical-measurement-error)) | a better income series |
| of opposite sign in two groups | they average out | the split, tested again on years or indices that nobody used to find it |

- **The 2008 zero** is an average over countries, over five years, with an interval ([the estimates](#income-and-democracy-panel-dispute)).
- **Compare** the [pooled null](#pooled-null) of [4.4](lessons/04-04-information-and-persuasion-experiments.md) and [reading a null by what it could detect](#reading-a-null-by-what-it-could-detect) of [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md).
- **Trap:** "it has been shown that income does not affect democracy."

*Lessons:* [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)

### Shift-share exposure

**A place's score for how hard a national shock should hit it: its *old* industry shares times the industries' *new* national shocks** ([5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)). Often called a Bartik instrument, after Timothy Bartik's 1991 book.

$$B_r=\sum_k s_{rk}\,g_k$$

| Symbol | Means |
|---|---|
| $s_{rk}$ | the share of place $r$'s workers in industry $k$, measured *before* the shock |
| $g_k$ | the national growth of imports in industry $k$, per worker in that industry |
| $B_r$ | the exposure of place $r$, here in thousand dollars of new imports per worker |

- **In words:** add up the national shocks, each counted by how much of the town it touches.
- **Estimand:** the effect on a place's outcome of facing 1,000 dollars more in new imports per worker than another place.
- **Comparison:** places whose old industries later met large shocks, against places whose old industries did not.
- **Identifying assumption: one of two,** and a study should say which. Either the [shares](#exogenous-shares) are fair comparisons, or the [shocks](#exogenous-shocks) are as good as random.
- **Estimator:** the slope of the outcome's change on $B_r$; or [two-stage least squares](../econometrics/reference.md#two-stage-least-squares) with $B_r$ rebuilt from [other countries' imports](#other-countries-imports) as the instrument.
- **What would falsify it:** places that would be exposed *later* already changing differently ([pre-exposure test](#pre-exposure-test)). For the shocks account, also shocks that an industry's earlier traits predict.
- **Whom it is about:** differences between places. What the shock did to all of them together sits in the constant, where this design cannot see it (compare [exposure estimate is not the national effect](#exposure-estimate-is-not-the-national-effect), [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)).

**Example** (invented regions; shocks of 9, 6 and 1 for toys, furniture and machinery): Tresquimel's shares of 10, 20 and 10 percent give $0.90+1.20+0.10=2.20$. Dilvaron's 2, 5 and 3 percent give $0.18+0.30+0.03=0.51$. Most of the gap is [how industrial each region is](#share-sum-control).

- **Another way to write it:** David Autor, David Dorn and Gordon Hanson hand out each industry's import growth $\Delta M_k$ by the place's share of its workers, then divide by the place's workers. With $L$ for workers it is the same sum, since $\frac{L_{rk}}{L_k}\cdot\frac{\Delta M_k}{L_r}=\frac{L_{rk}}{L_r}\cdot\frac{\Delta M_k}{L_k}$.
- **Later uses:** [votes](#trade-shocks-and-votes) ([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)). [Partners' income weighted by trade](#instruments-for-income) ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)) has the same form.
- **Trap:** nobody recorded the column called "hit". Somebody built it.
- **Notation:** $B_r$ is not a bribe, and $g_k$ is not income growth.

*Lessons:* [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md), [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)

### Other countries' imports

**Use *other rich countries'* imports from China, industry by industry, as the instrument for US exposure** ([5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)).

- **Why:** US toy imports may rise because Americans want more toys, or because US toymakers weaken. Then the shock is not only China's doing.
- **How:** rebuild the exposure from other rich countries' imports from China in the same industries, with employment shares ten years older. Then run [two-stage least squares](../econometrics/reference.md#two-stage-least-squares).
- **What it keeps:** what the countries share, China's rising supply. **What it strips:** whatever is particular to the US.
- **What it leaves in:** anything *else* rich countries share, such as a craze for electronics, or automation. Autor, Dorn and Hanson name both as threats, and say they cannot rule out the second.
- **Its [exclusion restriction](../econometrics/reference.md#exclusion-restriction):** whatever drives other countries' imports from China reaches US places only through imports.
- **What it does to the estimate:** least squares gives 0.171 (0.028) points of factory employment lost, the instrument 0.596 (0.099) ([the study](#manufacturing-and-import-exposure)). Part of the reason, they argue, is that American demand lifts imports and factory jobs together.
- **Trap:** the instrument does not make the [shares or the shocks](#shift-share-exposure) as good as random. The two accounts are about this exposure too.

*Lessons:* [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)

### Exogenous shares

**Account one: without the shock, places with different old industries would have seen the same *change* in the outcome. The shocks only weight the shares** ([5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md); Paul Goldsmith-Pinkham, Isaac Sorkin and Henry Swift, *American Economic Review*, 2020).

- **In words:** [parallel trends](../econometrics/reference.md#parallel-trends), with many ways of being treated.
- **How much variation it needs:** a few industries can be enough.
- **Check:** find the industries that carry the weight, and ask whether places full of them were already on another path ([pre-exposure test](#pre-exposure-test)).
- **What counts against it:** those places were moving differently; or [overidentification tests](../econometrics/reference.md#j-test) reject.
- **On the China shock:** five of 397 industries carry about half the weight, and [both warnings appear](#manufacturing-and-import-exposure).
- **Trap:** it does not need towns' industries to be random, or unrelated to how rich towns are. It concerns *changes*.

*Lessons:* [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md), [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)

### Exogenous shocks

**Account two: the industries' shocks are as good as random, there are many of them, and no few dominate. The shares may be anything** ([5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md); Kirill Borusyak, Peter Hull and Xavier Jaravel, *Review of Economic Studies*, 2022).

- **In words:** industries, not places, are the experiment's subjects ([equivalence](#industry-level-equivalence)).
- **Check one:** did industries with big shocks look like the others beforehand?
- **Check two:** how many shocks are there, *effectively*? Count them as [parties are counted](../political-institutions/reference.md#effective-number-of-parties): one over the sum of the squared weights. The China shock counts as 192 equal shocks across industries and decades, or 58 if related industries are grouped.
- **It also needs** a control for the [share sum](#share-sum-control) when shares do not cover all of a place's workers.
- **What counts against it:** shocks that industries' earlier traits predict; an estimate that dies when *similar* industries are compared.
- **Trap:** both accounts need not hold. Either is enough, but a defence of one is not a defence of the other.
- **Trap:** stopping at "as good as random". The account also needs *many* shocks, none of them dominant.
- **Trap:** a better [standard error](#shift-share-standard-errors) does not help if the shocks move with unrecorded ones. That is this account failing.

*Lessons:* [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md), [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)

### Industry-level equivalence

**The slope across places equals a slope across *industries*, so under the shocks account the sample is as large as the number of shocks** ([5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md); Borusyak, Hull and Jaravel 2022).

Subtract the mean across places from the outcome and from the exposure, and call the results $\tilde Y_r$ and $\tilde B_r$. For industry $k$ take averages over places, weighted by how much of that industry each holds:

$$\bar Y_k=\frac{\sum_r s_{rk}\tilde Y_r}{\sum_r s_{rk}},\qquad \bar B_k=\frac{\sum_r s_{rk}\tilde B_r}{\sum_r s_{rk}}.$$

With $s_k=\sum_r s_{rk}$ and shocks $g_k$, the slope of $Y$ on $B$ across places is

$$\hat\beta=\frac{\sum_k s_k\,g_k\,\bar Y_k}{\sum_k s_k\,g_k\,\bar B_k}.$$

- **In words:** a weighted regression across industries, with the shocks supplying the variation. Places have dropped out of the count.
- **It reads as such a regression** when each place's shares sum to one, or when their sum is a [control](#share-sum-control).
- **What follows:** the sample is as large as the number of shocks, however many places there are. The same logic makes [records](#shared-records-and-the-first-stage), not countries, the unit in [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md), and [clusters](#design-effect-applied) the unit in [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md).
- **Trap:** counting places as the evidence.

*Lessons:* [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)

### Share-sum control

**When the shares cover only part of a place's workers, exposure rises with *how much* is covered. Control for that sum** ([5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)).

If $s_{rk}$ are shares of *all* workers but only manufacturing is shocked, then $S_r=\sum_k s_{rk}<1$ and

$$B_r=S_r\times(\text{average shock among } r\text{'s covered industries}).$$

- **In words:** a place can look exposed only because it is industrial. Controlling for $S_r$ compares factory towns with factory towns.
- **Example** (invented regions of [shift-share exposure](#shift-share-exposure)): $2.20=0.40\times5.5$ and $0.51=0.10\times5.1$. Give both the same average shock, 5.3, and the gap is still $0.30\times5.3=1.59$ of the 1.69.
- **Simulated:** 500 places, shocks that do nothing, industrial places declining for reasons of their own. Without $S_r$ the slope averages $-0.77$; with it, about zero.
- **On real data:** with the control that matches the instrument, its slope differing by decade, $-0.596$ becomes $-0.267$ (0.099) ([the study](#manufacturing-and-import-exposure)).
- **What the control must be:** built from the *instrument's* shares and, with several periods, given its own slope in each.
- **Its price:** it also removes any effect on manufacturing as a whole.
- **Not needed** where every place's shares sum to one.
- **Trap:** "the shocks are random, so no control is needed." Their average is not zero.

*Lessons:* [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md), [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md), [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)

### Shift-share standard errors

**Two places with similar industries share every surprise that hits those industries, recorded or not, however far apart they lie. Clustering by state misses that** ([5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)).

- **Remedy:** compute errors across industries. If every town had a single industry, that would just be [clustering](../econometrics/reference.md#cluster-robust-variance) by industry. The general advice, cluster where the treatment is assigned, is [`econometrics` 2.5](../econometrics/lessons/02-05-clustered-standard-errors.md)'s.

**Made-up shocks on real data.** Rodrigo Adão, Michal Kolesár and Eduardo Morales (*Quarterly Journal of Economics*, 2019; figures from the arXiv version) build exposures from real shares and *random* shocks, 30,000 times, for 722 US zones, 2000–2007. The true effect is zero by construction. A 5 percent test rejects:

| Outcome | Robust errors | Clustered by state |
|---|---|---|
| Employment rate | 48.5 percent | 38.1 percent |
| Manufacturing employment | 55.7 percent | 44.8 percent |

**Rebuilt by simulation** (700 places in 48 states, 100 industries, 4,000 rounds):

| What else moves the outcome | Robust | By state | Across industries |
|---|---|---|---|
| Unrecorded industry shocks | 42% | 23% | 6% |
| Local noise only | 6% | 6% | 7% |

- **In both rows the estimates average zero.** Only the standard error is wrong, and only because unrecorded industry shocks tie similar places together.
- **What it does not repair:** shocks *correlated* with the unrecorded ones. At a correlation of 0.4 the average estimate is 0.40 for a true effect of zero.
- **On the China estimate:** the 95 percent interval goes from $[-0.79,-0.40]$ to $[-0.84,-0.35]$ or $[-1.01,-0.36]$, depending on the correction. That is longer by a quarter to two thirds, with zero still outside.
- **Trap:** "half of all shift-share findings are false." The rejection rates are for made-up shocks with the usual errors.

*Lessons:* [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)

### Pre-exposure test

**Regress *earlier* changes in the outcome on *later* exposure. A sound design finds nothing** ([5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)).

- **What it tests:** whether places hit later were already on their way.
- **On the China shock** (Autor, Dorn and Hanson 2013), past changes in manufacturing employment on future exposure: $+0.43$ (0.15) for the 1970s, $-0.13$ (0.13) for the 1980s. Zones hit later had not been losing factory jobs faster; in the 1970s they did better.
- **On votes** ([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)): does the shock "predict" the *previous* election? ([levels or changes](#votes-in-levels-or-changes)).
- **Two limits:** a test on all places can hide trouble in the few industries that carry the weight, and it says nothing about other shocks that arrived in the same years.
- **A relative of** the [event study](../econometrics/reference.md#event-study)'s leads and the [placebo outcome](#placebo-outcome) of [2.4](lessons/02-04-reading-an-rd-study.md).
- **Trap:** "they found no earlier trend." The 1970s figure is positive and clear of zero.

*Lessons:* [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md), [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)

### Six vote outcomes

**Six different things travel under the word "votes", and a shock can move one and leave another alone** ([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)).

| Outcome | Example |
|---|---|
| A party's share of the vote | Republican share for the House; UKIP's share |
| The chance that it wins the seat | probability that a Republican is elected |
| The share of whoever is in office | the president's party |
| One side of a referendum | Leave, 2016 |
| The distance between places or groups | exposed districts moving apart |
| How legislators vote | support for protection |

- **The first question** to put to any study of shocks and votes: which outcome?
- **The standing case:** in one US table, 2002–2010, the chance of a Republican win moves and the Republican share does not detectably move ([trade shocks and votes](#trade-shocks-and-votes)). A headline can be written from either half.
- **Second question:** against which earlier election? ([levels or changes](#votes-in-levels-or-changes)). **Third:** who was in office? ([punishment or realignment](#punishment-or-realignment)).
- **The estimand of the whole family:** the effect on *one named outcome*, at named elections, of a place's being hit harder than other places. A swing shared by the whole country drops out.
- **Places, not persons.** The result does not say who in them changed ([ecological fallacy](../social-theory/reference.md#ecological-fallacy)), and people move.
- **Trap:** ranking effects across studies. Each measures its shock in its own unit.
- **Trap:** a rise in one party's vote is not a vote in a referendum. The step between them is an extrapolation.

*Lessons:* [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)

### Votes in levels or changes

**Set a shock against how a place *votes*, or against how its vote *changed*?** ([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)).

| | Levels after the shock | Changes from an earlier election |
|---|---|---|
| Needs | hard-hit places would have voted like the others *all along* | they would have *changed* alike |
| Fails if | they already voted differently | they were already on their way |
| Check | put in the *previous* election's vote: the shock cannot have moved it | [earlier changes](#pre-exposure-test) on later exposure |

- **Reading the check:** if the shock "predicts" the previous election too, the comparison of levels is reading an old difference.
- **Why changes ask for less:** subtracting the earlier period removes whatever stands still, as in a [difference-in-differences](../econometrics/reference.md#difference-in-differences) ([`econometrics` 4.3](../econometrics/lessons/04-03-difference-in-differences.md)) and with [country effects](#fixed-history-and-moving-causes) ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)).
- **The case:** [the far right in Europe, twice](#european-far-right-disagreement).
- **Trap:** "the shock goes with a high far-right vote, so it raised it."

*Lessons:* [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)

### Punishment or realignment

**Did hard-hit voters blame whoever governed, or change sides whoever governs?** ([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)).

Suppose the shock moves party A's share by $a-p$ when A is in office and by $a+p$ when B is. With $E$ the estimated effect on A's share in each case,

$$a=\tfrac12\,(E_{A\text{ out}}+E_{A\text{ in}}),\qquad p=\tfrac12\,(E_{A\text{ out}}-E_{A\text{ in}}).$$

- **In words:** average the two effects to see who gained for good ($a$, the realignment); halve their difference to see who was blamed ($p$, the punishment).
- **Check** (invented Zostremor): $-1$ when A is in office and $+5$ when B is give $a=2$ and $p=3$. An analyst who sees only the elections under B reports a five-point conversion.
- **It needs elections under *both* parties.** One election, or several under the same party, cannot separate the two.
- **It assumes** that both forces are equally strong whoever governs.
- **Status:** this simple split is the lesson's, not a published estimator.
- **On US data:** presidential effects of $+1.71$ (a Democrat in office, 2016) and $+1.59$ (a Republican, 2008) give $a=1.65$ and $p=0.06$, nearly all shift. A hint, no more ([why](#trade-shocks-and-votes)).
- **The theory of punishment** is [electoral accountability](../political-economy/reference.md#electoral-accountability) with a [retrospective cutoff](../political-economy/reference.md#retrospective-cutoff) ([`political-economy` 4.1](../political-economy/lessons/04-01-elections-as-accountability.md)).
- **Both pieces are estimates** with standard errors of their own ([difference between two estimates](#difference-between-two-estimates)).
- **Notation:** $a$ is not an intercept, and $p$ is not a $p$-value.
- **Trap:** a party's gain in hard-hit places read as conversion. It may be blame for whoever governed.

*Lessons:* [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md), [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)

### Share against win probability

**An average vote share can stand still while seats change hands and places move apart. "No effect on the vote share" is not "no effect"** ([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)).

**Why:** if some places move one way and the rest the other, the average cancels. A seat changes wherever a place crosses 50 percent.

**Example** (invented Dombrisel, eight equal districts; party A's share before and after the shock):

| | Close seats | Seats safe for B |
|---|---|---|
| Exposed | 48 to 51, 49 to 52 | 40 to 37, 35 to 32 |
| Unexposed | no change | no change |

| Outcome | Effect |
|---|---|
| A's average share | 0 |
| A's chance of winning | $+50$ points (two of four seats) |
| Distance between the exposed districts | from 14 points to 20 |

- **What gives it away:** split the effect by kind of seat ($+3$ where it was close, $-3$ where it was safe). Flat trends before the shock would not have warned you.
- **On US data:** the chance of a Republican win up 24.08 points (12.07), the share $-1.08$ (5.98), per point of import penetration ([the study](#trade-shocks-and-votes)).
- **In theory** a campaign that maximizes its [vote share and one that maximizes its chance of winning](../political-economy/reference.md#vote-share-versus-win-probability) can also part ways.
- **Trap:** a share effect "not different from zero" may be a wide interval, not a zero. Read it.

*Lessons:* [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)

**Module 6 · Measurement at scale, and the credibility of the literature (lessons 6.1–6.5)**

### Document-term matrix

**A table with one row per document, one column per word, and counts in the cells: the step that turns text into data** ([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)).

Word order is thrown away. Three invented leaflets, with very common words dropped and endings cut:

- A: "We will repair the road and the bridge"
- B: "Roads repaired, bridges rebuilt"
- C: "The party will repair its image"

| | repair | road | bridge | rebuilt | party | image |
|---|---|---|---|---|---|---|
| A | 1 | 1 | 1 | 0 | 0 | 0 |
| B | 1 | 1 | 1 | 1 | 0 | 0 |
| C | 1 | 0 | 0 | 0 | 1 | 1 |

- **Likeness of two documents:** the cosine of their rows, 0 for no shared word and 1 for the same proportions.
- **What is done to it next:** [clean](#stopwords-and-stemming), [weight](#tf-idf-weighting), then label ([word list](#dictionary-method), [trained classifier](#supervised-text-classification), [language model](#language-model-annotation)) or place on a line ([reference texts](#reference-text-scaling), [word frequencies](#word-frequency-scaling)) or sort into [topics](#topic-model).
- **What it is about:** what was said to an audience, not what the speaker believes.
- **Trap:** the table is a record of choices. The leaflets never changed; A and B look unlike or nearly identical depending on the cleaning.

*Lessons:* [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md), [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)

### Stopwords and stemming

**Two choices made before any result: which very common words to drop, and which forms of a word to merge** ([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)).

- **Stopwords:** we, will, the, and, its.
- **Stemming:** cutting endings, so that "roads" counts as "road".

**They change the answer.** On the leaflets of the [document-term matrix](#document-term-matrix), likeness by cosine:

| | A and B (the same promise) | A and C (another subject) |
|---|---|---|
| as typed, stopwords dropped | 0 | .33 |
| endings cut as well | .87 | .33 |
| [tf-idf](#tf-idf-weighting) weights added (our arithmetic) | .46 | 0 |

- **On real text:** Matthew Denny and Arthur Spirling (*Political Analysis*, 2018; abstract only) show such choices changing what unsupervised models find.
- **Trap:** treating them as housekeeping. Report them, and see whether the finding survives other reasonable ones.

*Lessons:* [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)

### Tf-idf weighting

**Multiply each word count by a weight that is small for words found in most documents** ([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)).

$$\text{weight of a word}=\ln\frac{N}{N_w},$$

where $N$ is the number of documents and $N_w$ the number that contain the word. This is one variant; software differs, so name yours.

- **In words:** a word that every document uses tells you nothing about which document you are holding. Its weight is $\ln 1=0$.
- **Check** (the three leaflets of the [document-term matrix](#document-term-matrix)): "repair" is in all three and gets 0; "road" and "bridge", in two, get $\ln\frac32=.41$; "rebuilt", "party" and "image", in one, get $\ln 3=1.10$. After weighting A and C share nothing.
- **Trap:** a weight depends on the *collection*. Add documents and every weight moves, though no text has changed.

*Lessons:* [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)

### Dictionary method

**A word list used as a classifier: flag a document if it contains a listed word** ([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)).

- **For it:** cheap, open to inspection, and its mistakes are easy to see.
- **Its mistakes** on the three leaflets of the [document-term matrix](#document-term-matrix), with the list "repair": it finds A, misses B as typed ("repaired"), and wrongly flags C, which repairs its image.
- **Why that matters for a comparison:** it misses whoever makes the same point in other words. If one party has its own words for the thing, its misses follow the groups compared ([label error](#label-error-in-regression)).
- **What it needs:** the same [four checks](#label-validation) as any other cheap reader.

*Lessons:* [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)

### Supervised text classification

**People label some documents; a model learns from them and labels the rest** ([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)).

- **Models used:** naive Bayes, built for words in [`machine-learning` 3.1](../machine-learning/lessons/03-01-naive-bayes.md); logistic regression ([`statistical-learning` 2.2](../statistical-learning/lessons/02-02-logistic-regression-and-classification.md)).
- **Score it** only on documents it was [neither trained nor tuned on](../machine-learning/reference.md#splits-leaks-and-selection). Report the two error rates and [precision](../machine-learning/reference.md#precision), not accuracy alone ([`machine-learning` 4.2](../machine-learning/lessons/04-02-classification-metrics.md)).
- **It inherits the balance of its training set.** In 6.1 Example 2 (invented) a classifier that learned mostly from one party's leaflets misses 10 percent of that party's promises and 40 percent of its rival's.
- **Trap:** precision falls as the thing sought gets rarer, so a precision measured on one collection does not carry over to another.
- **Trap:** a good score for the classifier is not yet a good estimate for the study ([label error](#label-error-in-regression), [the correction](#hand-coded-correction)).

*Lessons:* [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)

### Language-model annotation

**A language model labels documents from written instructions** ([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)).

- **Same checks as any cheap reader** ([label validation](#label-validation)), and one more: name the model, its version and the date, and keep the instructions. The same name may not be the same instrument next year.
- **What journals ask** can change within months. The *American Journal of Political Science*, in a policy revised in August 2026, also asks how far a person checked the output.
- **Is it any good?** [Against crowd workers](#language-models-against-crowd-workers) in 2023, yes, by agreement with trained annotators.
- **Is that enough to use its labels as data?** [Disputed](#how-accurate-is-accurate-enough).
- **A preprint** by Joachim Baumann and co-authors (2025) adds that the choice of model and instructions can by itself change a study's conclusion.
- **Trap:** an accuracy figure without its model, task and year.
- **Trap:** reading [stability](#prompt-stability) as accuracy.
- **Whether the model *understands* the leaflet** is [`philosophy-of-mind` 6.3](../philosophy-of-mind/lessons/06-03-do-language-models-understand.md)'s question. The checks work either way.

*Lessons:* [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)

### Label error in regression

**What a yes/no label's mistakes do when the label becomes the outcome of a comparison: equal mistakes shrink a difference, unequal ones can invent one** ([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)).

Let $p$ be the true share of documents with the property, $e_0$ the share of true noes labelled yes (false alarms), $e_1$ the share of true yeses labelled no (misses; [recall](../machine-learning/reference.md#recall) is $1-e_1$). The expected labelled share is

$$q=p(1-e_1)+(1-p)e_0=e_0+(1-e_0-e_1)\,p .$$

| Two groups, $J$ and $K$ | The labelled gap $q_J-q_K$ | In words |
|---|---|---|
| same error rates | $(1-e_0-e_1)(p_J-p_K)$ | shrunk; same sign if $e_0+e_1<1$; never invented |
| different rates, same truth $p$ | $p\,(e_{1K}-e_{1J})+(1-p)(e_{0J}-e_{0K})$ | none of it is real |
| different rates, different truth | a shrunken gap plus a term like the last one | a gap can be created, hidden or reversed |

- **Check, equal** (6.1 Example 1, invented): $e_0=.05$, $e_1=.25$, so a true change of 10 points shows as 7.
- **Check, unequal** (6.1 Example 2, invented): both parties make a promise in 40 percent of leaflets; $e_0=.05$ for both, $e_1=.10$ and $.40$. Labelled shares are .39 and .27. The gap of .12 is all misses: $.40\times(.40-.10)$. With 2,000 leaflets each its standard error is .015, so $t\approx8$. Overall accuracy, .87, gives no hint.
- **More documents** shrink the standard error, not the mistake.
- **Equal mistakes are not harmless.** The sign is safe, the size is not, and a narrow interval closes in on the shrunken number ([how accurate is accurate enough](#how-accurate-is-accurate-enough)).
- **The table of cases** is [1.3](lessons/01-03-measurement-before-identification.md)'s ([misclassified binary variable](#misclassified-binary-variable), which writes the same $e_0$ and $e_1$); [`econometrics` 3.5](../econometrics/lessons/03-05-measurement-error-and-simultaneity.md) writes $a_0$ and $a_1$.
- **When the label is a *regressor*** the factor is [another one](../econometrics/reference.md#classical-measurement-error).
- **Trap:** "11 percent wrong, so off by at most 11 percent." In Example 1 a *change* loses 30 percent of its size.
- **Trap:** multiplying the *shares* by $1-e_0-e_1$. Only the gap is; a share also has $e_0$ added.

*Lessons:* [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)

### Label validation

**Four checks, in order, before a machine's label is used as data** ([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)).

1. **Do people agree with each other?** [Intercoder agreement](#intercoder-agreement). If trained people cannot agree, there is nothing to check a machine against.
2. **Does the machine agree with people** on documents it was [neither trained nor tuned on](../machine-learning/reference.md#splits-leaks-and-selection)? Report $e_0$, $e_1$ and precision, not accuracy alone.
3. **Are the error rates the same** in the groups the design will compare?
4. **Carry the hand codes into the estimate:** the [hand-coded correction](#hand-coded-correction).

- **Reading a validation table** (6.1 Example 1, invented; 200 leaflets drawn at random):

| | labelled yes | labelled no |
|---|---|---|
| hand code yes | 45 | 15 |
| hand code no | 7 | 133 |

Accuracy $178/200=.89$, where always answering "no" scores .70. False alarms $7/140=.05$, misses $15/60=.25$, precision $45/52=.87$.

- **It does not carry over:** each new problem needs its own (Justin Grimmer and Brandon Stewart, *Political Analysis*, 2013; abstract only).
- **What the hand codes are:** the standard checked against, not the truth. Where experts split on "populist", a model that matches one school is not thereby [valid](#construct-validity).
- **When nobody has labelled anything** (scales and topics, [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)) these checks are not available. Compare with something independent, and with a rival reading ([naming the dimension](#naming-the-dimension), [naming topics](#naming-topics)).
- **In use:** Gary King, Jennifer Pan and Margaret Roberts (*American Political Science Review*, 2013; abstract only) gathered posts from nearly 1,400 Chinese social media services before censors could remove them. Posts tied to collective action were likelier to be removed, whatever their view; criticism of the state was not. The label came first, the finding from a comparison.
- **Trap:** a validated label is a column of data. *Why* it differs between places needs a design.

*Lessons:* [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md), [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)

### Intercoder agreement

**How often two people, reading the same documents, give the same label, and how much of that is more than luck** ([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)).

$$\kappa=\frac{p_o-p_e}{1-p_e},$$

where $p_o$ is the share of documents on which the two agree, and $p_e$ the share on which they would agree if each dealt out labels at random at their own yes rate. This is Cohen's kappa.

- **Check** (invented): of 100 leaflets both coders say yes to 24, both no to 64, and they split on 12, six each way. So $p_o=.88$. Each says yes 30 percent of the time, so $p_e=.3^2+.7^2=.58$, and $\kappa=.30/.42=.71$.
- **The same formula scores a machine against a hand code.** In the table under [label validation](#label-validation), $p_e=.26\times.30+.74\times.70=.596$ and $\kappa=.294/.404=.73$.
- **Why not raw agreement:** when a property is rare, two coders who mostly say "no" agree often without reading.
- **Trap:** agreement is not [validity](#construct-validity). It says that the coders are consistent with each other.

*Lessons:* [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)

### Hand-coded correction

**Let the machine label everything, then add back its average mistake, measured on a random sample that people have read** ([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)).

Within each group,

$$\hat p=\underbrace{\bar M_{\text{all}}}_{\text{machine, every document}}+\underbrace{\bar H_{\text{sample}}-\bar M_{\text{sample}}}_{\text{hand minus machine, in the sample}},$$

where $M$ is the machine's label and $H$ the hand code, each 1 for yes and 0 for no.

- **Target:** the share a careful reader would find in all the documents, or its difference between groups.
- **Assumptions:** the sample is random (or every document has a known chance above zero of being read, and is weighted by it), and the hand codes deserve to be the standard.
- **Why it works whatever the error rates:** a random sample shows the group's whole average mistake, misses and false alarms together. Nothing has to be assumed about either.
- **Check** (6.1 Example 2, invented): hand minus machine averages $+.01$ for one party and $+.13$ for the other. The shares go from .39 and .27 to .40 and .40, and the false gap of .12 to 0 (standard error .037 with 200 hand codes a party). Hand codes alone give .049, and would need about 360 a party to match it.
- **Precision.** Hand minus machine is $+1$, $-1$ or 0, so with $m$ hand codes, and the machine's share of all documents taken as known,

$$\text{s.e.}(\hat p)=\sqrt{\frac{(\text{share of wrong labels})-(\text{mean of }H-M)^2}{m}} .$$

- **It beats the hand codes alone only where the mistakes vary less than the thing counted.** In [6.3](lessons/06-03-measuring-polarization.md)'s flashback (invented; 100 hand codes a party) one party has 9 wrong labels against 30 yeses, and the correction helps (.029 against .046). The other has 21 against 12, and it hurts (.043 against .032). Both estimates are right on average.
- **For regressions:** Naoki Egami and co-authors (2023) extend the idea ([evidence](#how-accurate-is-accurate-enough)).
- **What would show it failing:** trained coders who do not agree; a sample that was picked, not drawn.
- **Trap:** hand-checking only the documents the machine *flagged*. That finds false alarms and can never find a miss.
- **Trap:** one pooled correction for both groups. It cancels in the gap and leaves the false difference in place.
- **Trap:** using the hand codes only to train a better labeller. The new one makes mistakes too, and nobody has measured them.

*Lessons:* [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md), [6.3](lessons/06-03-measuring-polarization.md)

### Prompt stability

**How often a language model gives the same label when its instructions are run again or reworded** ([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)).

- **Necessary, not sufficient** (Christopher Barrie, Elli Palaiologou and Petter Törnberg, *Political Science Research and Methods*, 2026; abstract only). A stable reader can repeat a mistake, and so does a ruler two centimetres short.
- **Figures from 2023** ([the study](#language-models-against-crowd-workers)): two runs of one model agreed 91 percent of the time, 97 at a less random setting; two trained annotators 79; two crowd workers 56.
- **It belongs before** [validation](#label-validation), never in place of it.
- **Trap:** "it agrees with itself 98 percent of the time, so it is validated." That compares the machine with the machine.

*Lessons:* [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)

### Reference-text scaling

**Place new texts on a line by how much their words resemble those of a few texts whose positions experts have already given** ([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)). The best-known version is Wordscores (Michael Laver, Kenneth Benoit and John Garry, *American Political Science Review*, 2003).

- **Target:** a text's position on the dimension that the reference texts define.
- **Assumption:** words mean in the new texts what they meant in the references.

Reference $r$ has position $A_r$. Let $F_{ij}$ be the share of text $i$'s scored words that are word $j$, and $P_{rj}$ reference $r$'s rate of use of word $j$ divided by the sum of all the references' rates. Then

$$\text{score of word } j=\sum_r P_{rj}A_r,\qquad \text{raw score of text } i:\quad R_i=\sum_j F_{ij}\sum_r P_{rj}A_r .$$

- **In words:** a word takes the average position of the references, weighted by how heavily each uses it; a text takes the average of its words. A word that no reference uses has no score.
- **Check** (6.2 Example 1, invented; references at 0, 5 and 10): "grants" is 60, 30 and 10 percent of the three references, so it scores $0.6(0)+0.3(5)+0.1(10)=2.5$; "schools" scores 5 and "savings" 7.5. A text with shares 0.5, 0.3 and 0.2 gets $0.5(2.5)+0.3(5)+0.2(7.5)=4.25$.
- **What must follow:** the raw score is [pulled toward the middle](#raw-score-bunching), so somebody has to [stretch the scale](#rescaling-text-scores).
- **Critique:** the method states no model of how words are produced, and works where it happens to approximate one (Will Lowe, *Political Analysis*, 2008; abstract only).
- **What would falsify it:** disagreement with an independent placement of the same texts ([British manifestos of 1997](#british-manifestos-of-1997-by-their-words)).
- **Trap:** the analyst chooses the references *and* their positions. The output inherits both.

*Lessons:* [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)

### Word-frequency scaling

**Place texts on a line from their word counts alone, with no reference texts** ([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)). The method is Wordfish (Jonathan Slapin and Sven-Oliver Proksch, *American Journal of Political Science*, 2008).

The count of word $j$ in text $i$ is Poisson ([`prob-stat-refresher` 2.2](../prob-stat-refresher/lessons/02-02-discrete-distributions.md)) with mean

$$\exp(a_i+\psi_j+b_jx_i).$$

| Symbol | Means | The authors write |
|---|---|---|
| $a_i$ | allows for long texts | $\alpha_i$ |
| $\psi_j$ | allows for common words | $\psi_j$ |
| $x_i$ | the text's position | $\omega_i$ |
| $b_j$ | how sharply word $j$ separates texts at different positions | $\beta_j$ |

- **It is [ideal point estimation](#ideal-point-estimation) with words in place of votes** ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)).
- **Target:** whatever dimension best separates word use. You have to [name it](#naming-the-dimension).
- **Assumptions:** one dimension; the same word slopes in every text; words drawn independently once the position is given. Real speech repeats itself, so standard errors built on this are too small.
- **What is chosen, not found:** origin, unit and direction. The slopes float as well: add a constant to every $b_j$ and the $a_i$ absorb it, so only *differences* between word slopes mean anything.
- **Validated on** German manifestos of 1990–2005: the economic scale correlates .81 to .98 with other left–right measures, each over only 5 to 15 manifestos.
- **Relative:** a first [principal component](../statistical-learning/lessons/06-01-principal-component-analysis.md) with a Poisson model behind it.
- **Trap:** a slope of 0 means *average*, not uninformative.

*Lessons:* [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)

### Media slant index

**How far a newspaper's phrases resemble those of Republican or Democratic members of Congress** ([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)). Matthew Gentzkow and Jesse Shapiro (*Econometrica*, 2010).

1. Take phrases that the two parties in Congress use at different rates. For each phrase $k$, fit its use across members as $\alpha_k+\beta_k x$, where $x$ is how Republican the member's district is.
2. For a newspaper that uses phrase $k$ at rate $f_k$, find the $x$ at which a member would write like it:

$$\text{slant}=\frac{\sum_k \beta_k\,(f_k-\alpha_k)}{\sum_k\beta_k^2}.$$

- **In words:** if this paper were a member of Congress, how Republican would its district be?
- **A phrase that every kind of member uses equally** has $\beta_k=0$ and says nothing about slant, however often a paper prints it.
- **Check** (6.4 flashback, invented): members use one phrase at $1+5x$ and another at $6-5x$. A paper that uses them 3 and 4 times has slant $(5\cdot2+5\cdot2)/50=0.4$.
- **Error:** by the authors' benchmark about 63 percent of the variation in measured slant is noise. Noise in an *outcome* lowers the fit and widens standard errors. It does not bias the slope.
- **What it found:** [readers or owners of newspapers](#readers-or-owners-of-newspapers).
- **Models of slant:** demanded by readers ([media slant](../political-economy/reference.md#media-slant), [`political-economy` 1.4](../political-economy/lessons/01-04-persuasion-and-the-media.md)), bought by a government ([media capture](../political-economy/reference.md#media-capture), [`political-economy` 4.4](../political-economy/lessons/04-04-regulatory-capture.md)).
- **Trap:** slant is likeness of wording. It does not measure accuracy, and two papers can share phrases and cover different stories.
- **Trap:** "readers explain 22 percent, so owners explain the rest." What is left over is mostly noise. Owners have to be measured.

*Lessons:* [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md), [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)

### Topic model

**A model that describes each document as a mixture of topics, a topic being a list of word probabilities** ([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)). David Blei, Andrew Ng and Michael Jordan (*Journal of Machine Learning Research*, 2003).

- **Each document** has its own shares of the topics. **Each word** in it comes from one topic.
- **So a document's word probabilities** are the topics' probabilities averaged with its shares. If topic $t$ gives word $j$ probability $\phi_{tj}$ and document $d$ has shares $s_{dt}$, then word $j$ is expected to be a share $\sum_t s_{dt}\phi_{tj}$ of its words.
- **Contrast:** a [mixture model](../statistical-learning/reference.md#gaussian-mixture-model) ([`statistical-learning` 6.3](../statistical-learning/lessons/06-03-mixture-models-and-em.md)) gives each *document* one component. A document half about rivers and half about schools then looks like nothing it knows.
- **What it is for:** a summary of what a collection is about.
- **What it does not give:** names ([naming topics](#naming-topics)), or how many topics there are ([number of topics](#number-of-topics)). The numbering is arbitrary, for the same reason as in any mixture ([label switching](../statistical-learning/reference.md#label-switching)).
- **Trap:** "fifty-fifty between two topics" can mean *both* (a mixture within the document) or *I cannot tell which* (uncertainty about a single topic). They are different claims.

*Lessons:* [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)

### Raw score bunching

**Shared words pull every text's raw score toward the middle, the most extreme reference texts included** ([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)).

In the symbols of [reference-text scaling](#reference-text-scaling),

$$R_i=\sum_r O_{ir}A_r,\qquad O_{ir}=\sum_jF_{ij}P_{rj}\ge0,\qquad \sum_rO_{ir}=1 .$$

- **In words:** a raw score is a weighted average of the references' positions. Score the most extreme reference by its own words: if it shares any word with a reference placed elsewhere, some weight falls there, and it misses its own position.
- **What raw scores keep:** order and *relative* spacing. **What they lose:** level and unit.
- **Check** (6.2 Example 1, invented): references placed at 0, 5 and 10 come back as 3.75, 5 and 6.25.
- **In real data:** the references for the [British manifestos](#british-manifestos-of-1997-by-their-words) span 12 points, the new texts' raw scores half a point.
- **Remedy:** [stretch the scale back](#rescaling-text-scores), and say how.
- **Trap:** a raw score near the middle does not mark a moderate. Extreme texts score near the middle too.

*Lessons:* [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)

### Rescaling text scores

**Two ways to undo the bunching. They can disagree** ([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)).

Let $R_i$ be a new text's [raw score](#raw-score-bunching), and $\bar R$ the mean raw score of the new texts.

| | Rule | A text's place depends on |
|---|---|---|
| **By anchors** | the straight line that sends the extreme references' own raw scores, $R_{\text{lo}}$ and $R_{\text{hi}}$, back to their positions $A_{\text{lo}}$ and $A_{\text{hi}}$: $\;A_{\text{lo}}+(R_i-R_{\text{lo}})\dfrac{A_{\text{hi}}-A_{\text{lo}}}{R_{\text{hi}}-R_{\text{lo}}}$ | the references only |
| **By spread** (Laver, Benoit and Garry) | give the new texts the references' standard deviation, around their own mean: $\;\bar R+(R_i-\bar R)\dfrac{\text{SD of the references' positions}}{\text{SD of the new texts' raw scores}}$ | which other new texts are scored with it |

**Check** (6.2 Example 1, invented; references at 0, 5, 10 with raw scores 3.75, 5, 6.25):

| New text | Raw | By anchors | By spread, A and B alone | By spread, with C added |
|---|---|---|---|---|
| A | 4.25 | 2 | 1.46 | 0.55 |
| B | 5.75 | 8 | 8.54 | 10.37 |
| C | 4.75 | 4 | – | 3.83 (our arithmetic) |

- **What no stretch changes:** the order, and relative spacing within one set of texts.
- **Critique of the spread rule:** where a text lands depends on which are scored together (Lanny Martin and Georg Vanberg, *Political Analysis*, 2008; abstract only).
- **Standard errors** are stretched by the same factor.
- **Trap:** comparing a rescaled position with an expert's as if the unit had been measured. The unit was chosen.

*Lessons:* [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)

### Naming the dimension

**The program finds the line that best separates word use. What the line means has to be argued by the analyst** ([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)).

**Nothing in the counts names it.** In the model $\exp(a_i+\psi_j+b_jx_i)$ of [word-frequency scaling](#word-frequency-scaling), pick any $p$ and any $q\ne0$ and replace

$$x_i\to p+qx_i,\qquad b_j\to \frac{b_j}{q},\qquad \psi_j\to\psi_j-\frac{b_jp}{q}.$$

Every expected count is unchanged. Origin, unit and direction are chosen, as with votes ([scale identification](#scale-identification)).

- **In words:** the program can put texts in order. Only the analyst can say what the order is of.
- **What the line may be:** ideology, office, country, year, dialect; whichever separates word use most.
- **Check** (6.2 Example 2, invented): four parties differ by a ratio of 4 on "delivered" and "failed" (office) and of 1.5 on "wages" and "enterprise" (left against right). The line is office. Refitted with the economic words alone, it is left against right.

**How to argue for a name:**

1. *Against something independent:* experts, votes, surveys.
2. *Against a rival reading:* does the line follow office, year or language better than ideology? Units that change office are the test ([government-opposition dimension](#government-opposition-dimension)).
3. *Say which words or debates went in,* and why, before you see the line. They decide what the axis can be.

- **Trap:** calling the first dimension "ideology" because it is first.
- **Trap:** ordinary roll calls also follow who governs, so they are a weak check on whether a speech scale measures ideology.

*Lessons:* [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)

### Naming topics

**A topic's name is the analyst's interpretation, and needs documents behind it** ([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)).

- **Do this:** read a random sample of the documents that score high on the topic, not only its most probable words. Have a second reader name it without seeing the first name.
- **Ask:** does the topic vary with anything the study cares about?
- **Trap:** treating the name as output of the model. The output is a numbered list of word probabilities ([topic model](#topic-model)).
- **Trap:** choosing the grandest name that the top words allow.

*Lessons:* [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)

### Number of topics

**How many topics to look for is the analyst's input, not a finding** ([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)).

- **Report** whether your conclusion moves with more topics and with fewer.
- **Fit does not settle it:** models that predict unseen text better *may* give topics that people find less meaningful (Jonathan Chang and co-authors, "Reading Tea Leaves", 2009; abstract only).
- **Trap:** quoting that result as a rule. It says "may".

*Lessons:* [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)

### Government-opposition dimension

**A line in speech that separates those who defend the government from those who attack it, whatever their ideology** ([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)).

| Where | What the main line follows | Source |
|---|---|---|
| Irish Dáil, speeches | government against opposition | Benjamin Lauderdale and Alexander Herzog (*Political Analysis*, 2016; abstract only) |
| European Parliament, speeches | European integration and national divisions, not left against right | Sven-Oliver Proksch and Jonathan Slapin (*British Journal of Political Science*, 2010; abstract only) |
| German manifestos, 1990–2005, economic text | left against right | Slapin and Proksch (2008): correlations of .81 to .98, over 5 to 15 manifestos each |

- **The test:** follow parties that *change* office. If they cross the scale and the parties that keep their roles stay put, the axis is office. It is a [difference-in-differences](../econometrics/reference.md#difference-in-differences) with switchers.
- **What one year cannot rule out:** some other lasting trait that the governing parties share, such as age, region or house style. A lasting trait cannot move a party when it loses office.
- **What could show ideology moving as well:** evidence in both years that does not depend on who governs, such as expert placements.
- **Trap:** "the method failed." It found something real that is not what the reader assumed ([naming the dimension](#naming-the-dimension)).

*Lessons:* [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)

### Party divergence

**People's views spreading out: the whole country's distribution of views gets wider, whatever party anyone belongs to** ([6.3](lessons/06-03-measuring-polarization.md)). It is one of four claims that share the word "polarization".

| Claim | Says | Its number |
|---|---|---|
| **Divergence** | views are spreading out | the *spread*: the standard deviation of everybody's views, party ignored |
| [Sorting](#partisan-sorting) | party labels and views are coming to match | the gap between party means, the [overlap](#party-overlap), the [between-party share](#variance-between-parties) |
| [Affective polarization](#affective-polarization) | each side feels colder toward the other than toward its own | the [thermometer](#feeling-thermometer) gap |
| Elite distance | the parties' legislators vote further apart | roll-call scales ([DW-NOMINATE](#dw-nominate)) |

- **The four can move separately.** Say which one you mean.
- **What the gap between party averages cannot tell you:** whether views spread or sorted. It widens in both. The overall spread tells them apart.
- **Check** (6.3 Example 1, invented Sorimel): every view doubles from ±1 to ±2 and nobody changes party. The gap goes from 0.6 to 1.2, the spread from 1 to 2, the overlap stays at .70 and the between-party share at 9 percent.
- **How to compare two dates:** same questions, same mode, same definition of a partisan. Better, the same people.
- **Error to watch:** questions that allow few very extreme answers can miss a stretch at the ends.
- **Evidence:** [did views spread or sort](#did-views-spread-or-sort).
- **Other courses' senses:** [`comparative-politics` 4.8](../comparative-politics/lessons/04-08-explaining-and-measuring-backsliding.md) means hostility between voters ([two meanings](../comparative-politics/reference.md#two-meanings-of-polarization)); [`political-institutions` 4.4](../political-institutions/lessons/04-04-party-systems.md) the distance between [parties in a system](../political-institutions/reference.md#moderate-and-polarized-pluralism). A deliberating group's drift ([`political-philosophy` 5.3](../political-philosophy/lessons/05-03-deliberative-vs-aggregative-democracy.md)) is something else again, and so are exposed districts moving apart ([`international-relations` 5.4](../international-relations/lessons/05-04-the-politics-of-trade.md); [rightward or polarized](#rightward-or-polarized)).
- **Trap:** "voters moved apart", said of a wider gap between the parties' voters.

*Lessons:* [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md), [6.3](lessons/06-03-measuring-polarization.md)

### Partisan sorting

**Party labels and views coming to match, with no more spread overall** ([6.3](lessons/06-03-measuring-polarization.md)).

- **Signature:** the gap between party means up, the between-party share up, the [overlap](#party-overlap) down, the overall spread flat.
- **Why the flat spread matters:** by the [variance identity](#variance-between-parties), if the country as a whole has not spread out, the party averages can part only if the parties, on average, become more alike inside.
- **Check** (6.3 Example 1, invented): 100 voters stand at −1 and 100 at +1, in two parties of 100.

| | Gap | Spread | Overlap | Between-party share |
|---|---|---|---|---|
| before | 0.6 | 1 | .70 | 9% |
| sorting: 15 people leave each party for the other | 1.2 | 1 | .40 | 36% |
| [divergence](#party-divergence): every view doubles | 1.2 | 2 | .70 | 9% |

- **What the table never shows:** whether people changed *party* or changed their *mind*. Had those 30 people kept their party and swapped views, the sorting row would be the same. Only the same people, followed over time, can tell.
- **Is sorting polarization?** Both sides accept the facts and [part over the word](#did-views-spread-or-sort).
- **Among legislators** the comparable question has a further catch: a scale that gives each member one position for a career can only show replacement ([DW-NOMINATE](#dw-nominate)).
- **Trap:** "the spread is flat, so nobody changed their mind." Swapped views leave the spread flat too.

*Lessons:* [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md), [6.3](lessons/06-03-measuring-polarization.md)

### Affective polarization

**How much warmer people feel toward their own party than toward the other** ([6.3](lessons/06-03-measuring-polarization.md)). It is the sense used in the argument that hostility between voters lets backsliding go unpunished ([`comparative-politics` 4.8](../comparative-politics/lessons/04-08-explaining-and-measuring-backsliding.md), [polarization and democracy](../comparative-politics/reference.md#polarization-and-democracy)).

- **Measure:** own-party rating minus other-party rating on the [feeling thermometer](#feeling-thermometer), in degrees from 0 to 100.
- **Always ask which rating moved.** A cooler rating of one's *own* side narrows the gap.
- **What moves it with nobody's feelings changing:** interview mode, question wording, and [who still counts as a partisan](#partisan-composition-effect).
- **Validation:** check that it goes with something people *do* ([behavioral partisanship](#behavioral-partisanship)).
- **Evidence:** [party thermometer trends](#party-thermometer-trends), in the US and elsewhere.
- **Does lowering it change anything?** Experiments that undid about three decades' worth of dislike shifted support for democratic norms by no detectable amount (David Broockman, Joshua Kalla and Sean Westwood, *American Journal of Political Science*, 2023; abstract only). That is a null on one short-run route.
- **Trap:** it says nothing about how far apart people's *views* are.

*Lessons:* [6.3](lessons/06-03-measuring-polarization.md)

### Party overlap

**How much of the two parties' distributions of views coincide: 1 if they are identical, 0 if nobody in one party stands where anybody in the other does** ([6.3](lessons/06-03-measuring-polarization.md)).

At each position $v$ take the smaller of the two parties' shares, then add up:

$$\text{overlap}=\sum_v\min\bigl(s_A(v),\,s_B(v)\bigr),$$

where $s_A(v)$ is the share of party A's voters who stand at $v$.

- **Check** (6.3 Example 1, invented): one party has 65 percent at −1 and 35 at +1, the other the reverse, so the overlap is $.35+.35=.70$. After sorting it is .40; after a pure spreading-out, still .70.
- **What it responds to:** [sorting](#partisan-sorting), not [divergence](#party-divergence) as such.
- **Trap:** other studies use other definitions of overlap. Do not compare their numbers with these.

*Lessons:* [6.3](lessons/06-03-measuring-polarization.md)

### Feeling thermometer

**A survey question that asks people to rate a group from 0 (cold) to 100 (warm)** ([6.3](lessons/06-03-measuring-polarization.md)).

- **Used for:** own party minus other party, the measure of [affective polarization](#affective-polarization).
- **What moves it with nobody's feelings changing:** interviews that move from the doorstep to the screen; rewritten questions; lukewarm people who [stop naming a party](#partisan-composition-effect).
- **What it rates:** a *party*. People asked about "the other party" think of its politicians more than of its voters (James Druckman and Matthew Levendusky, *Public Opinion Quarterly*, 2019).
- **What supports it:** [choices](#behavioral-partisanship) show a similar pattern.
- **Trap:** reading it as neighbours who loathe each other. That claim needs a question about neighbours, worded alike in both years.

*Lessons:* [6.3](lessons/06-03-measuring-polarization.md)

### Partisan composition effect

**The average feeling of partisans changes because lukewarm people stop, or start, naming a party, though nobody's feelings change** ([6.3](lessons/06-03-measuring-polarization.md)).

- **Check** (6.3 Problem 1, invented): 40 strong partisans have a gap of 45, 60 weak ones a gap of 15, so the average is 27. Then 30 of the weak stop naming a party. The average over the 70 who are left is $2250/70\approx32.1$.
- **What kind of mistake:** the group being averaged was selected on the way. Its cousins are [conditioning on running again](#conditioning-on-running-again) and [selection into the record](#selection-into-the-record).
- **Remedy:** the same people at both dates, or the same definition of a partisan and a look at how many still fit it.
- **Trap:** dividing by the old number of partisans, which counts those who left as if they had a gap of zero.

*Lessons:* [6.3](lessons/06-03-measuring-polarization.md)

### Variance between parties

**The share of all disagreement that lies between the parties and not inside them** ([6.3](lessons/06-03-measuring-polarization.md)).

Take two parties of equal size. Let $\sigma^2$ be the variance of everyone's views, $w^2$ the average variance inside a party, and $g$ the gap between the party means. Then

$$\sigma^2=w^2+\left(\frac g2\right)^2,\qquad \text{between-party share}=\frac{(g/2)^2}{\sigma^2}.$$

- **Why:** each party's mean sits $g/2$ from the overall mean, and total variance is within plus between ([law of total variance](../probability-theory/reference.md#conditional-expectation-the-working-rulebook)).
- **Unequal parties,** with shares $p$ and $1-p$: the last term is $p(1-p)g^2$.
- **The share is an $R^2$:** that of a regression of views on party.
- **Backwards:** $g=2\sigma\sqrt{\text{share}}$. With the spread fixed at $\sigma$ the gap can be at most $2\sigma$, when everyone inside a party holds the same view.
- **Check:** in 6.3 Example 1, $1=0.64+0.6^2$ after sorting and $4=3.64+0.6^2$ after divergence.

**What noise does.** Independent error of variance $s^2$ in the survey answers adds to every spread and to no mean. It leaves $g$ alone and lowers the share to

$$\frac{(g/2)^2}{\sigma^2+s^2}.$$

Averaging $k$ questions cuts $s^2$ to $s^2/k$.

- **So a survey that adds questions can report more sorting with nobody sorting.** With $g=0.8$, $\sigma=1$ and $s^2=1$ the share is 0.08 from one question and 0.128 from four (6.3 Problem 2).
- **Remedy:** compare the same questions at both dates, or estimate the noise and take its variance out of both.
- **Trap:** using $g^2$ where the formula has $(g/2)^2$.
- **Trap:** a larger share does not say that views are more extreme. It says that party predicts them better.

*Lessons:* [6.3](lessons/06-03-measuring-polarization.md)

### Gridlock interval

**The policies that no proposal can change, given the voting rule and where the deciding members stand** ([6.3](lessons/06-03-measuring-polarization.md)). With a president and a filibuster it is derived in [`political-economy` 3.5](../political-economy/lessons/03-05-agenda-setters-and-veto-players.md) ([gridlock interval](../political-economy/reference.md#gridlock-interval) there). Here is the simplest case.

**Set-up.** A chamber has $n$ members with ideal points $x_{(1)}\le\dots\le x_{(n)}$ on a line. A change needs $k$ votes, with $k>n/2$. Each member votes for whatever is closer to their own position, and anyone may propose. The stuck policies are

$$\bigl[\,x_{(n-k+1)},\;x_{(k)}\,\bigr].$$

- **Why:** support for a move right starts at the right-hand end, so $k$ votes must reach the member who is $(n-k+1)$th from the left. A move left must reach the $k$th. Between those two *pivots*, neither move can gather $k$ votes.
- **Party means do not enter.** The rule decides whose positions matter.
- **Check** (6.3 Example 2, invented; nine members in two parties, whose means move from 4 apart to 8 apart):

| Votes needed | Pivots | Stuck before | Stuck after |
|---|---|---|---|
| six | 4th and 6th | −1 to 2 | −1 to 0 |
| eight | 2nd and 8th | −2 to 3 | −5 to 7 |

The same change shrinks one interval and stretches the other.

- **What it is:** a model's prediction about which policies can move, not a count of laws passed.
- **Trap:** "polarization causes gridlock" is not arithmetic. It is a claim about where the pivots go when parties separate.

*Lessons:* [6.3](lessons/06-03-measuring-polarization.md)

### Behavioral partisanship

**What people do when party is visible: whom they reward, choose or trust** ([6.3](lessons/06-03-measuring-polarization.md)). It is a check on what people *say* on a [thermometer](#feeling-thermometer).

- **Evidence:** asked to award a scholarship, 79 percent of Democrats (202 of 255) and 80 percent of Republicans (96 of 120) chose their own side's candidate (Shanto Iyengar and Sean Westwood, *American Journal of Political Science*, 2015).
- **What it supports:** ratings and choices show a similar pattern.
- **What it is about:** a task in a study, not life outside it.
- **Trap:** reporting the percentages without the task. They are shares of the people in one study who made one choice.

*Lessons:* [6.3](lessons/06-03-measuring-polarization.md)

### Language partisanship

**How well a neutral listener could guess a speaker's party from what was said** ([6.3](lessons/06-03-measuring-polarization.md)). Matthew Gentzkow, Jesse Shapiro and Matt Taddy (*Econometrica*, 2019).

- **Measure:** the chance of a right guess from one minute of speech. **.50 is guessing.**

| US Congress | Chance of a right guess |
|---|---|
| 1870s | about .54 |
| 1990 | .57 |
| 2007–09 | .73 |

- **The obvious estimator is wrong by construction.** With about half a million phrases to choose from, many are used by one side only by luck. So it finds large "differences" even when party labels are shuffled at random, and it reports recent speech as no more partisan than speech in the past.
- **A check you can run on any such measure:** shuffle the labels. What is left is luck, and should be at the floor.
- **General lesson:** with many features and few speakers, the difference between two groups is biased *upward*.
- **Trap:** ".73 of speech is partisan." It is a guessing rate, not a share of speech.
- **Cousin:** the [slant index](#media-slant-index) scores newspapers by phrases that divide the parties.

*Lessons:* [6.3](lessons/06-03-measuring-polarization.md)

### File drawer

**The studies that were run and never published, as against the ones we can read** ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)).

- **The assumption you make whenever you average what you have read:** the drawer is no more disappointing than the journals. That is, whether a study was published did not depend on what it found.
- **Who fills it:** an editor who prefers a finding to a blank; an author who sees a null and moves on. Neither need be a villain.
- **One drawer that could be opened:** in [a programme that listed what it ran](#a-file-drawer-opened), most of the loss came at the author's desk.
- **What it does to an average:** the [significance filter](#significance-filter).
- **How its outline is looked for,** since the drawer itself is rarely seen: [counts at the line](#caliper-test), the [funnel plot](#funnel-plot), the [p-curve](#p-curve).
- **What closes it:** publication decided before there are results ([registered report](#registered-report)), or a set of trials whose results all appear ([coordinated trials](#coordinated-trials), [pooled null](#pooled-null)).
- **What a list of studies still leaves out:** the regressions tried *inside* each study ([forking paths](../philosophy-of-science/reference.md#forking-paths)).
- **Trap:** "journals reject nulls." In the one drawer opened here, authors mostly did not write them up.

*Lessons:* [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)

### Significance filter

**When only significant results are published, the average published estimate is too large, and most so for weak studies** ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)).

An estimate $X$ is normal around the true effect $\theta$ with standard error $s$. Only estimates above $1.96\,s$ are published. Then

$$E[X\mid X>1.96\,s]=\theta+s\,\frac{\varphi(1.96-\theta/s)}{\Phi(\theta/s-1.96)},$$

where $\varphi$ and $\Phi$ are the standard normal density and distribution function. The denominator is the chance of being published. The fraction is the [inverse Mills ratio](../econometrics/reference.md#inverse-mills-ratio) at the cutoff $1.96-\theta/s$ ([`econometrics` 5.4](../econometrics/lessons/05-04-censoring-truncation-sample-selection.md)).

- **In words:** the filter adds a *bonus*. It is large when a study is weak, because only luck carries such an estimate over the line, and almost nothing when it is strong.
- **Check** (6.4 Example 1, invented; true effect 2 points):

| | Smallest publishable | Chance of being published | Average published |
|---|---|---|---|
| small studies, $s=2$ | 3.92 | .1685 | 4.99 |
| large studies, $s=0.5$ | 0.98 | .979 | 2.03 |

**The literature as a design.** You run it whenever you average what you have read.

- **Estimand:** the true effect $\theta$ that a body of studies is about, or the average one if effects differ.
- **Comparison:** the studies we can read, standing in for the studies that were run.
- **Identifying assumption:** whether a study was published did not depend on what it found.
- **What would falsify it:** a hole in $z$-statistics just below 1.96 ([caliper test](#caliper-test)); an empty lower corner that ends at the significance line ([funnel plot](#funnel-plot)); a list of what was run that is full of nulls.
- **Whom it is about:** a literature, never a single paper. A filter does not show that any one published estimate is wrong.
- **Later and elsewhere:** the size of the bonus is [exaggeration by power](#exaggeration-by-power); what it does to a repeat is [replication power after filtering](#replication-power-after-filtering). The same fault in case studies is [truncation on the outcome](../comparative-politics/reference.md#truncation-on-the-outcome).
- **Trap:** "the estimator is unbiased, so published estimates are right on average." It is unbiased *before* the filter.
- **Trap:** the cutoff is $1.96-\theta/s$, not 1.96, and the ratio is multiplied by $s$.
- **Trap (symbols):** $\theta$ was a spillover in [1.1](#interference-between-units).

*Lessons:* [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md), [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md), [6.4](lessons/06-04-what-filtering-does-to-a-literature.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Exaggeration by power

**How many times too large the average published estimate is. It depends only on how large the true effect is in standard errors** ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)).

With the [filter](#significance-filter) that lets through only significant positive estimates, and $s=1$:

| True effect | Chance of being published | Average published | Exaggeration |
|---|---|---|---|
| 0.5 | .07 | 2.40 | 4.8 times |
| 1 | .17 | 2.49 | 2.5 times |
| 2 | .52 | 2.77 | 1.4 times |
| 3 | .85 | 3.27 | 1.1 times |

- **In words:** truths that differ sixfold give published averages that differ by about a third. The published size says little about the true size when studies are weak.
- **Precision pays more than in proportion.** With a true effect of 1.5, halving the standard error from 1 to 0.5 takes the average from 2.61 to 1.64. The bonus falls by a factor of about 8, not 2: $s$ halves, *and* the truth moves further past the line (6.4 Problem 1).
- **Power** here is the chance of clearing the line; how to plan it is [minimum detectable effect](#minimum-detectable-effect) ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)).
- **In [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)** the exaggeration is written $m$, and decides whether a repeat can succeed ([replication power after filtering](#replication-power-after-filtering)).
- **Trap:** "a small study that still reached significance must have found something big." It could reach significance only with a big *estimate*. The size is the price of admission.

*Lessons:* [6.4](lessons/06-04-what-filtering-does-to-a-literature.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Type M and Type S error

**Among significant results: by how much the estimate exaggerates (M, magnitude), and how often it has the wrong sign (S)** ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)). Andrew Gelman and John Carlin, "Beyond Power Calculations" (*Perspectives on Psychological Science*, 2014).

- **Difference from the [filter](#significance-filter) above:** here significant results of *either* sign count.
- **At 10 percent power** a significant estimate is on average 3.7 times too large, and about 1 in 22 has the wrong sign.
- **In words:** low power misses effects *and* inflates the ones it finds.
- **Next to data:** in political science the median significant result is about [3.0 times too large](#underpowered-literature) against its own literature's average.
- **Trap:** computing them from the study's own estimate. The plausible true effect has to come from outside the study.
- **Trap:** "low power means most published findings are false." It is a statement about missed and inflated effects. The share that are false ([positive predictive value](../philosophy-of-science/reference.md#positive-predictive-value), [`philosophy-of-science` 3.3](../philosophy-of-science/lessons/03-03-replication-error-statistics-and-severe-testing.md)) depends also on how many tested ideas were true.

*Lessons:* [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)

### Caliper test

**Count the $z$-statistics that fall just above 1.96 and those that fall just below. Without a filter the two are about equally common** ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)).

- **Why:** in a narrow window the density of $z$ is nearly flat, whatever the true effects.
- **What an excess above points to:** selection at the line. It cannot say who did the selecting: editors, authors, or analysts trying one more specification.
- **Run on this course's own design:** [bunching in published RD studies](#bunching-in-published-rd-studies), 9 to 3, 11 to 4 and 14 to 5 as the window widens.
- **In simulation** (6.4 Example 2, invented): with a perfect filter there are none just below and about 82 just above; with no filter, about 22 and 25. Real filters leak, so real contrasts are softer.
- **Relative:** the [density test](#density-test-for-close-elections) of [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) uses the same logic on vote margins.
- **Trap:** a bunched count accuses nobody, and does not say which studies are exaggerated.
- **Trap:** a wide window. The further out you go, the more the two counts differ for ordinary reasons.

*Lessons:* [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)

### Funnel plot

**One dot per study: the estimate across, the standard error down, so that precise studies sit at the top** ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)).

- **One true effect and no filter** give a symmetric funnel: small studies scatter widely, evenly on both sides.
- **A filter** empties the lower corner where small insignificant studies belong. The empty part ends at the line *estimate* $=1.96\,\times$ *standard error*. Small studies then seem to find more.
- **What a tilt does not tell you:** why. See [funnel asymmetry](#funnel-asymmetry).
- **What it needs:** studies of different sizes.
- **What it cannot see:** a bias that all the studies share gives a tidy funnel around the wrong number.
- **Trap:** reading a tilt as proof of a [file drawer](#file-drawer). Only a hole just below the significance line points to selection at the line.

*Lessons:* [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)

### p-curve

**How the *significant* p-values of a set of studies spread between 0 and .05** ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)).

| Shape | What gives it |
|---|---|
| flat, one fifth in each bin of .01 | every true effect is zero, and nobody searched |
| bunched near zero | real effects. At a true effect of two standard errors, 55 percent lie below .01 and 7 percent above .04 |
| bunched near .05 | people collected data, or adjusted the analysis, until it just worked |

- **A [filter](#significance-filter) alone leaves no mark here:** the curve looks only at what passed.
- **It says nothing about size.** If only significant results are read, their average is too high however steep the curve.
- **A bias shared by all the studies** gives the same steep curve with no effect at all. A confounded design with a large sample has tiny p-values.
- **With few studies** the shape is suggestive at most. Compare the counts with one fifth per bin.
- **Trap:** "the curve is steep, so the effect is real." It says that something other than noise is in the studies, not what.
- **Trap:** "it leans toward .05, so the authors cheated." A shape in a literature accuses nobody.

*Lessons:* [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)

### Specification curve

**The estimate from every defensible choice of analysis, shown at once** ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)).

- **What it answers:** how much a finding depends on choices such as controls, sample and outcome. Searching among such choices, and its arithmetic, are [`econometrics` 2.7](../econometrics/lessons/02-07-multiple-testing-specification-search.md)'s ([multiple testing](../econometrics/reference.md#multiple-testing-arithmetic)).
- **It is only as good as its list.** A regression with a [bad control](../econometrics/reference.md#good-and-bad-controls) stays wrong however many neighbours agree with it.
- **Older relative:** [extreme bounds](#extreme-bounds-and-robustness) ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)).
- **In replication's terms** it is a test of robustness: the same data, other choices ([kinds of replication](#kinds-of-replication)).
- **Trap:** the share of significant specifications is not a probability that the effect is real.

*Lessons:* [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)

### Funnel asymmetry

**A tilted funnel says that small studies differ from large ones. It does not say why** ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)).

**The test for tilt.** Regress $x/s$ on $1/s$, where $x$ is a study's estimate and $s$ its standard error. The intercept is zero if small and large studies agree.

**Two worlds, one funnel** (6.4 Example 2, invented; leaflet trials large, phone trials in between, door-to-door trials small):

| | Leaflets | Phone calls | Door visits |
|---|---|---|---|
| typical $s$ | 0.4 | 1.2 | 2.4 |
| **World A:** one true effect | 1 | 1 | 1 |
| average published, significant only | 1.2 | 3.0 | 5.7 |
| **World B:** effects differ, trials sized to match | 1 | 3 | 6 |
| average published, everything | 1.0 | 3.0 | 6.0 |

The tilt test rejects every time in both (average intercepts 2.2 and 2.5 in 1,000 simulated literatures each).

**What separates them:**

1. *Just below the line:* none in A against about 82 just above; about 22 and 25 in B ([caliper test](#caliper-test)).
2. *Within one campaign:* in A its smaller trials still report more; in B they do not.

- **Why B happens:** teams that expect a large effect can run a small trial. Then power, not truth, is the same everywhere.
- **The crux (6.4):** when small studies report bigger effects, is that a filter, or a world in which effects differ?
- **What would move it:** a list of what was run, from a registry or a funder.
  - A drawer full of nulls embarrasses those who say that effects differ, who can reply that the missing nulls tested weaker treatments.
  - An empty drawer embarrasses those who say filter, who can reply that a list of studies omits the regressions tried inside them.
  - Or ask again, in large planned studies whose results appear whatever they are ([pooled null](#pooled-null), [registered report](#registered-report)).
- **Trap:** seeing a tilt and trusting only the most precise trials. In World A that is right. In World B it is wrong about door visits by a factor of six.

*Lessons:* [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)

### Correcting for publication

**Weight each published estimate by one over its relative chance of appearing, so that the ones we see stand in for the ones we do not** ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)).

If an insignificant result is $r$ times as likely to be published as a significant one ($0<r\le1$), then

$$\text{corrected mean}=\frac{n_S\,\bar x_S+\frac1r\,n_I\,\bar x_I}{n_S+\frac1r\,n_I},$$

where $n_S$ and $n_I$ count the published significant and insignificant results, and $\bar x_S$, $\bar x_I$ are their means.

- **Check** (6.4 Problem 3, invented): 30 significant with mean 4.0 and 10 insignificant with mean 0.8. As published the mean is 3.2. With $r=\frac15$ it is $(120+40)/80=2.0$; with $r=\frac12$, 2.7; with $r=\frac1{10}$, 1.5.
- **Assumption:** publication depends on significance alone. Among insignificant results, those that appeared are like those that did not.
- **Where $r$ comes from:** outside the published estimates (a funder's records, replications), or a model of a meta-analysis.
- **Estimated chances:** Isaiah Andrews and Maximilian Kasy (*American Economic Review*, 2019) find significant results over 30 times likelier to appear than insignificant ones in laboratory economics and psychology. For significant *negative* employment effects of the minimum wage, about 3 times.
- **Filters are not everywhere alike.** The 1,198 budget-cycle estimates that Andrew Philips pooled (*Public Choice*, 2016; abstract only) show small effects that survive such checks ([budget-cycle test](#budget-cycle-test), [3.4](lessons/03-04-political-budget-cycles-estimated.md)). Test for a filter; do not assume one.
- **When it fails:** if *no* insignificant result was published there is nothing to weight up.
- **What it does not repair:** a biased design. The corrected mean is the average of what the studies estimated, any shared bias included.
- **Trap:** the weight enters the denominator too.
- **Trap:** "30 times" is a ratio of chances, not a probability.

*Lessons:* [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)

### Failure and its test

**What can go wrong with a finding, and whether going back to the old data, or bringing new data, would show it** ([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)). The three ways of trying again are [kinds of replication](#kinds-of-replication).

| What went wrong | For example | Same data shows it? | New data shows it? |
|---|---|---|---|
| Data | a town entered twice | yes | not why |
| Code | a line that drops five countries | yes | not why |
| Standard errors | districts assigned, villages counted as independent ([clustering](../econometrics/reference.md#cluster-robust-variance)) | yes | not why |
| Choices | significant with one set of controls only | yes | not why |
| Luck, then a filter | a weak study that cleared the line | no | yes |
| Place and time | true in one quiet primary | no | yes |
| Design | reforming states were already changing | **no** | **no** |

"Not why": the repeat may fail too, without saying which step was wrong.

**A re-test as a design.**

- **Estimand:** one of four questions. Is the number right? Does it depend on the analyst's choices? Was it luck? Is it true elsewhere?
- **Comparison:** the original against the same data and code, the same data and other choices, or new data.
- **Identifying assumption:** the re-test differs from the original only in the respect being tested.
- **What would falsify it:** a protocol or a population that changed as well.
- **Whom it is about:** the sites and years re-tested.
- **Luck and place are different failures.** The [Michigan letter](#social-pressure-effect) sits 27 standard errors from zero, so no filter made it, and it was still smaller elsewhere ([4.1](lessons/04-01-turnout-field-experiments.md)).
- **Applied to six of this course's own estimates** in a table in [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md).
- **Trap:** "it reproduced, so it is right." Running the code again repeats a mistake in it exactly. Start from the raw file, or read the code against the codebook.
- **Trap:** a second sample from the same year does not test whether the finding holds in other years.

*Lessons:* [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### What re-testing cannot show

**A bias shared by the original and the repeat comes back every time** ([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)).

- **Repeat a confounded comparison faithfully** and you get the same confounded answer. No re-analysis that keeps the comparison repairs it, and no commitment made in advance does.
- **What a re-analysis *can* do** is raise a suspicion, for instance if earlier trends are in the file. It cannot supply the missing comparison.
- **Check** (6.5 Example 2, invented): a [registered report](#registered-report) whose comparison is biased by 1.5 prints 2.50 on average for a true effect of 1. The [filter](#significance-filter) alone gives 2.49. The two look alike, and faithful repeats would keep averaging the first.
- **What it needs instead:** another design.
- **Also invisible** to funnels, p-curves and counts: see [p-curve](#p-curve) and [funnel plot](#funnel-plot).
- **Trap:** "pre-registered, therefore causal." A plan fixes *what* is compared, not whether the comparison is fair.

*Lessons:* [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Replication power after filtering

**A repeat sized for an exaggerated published effect is too small for the true one, so a true finding can easily fail to replicate** ([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)).

Let the published estimate be $m$ times the true effect $\theta$ ($m$ is the [exaggeration](#exaggeration-by-power)). A repeat planned for 80 percent power *at the published size* has standard error $m\theta/2.80$ ([minimum detectable effect](#minimum-detectable-effect), [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)). It is significant in the original direction with chance

$$\Phi\!\left(\frac{2.80}{m}-1.96\right).$$

| Exaggeration $m$ | 1 | 1.5 | 2 | 2.5 | 3 |
|---|---|---|---|---|---|
| Chance of success | .80 | .46 | .29 | .20 | .15 |

- **In words:** a literature without one false claim can fail most of its replications, if a filter chose which estimates were printed.
- **To get back to .80** the sample must be $m^2$ times larger.
- **For another planned power** put $1.96+\Phi^{-1}(\text{power})$ in place of 2.80. At 99.6 percent that is 4.61, and an effect printed 2.5 times too large then succeeds 45 percent of the time.
- **A true effect of zero** "succeeds" 2.5 percent of the time. So to read a failure, compare how often a *real* effect would have failed with 97.5 percent.
- **The crux (6.5):** when a repeat fails, was the original false, exaggerated, or true only where it was found?
- **What would move it:**
  - A repeat sized for *half* the published effect. A clear zero there would embarrass "only exaggerated", whose defenders can answer that times had changed.
  - Several sites under one protocol ([coordinated trials](#coordinated-trials)). Sites that agree would embarrass "true only there", whose defenders can answer that the new sites were too alike.
- **Trap:** "80 percent power, so a failure means the original is 80 percent likely to be false." The 80 percent assumed the published size, and a chance of failing is not a chance of being false.
- **Trap:** the factor for the sample is $m^2$, not $m$.

*Lessons:* [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Study registry

**A public list saying that a study exists, so that someone can count what was run** ([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)).

- **Example:** the American Economic Association's registry of randomized trials held 13,331 trials on 22 December 2026.
- **What an entry need not do:** fix the analysis, or come before the study. (That registry does require outcomes and a public description of the design.) It takes finished studies too.
- **What it is good for:** a denominator. It is the kind of list that could settle whether a [file drawer](#file-drawer) exists.
- **Difference from a [pre-analysis plan](#pre-analysis-plan):** the plan names outcomes, sample, model and subgroups *before* the data.
- **Trap:** "registered" read as "pre-registered".
- **Trap:** a list of studies does not list the regressions tried inside them.

*Lessons:* [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Pre-analysis plan

**A dated statement, made before the data, of outcomes, sample, model and subgroups** ([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)).

- **It binds the author:** searching becomes visible.

**What each commitment does** (6.5 Example 2, invented: a reform truly raises each of six outcomes by 1, each estimated with standard error 1, errors correlated at .5):

| Regime | Chance of a published claim | Average published effect |
|---|---|---|
| best of six outcomes, printed if significant | .47 | 2.61 |
| a plan names one outcome; printed if significant | .17 | 2.49 |
| [registered report](#registered-report): that outcome, printed whatever it shows | 1 | 1.00 |
| the same, but the comparison is biased by 1.5 | 1 | 2.50 |

- **In words:** the plan stopped the search inside the study, not the filter outside it. It cut the claims by nearly two thirds and hardly changed their size.
- **It buys least** where there was little to choose. With one sensible outcome the first two rows would be the same.
- **Checking a plan against its paper:** is the primary outcome reported, for the planned sample? Is the headline in the plan? What was promised and is not mentioned? Is anyone missing, and from which arm?
- **How plans have worked:** [evidence on plans and registered reports](#evidence-on-plans-and-registered-reports).
- **Does *when* a hypothesis was fixed change the evidence,** or only what a reader knows about how the report was made? The dispute is [`philosophy-of-science` 3.3](../philosophy-of-science/lessons/03-03-replication-error-statistics-and-severe-testing.md)'s ([pre-registration](../philosophy-of-science/reference.md#pre-registration), with the [likelihood principle](../philosophy-of-science/reference.md#likelihood-principle) and [severity](../philosophy-of-science/reference.md#severity-requirement)). Both sides want the search disclosed.
- **A plan does for a study what a [test set](../machine-learning/reference.md#splits-leaks-and-selection) does for a model** ([`machine-learning` 4.1](../machine-learning/lessons/04-01-model-selection-and-cross-validation.md)): it is worth something only if it was fixed before the choosing began.
- **Trap:** "the plan was broken, so the authors were dishonest." The plan shows *that* they departed from it, not why.

*Lessons:* [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Registered report

**The journal judges the question and the design, and decides on publication before there are results** ([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)).

- **It binds the journal as well as the author:** a null gets printed.
- **What it makes true by design:** the assumption that a [filter](#significance-filter) breaks, that publication did not depend on the result ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)).
- **In the table under [pre-analysis plan](#pre-analysis-plan)** it takes the average published effect from 2.49 to 1.00, the truth.
- **What it does not do:** repair a comparison ([what re-testing cannot show](#what-re-testing-cannot-show)).
- **Results outside the plan** can still be reported, marked as [exploratory](#exploratory-and-confirmatory).
- **Evidence:** in psychology, the first hypothesis was supported in [44 percent of registered reports against 96 percent of ordinary articles](#evidence-on-plans-and-registered-reports).
- **Trap:** "registered reports cut false positives in half." Authors choose the format, so that is a contrast, not an effect.

*Lessons:* [6.4](lessons/06-04-what-filtering-does-to-a-literature.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Exploratory and confirmatory

**A result found after looking at the data, as against one named in advance** ([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)).

- **An exploratory result is a hypothesis for the next study,** at a size that may flatter it. Label it. Do not throw it away, and do not bank it.
- **Case, from Uganda** ([4.7](lessons/04-07-vote-buying-in-the-field.md)): the planned comparison, at treated polling stations, moved support for incumbents by −0.07 standard deviations (0.05). The −0.17 (0.10) for treating a whole parish was read off a line that was not in the plan, as the authors say. The two are also different comparisons.
- **A departure can be innocent** if the paper says so where it reports the result: which split was not planned, what the other groups showed, why units went missing.
- **Trap:** "it was not in the plan, so it is false."
- **Trap:** "the trial was pre-registered", said of a headline that the plan does not contain.

*Lessons:* [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Success rules for replication

**"Did it replicate?" depends on the rule used to answer** ([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)).

**One repeat, three verdicts** (6.5 Example 1, invented). The original found 6 points (2.5), the repeat 3.4 (2.1).

| Rule | Arithmetic | Verdict |
|---|---|---|
| Is the repeat significant? | $3.4/2.1=1.6$ | no: "failed to replicate" |
| Is the original inside the repeat's 95 percent interval? | −0.7 to 7.5 | yes: "consistent" |
| Do the two differ? | by 2.6, with standard error $\sqrt{2.5^2+2.1^2}=3.3$, so $z=0.8$ | no evidence that they do |

- **All three are in use.** Name yours before the repeat is run.
- **In a large project** of 2026, thirteen rules give success rates from 29 to 75 percent on the same claims ([rates](#robustness-and-replication-rates-2026)).
- **This course's default** when none is named: significant at 5 percent, in the original direction.
- **How likely success was in the first place** depends on how much the original was inflated ([replication power after filtering](#replication-power-after-filtering)).
- **Trap:** the third rule compares [two estimates](#difference-between-two-estimates), so both standard errors count. "One is significant and the other is not" does not show that they differ.

*Lessons:* [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

## Studies and disputes

**Module 1 · From a model to an estimate (lessons 1.1–1.4)**

### Goldberg and Maggi on US protection

**The first structural run of the [protection-for-sale test](#protection-for-sale-test): across US industries in 1983, both signs come out as the model predicts** ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)).

- **Source:** Pinelopi Goldberg and Giovanni Maggi, "Protection for Sale: An Empirical Investigation" (*American Economic Review*, 1999). The coefficients are read as reprinted by the critics below; the article itself was not opened.
- **Compares:** 107 US industries in 1983, their coverage by nontariff barriers against $z$ (domestic output over imports), organized and unorganized apart.
- **Identifying assumption, in words:** the industry traits that predict output and organization are unrelated to whatever else moves protection.

| | Estimate (standard error) | Implies |
|---|---|---|
| $c_1$, on $z$ | $-0.0093$ (0.0040) | share of the population in organized industries: $\alpha_L\approx0.88$ |
| $c_2$, on $z$ for organized industries | $0.0106$ (0.0053) | weight on welfare relative to contributions: $a\approx93$ |

- **How firm is $a$?** It is roughly one over $c_2$, which is two standard errors from zero. Across $c_2$'s 95 percent interval, 0.0002 to 0.021, $a$ falls from several thousand to 47 (our arithmetic, with $c_1$ held at its estimate). The working paper's abstract puts $a$ at 50 to 88; do not mix the two figures.
- **Critique:** Susumu Imai, Hajime Katayama and Kala Krishna, "Protection for Sale or Surge Protection?" (*European Economic Review*, 2009; December 2006 version read), simulate a world where nobody bids. Organized industries, and only they, can get a quota when imports surge. The standard regression still returns the predicted signs and a large $a$.
- **The critics' own limit:** they did not test their alternative on real data and do not claim it does better.
- **Trap:** "it shows that contributions buy tariffs." The predicted signs support every model that predicts them.

*Lessons:* [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)

### Three claims in the Brazilian audit study

**One paper, three kinds of claim: a total effect from a lottery, a measured spillover, and a split by mechanism from a model** ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)).

- **Source:** Eric Avis, Claudio Ferraz and Frederico Finan, "Do Government Audits Reduce Corruption?" (*Journal of Political Economy*, 2018; May 2017 version read, 983 audits).
- **Compares:** Brazilian municipalities drawn for audit by lottery, those audited before against those never audited before. Outcome: the logarithm of acts of corruption found.

| Claim | Figure | Rests on |
|---|---|---|
| Total effect of a past audit | $-0.079$ (0.028), about 8 percent fewer acts | the lottery |
| Spillover: one more audited neighbour | $-0.020$ (0.015) across all municipalities; about 7.5 percent fewer acts where there is local AM radio | the lottery of the neighbours |
| Split by mechanism | 72 percent legal and other non-electoral costs, 28 percent electoral discipline, under 1 percent selection | a structural model, not the lottery |

- **What it teaches:** [interference](#interference-between-units) can be measured, and a [mechanism](#mechanism-test) share is only as good as the model that splits the total.
- **Trap:** 8 percent is of the acts found, not percentage points.
- **Trap:** never give the 7.5 percent without its condition.
- **The design,** and audits as a treatment of voters, are [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)'s ([audit-lottery design](#audit-lottery-design)).

*Lessons:* [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)

### Credibility revolution

**The turn in empirical economics and political science toward designs that make one stated effect believable, and the argument over what it cost** ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)).

| Voice | Position |
|---|---|
| Joshua Angrist and Jörn-Steffen Pischke, "The Credibility Revolution in Empirical Economics" (*Journal of Economic Perspectives*, 2010) | better research design was the main engine of improvement |
| Angus Deaton, "Instruments, Randomization, and Learning about Development" (*Journal of Economic Literature*, 2010) | effects without mechanisms teach little; experiments have no special claim to knowledge |
| Guido Imbens, "Better LATE Than Nothing" (*Journal of Economic Literature*, 2010) | a credible local answer to a well-defined question beats none |
| Scott Ashworth, Christopher Berry and Ethan Bueno de Mesquita, *Theory and Credibility* (2021) | theory and design are complements |

- **What a design-first rule gives up:** questions with no usable comparison, and parameters no design delivers, such as the government's weight on welfare in the [protection-for-sale test](#protection-for-sale-test).
- **The crux:** whether well-identified local effects add up to general knowledge without a model that says what carries over from one place to the next.
- **What would move it:** use local effects from several settings to predict an experiment in a new one, with a model and without.
  - If the forecast without a model does as well, that embarrasses those who say effects alone teach little. They can answer that the settings happened to be alike.
  - If structural models fail on data they were not fitted to, that embarrasses their users. They can answer that this model was wrong, not modelling.
- **Trap:** Deaton does not reject experiments, and Imbens does not call a local effect the ideal target.

*Lessons:* [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)

### Property protection and income by least squares

**Former colonies that score one point higher on protection against expropriation have about 68 percent more income per head, as an association** ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)).

- **Source:** Daron Acemoglu, Simon Johnson and James Robinson, "The Colonial Origins of Comparative Development" (*American Economic Review*, 2001; article read, Table 2).
- **Compares:** 64 former colonies by a 0 to 10 score for protection against expropriation, averaged over 1985–95. Outcome: the logarithm of GDP per head in 1995.
- **What a causal reading would have to assume:** countries that protect property would otherwise have been no richer.

| Specification | Coefficient (standard error) |
|---|---|
| Score alone | 0.52 (0.06) |
| With latitude and continent held fixed | 0.41 (0.06) |

- **Units:** $e^{0.52}-1\approx0.68$, hence 68 percent per point.
- **Critique, the authors' own:** rich countries [can afford better institutions](../institutions-and-development/reference.md#reverse-causation-from-income-to-institutions); many other causes of income travel with institutions; the score was given after the fact, and with error. So they do not read 0.52 as the effect, and turn to an instrument, the [settler-mortality estimate](#settler-mortality-estimate) of [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md).
- **Trap:** 0.52 (0.06) is precise about the association. It says nothing about who chose the institutions.
- **Trap:** compare the instrument's 0.94 with 0.52, not with 0.41, which holds more fixed.

*Lessons:* [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)

### Constitutions and spending dispute

**Do electoral rules and forms of government change how much governments spend, or do countries that spend alike choose alike?** ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)).

- **The finding:** Torsten Persson and Guido Tabellini (*The Economic Effects of Constitutions*, 2003; "Constitutional Rules and Fiscal Policy Outcomes", *American Economic Review*, 2004).
  - *Compared:* democracies with different rules.
  - *Assumption:* after corrections for the choice of constitution, countries with different rules would otherwise spend alike.
  - *Direction* (abstract only; no coefficient read): smaller government under majoritarian than proportional elections, and under presidents than parliaments.
- **The re-examination:** Lorenz Blume, Jens Müller, Stefan Voigt and Carsten Wolf (*Public Choice*, 2009; abstract only) extend the sample from 85 countries to as many as 116.

| Pattern | In the larger sample |
|---|---|
| Presidents spend less than parliaments | vanishes almost entirely |
| Majoritarian elections go with lower spending | largely holds |

- **What a larger sample tests:** whether the pattern is stable, not why each constitution was chosen.
- **The crux:** whether the reasons a country has its institutions can be written down as controls.
- **What would move it:**
  - An estimate that holds still as controls closer to the choosers' own information go in would embarrass the sceptic, who can reply that the decisive reason was never recorded.
  - Reforms inside one country whose timing came from outside, if they show something else, would embarrass the regression. Its defender can reply that a few reforming countries are not the world.
- **From inside countries** ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)): the Swiss cantons agree on composition, not on size ([proportional rule and spending](#proportional-rule-and-spending)).
- **Trap:** "it overturned the book." One half went, the other largely held, and both studies share the [cross-country design](#cross-country-regression).

*Lessons:* [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)

### Overreported turnout

**Many people who did not vote tell surveys that they did: in one 2008 online survey, about half of the validated nonvoters** ([1.3](lessons/01-03-measurement-before-identification.md)).

- **Source:** Stephen Ansolabehere and Eitan Hersh, "Validation: What Big Data Reveal About Survey Misreporting and the Real Electorate" (*Political Analysis*, 2012; article read).
- **Compares:** the answers of 26,181 respondents to the 2008 CCES (Cooperative Congressional Election Study) with a commercial file of official voting records.
- **Identifying assumption, in words:** no voting record means no vote ([vote validation](#vote-validation)).

| 2008, percent (Table 1; no standard errors printed) | |
|---|---|
| Said they voted | 84.3 |
| Validated as voting | 68.5 |
| Turnout among eligible voters | 61.6 |
| Validated *nonvoters* who claimed a vote | 52.0 |
| Validated voters who said they voted | 99.1 |

- **The survey's miss, split:** 22.7 points $=15.8$ of misreporting $+\,6.9$ of who ends up in the survey.
- **The error runs one way,** and it is commoner among nonvoters who are educated, partisan and interested in politics: the traits that go with voting. So regressions on *reported* votes overstate those traits.
- **For a comparison of groups** it is a [yes/no outcome recorded with error](#misclassified-binary-variable): equal rates shrink a gap, unequal rates can do anything.
- **Critique and reply:** [failed match or false report](#failed-match-or-false-report).
- **What experiments do about it:** take turnout from public records, not from answers ([4.1](lessons/04-01-turnout-field-experiments.md)). Questions designed around the wish to look good are [4.6](lessons/04-06-measuring-what-nobody-admits.md)'s ([social desirability](#social-desirability-bias)).
- **Trap:** "half of Americans lie about voting." It is half of validated *nonvoters*, in one online survey, and some may be failed matches.

*Lessons:* [1.3](lessons/01-03-measurement-before-identification.md), [4.1](lessons/04-01-turnout-field-experiments.md)

### Failed match or false report

**When a respondent who claims a vote cannot be found in the records, did they misreport, or did the match fail?** ([1.3](lessons/01-03-measurement-before-identification.md)). It is the dispute over [vote validation](#vote-validation).

**The validators.** Ansolabehere and Hersh ([2008](#overreported-turnout)) had anticipated the worry: among respondents who were found in the database, much the same people misreport. Ted Enamorado and Kosuke Imai (*Public Opinion Quarterly*, 2019; article read) match two 2016 surveys to a file of over 180 million voter records with a probability model.

| 2016, percent (standard errors) | ANES, $N=3{,}649$ | CCES, $N=52{,}899$ |
|---|---|---|
| Said they voted (Table 1) | 76.0 (0.9) | 83.8 (0.3) |
| Validated, matched by algorithm (Table 4) | 65.0 (1.0) | 55.7 (0.4) |
| Validated, then reviewed by hand (Table 4) | 59.8 (1.0) | 50.3 (0.4) |
| Matched nonvoters who claimed a vote (Table 6, two sets of matches) | 33.7 (3.0), 30.8 (3.5) | 43.5 (1.3), 44.4 (1.8) |

Actual turnout was 57.6 or 58.8, by source. (ANES: American National Election Studies. CCES: Cooperative Congressional Election Study.) They blame mostly overreporting.

**The dissent.** Matthew Berent, Jon Krosnick and Arthur Lupia (*Public Opinion Quarterly*, 2016; abstract only), on another 2008 survey, hold that matching misses many registered voters. The misses pull validated turnout down, so its apparent accuracy is "likely an illusion"; and respondents who can be checked nearly always answered truly.

**The reply.** That high accuracy pools the matched nonvoters with the far more numerous matched voters. Among nonvoters who *were* found, 31 to 44 percent claimed a vote.

**What stays untidy.** Hand review lowers both figures by about 5 points. That brings the ANES nearer to actual turnout and takes the CCES further from it; the authors suspect that patchy addresses in the CCES make reviewers discard true matches. Under either rule, one survey misses actual turnout by at least 6 points (our arithmetic).

- **Other evidence, abstracts only:**
  - Simon Jackman and Bradley Spahn (*Political Analysis*, 2019) split the 2012 ANES gap, at least 13 points. Overreporting makes up 6, the largest part.
  - Jeffrey Karp and David Brockington (*Journal of Politics*, 2005), with validated turnout from five countries, find that nonvoters may be likelier to claim a vote where voting is commoner.
- **The crux:** is a respondent who cannot be found in the records a nonvoter or a failed match?
- **What would move it:**
  - A match that often missed *known* voters would embarrass the validators, who can still point to the nonvoters they did find.
  - A survey drawn *from* the voter file, needing no match, would embarrass the critics if it found as many false claims. They could answer that it leaves out the people the records lose.
- **Trap:** the paper's summary says 30 to 40 percent; its Table 6 says 31 to 44. Cite the table.

*Lessons:* [1.3](lessons/01-03-measurement-before-identification.md)

### DW-NOMINATE

**The standard left-right scale for members of the US Congress, built from roll calls by Keith Poole and Howard Rosenthal; scores run from $-1$ to 1** ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)). It is published by Voteview. The method is [ideal point estimation](#ideal-point-estimation).

**The gap between the parties' mean scores,** first dimension, US House, from Voteview's member file of 22 December 2026:

| Congress | Gap | Democrats to the right of the leftmost Republican |
|---|---|---|
| 92nd (1971–72) | 0.565 | 53 |
| 119th (2025–26, still being updated) | 0.912 | none |

The gap comes without a standard error, although the scores are estimates.

- **Assumption that ties the decades together:** in the current file each member holds *one* position for a whole career, so overlapping careers [bridge](#bridging-members) each Congress to the next. Earlier versions let members drift in a straight line.
- **Its consequence:** the whole rise is *replacement* of members, by construction (a few party-switchers, who can get a second score, aside). The file cannot show that anybody's views changed.
- **Finding of the scale's authors:** one dimension organizes most voting in Congress.
- **Critique:** the gap mixes preference, [pressure](#discipline-or-agreement) and [agenda](#selected-agenda). David Bateman, Joshua Clinton and John Lapinski (*American Journal of Political Science*, 2017; abstract only) add what civil-rights votes were about, and find today's parties relatively less divided than is commonly thought.
- **In the scale's defence:** it sorts most votes correctly, and claims to summarize behaviour, not motives.
- **What it is about:** members' votes, not voters. What the gap says about polarization is [6.3](lessons/06-03-measuring-polarization.md)'s ([party overlap](#party-overlap), [partisan sorting](#partisan-sorting)).
- **Trap:** never write from this file that members moved, and never use these scores as an outcome that could change within a member.
- **Trap:** give the file's date. Scores shift slightly each time it is re-estimated.

*Lessons:* [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md), [6.3](lessons/06-03-measuring-polarization.md)

### Party influence dispute

**How much of the distance between the parties' votes is discipline, and how much is the members' own positions?** ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md)). Equal pressure on every vote [cannot be seen in the votes](#discipline-or-agreement), so each side needs something the leaders do not reach.

| Method | Leans on | Reports |
|---|---|---|
| *Lopsided votes.* James Snyder and Tim Groseclose (2000) | leaders have little reason to press when a vote is lopsided; take positions from those votes, then ask whether party still predicts close ones | party influence in nearly every Congress, 1871 to 1998 |
| *A cutpoint per party, and switchers.* Nolan McCarty, Keith Poole and Howard Rosenthal (2001) | a switcher's own views | House, 1947–1998: a second cutpoint barely improves the fit, but switchers' positions shift, so discipline shows in *where* a member is placed |
| *Whip counts.* Nathan Canen, Chad Kendall and Francesco Trebbi (2020) | what members told the whips, before the floor vote, was not yet pressed; and a structural model of agenda, pressure and votes | parties account for **about 40 percent** of polarization in House voting, 1977–1986 |

All three were read in abstract only. The abstract prints no standard error for the 40 percent.

- **Attack and reply:** McCarty, Poole and Rosenthal say that the lopsided-vote method exaggerates party influence. Snyder and Groseclose (2001) reply that it places moderates about as well as extremists, and that counting correctly classified votes badly understates party influence.
- **What the algebra adds:** constant pressure hides in positions, and only pressure that varies from vote to vote needs a second cutpoint.
- **Reading the 40 percent:** a share of the distance between *votes*, in one decade, given the model. It is not "40 percent of polarization is unreal".
- **A later working paper** by the same three (December 2020), with another method, says about 65 percent for 2018. That is a different quantity, not an update.
- **Not in the lesson, abstract only:** Keith Krehbiel (2003) shows that the lopsided-vote coefficient cannot tell kinds of party influence apart, and can rise, fall or stay put when one party's influence grows.
- **The crux:** whether any votes exist on which members can be taken to act without party pressure.
- **What would move it:** whip counts for more periods; free votes on questions usually whipped; switchers who moved for reasons unrelated to a change of view.
  - If parties split as sharply when the whips stand down, that embarrasses whoever credits discipline, who can reply that members anticipate their leaders.
  - If they loosen, that embarrasses whoever credits agreement, who can reply that leaders free only the votes that divide their own side.

*Lessons:* [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md), [6.3](lessons/06-03-measuring-polarization.md)

**Module 2 · Close elections and the regression-discontinuity design (lessons 2.1–2.5)**

### Lee 2008 on the US House

**Districts that Democrats barely won gave the party 7.7 points more of the vote next time than districts it barely lost** ([2.1](lessons/02-01-the-close-election-rd.md)). David Lee, "Randomized Experiments from Non-random Selection in U.S. House Elections" (*Journal of Econometrics*, 2008; article read).

- **Compares:** districts the Democrats barely won and barely lost, by the Democratic share of the vote at the next election, US House, 1948–1998. The design is the [close-election design](#close-election-design).
- **Identifying assumption, in words:** apart from who won, nothing about districts jumps at the line.
- **Estimate:** 0.077, that is 7.7 points of vote share (standard error 0.011; 6,558 district elections). It comes from a fourth-order curve fitted to *all* the races, not from a line near zero.
- **Check:** the same regression on the *previous* election's share finds a gap of only 0.002 (0.011).
- **Whose advantage:** the [party's](#incumbency-advantage), by member, label and office together.
- **Critique:** it cannot say whether voters reward the member or the label ([personal and partisan advantage](#personal-and-partisan-advantage)), and a flexible curve lets landslides influence the height at zero ([global polynomial weights](#global-polynomial-weights)).
- **Reply:** Lee chose the party on purpose, since [candidates drop out selectively](#conditioning-on-running-again) and a party's result is recorded whoever its nominee is. And a local line on his data gives 0.082 (0.008) in Gelman and Imbens's re-analysis (2019), so the figure does not hang on the curve.
- **Related, with other estimands:** Gelman and King (1990), a sitting legislator against a fellow partisan in an open seat, by regression; Pablo Querubín (2016; abstract only), on relatives of bare winners in the Philippines.
- **Trap:** the scale is share of the vote, not the chance of winning.

*Lessons:* [2.1](lessons/02-01-the-close-election-rd.md), [2.4](lessons/02-04-reading-an-rd-study.md)

### Incumbency disadvantage

**A negative jump: barely winning *lowers* the chance of winning next time** ([2.1](lessons/02-01-the-close-election-rd.md)). The course's case is Marko Klašnja and Rocío Titiunik, "The Incumbency Curse" (*American Political Science Review*, 2017; estimates read in the online appendix).

- **Compares:** Brazilian towns where the party *holding the mayor's office* barely kept it and barely lost it, 1996–2012, by whether that party won the next race. Not running counts as not winning.
- **Identifying assumption, in words:** apart from who won, nothing about towns jumps at the line.
- **Estimate:** $-0.14$ from local lines, a chance of winning 14 points lower (robust, bias-corrected 95 percent interval from $-0.209$ to $-0.095$; 2,645 holds and 2,378 losses within 13.55 points of zero).
- **For four single parties,** in office before or not, the estimates run from $-0.03$ (interval from $-0.104$ to $0.036$) to $-0.20$.
- **The authors' explanation:** weak parties plus term limits. A mayor who cannot run again has little reason to protect the label.
- **Critique:** the close races identify the drop, not its cause. No election made parties weak or limits bind.
- **Reply:** the pattern is derived from a model, and negative effects appear in five other Latin American countries. That is support for the explanation, not identification of it.
- **Elsewhere:** Yogesh Uppal (2009; abstract only) finds a disadvantage for *candidates* in Indian state elections, a different estimand.
- **Trap:** opposite signs in the US and Brazil do not show what weak parties do. The countries differ in much else, and one outcome is a vote share, the other a win.
- **Trap:** the interval is centred on the bias-corrected estimate, so $-0.14$ does not sit in its middle.

*Lessons:* [2.1](lessons/02-01-the-close-election-rd.md)

### Indiana 8th district 1984

**One US House race, two winners, depending on who counted** ([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)).

- **What happened:** the state's recount named the challenger. The House, which judges its own elections, ran a count under different rules, named the incumbent by four votes, and seated the incumbent.
- **What it is used for:** if the better-equipped side can turn a narrow loss into a narrow win, the two sides of a zero margin are not comparable ([sorting at the threshold](#sorting-at-the-threshold)).
- **What it cannot show:** how often this happens, or that recounts explain the [US House imbalance](#us-house-imbalance). Those who found the imbalance think recounts are not the main route.
- **Trap:** say what each count found. The course does not say which was right.

*Lessons:* [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)

### US House imbalance

**In very close postwar US House races, the party that already held the seat won much more than half the time. Whether that breaks the close-election design is disputed** ([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)).

**The finding.** Devin Caughey and Jasjeet Sekhon (*Political Analysis*, 2011; article read), US House, 1942–2008. In the 85 races decided by less than half a point, the seat was *already* Democratic in 25 of 43 bare Democratic wins (58 percent) and in 8 of 42 bare losses (19 percent): a gap of 39 points (standard error about 10, the lesson's arithmetic). Winners also had more money, more experience and better expert ratings.

| Position | Says | Leans on |
|---|---|---|
| Caughey and Sekhon | organized campaigns can place very close races, mostly by effort up to and on Election Day while the vote comes in, not mainly in recounts | the gap is 12 points within 2 points of zero and *grows* as the window narrows, which a mere slope would not do; the density of the *incumbent party's* margin jumps ($t$ above 4); of 35 recounted races in a sample, three changed winner, each time to the incumbent |
| Andrew Eggers and four co-authors (*American Journal of Political Science*, 2015; accepted manuscript read) | chance is the likeliest reason, though a better explanation could change that | 20 sets of elections in 10 countries (below); a campaign would have to know its share to within a quarter of a point, when campaign staff in a 2012 survey missed theirs by 8 points on average |
| Brandon de la Cuesta and Kosuke Imai (*Annual Review of Political Science*, 2016; article read) | the evidence of sorting is considerably weaker than it looked | the design needs [continuity, not a lottery](#continuity-and-local-randomization), and many tests need a correction |

**The wider search.** Eggers and co-authors have 41,124 races within 10 points, of which 4,212 within one. They ask whether winning now "affects" who held the seat *before*.

- US House, 1946–2010: p from 0.00 to 0.07 across seven specifications. They *reproduce* the imbalance.
- US House, 1880–1944: p from 0.36 to 1.00.
- Outside the United States no test *of this question* falls below 0.05. (On a different question, the party's previous vote margin, UK local councils have p = 0.02.)
- Their arithmetic of chance: twenty independent settings with nothing wrong give at least one p below 0.05 with probability $1-0.95^{20}=0.64$. It is an illustration, since two of their 20 rows are totals of other rows.
- A limit that a footnote of theirs grants: in some specifications the House imbalance is far rarer than one in twenty (p below 0.001).

**The re-analysis.** On Caughey and Sekhon's data, how many of 25 traits jump after a [false-discovery](../econometrics/reference.md#false-discovery-rate) correction:

| Method | Within 2 points | Within half a point |
|---|---|---|
| Difference in means | 5 | 10 |
| A straight line on each side | 11 | 0 |
| Local linear, window chosen from the data | 2 | – |

*What can be answered:* two traits still jump, and a line fitted over a wider window can smooth over trouble that sits within half a point.

- **What the sides disagree about (2.2):** not whether the imbalance is there, but whether anyone could place those races precisely.
- **What kind of evidence bears on it:** a mechanism that leaves a trace, and House elections that neither study saw. The lesson gives each side's reply.
- **Trap:** 58 against 19 percent is an imbalance in one trait, not the size of a bias.
- **Trap:** the 2015 study did not refute the 2011 one.
- **Trap:** "over 40,000 close races" are races within 10 points.
- **Trap:** Caughey and Sekhon do not reject the design in general. An imbalance in one legislature is evidence about that legislature.

*Lessons:* [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)

### Lee Moretti and Butler on the US House

**A bare Democratic win raises the district's later voting score by 21 points, about what the change in who holds the seat predicts by itself** ([2.3](lessons/02-03-do-parties-matter.md)). "Do Voters Affect or Elect Policies?" (*Quarterly Journal of Economics*, 2004; article read). The method is [affect or elect](#affect-or-elect).

- **Compares:** districts where the Democratic share fell between 48 and 52 percent, 1946–1995, by plain differences in means (915 district-sessions). Votes are ratings by a liberal group, Americans for Democratic Action, 0 to 100, higher is more liberal.
- **Identifying assumption, in words:** nothing but the winner changes abruptly at a tie, and today's gap between the parties' members is the gap that will hold next time.

| Quantity | Estimate (standard error) |
|---|---|
| total: effect on the score after the next election | 21.2 (1.9) |
| gap in scores now | 47.6 (1.3) |
| rise in the chance of holding the seat next time | 0.48 (0.02) |
| *elect* | 22.8 (2.2) |
| *affect* | −1.6 (2.0); 95 percent interval −5.6 to 2.3 (the lesson's arithmetic, before rounding) |

- **Their reading:** [no commitment](#convergence-and-no-commitment-tested). Voters choose between fixed positions. Other vote scales gave similar results. The gap of 47.6 alone already counts against *full* convergence; the split is what bears on *partial* convergence.
- **Critique:** David Albouy (2011; abstract only) finds the same pattern in the Senate but argues that the method understates *affect*. Junior members, he holds, vote more extremely than senior ones, whatever their electoral strength. After a bare win the party's next member is often a returning one, after a bare loss a newcomer, so seniority can hide a pull from strength. He adds that senators moderate as their own elections near.
- **Reply:** Patrick Button (2018; abstract only) gets the same results with bias-corrected local estimates and data to 2012. That answers doubts about the estimator, not about seniority.
- **What would move it:** the split redone among members of equal seniority.
- **Trap:** the size of Albouy's correction is not given here, because only the abstract was read.

*Lessons:* [2.3](lessons/02-03-do-parties-matter.md)

### Party effect by setting

**Close-race estimates of what the winner's party changes, place by place** ([2.3](lessons/02-03-do-parties-matter.md)). Give the setting, the outcome and the unit with every number.

| Setting | Study and version read | Estimate |
|---|---|---|
| US House, 1946–1995, voting scores | [Lee, Moretti and Butler 2004](#lee-moretti-and-butler-on-the-us-house) | gap of 47.6 points on a 0–100 scale (1.3) |
| US cities of 25,000 or more, 1950–2005 | Fernando Ferreira and Joseph Gyourko 2009; working paper of 2007 | log spending per head 0.028 (0.055); 1,993 elections; cubic RD |
| US cities above 75,000 | Justin de Benedictis-Kessner and Christopher Warshaw 2016; manuscript of 2015 | *change* in spending per head over two years up by 111 dollars (95 percent interval 10 to 228), about 6 percent; 980 elections; local linear |
| Swedish municipalities | Per Pettersson-Lidbom 2008; abstract only, no standard errors | left majorities spend and tax a few percent more |

- **Identifying assumption, in words:** at a tie only the winning side changes. In the US rows the comparison is a bare Democratic against a bare Republican win.
- **Ferreira and Gyourko's reading:** they run the [affect-or-elect](#affect-or-elect) split on city budgets and read it as convergence, perhaps because residents can leave. They caution against concluding that parties make no difference.
- **Do the two city studies conflict?** The first interval runs from about $-8$ to $+14$ log points (the lesson's arithmetic), so 6 percent sits inside it ([no detectable effect is not zero](#no-detectable-effect-is-not-zero)).
- **The later authors' explanation:** the earlier null comes from smaller cities and from comparing levels, not changes. *Against it:* their own medium and large cities each miss significance alone.
- **Trap:** never "parties matter in Sweden and not in the US". Outcomes, designs and precision differ.
- **Trap:** a log difference, a change in dollars and a voting score are three different units.

*Lessons:* [2.3](lessons/02-03-do-parties-matter.md)

### Brollo and Troiano on women mayors

**Brazilian towns where a woman barely won got more discretionary federal money than towns where she barely lost** ([2.3](lessons/02-03-do-parties-matter.md)). Fernanda Brollo and Ugo Troiano, "What Happens When a Woman Wins an Election?" (*Journal of Development Economics*, 2016; numbers from the 2013 working paper). The design is a [characteristic race](#characteristic-race-design).

- **Compares:** mayoral races of 2000 and 2004 between one woman and one man.
- **Identifying assumption, in words:** towns do not jump at a tie. To read the result as the effect of gender, the two candidates would also have to differ in nothing else that matters.
- **Estimate:** discretionary federal transfers per head higher by 1.08 in logs (standard error 0.27; 1,204 observations; local linear within 12 points).
- **Critique:** John Marshall (*American Journal of Political Science*, 2024; abstract only) proves the general result: such comparisons bundle the trait with every [compensating differential](#compensating-differential), and more data do not remove it. The way out is that the trait costs no votes, or that nothing which offsets the cost matters for the outcome.
- **Reply:** mayors' party, schooling and experience do not jump at zero, and the authors grant that unmeasured traits might. Their title names a fair estimand, [what happens when a woman wins](#effect-of-electing-a-type).
- **What would move it:** experiments that measure what voters hold against the trait. A cost near zero would embarrass the critics. A large one, with qualities that matter, would embarrass anyone who reads the jump as the trait's effect.
- **Trap:** report the log figure. Towns that received nothing are kept in the sample, so $e^{1.08}$ is not a safe ratio.

*Lessons:* [2.3](lessons/02-03-do-parties-matter.md)

### Lottery benchmark

**Where exact ties are settled by lot, the lottery is an experiment at the cutoff itself, and can grade the usual regression** ([2.4](lessons/02-04-reading-an-rd-study.md)).

**Finland.** Ari Hyytinen and co-authors, "When Does Regression Discontinuity Design Work?" (*Quantitative Economics*, 2018; article read). Council elections with open party lists; candidates who tie for their party's last seat are separated by lot. *Outcome:* elected next time, 0 or 1, so 0.01 is one percentage point.

- **Compares:** 1,351 candidates in such ties, 1996–2008, lucky against unlucky; then narrow winners against narrow losers by ordinary RD, from 198,121 candidates.
- **Assumptions, in words:** fair lots for the first; averages that run smoothly through zero for the second.

| Estimator | Estimate | 95 percent interval |
|---|---|---|
| Lottery | 0.004 | −0.044 to 0.053 |
| Local line, first automatic window | 0.039 | 0.011 to 0.068 |
| the same, half the window | 0.008 | −0.035 to 0.050 |
| the same, bias-corrected | 0.030 | −0.003 to 0.063 |
| Local line, second automatic window | 0.052 | 0.028 to 0.077 |
| the same, half the window | 0.025 | −0.011 to 0.060 |
| the same, bias-corrected | 0.046 | 0.020 to 0.071 |

- **Which checks gave a warning?** The count of candidates and, on the whole, the balance checks looked fine. The [placebo cutoffs](#placebo-cutoff) did not.
- **The authors' diagnosis:** the outcome bends inside the automatic windows.
- **Critique:** the lottery is noisy too. Its interval contains 0.039, and the two do not differ at the 5 percent level (p = 0.23); 0.052 differs from it only at the 10 percent level.
- **Reply:** the conclusions still differ. The 0.039 sits 2.4 of its own standard errors from the lottery's estimate (the lesson's arithmetic), where a well-chosen window should leave a bias of [about half of one](#bias-at-the-optimal-bandwidth). The rest is noise in the lottery, or more bend than the automatic rule allowed for; the table cannot say which.
- **For whom:** the last candidate seated from a party's list, in small councils. It says nothing about the US House.

**Colombia.** Leandro de Magalhães and co-authors (*Political Analysis*, 2025; accepted version read), local elections, 2003–2015. Among 463 tied candidates the lottery gives −0.030 (−0.097 to 0.037) for being elected next time; straight lines at an automatic window give 0.052 (0.034 to 0.069). For *running* again, an outcome that hardly bends near zero, the two roughly match.

- **What both lotteries are:** noisy, and about the last seats on party lists.
- **Elsewhere:** in 28 US states a tied race for the state legislature is settled by drawing lots or something similar (National Conference of State Legislatures, page read in December 2026).
- **Trap:** "bias correction always recovers the lottery's answer." Not at the second Finnish window.
- **Trap:** 1,351 is a number of candidates, not of tied elections.
- **Trap:** "incumbency is worth nothing." The interval allows effects of about 5 points either way, for one kind of seat.

*Lessons:* [2.4](lessons/02-04-reading-an-rd-study.md)

### Bunching in published RD studies

**Published RD results land just past the significance line far more often than just short of it** ([2.4](lessons/02-04-reading-an-rd-study.md)). Drew Stommes, P. M. Aronow and Fredrik Sävje (*Research & Politics*, 2023; preprint read).

- **Compares:** 45 RD studies from three leading political science journals, 2009–2018, by whether the main result falls just above or just below $t=1.96$.
- **Assumption, in words:** with no filter, results a little above and a little below the line would be about equally common.
- **Finding:** above against below, 9 to 3, 11 to 4 and 14 to 5 as the comparison widens.
- **Power:** of the 64 analyses they could rerun, 22 percent had the customary 80 percent power to detect an effect of 0.2 standard deviations.
- **Their reading:** small samples and selective publication, more than authors shopping for a window. Studies that let a formula choose the window bunch at least as much ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)).
- **What bunching does to a published average:** the [significance filter](#significance-filter), and the count itself is a [caliper test](#caliper-test) ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)).
- **Limits:** the counts are small, and a pile-up does not say which studies are exaggerated.
- **Trap:** "RD findings are false." The claim is about how results are selected, not about any one of them.

*Lessons:* [2.4](lessons/02-04-reading-an-rd-study.md), [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)

### Strategic voting estimated

**With a runoff, candidates placed third or lower take 8.8 points more of the first-round vote than under a single ballot** ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)). Thomas Fujiwara (*Quarterly Journal of Political Science*, 2011; article read).

- **The rule:** Brazilian towns with fewer than 200,000 registered voters elect a mayor in one ballot. From 200,000 there is a [runoff](../political-institutions/reference.md#two-round-system) if nobody wins a majority.
- **What theory predicts** ([`political-economy` 2.5](../political-economy/lessons/02-05-strategic-voting-and-duvergers-law.md)): with one ballot voters [desert](../political-economy/reference.md#strategic-voting) all but the top two; with a runoff [up to three](../political-economy/reference.md#m-plus-one-rule) stay viable.
- **Compares:** mayoral elections of 1996–2008 just above and just below 200,000, a [population-threshold design](#population-threshold-design).
- **Identifying assumption, in words:** nothing else that moves votes changes at 200,000 registered voters.

| Outcome | Jump with a runoff (standard error) | Elections |
|---|---|---|
| vote share of candidates placed third or lower | 8.8 points (4.0), against 15.5 percent with one ballot | 175, within 50,000 voters |
| the same, races predicted to be contested | 15.7 (7.6) | 64 |
| the same, the other races | 1.5 (4.9) | 80 |
| chance of five or more candidates | 26.9 points (14.4) | |
| number of candidates | 0.7 (0.46) | |

- **Critique:** a runoff may also change *who runs*. Then 8.8 points is still the rule's effect, but not all of it is desertion. And the contrast between contested and other races is 14.2 points with a standard error of about 9.0 if the groups are independent (the lesson's arithmetic): suggestive, not significant.
- **Reply:** the paper knows of no other rule that switches near 200,000 registered voters, and census traits are balanced. The chance of a *third* candidate does not detectably move. Candidates placed fifth or lower gain almost no votes. Council elections held the same day, under one rule everywhere, show no systematic jump. The paper grants that unobserved differences in candidates or campaigns cannot be ruled out with certainty.
- **If the reply holds,** the jump measures desertion under one ballot, the [psychological effect](../political-institutions/reference.md#mechanical-and-psychological-effects) of [`political-institutions` 2.3](../political-institutions/lessons/02-03-duvergers-law-observed.md), in towns of about 200,000 voters.
- **What it does not say:** how common strategic voting is elsewhere, or that plurality yields two parties.
- **Trap:** significant in one group and not in another does not show that the groups differ. Test the difference ([difference between two estimates](#difference-between-two-estimates)).
- **Trap:** the count is registered voters, not residents.

*Lessons:* [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)

### Fiscal rule relaxation estimate

**Small Italian towns exempted from deficit limits ran deficits larger by 17.5 euros a resident** ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)). Veronica Grembi, Tommaso Nannicini and Ugo Troiano, "Do Fiscal Rules Matter?" (*American Economic Journal: Applied Economics*, 2016; article read).

- **The rules:** from 1999 municipalities faced limits on their deficits. From 2001 those below 5,000 residents were exempt. Mayors' pay also rises at 5,000, and did throughout.
- **Compares:** the gap at 5,000, *below minus above*, in 2001–2004 against 1999–2000: a [difference in discontinuities](#difference-in-discontinuities). It is below minus above because the exemption applies below.
- **Identifying assumption, in words:** whatever pay does at 5,000, it did equally before and after.

| Outcome, euros per resident at 2009 prices | Estimate (standard error) | Town-years; window |
|---|---|---|
| deficit (mean 13.4) | 17.5 (7.7) | 2,414; within 600 residents |
| deficit | 9.5 (4.3) | 5,858; within 1,498 |
| taxes | −76 (33) | 1,536 |

- **Critique:** the deficit estimate nearly halves as the window widens ([bandwidth sensitivity](#bandwidth-sensitivity)). And relaxing a rule for small towns with lower-paid mayors is not imposing one everywhere.
- **Reply:** both windows agree on the sign, a test finds no change in sorting between the 1991 and 2001 censuses, and the authors state the narrower estimand themselves.
- **For whom:** Italian towns near 5,000 residents, with lower-paid mayors, 1999–2004.
- **Trap:** relaxing a rule is not the mirror image of imposing it.
- **Trap:** a plain RD at 5,000 after 2001 would mix the exemption with the mayor's pay ([compound treatment](#compound-treatment)).

*Lessons:* [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)

**Module 3 · Rules, reforms and accountability (lessons 3.1–3.6)**

### Legislators: last-term estimates

**US state legislators do less measured work in a last permitted term, and take much the same positions.** Alexander Fouirnaies and Andrew Hall, "How Do Electoral Incentives Affect Legislator Behavior?" (*American Political Science Review*, 2022; [3.1](lessons/03-01-term-limits-and-accountability-tested.md)).

- **What it compares:** legislators in 14 US states, 1991–2016, before and in their last permitted term, against colleagues in the same chamber who may run again. A [term-limit test](#term-limit-test) with a comparison group.
- **Identifying assumption:** without the limit, both groups' work would have moved in parallel.

| Outcome | Estimate (standard error) | Unit |
|---|---|---|
| Index of productivity | $-0.24$ (0.03) | standard deviations; 11,109 observations, 4,642 legislators |
| Attendance at floor votes | $-2.70$ (0.53) | percentage points, on a mean of 90.48 |
| Position, Democrats | $-0.00$ (0.01) | left-right scale from $-1$ to 1 |
| Position, Republicans | $-0.01$ (0.02) | the same |

- **Critique (the authors' own):** the colleagues are more junior. If members improve fast early and then level off, the colleagues' rise overstates the drop. Holding seniority fixed, by comparing across states, gives $-0.09$ (0.03). And survivors may have been [lucky](#luck-that-does-not-repeat).
- **Reply:** set against New York and Texas legislators, who have survived as many elections and face no limit, the estimate is $-0.41$ (0.03). The sign holds in every check.
- **Which way the figure leans:** some members go on to seek another office and still have voters to please, so the authors think their figures *understate* the effect.
- **The answer still open to the other side:** two states without limits are not twins of fourteen with them.
- **Trap:** the estimate is about *measured* work. The authors cannot see what members do with the time instead.
- **Trap:** offering ambition for another office as the cause of the drop. The authors argue the reverse.

*Lessons:* [3.1](lessons/03-01-term-limits-and-accountability-tested.md)

### US governors: term-limit estimates

**Studies of governors' budgets under term limits, which do not say one thing** ([3.1](lessons/03-01-term-limits-and-accountability-tested.md)).

**James Alt, Ethan Bueno de Mesquita and Shanna Rose**, "Disentangling Accountability and Competence in Elections" (*Journal of Politics*, 2011). Governors in 14 states that moved from a one-term to a two-term limit, 1950–2000 (686 state-years), with state and year effects and state trends. Both contrasts are against first-term governors who may *not* run again ([the design](#accountability-and-competence-separated)).

| Contrast | Log spending per person | Log taxes |
|---|---|---|
| *Accountability:* first term, may run | $-0.048$ (0.012) | $-0.039$ (0.014) |
| *"Competence":* second term, may not run | $-0.041$ (0.012) | $-0.030$ (0.015) |

- **In words:** the prospect of an election goes with about 5 percent less spending; having survived one goes with about 4 percent less. A test does not reject two effects of equal size.
- **Identifying assumption:** nothing else that moves budgets changed with the rule.
- **Critique:** better people may run once two terms are on offer, which would overstate accountability (Fouirnaies and Hall). The switching states are disproportionately Southern. In states whose rule never changed, governors in a second and last term have log taxes just 0.032 higher (0.017) than second-term governors who face no limit.
- **Reply, already in the paper:** governors' prior political experience rose by under two years after the switch, not distinguishably from zero; the spending and tax estimates do not differ detectably between the South and elsewhere.

**Timothy Besley and Anne Case.** Their 1995 article (48 states, 1950–86; abstract only) reports that taxes and spending respond to a binding limit when a Democrat is in office. Their own update to 1997 (published 2003; working-paper version; 1982 dollars a head) keeps an effect on spending, $+14.80$ (6.73), but not on taxes, $-6.40$ (4.28), and finds both drifting down.

- **An explanation from Alt and coauthors:** early on most limited governors were serving a single permitted term. Later more had survived an election, which pulls spending the other way.
- **Trap:** "it failed to replicate." The update is Besley and Case's own.

**John List and Daniel Sturm** (2006): last-term effects on environmental spending with opposite signs in different states, which a pooled average hides.

**The crux.** Is what changes in a last term the missing election, or the kind of politician, and the kind of first term, that leads to one?

**What would move it.** Officials surprised, after they were elected, by the right to run again, as when a court strikes down a limit (Alt and coauthors' suggestion). If their work does not pick up, that embarrasses the missing-election side, which can reply that the surprise came too late in the term. If last-termers slacken more than equally seasoned survivors who can still run, that embarrasses the other side.

- **Another lever:** the *length* of a term, which Ernesto Dal Bó and Martín Rossi (2011) study where it was assigned by lot, in Argentina's Congress.

*Lessons:* [3.1](lessons/03-01-term-limits-and-accountability-tested.md)

### Proportional rule and spending

**What happened to the size and the make-up of spending when places adopted proportional elections** ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)).

**The prediction** ([`political-economy` 2.6](../political-economy/lessons/02-06-electoral-rules-compared-formally.md)): proportional rule should move spending from [targeted transfers toward broad public goods](../political-economy/reference.md#public-goods-vs-targeted-transfers). In one model that is because every extra vote pays, though only if the good is worth enough per head (above 3/2 there). In the other it is because majoritarian contests are fought in [swing districts](../political-economy/reference.md#swing-districts). Both models, as set out there, hold the budget fixed: a new *composition*, not a bigger total.

**Patricia Funk and Christina Gathmann**, "How Do Electoral Systems Affect Fiscal Policy?" (*Journal of the European Economic Association*, 2013; figures from the free early version). Spending per head in 25 Swiss cantons, 1890–2000, as 23 of them moved to proportional rule at nearly twenty different dates.

- **Identifying assumption:** apart from each canton's own straight-line trend, spending would have moved alike.

| Spending per head, log points | Whole period | Within five years either side of the first election |
|---|---|---|
| Education | $+0.207$ (0.064) | $+0.096$ (0.037) |
| Welfare | $+0.423$ (0.181) | $+0.219$ (0.148) |
| Roads | $-0.319$ (0.191) | $-0.286$ (0.095) |
| *Total* | $+0.072$ (0.056) | $+0.025$ (0.035) |

Total spending: $N=2{,}631$ canton-years, and neither figure is clearly different from zero. The first two entries are 23 and 53 [percent](../econometrics/reference.md#log-points-to-percent).

- **Critique:** all but one canton chose the rule. Those with no dominant old party were likelier to switch, so a changing party system may lie behind both. Education spending was already rising one to three years before.
- **Reply:** the left's strength before reform does not predict adoption. [Failed attempts](#failed-reform-placebo) were not followed by more education or welfare spending. The early rise may be old parties adjusting between the law and the first election under it. And Ticino's rule was [imposed](#reform-imposed-from-outside).
- **Rules and parties:** after the switch a cantonal parliament had 0.66 more parties (0.15; fifteen cantons), *and* fragmented party systems were likelier to switch. The arrow runs both ways ([magnitude or fragmentation first](../political-institutions/reference.md#magnitude-or-fragmentation-first)).

**Between countries:** the [cross-country estimates](#constitutions-and-spending-dispute) of [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), and those of Gian Maria Milesi-Ferretti, Roberto Perotti and Massimo Rostagno (2002), find proportional systems spending more on welfare and transfers. The first find bigger governments too. Few of these countries change rule, so the studies compare histories. The Swiss study agrees with them on composition, not on size.

**The crux.** Do reforming places change *because* the rule changed, or did the rule change because they were already changing?

**What would move it.** Reforms ordered by someone with no seats at stake; defeated reforms; the challenger's vote *before* each reform. An "effect" of defeated reforms would embarrass the first reading; its defenders reply that the threat of reform already changes behaviour. A break where an outsider imposed the rule would embarrass the second; its defenders reply that the outsider came because of a crisis.

- **Trap:** "a rising left brought in proportional rule." This paper did not find that the left's strength predicted adoption.
- **Trap:** calling education "broad" and roads "targeted" is the authors' classification, so a question of [construct validity](#construct-validity).

*Lessons:* [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)

### Secret ballot reform estimates

**Did the right's vote fall more where landlords could watch more voters, once the ballot became secret?** Jean-Marie Baland and James Robinson, "Land and Power" (*American Economic Review*, 2008; figures from the free early version; [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)).

- **The reform:** Chile, law of 31 May 1958. Parties had printed their own ballots, so a landlord could learn which one a worker took. A single official ballot came in everywhere at once.
- **What it compares:** 246 municipalities, by how many voters were *inquilinos*, resident workers on large estates ([exposure design](#exposure-design-for-national-reforms)).
- **Identifying assumption:** without the reform, the vote share of the right (Conservatives and Liberals) would have moved alike where they were many and few.
- **Estimate:** for each *inquilino* per voter (the average is 0.165), the right's share changed by $-0.435$ (0.082) between 1957 and 1965, or $-0.294$ (0.090) with province-by-year effects. By 1965 the old link between estates and the right's vote had gone.
- **The path, against 1949:** $+0.090$ (0.082) in 1953, $-0.004$ (0.082) in 1957, then $-0.164$ (0.083) in 1961 and $-0.280$ (0.084) in 1965.
- **Critique:** another law banned pacts between parties, a new Christian Democratic party rose, and an average municipality cast two and a half times as many votes in 1965 as in 1957. The authors themselves think the reform was probably President Ibáñez's gamble to upset the existing balance. With one of their six measures of exposure the change is $-0.022$ (0.172).
- **How strong the pre-reform check is:** reassuring but weak. A drift of 0.23, which is 83 percent of the later change, would have been missed one time in five.
- **Reply:** the break comes on the date the ballot theory names, and the other five measures all show a fall.
- **What it is about:** votes cast under an employer's eye, not votes bought. [Secrecy by experiment](#secrecy-and-monitoring-experiments) is [4.7](lessons/04-07-vote-buying-in-the-field.md)'s. Theory: [ballot secrecy as a parameter](../institutions-and-development/reference.md#ballot-secrecy-as-a-parameter).
- **Trap:** reading it as [the national effect](#exposure-estimate-is-not-the-national-effect).

*Lessons:* [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)

### Electronic voting in Brazil

**A voting rule that nobody chose for its seats.** Thomas Fujiwara, "Voting Technology, Political Responsiveness, and Infant Health" (*Econometrica*, 2015; [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)).

- **The rule:** in the 1998 election voting machines were short, so only towns above 40,500 voters got them.
- **What it compares:** towns just above and just below that line; then states, as whole states switched.
- **Estimates:** the share of ballots that were valid rose by 11.8 points (1.5). Health's share of state spending rose by 3.4 points (0.8), on a mean of 9.9.
- **Why it is here:** a shortage of machines has no stake in seats ([who changed the rule?](#who-changed-the-rule)). The design is a [population threshold](#population-threshold-design).

*Lessons:* [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)

### Secrecy and monitoring experiments

**Field experiments, and one study of a rule, that each move one term of the vote-buying bargain** ([4.7](lessons/04-07-vote-buying-in-the-field.md)).

**The bargain** ([`institutions-and-development` 5.2](../institutions-and-development/lessons/05-02-clientelism-and-vote-buying.md)): a party gives a voter a benefit worth $b$; voting as told costs her $c$; she weighs the next election at $\delta$ and believes she would be found out with probability $\pi$. She stays bought when $\pi$ is at least the [threshold](../institutions-and-development/reference.md#clientelism-threshold)

$$\pi^*=\frac{c(1-\delta)}{\delta(b-c)}.$$

| What is moved | How | What was found |
|---|---|---|
| $\pi$, her belief about secrecy | letters explaining the secret ballot | United States, 2010: turnout up more than three points among registered people with no record of voting (Gerber and coauthors, 2013; abstract) |
| $b$, what the benefit is worth to her | household water cisterns | Brazil's dry north-east: fewer requests to politicians (Bobonis and coauthors, 2022; abstract) |
| $c$, through the norm of repaying gifts | a campaign against selling votes | Uganda, 2016: [anti-vote-buying campaigns](#anti-vote-buying-campaigns) |
| the offer itself | policy meetings instead of rallies | Benin, 2006: [randomized platforms](#randomized-platforms) |
| the party's view of its brokers | more polling stations, hence finer results (a rule, not a lottery) | Mexico: turnout and votes for two large parties rise (Larreguy, Marshall and Querubín, 2016; abstract) |

- **How to read a result:** it is evidence about the *term that was moved*, not about "clientelism" at large.
- **A felt duty to repay** makes voting as told cheaper, so it lowers $c$. Weakening it raises $c$, and $\pi^*$ with it.
- **No change in votes is not no change in belief:** the push may not have crossed the threshold.
- **Reach:** a letter about secrecy can touch votes that are bought. It cannot touch turnout that is bought, since anyone can see who turned out ([vote buying and turnout buying](../institutions-and-development/reference.md#vote-buying-and-turnout-buying)).
- **What goes wrong in the field:** money moves next door ([displacement](#displacement-as-interference)).
- **A legal change of ballot** is another design: [secret ballot reform](#secret-ballot-reform-estimates) ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)).
- **Notation:** this $\pi$ is a belief about being found out, not the contact rate of [4.1](lessons/04-01-turnout-field-experiments.md).

*Lessons:* [4.7](lessons/04-07-vote-buying-in-the-field.md), [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)

### Voter-ID turnout estimates

**One question, four papers, 2017 to 2022: what do strict voter-ID laws do to turnout?** ([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)). "Strict" means that a voter without ID cannot cast a regular ballot. Standard errors in round brackets, 95 percent intervals in square ones.

| Study | Compared | Estimate and unit |
|---|---|---|
| Hajnal, Lajevardi and Nielson 2017 (*Journal of Politics*) | 2006–2014 survey respondents, matched to voting records, in states with and without strict *photo* laws, given controls | **Logit coefficients,** general elections then primaries. Law, all voters: $-0.277$ (0.285), $0.062$ (0.113). Law × Latino: $-0.256$ (0.086), $-0.363$ (0.118). Law × Black: $0.317$ (0.173), $-0.164$ (0.080) |
| Grimmer, Hersh, Meredith, Mummolo and Nall 2018 (*Journal of Politics*; manuscript read) | the same data, corrected | intervals mostly 8 to 10 **points** wide in all, from end to end |
| Cantoni and Pons 2021 (*Quarterly Journal of Economics*; abstract) | the same voters before and after strict laws, 2008–2018, against other states; 1.6 billion observations; voter, state and year effects | **Points of turnout.** All voters: $-0.1$ [$-3.0$, $2.8$]. Nonwhite relative to white: $+1.4$ [$-0.5$, $3.2$] |
| Grimmer and Yoder 2022 (*Political Science Research and Methods*; 2020 manuscript) | North Carolina registrants with no matching state ID (3 percent) against others of the same voting history, race and age group | **Points of turnout.** 2016 primary, law in force: $-0.7$ (0.1). Law suspended: $-2.6$ (0.1) in the 2016 general election, $-1.7$ (0.1) in 2018's |

- **What the first concluded:** such laws lower minority turnout.
- **What the second found in its data:** turnout had not been validated anywhere in 2006, or in Virginia in 2008; respondents who matched no record were dropped; Arizona had a wrong first year. In a placebo test the laws "lowered" *general-election* turnout before they existed. The first paper's own appendix model, with state effects, has the laws *raising* turnout for every group, by 10.9 points for white and 6.5 for Latino voters, which the critics call implausibly large. Their verdict: these data support no firm conclusion, positive, negative or null.
- **Critique of the 2021 null:** the average is mostly about people who have ID. Campaigns became 4.7 points likelier to contact nonwhite voters, which may have offset a real deterrent. An interval that reaches $-3.0$ is not zero. *Reply:* whether an election's turnout moves *is* the aggregate question, and the authors report the campaign response themselves.
- **What the dispute turned on:** [measured turnout](#vote-validation); dates; who is compared with whom (North Carolina's $-0.7$ is $-7.8$ before voting histories are matched); and [whose average](#average-effect-and-affected-minority) is wanted. Not on negative weights.
- **Today:** in September 2026, 36 states asked for identification at the polls, 24 for a photo and 12 for a photo or another document (National Conference of State Legislatures, 3 September 2026). That list is no study's treatment list.
- **Trap:** setting the 2017 logit coefficients beside percentage points.
- **Trap:** "ID laws lower turnout by 2.6 points." That is how far registered voters without a matching ID fell behind similar voters who had one.
- **Trap:** quoting the 6.5 or 10.9 points as a finding.

*Lessons:* [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Reanalysis of panel studies

**Forty-nine published panel studies, re-estimated with an estimator that lets effects differ.** Albert Chiu, Xingchen Lan, Ziyi Liu and Yiqing Xu, "Causal Panel Analysis under Parallel Trends" (*American Political Science Review*, 2026; [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)). The unit is one main estimate per article.

**The sample.** 102 panel articles from three political science journals, 2017–2023. Of these, 64 used two-way fixed effects with a yes-or-no treatment, and 49 could be reproduced: 13 staggered, 9 with one date, 27 whose treatment switches on and off.

| Question | Base | Answer |
|---|---|---|
| Same sign under an imputation estimator? | 49 | all 49 |
| Insignificant at 5 percent, as published | 49 | 1 |
| Insignificant at 5 percent, re-estimated | 49 | 12 |
| Growth of the standard error, median | 49 | a factor of 1.08 |
| Some other robust estimator has the opposite sign | 11 staggered studies where others could be run | 3, one of them significantly |
| Still rejects zero after a modest violation of parallel trends | 42 with enough early periods | 8 |

- **The last test** (a method of Rambachan and Roth, 2023): subtract any gap left in the last period before treatment, then let the bias drift, each period, by up to half the largest change seen before treatment.
- **Assumption:** the imputation estimator needs parallel trends too.
- **Critique:** these are the studies that share usable data, and the last test is severe where early periods are few or noisy.
- **Reply:** failing it, the authors say, does not show a study wrong, only how much rests on the assumption.
- **The crux:** for political reforms, is the main danger the averaging of effects over dates, or the reasons places adopt when they do?
- **What would move it:** re-analyses that report both, how far an estimate moves with a clean estimator and how far with a modest violation of parallel trends. In this one the second moved conclusions more. Those who worry about averaging can answer that only 13 of the 49 were staggered, and one of these did reverse, significantly, under another estimator.
- **Trap:** "3 of 49 changed sign." The base is 11.
- **Trap:** "modern estimators overturned the literature." Every sign was kept under the main one; what went was precision.
- **What kind of re-test it is:** [the same data, other choices](#kinds-of-replication).

*Lessons:* [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### New and old democracies cycle estimates

**Election-year deficits, estimated separately for countries in their first four elections and for established democracies.** Adi Brender and Allan Drazen, "Political Budget Cycles in New versus Established Democracies" (*Journal of Monetary Economics*, 2005; figures from their working paper of June 2005; [3.4](lessons/03-04-political-budget-cycles-estimated.md)).

- **What it compares:** a central government's election years with its other years, 1960–2001, given last year's balance and the state of the economy. Year effects were tested, found insignificant and dropped.
- **Identifying assumption:** apart from the vote, election years are like other years.

| Democracies | Budget balance in an election year, percent of GDP (negative is *worse*) | Countries | Country-years |
|---|---|---|---|
| All | $-0.352$ (0.123) | 68 | 1,616 |
| New: a country's first four elections after the transition | $-0.868$ (0.273) | 36 | 415 |
| Old | $-0.109$ (0.135) | 32 | 1,105 |

- **The rows do not add up on purpose.** The other 96 country-years are later years of new democracies. The $-0.352$ averages unlike groups and need not be the effect in any.
- **With the estimator built for short panels:** $-0.387$, $-0.805$ and $-0.180$ ([why it is needed](#short-panel-persistence-bias)).
- **What moves:** in new democracies spending rises, by $0.747$ (0.292). In old ones revenue dips, by $0.223$ (0.118).
- **The authors' reading:** experience. After a few elections, voters and the press recognize the maneuver.
- **Critique:** new democracies differ from old ones in much besides practice at voting. Some governments [choose their dates](#endogenous-election-dates). Every outcome is a [total](#total-against-composition).
- **Reply:** the split survives among less developed countries alone, $-0.848$ (0.296) for new and $-0.130$ (0.314) for old, though that gap is not itself significant (our arithmetic). In new democracies elections held on schedule show $-0.839$ (0.325) and the others $-0.931$ (0.468). The authors do not claim that older democracies are free of manipulation, only that none shows in the aggregate balance.

**What is contested.** *Is the line new against old?* James Alt and David Lassen (2006; abstract), 19 OECD countries in the 1990s: the balance follows elections where budgets are less transparent, not where they are more so. *Does a flat balance settle it?* Drazen and Marcela Eslava (2010; abstract), all Colombian municipalities: [the mix moves](#total-against-composition). *How big is it?* Andrew Philips (2016; abstract) pools 1,198 estimates from 88 studies: statistically significant and, in the author's own reading, small. ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md) reports that these small effects survive checks for selective publication.)

**The crux.** Do cycles fade because voters have *practice*, or because they have *information*? In most countries the two arrive together.

**What would move it.** Places where they come apart: old democracies with opaque budgets, new ones with open books, or a disclosure rule that reaches equally experienced towns at different dates. Alt and Lassen's less transparent countries embarrass the practice reading. Its defenders can point to Brender and Drazen's OECD sample, where the effect falls from $-0.267$ (0.124) to $-0.108$ (0.125) without Greece, Portugal, Spain and Turkey, whose democracies are newer. Cycles that shrink vote by vote under unchanged disclosure would embarrass the information reading. Its defenders would answer that the press improves with every election too.

- **Trap:** "established democracies have no budget cycles." The interval for the old group runs from $-0.37$ to $0.16$, and it is about a total.

*Lessons:* [3.4](lessons/03-04-political-budget-cycles-estimated.md), [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)

### Monthly budget cycles in Russian regions

**A cycle seen month by month inside one country.** Akhmed Akhmedov and Ekaterina Zhuravskaya, "Opportunistic Political Cycles" (*Quarterly Journal of Economics*, 2004; read only in abstract, so no sizes are given; [3.4](lessons/03-04-political-budget-cycles-estimated.md)).

- **What it compares:** Russia's regions, monthly, 1996–2003, around regional elections.
- **Identifying assumption:** a region about to vote would otherwise have spent as other regions did that month.
- **Finding:** spending expands and then contracts sharply, within about two months of the vote on each side, and shifts toward cash paid directly to voters. The swing is smaller where government is more transparent and voters better informed, and it shrinks over time.
- **Why others found less:** [annual data average a short cycle away](#short-cycle-in-annual-data).
- **Critique:** one country in an unusual decade, and a region may have a say in when it votes.
- **Reply:** regions of one country share their national shocks. The countries in a world panel do not.

*Lessons:* [3.4](lessons/03-04-political-budget-cycles-estimated.md)

### English franchise spending studies

**Two studies by Jonathan Chapman of local spending in nineteenth-century England as voting rules changed** ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)). They measure different outcomes.

**Poor relief after 1894.** "Democracy, Redistribution, and Inequality" (*Journal of the European Economic Association*, 2026; figures from Table 2 of the 2020 working paper).

- **The setting:** in rural England *and Wales*, elected boards set relief for the poor and paid for it with a local tax on property. The rules favoured owners: extra votes for property, a property test for board members, no secret ballot, seats for unelected magistrates.
- **The reform:** all four ended in 1894, in every union (a group of parishes) at once. It equalized votes more than it added voters.
- **What it compares:** the change in relief per head in more and in less unequal unions: 225 unions, 1885–1905, 4,725 union-years ([an interaction](#interaction-as-a-prediction), since no union was left unreformed).
- **Identifying assumption:** without the reform, relief would have moved in parallel in the two.

| Rise in relief after 1894, against the least unequal third | No controls | All controls |
|---|---|---|
| Most unequal third | 0.34 (0.079) | 0.24 (0.074) |
| Middle third | 0.35 (0.080) | 0.21 (0.072) |

Units: standard deviations; errors clustered by union; union and year effects.

- **In the paper's terms:** 6–9 percent of the earlier median. That is the *gap* between two kinds of union, not the reform's whole effect.
- **The author reads it** as support for Meltzer and Richard.
- **Critique:** nobody assigned inequality. The working paper judges it by a proxy, the share of domestic servants kept by the top 5 percent of households in 1881, which goes with land suited to cereals (correlation 0.48). Four rules fell together. The middle third shows the same gap as the top third, so the response does not climb steadily with inequality.
- **Reply:** the paper finds little sign of diverging trends before 1894, and similar results when unions with different soil, density or age structure may react differently. With union trends the gap opened at once in the top third and only gradually in the middle. The author suggests that what mattered was an elite able to hold spending down before the reform. Relief rose less where landed elites held power (published abstract).

**Town spending, 1867–1900.** "Gradual Franchise Extensions and Government Spending in Nineteenth-Century England" (*Journal of Politics*, 2024).

- **What it compares:** 150 English towns, 4,810 town-years, with town and year effects.
- **Finding:** tax receipts and spending per head on public goods such as water, sewers and streets were highest where about half of adult men could vote. Beyond that they were lower, by up to about 15 percent of median receipts and 25 percent of median spending (Figure 2).
- **The law of the time:** these towns could not provide welfare or schooling.

What the two show *together* is left to the reader at the end of the module.

- **Trap:** "the reform raised relief by 6 to 9 percent."

*Lessons:* [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)

### Poll-tax and literacy-test removal

**The end of two US voting rules that had kept poorer adults from voting, used as an extension of the vote** ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)).

| Date | What ended |
|---|---|
| 23 January 1964 | poll taxes in *federal* elections (24th Amendment ratified) |
| 6 August 1965 | literacy tests in [covered places](#coverage-formula) (Voting Rights Act) |
| 24 March 1966 | poll taxes in *state* elections (*Harper v. Virginia State Board of Elections*, 383 U.S. 663) |

**Thomas Husted and Lawrence Kenny**, "The Effect of the Expansion of the Voting Franchise on the Size of Government" (*Journal of Political Economy*, 1997; read only in abstract: directions, no sizes).

- **What it compares:** 46 US states, 1950–88, as the two barriers ended.
- **Identifying assumption:** states whose barriers fell would otherwise have moved like the rest.
- **Finding:** turnout rose, most among the poor, and the decisive voter became poorer. Welfare spending rose and other spending did not change.
- **What the abstract credits:** three things together, the end of the barriers, a fall in voters' income relative to their state's, and Republicans' loss of state office.
- **Critique:** federal action ended many barriers between 1964 and 1966, when much else was changing in the same states. The rules had also kept Black citizens from voting, so ending them changed more than the electorate's income.
- **Reply:** a general change should show in other spending too. That does not cover a change aimed at the poor: Medicaid dates from July 1965.
- **Trap:** "the 24th Amendment ended all poll taxes", or "the Voting Rights Act did".
- **Trap:** "extending the vote grows government." Only welfare spending rose.

*Lessons:* [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

### Cross-country redistribution estimates

**Regressions across democracies of how much is redistributed on how unequal incomes are. Two of them disagree in sign** ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)).

| Study | Sample | Finding |
|---|---|---|
| Machtei, Huber and Stephens 2025 (*Journal of European Social Policy*) | rich democracies, 1963–2019, $N=542$ | redistribution is *lower* where the mean is further above the median: $-43.755$ (no standard error printed); higher with unions and left government |
| Milanovic 2000 (*European Journal of Political Economy*; abstract) | 79 observations, 24 democracies | *more* redistribution to the poor where market incomes are more unequal, but much weaker evidence that the median voter is the reason |
| Scheve and Stasavage 2012 (*American Political Science Review*; abstract) | *changes* across countries, 1816–2000 | little evidence that suffrage raised inheritance taxes |

- **Why they do not settle it:** in the first two the measures differ, and nothing from outside moved inequality or the vote ([endogenous inequality](#endogenous-inequality)). Unequal countries also differ in turnout, parties and history.
- **The variable they need:** the [decisive voter's](#decisive-voter-not-median-citizen) income, not the median citizen's.
- **Trap:** taking a negative slope across countries as a refutation of the model ([true within, false across](#true-within-false-across)), or a story about turnout as its demonstrated explanation.

*Lessons:* [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md)

### Coverage formula

**The rule in the Voting Rights Act of 1965 that decided which places its special provisions applied to** ([3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)).

- **Who was covered:** places that kept a "test or device" for registration on 1 November 1964 *and* had under 50 percent of voting-age residents registered then, or voting that month.
- **What followed there:** literacy tests were suspended, and changes in voting rules required federal approval.
- **Whole states (1965):** Alabama, Alaska, Georgia, Louisiana, Mississippi, South Carolina and Virginia, and parts of four others (US Department of Justice).
- **Later:** in *Shelby County v. Holder* (570 U.S. 529, 25 June 2013) the Supreme Court held the formula unconstitutional, so no place needs advance approval under it.
- **As a design:** nobody drew these places by lot. The rule selected on tests and low turnout, the very history whose end is being studied, and such a rule can [catch places having a bad year](#coverage-selects-on-the-outcome).
- **Covered is not "treated":** in [Cascio and Washington's study](#voting-rights-act-transfer-estimates) the treated states are the seven that lost literacy tests, and North Carolina counts though only forty of its counties were covered.
- **Also part of the law today:** in [*Louisiana v. Callais*](../constitutional-law/reference.md#louisiana-v-callais) (29 April 2026, 6–3) the Court read section 2 of the Act more narrowly. The majority says it overruled nothing, the dissent that little of section 2 is left.
- **Trap:** "the Act covered the South." The formula reached Alaska and missed Texas, Florida, Arkansas and Tennessee in 1965.
- **Trap:** "*Shelby County* struck down the Voting Rights Act." It struck the formula.

*Lessons:* [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

### Women's suffrage spending estimates

**What happened to US state and city budgets, and to children's deaths, when women got the vote** ([3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)).

**Grant Miller**, "Women's Suffrage, Political Responsiveness, and Child Survival in American History" (*Quarterly Journal of Economics*, 2008).

- **What it compares:** US states around 1900 to 1930, by the date women got the vote, against states not yet treated ([staggered reform](#staggered-political-reform)), with state trends. The laws run from Wyoming Territory in 1869 to the 19th Amendment (ratified 18 August 1920), which bound the states that had not acted. After 1920 [no untreated state is left](#no-untreated-left).
- **Identifying assumption:** without suffrage, adopters' spending would have moved in parallel with spending in states not yet treated. In words: the date of the law is unrelated to where spending was heading.

| Outcome, log points | Estimate (errors clustered by state) |
|---|---|
| City spending, total ($N=3{,}661$) | $+0.079$ (0.029) |
| City charities, hospitals and corrections | $+0.360$ (0.105) |
| State social services | $+0.206$ (0.071) |
| **Total state spending** ($N=688$, 1900–1930) | $-0.057$ (0.088) |
| Children's deaths, infectious disease | $-0.175$ (0.078) |
| Children's deaths, other causes | $-0.067$ (0.046) |

- **His account:** the fall in deaths came through local public-health campaigns.
- **Critique:** a state with a strong women's movement may have been building public health anyway. In the last two years before the law, social services moved by $0.129$ (0.106), an interval of $-0.08$ to $0.34$ with room for the whole effect.
- **Reply:** suffrage dates show no detectable link to the dates of prohibition, labour or pension laws, and deaths fell most where hygiene could act.

**Did the total grow?** John Lott and Lawrence Kenny (*Journal of Political Economy*, 1999; abstract only, so no size) report that state spending and revenue, 1870–1940, rose with suffrage and went on rising as more women voted. Miller detects no change.

- **His null does not settle it:** when effects grow, this regression [tends to err low](#which-way-the-two-way-coefficient-errs). In a simulated calendar like this one, an effect that took twenty years to build came out at under a fifth of its true average.
- **Where they agree and differ:** something moved; whether the total did is disputed.
- **Trap:** "no detected change" in the total is not "no change". Read the [interval](#no-detectable-effect-is-not-zero).
- **Trap:** counting a rise in health spending for Meltzer and Richard. Their model has the decisive voter's relative income in it ([enfranchisement of a group](#enfranchisement-of-a-group)).

*Lessons:* [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

### Voting Rights Act transfer estimates

**Whether state aid tilted toward counties with larger Black populations after literacy tests ended.** Elizabeth Cascio and Ebonya Washington, "Valuing the Vote" (*Quarterly Journal of Economics*, 2014; figures from the 2012 working paper; [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)).

- **What it compares:** 1,129 counties in eleven Southern states, around 1960 to 1980. Counties with larger and smaller Black populations, before and after, in the seven states that lost a literacy test and the four that had none ([triple difference](#triple-difference)).
- **Identifying assumption:** without the Act, the link between a county's Black share and its state aid would have changed alike in both sets of states.

| For each extra percentage point of Black population, in test states relative to the others | Estimate |
|---|---|
| Log presidential turnout | $+0.00458$ (0.00137) |
| Log state aid per head | $+0.00429$ (0.00176) |

- **In size:** at the test states' average Black share, 29 percent, the aid figure is 0.124 log points. The gap in aid between such a county and one with *no* Black residents grew by about 13 percent more than elsewhere. It is a gap between gaps, and about [who, not how much](#who-got-it-against-how-much).
- **The path of the turnout slopes, against 1960:** $0.0002$ (0.0009) in 1956, $0.0001$ (0.0009) in 1964, then $0.0044$ (0.0012) in 1968.
- **Where the money went:** most aid was for schools and roads.
- **Critique:** poll taxes ended in the same years, schools were desegregated, and Black political organization grew. The tests fell in whole states, seven against four, yet in the version read the standard errors treat counties as independent. Aid to a county is not yet a service to its Black residents.
- **Reply:** controls for poll taxes, desegregation and activism change little; the comparison states lived through much of it too; and turnout breaks at the first presidential election after the Act.

**Seats, and responses** (abstracts only). In covered counties more Black officials won office, and capital spending grew faster *where members were elected by district* (Andrea Bernini, Giovanni Facchini and Cecilia Testa, 2023). Black prison admissions rose more in covered states (Nicholas Eubank and Adriane Fresh, 2022): a new right can meet a [response](../institutions-and-development/reference.md#de-jure-and-de-facto-power).

- **Trap:** "the Act raised state spending by 13 percent."

*Lessons:* [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md), [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)

### Removal of the vote

**The mirror image of an extension: rules that take the vote away in practice.** Suresh Naidu, "Suffrage, Schooling, and Sorting in the Post-Bellum U.S. South" (working paper, 2012; abstract only; [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)).

- **The rules:** poll taxes and literacy tests that Southern states imposed after Reconstruction.
- **Finding:** each cut turnout by 8 to 22 percent, and teacher–child ratios in Black schools fell by 10 to 23 percent.
- **Why it belongs here:** if policy follows who votes, taking the vote away should move policy the other way.
- **The same rules falling again:** [poll-tax and literacy-test removal](#poll-tax-and-literacy-test-removal).

*Lessons:* [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)

**Module 4 · Voters, campaigns and persuasion (lessons 4.1–4.7)**

### New Haven canvass 1998

**Visits raised turnout by 8.7 points per person contacted, 2.4 per person assigned; the campaign's own comparison would have said 14.6** ([4.1](lessons/04-01-turnout-field-experiments.md)). Alan Gerber and Donald Green, "The Effects of Canvassing, Telephone Calls, and Direct Mail on Voter Turnout" (*American Political Science Review*, 2000; article read).

- **Compares:** 5,794 registered voters assigned a visit with 23,586 not assigned one, general election of November 1998, turnout from public records. Calls and mail were randomized too, so many in both groups got those. The design is the [get-out-the-vote experiment](#get-out-the-vote-experiment).
- **Identifying assumption, in words:** the draw was fair, and only a conversation moves turnout.

| | |
|---|---|
| Turnout, assigned against not | 47.2 against 44.8 percent |
| Contacted | 27.9 percent of those assigned |
| Effect per person *contacted* | $2.43/0.279=8.7$ points (standard error 2.6) |
| Effect per person *assigned* | 2.4 points |
| Corrected later, per person contacted | 8.4 (2.6) |

- **The tempting gap:** 59.0 percent of the contacted voted against 44.5 of *everyone else in the study*, control group included.
- **Critique:** the assignments on file did not look random ([the exchange](#imai-gerber-green-exchange)). Also, some people who were not reached got a leaflet or an extra mailing.
- **Reply:** the numbers were corrected and the conclusions kept. The authors put the damage from the extra mail below 1 point even if each was worth three mailings.
- **Trap:** the 23,586 are people not assigned a *visit*, not people assigned nothing.
- **Trap:** 8.7 is not what canvassing a city adds. It is the effect on people who opened the door.

*Lessons:* [4.1](lessons/04-01-turnout-field-experiments.md), [4.5](lessons/04-05-media-and-persuasion.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Imai Gerber Green exchange

**Could statistical matching repair an experiment whose assignments had been garbled, and then beat it?** ([4.1](lessons/04-01-turnout-field-experiments.md)). The case is the [New Haven canvass](#new-haven-canvass-1998); effects are points of turnout per person contacted.

| Voice | Says |
|---|---|
| Kosuke Imai (*American Political Science Review*, 2005; manuscript read) | the assignments on file did not look like a random draw, and the revised ones look even less random. Matching voters on what was recorded about them turns the effect of *phone calls* from about −5 into a little more than +6 (standard error 3) |
| Gerber and Green (same journal, 2005; abstract only) | corrected numbers, same conclusions: visits work (8.4, standard error 2.6, from their later review), brief calls bring no gain. Imai's gain comes from errors of its own; a repeat of the experiment reproduced both their result and his bias |
| Kevin Arceneaux, Gerber and Green (*Political Analysis*, 2006; abstract only) | with 60,000 people assigned calls, matching misses the experimental answer |

- **What the sides disagree about:** whether being reachable by phone depends only on things somebody recorded. Matching needs that ([`econometrics` 3.2's assumption](../econometrics/reference.md#conditional-independence-assumption)); the 2006 authors say it fails.
- **Both halves count.** The errors in the data were real, and so was the corrected experiment's answer.
- **Trap:** "matching was refuted", or "the experiment was". The dispute is about one set of calls and one set of records.

*Lessons:* [4.1](lessons/04-01-turnout-field-experiments.md)

### Social-pressure effect

**A letter promising to show the neighbours who voted raised turnout by 8.1 points in a Michigan primary** ([4.1](lessons/04-01-turnout-field-experiments.md)). Alan Gerber, Donald Green and Christopher Larimer, "Social Pressure and Voter Turnout" (*American Political Science Review*, 2008; article read).

- **Compares:** 180,002 households, 344,084 people, drawn by lot for one of four letters or none, before the primary of August 2006. Standard errors are clustered by household, the unit assigned.
- **Identifying assumption, in words:** chance picked the households, and a letter changed nobody's turnout next door.

| What was sent | Turnout, percent | Effect, points (each standard error 0.3) |
|---|---|---|
| nothing | 29.7 | |
| a reminder of civic duty | 31.5 | 1.8 |
| duty, and "you are being studied" | 32.2 | 2.6 |
| duty, and the household's own voting record | 34.5 | 4.9 |
| duty, own record and the neighbours' records | 37.8 | 8.1 |

(Effects were rounded separately. The last two letters promised an updated chart after the election.)

- **Whose effect:** of being *sent* a letter. How many read it is unknown, so there is no [contact rate](#contact-rate) to divide by.
- **Resolution to spare:** about 38,200 people per letter against 191,243 sent nothing. The design could reliably detect about 0.8 of a point ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)'s arithmetic; [MDE](#minimum-detectable-effect)).
- **Critique:** one quiet primary, among people who had voted in November 2004, with likely absentee and Democratic-primary voters left out. In Wisconsin's fiercely contested recall election of 2012 the neighbours letter did less: about 1 point, and 3 among people whose usual turnout was near 30 percent (Todd Rogers and co-authors, *Electoral Studies*, 2017, abstract; figures from a 2014 draft review by Gerber and Green, no standard errors seen).
- **Reply:** smaller, not opposite. A fair draw guarantees the comparison inside one election, not that the next will look the same.
- **Readings through theories of norms** are [`social-theory` 6.2](../social-theory/lessons/06-02-rational-choice-sociology.md)'s.
- **Trap:** a standard error of 0.3 measures precision in that primary, not how the next election differs.

*Lessons:* [4.1](lessons/04-01-turnout-field-experiments.md), [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)

### Canvassing effect size

**A conversation at the door raises turnout by about 2.5 points per person contacted, on average over many experiments** ([4.1](lessons/04-01-turnout-field-experiments.md)).

| Method | Points of turnout | Per person | Source |
|---|---|---|---|
| canvassing, 71 experiments | 2.5 (95 percent interval 1.8 to 3.3) | *contacted* | Donald Green, Mary McGrath and Peter Aronow, 2013, as quoted in later articles |
| ordinary mail | 0.16 (0.08 to 0.25) | *sent* a letter | the same |
| social-pressure mail | 2.85 (2.69 to 3.01) | *sent* a letter | the same |
| canvassing, United States | 2.50 (1.77 to 3.22) | *contacted* | Yosef Bhatti and co-authors, 2019; abstract only |
| canvassing, six European countries | 0.78 (−0.16 to 1.71) | *contacted* | the same |

- **The units differ.** At New Haven's [contact rate](#contact-rate), 2.5 per person contacted is 0.7 per person assigned.
- **Phones:** brief commercial calls do little; unhurried, trained callers did more in some experiments and not in others.
- **Trap:** ranking a visit against a letter without putting both on the same footing.
- **Trap:** "canvassing does nothing in Europe." That interval holds zero and also 1.7.

*Lessons:* [4.1](lessons/04-01-turnout-field-experiments.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Closeness and turnout

**When turnout rises in a close race, are voters reacting to their chance of deciding it, or to what parties, newspapers and neighbours do when a race is close?** ([4.1](lessons/04-01-turnout-field-experiments.md)).

The [calculus of voting](../political-economy/reference.md#calculus-of-voting) says that turnout rises with the [chance of deciding the result](../political-economy/reference.md#pivot-probability). Close races also draw money, news and canvassers. Two designs hold the race fixed and change what people *know* about it.

| Study | Compares | Points of turnout (standard error) |
|---|---|---|
| Alan Gerber, Mitchell Hoffman, John Morgan and Collin Raymond, "One in a Million" (*American Economic Journal: Applied Economics*, 2020; working-paper version) | households mailed the closest or the least close recent poll, US governor elections of 2014; 126,126 people | 0.29 (0.25) with the close poll |
| the same paper, a smaller experiment of 2010 | the same, with beliefs measured | the margin people expected fell by 2.8 points; turnout did not follow, though a gain of up to 2.7 points from a margin four points closer could not be ruled out (2013 draft) |
| Leonardo Bursztyn and co-authors (*Journal of the European Economic Association*, 2024; article read) | postal votes counted daily in Geneva, by how close a national poll on a Swiss referendum was | a poll one standard deviation closer: 0.39 (0.17) the day after release, about 1.2 over three days; the day before, −0.07 (0.18), no clear difference |

- **Assumptions, in words:** the draw was fair and the card works only through what it says about the race; nothing else that moves votes changes on the day of release in step with the poll.
- **What would move it.** Measured beliefs at the scale of 2014. If beliefs moved and turnout did not, that would embarrass the first reading; its defenders can reply that a poll shifts the expected margin, not the belief that one vote decides.
- **And on the other side,** turnout that rises before parties and papers can react would embarrass the second. In Geneva it rose within a day, and parties' newspaper advertisements only after three. But in a separate comparison *across Swiss cantons*, close polls raised turnout most where newspapers covered them.
- **Trap:** the newspaper result is about cantons, not about Geneva.
- **Trap:** 0.29 (0.25) does not show that closeness does not matter. It bounds the effect of a postcard.

*Lessons:* [4.1](lessons/04-01-turnout-field-experiments.md)

### Levitt on US House rematches

**With the same two candidates compared twice, 100,000 dollars more goes with 0.30 of a point of the vote for a challenger; race against race it had been 2.7** ([4.3](lessons/04-03-campaign-spending.md)). Steven Levitt, "Using Repeat Challengers to Estimate the Effect of Campaign Spending on Election Outcomes in the U.S. House" (*Journal of Political Economy*, 1994; article read). The method is the [repeat-challenger design](#repeat-challenger-design).

- **Compares:** 299 pairs of candidates over their 633 races, 1972–1990.
- **Identifying assumption, in words:** candidates' quality and the district's leanings stayed as they were, apart from national swings, so the extra money is not a sign that the race had changed.

| Points of the two-party vote per 100,000 dollars of 1990, rival's spending held fixed | Race against race (first meetings, past vote controlled) | Same pair over time |
|---|---|---|
| Challenger's spending | 2.7 (0.3) | 0.30 (0.19) |
| Incumbent's spending | −0.2 (0.3) | 0.09 (0.13) |

(Standard errors in brackets.) The 95 percent intervals of the last column stop at 0.67 and 0.34. Earlier estimates for challengers, put in the same units, ran from 1.6 to 4.2.

- **Critique:** rematches are unusual races; [spending may still answer news](#spending-follows-news) between meetings; [differencing magnifies recording error](#differencing-and-recording-error).
- **Reply, Levitt's own:** these races resemble other House races, and analysed the usual way they give the usual 2.7. A challenger who improved would also have raised more, so 0.30 is if anything too *high*; incumbents spend more when threatened, so 0.09 would be too *low*. Federal law makes campaigns itemize what they spend.
- **The crux** (of all this literature): once the two candidates are fixed, is the rest of the change in spending news about the race, or luck? And if news, does money chase success or run to trouble?
- **What would move it:** money that arrives or stops for reasons unrelated to the race. A large effect there would embarrass the reading that money hardly matters; its holders can reply that it describes only those who depended on that source. A tightly estimated zero would embarrass the other side, who can reply that a cap also changes who runs.
- **Trap:** 0.30 (0.19) does not show that money does nothing. Its interval, −0.07 to 0.67, holds zero and also twice the estimate. What it rules out is 2.7.

*Lessons:* [4.3](lessons/04-03-campaign-spending.md)

### Price of a vote

**In France and Britain one more percentage point of all the money spent in a district goes with 0.2 to 0.3 of a point of the vote** ([4.3](lessons/04-03-campaign-spending.md)). Yasmine Bekkouche, Julia Cagé and Edgard Dewitte, "The heterogeneous price of a vote" (*Journal of Public Economics*, 2022; working paper read).

- **Compares:** candidates by their *share* of the district's spending, French legislative elections from 1993 and UK general elections from 1997, both to 2017.
- **Identifying assumption, in words:** with the candidate and the party's fortunes that year held fixed, nothing else that moved votes also moved that share.

| Coefficient on spending share, log of votes over abstentions (standard error) | Without fixing the candidate | Candidate fixed |
|---|---|---|
| France (12,882 candidacies) | 0.050 (0.001) | 0.019 (0.001) |
| Britain (9,476) | 0.023 (0.001) | 0.014 (0.001) |

- **Reading:** much of the raw association is who the candidates are. Unlike in [Levitt's rematches](#levitt-on-us-house-rematches), a clear part is left.
- **Critique, the authors' own:** popularity changes too. So they use an [instrument](../econometrics/reference.md#instrumental-variable). A French law of 1995 banned donations from firms and other organizations, and candidates who had relied on them in 1993 lost ground in spending in 1997. That works only if the ban moved votes through money alone, and most of the banned money had gone to two big parties.
- **Reply:** a point of spending share lost this way cost 0.5 to 0.9 percent of the vote share (from 0.005 (0.003) to 0.009 (0.004); at most 1,517 candidates), about the same as plain differences. The instrument shows no clear link with *earlier* elections: −0.002 (0.005) for 1988–93, an interval that reaches 0.008.
- **Trap:** never rank these against the US figures. One is per point of a district's total spending, the other per 100,000 dollars.

*Lessons:* [4.3](lessons/04-03-campaign-spending.md)

### Spending limits evidence

**Stricter caps on spending in Brazil's mayoral races changed who ran and who was re-elected** ([4.3](lessons/04-03-campaign-spending.md)). Eric Avis, Claudio Ferraz, Frederico Finan and Carlos Varjão, "Money and Politics" (*American Economic Journal: Applied Economics*, 2022; abstract only, so no coefficients or standard errors).

- **Compares:** municipalities on either side of a jump in the legal limit.
- **Identifying assumption, in words:** nothing else about municipalities jumps where the limit does.
- **Finding:** stricter limits brought more candidates, less wealthy ones and fewer re-elections, with no clear short-run change in schools or health.
- **What it is not:** the effect of a candidate's money with the [rival's held fixed](#rival-response-to-spending). A cap changes both sides' money, and who runs.
- **What the law may limit** is [`constitutional-law` 6.5](../constitutional-law/lessons/06-05-money-in-politics-buckley-to-citizens-united.md)'s, most recently in [NRSC v. FEC](../constitutional-law/reference.md#nrsc-v-fec) (June 2026), on party spending coordinated with candidates.
- **Trap:** reading the finding as a case for or against caps. The course takes no side.

*Lessons:* [4.3](lessons/04-03-campaign-spending.md)

### Price of a connection

**When a US senator leaves office, lobbyists who once worked for that senator lose 24 percent of their revenue** ([4.3](lessons/04-03-campaign-spending.md)). Jordi Blanes i Vidal, Mirko Draca and Christian Fons-Rosen, "Revolving Door Lobbyists" (*American Economic Review*, 2012; abstract only, no standard error seen).

- **Compares:** the revenue of lobbyists who had worked for a senator, before and after that senator leaves.
- **Identifying assumption, in words:** nothing else that moves those lobbyists' business changes when the senator goes.
- **What it prices:** a connection, not a vote or a law.
- **What it leaves open:** whether a [future industry job](../political-economy/lessons/04-04-regulatory-capture.md) makes a regulator softer or tougher.

*Lessons:* [4.3](lessons/04-03-campaign-spending.md)

### Six coordinated trials on performance information

**Telling voters how their incumbent had performed had no detectable effect on votes or turnout, on average over six trials** ([4.4](lessons/04-04-information-and-persuasion-experiments.md)). Thad Dunning and coauthors, "Voter information campaigns and political accountability" (*Science Advances*, 2019; article read).

- **Compares:** voters given nonpartisan facts about the incumbent's record, privately, by flyer, text message or video, within two months of the vote, against voters given none.
- **Where:** Benin, Brazil, Burkina Faso, Mexico and Uganda (two trials). A seventh, in India, could not be carried out. 24,007 voters in 1,330 blocks; each trial counts equally.
- **Identifying assumption, in words:** the draw was fair, only the information differed, and it did not leak.

| Outcome (reported in surveys) | Estimate | |
|---|---|---|
| Votes for the incumbent, [good news](#good-news-bad-news-relative-to-priors) | 0.62 points | 95 percent interval −1.95 to 3.19 |
| Votes for the incumbent, bad news | 0.36 points | −2.80 to 3.51 |
| Turnout | no detectable effect | p = 0.87 (good news), 0.19 (bad news) |

- **Power:** about 5 points of vote choice and 4 of turnout, four times in five. The authors worked this out *afterwards*, from the design and the spread of the outcomes.
- **Critique:** the treatment is weak. On average it did not detectably change what voters thought of politicians' honesty and effort, so the result may say little about newspapers, courts or public audits.
- **Reply:** it resembles what civic groups and donors in fact pay for. The authors leave open that public delivery or a larger scale would work. Three trials also had a public arm; pooled, those show a good-news effect, driven by one study.
- **The crux and what would move it:** [pooled null](#pooled-null).

**One of the six, in official returns.** Eric Arias, Horacio Larreguy, John Marshall and Pablo Querubín, "Priors Rule" (*Journal of the European Economic Association*, 2022; authors' version read). In 675 Mexican precincts in 2015, leaflets reporting audits of how mayors had spent public money *raised* the incumbent party's share by 2.0 points (standard error 0.4): more where voters had been less sure, less where the audit was worse than they had expected. Average beliefs did not detectably move; the authors suggest that voters became surer.

- **Trap:** the Mexican paper is not separate evidence. It is one of the six, measured differently.
- **Trap:** the 5 points were not a figure promised in advance.
- **Trap:** "voters do not care about performance." See what the [interval](#pooled-null) leaves in.

*Lessons:* [4.4](lessons/04-04-information-and-persuasion-experiments.md), [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)

### One advertisement asked at once

**People randomly shown one campaign advertisement move their stated vote by about 1 to 2 points, asked minutes later** ([4.4](lessons/04-04-information-and-persuasion-experiments.md)).

- **Source:** Luke Hewitt and coauthors, "How Experiments Help Campaigns Persuade Voters" (*American Political Science Review*, 2024; article read in part).
- **Compares:** people shown an advertisement against people shown a public service video, in 146 online survey experiments: 617 advertisements, 51 campaign organizations, all on one side of US politics, over 500,000 respondents.
- **Identifying assumption, in words:** the groups differ only in the video.

| Races | Points of vote choice | 95 percent interval |
|---|---|---|
| 2018 | 2.27 | 1.60 to 2.94 |
| lower offices, 2020 | 1.18 | 0.86 to 1.51 |
| president, 2020 | 0.85 | 0.69 to 1.00 |

- **Not filtered:** all the testing firm's experiments of this kind are in.
- **Critique:** votes are asked about in the same survey, with no reply from the other side. The authors themselves expect much smaller effects in the field.
- **Reply:** that makes it an upper end, and useful as one: there is a persuasive effect to be [eroded](#persuasion-decay).
- **A separate series** in 2016 puts one advertisement at 0.7 of a point (standard error 0.7), which cannot be told from zero (Alexander Coppock, Seth Hill and Lynn Vavreck, *Science Advances*, 2020).
- **Trap:** an effect measured at once is not an effect on election day.

*Lessons:* [4.4](lessons/04-04-information-and-persuasion-experiments.md)

### Minimal persuasion finding

**In US general elections, campaign contact and advertising change candidate choice by about zero on average** ([4.4](lessons/04-04-information-and-persuasion-experiments.md)). Joshua Kalla and David Broockman, "The Minimal Persuasive Effects of Campaign Contact in General Elections" (*American Political Science Review*, 2018; abstract only, so no interval to quote).

- **Compares:** people contacted or shown advertising against people not, over 40 field experiments and then nine of the authors' own.
- **Two rare exceptions they report:** a candidate with unusually unpopular positions *and* a campaign that invests unusually heavily in finding persuadable voters; and contact long before the election, measured at once, which then [decays](#persuasion-decay).
- **What it does not cover:** turnout, primaries, ballot measures, or views on issues.
- **Against an effect measured at once:** [one advertisement](#one-advertisement-asked-at-once) moves stated votes by a point or two. The two kinds of study differ in time, audience, delivery and outcome.
- **Trap:** "campaigns do not matter." [Turnout](#canvassing-effect-size) is a different outcome.
- **Trap:** without an interval, "about zero" cannot be turned into what is ruled out.

*Lessons:* [4.4](lessons/04-04-information-and-persuasion-experiments.md)

### Information and turnout

**Does telling voters facts bring more of them to the polls?** ([4.4](lessons/04-04-information-and-persuasion-experiments.md)).

- **Why it might:** in the [swing voter's curse](../political-economy/reference.md#swing-voters-curse) the uninformed abstain so that others can decide. If real voters reason so, informing them should raise turnout. The question was left by [`political-economy` 1.3](../political-economy/lessons/01-03-rational-ignorance-and-the-swing-voters-curse.md).

| Study | Finding |
|---|---|
| [Six coordinated trials](#six-coordinated-trials-on-performance-information), 2019 | no detectable change (p = 0.87 for good news, 0.19 for bad); about 4 points would usually have been found |
| Alberto Chong and coauthors, Mexico (*Journal of Politics*, 2015; abstract only, no coefficients) | news of corruption *lowered* turnout, along with support for incumbent and challenger alike |

- **What these test:** whether information raises turnout, not *why* people abstain. The question stays mostly open.

*Lessons:* [4.4](lessons/04-04-information-and-persuasion-experiments.md)

### Fox News by entry

**By its authors' estimates, US towns whose cable carried the new channel by 2000 moved 0.4 to 0.7 of a point toward the Republican presidential candidate; on a corrected list of cable systems, about 0.3** ([4.5](lessons/04-05-media-and-persuasion.md)). Stefano DellaVigna and Ethan Kaplan, "The Fox News Effect" (*Quarterly Journal of Economics*, 2007; authors' copy read). The method is the [channel entry design](#channel-entry-design).

- **Compares:** the change from 1996 to 2000 in the Republican share of the two-party vote, in towns with and without the channel; 9,256 towns in 28 states.
- **Identifying assumption, in words:** similar cable systems in the same area would have moved alike.

Points of the two-party vote (standard error, clustered by cable company), with census and cable controls:

| List of cable systems | Comparison | Change, 1996–2000 | Change *before* entry, 1992–96 (fewer towns) |
|---|---|---|---|
| original | within House districts | +0.4 (0.15) | −0.2 (0.3) |
| original | within counties | +0.7 (0.14) | −0.7 (0.3) |
| corrected | within House districts | +0.36 (0.12) | +0.28 (0.21) |
| corrected | within counties | +0.26 (0.14) | +0.05 (0.24) |

(The corrected rows are Gregory Martin and Ali Yurukoglu's, 2017, on a better list. With no controls the original estimate is −0.25 (0.37).)

- **In [persuasion rates](#persuasion-rate):** 3 to 8 percent or 12 to 28, depending on [who counts as the audience](#audience-share).
- **Critique:** everything rests on comparing like with like, since the raw estimate is negative. Nearly 40 percent of the towns coded as without the channel had it. And on the corrected list the gap *before* entry, within districts, is almost as large as the effect, and too noisy to call.
- **Reply:** within counties it is the old list that fails the earlier check and the corrected one that passes, still with an effect. The sign survives.
- **What does not survive** is the size within counties, which falls by more than half, although [random miscoding](#misclassified-binary-variable) usually makes an estimate too small.
- **Trap:** "the earlier trends match." Say in which specification, and on which list.
- **Trap:** under a point of the vote and up to 28 percent of persuadable viewers are one fact on two scales.

*Lessons:* [4.5](lessons/04-05-media-and-persuasion.md)

### Fox News by position

**Where the channel sits ten numbers lower in the line-up, people watch 1.74 minutes more a week and vote 0.26 of a point more Republican** ([4.5](lessons/04-05-media-and-persuasion.md)). Gregory Martin and Ali Yurukoglu, "Bias in Cable News" (*American Economic Review*, 2017; authors' copy read). The method is the [channel position instrument](#channel-position-instrument).

- **Compares:** 17,400 ZIP codes within states, by the channel's number on the local cable system, 2008.
- **Identifying assumption, in words:** the number matters for votes only through viewing, and is unrelated to local politics.

| Step | Estimate |
|---|---|
| One number higher, minutes of viewing a week | −0.174 (standard error 0.028) |
| One more minute a week, points of the Republican share | 0.152 (95 percent interval 0.056 to 0.277) |
| Ten numbers lower, points (the lesson's arithmetic) | 0.26 (0.10 to 0.48) |
| Check: the number on the vote of 1996, before the channel | −0.006 (0.012) |

- **Critique:** within counties the interval includes zero (0.157; −0.126 to 0.938).
- **Reply:** numbers vary little within a county, so that comparison is weak rather than contrary.
- **Whom it is about:** casual viewers.
- **The paper's largest figures** come from a model, not from this instrument: [marginal viewers](#marginal-viewers-against-the-whole-channel).

*Lessons:* [4.5](lessons/04-05-media-and-persuasion.md)

### Marginal viewers against the whole channel

**An instrument says what a little more viewing does to casual viewers. What the whole channel does takes a model** ([4.5](lessons/04-05-media-and-persuasion.md)).

| Question | Answer, US presidential vote | Rests on |
|---|---|---|
| the channel ten numbers lower, 2008 | +0.26 of a point (0.10 to 0.48) | the [position instrument](#fox-news-by-position) |
| the channel absent from cable, 2000 | −0.46 of a point | a model of viewers and voters |
| the channel absent from cable, 2008 | −6.34 points | the same model |

(Republican share; Martin and Yurukoglu, 2017. No standard errors are given here for the model's figures.)

- **They are not rival estimates.** One moves a channel by ten numbers, the other removes it altogether.
- **The crux:** does the effect on casual viewers at the margin tell us what the whole channel does?
- **For the model:** its figure for 2000 is close to the [entry estimates](#fox-news-by-entry).
- **What would move it:** variation large enough to reach devoted viewers, or the model's predictions tested on places it was not fitted to.
  - If whole systems lost the channel and votes barely moved, that would embarrass the 6.34. Its defenders could reply that years of viewing do not wear off at once.
  - If votes moved by points, that would embarrass anyone who reads 0.26 as the size of the whole effect. They could reply that systems which drop a channel are no random sample.
- **General lesson:** an instrument speaks for its [compliers](../econometrics/reference.md#late) ([`econometrics` 3.8](../econometrics/lessons/03-08-weak-instruments-and-late.md)).

*Lessons:* [4.5](lessons/04-05-media-and-persuasion.md)

### Radio in Weimar Germany

**Radio slowed the Nazi vote while the Weimar government ran it, and helped it once the Nazis did** ([4.5](lessons/04-05-media-and-persuasion.md)). Maja Adena, Ruben Enikolopov, Maria Petrova, Veronica Santarosa and Ekaterina Zhuravskaya, "Radio and the Rise of the Nazis in Prewar Germany" (*Quarterly Journal of Economics*, 2015; sizes from the 2013 working paper, the published numbers not checked).

- **Compares:** places with a stronger and a weaker radio signal.
- **Identifying assumption, in words:** places with a better signal would otherwise have voted alike, given what is controlled for.

| Election | One standard deviation more signal, points of the Nazi vote | Coefficient on signal (standard error) |
|---|---|---|
| September 1930 | about −0.7 | −0.051 (0.024) |
| March 1933, the Nazis running the radio | about +0.5 | +0.045 (0.018) |

- **Between the two,** neither election of 1932 gives an estimate that can be told from zero.
- **What it teaches:** the same medium with the opposite sign. The effect belongs to the content and to whoever controls it.
- **Trap:** "radio brought Hitler to power." In 1930 it worked against his party.

*Lessons:* [4.5](lessons/04-05-media-and-persuasion.md)

### Media capture evidence

**What studies show about governments buying coverage: prices paid and stories dropped, not yet votes** ([4.5](lessons/04-05-media-and-persuasion.md)). The model is `political-economy`'s [media capture](../political-economy/reference.md#media-capture) ([`political-economy` 4.4](../political-economy/lessons/04-04-regulatory-capture.md)). All three studies are known here from abstracts, so without standard errors.

| Case | Finding | Kind of evidence |
|---|---|---|
| Peru, 1990s (John McMillan and Pablo Zoido, *Journal of Economic Perspectives*, 2004) | the secret-police chief paid a television owner about 100 times what he paid a judge or a politician | prices |
| Argentina, 1998–2007 (Rafael Di Tella and Ignacio Franceschelli, *American Economic Journal: Applied Economics*, 2011) | a standard deviation more government advertising in a month goes with 0.23 of a front page less on government scandals | a correlation, with newspaper and scandal fixed effects |
| Hungary (Adam Szeidl and Ferenc Szucs, *Econometrica*, 2021) | advertising and coverage shifted together when outlets changed owners | changes around ownership |

- **What is missing:** what captured content does to votes. The nearest case here is [Russia in 1999](#other-media-and-votes).
- **A ruler may also want some free press,** because it informs him: [`institutions-and-development` 3.5](../institutions-and-development/lessons/03-05-co-optation-and-the-rulers-sensors-legislatures-media-and-protest.md).
- **[Slant](../political-economy/reference.md#media-slant)** toward readers or owners is a question of measurement ([media slant index](#media-slant-index), [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)).
- **Trap (words):** capture of outlets, not the capture of a regulator by an industry.

*Lessons:* [4.5](lessons/04-05-media-and-persuasion.md)

### Other media and votes

**Television, newspapers and broadband, each with what varied and what moved** ([4.5](lessons/04-05-media-and-persuasion.md)).

| Case | What varied | Finding | Read |
|---|---|---|---|
| Russia, parliamentary election of December 1999 (Ruben Enikolopov, Maria Petrova and Ekaterina Zhuravskaya, *American Economic Review*, 2011) | who could receive the one national channel independent of the government | government party −8.9 points, main opposition parties together +6.3, turnout −3.8 | abstract; no standard errors seen |
| Virginia, governor's race of 2005 (Alan Gerber, Dean Karlan and Daniel Bergan, *American Economic Journal: Applied Economics*, 2009) | free newspapers, by lot | reported vote for the Democrat: +11.2 points (standard error 4.5) with a paper seen as liberal, +7.4 (4.5) with one seen as conservative | article |
| Germany, broadband (Oliver Falck, Robert Gold and Stephan Heblich, *American Economic Review*, 2014) | reach of the old telephone network | turnout fell | abstract |
| Italy, broadband (Filipe Campante, Ruben Durante and Francesco Sobbrio, *Journal of the European Economic Association*, 2018) | the same | turnout fell, and that reversed after 2008 | abstract |

- **Virginia:** the two effects cannot be told from each other, and both are *reported* votes of people who answered a survey.
- **Trap:** ranking these by size. Outcomes, audiences and years differ; the [persuasion rate](#persuasion-rate) is the attempt at one scale, and it needs the audience.

*Lessons:* [4.5](lessons/04-05-media-and-persuasion.md)

### Mississippi validation

**Four ways of asking about one vote, checked against the official count: the direct question missed by most, randomized response by least** ([4.6](lessons/04-06-measuring-what-nobody-admits.md)). Bryn Rosenfeld, Kosuke Imai and Jacob Shapiro, "An Empirical Validation Study of Popular Survey Methodologies for Sensitive Questions" (*American Journal of Political Science*, 2016; authors' copy read).

- **Compares:** each method's answer with the official result in the same 19 counties, 65.3 percent "no" on a constitutional amendment on abortion, November 2011. 2,655 people recorded as having voted were telephoned.
- **Identifying assumption, in words:** the voters reached by phone voted like the rest.

| Method | People asked | Average error, points | Typical miss (root mean squared error) |
|---|---|---|---|
| Direct question | 2,655 | −24.9 | 25.5 |
| [List](#list-experiment) | 1,352 | −18.0 | 19.5 |
| [Endorsement](#endorsement-experiment) | 1,841 | +2.8 | 10.7 |
| [Randomized response](#randomized-response) | 943 | +1.5 | 6.7 |

(Averaged over counties, unweighted. Pooled over counties, the share voting "no" comes out at about 40 percent by the direct question, 44 by the list (95 percent interval 31 to 57) and 63 by randomized response.)

- **Critique:**
  - One vote, one state, in counties picked because "no" had done unexpectedly well there.
  - On the direct question 19 percent gave no answer, so its error mixes silence with lying.
  - The list *failed its own [test](#impossible-counts-test)*: 5 percent said "five" on the long list and 2 percent "four" on the short one (p = 0.003).
  - Randomized response got no answer from 13 percent, and 65 percent of those who answered a check question claimed heads. If the extra heads came from people who never tossed, its estimate drops to 54.9 percent (51.5 to 58.3).
- **Reply:** known truths are rare, and even 54.9 is nearer to 65.3 than the direct question's 40.
- **Trap:** never cite the list's 18-point miss without its failed test. It is not evidence about lists that pass.
- **Trap:** "randomized response is best", as a general rule from one vote.

*Lessons:* [4.6](lessons/04-06-measuring-what-nobody-admits.md)

### List and direct answers compared

**Across 264 pairs of questions, people admit on average only a few points less when asked directly than through a list; for vote-buying, about 8** ([4.6](lessons/04-06-measuring-what-nobody-admits.md)). Graeme Blair, Alexander Coppock and Margaret Moor, "When to Worry about Sensitivity Bias" (*American Political Science Review*, 2020; article read).

- **Compares:** the direct answer minus the list answer, 264 pairs from 92 papers.
- **Identifying assumption, in words:** the list is right.

| Kind of question | Direct minus list, points | Studies |
|---|---|---|
| people expected to hide something | −4 (standard error 1) | 196 |
| vote-buying | −8 (95 percent credible interval −13 to −3); single studies from −24 to +5 | 19 |

- **Many lists were too small.** With 1,000 respondents a bias must exceed 16 points to be found with power 0.8, and in 98 of the 264 studies the direct question was probably closer to the truth ([the price](#price-of-indirect-questions)).
- **Critique:** the list serves as the truth, and [Mississippi](#mississippi-validation) shows one that was not.
- **Reply:** of the 166 lists they could test for [impossible counts](#impossible-counts-test), 160 passed, though failed lists may go unpublished. They do not read a small average as proof of honesty; they ask researchers to say first whom the respondent fears.
- **The crux:** is a list experiment good enough to judge a direct question by? If so, concealment is usually modest. If not, two flawed questions tend to agree.
- **What would move it:** more answers that can be looked up.
  - A list that passed its test and still missed a known total would embarrass those who use lists as the yardstick. For now they can say that Mississippi's failed.
  - A run of lists that passed *and* hit would embarrass the doubters, who could say that what is on record is not what people hide hardest.
- **Trap:** Nicaragua's gap of 22 points ([list experiment](#list-experiment)) is near the extreme, not typical.

*Lessons:* [4.6](lessons/04-06-measuring-what-nobody-admits.md)

### Randomized platforms

**A lottery decides in which villages a real candidate campaigns on policy and in which as usual** ([4.7](lessons/04-07-vote-buying-in-the-field.md)). Both studies are from Benin.

- **Identifying assumption, in words:** the lot was fair, and no meeting or message moved votes in a comparison village.
- **Whom it is about:** the places a party agreed to offer.

**2006: town meetings in place of rallies.** Thomas Fujiwara and Leonard Wantchekon (*American Economic Journal: Applied Economics*, 2013; article read). In villages drawn by lot a presidential candidate's rallies gave way to policy meetings, run in his name by the researchers' institute, with no cash or gifts. Official returns, 12 meeting villages and 33 others:

| Share of votes cast | Points (standard error) |
|---|---|
| whoever came first in the village (66.5 percent in rally villages) | −7.3 (3.2); p = 0.04 by randomization inference |
| the next two | +3.6 (1.5) and +3.9 (1.3) |
| the sponsoring candidate, where he was expected to lead | −12.9 (4.7) |
| the sponsoring candidate, in the twelve villages where he was not | +16.8 (5.7) |

- **Critique:** votes moved, but did gifts stop? Reported cash was 4.4 points lower (2.8), from 21.6 percent, which cannot be told from zero. A "clientelism index" fell by 0.23 standard deviations (0.08; 24 villages), but eight of its nine questions concern information and discussion. Only the sponsor was barred from giving, so 25 rivals could respond.
- **Reply:** the paper says all this itself. The votes are official counts, and the p-values come from [re-running the lottery](../econometrics/reference.md#randomization-inference), which suits 45 villages.
- **Turnout** did not detectably change: [what this design could have seen](#reading-a-null-by-what-it-could-detect) ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)).

**2001: the pioneer.** Leonard Wantchekon (*World Politics*, 2003; article read in part). In each of eight districts one village got a purely clientelist message (promises of jobs and local projects) and another a purely national one. The clientelist village gave the sponsor the larger share in all eight, by 15.75 points on average (the lesson's arithmetic). Had a coin decided which got which, that has probability [2 in 256](#exact-test-for-matched-pairs). All eight were strongholds, so it speaks only of such places.

- **Trap:** "the meetings ended vote-buying." The change in reported cash cannot be told from zero.
- **Trap:** −7.3 is a fall in the *leader's* share, whoever led, not one named candidate's.
- **Trap (words):** "clientelist" in 2001 means promises, not gifts.

*Lessons:* [4.7](lessons/04-07-vote-buying-in-the-field.md)

### Anti-vote-buying campaigns

**Leaflets, meetings and pledges against selling votes. In Uganda offers did not fall, yet incumbents seem to have lost support** ([4.7](lessons/04-07-vote-buying-in-the-field.md)).

**Uganda, February 2016.** Christopher Blattman, Horacio Larreguy, Benjamin Marx and Otis Reid, "Eat Widely, Vote Wisely" (working paper, January 2026 version read; no journal version found). The design is a [two-stage randomization](#two-stage-randomization).

- **Compares:** 918 parishes, a third with no campaign; in the rest, the share of polling stations treated was itself drawn.
- **Identifying assumption, in words:** both draws were fair, and nothing leaked between parishes.

| Outcome, in standard deviations (standard error, clustered by parish) | |
|---|---|
| Gifts reported by 28,454 voters, treated villages | +0.04 (0.02) |
| from incumbents | about zero |
| from challengers, treated villages | +0.06 (0.02) |
| from challengers, untreated villages of the same parishes | +0.05 (0.03) |
| Support for incumbents, whole parish treated: official returns | −0.17 (0.10) |
| the same, in the survey | −0.18 (0.06) |
| Support for incumbents, treated polling stations: official returns | −0.07 (0.05) |

- **In votes:** the authors put the whole-parish figures at 3 to 4 points. In the 2021 *presidential* vote there was no trace.
- **Challengers' offers seem to have risen,** and only the comparison with untouched parishes suggests it ([displacement](#displacement-as-interference)). After correction for many tests the evidence is weak: q = 0.061 in treated villages, 0.211 next door.
- **Critique:** the comparison planned in advance is the last row. The whole-parish figures are read off a line through the parishes' treated shares, which was not in the plan. Offers are [self-reports](#social-desirability-bias). The explanation, that challengers adjust faster than incumbents, was modelled after the results were in.
- **Reply:** the authors state both departures; survey and ballots agree in size; and as many treated as untreated villagers report selling a vote in 2011, so the campaign does not seem to have changed what people admit.

**São Tomé and Príncipe.** Pedro Vicente (*Economic Journal*, 2014; abstract only): a similar campaign weakened the pull of money, but lowered turnout and helped the *incumbent*. Who gains may depend on who was buying.

- **The crux:** when such a campaign moves votes, is it because voters stop feeling bound, or because candidates change where and how they spend?
- **What would move it:** offers recorded candidate by candidate, by a method that needs no admission, at several levels of treatment.
  - Votes that move where no candidate's spending did would embarrass the second reading. Its defenders can say that visits and promises moved instead.
  - Votes that move only where new money went would embarrass the first. Its defenders can answer that the money came *because* voters were free.
- **Which term of the bargain it moves:** [secrecy and monitoring experiments](#secrecy-and-monitoring-experiments).
- **Trap:** offers unchanged does not mean nothing happened.

*Lessons:* [4.7](lessons/04-07-vote-buying-in-the-field.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Montana mailer

**In October 2014 researchers mailed 102,780 Montana voters a flyer titled as a voter guide and bearing the state seal, as a field experiment** ([4.7](lessons/04-07-vote-buying-in-the-field.md)).

- **What it said:** it placed candidates for a nonpartisan court on a left–right scale.
- **The finding:** in May 2015 the state's commissioner of political practices found *sufficient evidence* that it was an election expense that should have been reported, and that the seal was used without permission (decision read).
- **The review boards:** one university's had cleared only an earlier project in another state; the other's was never asked.
- **The defence** that the races were not close enough to be changed was rejected.
- **What the decision does not say:** it estimates no effect on the races.
- **The questions it raises** are under [experiments that could change a result](#experiments-that-could-change-a-result).
- **Trap:** "the review board approved it." It had cleared a different project.
- **Trap:** "the study changed the result." Nobody has shown that.

*Lessons:* [4.7](lessons/04-07-vote-buying-in-the-field.md)

**Module 5 · Corruption, institutions and economic shocks (lessons 5.1–5.6)**

### Perceptions against measured spending

**Villagers' opinions about corruption in a road carry a real but faint signal about the money actually missing from it** ([5.1](lessons/05-01-measuring-corruption.md)). Benjamin Olken, "Corruption Perceptions vs. Corruption Reality" (*Journal of Public Economics*, 2009; article read).

- **Compares:** what 3,691 villagers said about corruption in their village's road with the [missing expenditure](#missing-expenditure) measured on that road. 477 Indonesian villages; mean log gap 0.237, roughly a fifth of the spending on the books.
- **Assumption:** the engineers' figure is the better yardstick.
- **Raw answers:** 64 percent said corruption was not likely at all.

| Effect of a log gap larger by 1 on the probability of answering anything but "none" (refusals included) | Estimate (s.e.) |
|---|---|
| Least squares, 3,226 respondents, clustered by subdistrict | 0.109 (0.042); our 95 percent interval 0.027 to 0.191 |
| One half of each road's samples as instrument for the other half | 0.128 (0.044) |

- **How faint?** By his reckoning, a tenth more missing than average raises the probability by **0.3 of a percentage point**, from 36 percent. (That is 0.8 *percent* of 36, not 0.8 points.)
- **What villagers see:** inflated prices, not inflated quantities. Quantities are where most of the money was hidden.
- **The error goes with something.** From a village with no ethnic mix to the most mixed one, perceived corruption is higher by 0.65 to 1 standard deviation and missing spending *lower* by 0.73. The two measures give opposite signs. He suggests that mixed villages trust less, so watch more, so lose less.
- **Critique:** a noisy yardstick would weaken any link, and villagers are not the experts behind country indices.
- **Reply:** he checked the first point, with the second row of the table. The other stays open.
- **Trap:** "perceptions are worthless." The link is positive. It is small, and answers also vary with education and gender.

*Lessons:* [5.1](lessons/05-01-measuring-corruption.md)

### Share and amount missing

**The *share* of a grant that disappears and the *amount* that disappears can move differently. In Uganda the share collapsed while the amount hardly moved** ([5.1](lessons/05-01-measuring-corruption.md)).

**The study.** Ritva Reinikka and Jakob Svensson, "The Power of Information" (World Bank working paper 3239, 2004, the version read; published 2011).

- **Compares:** one per-pupil school grant, as owed to each school and as received ([tracking](#expenditure-tracking-survey)). In between, the government began publishing the transfers in newspapers.
- **Assumption:** without the campaign, schools with and without access to a newspaper would have gained alike.

| Share of the grant received | Estimate |
|---|---|
| Average school, 1995 (229 schools; the median got nothing) | 23.9 percent |
| Average school, 2001 (217 schools) | 81.8 percent |
| Gain with newspaper access, less gain without | $59.2-45.4=13.8$ points (7.13); our 95 percent interval $-0.2$ to 27.8 |
| The same comparison before the campaign, 1991–95 | $-5.48$ (6.61) |

**The critique.** Paul Hubbard (Center for Global Development, 2007): free primary schooling, donor conditions, audits and fiscal reform came in the same years, and the grant grew at least fourfold.

| On Hubbard's figures, billion shillings | 1995 | 2001 |
|---|---|---|
| Owed to schools | about 8 | 38.9 |
| Missing | about 6 | about 7 |

After inflation the amount missing fell by only 12 percent.

- **The reply:** whatever hit all schools alike is subtracted with the 45.4, and Hubbard accepts that information played a part.
- **Both are true, of different targets.** Name the target before quoting either.
- **Trap:** "publishing raised the share from 24 to 82 percent." The comparison credits the campaign with 13.8 points, and its interval touches zero.
- **Trap:** 13 percent, quoted in [`institutions-and-development` 5.1](../institutions-and-development/lessons/05-01-corruption-as-an-equilibrium.md), averages 1991–95; 23.9 is 1995 alone.
- **Trap:** it was one grant, not Uganda's education budget.

*Lessons:* [5.1](lessons/05-01-measuring-corruption.md)

### Perception indices and experienced bribery

**Country perception indices follow reported bribery only weakly. Is the rest bias, or information?** ([5.1](lessons/05-01-measuring-corruption.md); all three sources read in abstract only).

| Position | Says |
|---|---|
| Dilyan Donchev and Gergely Ujhelyi (*Economics and Politics*, 2014) | reported experience of bribery predicts the indices only weakly; richer, more democratic countries look cleaner than experience alone would predict |
| Daniel Treisman's review (2007) | with income held fixed, most traits that predict *perceived* corruption do not predict *reported* bribery |
| Daniel Kaufmann, Aart Kraay and Massimo Mastruzzi (2010), builders of the World Bank's indicators | comparisons remain meaningful even once the published margins are allowed for |

- **The crux.** Is the part of a [perception index](#perception-index) that experience does not explain a bias (a [halo](#halo-in-a-perception)), or information about large-scale corruption that ordinary people never meet?
- **What would move it:**
  - Expert scores collected blind to income and growth. If the unexplained part vanished, that would embarrass the indices' defenders, who could answer that blind scorers know less.
  - Indices checked against audited losses in many countries. If the unexplained part tracked them, that would embarrass the critics, who could answer that somebody chose what to audit.
- **Trap:** [bribe surveys](#bribe-surveys) are not the truth either. They cover petty corruption, and some payers stay silent.

*Lessons:* [5.1](lessons/05-01-measuring-corruption.md)

### Ferraz and Finan on Brazil's audits

**Publishing audit reports before the 2004 mayoral election had no detectable effect on re-election on average. What it did depended on what the report said, and on local radio** ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)). Claudio Ferraz and Frederico Finan, "Exposing Corrupt Politicians" (*Quarterly Journal of Economics*, 2008; article read).

- **The programme:** from 2003, municipalities under 450,000 inhabitants (about 92 percent of some 5,500) were drawn by lottery, audited by federal auditors, and the findings published. Since August 2015 not every audit is drawn by lot.
- **Compares** ([audit-lottery design](#audit-lottery-design)): 373 municipalities whose mayor could run again, 205 audited before the vote and 168 after.
- **Assumption:** the lottery set the date. Earlier traits show no systematic difference; violations found average 1.58 before and 1.95 after (standard error of the gap 0.36).

| Effect on the chance of re-election | Points (s.e.) |
|---|---|
| Release, on average | $-3.6$ (5.3); our 95 percent interval $-14$ to 7 |
| Release, *per extra corrupt violation*, full sample | $-3.8$ (3.5) |
| The same, towns with at most five violations | $-7.0$ (4.1) |
| The same, at most four | $-8.8$ (4.3) |
| [Radio](#radio-heterogeneity): change in that slope per local AM station, full sample | $-11.8$ (4.5) |

- **Critique:** without radio, the headline needs the trim at five; the count treats every violation alike; several estimates sit near the 10 percent line.
- **Reply:** the trim drops eleven towns, under 3 percent, and the radio estimate needs no trim.
- **Whom it is about:** mayors who could run again in 2004, in towns of the size that was in the draw.
- **Later conduct:** in the 2011 article (abstract only), mayors who could run again misappropriated 27 percent less than mayors who could not. Past audits went with about 8 percent fewer corrupt acts later ([three claims in one paper](#three-claims-in-the-brazilian-audit-study), [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)).
- **Trap:** "audits cost corrupt mayors 7 points." That is per extra violation, in towns with at most five.

**Audits elsewhere** (abstracts only):

- *Puerto Rico* (Gustavo Bobonis, Luis Cámara Fuertes and Rainer Schwabe, 2016): audits timed before elections went with less corruption then, and no lasting fall.
- *Mexico* (Horacio Larreguy, John Marshall and James Snyder, 2020): each local media station strengthened punishment by up to 1 point of the vote.

*Lessons:* [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md), [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Radio heterogeneity

**Release matters more where a local radio station can carry the report** ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md); Ferraz and Finan 2008, [the study](#ferraz-and-finan-on-brazils-audits)).

- **Compares:** the effect of release per violation in Brazilian towns with more and fewer local AM stations, 373 towns, 2004.
- **Estimate:** each station steepens the slope by **11.8 points (4.5)** per violation.
- **At three violations,** release changes the chance of re-election by $-16.1$ points with one station ($p=.09$) and by $-3.7$ with none.
- **At zero violations,** with a station: $+17$ points ($p=.09$).
- **In words:** where news travels, a clean report helps and a bad one hurts, which is how a small average can [hide two large effects](#electoral-punishment).
- **Critique:** only the *date* was drawn by lot. Towns with a station may differ in other ways.
- **Reply:** the estimate survives when the effect of release may also vary with literacy, income, urbanization and inequality.
- **In the terms of** [news relative to priors](#news-relative-to-priors), radio raises $d$, the share who take the report in.
- **Trap:** reading it as the effect *of radio*. Nobody assigned the stations.

*Lessons:* [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)

### Olken on audited village roads

**Telling officials that an audit was certain cut the money missing from Indonesian village roads by about 8 points of spending; about 19 percent still went missing** ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)). Benjamin Olken, "Monitoring Corruption" (*Journal of Political Economy*, 2007; figures from the October 2005 working paper).

- **Compares** ([audit-threat experiment](#audit-threat-experiment)): villages told before building began that an audit was certain, against villages at the usual chance of about 4 percent. 608 villages, each about to build a road with grant money; whole subdistricts assigned together, errors clustered there.
- **Assumption:** the draw.

| Effect on [missing expenditure](#missing-expenditure), log points | Estimate (s.e.) | Villages |
|---|---|---|
| Certain audit, road alone (0.277 to 0.192) | $-0.085$ (0.044) | 477 |
| Certain audit, with ancillary works | $-0.091$ (0.043) | 538 |
| Road alone, with an effect for each randomization stratum | $-0.048$ (0.033) | |
| Ancillary works included, with stratum effects | $-0.090$ (0.036) | |
| Villagers invited to accountability meetings (drawn separately) | $-0.021$ (0.035) | |

- **Units:** about 8 *points* of spending, or 30 *percent* of what went missing.
- **Critique:** with stratum effects the road figure shrinks, and one announced audit is not a permanent policy.
- **Reply:** stratum effects discard 13 of the 50 strata, where all villages or none were audited, and the wider outcome holds.
- **Politics is in it.** The findings were read out at a village meeting, and audits cut missing spending by a further 0.306 log points (0.176; 428 villages) where the village head faced an election within two years. Those election dates were not drawn by lot ([sanctioning or selection](#sanctioning-or-selection-from-votes)).
- **In the model:** the detection chance of [`institutions-and-development` 4.4](../institutions-and-development/lessons/04-04-bureaucrats-selection-wages-and-the-honest-official.md), moved from 0.04 to 1.
- **Trap:** Olken's 8 *points* (of spending) and the Brazilian 8 *percent* (of acts found) are different units.

*Lessons:* [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md), [5.1](lessons/05-01-measuring-corruption.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Survey and field gap on corruption

**Told about an *imaginary* corrupt politician, respondents desert him in large numbers. Told about their *own*, real voters hardly move** ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)).

| Source | Survey experiment | Field experiment |
|---|---|---|
| Taylor Boas, Daniel Hidalgo and Marcus Melo (*American Journal of Political Science*, 2019; accepted version read), Pernambuco, Brazil, 2016 | **44 points** less likely to vote for an imaginary mayor whose accounts were rejected | almost exactly **zero**: a flier saying so of their own mayor |
| Trevor Incerti's meta-analysis (*American Political Science Review*, 2020; abstract only) | about 32 points lost | zero |

The 2019 text gives no standard errors for its two estimates.

- **Assumption behind each:** the draw; and, for the survey, that the answer in an interview would also be the ballot.
- **The two can coexist** among voters who punish: a described candidate carries more contrast, more belief and more reach than a flier ([news relative to priors](#news-relative-to-priors)). They can also coexist among voters who mind only when an interviewer asks.
- **The crux.** Do surveys and field trials estimate one quantity, at least one of them with bias, or two: a judgment on a described candidate, and a choice at the polls with everything else on the ballot?
- **What would move it:**
  - Field trials that measure beliefs and reach, and deliver big news by broadcast. If beliefs move and votes do not, that embarrasses those who blame weak fliers. They can answer that a rival's campaign repeats a charge and a trial does not.
  - Surveys about the respondent's own mayor, set against jobs and clinics. If the 32 points survive there, that embarrasses those who blame cheap answers. They can answer that an interview still costs nothing.
- **Compare** [social desirability](#social-desirability-bias) ([4.6](lessons/04-06-measuring-what-nobody-admits.md)) and the [pooled null](#pooled-null) of the coordinated information trials ([4.4](lessons/04-04-information-and-persuasion-experiments.md)).
- **Trap:** "voters do not care", or "voters punish by 32 points". Each reads one column.

*Lessons:* [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)

### Settler mortality estimate

**With old death rates of Europeans as the instrument, one more point of *today's* protection against expropriation goes with log income 0.94 higher: about two and a half times the income** ([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)). Daron Acemoglu, Simon Johnson and James Robinson, "The Colonial Origins of Comparative Development" (*American Economic Review*, 2001; article read).

- **Compares:** 64 former colonies, those where European settlers and soldiers died fast against those where they did not. Protection is scored 0 to 10 and averaged over 1985–95; income is the log of GDP per head in 1995.
- **Identifying assumption:** given the controls, old mortality is unrelated to the other causes of today's income, and reaches income only through current protection. *In words:* one road, no detours.

| Regression | Estimate (s.e.) | Source |
|---|---|---|
| Instrument's estimate (two-stage least squares) | **0.94 (0.16)** | Table 4 |
| First stage: protection on log mortality | $-0.61$ (0.13) | Table 4 |
| Least squares | 0.52 (0.06) | [property protection and income](#property-protection-and-income-by-least-squares) |
| Reduced form: log income on log mortality | $-0.57$ (0.08), with a first-stage $F$ of 23 | not printed; our computation from the paper's appendix |
| Latitude held fixed | 1.00 (0.22) | Table 4 |
| Today's malaria held fixed (62 countries) | 0.69 (0.25) | Table 7 |
| A second score (limits on the executive) as the instrument | 0.87 (0.16) | a note; repairs only noise the two scores do not share |

- **The arithmetic:** $-0.573/-0.61=0.94$. Each doubling of old mortality goes with a third less income today.
- **Sampling error:** $0.94\pm1.96\times0.16$ is 0.63 to 1.25. With the larger cutoff that David Lee and coauthors (2022) give for a first stage of this strength (2.518, at $F=22.5$), it is 0.54 to 1.34. Both treat 64 countries as 64 independent rates; [36 rates are distinct](#shared-records-and-the-first-stage).
- **Range of the instrument:** from Australia's 8.55 deaths a year per 1,000 to Mali's 2,940, over eight doublings.
- **Whom it is about:** [colonies whose protection moved](#whose-institutions-moved) with old mortality.
- **Critiques and replies:** [three disputes](#three-disputes-about-an-instrument). What a detour would cost: [threshold](#plausible-exogeneity-threshold). Why it exceeds 0.52: [four readings](#iv-larger-than-ols).
- **Told in words** in [`institutions-and-development` 1.4](../institutions-and-development/lessons/01-04-colonial-origins-and-the-argument-about-it.md) ([the headline estimate](../institutions-and-development/reference.md#the-headline-estimate)).
- **Trap:** it instruments current protection, not colonial institutions.
- **Trap:** compare 0.94 with 0.52, not with [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)'s 0.41, which also holds latitude and continent fixed.

*Lessons:* [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md), [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)

### Three disputes about an instrument

**Data, strength and exclusion are separate questions about one instrument, and an answer to one is not an answer to another** ([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)).

| Dispute | Asks | Applied to settler mortality |
|---|---|---|
| Data | which recorded values count? | *David Albouy* (Comment, *American Economic Review*, 2012): 36 of the 64 countries carry a rate taken from another country; with doubtful rates revised, flagged or dropped and errors clustered by shared rate, the first stage is not robust and valid confidence sets are often infinite. He concludes that the data can neither confirm nor reject the hypothesis. *Reply* (same issue): he discards almost 60 percent of the sample although deaths there are documented, and codes his campaign indicator inconsistently; limiting extreme rates makes the results stronger |
| Strength | what follows if the first stage is weak? | [cluster by record](#shared-records-and-the-first-stage), and report the [Anderson-Rubin set](#anderson-rubin-set) |
| Exclusion | are there detours? | *Edward Glaeser and coauthors* (*Journal of Economic Growth*, 2004): settlers brought their schooling as well as their rules, and the usual institutions scores are unsuited to the question. *Reply* (Acemoglu, Francisco Gallego and Robinson, *Annual Review of Economics*, 2014): with historical instruments for both, the institutions effect remains, and schooling's falls to the size found in studies of individuals |

No coefficient of Albouy's is given, because his published tables were not read.

- **A strong first stage says nothing about exclusion.** It says that mortality predicts protection, not that mortality has no other road to income.
- **Opinion is not evidence about an instrument.** A 2025 survey of 352 experts (Martin Buchner and coauthors; abstract only) found no consensus on the exchange, with a slight lean to Albouy.
- **Left to you:** what the data dispute does and does not touch, what would settle it, and how far the 2001 study should move a reader. That is Boss 5(e); the lesson gives each side's case.
- **Trap:** answering one dispute with evidence about another.
- **More on the exchange:** [the authors' reply](../institutions-and-development/reference.md#ajrs-reply), [the human-capital alternative](../institutions-and-development/reference.md#human-capital-alternative).

*Lessons:* [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)

### Income and democracy panel dispute

**Comparing rich countries with poor ones, democracy climbs with income. Comparing each country with its own past, the 2008 study finds no detectable slope. What that zero means is disputed** ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)).

**The study.** Daron Acemoglu, Simon Johnson, James Robinson and Pierre Yared, "Income and Democracy" (*American Economic Review*, 2008; article read). Up to 150 countries in five-year steps, 1960–2000; Freedom House's political rights rescaled to run from 0 to 1, five years after log income per head; errors clustered by country.

- **Compares:** each country with [itself](#within-country-estimate), net of world trends.
- **Identifying assumption:** no country-specific cause moves income and democracy together.

| What is compared | Estimate (s.e.) | Our 95 percent interval |
|---|---|---|
| *Last score included (Table 2)* | | |
| Countries with one another | 0.072 (0.010) | 0.05 to 0.09 |
| Each country with itself | 0.010 (0.035) | $-0.06$ to 0.08 |
| The same, older values as instruments | $-0.129$ (0.076) | $-0.28$ to 0.02 |
| *Last score left out (Table 5)* | | |
| Countries with one another | 0.233 (0.013) | 0.21 to 0.26 |
| Each country with itself | 0.044 (0.051) | $-0.06$ to 0.14 |
| Income moved by [savings](#instruments-for-income) | $-0.035$ (0.094) | $-0.22$ to 0.15 |

945 observations in the first two rows, 838 in the third, 900 in the last three. Slopes are per log point; a doubling is 0.69 of one.

| Critique | Reply |
|---|---|
| The second interval just contains 0.072 | leave out the last score, and the within interval stops at 0.14, far below 0.233 |
| Five-year steps miss [slow effects](#slow-effects-and-short-steps) | in 25-year steps from 1875 to 2000 (25 countries) the slope is $-0.020$ (0.093), though that interval reaches 0.16 and the pooled slope there is only 0.116 |
| Country effects worsen measurement error (the authors note it themselves) | most *other* leftover bias, they argue, would push the within slope up |
| There is no single effect to average (below) | no published reply found |

**Two independent teams** kept the country effects and questioned the average (abstracts only, so no coefficients):

- *Matteo Cervellati and coauthors* (*American Economic Review*, 2014) reproduce the zero in the full sample. Split, the effect is negative in former colonies and positive elsewhere, and among colonies it varies with colonial history and early institutions.
- *Enrique Moral-Benito and Cristian Bartolucci* (*Economics Letters*, 2012): a positive effect in low-income countries only.
- The two splits do not obviously agree, since many former colonies are poor.
- *A defender's answer* (the lesson's, not the authors'): splits chosen after a zero can [find patterns by chance](../econometrics/reference.md#multiple-testing-arithmetic), and if the effect depends on colonial history, history is doing the work the 2008 paper assigns it. That concedes something: a positive effect among non-colonies, if causal, is an effect of income.

**The crux.** Are the lasting causes that make rich countries democratic *separate* from income, or are they income working slowly? If separate, country effects isolate income. If not, they delete it. A prior question from the two teams: is there one effect to estimate at all?

**What would move it.**

- Income shocks from outside politics that *last*. If democracy followed a generation later, the 2008 reading would be embarrassed; its authors could point to their long panel. If it did not, the slow-effect reading would be; its defenders could ask for longer still.
- For the splits: whether the same groups divide again in years or indices that neither team used.

**Around the study.**

- **A 2009 paper** by the same authors (*Journal of Monetary Economics*; abstract only) extends the null to both the arrival and the survival of democracy.
- **The theories** are [`comparative-politics` 4.1](../comparative-politics/lessons/04-01-modernization-theory.md)'s ([income-democracy dispute](../comparative-politics/reference.md#income-democracy-dispute)).
- **Trap:** compare within a block of the table, never across. The upper slopes are one period's effect; the lower ones also carry what earlier income did.
- **Trap:** chaining this with "democracy causes growth" (Acemoglu, Naidu, Restrepo and Robinson, 2019). That is the opposite arrow, with another design.

*Lessons:* [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Manufacturing and import exposure

**1,000 dollars more of new Chinese imports per worker cost a US local labour market about 0.6 points of its working-age population in factory employment, relative to other places. How much of that survives a stricter control is disputed** ([5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)). David Autor, David Dorn and Gordon Hanson, "The China Syndrome" (*American Economic Review*, 2013; article read).

- **Compares:** 722 US commuting zones (groups of counties that work as one labour market), by [shift-share exposure](#shift-share-exposure), over 1990–2000 and 2000–2007. China joined the World Trade Organization on 11 December 2001 ([China shock](../international-relations/reference.md#china-shock)).
- **Identifying assumption:** zones more exposed to China's rising supply would otherwise have changed like the rest, given controls that include their manufacturing share.

| Manufacturing employment, points of the working-age population per decade, per 1,000 dollars per worker | Estimate (s.e.) |
|---|---|
| **Instrumented by [other countries' imports](#other-countries-imports)** (1,444 zone-periods, clustered by state) | $-0.596$ (0.099) |
| Least squares | $-0.171$ (0.028) |
| Without computers | $-0.68$ (no s.e. printed) |
| Without apparel, footwear and textiles | $-0.51$ (no s.e. printed) |
| [Share-sum control](#share-sum-control) that matches the instrument, slope differing by decade (Borusyak and coauthors) | $-0.267$ (0.099, across industries) |
| Within ten broad sectors (Borusyak and coauthors) | $-0.310$ (0.134) |

- **Scale:** in 2000–2007 one standard deviation of exposure was 2.01 thousand dollars, so about 1.2 points (our arithmetic).
- **[Earlier trends](#pre-exposure-test):** $+0.43$ (0.15) for the 1970s, $-0.13$ (0.13) for the 1980s.
- **State the pair.** Quote $-0.596$ as the authors' preferred specification, with $-0.267$ beside it.

**Critique one: the control.** After 2000, Chinese imports and the decline of US manufacturing both sped up. Kirill Borusyak, Peter Hull and Xavier Jaravel (2022; figures from the December 2020 arXiv version) hold fixed how much of each zone is covered, decade by decade, and the estimate falls to less than half. *Reply:* it is still clear of zero. And, they grant, China may also have moved US manufacturing as a whole, which this control removes from view.

**Critique two: the shares.** Paul Goldsmith-Pinkham, Isaac Sorkin and Henry Swift (2020; working paper read) find that five of 397 industries, led by electronic computers, carry about half the weight; that places with more of these industries often moved differently before the shock; and that [overidentification tests](../econometrics/reference.md#j-test) reject. They doubt that China's growth was anything like random. *Reply:* under [account two](#exogenous-shocks) the shares need not be clean. Borusyak and coauthors count the equivalent of 192 equal shocks and find none of five industry traits significantly related to them. Two of seven *place* traits are: the foreign-born share, and that 1970s growth.

**The crux.** Did China's growth strike industries more or less at random, given broad controls, or did it strike a few industries whose towns were already changing?

**What would move it.**

- *An estimate that died without the heaviest industries* would bear out the first camp's worry. The rows without computers and without apparel bear on it.
- *An estimate that died among similar industries* would embarrass account two. Here each camp has its number: $-0.310$ within ten broad sectors; and, cited by the first camp, an early draft of the same paper in which finer groups cut the estimate to about a sixth, no longer significant.

**Reading it.**

- **Whom it is about:** differences between zones, not the national loss.
- **On [standard errors](#shift-share-standard-errors):** corrected intervals are longer by a quarter to two thirds, with zero still outside.
- **Trap:** not 0.6 percent *of factory jobs*. It is points of the working-age population.

*Lessons:* [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)

### Trade shocks and votes

**US places hit harder by Chinese imports became likelier to elect a Republican to the House, while the Republican share of the House vote did not detectably move** ([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)). David Autor, David Dorn, Gordon Hanson and Kaveh Majlesi, "Importing Political Polarization?" (*American Economic Review*, 2020; article read).

- **Compares:** more against less exposed places in the same elections, with 5.5's [design](#shift-share-exposure) and instrument. Shock: import penetration, the growth of Chinese imports as a share of the US market in a place's industries, in percentage points.
- **Identifying assumption:** without the shock the outcome would have changed alike, given region, demographics, earlier votes and industry mix, including the [manufacturing share](#share-sum-control).

| Outcome, per point of import penetration | Estimate (s.e.) |
|---|---|
| House, 2002–2010: chance that a Republican wins | $+24.08$ (12.07) points |
| House, 2002–2010: Republican share | $-1.08$ (5.98) points; our 95 percent interval $-12.8$ to 10.6 |
| House, 2002–2010: turnout | $+5.27$ (1.94) points |
| President, 3,107 counties: Republican share, change since 2000, to 2008 | $+1.59$ (0.85) points |
| The same, to 2016 | $+1.71$ (0.90) points |

- **Scale:** a district at the 75th percentile of exposure became 11.8 points likelier to elect a Republican than one at the 25th.
- **How share and chance can part:** the authors' breakdown, itself imprecise, has Republicans gaining in competitive seats and losing in safe ones ([share against win probability](#share-against-win-probability)).
- **[Punishment or realignment](#punishment-or-realignment):** the two presidential rows give $a=1.65$ and $p=0.06$, nearly all shift. A hint only: two elections, each with $t$ near 1.9, sharing their counties, their starting year and one shock.

**Critique and reply.**

- *Yi Che and coauthors* (2022; abstract only) use the 2000 change in US trade policy toward China. Exposed areas moved toward *Democrats*, relative to the 1990s, a gain that fades after 2010.
- *James Feigenbaum and Andrew Hall* (2015; abstract only): exposed members vote for more protection, with no effect on which party held the seat, 1990–2010.
- *Reply:* the 2020 authors find no Republican House gains before 2010 either, and call their own small fall in the share broadly in line with Che's. **Only the presidential signs conflict.** There they answer that the years and the specification differ. They call their evidence "strong though not definitive".

**Studies that score the *incumbent*** do find punishment (abstracts only). Layoffs caused by foreign competition cost the president's party more votes than other layoffs did (Yotam Margalit, 2011). Rising imports go with a lower vote for it (Bradford Jensen and coauthors, 2017).

**The crux.** Do voters follow the loss itself, or whichever party stands for protection at that election, as Che and coauthors read it?

**What would move it.** The same shock where the parties' positions on trade were reversed, and the same voters followed under presidents of both parties.

- **Trap:** quoting a figure from this table without naming its outcome ([six vote outcomes](#six-vote-outcomes)).
- **Trap:** the units are places. The result does not say who in them changed.

*Lessons:* [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Rightward or polarized

**One tilt to the right, or the two sides moving apart? The US trade study reports both, on different outcomes** ([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md); [the study](#trade-shocks-and-votes)).

| Claim | Outcome that supports it |
|---|---|
| Rightward | the chance of a Republican win in the House; the Republican share for president |
| Polarized | who the winners were: conservative Republicans gained, mostly at the expense of moderate Democrats, and where minorities were the majority, liberal Democrats gained |

- **The lesson's summary:** polarization with a rightward tilt, not one shift.
- **"Polarized" here** means places or winners moving apart. [6.3](lessons/06-03-measuring-polarization.md) measures parties and voters, and separates [divergence](#party-divergence) from [sorting](#partisan-sorting).
- **Trap:** quoting either half as "what trade did to politics".

*Lessons:* [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md), [6.3](lessons/06-03-measuring-polarization.md)

### European far-right disagreement

**Two studies with one instrument. In *levels*, regions hit harder by Chinese imports gave the far right more votes; in *changes*, the short-run gain is not detectable. What the first result shows is disputed** ([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)).

**The finding.** Italo Colantone and Piero Stanig (*American Journal of Political Science*, 2018; numbers from the working paper). Districts within a country and election, 15 countries, 1988–2007, with Chinese imports to the United States as the instrument.

- *Assumption:* harder-hit districts would have *voted* alike. The outcome is the level of the vote.
- *Estimate:* radical-right share up 0.132 (0.051), **as a proportion**, per 1,000 euros of imports per worker over two years.

**The re-examination.** Annika Backes and Steffen Müller (*European Journal of Political Economy*, 2024; numbers from the discussion paper), 493 region-elections, 1997–2007.

| Outcome, points per 1,000 euros per worker | Estimate (s.e.) |
|---|---|
| This election's far-right share | 3.7 (1.2) |
| The *previous* election's, which the shock cannot have moved | 3.4 (1.2) |
| The *change* between them | 0.2 (0.5); our 95 percent interval $-0.8$ to 1.2 |
| Change, far-left parties | 0.8 (0.3) |
| Change, populist parties | 1.4 (0.6); 0.3 (1.0) without the 21 that followed extreme shocks, which the authors count as informative |

- **Their reading:** hard-hit regions already voted further right, so a comparison of [levels](#votes-in-levels-or-changes) reads an old difference. In the long run, regions hit harder in 2000–2007 did move toward populists and, less, toward the far right.
- **An earlier answer** from the first authors: they had let regions with different industries, skills and immigrant shares follow separate paths, and the estimate held, 0.093 to 0.196 in nine versions. None of the nine holds past votes fixed.
- **The two shocks compared:** per standard deviation, 1.0 point in the 2024 levels version against 1.7 in the 2018 study.

**The crux.** Were the hard-hit regions already voting that way?

**What would move it.** The 2018 districts re-examined in changes. An effect that survived would embarrass the critics, who could still point to the previous election; none would embarrass the original reading, whose authors can point to their nine versions.

- **Trap:** the two studies print different units, a proportion in 2018 and percentage points in 2024. Convert before comparing.
- **Trap:** a high far-right vote after a shock is not yet a *rise*. Ask for the previous election.

*Lessons:* [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)

### Austerity and votes

**British districts where welfare cuts after 2010 bit harder gave UKIP (the UK Independence Party) larger gains** ([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)). Thiemo Fetzer, "Did Austerity Cause Brexit?" (*American Economic Review*, 2019; numbers from the accepted manuscript).

- **Compares:** districts before and after the cuts, by how much each lost per working-age adult: a [difference-in-differences](../econometrics/reference.md#difference-in-differences) in dose.
- **Identifying assumption:** without the cuts, UKIP's share would have changed alike in both. No divergence beforehand in local elections.
- **Estimate,** local elections: $+0.014$ (0.003) points of UKIP share per pound lost per adult, or $+6.46$ points at the average cut.
- **Beyond places:** individuals followed over time moved the same way.
- **An extrapolation, not an estimate:** that Leave would have lost the 2016 referendum without the cuts. It is his step from UKIP votes to Leave votes.
- **Trap:** a rise in UKIP's vote is not a vote for Leave. A party's share and a referendum are [two outcomes](#six-vote-outcomes).
- **Trap:** what the cuts did to the whole country at once is not in this comparison.

*Lessons:* [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)

### Unemployment and populist votes

**European regions where unemployment rose more gave populist parties more votes. For the far right alone the answer depends on the specification** ([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)). Yann Algan, Sergei Guriev, Elias Papaioannou and Evgenia Passari, "The European Trust Crisis and the Rise of Populism" (*Brookings Papers on Economic Activity*, 2017).

- **Compares:** each of 209 European regions with itself, 2000–2017. The instrument for unemployment is construction's share of the regional economy *before* the crisis.
- **Identifying assumption:** regions with more construction before the crisis would otherwise have changed their votes like the rest.

| Points of the vote per point of unemployment | Estimate (s.e.) |
|---|---|
| Populist parties | $+2.05$ (0.53) |
| Far-right parties | $+0.82$ (0.58) |
| Far-right, with separate period effects for groups of countries | $+1.79$ (0.83) |

- **Trap:** populist, far-right and far-left rows do not add up. The categories overlap.
- **Trap:** do not rank these against the [trade estimates](#trade-shocks-and-votes). The units differ.

*Lessons:* [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)

### Migration and the unit of analysis

**People passing through a town, people housed in it, and a region's immigrant share are three different treatments, and their estimates have different signs** ([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md); all read in abstract only, without standard errors).

| Treatment and place | What happened |
|---|---|
| *Passing through,* Upper Austria, 2015 (Andreas Steinmayr, 2021) | far-right share up about 1.5 points |
| *Hosted,* Upper Austria, 2015 (the same study) | far-right share down about 4 points |
| *Assigned* almost at random to Danish municipalities (Christian Dustmann and coauthors, 2019) | anti-immigration parties gained where more were sent, except in the largest cities, where if anything they lost |
| *Immigrant share* of British regions, 2016 (Colantone and Stanig, "Global Competition and Brexit", 2018) | total immigration did not go with more support for Leave; immigration from the newer EU members did |

- **Ask first** which treatment, in which kind of place, on [which outcome](#six-vote-outcomes).
- **Trap:** quoting any one row as "the effect of refugees" or "the effect of immigration".

*Lessons:* [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)

**Module 6 · Measurement at scale, and the credibility of the literature (lessons 6.1–6.5)**

### Language models against crowd workers

**In 2023 a commercial language model agreed with trained annotators more often than paid crowd workers did, by about 25 points on average** ([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)). Fabrizio Gilardi, Meysam Alizadeh and Maël Kubli (*PNAS*, 2023; arXiv version read).

- **Compares:** labels from one model (gpt-3.5-turbo, spring 2023), given the instructions written for research assistants, with labels from crowd workers, on 6,183 English tweets and news articles in four sets.
- **Assumption, in words:** where two trained annotators agree, they are right.
- **Estimates** (no standard errors in the text):

| Agreement between | Percent |
|---|---|
| the model and the trained annotators, on whether a text is relevant, set by set | 70, 81, 83, 59 |
| two runs of the model | 91 (97 at a less random setting) |
| two trained annotators | 79 |
| two crowd workers | 56 |

- **Critique:** the trained annotators are the yardstick, so the model cannot be shown to beat them. Texts on which they split were left out of the accuracy score. The 91 and 97 show [consistency](#prompt-stability), not accuracy.
- **Reply:** the claim is against crowd workers, whom the field already used, and there texts, instructions and yardstick were the same.
- **Whom it is about:** one model, in one spring, on English texts of these kinds.
- **Trap:** "it beats experts."

*Lessons:* [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)

### How accurate is accurate enough

**Is there an accuracy above which a cheap label may be used as if it were the truth?** ([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)).

| Position | Says | Leans on |
|---|---|---|
| A threshold can do | about 70 percent may be enough for some lower-stakes or aggregate work | Ziems and co-authors (2023), as Egami and co-authors quote them; not read here |
| No figure will do | accuracy does not show whether mistakes follow the groups compared, and even equal ones spoil the size | Naoki Egami, Musashi Hinck, Brandon Stewart and Hanying Wei (*NeurIPS*, 2023; arXiv version read) |

**The simulation behind the second.**

- **Compares:** a regression on imperfect labels with the same regression on true ones, 5,000 documents.
- **Finding:** with labels 90 percent accurate, intervals meant to cover the truth 95 percent of the time covered it 40 percent of the time.
- **What did it:** each label was flipped with probability .10 *whatever the document*. So these were [equal mistakes](#label-error-in-regression): a narrow interval around a shrunken number.
- **Remedy:** the [hand-coded correction](#hand-coded-correction) extended to regressions restored valid intervals. *Assumption:* every document had a known, nonzero chance of being hand-coded.
- **Critique:** the 40 belongs to one invented design; it is no law.
- **Reply:** the finding is the remedy, and it held on 18 real data sets.

**What would move it:** error rates from random hand-coded samples *within each group*.

- If they usually proved small and equal, the strict side would look fussy, though it could answer that only hand codes showed it.
- If they often differ, the threshold fails, except perhaps for rough description.

**What no sample settles:** where experts split on a concept, whose reading the label should match ([construct validity](#construct-validity)).

- **Trap:** saying that mistakes unrelated to the groups are harmless. The sign is then safe, the size is not.

*Lessons:* [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)

### British manifestos of 1997 by their words

**Scored from the words of the 1992 manifestos, the 1997 manifestos put Labour to the right of the Liberal Democrats on economic policy, as a separate set of experts did** ([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)). Laver, Benoit and Garry (*American Political Science Review*, 2003; article read, Table 2).

- **Compares:** the words of three manifestos of 1997 with those of the same parties' 1992 manifestos, placed by experts: Labour 5.35, Liberal Democrats 8.21, Conservatives 17.21 (higher is further right). The method is [reference-text scaling](#reference-text-scaling).
- **Assumption, in words:** the words mean in 1997 what they meant in 1992.

| 1997 | Raw score | Rescaled (standard error) | Experts, 1997 |
|---|---|---|---|
| Liberal Democrats | 10.22 | 5.00 (0.36) | 5.77 |
| Labour | 10.40 | 9.17 (0.35) | 10.30 |
| Conservatives | 10.74 | 17.18 (0.33) | 15.05 |

- **What the raw column shows:** [bunching](#raw-score-bunching). The references span 12 points, the new texts half a point.
- **Critique:** where rescaled texts land depends on which are scored together (Martin and Vanberg 2008), and the method states no model of how words are produced (Lowe 2008).
- **Reply:** the order survives any stretch, and it matches experts who had never seen the scores.
- **What matches less well:** the spacing. Words put Labour a third of the way from the Liberal Democrats to the Conservatives, experts half (the lesson's arithmetic).
- **Trap:** "Labour moved right by 3.8 points." That subtracts an expert's score from a word score.

*Lessons:* [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)

### Readers or owners of newspapers

**US newspapers' language follows their readers' politics much more closely than it follows their owners** ([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)). Matthew Gentzkow and Jesse Shapiro, "What Drives Media Slant?" (*Econometrica*, 2010; article read). The measure is the [media slant index](#media-slant-index).

- **Compares:** 433 US daily newspapers in 2005 (74 percent of circulation in 2001): papers in more and less Republican markets, and papers with one owner in different markets.
- **Identifying assumption, in words:** papers did not make their markets' politics.

| Slant on the market's Republican vote share (Table III) | Coefficient (standard error) | Papers |
|---|---|---|
| least squares | 0.146 (0.015) | 429 |
| among papers with the same owner | 0.160 (0.019) | 429 |
| church attendance as [instrument](../econometrics/reference.md#instrumental-variable) | 0.161 (0.061) | 421 |

*In words:* ten points more Republican goes with slant higher by about 0.015.

| Share of the variance in slant within states (Table IV) | Percent (standard error) |
|---|---|
| readers' politics | 22 (4.1) |
| owners | 4 (4.6) |

The two differ significantly. The 95 percent interval for owners runs up to 13 (the lesson's arithmetic).

- **The instrument is valid** if churchgoing touches slant in no way but through politics.
- **Critique:** about 63 percent of the variation in measured slant is noise, by the authors' own benchmark, and slant is relative language, not accuracy.
- **Reply:** noise in the outcome blurs the fit, not the slope, and shrinks both shares alike.
- **What it answers:** [`political-economy` 1.4](../political-economy/lessons/01-04-persuasion-and-the-media.md) left open whether [slant](../political-economy/reference.md#media-slant) follows readers or owners. For US dailies in 2005 these estimates put readers well ahead.
- **The crux:** do papers write like their readers because readers buy what they agree with, or because years of reading made them agree? Comparing markets cannot say; the case leans on the instrument.
- **What would move it:**
  - Markets whose politics shift for reasons outside the news. If their papers do not follow, that embarrasses the reader-led account, which can reply that papers adjust slowly.
  - Papers that change owner in an unchanged market. If slant follows the owner, that embarrasses it too, though owners choose what to buy.
- **The other direction,** from media to votes, is [4.5](lessons/04-05-media-and-persuasion.md)'s ([persuasion rate](#persuasion-rate)).
- **Trap:** "owners never matter." It is one country, one kind of paper, one year.

*Lessons:* [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)

### Did views spread or sort

**The gap between the two US parties' voters has grown. Whether that is polarization, when the overall spread has barely moved, is disputed** ([6.3](lessons/06-03-measuring-polarization.md)).

| | Seth Hill and Chris Tausanovitch (*Journal of Politics*, 2015; authors' manuscript read) | Alan Abramowitz and Kyle Saunders (*Journal of Politics*, 2008; as reported by Iyengar, Sood and Lelkes 2012) |
|---|---|---|
| Stress | the overall spread | the gap between the parties |
| Compare | the US public across surveys, 1956–2012, everyone on one scale, with each person's uncertainty carried along | ideological self-placements of *non-activist* Democrats and Republicans, 1972–2004 |
| Assume | a question repeated years later still means the same thing | – |
| Find | the standard deviation in 2012 is about 5 percent above its all-years value, and not distinguishable from 1956 (the 95 percent intervals overlap widely); the share of variance between party groups, independents included, rose from under 10 percent to nearly 40 | the average distance nearly doubled |

- **For senators,** by the first study's method, the spread rose by 35 percent from the 1960s and the between-party share passes 90. Each senator is held at one position, so that rise is replacement by construction. Compare changes within each series, never levels across them.
- **Critique of the first:** surveys allow few very extreme answers, so a stretch at the ends could be missed. The authors say so, check the tails and find little.
- **Critique of the second:** a doubled gap is just what [sorting](#partisan-sorting) alone produces.
- **The reply open to it:** however the camps formed, a voter now faces two that disagree on more at once, and that changes politics. Both sets of numbers can be right.
- **The crux:** is sorting polarization? Both sides accept that party and views line up better and that the gap grew. Morris Fiorina, Samuel Abrams and Jeremy Pope (*Culture War?*, 2005) say that this does not deserve the word.
- **What would move it, on the facts:** the same people followed for years, showing whether views or labels moved first; or a scale with room at the ends, where a stretch would embarrass whoever says that views have not spread.
- **On the word:** nothing empirical. Either usage can be kept with every number here, if you say which.
- **Trap:** "polarization is a myth" and "Americans are more extreme than ever" both fail without a stated sense.

*Lessons:* [6.3](lessons/06-03-measuring-polarization.md)

### Party thermometer trends

**US partisans rated their own party 24 degrees above the other in 1980 and 51 above it in 2020; one tabulation puts nearly all of the rise in colder ratings of the other side** ([6.3](lessons/06-03-measuring-polarization.md)). The measure is the [feeling thermometer](#feeling-thermometer).

**Is the rise an artefact of the survey?** Matthew Tyler and Shanto Iyengar (*American Political Science Review*, 2024; accepted version read).

- **Compares:** partisans' ratings in the American National Election Studies, degrees from 0 to 100. No standard errors in the text.
- **Assumption, in words:** changes in the survey itself did not make the rise. They test who answers, what was asked just before, and the move online.
- **Finding:** the rise is 27.1 degrees as recorded and 18.9 held to face-to-face interviews (2020 imputed). So the move online made some of it, not most.
- **At exactly zero** for the other party: 8 percent of partisans in 2000, 40 percent in 2020.

**Which rating moved?** From one university's tabulation of the same survey (a secondary source):

| | 1978 | 2024 | Change |
|---|---|---|---|
| own party | 70.7 | 70.1 | −0.6 |
| other party | 48.0 | 20.6 | −27.4 |
| gap (our subtraction) | 22.7 | 49.5 | +26.8 |

**Elsewhere.** Levi Boxell, Matthew Gentzkow and Jesse Shapiro (*Review of Economics and Statistics*, 2024; authors' version read) fit a straight line for each of 12 countries over four decades.

| Points per decade | Slope | 95 percent interval |
|---|---|---|
| United States | 5.6 | 3.7 to 7.5 |
| Switzerland (six surveys) | 5.1 | −2.4 to 12.6 |
| Germany | −3.7 | −4.3 to −3.1 |

Six of the twelve fell.

- **Critique:** a line hides turns. Fitted from 2000 on, it rises in ten of the twelve. And people asked about "the other party" think of its politicians more than its voters (Druckman and Levendusky 2019).
- **Reply:** [choices](#behavioral-partisanship) show a similar pattern.
- **Trap:** the Swiss interval is wide enough to hold both zero and the US figure. It shows neither a rise nor a match.
- **Trap:** feelings are not views. This says nothing about [divergence](#party-divergence).

*Lessons:* [6.3](lessons/06-03-measuring-polarization.md)

### Residential and media segregation

**Who lives near whom, and who reads the same news: facts about contact, not about views or feelings** ([6.3](lessons/06-03-measuring-polarization.md)).

| Question | Finding | Source |
|---|---|---|
| Do Americans who move sort by party? | they land nearer their own side, but about five times too weakly to sustain the map | Gregory Martin and Steven Webster (*Political Science Research and Methods*, 2020; abstract only) |
| Do people read only their own side online? | online news audiences were far less segregated than neighbours, co-workers and family | Matthew Gentzkow and Jesse Shapiro (*Quarterly Journal of Economics*, 2011; abstract only) |

- **Compares:** movers' politics with those of the places they move to; the segregation of online news audiences with that of people's personal contacts.
- **What neither shows:** that views spread, sorted or cooled. Those are [other claims](#party-divergence).
- **Trap:** the second finding describes the years before 2011.

*Lessons:* [6.3](lessons/06-03-measuring-polarization.md)

### A file drawer opened

**In a programme that listed every survey experiment it ran, strong results were published about three times as often as null ones** ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)). Annie Franco, Neil Malhotra and Gabor Simonovits, "Unlocking the file drawer" (*Science*, 2014; abstract and summaries read).

- **Compares:** published with unpublished among 221 survey experiments fielded through one US programme, 2002–2012, by how clearly results supported the hypotheses.
- **Assumption, in words:** strong and null studies were otherwise equally publishable. All had passed the same review before anyone saw a result.

| Results | Published | Never written up |
|---|---|---|
| strong | 56 of 91 (62 percent) | 4 percent |
| null | 10 of 48 (21 percent) | nearly 65 percent |

The gap is 41 points (standard error 8, the lesson's arithmetic). The other 82 studies were "mixed".

- **What it locates:** most of the loss came at the author's desk.
- **Critique:** one programme, one kind of experiment, and somebody had to sort the results.
- **Reply:** other methods guess at the missing studies; this one counts them.
- **Since then:** Philip Moniz, James Druckman and Jeremy Freese (*PNAS*, 2025; abstract only) find that in the programme's later projects nulls still go unwritten, but substantially less often. Do not report the first without the second.
- **What it does to an average** is the [significance filter](#significance-filter). The idea is [file drawer](#file-drawer).

*Lessons:* [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)

### Underpowered literature

**A field whose typical test would usually miss the effect that its own literature reports** ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)).

**Political science.** Vincent Arel-Bundock and co-authors (*Journal of Politics*, 2026; figures from the 2022 version).

- **Compares:** the precision of each of 16,649 tests, from 351 meta-analyses, with the average effect in its own literature, precise studies counting most.
- **Assumption, in words:** that average is the true effect behind every test in it.

| Finding | Figure |
|---|---|
| median power | about 10 percent |
| tests that reach the customary 80 percent | one in ten |
| significant results with the opposite sign to the average | 15 percent |
| exaggeration of the rest, at the median | 3.0 times |

- **Next to theory:** at 10 percent power the expected exaggeration is 3.7 times ([Type M error](#type-m-and-type-s-error)).
- **Critique:** effects vary within a literature, and an author may reasonably have been after a larger one.
- **Reply:** multiply every average by five, and a third of the tests still fall short of 50 percent power. And if a [filter](#significance-filter) inflated the averages, true power is lower still.

**Economics.** By a similar method the median is 18 percent or less, over 159 literatures (John Ioannidis, T. D. Stanley and Hristos Doucouliagos, *Economic Journal*, 2017; abstract only).

- **Close elections** are few, which is why the course's signature design is exposed ([bunching in published RD studies](#bunching-in-published-rd-studies)).
- **Trap:** low power is not a share of false findings.
- **Trap:** ranking the two fields by these figures.

*Lessons:* [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)

### Robustness and replication rates 2026

**Two large re-tests, both in *Nature* in April 2026, each with its own question, unit and rule** ([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)).

| | Same data | New data |
|---|---|---|
| Authors | Abel Brodeur, Derek Mikola, Nikolai Cook and co-authors (accepted manuscript read) | Andrew Tyner, Anna Lou Abatayo and co-authors (article read) |
| Sample | 110 recent articles from leading economics and political science journals that require data and code | 274 claims from 164 social and behavioural science papers, 2009–2018 |
| [Kind](#kinds-of-replication) | reproduce; robust | replicate, on fresh data or existing data that the originals had not used |
| **Unit** | 2,695 *re-analyses* of significant estimates, most on the authors' own data | *claims* |
| Rule | still significant, same sign | significant in the original direction |
| **Rate** | over 85 percent of claims reproduce; 72 percent of re-analyses pass | 151 claims, 55 percent (95 percent interval 49 to 61) |
| More detail | passing after a new outcome 45 percent (96 re-analyses), a new sample 64 (966), new controls 78 (973) | median effect, as a correlation, .10 against .25 in the originals; thirteen rules give 29 to 75 percent |

- **Assumption in both, in words:** the re-test asked the original question.
- **Critique of the first:** it sampled journals that demand code, so others may do worse, as its authors say.
- **Critique of the second:** it tried only positive findings, so some decline was to be expected.
- **How large the second's repeats were:** at the median, 99.6 percent power to detect the *original* size. What that implies for inflated originals is worked under [replication power after filtering](#replication-power-after-filtering), with 4.61 in place of 2.80.
- **What the two rates measure,** and what they do not, is the question of Boss 6(e). Start from the unit and the rule.
- **Trap:** "72 percent of papers replicate." The unit is a re-analysis, mostly of the same data.
- **Trap:** ranking or averaging the two rates.

*Lessons:* [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

### Evidence on plans and registered reports

**What has been measured about commitments made in advance: how far papers follow their plans, and how their results compare with others** ([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)).

| Study | Compares | Finds |
|---|---|---|
| Katherine Casey, Rachel Glennerster and Edward Miguel (*Quarterly Journal of Economics*, 2012; abstract only) | planned outcomes with outcomes picked afterwards, in their own Sierra Leone trial | picked outcomes would have supported two opposite stories, both wrong |
| George Ofosu and Daniel Posner (*Perspectives on Politics*, 2023; article read) | 195 plans of 2011–2016 with the 93 papers that followed | 61 percent reported every main hypothesis they had registered; 18 percent added new ones, and 82 percent of *those* did not say so |
| Abel Brodeur, Nikolai Cook, Jonathan Hartley and Anthony Heyes (*Journal of Political Economy Microeconomics*, 2024; abstract only) | 15,992 test statistics from trials in 15 economics journals, 2018–2021, by registration and by plan | registration alone goes with no less sign of searching; registration with a full plan goes with less |
| Anne Scheel, Mitchell Schijen and Daniël Lakens (*Advances in Methods and Practices in Psychological Science*, 2021; abstract only) | first hypotheses in 152 ordinary psychology articles and 71 registered reports | supported in 96 percent and in 44 percent |

- **Assumption, in words:** authors who write full plans, or choose the registered format, are otherwise like those who do not.
- **Critique:** they chose to.
- **Reply, for the third study:** both kinds of author chose to register, so that much is held fixed.
- **For the fourth:** the authors pick the format, so 96 against 44 is a contrast, not an effect.
- **The commitments themselves:** [study registry](#study-registry), [pre-analysis plan](#pre-analysis-plan), [registered report](#registered-report).
- **Trap:** reading 82 percent as a share of all papers. It is a share of the 18 percent that added hypotheses.

*Lessons:* [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)

## Numbers and formulas

Two kinds of row. First, closed forms that the lessons derive, each with its symbols and the assumption that carries it; second, figures as the lessons state them, with unit, sample or period, and the version read. A number in brackets after an estimate is its standard error, unless the row says it is an interval. Letters are reused from lesson to lesson, so read the definition in the row and not the letter: $a, b, c, d, e, g, h$, $k, m, n, p, q, r, s, w$, $A, C, D, E, N, S, T, V, W$, $\beta, \delta, \eta, \theta, \lambda$, $\mu, \pi, \rho, \sigma, \tau$ all change meaning. In particular $p$ is a share or a chance in most lessons, a p-value where the row says so, and the punishment term in 5.6. "Worked" marks a number from an invented example. "Course's derivation" marks algebra of the course's own.

**Module 1 · From a model to an estimate (lessons 1.1–1.4)**

*Formulas*

| Quantity | Definition or formula | Value, as of | Source | Lessons |
|---|---|---|---|---|
| Raw gap, split | $E[Y\mid D{=}1] - E[Y\mid D{=}0] = \text{ATT} + \big(E[Y(0)\mid D{=}1] - E[Y(0)\mid D{=}0]\big)$; $Y(1), Y(0)$ are the outcomes with and without the treatment, ATT the average effect on the treated | the second bracket is selection: zero on average only if treatment is unrelated to $Y(0)$. Worked: $5 = 2 + 3$ | [selection bias](../econometrics/reference.md#selection-bias); worked in the lesson | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| Trial under interference | $Y_i = y_0 + \tau D_i + \theta\,(\text{share of the other } n-1 \text{ members treated})$, with $k$ of $n$ group members treated at random. Trial: $\tau - \dfrac{\theta}{n-1}$. Everyone against no one: $\tau + \theta$ | $\tau$ is the own effect, $\theta$ the spillover. Assumes spillovers that are linear and stay inside known groups. With $\tau = 2$, $\theta = -3$, $n = 4$: $+3$ against $-1$ | course's derivation | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| Protection for Sale, in testable form | $\dfrac{t}{1+t}\,e = c_1 z + c_2 I z$, $\ c_1 = \dfrac{-\alpha_L}{a + \alpha_L}$, $\ c_2 = \dfrac{1}{a + \alpha_L}$; back out $\alpha_L = -c_1/c_2$, $\ a = (1 + c_1)/c_2$ | $t$ tariff, $e$ import-demand elasticity, $z$ domestic output over imports, $I = 1$ if organized, $\alpha_L$ share of people in organized industries, $a$ weight on welfare. The model demands $c_1 < 0 < c_2$ and $c_1 + c_2 > 0$ | from [the tariff formula](../political-economy/reference.md#grossman-helpman-tariff) | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| Short coefficient | $\beta + \delta\pi$: the coefficient with $W$ included, plus $W$'s effect on the outcome ($\delta$) times the slope of $W$ on the treatment ($\pi$) | the sign of $\delta\pi$ is the last column of 1.2's table of who chose. Linear model | [omitted-variable bias](../econometrics/reference.md#omitted-variable-bias) | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| Control for income, three ways | reform $D$, income before $W_0$ (slope $\pi$ on $D$), income today $W_0 + mD$, outcome $\beta D + \delta W + u$; total effect $T = \beta + \delta m$. No control: $T + \delta\pi$. Income today: $\beta$. Income before: $T$ | the last needs $W_0$ to be the only confounder and well measured; the middle one, that earlier income matters only through today's and that nothing unseen moves both today's income and $Y$ | course's derivation | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| Bracketing | $T$ lies between the first two coefficients of the row above iff $m\pi \ge 0$ (for $\delta \ne 0$) | reformers already richer and reform enriching: the truth is in between. Poorer reformers and reform enriching: both miss on the same side | course's derivation | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| Log points into percent | $100\,(e^{b} - 1)$ for a coefficient $b$ on a logged outcome | $b = 0.52$ is about 68 percent, an association | arithmetic | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| Reliability, and pure noise in the only regressor | $X = X^* + v$; $\lambda = \dfrac{\mathrm{Var}(X^*)}{\mathrm{Var}(X)}$; the slope becomes $\lambda\beta$ | classical error: $v$ unrelated to the truth, the other regressors and the outcome's own error. Variances 4 and 1: $\lambda = 0.8$, so 1.5 shows as 1.2 | [classical measurement error](../econometrics/reference.md#classical-measurement-error) | [1.3](lessons/01-03-measurement-before-identification.md) |
| Yes/no outcome, same error rates in both groups | the gap is multiplied by $1 - e_0 - e_1$; $e_0$ is the share of true noes recorded as yes, $e_1$ of true yeses recorded as no | 0.52 and 0.009 turn a gap of 20 points into 9.42 | course's derivation | [1.3](lessons/01-03-measurement-before-identification.md) |
| Yes/no outcome, different error rates | with no false denials, reported gap $= (p_1 - p_0)(1 - e_0^{B}) + (1 - p_1)(e_0^{A} - e_0^{B})$; $p_1, p_0$ are the true shares in groups A and B, $e_0^{A}, e_0^{B}$ their false-claim rates | the gap can shrink, grow, appear or reverse. Worked: $18 + 8 = 26$ for a true 20 | course's worked form | [1.3](lessons/01-03-measurement-before-identification.md) |
| Bias left by a noisy control | $s = \dfrac{1 - \lambda}{1 - \lambda\rho^2} \ge 1 - \lambda$; $\lambda$ is the control's reliability, $\rho$ the correlation of the true confounder with the treatment. The bias left is $s\,\delta\pi$, and the control's own coefficient is $\delta(1 - s)$ | one confounder, classical error, a linear model. $\lambda = 0.8$, $\rho^2 = 0.5$: one third stays, not one fifth | course's derivation, by [Frisch-Waugh-Lovell](../econometrics/reference.md#frisch-waugh-lovell-theorem) | [1.3](lessons/01-03-measurement-before-identification.md) |
| Error that moves with the outcome | $\dfrac{\beta S + g}{S + V}$; $S$ is the variance of the truth, $V$ of the error $v$, $g = \mathrm{Cov}(v, \varepsilon)$ with the outcome's own error $\varepsilon$ | no guaranteed size or sign: it reverses once $g < -\beta S$ (for $\beta > 0$). Dividing by the reliability does not mend it | course's derivation | [1.3](lessons/01-03-measurement-before-identification.md) |
| Chance of a yes vote | $\Pr(\text{yes}) = \Phi\big(b\,(x_i - c)\big)$, $\ c = \dfrac{o_y + o_n}{2}$, $\ b = \dfrac{2(o_y - o_n)}{\sigma}$ | $x_i$ the member's position, $o_y, o_n$ where yes and no lead, $\sigma$ the spread of the difference of the two shocks, $\Phi$ the standard normal distribution function. Assumes squared-distance loss and normal shocks | the spatial model with noise | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| What a scale cannot say | $x \to p + qx$, $c \to p + qc$, $b \to b/q$ leaves every probability unchanged, for any $p$ and any $q \ne 0$ | origin, unit and direction are chosen. Without shocks the votes give an order only, up to its mirror image | standard; proved in the lesson | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| Discipline against distance | a constant push $s$ on every vote gives $\Phi\big(b\,(x_i \pm s - c)\big)$ | the same as undisciplined parties $2s$ further apart. Pressure must vary, or be absent somewhere, to be seen | course's worked form | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |

*Figures*

| Quantity | Definition or formula | Value, as of | Source | Lessons |
|---|---|---|---|---|
| US turnout, 5 November 2024 | ballots counted over a stated denominator | 156,766,239 ballots: 64.3 percent of eligible voters, 59.2 percent of residents aged 18 and over | UF Election Lab, file v0.4, some states estimated | [1.3](lessons/01-03-measurement-before-identification.md) |
| V-Dem version 16 | expert-coded democracy indices, re-estimated at each release | released March 2026, data to the end of 2025 | V-Dem; it warns against comparing versions | [1.3](lessons/01-03-measurement-before-identification.md) |
| Reported against validated turnout, 2008 | survey answers beside official records, 26,181 respondents | 84.3 percent reported, 68.5 validated, 61.6 among eligible voters; 52.0 percent of validated nonvoters and 99.1 of validated voters claimed a vote (no standard errors printed) | Ansolabehere and Hersh (2012), Table 1 | [1.3](lessons/01-03-measurement-before-identification.md) |
| The same, 2016 | matched by a probability model; then reviewed by hand | ANES ($N$ = 3,649) 65.0 (1.0), then 59.8 (1.0); CCES ($N$ = 52,899) 55.7 (0.4), then 50.3 (0.4); actual 57.6 or 58.8, by source | Enamorado and Imai (2019), Table 4 | [1.3](lessons/01-03-measurement-before-identification.md) |
| False claims among matched nonvoters, 2016 | share of nonvoters found in the file who claim a vote | 31 to 44 percent, by survey and method | Enamorado and Imai (2019), Table 6 | [1.3](lessons/01-03-measurement-before-identification.md) |
| Party gap in the House | mean first-dimension DW-NOMINATE of Republicans minus that of Democrats, on a scale from $-1$ to 1 | 0.565 in 1971–72, 0.912 in 2025–26 (Congress still sitting); no standard error. One score per career, so the rise is replacement of members by construction | computed from Voteview's member file of 22 December 2026 | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md), [6.3](lessons/06-03-measuring-polarization.md) |
| Parties' share of polarization in House voting | structural estimate, from whip counts taken before the vote | about 40 percent, 1977–1986; the abstract gives no standard error | Canen, Kendall and Trebbi (2020), abstract | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| Protection for Sale, US industries, 1983 | $c_1$ and $c_2$ as in the row above, 107 industries | $-0.0093$ (0.0040) and 0.0106 (0.0053), so $\alpha_L \approx 0.88$, $a \approx 93$; the working paper's abstract has $a$ at 50 to 88 | Goldberg and Maggi (1999), as reprinted by Imai, Katayama and Krishna (2009) | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| Property protection and income | log GDP per head in 1995 on protection against expropriation, 1985–95 (0 to 10), 64 former colonies, least squares | 0.52 (0.06); 0.41 (0.06) with latitude and continent held fixed | Acemoglu, Johnson and Robinson (2001), Table 2 | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |

**Module 2 · Close elections and the regression-discontinuity design (lessons 2.1–2.5)**

*Formulas*

| Quantity | Definition or formula | Value, as of | Source | Lessons |
|---|---|---|---|---|
| RD jump | $\hat\tau = \hat a_+ - \hat a_-$: the heights at zero of the lines $a_- + b_- M$ (races with $-h \le M < 0$) and $a_+ + b_+ M$ (races with $0 < M \le h$) | $M$ is the party's margin, $h$ the bandwidth. Estimates $E[Y(1) - Y(0)\mid M = 0]$ if average potential results are continuous at zero. Worked: $52 - 45.25 = 6.75$ points | [regression discontinuity](../econometrics/reference.md#regression-discontinuity) | [2.1](lessons/02-01-the-close-election-rd.md) |
| Keeping only those who ran again | $\tau_{\text{steady}} + \dfrac{s_1 - s_0}{s_1}\,(p_{\text{drawn}} - p_{\text{steady}})$; $s_1, s_0$ are the shares who run again after a win and after a loss, the $p$'s success rates after a win | assumes that nobody runs *only* after losing. Worked: a true $-0.04$ shows as $+0.10$ | course's derivation | [2.1](lessons/02-01-the-close-election-rd.md) |
| Bounds for those who run either way | of $W$ wins by winners who ran again, those of the *steady* number at most the number of steady candidates and at least $W$ minus the number drawn in | worked: 63 wins, 60 steady, 30 drawn in, so the success rate after a win is 0.55 to 1 and the effect $-0.05$ to $+0.40$ | course's worked form | [2.1](lessons/02-01-the-close-election-rd.md) |
| Jump with a personal and a party part | $2w + 2rg$; $w$ is what the label adds to the share, $g$ what the sitting member adds, $r$ the chance that the member runs again | both sides of zero have their own incumbent next time, hence the 2. Two parties; races where members may not run ($r = 0$) give $w$ alone, if $w$ is the same there | course's worked form of a point in Erikson and Titiunik (2015) | [2.1](lessons/02-01-the-close-election-rd.md) |
| Exact split test | $p = 2\Pr\!\big(\text{Bin}(n, \tfrac12) \ge k\big)$ for $k > n/2$ of $n$ close races won | each race equally likely to fall on either side, independently. 41 of 64: exact 0.033, plain normal 0.024 | course's worked form; [density test](../econometrics/reference.md#mccrary-density-test) | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| One-way sorting: the count | $\dfrac{\text{wins}}{\text{losses}} = \dfrac{1 + x}{1 - x}$ with $x = sa$, so $x = \dfrac{R - 1}{R + 1}$ from an observed ratio $R$ | $s$ is the share of strong races on each side, $a$ the share of strong bare losers turned into winners; nobody else moves | course's derivation | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| One-way sorting: the bias | $e\cdot\dfrac{2x(1 - s)}{1 - x^2}$; $e$ is what the trait is worth on the outcome, $x$ and $s$ as in the row above | $s = \tfrac14$, $a = \tfrac12$, $e = 0.4$: ratio $9/7$, jump in the trait $4/21$, bias $8/105 = 0.076$. Movement both ways can leave the count level | course's derivation | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [2.4](lessons/02-04-reading-an-rd-study.md) |
| Chance of a false alarm somewhere | $1 - 0.95^{m}$ for $m$ independent settings with nothing wrong | $m = 20$: 0.64. An illustration by Eggers and co-authors: two of their 20 rows are totals of others | Eggers et al. (2015) | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| Affect against elect | $\text{total} = G\,\Delta w + \text{affect}$; $G$ is the gap in scores now between the parties' bare winners, $\Delta w$ the rise in the chance of holding the seat next time | full convergence: $G = 0$. No commitment: affect $= 0$. Assumes that today's gap between the parties will hold next time | Lee, Moretti and Butler (2004) | [2.3](lessons/02-03-do-parties-matter.md) |
| Compensating differential | the jump at zero is $\tau + \kappa\,\dfrac{s\,c}{r}$, $\ s = \dfrac{r^2\sigma_Q^2}{r^2\sigma_Q^2 + \sigma_u^2}$ | the trait costs $c$ of margin and changes the outcome by $\tau$; a unit of quality earns $r$ of margin and changes the outcome by $\kappa$; $\sigma_Q, \sigma_u$ are the spreads of the quality difference and of luck, both normal around zero. More data do not remove it | course's simple version of Marshall's (2024) result | [2.3](lessons/02-03-do-parties-matter.md) |
| Penalty that explains a result by itself | set $\tau = 0$ in the row above and solve for $c = \dfrac{\hat J\, r}{\kappa\, s}$, with $\hat J$ the estimated jump | then ask whether voters plausibly hold that much against the trait. Same assumptions | course's worked form | [2.3](lessons/02-03-do-parties-matter.md) |
| Best window | bias $Bh^2$, variance $V/h$; mean squared error is least where $4B^2h^3 = V/h^2$, so $B^2h^4 = \tfrac14\cdot V/h$ | bias is half a standard error, whatever $V$ and (nonzero) $B$ are, to leading order | [bandwidth trade](../econometrics/reference.md#bandwidth-and-the-rd-bias-variance-trade); derived in the lesson | [2.4](lessons/02-04-reading-an-rd-study.md) |
| Coverage of the usual interval | $\Phi(1.96 - q) - \Phi(-1.96 - q)$, with $q$ the bias in standard errors | $q = 0.5$ at the best window: 0.921, not 0.95. Half that window: $q = 0.088$, 0.949, an interval 41 percent longer. At $\lambda$ times the best window $q = \lambda^{5/2}/2$ | course's derivation, checked by simulation | [2.4](lessons/02-04-reading-an-rd-study.md) |
| Bias built into a local line | $-0.8\,h^2/6$ when the outcome bends by $-0.3$ below zero and $0.5$ above (coefficients on the squared margin) | 0.000, $-0.001$, $-0.005$, $-0.021$ at $h$ = 0.05, 0.10, 0.20, 0.40. Margins spread evenly over the window | `econometrics` 4.7's formula | [2.4](lessons/02-04-reading-an-rd-study.md) |
| Does the narrow row differ from the wide one? | the change has a standard error of about $\sqrt{s_{\text{narrow}}^2 - s_{\text{wide}}^2}$ | if the wide fit is right; the two rows share races, so overlapping intervals are no test | logic of the [Hausman test](../econometrics/reference.md#hausman-test) | [2.4](lessons/02-04-reading-an-rd-study.md) |
| Price of a curve at the edge | the standard error at zero is multiplied by 1.5 from a line to a quadratic, by 2 to a cubic | margins spread evenly over the window | computed in the lesson | [2.4](lessons/02-04-reading-an-rd-study.md) |
| Difference in discontinuities | $\hat\tau = J_1 - J_0$: the jump after the reform minus the jump before it | assumes that the other rule's jump has not changed and that nothing else new switches there; if it changed, the estimate is off by exactly that. Worked: $-1.0 - 1.5 = -2.5$. About places that also have the other rule | Grembi, Nannicini and Troiano (2016) | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| Seat margin under D'Hondt | votes $x$ a list with $v$ votes and $k$ seats needs for one more. From new voters: $\dfrac{v + x}{k + 1} > q$, the last winning quotient. From the rival holding it with $V$ votes and $j$ seats: $\dfrac{v + x}{k + 1} > \dfrac{V - x}{j}$ | take the shortest route. Worked: 101 votes from new voters, 61 from the rival | course's worked form | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |

*Figures*

| Quantity | Definition or formula | Value, as of | Source | Lessons |
|---|---|---|---|---|
| Reelection rate, US House, 2024 | reelected, as a share of members who sought it | about 96 percent. Not an effect of office | Brookings, *Vital Statistics on Congress*, April 2026 update | [2.1](lessons/02-01-the-close-election-rd.md) |
| Close US House races | margin as a share of all votes for candidates; 435 seats | under 1 point: 6 in 2024, 11 in 2022. Under 5 points: 37 in each year | computed from the Clerk of the House's returns | [2.1](lessons/02-01-the-close-election-rd.md) |
| Party's incumbency advantage, US House, 1948–1998 | Democratic share at the next election, bare win against bare loss, 6,558 district elections | 0.077 (0.011), fourth-order curve; 0.082 (0.008), local line. Check on the previous election: 0.002 (0.011) | Lee (2008); Gelman and Imbens (2019) | [2.1](lessons/02-01-the-close-election-rd.md), [2.4](lessons/02-04-reading-an-rd-study.md) |
| Incumbency disadvantage, Brazil, 1996–2012 | chance that the party in the mayor's office wins the next race | $-0.14$ (robust interval $-0.209$ to $-0.095$; 2,645 holds and 2,378 losses) | Klašnja and Titiunik (2017) | [2.1](lessons/02-01-the-close-election-rd.md) |
| Imbalance in the US House, 1942–2008 | seat already Democratic, in races decided by under half a point | 25 of 43 bare wins against 8 of 42 bare losses: 58 against 19 percent, gap 39 points (about 10, our arithmetic) | Caughey and Sekhon (2011) | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| The wider search | does winning now "affect" who held the seat before? 20 sets of elections, 10 countries | $p$ from 0.00 to 0.07 in the US House, 1946–2010; from 0.36 to 1.00 there in 1880–1944; outside the US no test of this question below 0.05 | Eggers et al. (2015) | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| Affect and elect, US House, 1946–1995 | 0–100 ratings, 915 district-sessions, races between 48 and 52 percent | total 21.2 (1.9); gap now 47.6 (1.3); $\Delta w$ 0.48 (0.02); elect 22.8 (2.2); affect $-1.6$ (2.0) | Lee, Moretti and Butler (2004) | [2.3](lessons/02-03-do-parties-matter.md) |
| Mayor's party and spending, US cities | Democratic against Republican bare wins | log spending per head 0.028 (0.055), cities of 25,000 or more, 1950–2005, 1,993 elections; change over two years 111 dollars per head (10 to 228), cities above 75,000, 980 elections | Ferreira and Gyourko (2009); de Benedictis-Kessner and Warshaw (2016); working versions | [2.3](lessons/02-03-do-parties-matter.md) |
| Transfers where a woman barely won, Brazil, 2000 and 2004 | log discretionary federal transfers per head, 1,204 observations | 1.08 (0.27) | Brollo and Troiano (2016; 2013 version) | [2.3](lessons/02-03-do-parties-matter.md) |
| Lottery benchmark, Finland, 1996–2008 | elected next time, 0 or 1; 1,351 candidates tied for a last seat | lottery 0.004 ($-0.044$ to 0.053); local lines at two automatic windows 0.039 (0.011 to 0.068) and 0.052 (0.028 to 0.077); at half those windows 0.008 and 0.025 | Hyytinen et al. (2018) | [2.4](lessons/02-04-reading-an-rd-study.md) |
| Lottery benchmark, Colombia, 2003–2015 | elected next time; 463 tied candidates | lottery $-0.030$ ($-0.097$ to 0.037); local line 0.052 (0.034 to 0.069) | de Magalhães et al. (2025) | [2.4](lessons/02-04-reading-an-rd-study.md) |
| Published RD studies in political science, 2009–2018 | 45 studies in three journals | main results just above $t = 1.96$ against just below: 14 to 5; 22 percent of 64 analyses had 80 percent power for an effect of 0.2 standard deviations | Stommes, Aronow and Sävje (2023) | [2.4](lessons/02-04-reading-an-rd-study.md) |
| Runoff and the vote for third place, Brazil, 1996–2008 | first-round share of candidates placed third or lower, at 200,000 registered voters | 8.8 points (4.0; 175 elections), against 15.5 percent with one ballot | Fujiwara (2011) | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| Relaxed deficit limits, Italy, 1999–2004 | deficit in euros per resident at 2009 prices, difference in discontinuities at 5,000 residents | 17.5 (7.7; 2,414 town-years) or 9.5 (4.3; 5,858), by window, on a mean of 13.4 | Grembi, Nannicini and Troiano (2016) | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| Rules that share a number, Germany | 759 cases in 13 states where a policy switches at a population number | only 94 have no other policy there | Eggers, Freier, Grembi and Nannicini (2018) | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| Bunching in official counts | jump in the log density of towns at legal thresholds, pooled | France 0.238 (0.014), Italy 1.328 (0.136) | Eggers, Freier, Grembi and Nannicini (2018) | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| States that settle a tied legislative race by lot | or by a similar random method | 28 US states, page read December 2026 | National Conference of State Legislatures | [2.4](lessons/02-04-reading-an-rd-study.md) |

**Module 3 · Rules, reforms and accountability (lessons 3.1–3.6)**

*Formulas*

| Quantity | Definition or formula | Value, as of | Source | Lessons |
|---|---|---|---|---|
| Within-politician last-term effect | $\hat\tau = \dfrac1n\displaystyle\sum_{i=1}^{n}(Y_{i,\text{last}} - Y_{i,\text{first}})$; standard error: the spread of the $n$ changes over $\sqrt n$ | only politicians seen in both kinds of term count. Assumes that, apart from the missing election, each would have behaved the same in both | [first differencing](../econometrics/reference.md#first-differencing) | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| Selection and luck in re-election | last-termers against all first-termers: $\tau - \lambda\,\sigma^2_{\text{type}}/\sigma$. Each against their own first term: $\tau + \lambda\,\sigma^2_{\text{luck}}/\sigma$. Here $\lambda = \varphi(z)/\Phi(z)$ | voters keep whoever's first-term outcome is below a bar $z$ standard deviations above the mean; type is permanent, luck fresh each term, both normal, variances adding to $\sigma^2$. This $\lambda$ is not a reliability. True 0.3 shows as $-0.211$ and 0.587 | course's derivation | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| Accountability and "competence" from two contrasts | both against first-term governors who may *not* run: $a$ for a first term with an election ahead, $s + e$ (survival plus experience) for a second term without one. Inside a two-term state, second term minus first $= s + e - a$ | two effects can cancel: $-0.041 - (-0.048) = +0.007$ for log spending. A gap near zero is not "elections do nothing" | from Alt, Bueno de Mesquita and Rose (2011) | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| Difference-in-differences on a reform | $\hat\tau = (\bar Y_{1,\text{post}} - \bar Y_{1,\text{pre}}) - (\bar Y_{0,\text{post}} - \bar Y_{0,\text{pre}})$; group 1 reforms, group 0 does not | parallel trends without the reform | [difference-in-differences](../econometrics/reference.md#difference-in-differences) | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| Reform chosen because a rival is growing | $E[\hat\tau] = \tau + \beta(\Delta v_1 - \Delta v_0)$; $v$ is the rising party's strength, worth $\beta$ to $Y$ a point, $\Delta v_1, \Delta v_0$ its growth in the two groups | growth that would have come without the reform; everything else parallel. Worked: $\tfrac12(12 - 2) = 5$, all of it bias | course's derivation | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| Smallest synthetic-control p-value | $1/(J + 1)$ with $J$ countries that did not reform | fixed before any data are seen; asks whether the gap is unusual, not why the country reformed | [floors on p-values](../econometrics/reference.md#discreteness-floors-on-p-values) | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| Share of a national change that an exposure estimate accounts for | $\lvert\text{slope}\rvert \times \text{mean exposure} \div \text{national change}$ | only if places with no exposure were untouched. Chile: $0.435 \times 0.165 = 7.2$ of 23.3 points, 31 percent (19 to 42) | computed in the lesson from Baland and Robinson (2008) | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| The forbidden comparison | late adopters against early ones estimates the late adopters' effect *minus the change in the early adopters' effect* | growing effects make it too small, fading ones too large. Its weight in the two-way average is never negative | [Goodman-Bacon decomposition](../econometrics/reference.md#goodman-bacon-decomposition) | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| Two-way coefficient as weighted comparisons | weights $\tfrac15, \tfrac3{10}, \tfrac3{10}, \tfrac15$ on 2.5, 3, 2 and 0.5 give 2.1; the truth is 2.75 | three provinces, four periods, adoption in periods 2 and 4, one never; effects 2, 3, 4 after adoption. Fading effects 4, 3, 2: 3.9 against 3.25 | worked in the lesson | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| The same coefficient as weighted *effects* | $0.3(2) + 0.3(3) - 0.1(4) + 0.5(2) = 2.1$ | the negative weight falls on the early adopter's last period. The whole coefficient errs with the forbidden comparison if all groups follow one path and the calendar is not lopsided | [negative weights](../econometrics/reference.md#negative-weights-under-staggered-adoption) | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| An effect on a few, seen in an average | $m + qg$: a share $q$ is affected, its change differs by $g$ from the others', whose change is $m$ | $q = 0.03$ and $g = -2.6$ points move the total by $-0.078$ if $m = 0$. A study of the few does not identify $m$ | worked in the lesson | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| Last year's voter as this year's control | $\hat\beta = c - \dfrac a2$; $c$ is the election-year effect, $a$ that of the year after | two places, each voting once, a year apart, with place and year effects. $c = 3$, $a = -2$: 4. An indicator for "voted last year" repairs it. If last year's voters are a share $1/k$ of the comparison: $c - a/k$ | course's derivation | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| A pooled estimate over unlike groups | groups' effects weighted by their share of places, when all vote equally often | $0.75(-0.102) + 0.25(-0.917) = -0.306$: the effect in no town | computed in the lesson | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| A short cycle in annual data | $b\,\big[\min(m, 2) - \min(12 - m, 2)\big]$ for a vote at the end of month $m$ | $b$ is the extra spending in each of the two months up to the vote, taken back in the two after. Zero for $m$ from 2 to 10, $+2b$ for December | course's worked form | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| Meltzer–Richard tax | $t^* = \dfrac{\rho - 1}{2\rho - 1}$ if $\rho > 1$, else 0; $\rho = \bar y / y_v$, mean earnings of *all* adults over the decisive voter's, before any tax. Grant per head: $t(1 - t)\,\bar y$ | no response until the new decisive voter is below the mean. $\rho$ is a ratio here, not a correlation. Seven incomes with mean 9: voters from three to seven, 0 to $\tfrac14$ | [Meltzer–Richard model](../political-economy/reference.md#meltzer-richard-model) | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| Larger response where incomes are more unequal? | only if the old decisive voter stood at or above the mean | otherwise it can be smaller, since $t^*$ flattens toward $\tfrac12$: 0 to $\tfrac14$ on 30, 12, 8, 6, 4, 2, 1, but $\tfrac4{13}$ to $\tfrac25$ on 46, 5, 4, 3, 2, 2, 1 | worked in the lesson | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| Tax as the vote moves down one smooth ladder | if the richest share $v$ of adults votes, $\rho = \sqrt{2v}$, so the tax is zero until $v > \tfrac12$ and 0.23 at $v = 1$ | an invented ladder in which the adult at rank $q$ from the top earns $q^{-1/2}$, mean 2 | course's worked form | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| Who got it: a triple difference | $Y_{cst} = a_c + d_{st} + \gamma P_t b_c + \delta L_s P_t b_c + \varepsilon_{cst}$; $\delta$ is the change in the slope of $Y$ on $b_c$ in test states minus the change elsewhere | $b_c$ is the county's Black share in points, $L_s = 1$ where a literacy test fell, $P_t = 1$ after the Act. State-by-year effects $d_{st}$ absorb every state's total, so it is about shares, not the pot | Cascio and Washington's (2014) design | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| Reading that slope | $0.00429 \times 29 = 0.124$ log points, about 13 percent | a gap between gaps: how much more the difference in aid between a county at 29 percent and one with no Black residents grew in test states than elsewhere. Not 13 percent more than a like county elsewhere | computed in the lesson | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| A rule that catches bad years | units below a bar gain back $\lambda\,\sigma^2_{\text{luck}}/s$ with no effect at all; $s$ is the spread of the outcome, $\lambda$ the normal-tail ratio of 3.1 | worked: $+4.1$ and $-1.8$ give a false $+5.9$ points; with an earlier base year, 0 | from 3.1's formula | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| New voters with other tastes | the median ideal moves from 5 to $5 + \dfrac{pg}{1 + p}$; men's ideals are spread evenly over 0 to 10, women's lie $g$ higher, and women cast $p$ votes per man's vote | spending can move while relative income, the model's only statistic, does not. For $0 \le g \le 5$ | course's worked form | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |

*Figures*

| Quantity | Definition or formula | Value, as of | Source | Lessons |
|---|---|---|---|---|
| US states that limit governors' terms, 2026 | states with any limit | 37 of 50; Virginia alone allows no second term in a row | Ballotpedia, read 22 December 2026 | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| Legislators in a last permitted term, 14 US states, 1991–2016 | productivity index with standard deviation 1; 11,109 observations, 4,642 legislators | $-0.24$ (0.03); attendance $-2.70$ points (0.53) on a mean of 90.48; $-0.09$ (0.03) with seniority fixed across states; $-0.41$ (0.03) against New York and Texas | Fouirnaies and Hall (2022) | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| Governors in 14 states that changed the limit, 1950–2000 | log spending and log taxes per person, 686 state-years | accountability $-0.048$ (0.012) and $-0.039$ (0.014); "competence" $-0.041$ (0.012) and $-0.030$ (0.015) | Alt, Bueno de Mesquita and Rose (2011) | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| US governors, update to 1997 | dollars of 1982 per head, governors who cannot run again | spending $+14.80$ (6.73); taxes $-6.40$ (4.28) | Besley and Case (2003), working version | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| Proportional rule in Swiss cantons, 1890–2000 | log spending per head, 25 cantons, 23 of which switched | education $+0.207$ (0.064), welfare $+0.423$ (0.181), roads $-0.319$ (0.191); total $+0.072$ (0.056) and $+0.025$ (0.035) | Funk and Gathmann (2013), early version | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| Secret ballot, Chile, 1957 to 1965 | change in the right's share per estate worker per voter (mean 0.165), 246 municipalities | $-0.435$ (0.082); $-0.294$ (0.090) with province-by-year effects | Baland and Robinson (2008), early version | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| Voting machines, Brazil, 1998 | towns above 40,500 voters | valid ballots $+11.8$ points (1.5); health's share of state spending $+3.4$ points (0.8) on a mean of 9.9 | Fujiwara (2015) | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| US states that ask for identification at the polls | request or require it | 36: 24 a photo, 12 a photo or another document, on 3 September 2026 | National Conference of State Legislatures | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| Strict ID laws and turnout, 2008–2018 | the same voters before and after, 1.6 billion observations | all voters $-0.1$ points ($-3.0$ to 2.8); nonwhite relative to white $+1.4$ ($-0.5$ to 3.2) | Cantoni and Pons (2021), abstract | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| Registrants without a matching ID, North Carolina | turnout against others of the same voting history, race and age group; 3 percent of registrants | $-0.7$ (0.1), 2016 primary, law in force; $-2.6$ (0.1), 2016 general, and $-1.7$ (0.1), 2018 general, law suspended. Gaps, not falls | Grimmer and Yoder (2022), 2020 manuscript | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| Forty-nine panel studies re-estimated | one main estimate per article, 2017–2023 | all 49 keep their sign; insignificant at 5 percent: 1 as published, 12 re-estimated; opposite sign under some estimator in 3 of the 11 staggered studies where others could be run; 8 of 42 survive a modest drift | Chiu, Lan, Liu and Xu (2026) | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| Election-year budget balance, 1960–2001 | percent of GDP, central governments; negative is worse | all democracies $-0.352$ (0.123); new $-0.868$ (0.273); old $-0.109$ (0.135). Old democracies' revenue $-0.223$ (0.118) | Brender and Drazen (2005), working version | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| Pooled budget-cycle estimates | 1,198 estimates from 88 studies | significant and small, in the author's reading; no pooled number read | Philips (2016), abstract | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| Poor relief after the reform of 1894 | standard deviations of relief per head, 225 rural unions in England and Wales, 1885–1905 | top against bottom third of inequality 0.34 (0.079), or 0.24 (0.074) with all controls; middle third 0.35 (0.080). 6 to 9 percent of the earlier median: a gap between unions, not the reform's whole effect | Chapman (2026), 2020 working paper | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| Redistribution and the mean-to-median ratio, 1963–2019 | rich democracies, $N$ = 542 | $-43.755$, no standard error printed | Machtei, Huber and Stephens (2025) | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| Women's suffrage and budgets, 1900–1930 | log points; laws of 1869–1920 | city spending $+0.079$ (0.029); state social services $+0.206$ (0.071); total state spending $-0.057$ (0.088); children's deaths from infectious disease $-0.175$ (0.078) | Miller (2008) | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| Voting Rights Act, about 1960 to 1980 | per point of Black population, test states relative to others, 1,129 counties | log turnout 0.00458 (0.00137); log state aid per head 0.00429 (0.00176) | Cascio and Washington (2014), 2012 working paper | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |

**Module 4 · Voters, campaigns and persuasion (lessons 4.1–4.7)**

*Formulas*

| Quantity | Definition or formula | Value, as of | Source | Lessons |
|---|---|---|---|---|
| Intention to treat, and effect of contact | $\tau_{\text{ITT}} = \bar Y_{Z=1} - \bar Y_{Z=0}$, $\ \tau_c = \tau_{\text{ITT}}/c$; $Z$ is assignment, $c$ the share of the assigned who were reached. The standard error is divided by $c$ too | fair draw, effect only through contact, no interference; nobody in the control group is visited. $\tau_c$ is about people who can be reached | [Wald estimator](../econometrics/reference.md#wald-estimator) | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Contacted against the control group | $\tau_c + (1 - c)\,g$; $g$ is how much more often reachable people vote than unreachable ones when nobody visits | right only if $c = 1$ or $g = 0$. Worked: $4 + 0.75 \times 8 = 10$ | course's derivation | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Placebo design against an untouched control | the placebo is more precise when $c < \tfrac12$ | with a control group as large as the treated one and the same number of attempts; the openers of both messages must be alike. With $m$ times as many controls the threshold is $(1 + 1/m)/4$. The gap among openers is already the effect of contact | the lesson gives the case $m = 1$; the general rule follows from the same variances | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Minimum detectable effect | $\text{MDE} = 2.8 \times \text{s.e.} \approx 2.8\sqrt{\dfrac{2p(1 - p)}{n}}$; $n$ voters in each arm, $p$ the share who vote untreated | two-sided 5 percent test, power 0.8: $1.96 + 0.84 = 2.80$. Independent voters, a bell-shaped estimate. $p = 0.20$, $n = 6{,}400$: 1.98 points | [power](../prob-stat-refresher/reference.md#type-i-and-type-ii-error-power) | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| Voters needed | $n = 2p(1 - p)\left(\dfrac{2.8}{d}\right)^2$ in each arm for an effect of $d$ (as a share) | half the effect takes four times the voters, a third nine times. $p = 0.20$, $d = 0.01$: 25,088 | the row above, solved for $n$ | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| Smallest detectable effect of contact | $\text{MDE}/c$ | $c$ is the contact rate. Divide, never multiply | from $\tau_c = \tau_{\text{ITT}}/c$ | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| Design effect | variance $\times\,\big[1 + (\bar n - 1)\rho\big]$, MDE $\times$ its square root; effective sample size $n / [1 + (\bar n - 1)\rho]$ | $\bar n$ is voters per precinct, $\rho$ the share of the variation in turnout that lies between precincts (not 3.5's ratio of incomes). Equal precincts; unequal ones make it worse. $\bar n = 160$, $\rho = 0.02$: 4.18, so 1.98 becomes 4.05 points | [Moulton factor](../econometrics/reference.md#moulton-factor) | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| Pairing on past turnout | variance factor $(1 - \rho) + \bar n\rho\,(1 - R^2)$ | $R^2$ is the share of the variation *between* precincts that past turnout explains. $R^2 = \tfrac34$: 1.78 in place of 4.18, 2.64 points | course's derivation | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| Smallest p-value with $k$ matched pairs | $2/2^k$, two-sided | a coin inside each pair, every sign pattern equally likely. Five pairs cannot reach 0.05 | [randomization inference](../econometrics/reference.md#randomization-inference) | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| Power at the effect just estimated | one half, for an estimate exactly on the 5 percent line | it only restates the p-value | argued in the lesson | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| Same pair twice, when money answers news | $\beta + \dfrac{k V_x}{k^2 V_x + V_v}$; $k$ is spending per point of news, $V_x$ and $V_v$ the variances of news and of unrelated spending at each meeting | differencing removes fixed strength, not news. Too large if $k > 0$, too small if $k < 0$. The rival's spending does not change | course's derivation | [4.3](lessons/04-03-campaign-spending.md) |
| The same with both sides answering the news | each side's unit signals $\dfrac{k V_x}{2k^2 V_x + V_v}$ of good news for the challenger | both sides alike, each held fixed for the other. $k = \tfrac12$, $V_x = 4$, $V_v = 2$: signal 0.5, so equal effects of 0.5 are read as 1.0 and 0 | course's worked form | [4.3](lessons/04-03-campaign-spending.md) |
| Gain once the rival has answered | $\beta - \beta' r$; $\beta$ and $\beta'$ are what a unit of own and of rival spending is worth, $r$ the rival's extra units per own unit | not the effect with the rival held fixed. $0.5 - 0.5 \times 0.6 = 0.2$; a cap changes $r$ itself | worked in the lesson | [4.3](lessons/04-03-campaign-spending.md) |
| Recording error after differencing | a true effect is multiplied by $\dfrac{W}{W + u}$; $W$ is the variance of true spending around the candidate's own average, $u$ that of the error in each record | fresh draws at each meeting, error unrelated to everything else. To turn 2.7 into 0.30 it needs $u = 8W$ | worked in the lesson | [4.3](lessons/04-03-campaign-spending.md) |
| News relative to a prior | the guess moves to $\mu + w(x - \mu)$, $0 < w < 1$; $\mu$ is what the voter expected, $x$ the score she is told | $w$ is larger the less sure she was. Bell-shaped uncertainty and error. A mean here, not the probability $\mu$ of `political-economy` 1.4 | normal updating | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| Pooling trials | $\hat\beta = \dfrac{\sum_k \hat\beta_k/s_k^2}{\sum_k 1/s_k^2}$, $\ \text{s.e.} = \dfrac{1}{\sqrt{\sum_k 1/s_k^2}}$ | independent trials. Most precise if the effect is the same everywhere; otherwise it leans to wherever the precise trials were. $K$ equal trials: $s/\sqrt K$ | inverse-variance weights | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| Do the trials agree? | $\sum_k (\hat\beta_k - \hat\beta)^2/s_k^2$ against $K - 1$ | the average of the sum if all share one effect. Worked: 4.4 against 5 | worked in the lesson | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| Persuasion rate | $f = \dfrac{y_T - y_C}{e_T - e_C}\cdot\dfrac{1}{1 - y_0}$; $y$ is the share who act and $e$ the audience with (T) and without (C) the channel, $y_0$ the share who would act with no message | everyone reached who would not otherwise act is won over with the same probability. $y_0 = y_C - e_C \times$ the first factor; studies often put $y_C$ in its place. Worked: 0.129, or 0.132 with the shortcut | DellaVigna and Kaplan's measure, derived in the lesson | [4.5](lessons/04-05-media-and-persuasion.md) |
| The same, for the people reached | first factor over $1 -$ the share of the *audience* who would have acted anyway | listeners need not start where everyone starts: 8 points per listener is a rate of 16, 27 or 11 percent for starting shares of 50, 70 and 30 | worked in the lesson | [4.5](lessons/04-05-media-and-persuasion.md) |
| Bounds on the rate for all voters | from $\dfrac{y_T - y_C}{1 - y_C}$ to $\dfrac{\min(1,\,y_T + 1 - e_T) - \max(0,\,y_C - e_C)}{1 - \max(0,\,y_C - e_C)}$ | assumes only that the message puts nobody off. More data do not narrow it. New Haven's canvass: 4.3 to 100 percent, against a usual rate of 15.6 | Jun and Lee (2023) | [4.5](lessons/04-05-media-and-persuasion.md) |
| Direct question | reports $s(1 - \ell)$; $s$ is the true share, $\ell$ the share of those concerned who deny it | nobody confesses falsely. More interviews make the wrong number more precise | error rates of 1.3 with $e_0 \approx 0$, $e_1 = \ell$ | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| List experiment | $\hat s = \bar Y_{\text{long}} - \bar Y_{\text{short}}$, $\ \text{s.e.} = \sqrt{\dfrac{V_{\text{long}}}{n_{\text{long}}} + \dfrac{V_{\text{short}}}{n_{\text{short}}}}$; $\bar Y$, $V$, $n$ are a group's mean count, variance and size | random halves, no list design effect, no lies inside the list. Floor and ceiling effects push $\hat s$ down | Blair and Imai (2012) | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| Randomized response | $\hat s = \dfrac{\hat\lambda - r}{p}$, $\ \text{s.e.} = \dfrac1p\sqrt{\dfrac{\hat\lambda(1 - \hat\lambda)}{n}}$; $\hat\lambda$ is the share who say yes, $p$ the chance of "answer truthfully", $r$ of "say yes" | people obey the device. This $p$ is no p-value and this $\lambda$ no reliability. Mississippi: $(0.685 - 0.5)/0.5 = 37$ percent | forced-response design | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| What one yes reveals | $\Pr(\text{true}\mid\text{yes}) = \dfrac{s\,(p + r)}{\hat\lambda}$, letters as in the row above | $s = 0.20$, $p = \tfrac23$, $r = \tfrac16$, $\hat\lambda = 0.30$: 0.56. Suspicion, not proof | Bayes' rule | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| Price of the list | variance $2(V_{\text{long}} + V_{\text{short}})/N$ against at most $1/(4N)$ for a direct question asked of all $N$ | about 14 times for a typical list and a trait held by half; 45 times in the lesson's example, where only 7 percent say yes | Blair, Coppock and Moor (2020); worked in the lesson | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| Which method to use | compare $\sqrt{\text{bias}^2 + \text{variance}}$ | a precise answer to the wrong question can still be closer in a small survey | [bias-variance decomposition](../statistical-learning/reference.md#bias-variance-decomposition) | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| Impossible counts | $F_{\text{short}}(y - 1) \le F_{\text{long}}(y) \le F_{\text{short}}(y)$ for every $y$; $F(y)$ is the share answering "at most $y$" | one more item adds 0 or 1 to a count. A breach too large for chance means a list design effect. A pass proves little | Blair and Imai (2012) | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| Clientelist bargain holds | $\pi \ge \pi^* = \dfrac{c(1 - \delta)}{\delta(b - c)}$; $b$ is the benefit, $c$ the cost of voting as told, $\delta$ the weight on the next election, $\pi$ her belief that she would be found out | needs $b > c$. A field experiment pushes on one term | [clientelist exchange](../institutions-and-development/reference.md#clientelist-exchange) | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| Neighbours as controls | inside a district: $\tau_{\text{in}} - \tau_{\text{next}}$, both measured against untouched districts | if offers fall by $a$ in campaign villages and rise by $h$ next door, $-(a + h)$. Worked: $-12 = -6 - 6$, while the district as a whole did not change | course's derivation | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| Share of votes cast against share of the registered | $A/(A + B)$ against $A/(A + B + \text{stayed home})$ | the first also falls when A's own supporters stay home. Worked: 56.25 to 50.0 percent of votes, but 36 to 30 of 100 registered | worked in the lesson | [4.7](lessons/04-07-vote-buying-in-the-field.md) |

*Figures*

| Quantity | Definition or formula | Value, as of | Source | Lessons |
|---|---|---|---|---|
| Canvassing in New Haven, 1998 | points of turnout; 5,794 assigned a visit, 23,586 not | 8.7 (2.6) per person contacted, later corrected to 8.4 (2.6); 2.4 per person assigned; contact rate 27.9 percent | Gerber and Green (2000, 2005) | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Four letters in Michigan, August 2006 | points per person *sent* a letter; 180,002 households, 344,084 people; 29.7 percent voted with no letter | 1.8, 2.6, 4.9 and 8.1, each (0.3) | Gerber, Green and Larimer (2008) | [4.1](lessons/04-01-turnout-field-experiments.md), [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| Placebo canvass in Denver, 2002 | 283 openers heard the voting message, 279 a recycling one | 8.6 points (4.1); against an untouched control, 17.7 (18.2) | Nickerson (2005) | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Pooled canvassing effect | points per person contacted | 2.5 (1.8 to 3.3; 71 experiments); six European countries 0.78 ($-0.16$ to 1.71). Mail 0.16 per letter (0.08 to 0.25); social-pressure mail 2.85 (2.69 to 3.01) | Green, McGrath and Aronow (2013), at second hand; Bhatti et al. (2019) | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Closeness on a postcard, US, 2014 | closest against least close poll, 126,126 people | $+0.29$ of a point (0.25) | Gerber, Hoffman, Morgan and Raymond (2020), working version | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Closeness in a published poll, Geneva | a poll one standard deviation closer | $+0.39$ of a point the day after (0.17), about 1.2 over three days; $-0.07$ (0.18) the day before | Bursztyn et al. (2024) | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Turnout and town meetings, Benin, March 2006 | 12 villages with meetings against 33 with rallies | $+1.5$ points (5.9), $p = 0.76$; interval about $-10$ to $+13$, detectable about 16.5 (our arithmetic) | Fujiwara and Wantchekon (2013) | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| Challengers' money, US House, 1972–1990 | points of the vote per 100,000 dollars of 1990 | race against race 2.7 (0.3); same pair over time 0.30 (0.19). Incumbents: $-0.2$ (0.3) and 0.09 (0.13). 299 pairs, 633 races | Levitt (1994) | [4.3](lessons/04-03-campaign-spending.md) |
| Share of district spending and votes | log of votes over abstentions, per point | France, 1993–2017: 0.050 (0.001), or 0.019 (0.001) with the candidate fixed; Britain, 1997–2017: 0.023 (0.001), or 0.014 (0.001) | Bekkouche, Cagé and Dewitte (2022), working paper | [4.3](lessons/04-03-campaign-spending.md) |
| Price of a connection | fall in lobbyists' revenue when the senator they once worked for leaves | 24 percent | Blanes i Vidal, Draca and Fons-Rosen (2012), abstract | [4.3](lessons/04-03-campaign-spending.md) |
| Six coordinated trials | points of the vote for the incumbent; 24,007 voters, trials weighted equally | good news 0.62 ($-1.95$ to 3.19), bad news 0.36 ($-2.80$ to 3.51). Detectable about 5 points on votes, 4 on turnout, worked out afterwards | Dunning et al. (2019) | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| One of the six in official returns, Mexico, 2015 | incumbent party's share, 675 precincts | $+2.0$ points (0.4) | Arias et al. (2022), authors' version | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| One advertisement, asked at once, US | points of vote choice, 146 survey experiments | 2.27 (1.60 to 2.94) in 2018; 1.18 (0.86 to 1.51) for lower offices and 0.85 (0.69 to 1.00) for president in 2020 | Hewitt et al. (2024) | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| Fox News by entry, 1996–2000 | points of the Republican two-party share, 9,256 towns | $+0.4$ (0.15) within districts, $+0.7$ (0.14) within counties; on a corrected list $+0.36$ (0.12) and $+0.26$ (0.14). The change *before* entry depends on list and comparison. Persuasion rate 3 to 8 or 12 to 28 percent, by audience measure | DellaVigna and Kaplan (2007); Martin and Yurukoglu (2017) | [4.5](lessons/04-05-media-and-persuasion.md) |
| Fox News by channel number, 2008 | ZIP codes within a state, 17,400 | 0.152 of a point per extra minute a week (0.056 to 0.277); ten numbers lower, 0.26 of a point. The model's 6.34 removes the channel altogether | Martin and Yurukoglu (2017) | [4.5](lessons/04-05-media-and-persuasion.md) |
| Radio in Germany | points of the Nazi vote per standard deviation of signal | about $-0.7$ in September 1930, $+0.5$ in March 1933 | Adena et al. (2015), 2013 working paper | [4.5](lessons/04-05-media-and-persuasion.md) |
| Vote offers in Nicaragua, 2008 | share of registered voters offered a gift or service | direct question 2 percent, list 24 | Gonzalez-Ocantos et al. (2012), abstract | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| Four methods against a known vote, Mississippi, 2011 | average error in points, 19 counties; official "no" 65.3 percent | direct $-24.9$; list $-18.0$, a list that failed its own test; endorsement $+2.8$; randomized response $+1.5$ | Rosenfeld, Imai and Shapiro (2016) | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| Direct minus list answers | 264 pairs of questions from 92 papers | $-4$ points (1) over 196 studies where hiding is expected; vote-buying $-8$ (credible interval 3 to 13 lower; 19 studies) | Blair, Coppock and Moor (2020) | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| Share of the candidate leading in the village, Benin, 2006 | meetings against rallies, official returns | $-7.3$ points (3.2) on 66.5 percent; reported cash $-4.4$ points (2.8), not distinguishable from zero | Fujiwara and Wantchekon (2013) | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| Campaign against vote-buying, Uganda, 2016 | standard deviations; 918 parishes, 28,454 voters | reported offers $+0.04$ (0.02); support for incumbents with the whole parish treated $-0.17$ (0.10), official, and $-0.18$ (0.06), survey | Blattman, Larreguy, Marx and Reid (January 2026 version) | [4.7](lessons/04-07-vote-buying-in-the-field.md) |

**Module 5 · Corruption, institutions and economic shocks (lessons 5.1–5.6)**

*Formulas*

| Quantity | Definition or formula | Value, as of | Source | Lessons |
|---|---|---|---|---|
| Regressing on an opinion index | $\dfrac{\beta V_C + h\gamma V_G}{V_C + h^2 V_G + V_e}$ for the index $P = C + hG + e$ and $Y = \beta C + \gamma G + u$; $C$ is true corruption, $G$ what else judges notice, $h$ the halo, $V$ variances | $C$, $G$, $e$ and $u$ unrelated; $P$ runs from clean to corrupt. $h = 0$ is classical error. If $\beta = 0$ the sign is that of $h\gamma$. Worked: $+0.15$ for a true $-0.5$ | course's derivation | [5.1](lessons/05-01-measuring-corruption.md) |
| The same with $G$ held fixed | $\dfrac{\beta V_C}{V_C + V_e}$ | needs a $G$ that is known and well measured. Worked: $-0.37$, right sign, still shrunk | course's derivation | [5.1](lessons/05-01-measuring-corruption.md) |
| Missing expenditure | $\log(\text{reported cost}) - \log(\text{engineers' estimate})$ | true costs $k$ times the estimate on *every* project add $\log k$ to each gap and nothing to a difference between groups. A mean gap of 0.237 is about a fifth of reported spending | Olken (2009); worked in the lesson | [5.1](lessons/05-01-measuring-corruption.md), [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| Convictions per official | share who are corrupt $\times$ share of the corrupt who are caught | if only the guilty are convicted | worked in the lesson | [5.1](lessons/05-01-measuring-corruption.md) |
| Electoral punishment | $(\bar Y_{A=1,C=1} - \bar Y_{A=0,C=1}) - (\bar Y_{A=1,C=0} - \bar Y_{A=0,C=0})$: the coefficient on $A \times C$; $A = 1$ if released before the vote, $C = 1$ if corruption was found, $\bar Y$ the share re-elected | the date is random, the finding is not. This $C$ is a yes or no, not 5.1's level | [difference in differences](../econometrics/reference.md#difference-in-differences) with a lottery | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| Average effect of release | effect on the clean $+\ q \times$ punishment; $q$ is the share found corrupt | same $q$ in both groups. Worked: $6 + \tfrac12(-18) = -3$ | worked in the lesson | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| Support lost to a report | $k\,w\,d\,(R - m)$; $R$ is the corruption reported, $m$ what voters believed, $d$ the share who take it in, $w$ how far they move, $k$ the support lost per point of believed corruption | one shared prior. A zero has four readings, one for each factor. Worked: 30 points in a survey and 0.6 from a flier with the same $k$ | course's derivation | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| Exclusion bias | $\beta = \dfrac{\rho_1 - \eta}{\pi_1}$; $\rho_1$ is the reduced form, $\pi_1$ the first stage, $\eta$ the instrument's direct effect | linear, one instrument. The estimate is explained away when $\eta = \rho_1$ | [exclusion restriction](../econometrics/reference.md#exclusion-restriction); Conley, Hansen and Rossi (2012) add standard errors | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| Least squares over the instrument's estimate | $\hat\beta_{\text{OLS}}/\hat\beta_{\text{IV}} = \lambda$, the reliability of the treatment | *only* if classical error is the whole gap. $0.52/0.94 = 0.55$ | [classical measurement error](../econometrics/reference.md#classical-measurement-error) | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| Anderson–Rubin set | every $b$ for which $Y - bD$ is unrelated to the instrument $Z$ | valid with a weak first stage. With one instrument, an ordinary interval only if $F$, computed the same way, passes its critical value; otherwise unbounded | Anderson and Rubin (1949) | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| Cutoff that depends on $F$ | $\hat\beta \pm c(F) \times \text{s.e.}$ in place of $1.96$ | one instrument, one treatment. $c = 2.518$ at $F = 22.5$; $c = 1.96$ only from $F = 104.7$ | Lee, McCrary, Moreira and Porter (2022) | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| Pooled slope | $\hat\beta_{\text{pooled}} = w\,\hat\beta_{\text{between}} + (1 - w)\,\hat\beta_{\text{within}}$; $w$ is the share of the variation in income lying between countries | an identity. Worked: $0.8 \times 2 + 0.2 \times 0.5 = 1.7$ | [within transformation](../econometrics/reference.md#within-transformation) | [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md) |
| Long-run effect | $\dfrac{\beta}{1 - \rho}$; $\beta$ is one period's effect, $\rho$ the coefficient on last period's score | a lasting change, $\lvert\rho\rvert < 1$. This $\rho$ is no design effect's | geometric sum | [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md) |
| Persistence lost in a short panel | about $\dfrac{1 + \rho}{T}$; $T$ is the number of periods | unit effects; shrinks with more periods, not more units. $\rho = 0.70$, $T = 7$: 0.24, or 0.28 by the full formula | Nickell (1981) | [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md) |
| Shift-share exposure | $B_r = \sum_k s_{rk}\,g_k$; $s_{rk}$ is industry $k$'s share of place $r$'s workers before the shock, $g_k$ the national shock per worker | needs exogenous shares *or* many exogenous shocks | Autor, Dorn and Hanson (2013) use the same sum, arranged by industry | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| Incomplete shares | $B_r = S_r \times$ (average shock among $r$'s covered industries), $S_r = \sum_k s_{rk} < 1$ | hold $S_r$ fixed, or an industrial place looks exposed for being industrial. Worked: 1.59 of a gap of 1.69 | Borusyak, Hull and Jaravel (2022) | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| Punishment and realignment | $a = \tfrac12(E_{\text{out}} + E_{\text{in}})$, $\ p = \tfrac12(E_{\text{out}} - E_{\text{in}})$; $E$ is the effect on party A's share when A is out of office or in | both forces equally strong whoever governs. This $p$ is no probability. Worked: $-1$ and $+5$ give $a = 2$, $p = 3$ | the course's own split | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |

*Figures*

| Quantity | Definition or formula | Value, as of | Source | Lessons |
|---|---|---|---|---|
| Corruption Perceptions Index 2025 | 0 (highly corrupt) to 100 (very clean); 182 countries, at least three of 13 sources each | Mexico 27 (90 percent interval 24.6 to 29.4), Nigeria 26 (23.6 to 28.4) | Transparency International, 10 February 2026 | [5.1](lessons/05-01-measuring-corruption.md) |
| Villagers' answers and missing spending, Indonesia | chance of any answer but "none" per unit of the log gap; 3,226 respondents | 0.109 (0.042); 0.128 (0.044) with half of each road's samples as the instrument | Olken (2009) | [5.1](lessons/05-01-measuring-corruption.md) |
| Uganda's school grant | share of one per-pupil grant that reached the average school | 23.9 percent in 1995, 81.8 in 2001. With against without access to a newspaper: 13.8 points more gained (7.13) | Reinikka and Svensson, 2004 working paper | [5.1](lessons/05-01-measuring-corruption.md) |
| The same in money | shillings missing from the grant | about 6 billion in 1995 and 7 billion in 2001, a fall of 12 percent after inflation | Hubbard (2007) | [5.1](lessons/05-01-measuring-corruption.md) |
| Release of an audit before the vote, Brazil, 2004 | points of the chance of re-election; 373 towns | average $-3.6$ (5.3). Per extra violation: $-3.8$ (3.5) in all towns, $-7.0$ (4.1) with at most five | Ferraz and Finan (2008) | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| An audit made certain, Indonesia | log points of missing spending; the usual chance is about 4 percent | $-0.085$ (0.044), road alone, 477 villages; $-0.091$ (0.043) with ancillary works, 538. A further $-0.306$ (0.176) where the village head faced an election within two years | Olken (2007), 2005 working paper | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| Mayors who can run again, Brazil | resources misappropriated | 27 percent less than by mayors who cannot | Ferraz and Finan (2011), abstract | [3.1](lessons/03-01-term-limits-and-accountability-tested.md), [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| Corruption news in surveys and in the field | votes for a mayor or candidate | Pernambuco, 2016: 44 points lost in a vignette, almost exactly zero after a flier. Meta-analysis: about 32 points and zero | Boas, Hidalgo and Melo (2019); Incerti (2020), abstract | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| Settler mortality | log income per point of protection, 0 to 10; 64 former colonies | instrument 0.94 (0.16); least squares 0.52 (0.06); first stage $-0.61$ (0.13) | Acemoglu, Johnson and Robinson (2001) | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| The same, our arithmetic | authors' rates taken as given | reduced form $-0.57$ (0.08); $F$ 23, or 12.5 clustered by the 36 distinct rates; Anderson–Rubin set 0.67 to 1.87; cutoff adjusted for $F$, 0.54 to 1.34 | recomputed from the 2001 appendix | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| Instrument against least squares in political science | 70 designs re-estimated | larger in 97 percent, by a median factor of 3.4 | Lal, Lockhart, Xu and Zu (2024) | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| Income and democracy, last score included | score from 0 to 1 per log point of income, five-year steps, 1960–2000 | across countries 0.072 (0.010); within countries 0.010 (0.035) | Acemoglu, Johnson, Robinson and Yared (2008), Table 2 | [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md) |
| Income and democracy, last score left out | the same; never compare with the row above | across 0.233 (0.013); within 0.044 (0.051); savings as instrument $-0.035$ (0.094); trading partners' income $-0.213$ (0.150), beside a within slope of 0.038 (0.045) | same, Tables 5 and 6 | [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md) |
| China shock and factory jobs | points of the *working-age population* per 1,000 dollars per worker per decade; 722 US zones, 1990–2007 | $-0.596$ (0.099), by state; least squares $-0.171$ (0.028) | Autor, Dorn and Hanson (2013) | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| The same with the share sum held fixed | its slope differing by decade; errors across industries | $-0.267$ (0.099); within ten broad sectors $-0.310$ (0.134) | Borusyak, Hull and Jaravel (2022), 2020 version | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| How many shocks? | effective number, by industry and decade | 192, or 58 with related industries grouped. By shares, five of 397 industries carry about half the weight | Borusyak, Hull and Jaravel; Goldsmith-Pinkham, Sorkin and Swift (2020), working paper | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| Made-up shocks | how often a 5 percent test clustered by state rejects when the true effect is zero | 38.1 percent (employment rate), 44.8 (manufacturing employment). The $-0.596$ keeps an interval clear of zero | Adão, Kolesár and Morales (2019), arXiv version | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| Imports and US elections | points per percentage point of import penetration | US House, 2002–2010: chance of a Republican win $+24.08$ (12.07), Republican share $-1.08$ (5.98), turnout $+5.27$ (1.94). President: $+1.59$ (0.85) to 2008, $+1.71$ (0.90) to 2016 | Autor, Dorn, Hanson and Majlesi (2020) | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| Imports and the radical right, 15 European countries | share as a *proportion*, per 1,000 euros per worker, 1988–2007 | 0.132 (0.051), in levels | Colantone and Stanig (2018), working paper | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| The same question in levels and in changes | points per 1,000 euros per worker; 1997–2007 | this election 3.7 (1.2), the *previous* one 3.4 (1.2), the change 0.2 (0.5) | Backes and Müller (2024), discussion paper | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| Unemployment and populists, 209 European regions | points per point of unemployment, 2000–2017 | populist share $+2.05$ (0.53); far-right share $+0.82$ (0.58) | Algan, Guriev, Papaioannou and Passari (2017) | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| Welfare cuts and UKIP | points per pound per adult, local elections | $+0.014$ (0.003); $+6.46$ at the average cut | Fetzer (2019), accepted manuscript | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| Refugees in Upper Austria, 2015 | points of the far-right share | passing through about $+1.5$; hosted about $-4$ | Steinmayr (2021), abstract | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |

**Module 6 · Measurement at scale, and the credibility of the literature (lessons 6.1–6.5)**

*Formulas*

| Quantity | Definition or formula | Value, as of | Source | Lessons |
|---|---|---|---|---|
| Tf-idf weight | count $\times \ln(N/N_w)$; $N$ is documents, $N_w$ those with the word | one variant of several. A word in every document gets 0 | standard weighting | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| Labelled share | $q = e_0 + (1 - e_0 - e_1)\,p$; $p$ is the true share, $e_0$ the false-alarm rate, $e_1$ the miss rate | error rates that depend only on the truth. Worked: $0.05 + 0.70 \times 0.30 = 0.26$ | as in [a yes/no variable](#misclassified-binary-variable); same letters as 1.3 | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| Difference between groups, equal error rates | $q_J - q_K = (1 - e_0 - e_1)(p_J - p_K)$ | keeps the sign if $e_0 + e_1 < 1$, shrinks the size | from the row above | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| Difference when the truth is the same | $q_J - q_K = p\,(e_{1K} - e_{1J}) + (1 - p)(e_{0J} - e_{0K})$ | made of mistakes alone. Worked: $0.40 \times 0.30 = 0.12$ | course's derivation | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| Cohen's kappa | $\kappa = \dfrac{p_o - p_e}{1 - p_e}$; $p_o$ is observed agreement, $p_e$ agreement expected by chance | two coders, chance judged from how often each says yes. Worked: $0.30/0.42 = 0.71$ | standard | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| Hand-coded correction | $\hat p = \bar M_{\text{all}} + \bar H_{\text{sample}} - \bar M_{\text{sample}}$; $M$ is the machine's label, $H$ the hand code | a random sample within each group; hand codes fit to be the standard. Right on average whatever the error rates | as in Egami and coauthors (2023) | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| Reference-text score | $R_i = \sum_r O_{ir}A_r$, $\ O_{ir} = \sum_j F_{ij}P_{rj}$; $A_r$ is a reference's position, $F_{ij}$ word $j$'s share of text $i$, $P_{rj}$ reference $r$'s rate for the word over the sum of all references' rates | an average of the references, so every text is pulled inward if words are shared. Order survives any stretch, spacing depends on it | Laver, Benoit and Garry (2003) | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| Word-frequency model | mean count $\exp(a_i + \psi_j + b_j x_i)$; $x_i$ is the text's position, $b_j$ how sharply word $j$ separates texts, $a_i$ and $\psi_j$ length and commonness | Poisson counts, words independent given position | Slapin and Proksch (2008), who write $\alpha_i, \beta_j, \omega_i$ for $a_i, b_j, x_i$ | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| What the counts cannot say | $x_i \to p + q x_i$, $\ b_j \to b_j/q$, $\ \psi_j \to \psi_j - b_j p/q$ leaves every expected count unchanged, for any $p$ and any $q \ne 0$ | origin, unit and direction are chosen, and so is the name | as in 1.4 | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| Variance between parties | $\sigma^2 = w^2 + (g/2)^2$; $\sigma$ is everyone's spread, $w^2$ the average variance inside a party, $g$ the gap between party means | two parties of equal size; with shares $p$ and $1 - p$ the last term is $p(1 - p)g^2$. Between-party share $(g/2)^2/\sigma^2$, so $g = 2\sigma\sqrt{\text{share}}$ | [law of total variance](../probability-theory/reference.md#conditional-expectation-the-working-rulebook) | [6.3](lessons/06-03-measuring-polarization.md) |
| Party overlap | $\sum_x \min(f_A(x), f_B(x))$; $f(x)$ is a party's share at position $x$ | 1 for identical parties, 0 for no overlap | definition | [6.3](lessons/06-03-measuring-polarization.md) |
| Average published estimate | $E[X \mid X > 1.96s] = \theta + s\,\dfrac{\varphi(1.96 - \theta/s)}{\Phi(\theta/s - 1.96)}$; $\theta$ is the true effect, $s$ the standard error, $\varphi$ and $\Phi$ the normal density and distribution function | only positive significant estimates appear; normal estimates. Chance of appearing $\Phi(\theta/s - 1.96)$. $\theta = 2$, $s = 2$: 4.99, chance 0.17 | [inverse Mills ratio](../econometrics/reference.md#inverse-mills-ratio) | [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| Exaggeration | average published estimate over the true effect | at $\theta/s = 0.5, 1, 2, 3$: 4.8, 2.5, 1.4, 1.1 times | the row above, divided by $\theta$ | [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| Type M and Type S at 10 percent power | a significant estimate of either sign is on average 3.7 times too large, and about 1 in 22 has the wrong sign | normal estimate, two-sided test | Gelman and Carlin (2014) for the idea; our computation | [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| Shape of the p-curve | shares of significant p-values below 0.01 and above 0.04 | 20 and 20 percent if every true effect is zero; 55 and 7 percent at a true effect of two standard errors | computed in the lesson | [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| Undoing a filter | weight each estimate by 1 over its group's *relative* chance of appearing, in numerator and denominator | publication depends on significance alone, and the chance is known from outside. Worked: 3.2 becomes 2.0 when nulls had one fifth the chance | simplest case of Andrews and Kasy (2019) | [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| Chance that a repeat succeeds | $\Phi\!\left(\dfrac{2.80}{m} - 1.96\right)$; $m$ is how many times too large the published estimate is | repeat planned for 80 percent power at the published size. $m = 1, 2, 3$: 0.80, 0.29, 0.15. A repeat powered $1 - \beta$ there puts $1.96 + z_{1-\beta}$ in place of 2.80 | from 4.2's 2.80 | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| Sample needed for a fair repeat | $m^2$ times as large | to restore 80 percent power at the true effect | standard error falls with the root of the sample | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| Do two studies differ? | $z = \dfrac{\hat\beta_1 - \hat\beta_2}{\sqrt{s_1^2 + s_2^2}}$ | independent studies, same quantity. Worked: $2.6/3.3 = 0.8$ | standard | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |

*Figures*

| Quantity | Definition or formula | Value, as of | Source | Lessons |
|---|---|---|---|---|
| A language model as annotator | percent of texts on which relevance matched trained annotators; four sets, 6,183 texts | 70, 81, 83 and 59; two runs of the model agreed 91 percent of the time, two trained annotators 79 | Gilardi, Alizadeh and Kubli (2023), one model of spring 2023 | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| What 90 percent accuracy does | share of 95 percent intervals that held the truth, in one simulated design | 40 percent | Egami, Hinck, Stewart and Wei (2023) | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| British manifestos of 1997 | economic policy, higher is further right; words rescaled (s.e.), then experts | Liberal Democrats 5.00 (0.36), 5.77; Labour 9.17 (0.35), 10.30; Conservatives 17.18 (0.33), 15.05 | Laver, Benoit and Garry (2003) | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| Newspaper slant and readers, US, 2005 | slant index per unit of the market's Republican vote share, 429 papers | 0.146 (0.015). Share of within-state variance: readers 22 percent (4.1), owners 4 (4.6) | Gentzkow and Shapiro (2010) | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| Spread and sorting of the US public | standard deviation of views; share of variance between party groups | 2012 spread about 5 percent above the all-years value; share from under 10 percent (1956) to nearly 40 (2012) | Hill and Tausanovitch (2015), manuscript | [6.3](lessons/06-03-measuring-polarization.md) |
| Party thermometers, US | own party minus the other, 0 to 100 degrees | 24 in 1980, 51 in 2020; the rise is 18.9 points if all interviews are face to face | Tyler and Iyengar (2024) | [6.3](lessons/06-03-measuring-polarization.md) |
| The same across 12 countries | points per decade, straight line over four decades | United States 5.6 (3.7 to 7.5), Switzerland 5.1 ($-2.4$ to 12.6), Germany $-3.7$ ($-4.3$ to $-3.1$); six of 12 fell | Boxell, Gentzkow and Shapiro (2024) | [6.3](lessons/06-03-measuring-polarization.md) |
| Partisanship of speech in Congress | chance of guessing the party from a minute of speech; 0.50 is guessing | 0.54 in the 1870s, 0.57 by 1990, 0.73 by 2007–09 | Gentzkow, Shapiro and Taddy (2019) | [6.3](lessons/06-03-measuring-polarization.md) |
| A file drawer, opened | share published, survey experiments of one US programme, 2002–2012 | strong results 56 of 91 (62 percent), null results 10 of 48 (21 percent) | Franco, Malhotra and Simonovits (2014); smaller gap later (Moniz, Druckman and Freese, 2025, abstract) | [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| Power in political science | median power against each literature's average effect; 16,649 tests | about 10 percent; economics 18 percent or less | Arel-Bundock and coauthors (2026; 2022 version); Ioannidis, Stanley and Doucouliagos (2017), abstract | [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| Robustness, same data | 2,695 re-analyses of significant estimates from 110 articles, most on the authors' own data | 72 percent stayed significant with the same sign; over 85 percent of claims reproduced | Brodeur, Mikola, Cook and coauthors (2026) | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| Replication, new data | 274 claims from 164 papers of 2009–2018; "new" includes existing data the originals did not use | 151 claims, 55 percent (49 to 61), significant in the original direction; median correlation 0.10 against 0.25. Median power for the original size was 99.6 percent, which puts 4.61 in place of 2.80 in the formula above. Not to be ranked against the row above | Tyner, Abatayo and coauthors (2026) | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| Papers against their plans | 93 plans that had become papers | 61 percent reported every main hypothesis registered; 18 percent added new ones, and 82 percent of *those* did not say so | Ofosu and Posner (2023) | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| Registered reports in psychology | first hypothesis supported | 44 percent of 71 registered reports, 96 percent of 152 ordinary articles; authors choose the format | Scheel, Schijen and Lakens (2021), abstract | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| AEA RCT Registry | trials registered, finished ones included | 13,331 on 22 December 2026 | the registry's home page | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |

## Timeline

Every dated event the lessons use, and the spans that their data cover (listed at the first year of the span). Publication dates are not here: see the next table.

| Date | Event | Lesson |
|---|---|---|
| 1816–2000 | The span of Scheve and Stasavage's comparison of suffrage and inheritance taxes across countries | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| 1867–1900 | The 150 English towns in which Chapman follows spending as the vote widens | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| 1869 | Wyoming Territory gives women the vote, the first of the US suffrage laws used in 3.6 | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| 1870 | The US Constitution bars race discrimination in voting | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| 1870–1940 | The state budgets in Lott and Kenny's study of women's suffrage | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| 1870s to 2007–09 | The speeches in Congress from which a listener is asked to guess the speaker's party | [6.3](lessons/06-03-measuring-polarization.md) |
| 1871–1998 | The Congresses in which Snyder and Groseclose look for party influence on close votes; they report it in nearly every one | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| 1875–2000 | The long panel of 25 countries in which income and democracy are compared in 25-year steps | [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md) |
| 1880–1944 | The earlier US House elections in Eggers and co-authors' search, where no imbalance shows | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| 1885–1905 | The poor-law records of 225 rural unions in England and Wales in Chapman's study of poor relief | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| 1890 | After violence in Ticino the Swiss federal government imposes proportional rule on the canton | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| 1890–2000 | The budgets of 25 Swiss cantons, of which 23 move to proportional rule, in Funk and Gathmann's study | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| 1894 | Reform of the English and Welsh poor-law boards: an end to extra votes for property, the property test for members, open voting and the seats of unelected magistrates | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| 1900–1930 | The state budgets in Miller's study of women's suffrage | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| 18 August 1920 | The 19th Amendment is ratified and binds the states that had not given women the vote | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| September 1930 | German election in which a stronger radio signal goes with a lower Nazi vote | [4.5](lessons/04-05-media-and-persuasion.md) |
| March 1933 | German election, the Nazis now running the radio: the sign of the signal's effect has turned | [4.5](lessons/04-05-media-and-persuasion.md) |
| 1942–2008 | The US House elections in which Caughey and Sekhon find that bare winners and bare losers already differed | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| 1946–1995 | The US House roll calls that Lee, Moretti and Butler split into *affect* and *elect* | [2.3](lessons/02-03-do-parties-matter.md) |
| 1946–2010 | The US House elections in which Eggers and co-authors reproduce the imbalance | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| 1947–1998 | The House votes on which McCarty, Poole and Rosenthal give each party its own cutpoint | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| 1948–1998 | The US House elections behind Lee's 7.7 points | [2.1](lessons/02-01-the-close-election-rd.md), [2.4](lessons/02-04-reading-an-rd-study.md) |
| 1949–1957 | Chilean elections before the ballot law, used to check for an earlier trend | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| 1950–2005 | The mayoral elections in US cities of 25,000 or more that Ferreira and Gyourko study | [2.3](lessons/02-03-do-parties-matter.md) |
| 1950–1988 | The 46 US states in Husted and Kenny's study of the end of poll taxes and literacy tests | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| 1950–2000 | The years over which 14 US states move from a one-term to a two-term limit in Alt and coauthors' sample. Besley and Case's first study covers 1950–86 | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| 1956–1968 | Presidential elections behind the turnout slopes of Cascio and Washington: flat until 1964, higher in 1968 | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| 1956–2012 | The surveys behind Hill and Tausanovitch's comparison of spread and sorting | [6.3](lessons/06-03-measuring-polarization.md) |
| 31 May 1958 | Chile brings in a single official ballot, everywhere at once | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| 1960–2001 | The election years of 68 democracies in Brender and Drazen's study of budget cycles | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| 1960–2000 | The five-year panel of up to 150 countries behind the income and democracy estimates | [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md) |
| Around 1960 to 1980 | The Southern counties in the before-and-after design on the Voting Rights Act | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| 1961 and 1965 | The first Chilean elections after the law: the link between estate workers and the right's vote is gone by 1965 | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| 1963–2019 | The rich democracies in Machtei, Huber and Stephens's test of the mean-to-median ratio | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| 23 January 1964 | The 24th Amendment is ratified: no poll tax in US federal elections | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| 1 November 1964 | Reference date of the Voting Rights Act's coverage formula | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| July 1965 | Medicaid is enacted, a rival explanation for rising welfare spending | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| 6 August 1965 | The Voting Rights Act: literacy tests suspended and federal approval of changes required in covered places | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| 24 March 1966 | *Harper v. Virginia State Board of Elections* ends poll taxes in state elections | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| 1967 | Registration of Black adults is above 50 percent in every Southern state; just before the Act it was under 8 percent in Mississippi | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| 1971–72 | 92nd US Congress: the gap between the House parties' mean scores is 0.565, and 53 Democrats score to the right of the leftmost Republican | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| 1972–1990 | The US House races, 633 of them between pairs who met more than once, in Levitt's study of campaign spending | [4.3](lessons/04-03-campaign-spending.md) |
| 1972–2004 | The gap in self-placed ideology between non-activist Democrats and Republicans nearly doubles | [6.3](lessons/06-03-measuring-polarization.md) |
| 1977–1986 | The House votes behind Canen, Kendall and Trebbi's "about 40 percent" | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| 1978–2024 | American ratings of the other party fall from 48.0 to 20.6 degrees; ratings of one's own party barely move | [6.3](lessons/06-03-measuring-polarization.md) |
| 1980 and 2020 | The two ends of the US thermometer comparison: a gap of 24 degrees, then 51 | [6.3](lessons/06-03-measuring-polarization.md) |
| 1983 | The year of the US protection data in Goldberg and Maggi's test of *Protection for Sale* | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| 1984 | Indiana's 8th district: the state's recount names the challenger; the House, counting under other rules, seats the incumbent by four votes | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| 1985–95 | The years over which protection against expropriation is averaged for 64 former colonies | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| 1988–2007 | The European elections in Colantone and Stanig's study of imports and the radical right; Backes and Müller cover 1997–2007 | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| 1990s | Peru's secret police pays a television owner about 100 times as much as a judge or a politician | [4.5](lessons/04-05-media-and-persuasion.md) |
| 1990s | The 19 OECD countries whose budget balances Alt and Lassen follow through elections | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| 1990–2010 | The US House votes in Feigenbaum and Hall's study of members from districts exposed to imports | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| 1990–2007 | The two periods over which the China shock is measured in 722 US commuting zones | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| 1990–2005 | The German manifestos used to test word-frequency scaling | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| 1991–2016 | The legislators of 14 US states in Fouirnaies and Hall's last-term comparison | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| 1992 and 1997 | The British manifestos in the first reference-text scaling: the older set places the newer | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| 1993 | The start of the count by which Italy's electoral law of 2026 is the fifth | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| 1993–2017 | French legislative elections, and from 1997 UK general elections, in Bekkouche, Cagé and Dewitte's study of spending | [4.3](lessons/04-03-campaign-spending.md) |
| 1995 | A French law bans donations from firms and other organizations to candidates; first applied in 1997 | [4.3](lessons/04-03-campaign-spending.md) |
| 1995–2001 | Uganda publishes school grants in newspapers; schooling becomes free and the grant grows at least fourfold in the same years | [5.1](lessons/05-01-measuring-corruption.md) |
| 1996–2008 | Finnish council elections whose ties for a last seat were settled by lot (Hyytinen and coauthors) | [2.4](lessons/02-04-reading-an-rd-study.md) |
| 1996–2008 | The Brazilian mayoral elections in Fujiwara's comparison at 200,000 registered voters | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| 1996–2000 | A new cable channel, Fox News, enters about a fifth of the US towns in one study | [4.5](lessons/04-05-media-and-persuasion.md) |
| 1996–2012 | The Brazilian mayoral elections in Klašnja and Titiunik's study | [2.1](lessons/02-01-the-close-election-rd.md) |
| 1996–2003 | The monthly budgets of Russia's regions in Akhmedov and Zhuravskaya's study | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| 1998 | Brazil's voting machines run short and go only to towns above 40,500 voters | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| 1998–2007 | Argentina: more government advertising in a month goes with fewer front pages on government scandals | [4.5](lessons/04-05-media-and-persuasion.md) |
| Autumn 1998 | New Haven: canvassers visit randomly chosen households before the election | [4.1](lessons/04-01-turnout-field-experiments.md) |
| 1999 | Italian municipalities come under limits on their deficits | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| December 1999 | Russia's parliamentary election, with one national channel independent of the government that only some places receive | [4.5](lessons/04-05-media-and-persuasion.md) |
| 2000 and 2004 | The Brazilian mayoral races between one woman and one man that Brollo and Troiano compare | [2.3](lessons/02-03-do-parties-matter.md) |
| 2000 | The United States changes its trade policy toward China, the shock in Che and coauthors' study | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| 2000–2017 | The elections in 209 European regions in Algan and coauthors' study of unemployment | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| 2001 | Italian municipalities below 5,000 residents are exempted from the deficit limits | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| 2001 | Benin: four parties let one village in each of eight districts get a clientelist message and another a national one | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| 11 December 2001 | China joins the World Trade Organization | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| 2002–2012 | The 221 survey experiments whose fates Franco, Malhotra and Simonovits trace | [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| 2002 | Denver: doors get either a voting message or one about recycling | [4.1](lessons/04-01-turnout-field-experiments.md) |
| 2002–2010 | The US House elections in Autor and coauthors' study of import exposure | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| 2003–2015 | Colombian local elections whose ties were settled by lot (de Magalhães and coauthors) | [2.4](lessons/02-04-reading-an-rd-study.md) |
| From 2003 | Brazil draws municipalities by lottery for federal audits and publishes the findings | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| October 2004 | Brazilian municipal elections: some audits are out before the vote, others after | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| 2005 | The year of the 433 US newspapers whose slant is measured | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| 2005 | Virginia: households drawn by lot get a free newspaper before the election for governor | [4.5](lessons/04-05-media-and-persuasion.md) |
| 2006–2014 | The survey respondents, matched to voting records, in Hajnal, Lajevardi and Nielson's study of strict photo-ID laws | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| March 2006 | Benin's presidential election: villages drawn by lot get policy meetings in place of rallies | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md), [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| August 2006 | Michigan's primary: four kinds of letter are mailed to randomly chosen households | [4.1](lessons/04-01-turnout-field-experiments.md), [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| 2008–2018 | The voter files in Cantoni and Pons's study of strict ID laws | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| 2008 | Nicaragua's municipal elections, after which 2 percent of voters admit an offer to a direct question and 24 percent through a list | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| November 2008 | US general election covered by Ansolabehere and Hersh's comparison of answers with voting records | [1.3](lessons/01-03-measurement-before-identification.md) |
| 2008 and 2016 | US presidential elections used to separate punishment from realignment, with presidents of different parties in office | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| 2009–2018 | The years of the 45 published RD studies that Stommes, Aronow and Sävje collect | [2.4](lessons/02-04-reading-an-rd-study.md) |
| 2009–2018 | The papers whose claims Tyner, Abatayo and coauthors try on new data | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| 2010 and 2014 | US elections for governor before which voters are sent polls showing the race close or not close | [4.1](lessons/04-01-turnout-field-experiments.md) |
| 2010 | US letters explain that the ballot is secret, before an election | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| After 2010 | UK welfare cuts, deeper in some districts than in others | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| 2011–2016 | The registered plans that Ofosu and Posner read | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| November 2011 | Mississippi votes on a constitutional amendment on abortion: 65.3 percent "no" in the 19 counties later used to test survey methods | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| 2012 | Wisconsin's recall election for governor: the neighbours letter does less than in Michigan | [4.1](lessons/04-01-turnout-field-experiments.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| 25 June 2013 | *Shelby County v. Holder*: the Voting Rights Act's coverage formula is held unconstitutional | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| 2014 | The French threshold for electing a council from party lists falls from 3,500 residents to 1,000 | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| October 2014 | Researchers mail 102,780 Montana voters a flyer titled as a voter guide and bearing the state seal | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| 2015 | Mexican municipal elections before which leaflets report audits of how mayors spent public money | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| May 2015 | Montana's commissioner of political practices finds sufficient evidence that the mailing should have been reported as an election expense and used the seal without permission | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| August 2015 | Brazil's audits stop being drawn only by lottery | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| 2015 | Refugees pass through some towns of Upper Austria and are housed in others | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| 2016 | North Carolina's strict photo-ID law is in force for the primary and suspended for the general election | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| February 2016 | Uganda's election, preceded by a large campaign against vote-buying | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| 2016 | The UK referendum on leaving the European Union; a party's share is not a referendum vote | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| 2016 | Municipal elections in Pernambuco, Brazil: a survey vignette and a real flier are tried on corruption news | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| November 2016 | US general election covered by Enamorado and Imai's matching of two surveys to the voter file | [1.3](lessons/01-03-measurement-before-identification.md) |
| 2017–2023 | The panel articles that Chiu, Lan, Liu and Xu collect; 49 are re-estimated | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| 2018 and 2020 | US campaigns whose advertisements are tested in Hewitt and coauthors' 146 survey experiments | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| 2018–2021 | The trials in 15 economics journals whose test statistics Brodeur and coauthors compare | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| 2020 | The American Political Science Association's principles ask researchers to weigh effects on political processes, not only on participants | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| 2021 | Uganda's presidential vote shows no trace of the 2016 campaign | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| November 2022 | US House elections: 11 of 435 races end within 1 point, 37 within 5 | [2.1](lessons/02-01-the-close-election-rd.md) |
| Spring 2023 | A commercial language model is tried against crowd workers and trained annotators | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| 5 November 2024 | US general election: 156,766,239 ballots counted | [1.3](lessons/01-03-measurement-before-identification.md) |
| November 2024 | US House elections: 6 of 435 races end within 1 point, 37 within 5; about 96 percent of the members who sought reelection win | [2.1](lessons/02-01-the-close-election-rd.md) |
| 2025–26 | 119th US Congress, still sitting: the House parties' gap is 0.912, and no Democrat scores to the right of a Republican | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| 10 February 2026 | Transparency International publishes its index for 2025, on 182 countries | [5.1](lessons/05-01-measuring-corruption.md) |
| March 2026 | V-Dem releases version 16, with data to the end of 2025 | [1.3](lessons/01-03-measurement-before-identification.md) |
| March 2026 | France drops the population threshold for list voting altogether | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| March 2026 | The *American Journal of Political Science* opens a format for short critical re-analyses by outsiders | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| April 2026 | *Nature* publishes two large re-tests, one on the same data and one on new data | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| 29 April 2026 | *Louisiana v. Callais* (6–3) reads section 2 of the Voting Rights Act more narrowly. The majority says it overruled nothing, the dissent that little of section 2 is left | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| June 2026 | *NRSC v. FEC*, on party spending coordinated with candidates | [4.3](lessons/04-03-campaign-spending.md) |
| August 2026 | The *American Journal of Political Science* revises its policy on the use of AI tools | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| 3 September 2026 | 36 US states ask voters for identification at the polls | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| 8 October 2026 | Italy's Chamber of Deputies passes the country's fifth national electoral law since 1993, by 227 to 164. No election had been held under it by December 2026 | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| December 2026 | 37 of the 50 US states limit governors' terms | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| 22 December 2026 | Date of the Voteview member file from which the party gaps are computed | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md), [6.3](lessons/06-03-measuring-polarization.md) |
| 22 December 2026 | The American Economic Association's registry lists 13,331 trials | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |

## Thinkers and works

Alphabetical by first author. The third column is the claim this course uses, paraphrased, not a summary of the work. "Abstract only" means that the lesson rests on the published abstract; a version in brackets is the one whose numbers the course quotes; "via" names the sibling lesson through which a scholar enters.

| Scholar | Work, year | Claim used here | Lessons |
|---|---|---|---|
| Abramowitz, Alan, and Kyle Saunders | "Is Polarization a Myth?", *Journal of Politics* (2008), one figure at second hand | The gap between ordinary Democrats and Republicans nearly doubled between 1972 and 2004 | [6.3](lessons/06-03-measuring-polarization.md) |
| Acemoglu, Daron, Francisco Gallego and James Robinson | "Institutions, Human Capital, and Development", *Annual Review of Economics* (2014) | With historical instruments for both, the institutions effect remains and schooling's falls to the size found among individuals | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| Acemoglu, Daron, Simon Johnson and James Robinson | "The Colonial Origins of Comparative Development", *American Economic Review* (2001) | Protection of property and income go together across 64 former colonies; the authors themselves do not read the least-squares slope as the effect | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| Acemoglu, Daron, Simon Johnson and James Robinson | Reply to Albouy, *American Economic Review* (2012) | The comment drops documented deaths and codes campaigns inconsistently; limiting extreme rates strengthens the result | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| Acemoglu, Daron, Simon Johnson, James Robinson and Pierre Yared | "Income and Democracy", *American Economic Review* (2008); a second article (2009), abstract only | The link across countries disappears within them; they read it as paths that parted long ago | [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md) |
| Acemoglu, Daron, Suresh Naidu, Pascual Restrepo and James Robinson | "Democracy Does Cause Growth", *Journal of Political Economy* (2019) | Named for the reverse question only; do not chain it with the 2008 result | [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md) |
| Adão, Rodrigo, Michal Kolesár and Eduardo Morales | "Shift-Share Designs: Theory and Inference", *Quarterly Journal of Economics* (2019; arXiv version read) | Usual errors miss what places with similar industries share | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| Adena, Maja, Ruben Enikolopov, Maria Petrova, Veronica Santarosa and Ekaterina Zhuravskaya | "Radio and the Rise of the Nazis in Prewar Germany", *Quarterly Journal of Economics* (2015; 2013 working paper read) | The effect of radio on the Nazi vote changed sign with who ran the radio | [4.5](lessons/04-05-media-and-persuasion.md) |
| Akhmedov, Akhmed, and Ekaterina Zhuravskaya | "Opportunistic Political Cycles", *Quarterly Journal of Economics* (2004), abstract only | In Russia's regions, monthly data show a short cycle around the vote, smaller with transparency; annual data would average it away | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| Albouy, David | "Do Voters Affect or Elect Policies? A New Perspective", *Electoral Studies* (2011), abstract only | Junior members vote more extremely than senior ones, so the split can understate how strength moves members | [2.3](lessons/02-03-do-parties-matter.md) |
| Albouy, David | Comment on settler mortality, *American Economic Review* (2012; abstract, with a 2006 version) | Many rates are borrowed or not comparable; the data can neither confirm nor reject the hypothesis | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| Alesina, Alberto, Stefanie Stantcheva and Edoardo Teso | "Intergenerational Mobility and Preferences for Redistribution", *American Economic Review* (2018), abstract only | Pessimistic information about mobility raises support for redistribution among left-wing respondents, not right-wing ones | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| Algan, Yann, Sergei Guriev, Elias Papaioannou and Evgenia Passari | "The European Trust Crisis and the Rise of Populism", *Brookings Papers on Economic Activity* (2017) | Regions where unemployment rose more turned more to populists | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| Alt, James, and David Lassen | "Transparency, Political Polarization, and Political Budget Cycles in OECD Countries", *American Journal of Political Science* (2006), abstract only | The balance follows elections where budgets are less transparent | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| Alt, James, Ethan Bueno de Mesquita and Shanna Rose | "Disentangling Accountability and Competence in Elections", *Journal of Politics* (2011) | An election ahead and an election survived each go with lower spending and taxes, so a plain last-term gap can hide both | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| Anderson, T. W., and Herman Rubin | test for one equation of a system, *Annals of Mathematical Statistics* (1949) | Keep every effect the data cannot rule out, however weak the first stage | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| Andrews, Isaiah, and Maximilian Kasy | "Identification of and Correction for Publication Bias", *American Economic Review* (2019) | Relative chances of publication can be estimated, and a literature corrected for them | [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| Angrist, Joshua, and Jörn-Steffen Pischke | "The Credibility Revolution in Empirical Economics", *Journal of Economic Perspectives* (2010) | Better research design was the main engine of improvement in empirical work | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| Ansolabehere, Stephen, and Eitan Hersh | "Validation", *Political Analysis* (2012) | About half of validated nonvoters in a 2008 online survey claim a vote, and they resemble voters | [1.3](lessons/01-03-measurement-before-identification.md) |
| Arceneaux, Kevin, Alan Gerber and Donald Green | "Comparing Experimental and Matching Methods", *Political Analysis* (2006), abstract only | With 60,000 people assigned calls, matching on recorded traits missed the experimental answer | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Arel-Bundock, Vincent, and coauthors | "Quantitative Political Science Research Is Greatly Underpowered", *Journal of Politics* (2026; 2022 version read) | Median power is about 10 percent against each literature's average effect | [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| Arellano, Manuel, and Stephen Bond | "Some Tests of Specification for Panel Data", *Review of Economic Studies* (1991), at second hand | Older values can serve as instruments for last period's score | [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md) |
| Arias, Eric, Horacio Larreguy, John Marshall and Pablo Querubín | "Priors Rule", *Journal of the European Economic Association* (2022; authors' version read) | The Mexican trial of the six coordinated ones, read in official returns: audit leaflets raised the incumbent party's share, less where the audit was worse than voters had expected | [4.4](lessons/04-04-information-and-persuasion-experiments.md), [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| Aronow, Peter, and Cyrus Samii | "Does Regression Produce Representative Estimates of Causal Effects?", *American Journal of Political Science* (2016) | A regression weights each unit by how much its treatment varies once the controls are accounted for | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| Ashenfelter, Orley | the dip that bears the name, via `econometrics` 4.3 | A bad last year before the treatment makes the year after look like an effect | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| Ashworth, Scott, Christopher Berry and Ethan Bueno de Mesquita | *Theory and Credibility* (2021) | Theory and research design are complements | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| Autor, David, David Dorn and Gordon Hanson | "The China Syndrome", *American Economic Review* (2013) | US zones more exposed to Chinese imports lost more manufacturing employment | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| Autor, David, David Dorn, Gordon Hanson and Kaveh Majlesi | "Importing Political Polarization?", *American Economic Review* (2020) | Exposed House districts grew likelier to elect Republicans with no detectable change in the average share | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| Avis, Eric, Claudio Ferraz and Frederico Finan | "Do Government Audits Reduce Corruption?", *Journal of Political Economy* (2018; May 2017 version read) | A past audit lowers the corruption found by a later one; the split by mechanism comes from a model, not from the lottery | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| Avis, Eric, Claudio Ferraz, Frederico Finan and Carlos Varjão | "Money and Politics", *American Economic Journal: Applied Economics* (2022), abstract only | Stricter spending limits for Brazilian mayors brought more candidates, less wealthy ones and fewer re-elections | [4.3](lessons/04-03-campaign-spending.md) |
| Backes, Annika, and Steffen Müller | "Import shocks and voting behavior in Europe revisited", *European Journal of Political Economy* (2024; discussion paper read) | In levels the far-right effect appears, for the previous election too; in changes it does not | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| Baland, Jean-Marie, and James Robinson | "Land and Power", *American Economic Review* (2008; early version read) | After Chile's official ballot the right lost most where resident estate workers were many | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| Barrie, Christopher, Elli Palaiologou and Petter Törnberg | "Prompt stability scoring for text annotation with large language models", *Political Science Research and Methods* (2026), abstract only | Stable labels are necessary, not sufficient | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| Bartik, Timothy | *Who Benefits from State and Local Economic Development Policies?* (1991) | Source of the popular name for shift-share instruments | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| Bateman, David, Joshua Clinton and John Lapinski | "A House Divided?", *American Journal of Political Science* (2017) | With the content of civil-rights votes added, today's parties are relatively less divided than commonly thought | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| Baumann, Joachim, and co-authors | "Large Language Model Hacking" (2025), preprint | The choice of model and instructions can by itself change a conclusion | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| Bekkouche, Yasmine, Julia Cagé and Edgard Dewitte | "The heterogeneous price of a vote", *Journal of Public Economics* (2022; working paper read) | Spending goes with votes in France and Britain, less so once the candidate is held fixed | [4.3](lessons/04-03-campaign-spending.md) |
| Berent, Matthew, Jon Krosnick and Arthur Lupia | "Measuring Voter Registration and Turnout in Surveys", *Public Opinion Quarterly* (2016), abstract only | Matching misses registered voters, so the apparent accuracy of validated turnout is partly an illusion | [1.3](lessons/01-03-measurement-before-identification.md) |
| Bernini, Andrea, Giovanni Facchini and Cecilia Testa | "Race, Representation, and Local Governments in the US South", *Journal of Political Economy* (2023), abstract only | In covered counties more Black officials won office, and capital spending grew faster where members were elected by district | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| Besley, Timothy, and Anne Case | "Does Electoral Accountability Affect Economic Policy Choices?", *Quarterly Journal of Economics* (1995), abstract only; update in the *Journal of Economic Literature* (2003) | Taxes and spending respond to a binding limit when a Democrat governs; their own update keeps an effect on spending only | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| Bhatti, Yosef, and co-authors | "Is Door-to-Door Canvassing Effective in Europe?", *British Journal of Political Science* (2019) | Smaller effects of canvassing in six European countries than in the United States | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Blair, Graeme, Alexander Coppock and Margaret Moor | "When to Worry about Sensitivity Bias", *American Political Science Review* (2020) | Across 264 pairs, direct answers fall short of list answers by modest amounts; many lists were too small to tell | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| Blair, Graeme, and Kosuke Imai | "Statistical Analysis of List Experiments", *Political Analysis* (2012) | The two assumptions behind a list, and a test for a list design effect | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| Blanes i Vidal, Jordi, Mirko Draca and Christian Fons-Rosen | "Revolving Door Lobbyists", *American Economic Review* (2012), abstract only | Lobbyists lose 24 percent of their revenue when the senator they worked for leaves office | [4.3](lessons/04-03-campaign-spending.md) |
| Blattman, Christopher, Horacio Larreguy, Benjamin Marx and Otis Reid | "Eat Widely, Vote Wisely", working paper (January 2026 version) | A campaign against vote-buying in Uganda left reported offers unchanged and cost incumbents support | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| Blei, David, Andrew Ng and Michael Jordan | "Latent Dirichlet Allocation", *Journal of Machine Learning Research* (2003) | The topic model: each word comes from one topic, each document mixes several | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| Blume, Lorenz, Jens Müller, Stefan Voigt and Carsten Wolf | replication of Persson and Tabellini, *Public Choice* (2009), abstract only | In up to 116 countries the presidential effects vanish almost entirely; those of electoral rules largely hold | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| Boas, Taylor, F. Daniel Hidalgo and Marcus André Melo | "Norms versus Action", *American Journal of Political Science* (2019; accepted version read) | Voters punish an imaginary mayor in a survey and not their own after a real flier | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| Bobonis, Gustavo, Luis Cámara Fuertes and Rainer Schwabe | "Monitoring Corruptible Politicians", *American Economic Review* (2016), abstract only | Audits timed before elections went with less corruption then and no lasting fall in Puerto Rico | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| Bobonis, Gustavo, Paul Gertler, Marco Gonzalez-Navarro and Simeon Nichter | "Vulnerability and Clientelism" (2022), abstract only | Household cisterns cut requests to politicians in Brazil's dry north-east | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| Bonica, Adam | "Mapping the Ideological Marketplace", *American Journal of Political Science* (2014) | Campaign contributions place candidates and donors on one scale, a check on scales from votes | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| Borusyak, Kirill, Peter Hull and Xavier Jaravel | "Quasi-Experimental Shift-Share Research Designs", *Review of Economic Studies* (2022; 2020 version read); a practical guide, *Journal of Economic Perspectives* (2025) | The design can rest on many as-good-as-random shocks, whatever the shares | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| Borusyak, Kirill, Xavier Jaravel and Jann Spiess | "Revisiting Event-Study Designs", *Review of Economic Studies* (2024) | Impute each treated unit's missing outcome from untreated data | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| Boxell, Levi, Matthew Gentzkow and Jesse Shapiro | "Cross-Country Trends in Affective Polarization", *Review of Economics and Statistics* (2024) | Of 12 countries the United States rose fastest; six fell | [6.3](lessons/06-03-measuring-polarization.md) |
| Brender, Adi, and Allan Drazen | "Political Budget Cycles in New versus Established Democracies", *Journal of Monetary Economics* (2005; working paper read) | The election-year deficit of a wide panel comes from countries in their first few elections | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| Brodeur, Abel, Derek Mikola, Nikolai Cook and coauthors | "Reproducibility and Robustness of Economics and Political Science Research", *Nature* (2026) | Most claims reproduce, and 72 percent of re-analyses of significant estimates stay significant | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| Brodeur, Abel, Nikolai Cook, Jonathan Hartley and Anthony Heyes | "Do Preregistration and Preanalysis Plans Reduce p-Hacking and Publication Bias?", *Journal of Political Economy Microeconomics* (2024), abstract only | Registration alone goes with no less sign of searching; registration with a full plan goes with less | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| Brollo, Fernanda, and Ugo Troiano | "What Happens When a Woman Wins an Election?", *Journal of Development Economics* (2016; 2013 version read) | Brazilian towns that a woman barely won get more discretionary federal transfers | [2.3](lessons/02-03-do-parties-matter.md) |
| Broockman, David, and Joshua Kalla | "Durably reducing transphobia", *Science* (2016) | One ten-minute doorstep conversation moved attitudes for at least three months | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| Broockman, David, Joshua Kalla and Sean Westwood | "Does Affective Polarization Undermine Democratic Norms or Accountability? Maybe Not", *American Journal of Political Science* (2023), abstract only | Lowering dislike in experiments did not detectably change support for democratic norms | [6.3](lessons/06-03-measuring-polarization.md) |
| Buchner, Martin, and coauthors | "Seeking Scientific Consensus" (2025), abstract only | 352 experts surveyed on Albouy's exchange show no consensus, with a slight lean to Albouy | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| Bullock, Will, Kosuke Imai and Jacob Shapiro | "Statistical Analysis of Endorsement Experiments", *Political Analysis* (2011), abstract only | It takes a model to turn an endorsement effect into a share of supporters | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| Bursztyn, Leonardo, Davide Cantoni, Patricia Funk, Felix Schönenberger and Noam Yuchtman | "Identifying the Effect of Election Closeness on Voter Turnout", *Journal of the European Economic Association* (2024) | In Geneva a closer published poll brings more postal votes within a day; across Swiss cantons, most where newspapers covered it | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Button, Patrick | replication of Lee, Moretti and Butler, *Public Finance Review* (2018), abstract only | The same results with bias-corrected estimates and data to 2012 | [2.3](lessons/02-03-do-parties-matter.md) |
| Callaway, Brantly, and Pedro Sant'Anna | "Difference-in-Differences with Multiple Time Periods", *Journal of Econometrics* (2021) | Estimate each adoption group's effect against clean controls, then average | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| Calonico, Sebastian, Matias Cattaneo and Rocío Titiunik | "Robust Nonparametric Confidence Intervals for Regression-Discontinuity Designs", *Econometrica* (2014) | Subtract an estimate of the bias, then widen the standard error because the bias was estimated | [2.4](lessons/02-04-reading-an-rd-study.md) |
| Campante, Filipe, Ruben Durante and Francesco Sobbrio | "Politics 2.0", *Journal of the European Economic Association* (2018), abstract only | Broadband lowered turnout in Italy until 2008, then the effect reversed | [4.5](lessons/04-05-media-and-persuasion.md) |
| Canen, Nathan, Chad Kendall and Francesco Trebbi | "Unbundling Polarization", *Econometrica* (2020), abstract only; later working paper (December 2020) | By whip counts and a structural model, parties account for about 40 percent of polarization in House voting, 1977–1986. The later paper's 65 percent for 2018 is another quantity | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| Cantoni, Enrico, and Vincent Pons | "Strict ID Laws Don't Stop Voters", *Quarterly Journal of Economics* (2021), abstract only | No negative effect of strict laws on registration or turnout found, overall or by group | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| Cascio, Elizabeth, and Ebonya Washington | "Valuing the Vote", *Quarterly Journal of Economics* (2014; 2012 working paper read) | Where literacy tests ended, turnout and state aid tilted toward counties with larger Black populations | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| Casey, Katherine, Rachel Glennerster and Edward Miguel | "Reshaping Institutions", *Quarterly Journal of Economics* (2012) | Without a plan, outcomes from one trial could have told two opposite and wrong stories | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| Cattaneo, Matias, Michael Jansson and Xinwei Ma | density estimators without bins, *Journal of the American Statistical Association* (2020), named only | A density test that needs no bins | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| Caughey, Devin, and Jasjeet Sekhon | "Elections and the Regression Discontinuity Design", *Political Analysis* (2011) | Bare winners and bare losers of postwar US House races already differed before the vote | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| Cervellati, Matteo, Florian Jung, Uwe Sunde and Thomas Vischer | Comment on "Income and Democracy", *American Economic Review* (2014), abstract only | The average of zero hides a negative effect in former colonies and a positive one elsewhere | [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md) |
| Chang, Jonathan, and co-authors | "Reading Tea Leaves", *Advances in Neural Information Processing Systems* (2009) | Topic models that predict better may give topics people find less meaningful | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| Chapman, Jonathan | "Gradual Franchise Extensions and Government Spending in Nineteenth-Century England", *Journal of Politics* (2024) | Town spending on public goods was highest where about half of adult men could vote | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| Chapman, Jonathan | "Democracy, Redistribution, and Inequality", *Journal of the European Economic Association* (2026; 2020 working paper read) | Poor relief rose more after 1894 in more unequal unions, which he reads as support for Meltzer and Richard | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| Che, Yi, and coauthors | "Did Trade Liberalization with China Influence US Elections?", *Journal of International Economics* (2022), abstract only | Areas exposed to the 2000 change of US policy moved toward Democrats, a gain that fades after 2010 | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| Chiu, Albert, Xingchen Lan, Ziyi Liu and Yiqing Xu | "Causal Panel Analysis under Parallel Trends", *American Political Science Review* (2026) | Re-estimated panel studies keep their signs; precision, and robustness to small violations, often do not survive | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| Chong, Alberto, Ana De La O, Dean Karlan and Leonard Wantchekon | "Does Corruption Information Inspire the Fight or Quash the Hope?", *Journal of Politics* (2015), abstract only | News of corruption in Mexico lowered turnout, and support for incumbent and challenger alike | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| Clinton, Joshua, Simon Jackman and Douglas Rivers | "The Statistical Analysis of Roll Call Data", *American Political Science Review* (2004) | Ideal points can be reported with uncertainty for every legislator | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| Colantone, Italo, and Piero Stanig | "The Trade Origins of Economic Nationalism", *American Journal of Political Science* (2018; working paper read); "Global Competition and Brexit", *American Political Science Review* (2018) | European districts hit harder by imports vote more for the radical right, and British regions more for Leave | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| Conley, Timothy, Christian Hansen and Peter Rossi | "Plausibly Exogenous", *Review of Economics and Statistics* (2012) | Inference when the instrument may have a small direct effect | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| Coppock, Alexander, Seth Hill and Lynn Vavreck | "The small effects of political advertising are small regardless of context", *Science Advances* (2020) | One advertisement moves vote choice by 0.7 of a point (0.7), which cannot be told from zero | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| Dal Bó, Ernesto, and Martín Rossi | "Term Length and the Effort of Politicians", *Review of Economic Studies* (2011), abstract only | Terms assigned by lot in Argentina's Congress: the length of a term as another lever | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| de Benedictis-Kessner, Justin, and Christopher Warshaw | "Mayoral Partisanship and Municipal Fiscal Policy", *Journal of Politics* (2016; working version read) | Democratic mayors of larger US cities spend about 6 percent more per head | [2.3](lessons/02-03-do-parties-matter.md) |
| de Chaisemartin, Clément, and Xavier D'Haultfœuille | "Two-Way Fixed Effects Estimators with Heterogeneous Treatment Effects", *American Economic Review* (2020) | Written as an average of effects, the two-way coefficient can carry negative weights | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| de la Cuesta, Brandon, and Kosuke Imai | "Misunderstandings About the Regression Discontinuity Design in the Study of Close Elections", *Annual Review of Political Science* (2016) | The design needs continuity, not a lottery in a window; tested that way, the evidence of sorting is considerably weaker | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| de Magalhães, Leandro, and coauthors | "When Can We Trust Regression Discontinuity Design Estimates from Close Elections?", *Political Analysis* (2025) | Colombian ties agree with Finland's: where the outcome bends near zero, the usual window misses the lottery | [2.4](lessons/02-04-reading-an-rd-study.md) |
| Deaton, Angus | "Instruments, Randomization, and Learning about Development", *Journal of Economic Literature* (2010) | Estimated effects without mechanisms teach little | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| Dell, Melissa | the study of a mining-labour border in Peru, via `institutions-and-development` 6.1 | With a flexible function of longitude and latitude, the consumption gap stays about as large and loses significance | [2.4](lessons/02-04-reading-an-rd-study.md) |
| DellaVigna, Stefano, and Ethan Kaplan | "The Fox News Effect", *Quarterly Journal of Economics* (2007) | Towns whose cable carried the new channel by 2000 moved 0.4 to 0.7 of a point toward the Republican candidate | [4.5](lessons/04-05-media-and-persuasion.md) |
| Denny, Matthew, and Arthur Spirling | "Text Preprocessing For Unsupervised Learning", *Political Analysis* (2018), abstract only | Choices about cleaning text can change results | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| Di Tella, Rafael, and Ignacio Franceschelli | "Government Advertising and Media Coverage of Corruption Scandals", *American Economic Journal: Applied Economics* (2011), abstract only | More government advertising goes with less front-page coverage of scandals in Argentina, a correlation | [4.5](lessons/04-05-media-and-persuasion.md) |
| Donchev, Dilyan, and Gergely Ujhelyi | "What Do Corruption Indices Measure?", *Economics and Politics* (2014), abstract only | Reported experience of bribery predicts perception indices only weakly | [5.1](lessons/05-01-measuring-corruption.md) |
| Drazen, Allan, and Marcela Eslava | "Electoral Manipulation via Voter-Friendly Spending", *Journal of Development Economics* (2010), abstract only | Before Colombian local elections targeted spending rises while other spending contracts | [3.4](lessons/03-04-political-budget-cycles-estimated.md) |
| Druckman, James, and Matthew Levendusky | "What Do We Measure When We Measure Affective Polarization?", *Public Opinion Quarterly* (2019) | Asked about the other party, people think of its politicians more than its voters | [6.3](lessons/06-03-measuring-polarization.md) |
| Dunning, Thad, and coauthors | "Voter information campaigns and political accountability", *Science Advances* (2019) | Six coordinated trials find no detectable average effect of private performance information on votes or turnout | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md), [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| Dustmann, Christian, Kristine Vasiljeva and Anna Piil Damm | "Refugee Migration and Electoral Outcomes", *Review of Economic Studies* (2019), abstract only | Refugees assigned almost at random raised anti-immigration parties in Denmark, except in the largest cities | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| Egami, Naoki, Musashi Hinck, Brandon Stewart and Hanying Wei | "Using Imperfect Surrogates for Downstream Inference", *NeurIPS* (2023) | Labels that are 90 percent accurate can ruin a later regression; a random hand-coded sample repairs it | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| Eggers, Andrew, Anthony Fowler, Jens Hainmueller, Andrew Hall and James Snyder | "On the Validity of the Regression Discontinuity Design for Estimating Electoral Effects", *American Journal of Political Science* (2015) | Of 20 sets of elections only the postwar US House shows the imbalance; they judge chance the likeliest reason | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| Eggers, Andrew, Ronny Freier, Veronica Grembi and Tommaso Nannicini | "Regression Discontinuity Designs Based on Population Thresholds", *American Journal of Political Science* (2018) | Other rules at the same number, and sorting in official counts, are common | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| Enamorado, Ted, and Kosuke Imai | "Validating Self-Reported Turnout", *Public Opinion Quarterly* (2019) | Open probabilistic matching blames mostly overreporting; hand review moves both surveys by about 5 points | [1.3](lessons/01-03-measurement-before-identification.md) |
| Enikolopov, Ruben, Maria Petrova and Ekaterina Zhuravskaya | "Media and Political Persuasion: Evidence from Russia", *American Economic Review* (2011), abstract only | Reception of the one independent national channel lowered the government party's vote in 1999 | [4.5](lessons/04-05-media-and-persuasion.md) |
| Erikson, Robert, and Rocío Titiunik | "Using Regression Discontinuity to Uncover the Personal Incumbency Advantage", *Quarterly Journal of Political Science* (2015), abstract only | The jump counts the personal part twice, since each side of the line has its own incumbent next time | [2.1](lessons/02-01-the-close-election-rd.md) |
| Erikson, Robert, and Thomas Palfrey | "Equilibria in Campaign Spending Games", *American Political Science Review* (2000), abstract only | The confounding of money and closeness should fade in races expected to be close | [4.3](lessons/04-03-campaign-spending.md) |
| Eubank, Nicholas, and Adriane Fresh | "Enfranchisement and Incarceration after the 1965 Voting Rights Act", *American Political Science Review* (2022), abstract only | Black prison admissions rose more in covered states | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| Falck, Oliver, Robert Gold and Stephan Heblich | "E-lections", *American Economic Review* (2014), abstract only | Broadband lowered turnout in Germany | [4.5](lessons/04-05-media-and-persuasion.md) |
| Feigenbaum, James, and Andrew Hall | "How Legislators Respond to Localized Economic Shocks", *Journal of Politics* (2015) | Exposed members vote for more protection; no effect on which party holds the seat | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| Ferraz, Claudio, and Frederico Finan | "Exposing Corrupt Politicians", *Quarterly Journal of Economics* (2008) | Release of audits has little average effect; what it does depends on the finding and on local radio | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| Ferraz, Claudio, and Frederico Finan | "Electoral Accountability and Corruption", *American Economic Review* (2011), abstract only | Mayors who can run again misappropriate 27 percent less than mayors who cannot | [3.1](lessons/03-01-term-limits-and-accountability-tested.md), [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| Ferreira, Fernando, and Joseph Gyourko | "Do Political Parties Matter? Evidence from U.S. Cities", *Quarterly Journal of Economics* (2009; working version read) | No detectable effect of the mayor's party on spending, which they read as convergence | [2.3](lessons/02-03-do-parties-matter.md) |
| Fetzer, Thiemo | "Did Austerity Cause Brexit?", *American Economic Review* (2019; accepted manuscript read) | UKIP gained more in British districts where welfare cuts bit harder | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| Fiorina, Morris, with Samuel Abrams and Jeremy Pope | *Culture War? The Myth of a Polarized America* (2005) | Most Americans stayed moderate, and what changed is sorting | [6.3](lessons/06-03-measuring-polarization.md) |
| Folke, Olle | "Shades of Brown and Green", *Journal of the European Economic Association* (2014), abstract only | The distance to a seat change serves as the running variable; a small party's seats move immigration and environmental policy, not taxes | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| Fouirnaies, Alexander, and Andrew Hall | "How Do Electoral Incentives Affect Legislator Behavior?", *American Political Science Review* (2022) | Legislators do less measured work in a last permitted term, with no systematic shift in positions | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| Fowler, Anthony, and Andrew Hall | "Disentangling the Personal and Partisan Incumbency Advantages", *Quarterly Journal of Political Science* (2014), abstract only | Where the member may not return, only the label is left; the partisan part cannot be told from zero | [2.1](lessons/02-01-the-close-election-rd.md) |
| Franco, Annie, Neil Malhotra and Gabor Simonovits | "Publication bias in the social sciences: Unlocking the file drawer", *Science* (2014; abstract and summary read) | In a known set of experiments nulls were published far less, mostly because authors did not write them up | [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| Fujiwara, Thomas | "A Regression Discontinuity Test of Strategic Voting and Duverger's Law", *Quarterly Journal of Political Science* (2011) | Under one ballot, voters desert candidates placed third or lower more than under a runoff | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| Fujiwara, Thomas | "Voting Technology, Political Responsiveness, and Infant Health", *Econometrica* (2015) | Voting machines cut spoiled ballots and moved state spending toward health | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| Fujiwara, Thomas, and Leonard Wantchekon | "Can Informed Public Deliberation Overcome Clientelism?", *American Economic Journal: Applied Economics* (2013) | Policy meetings in place of rallies cut the share of whichever candidate led in the village in Benin; the turnout result shows how to read a null | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md), [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| Funk, Patricia, and Christina Gathmann | "How Do Electoral Systems Affect Fiscal Policy?", *Journal of the European Economic Association* (2013; early version read) | Proportional rule moved cantonal spending toward education and welfare, with no clear change in the total | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| Galton, Francis | the problem that bears the name, via `comparative-politics` 4.5 | Cases that copy one another are not separate cases | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| Gelman, Andrew, and Gary King | "Estimating Incumbency Advantage without Bias", *American Journal of Political Science* (1990) | A different estimand: a sitting legislator against the same party's candidate for an open seat | [2.1](lessons/02-01-the-close-election-rd.md) |
| Gelman, Andrew, and Guido Imbens | "Why High-Order Polynomials Should Not Be Used in Regression Discontinuity Designs", *Journal of Business & Economic Statistics* (2019) | Global polynomials weight landslides oddly, and the estimate swings with the order | [2.1](lessons/02-01-the-close-election-rd.md), [2.4](lessons/02-04-reading-an-rd-study.md) |
| Gelman, Andrew, and John Carlin | "Beyond Power Calculations", *Perspectives on Psychological Science* (2014) | Ask how wrong a significant estimate is likely to be, in size and in sign | [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| Gentzkow, Matthew, and Jesse Shapiro | "What Drives Media Slant?", *Econometrica* (2010) | US newspapers' language follows their readers' politics much more than their owners | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| Gentzkow, Matthew, and Jesse Shapiro | "Ideological Segregation Online and Offline", *Quarterly Journal of Economics* (2011) | Audiences for online news were less segregated than neighbours, co-workers and family | [6.3](lessons/06-03-measuring-polarization.md) |
| Gentzkow, Matthew, Jesse Shapiro and Matt Taddy | "Measuring Group Differences in High-Dimensional Choices", *Econometrica* (2019) | The obvious measure of partisan speech is wrong by construction; the corrected one rises sharply after about 1990 | [6.3](lessons/06-03-measuring-polarization.md) |
| Gerber, Alan | "Estimating the Effect of Campaign Spending on Senate Election Outcomes", *American Political Science Review* (1998), abstract only | With instruments, the two sides' money is about equally productive | [4.3](lessons/04-03-campaign-spending.md) |
| Gerber, Alan, and co-authors | study of beliefs about ballot secrecy (2013), abstract only | Letters explaining the secret ballot raised turnout among registered people with no record of voting | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| Gerber, Alan, and Donald Green | "The Effects of Canvassing, Telephone Calls, and Direct Mail on Voter Turnout", *American Political Science Review* (2000); correction and reply (2005), abstract only; later review, 2014 draft | Visits raise turnout, brief calls do not; the correction changes numbers and keeps the conclusions | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Gerber, Alan, Dean Karlan and Daniel Bergan | "Does the Media Matter?", *American Economic Journal: Applied Economics* (2009) | Two free newspapers of opposite reputation moved reported votes the same way | [4.5](lessons/04-05-media-and-persuasion.md) |
| Gerber, Alan, Donald Green and Christopher Larimer | "Social Pressure and Voter Turnout", *American Political Science Review* (2008) | Turnout rises at each step of added pressure, most when neighbours' records are shown | [4.1](lessons/04-01-turnout-field-experiments.md), [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| Gerber, Alan, Mitchell Hoffman, John Morgan and Collin Raymond | "One in a Million", *American Economic Journal: Applied Economics* (2020; working versions read) | Mailed polls moved beliefs about closeness in 2010; no effect on turnout detected in 2010 or 2014 | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Gilardi, Fabrizio, Meysam Alizadeh and Maël Kubli | "ChatGPT outperforms crowd workers for text-annotation tasks", *PNAS* (2023) | A language model agreed with trained annotators more often than crowd workers did | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| Glaeser, Edward, Rafael La Porta, Florencio Lopez-de-Silanes and Andrei Shleifer | "Do Institutions Cause Growth?", *Journal of Economic Growth* (2004) | Settlers brought schooling as well as rules, and the usual scores do not measure institutions well | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| Goldberg, Pinelopi, and Giovanni Maggi | "Protection for Sale: An Empirical Investigation", *American Economic Review* (1999) | US protection in 1983 fits the model's pattern across industries, with a large implied weight on welfare | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| Goldsmith-Pinkham, Paul, Isaac Sorkin and Henry Swift | "Bartik Instruments: What, When, Why, and How", *American Economic Review* (2020; 2019 working paper read) | The local shares act as many instruments, weighted by the shocks; look at the few that carry the weight | [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) |
| Gonzalez-Ocantos, Ezequiel, and coauthors | "Vote Buying and Social Desirability Bias", *American Journal of Political Science* (2012), abstract only | 2 percent admit a vote offer when asked directly, 24 percent through a list | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| Goodman-Bacon, Andrew | "Difference-in-Differences with Variation in Treatment Timing", *Journal of Econometrics* (2021) | The two-way coefficient is a positively weighted average of two-group comparisons | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| Green, Donald, Mary McGrath and Peter Aronow | "Field Experiments and the Study of Voter Turnout", *Journal of Elections, Public Opinion and Parties* (2013), at second hand | Pools 71 canvassing experiments at 2.5 points per person contacted | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Grembi, Veronica, Tommaso Nannicini and Ugo Troiano | "Do Fiscal Rules Matter?", *American Economic Journal: Applied Economics* (2016) | Exempting small Italian towns from deficit limits raised their deficits; the difference in discontinuities removes the jump in mayors' pay | [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md) |
| Grimmer, Justin, and Brandon Stewart | "Text as Data", *Political Analysis* (2013), abstract only | Automated methods need validation for each new problem | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| Grimmer, Justin, and Jesse Yoder | "The Durable Differential Deterrent Effects of Strict Photo Identification Laws", *Political Science Research and Methods* (2022; 2020 manuscript read) | Registrants without a matching ID voted less than similar ones, even after the law was suspended | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| Grimmer, Justin, Eitan Hersh, Marc Meredith, Jonathan Mummolo and Clayton Nall | "Obstacles to Estimating Voter ID Laws' Effect on Turnout", *Journal of Politics* (2018) | The survey data behind the 2017 study support no firm conclusion, positive, negative or null | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| Hajnal, Zoltan, Nazita Lajevardi and Lindsay Nielson | "Voter Identification Laws and the Suppression of Minority Votes", *Journal of Politics* (2017) | Concludes from survey respondents matched to voting records that strict laws lower minority turnout | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| Hartman, Erin | "Equivalence Testing for Regression Discontinuity Designs", *Political Analysis* (2021), named only | Make "the jump is large" the null, so that small samples no longer pass by default | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| Hewitt, Luke, and coauthors | "How Experiments Help Campaigns Persuade Voters", *American Political Science Review* (2024) | One advertisement moves stated vote choice by 0.85 to 2.27 points, asked at once: an upper end | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| Hill, Seth, and Chris Tausanovitch | "A Disconnect in Representation?", *Journal of Politics* (2015; manuscript read) | The US public sorted by party and hardly spread out, while the Senate spread | [6.3](lessons/06-03-measuring-polarization.md) |
| Hubbard, Paul | "Putting the Power of Transparency in Context", Center for Global Development (2007) | Many reforms came at once in Uganda, and the amount diverted hardly fell | [5.1](lessons/05-01-measuring-corruption.md) |
| Husted, Thomas, and Lawrence Kenny | "The Effect of the Expansion of the Voting Franchise on the Size of Government", *Journal of Political Economy* (1997), abstract only | As poll taxes and literacy tests ended, turnout rose, most among the poor, and welfare spending with it | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| Hyytinen, Ari, and coauthors | "When Does Regression Discontinuity Design Work?", *Quantitative Economics* (2018) | Local lines at automatic windows find an advantage that Finnish lotteries for tied candidates do not show | [2.4](lessons/02-04-reading-an-rd-study.md) |
| Imai, Kosuke | "Do Get-Out-the-Vote Calls Reduce Turnout?", *American Political Science Review* (2005; manuscript read) | New Haven's recorded assignments did not look random; with matching, calls work | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Imai, Susumu, Hajime Katayama and Kala Krishna | "Protection for Sale or Surge Protection?", *European Economic Review* (2009; 2006 version read) | A simulated world without bidding returns the same signs, so passing the test does not single out the model | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| Imbens, Guido | "Better LATE Than Nothing", *Journal of Economic Literature* (2010) | A credible local answer beats none | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md) |
| Incerti, Trevor | "Corruption Information and Vote Share", *American Political Science Review* (2020), abstract only | About 32 points lost in survey experiments, zero in field experiments | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| Ioannidis, John, T. D. Stanley and Hristos Doucouliagos | "The Power of Bias in Economics Research", *Economic Journal* (2017), abstract only | Median power in economics is 18 percent or less | [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| Iyengar, Shanto, and Sean Westwood | "Fear and Loathing across Party Lines", *American Journal of Political Science* (2015) | About four in five partisans gave a scholarship to their own side's candidate | [6.3](lessons/06-03-measuring-polarization.md) |
| Iyengar, Shanto, Gaurav Sood and Yphtach Lelkes | "Affect, Not Ideology", *Public Opinion Quarterly* (2012) | Source of the figure quoted from Abramowitz and Saunders | [6.3](lessons/06-03-measuring-polarization.md) |
| Jackman, Simon, and Bradley Spahn | "Why Does the American National Election Study Overestimate Voter Turnout?", *Political Analysis* (2019), abstract only | Overreporting is the largest part, 6 points, of a 2012 gap of 13 | [1.3](lessons/01-03-measurement-before-identification.md) |
| Jacobson, Gary | "The Effects of Campaign Spending in Congressional Elections", *American Political Science Review* (1978), abstract only | Challengers' money seems to win far more votes than incumbents' | [4.3](lessons/04-03-campaign-spending.md) |
| Jensen, Bradford, Dennis Quinn and Stephen Weymouth | "Winners and Losers in International Trade", *International Organization* (2017), abstract only | Rising imports go with a lower vote for the president's party | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| Jun, Sung Jae, and Sokbae Lee | "Identifying the Effect of Persuasion", *Journal of Political Economy* (2023) | The usual rate is not in general the causal one; the data only bound it | [4.5](lessons/04-05-media-and-persuasion.md) |
| Kalla, Joshua, and David Broockman | "The Minimal Persuasive Effects of Campaign Contact in General Elections", *American Political Science Review* (2018), abstract only | The average effect of contact and advertising on candidate choice in US general elections is put at zero, with two rare exceptions | [4.4](lessons/04-04-information-and-persuasion-experiments.md) |
| Karp, Jeffrey, and David Brockington | "Social Desirability and Response Validity", *Journal of Politics* (2005), abstract only | In five countries, nonvoters may be likelier to claim a vote where voting is commoner | [1.3](lessons/01-03-measurement-before-identification.md) |
| Kaufmann, Daniel, Aart Kraay and Massimo Mastruzzi | paper on the Worldwide Governance Indicators (2010), abstract only | Comparisons stay meaningful once published margins of error are allowed for | [5.1](lessons/05-01-measuring-corruption.md) |
| Kelly, Morgan | the critique of spatial noise, via `institutions-and-development` 6.1 | Simulated noise is a placebo test for a border design | [2.4](lessons/02-04-reading-an-rd-study.md) |
| King, Gary, Jennifer Pan and Margaret Roberts | "How Censorship in China Allows Government Criticism but Silences Collective Expression", *American Political Science Review* (2013), abstract only | Posts tied to collective action were likelier to be removed; criticism of the state was not | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |
| Klašnja, Marko, and Rocío Titiunik | "The Incumbency Curse", *American Political Science Review* (2017) | Barely keeping the mayor's office lowers the party's chance next time in Brazil; weak parties and term limits are their explanation | [2.1](lessons/02-01-the-close-election-rd.md) |
| Lal, Apoorva, Mackenzie Lockhart, Yiqing Xu and Ziwen Zu | "How Much Should We Trust Instrumental Variable Estimates in Political Science?", *Political Analysis* (2024) | In 70 designs the instrument's estimate usually exceeds least squares, by a median factor of 3.4 | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| Larreguy, Horacio, John Marshall and James Snyder | "Publicising Malfeasance", *Economic Journal* (2020), abstract only | Each local media station strengthened voters' response to audits in Mexico | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| Larreguy, Horacio, John Marshall and Pablo Querubín | study of brokers in Mexico (2016), abstract only | Finer polling-station results, hence a better view of each broker, go with more votes for two large parties | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| Lauderdale, Benjamin, and Alexander Herzog | "Measuring Political Positions from Legislative Speech", *Political Analysis* (2016), abstract only | In Ireland's parliament the main line is government against opposition | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| Laver, Michael, Kenneth Benoit and John Garry | "Extracting Policy Positions from Political Texts Using Words as Data", *American Political Science Review* (2003) | Texts with known positions score words, and the words place new texts | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| Lee, David | "Randomized Experiments from Non-random Selection in U.S. House Elections", *Journal of Econometrics* (2008) | The party that barely wins a House seat does better there next time | [2.1](lessons/02-01-the-close-election-rd.md) |
| Lee, David, and Thomas Lemieux | "Regression Discontinuity Designs in Economics", *Journal of Economic Literature* (2010) | Influence over the score is harmless, exact control is not | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| Lee, David, Enrico Moretti and Matthew Butler | "Do Voters Affect or Elect Policies?", *Quarterly Journal of Economics* (2004) | A stronger party does not move its members' votes; voters choose between fixed positions | [2.3](lessons/02-03-do-parties-matter.md) |
| Lee, David, Justin McCrary, Marcelo Moreira and Jack Porter | "Valid *t*-Ratio Inference for IV", *American Economic Review* (2022) | The right cutoff for *t* depends on the first-stage *F* | [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md) |
| Levine, Ross, and David Renelt | "A Sensitivity Analysis of Cross-Country Growth Regressions", *American Economic Review* (1992), abstract only | Almost every reported relation with growth is fragile to the controls | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| Levitt, Steven | "Using Repeat Challengers to Estimate the Effect of Campaign Spending", *Journal of Political Economy* (1994) | With the pair of candidates fixed, money's effect is small for challengers and incumbents alike | [4.3](lessons/04-03-campaign-spending.md) |
| List, John, and Daniel Sturm | "How Elections Matter", *Quarterly Journal of Economics* (2006) | Last-term effects on environmental spending have opposite signs in different states, which an average hides | [3.1](lessons/03-01-term-limits-and-accountability-tested.md) |
| Lott, John, and Lawrence Kenny | "Did Women's Suffrage Change the Size and Scope of Government?", *Journal of Political Economy* (1999), abstract only | State spending and revenue rose with suffrage and went on rising as more women voted | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| Lowe, Will | "Understanding Wordscores", *Political Analysis* (2008) | Reference-text scoring states no model of how words arise; it works where it approximates one | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| Machtei, Itay, Evelyne Huber and John Stephens | test of theories of redistribution, *Journal of European Social Policy* (2025) | Redistribution is lower where the mean is further above the median, higher with unions and left government | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| Margalit, Yotam | "Costly Jobs", *American Political Science Review* (2011), abstract only | Layoffs caused by foreign competition cost the president's party more votes than others | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| Marshall, John | "Can Close Election Regression Discontinuity Designs Identify Effects of Winning Politician Characteristics?", *American Journal of Political Science* (2024), abstract only | Such races bundle the trait with every compensating differential | [2.3](lessons/02-03-do-parties-matter.md) |
| Martin, Gregory, and Ali Yurukoglu | "Bias in Cable News", *American Economic Review* (2017; authors' copy read) | Channel numbers move viewing, and viewing votes; a model scales this to the whole channel | [4.5](lessons/04-05-media-and-persuasion.md) |
| Martin, Gregory, and Steven Webster | "Does residential sorting explain geographic polarization?", *Political Science Research and Methods* (2020), abstract only | Movers sort by party, about five times too weakly to sustain the map | [6.3](lessons/06-03-measuring-polarization.md) |
| Martin, Lanny, and Georg Vanberg | "A Robust Transformation Procedure for Interpreting Political Text", *Political Analysis* (2008) | Where rescaled texts land depends on which are scored together | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| McCarty, Nolan, Keith Poole and Howard Rosenthal | "The Hunt for Party Discipline in Congress", *American Political Science Review* (2001), abstract only | Discipline shows in where a member is placed, not in a second cutpoint per vote | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| McCrary, Justin | the density test, *Journal of Econometrics* (2008) | Fit the density on each side of the cutoff and compare the heights | [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) |
| McMillan, John, and Pablo Zoido | "How to Subvert Democracy", *Journal of Economic Perspectives* (2004), abstract only | In 1990s Peru a television owner's bribe was about 100 times a judge's | [4.5](lessons/04-05-media-and-persuasion.md) |
| Meltzer, Allan, and Scott Richard | the model of the size of government (1981), via `political-economy` 5.3 | The decisive voter's tax rises with mean income over their own; this module tests it | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| Milanovic, Branko | "The Median-Voter Hypothesis, Income Inequality, and Income Redistribution", *European Journal of Political Economy* (2000), abstract only | More unequal market incomes go with more redistribution to the poor; the median voter is much weaker as the reason | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| Milesi-Ferretti, Gian Maria, Roberto Perotti and Massimo Rostagno | "Electoral Systems and Public Spending", *Quarterly Journal of Economics* (2002), abstract only | Across countries, proportional systems spend more on transfers | [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) |
| Mill, John Stuart | the method of difference, via `comparative-politics` 1.2; *Considerations on Representative Government* (1861), via `history-of-political-thought` 6.4 | A fair comparison differs in one respect only; in politics, a defence of the open ballot and a case for women's votes | [1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| Miller, Grant | "Women's Suffrage, Political Responsiveness, and Child Survival in American History", *Quarterly Journal of Economics* (2008) | Suffrage raised city and social-service spending and cut children's deaths from infectious disease; no change in total state spending detected | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| Moniz, Philip, James Druckman and Jeremy Freese | "The file drawer problem in social science survey experiments", *PNAS* (2025), abstract only | Nulls in the same programme still go unwritten, but substantially less often | [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| Moral-Benito, Enrique, and Cristian Bartolucci | "Income and Democracy: Revisiting the Evidence", *Economics Letters* (2012), abstract only | Income helps democracy in low-income countries only | [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md) |
| Naidu, Suresh | "Suffrage, Schooling, and Sorting in the Post-Bellum U.S. South", working paper (2012), abstract only | The mirror image: poll taxes and literacy tests each cut turnout by 8 to 22 percent | [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) |
| Neyman, Jerzy | the idea of a test, via `philosophy-of-science` 3.1 | Power decides whether a failure to reject can count in favour of the null | [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md) |
| Nickell, Stephen | "Biases in Dynamic Models with Fixed Effects", *Econometrica* (1981), at second hand; formula recomputed | Short panels with unit effects understate persistence | [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md) |
| Nickerson, David | "Scalable Protocols Offer Efficient Design for Field Experiments", *Political Analysis* (2005) | A placebo message lets openers be compared with openers | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Nickerson, David | "Is Voting Contagious?", *American Political Science Review* (2008), abstract only | About 60 percent of a visit's effect passed to the other voter in the home | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Ofosu, George, and Daniel Posner | "Pre-Analysis Plans: An Early Stocktaking", *Perspectives on Politics* (2023) | Many early papers added or dropped hypotheses without saying so | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| Olken, Benjamin | "Monitoring Corruption", *Journal of Political Economy* (2007; 2005 working paper read) | A certain audit cut missing spending on village roads by about 8 points | [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md) |
| Olken, Benjamin | "Corruption Perceptions vs. Corruption Reality", *Journal of Public Economics* (2009) | Villagers' beliefs carry a real but faint signal of measured missing spending, with errors that go with ethnic mix | [5.1](lessons/05-01-measuring-corruption.md) |
| Persson, Torsten, and Guido Tabellini | *The Economic Effects of Constitutions* (2003); "Constitutional Rules and Fiscal Policy Outcomes", *American Economic Review* (2004), abstract only | Majoritarian elections and presidential regimes go with smaller government across democracies | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| Pettersson-Lidbom, Per | "Do Parties Matter for Economic Outcomes?", *Journal of the European Economic Association* (2008), abstract only | Left majorities in Swedish municipalities spend and tax a few percent more | [2.3](lessons/02-03-do-parties-matter.md) |
| Philips, Andrew | "Seeing the Forest through the Trees", *Public Choice* (2016), abstract only | Pools 1,198 estimates of budget cycles: significant and, in his reading, small | [3.4](lessons/03-04-political-budget-cycles-estimated.md), [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| Poole, Keith, and Howard Rosenthal | "A Spatial Model for Legislative Roll Call Analysis", *American Journal of Political Science* (1985); *Congress* (1997) | Legislators and outcomes can be placed together from votes alone, and one dimension organizes most voting in Congress | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| Proksch, Sven-Oliver, and Jonathan Slapin | "Position Taking in European Parliament Speeches", *British Journal of Political Science* (2010), abstract only | The main line is European integration and national divisions, not left and right | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| Querubín, Pablo | "Family and Politics", *Quarterly Journal of Political Science* (2016), abstract only | A win also changes which relatives run later, in the Philippines | [2.1](lessons/02-01-the-close-election-rd.md) |
| Raghavarao, D., and W. T. Federer | block totals in surveys, *Journal of the Royal Statistical Society, Series B* (1979) | An ancestor of the list experiment | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| Rambachan, Ashesh, and Jonathan Roth | "A More Credible Approach to Parallel Trends", *Review of Economic Studies* (2023) | Ask what survives a violation of parallel trends of a stated size | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| Reinikka, Ritva, and Jakob Svensson | "The Power of Information", World Bank working paper (2004; published 2011); "Local Capture", *Quarterly Journal of Economics* (2004), via `institutions-and-development` | Schools with a newspaper recovered more of their grant after transfers were published | [5.1](lessons/05-01-measuring-corruption.md) |
| Rogers, Todd, and co-authors | "Social pressure and voting", *Electoral Studies* (2017), abstract only | In a fiercely contested election the neighbours letter still works, but does less | [4.1](lessons/04-01-turnout-field-experiments.md) |
| Rosenfeld, Bryn, Kosuke Imai and Jacob Shapiro | "An Empirical Validation Study of Popular Survey Methodologies for Sensitive Questions", *American Journal of Political Science* (2016) | Against a known vote, the direct question misses most and randomized response least; the list failed its own test | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| Sala-i-Martin, Xavier | "I Just Ran Two Million Regressions", *American Economic Review* (1997), abstract only | Judged by the whole distribution of estimates, many variables are strongly related to growth | [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md) |
| Scheel, Anne, Mitchell Schijen and Daniël Lakens | "An Excess of Positive Results", *Advances in Methods and Practices in Psychological Science* (2021), abstract only | First hypotheses are supported far less often in registered reports | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| Scheve, Kenneth, and David Stasavage | "Democracy, War, and Wealth", *American Political Science Review* (2012), abstract only | Little evidence that suffrage raised inheritance taxes | [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) |
| Slapin, Jonathan, and Sven-Oliver Proksch | "A Scaling Model for Estimating Time-Series Party Positions from Texts", *American Journal of Political Science* (2008) | Word counts alone can place parties, with no reference texts | [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md) |
| Snyder, James | "Artificial Extremism in Interest Group Ratings", *Legislative Studies Quarterly* (1992), abstract only | Ratings built on bunched cutpoints exaggerate extremism in Congress | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| Snyder, James, and Tim Groseclose | "Estimating Party Influence in Congressional Roll-Call Voting", *American Journal of Political Science* (2000), abstract only; reply, *American Political Science Review* (2001) | With positions taken from lopsided votes, party still predicts the close ones in nearly every Congress | [1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md) |
| Steinmayr, Andreas | "Contact versus Exposure", *Review of Economics and Statistics* (2021), abstract only | Refugees passing through raised the far-right share, refugees hosted lowered it | [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md) |
| Stommes, Drew, P. M. Aronow and Fredrik Sävje | "On the Reliability of Published Findings Using the Regression Discontinuity Design in Political Science", *Research & Politics* (2023) | Published RD results bunch just past 1.96, and most studies have little power | [2.4](lessons/02-04-reading-an-rd-study.md), [6.4](lessons/06-04-what-filtering-does-to-a-literature.md) |
| Sun, Liyang, and Sarah Abraham | "Estimating Dynamic Treatment Effects in Event Studies", *Journal of Econometrics* (2021) | Clean controls for each adoption group in an event study | [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md) |
| Szeidl, Adam, and Ferenc Szucs | "Media Capture Through Favor Exchange", *Econometrica* (2021), abstract only | Advertising and coverage shifted together when Hungarian outlets changed owners | [4.5](lessons/04-05-media-and-persuasion.md) |
| Treier, Shawn, and Simon Jackman | "Democracy as a Latent Variable", *American Journal of Political Science* (2008) | The error in one common democracy index is large enough to matter in a regression | [1.3](lessons/01-03-measurement-before-identification.md) |
| Treisman, Daniel | review of research on the causes of corruption, *Annual Review of Political Science* (2007), abstract only | With income held fixed, most predictors of perceived corruption do not predict reported bribery | [5.1](lessons/05-01-measuring-corruption.md) |
| Tyler, Matthew, and Shanto Iyengar | "Testing the Robustness of the ANES Feeling Thermometer Indicators of Affective Polarization", *American Political Science Review* (2024) | The rise in dislike survives changes in who answers and how; the move online made some of it | [6.3](lessons/06-03-measuring-polarization.md) |
| Tyner, Andrew, Anna Lou Abatayo and coauthors | "Investigating the Replicability of the Social and Behavioural Sciences", *Nature* (2026) | About half of the claims succeed on new data, at under half the original size | [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md) |
| Uppal, Yogesh | "The Disadvantaged Incumbents", *Public Choice* (2009), abstract only | A disadvantage for candidates in Indian state elections | [2.1](lessons/02-01-the-close-election-rd.md) |
| Vicente, Pedro | "Is Vote Buying Effective?", *Economic Journal* (2014), abstract only | A campaign in São Tomé and Príncipe weakened the pull of money, lowered turnout and helped the incumbent | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| Wantchekon, Leonard | "Clientelism and Voting Behavior", *World Politics* (2003) | A clientelist message won the sponsor a larger village share than a national one in all eight districts of Benin | [4.7](lessons/04-07-vote-buying-in-the-field.md) |
| Warner, Stanley | "Randomized Response", *Journal of the American Statistical Association* (1965) | The original device: chance picks which of two opposite questions is answered | [4.6](lessons/04-06-measuring-what-nobody-admits.md) |
| Ziems, Caleb, and co-authors | 2023, as quoted by Egami and co-authors | About 70 percent accuracy may do for some lower-stakes or aggregate work | [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md) |

## Assumed, not taught here

What the lessons use, or point to, without teaching it, with the lesson or card entry that does. Numbers in brackets are the lessons here that lean on it.

| Fact | Where it is taught |
|---|---|
| **Comparisons and designs** | |
| Potential outcomes; the average effect, and the effect on the treated ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [4.1](lessons/04-01-turnout-field-experiments.md)) | [`econometrics` 3.1](../econometrics/lessons/03-01-potential-outcomes-identification.md); [`econometrics`: Potential outcomes](../econometrics/reference.md#potential-outcomes); [`econometrics`: ATE, ATT and ATC](../econometrics/reference.md#ate-att-and-atc) |
| One unit's treatment leaves the others alone (SUTVA) ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md), [4.1](lessons/04-01-turnout-field-experiments.md), [4.3](lessons/04-03-campaign-spending.md), [4.7](lessons/04-07-vote-buying-in-the-field.md)) | [`econometrics` 3.1](../econometrics/lessons/03-01-potential-outcomes-identification.md); [`econometrics`: SUTVA](../econometrics/reference.md#sutva) |
| Selection bias; comparing like with like on what is recorded ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [2.1](lessons/02-01-the-close-election-rd.md), [4.1](lessons/04-01-turnout-field-experiments.md)) | [`econometrics` 3.2](../econometrics/lessons/03-02-selection-on-observables-propensity-score.md); [`econometrics`: Selection bias](../econometrics/reference.md#selection-bias); [`econometrics`: Conditional independence assumption](../econometrics/reference.md#conditional-independence-assumption) |
| Which controls help and which do harm; conditioning on a consequence ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [2.1](lessons/02-01-the-close-election-rd.md), [2.3](lessons/02-03-do-parties-matter.md)) | [`econometrics` 3.3](../econometrics/lessons/03-03-regression-anatomy-good-and-bad-controls.md); [`econometrics`: Good and bad controls](../econometrics/reference.md#good-and-bad-controls); [`econometrics`: Collider bias](../econometrics/reference.md#collider-bias) |
| Omitted-variable bias ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [1.3](lessons/01-03-measurement-before-identification.md), [4.3](lessons/04-03-campaign-spending.md), [5.1](lessons/05-01-measuring-corruption.md)) | [`econometrics` 3.4](../econometrics/lessons/03-04-omitted-variable-bias.md); [`econometrics`: Omitted-variable bias](../econometrics/reference.md#omitted-variable-bias) |
| Partialling out a control ([1.3](lessons/01-03-measurement-before-identification.md)) | [`econometrics` 3.3](../econometrics/lessons/03-03-regression-anatomy-good-and-bad-controls.md); [`econometrics`: Frisch-Waugh-Lovell theorem](../econometrics/reference.md#frisch-waugh-lovell-theorem) |
| Classical measurement error and simultaneity ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [1.3](lessons/01-03-measurement-before-identification.md), [4.3](lessons/04-03-campaign-spending.md), [4.6](lessons/04-06-measuring-what-nobody-admits.md), [5.1](lessons/05-01-measuring-corruption.md), [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md), [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md), [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md), [6.3](lessons/06-03-measuring-polarization.md)) | [`econometrics` 3.5](../econometrics/lessons/03-05-measurement-error-and-simultaneity.md); [`econometrics`: Classical measurement error](../econometrics/reference.md#classical-measurement-error); [`econometrics`: Simultaneity](../econometrics/reference.md#simultaneity) |
| Instruments, the exclusion restriction, the Wald estimator ([4.1](lessons/04-01-turnout-field-experiments.md), [4.3](lessons/04-03-campaign-spending.md), [4.5](lessons/04-05-media-and-persuasion.md), [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md), [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md), [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md), [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)) | [`econometrics` 3.6](../econometrics/lessons/03-06-instrumental-variables.md); [`econometrics`: Instrumental variable](../econometrics/reference.md#instrumental-variable); [`econometrics`: Exclusion restriction](../econometrics/reference.md#exclusion-restriction); [`econometrics`: Wald estimator](../econometrics/reference.md#wald-estimator) |
| Two-stage least squares, and tests of whether instruments agree ([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md), [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md), [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)) | [`econometrics` 3.7](../econometrics/lessons/03-07-two-stage-least-squares.md); [`econometrics`: Two-stage least squares](../econometrics/reference.md#two-stage-least-squares); [`econometrics`: J-test](../econometrics/reference.md#j-test) |
| Weak instruments, compliers and the local effect ([4.1](lessons/04-01-turnout-field-experiments.md), [4.5](lessons/04-05-media-and-persuasion.md), [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)) | [`econometrics` 3.8](../econometrics/lessons/03-08-weak-instruments-and-late.md); [`econometrics`: LATE](../econometrics/reference.md#late); [`econometrics`: Complier](../econometrics/reference.md#complier); [`econometrics`: Instrument-strength thresholds](../econometrics/reference.md#instrument-strength-thresholds) |
| Unit fixed effects, first differences, older values as instruments ([3.1](lessons/03-01-term-limits-and-accountability-tested.md), [3.4](lessons/03-04-political-budget-cycles-estimated.md), [4.3](lessons/04-03-campaign-spending.md), [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)) | [`econometrics` 4.1](../econometrics/lessons/04-01-panel-data-fixed-effects.md); [`econometrics` 4.2](../econometrics/lessons/04-02-first-differencing-random-effects.md); [`econometrics`: Unit fixed effect](../econometrics/reference.md#unit-fixed-effect); [`econometrics`: Within transformation](../econometrics/reference.md#within-transformation); [`econometrics`: First differencing](../econometrics/reference.md#first-differencing); [`econometrics`: Strict exogeneity](../econometrics/reference.md#strict-exogeneity) |
| Difference-in-differences and parallel trends ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md), [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md), [4.5](lessons/04-05-media-and-persuasion.md), [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md), [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md), [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)) | [`econometrics` 4.3](../econometrics/lessons/04-03-difference-in-differences.md); [`econometrics`: Difference-in-differences](../econometrics/reference.md#difference-in-differences); [`econometrics`: Parallel trends](../econometrics/reference.md#parallel-trends) |
| Event studies, and what a flat pre-trend can hide ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)) | [`econometrics` 4.4](../econometrics/lessons/04-04-event-studies-dynamic-did.md); [`econometrics`: Event study](../econometrics/reference.md#event-study); [`econometrics`: Minimum detectable violation](../econometrics/reference.md#minimum-detectable-violation) |
| Reforms at different dates: the decomposition and its negative weights ([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)) | [`econometrics` 4.5](../econometrics/lessons/04-05-staggered-adoption-modern-did.md); [`econometrics`: Goodman-Bacon decomposition](../econometrics/reference.md#goodman-bacon-decomposition); [`econometrics`: Negative weights under staggered adoption](../econometrics/reference.md#negative-weights-under-staggered-adoption) |
| A weighted blend of other places as the comparison ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)) | [`econometrics` 4.6](../econometrics/lessons/04-06-synthetic-control.md); [`econometrics`: Synthetic control](../econometrics/reference.md#synthetic-control) |
| Mechanics of regression discontinuity: bandwidth, sharp or fuzzy, the density test ([2.1](lessons/02-01-the-close-election-rd.md), [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [2.4](lessons/02-04-reading-an-rd-study.md), [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)) | [`econometrics` 4.7](../econometrics/lessons/04-07-regression-discontinuity.md); [`econometrics`: Regression discontinuity](../econometrics/reference.md#regression-discontinuity); [`econometrics`: Bandwidth and the RD bias-variance trade](../econometrics/reference.md#bandwidth-and-the-rd-bias-variance-trade); [`econometrics`: Fuzzy RD](../econometrics/reference.md#fuzzy-rd); [`econometrics`: McCrary density test](../econometrics/reference.md#mccrary-density-test) |
| **Estimates, errors and tests** | |
| Clustered standard errors, the Moulton factor, the effective sample size ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md), [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md), [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md), [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)) | [`econometrics` 2.5](../econometrics/lessons/02-05-clustered-standard-errors.md); [`econometrics`: Cluster-robust variance](../econometrics/reference.md#cluster-robust-variance); [`econometrics`: Moulton factor](../econometrics/reference.md#moulton-factor); [`econometrics`: Effective sample size](../econometrics/reference.md#effective-sample-size) |
| Few clusters, randomization inference, the smallest p-value a design allows ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md), [4.7](lessons/04-07-vote-buying-in-the-field.md)) | [`econometrics` 2.6](../econometrics/lessons/02-06-bootstrap-and-few-clusters.md); [`econometrics`: Wild cluster bootstrap](../econometrics/reference.md#wild-cluster-bootstrap); [`econometrics`: Randomization inference](../econometrics/reference.md#randomization-inference); [`econometrics`: Discreteness floors on p-values](../econometrics/reference.md#discreteness-floors-on-p-values) |
| Unequal variances; what a Hausman test compares ([2.4](lessons/02-04-reading-an-rd-study.md)) | [`econometrics`: Heteroskedasticity](../econometrics/reference.md#heteroskedasticity); [`econometrics`: Hausman test](../econometrics/reference.md#hausman-test) |
| Many tests, and the search for a specification ([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [2.4](lessons/02-04-reading-an-rd-study.md), [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md), [6.4](lessons/06-04-what-filtering-does-to-a-literature.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)) | [`econometrics` 2.7](../econometrics/lessons/02-07-multiple-testing-specification-search.md); [`econometrics`: False discovery rate](../econometrics/reference.md#false-discovery-rate) |
| Tests, power, confidence intervals, the continuity correction ([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md), [4.4](lessons/04-04-information-and-persuasion-experiments.md)) | [`prob-stat-refresher` 4.3](../prob-stat-refresher/lessons/04-03-hypothesis-testing.md); [`prob-stat-refresher`: Type I and Type II error, power](../prob-stat-refresher/reference.md#type-i-and-type-ii-error-power); [`prob-stat-refresher`: Confidence interval](../prob-stat-refresher/reference.md#confidence-interval); [`prob-stat-refresher`: Continuity correction](../prob-stat-refresher/reference.md#continuity-correction) |
| Fisher's and Neyman and Pearson's ideas of a test ([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md)) | [`philosophy-of-science` 3.1](../philosophy-of-science/lessons/03-01-two-schools-of-statistical-inference.md); [`philosophy-of-science`: Neyman-Pearson tests](../philosophy-of-science/reference.md#neyman-pearson-tests) |
| Bayes' rule; Poisson counts ([4.6](lessons/04-06-measuring-what-nobody-admits.md), [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)) | [`prob-stat-refresher` 1.2](../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md); [`prob-stat-refresher` 2.2](../prob-stat-refresher/lessons/02-02-discrete-distributions.md); [`prob-stat-refresher`: Bayes' theorem](../prob-stat-refresher/reference.md#bayes-theorem) |
| Law of total variance ([6.3](lessons/06-03-measuring-polarization.md)) | [`probability-theory`: Conditional expectation — the working rulebook](../probability-theory/reference.md#conditional-expectation-the-working-rulebook) |
| Combining two uncertain readings by their precision ([4.4](lessons/04-04-information-and-persuasion-experiments.md)) | [`robotics` 4.5](../robotics/lessons/04-05-localization.md) |
| Mean of a normal cut off at one end ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md)) | [`econometrics` 5.4](../econometrics/lessons/05-04-censoring-truncation-sample-selection.md); [`econometrics`: Inverse Mills ratio](../econometrics/reference.md#inverse-mills-ratio) |
| Logit and probit; reading a coefficient on a logged outcome ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md), [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)) | [`econometrics` 5.3](../econometrics/lessons/05-03-logit-and-probit.md); [`econometrics`: Latent-variable model](../econometrics/reference.md#latent-variable-model); [`econometrics`: Log points to percent](../econometrics/reference.md#log-points-to-percent) |
| Bias against variance ([4.6](lessons/04-06-measuring-what-nobody-admits.md)) | [`statistical-learning` 1.2](../statistical-learning/lessons/01-02-the-bias-variance-decomposition.md); [`statistical-learning`: Bias-variance decomposition](../statistical-learning/reference.md#bias-variance-decomposition) |
| Kernel density estimates and their bandwidth ([2.4](lessons/02-04-reading-an-rd-study.md)) | [`statistical-learning` 6.4](../statistical-learning/lessons/06-04-density-estimation.md) |
| **Learning from data and text** | |
| Principal components ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md), [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)) | [`statistical-learning` 6.1](../statistical-learning/lessons/06-01-principal-component-analysis.md) |
| Mixture models, and why their parts come unnamed ([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)) | [`statistical-learning` 6.3](../statistical-learning/lessons/06-03-mixture-models-and-em.md); [`statistical-learning`: Gaussian mixture model](../statistical-learning/reference.md#gaussian-mixture-model); [`statistical-learning`: Label switching](../statistical-learning/reference.md#label-switching) |
| Classifiers: naive Bayes and logistic regression ([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)) | [`machine-learning` 3.1](../machine-learning/lessons/03-01-naive-bayes.md); [`statistical-learning` 2.2](../statistical-learning/lessons/02-02-logistic-regression-and-classification.md) |
| Precision, recall, held-out data, cross-validation ([1.3](lessons/01-03-measurement-before-identification.md), [4.2](lessons/04-02-sizing-and-clustering-an-experiment.md), [6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)) | [`machine-learning` 4.1](../machine-learning/lessons/04-01-model-selection-and-cross-validation.md); [`machine-learning` 4.2](../machine-learning/lessons/04-02-classification-metrics.md); [`machine-learning`: Precision](../machine-learning/reference.md#precision); [`machine-learning`: Recall](../machine-learning/reference.md#recall); [`machine-learning`: Splits, leaks and selection](../machine-learning/reference.md#splits-leaks-and-selection) |
| Whether a language model understands what it labels ([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md)) | [`philosophy-of-mind` 6.3](../philosophy-of-mind/lessons/06-03-do-language-models-understand.md) |
| **Models of politics under test** | |
| Why anyone votes: the calculus of voting and the chance of being decisive ([4.1](lessons/04-01-turnout-field-experiments.md)) | [`political-economy` 1.2](../political-economy/lessons/01-02-turnout-and-the-paradox-of-voting.md); [`political-economy`: Calculus of voting](../political-economy/reference.md#calculus-of-voting); [`political-economy`: Pivot probability](../political-economy/reference.md#pivot-probability); [`political-economy`: Paradox of voting](../political-economy/reference.md#paradox-of-voting); [`social-theory` 6.2](../social-theory/lessons/06-02-rational-choice-sociology.md) |
| The uninformed voter and the swing voter's curse ([4.4](lessons/04-04-information-and-persuasion-experiments.md)) | [`political-economy` 1.3](../political-economy/lessons/01-03-rational-ignorance-and-the-swing-voters-curse.md); [`political-economy`: Swing voters curse](../political-economy/reference.md#swing-voters-curse) |
| Persuasion, slant that readers demand, captured media ([4.3](lessons/04-03-campaign-spending.md), [4.4](lessons/04-04-information-and-persuasion-experiments.md), [4.5](lessons/04-05-media-and-persuasion.md), [6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md)) | [`political-economy` 1.4](../political-economy/lessons/01-04-persuasion-and-the-media.md); [`political-economy` 4.4](../political-economy/lessons/04-04-regulatory-capture.md); [`political-economy`: Bayesian persuasion](../political-economy/reference.md#bayesian-persuasion); [`political-economy`: Media slant](../political-economy/reference.md#media-slant); [`political-economy`: Media capture](../political-economy/reference.md#media-capture) |
| The spatial model, convergence, the median voter ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md), [2.3](lessons/02-03-do-parties-matter.md), [6.3](lessons/06-03-measuring-polarization.md)) | [`political-economy` 2.1](../political-economy/lessons/02-01-the-downsian-spatial-model.md); [`political-economy`: Downsian model](../political-economy/reference.md#downsian-model); [`political-economy`: Convergence](../political-economy/reference.md#convergence); [`political-economy`: Median voter theorem](../political-economy/reference.md#median-voter-theorem); [`political-economy`: Euclidean and quadratic utility](../political-economy/reference.md#euclidean-and-quadratic-utility) |
| Candidates with policies of their own; valence ([2.1](lessons/02-01-the-close-election-rd.md), [2.3](lessons/02-03-do-parties-matter.md)) | [`political-economy` 2.4](../political-economy/lessons/02-04-valence-and-citizen-candidates.md); [`political-economy`: Citizen-candidate model](../political-economy/reference.md#citizen-candidate-model); [`political-economy`: Policy-motivated candidates](../political-economy/reference.md#policy-motivated-candidates); [`political-economy`: Valence](../political-economy/reference.md#valence) |
| Strategic voting and Duverger's law ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md)) | [`political-economy` 2.5](../political-economy/lessons/02-05-strategic-voting-and-duvergers-law.md); [`political-economy`: Strategic voting](../political-economy/reference.md#strategic-voting); [`political-economy`: M plus one rule](../political-economy/reference.md#m-plus-one-rule); [`political-institutions` 2.3](../political-institutions/lessons/02-03-duvergers-law-observed.md); [`political-institutions`: Mechanical and psychological effects](../political-institutions/reference.md#mechanical-and-psychological-effects); [`political-institutions`: Two-round system](../political-institutions/reference.md#two-round-system) |
| Electoral rules compared: broad programmes against targeted spending ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)) | [`political-economy` 2.6](../political-economy/lessons/02-06-electoral-rules-compared-formally.md); [`political-economy`: Public goods vs targeted transfers](../political-economy/reference.md#public-goods-vs-targeted-transfers); [`political-economy`: Swing districts](../political-economy/reference.md#swing-districts) |
| Agenda setters, veto players and pivots ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md), [6.3](lessons/06-03-measuring-polarization.md)) | [`political-economy` 3.5](../political-economy/lessons/03-05-agenda-setters-and-veto-players.md); [`political-institutions` 4.2](../political-institutions/lessons/04-02-committees-and-agenda-control.md); [`political-institutions`: Negative agenda control](../political-institutions/reference.md#negative-agenda-control) |
| Elections as accountability; term limits; the retrospective cutoff ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [2.1](lessons/02-01-the-close-election-rd.md), [3.1](lessons/03-01-term-limits-and-accountability-tested.md), [4.4](lessons/04-04-information-and-persuasion-experiments.md), [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md), [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)) | [`political-economy` 4.1](../political-economy/lessons/04-01-elections-as-accountability.md); [`political-economy`: Sanctioning and selection](../political-economy/reference.md#sanctioning-and-selection); [`political-economy`: Term limits](../political-economy/reference.md#term-limits); [`political-economy`: Electoral accountability](../political-economy/reference.md#electoral-accountability); [`political-economy`: Retrospective cutoff](../political-economy/reference.md#retrospective-cutoff) |
| Career concerns and pandering ([1.3](lessons/01-03-measurement-before-identification.md), [3.1](lessons/03-01-term-limits-and-accountability-tested.md)) | [`political-economy` 4.2](../political-economy/lessons/04-02-career-concerns-and-pandering.md); [`political-economy`: Pandering](../political-economy/reference.md#pandering) |
| Protection for Sale and its tariff formula ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)) | [`political-economy` 4.3](../political-economy/lessons/04-03-lobbying-protection-for-sale.md); [`political-economy`: Grossman-Helpman tariff](../political-economy/reference.md#grossman-helpman-tariff) |
| Contests of effort, equal and unequal ([4.3](lessons/04-03-campaign-spending.md)) | [`political-economy` 4.5](../political-economy/lessons/04-05-rent-seeking-contests.md); [`political-economy`: Contest success function](../political-economy/reference.md#contest-success-function); [`political-economy`: Asymmetric contests](../political-economy/reference.md#asymmetric-contests) |
| Budget cycles: opportunists, competence, partisans ([3.4](lessons/03-04-political-budget-cycles-estimated.md)) | [`political-economy` 4.6](../political-economy/lessons/04-06-political-budget-cycles.md); [`political-economy`: Political budget cycles](../political-economy/reference.md#political-budget-cycles); [`political-economy`: Opportunistic cycles](../political-economy/reference.md#opportunistic-cycles); [`political-economy`: Competence signaling](../political-economy/reference.md#competence-signaling); [`political-economy`: Rational partisan cycles](../political-economy/reference.md#rational-partisan-cycles) |
| Redistribution and the median voter; hopes of rising ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)) | [`political-economy` 5.3](../political-economy/lessons/05-03-the-meltzer-richard-model.md); [`political-economy` 5.4](../political-economy/lessons/05-04-the-political-economy-of-inequality.md); [`political-economy`: Meltzer-Richard model](../political-economy/reference.md#meltzer-richard-model); [`political-economy`: Mean-to-median ratio](../political-economy/reference.md#mean-to-median-ratio); [`political-economy`: Turnout-weighted median](../political-economy/reference.md#turnout-weighted-median); [`political-economy`: Prospect of upward mobility](../political-economy/reference.md#prospect-of-upward-mobility); [`political-economy`: Probabilistic voting](../political-economy/reference.md#probabilistic-voting); [`public-economics` 5.1](../public-economics/lessons/05-01-the-linear-income-tax.md) |
| **Institutions, corruption and clientelism** | |
| What an institution is, and what causes what ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)) | [`institutions-and-development` 1.1](../institutions-and-development/lessons/01-01-what-an-institution-is-and-the-deep-determinants-claim.md); [`institutions-and-development`: Reverse causation from income to institutions](../institutions-and-development/reference.md#reverse-causation-from-income-to-institutions) |
| Settler mortality as an argument, its critics and its rivals ([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)) | [`institutions-and-development` 1.4](../institutions-and-development/lessons/01-04-colonial-origins-and-the-argument-about-it.md); [`institutions-and-development` 1.5](../institutions-and-development/lessons/01-05-reversal-of-fortune-and-the-rival-deep-determinants.md); [`institutions-and-development`: Albouy's critique](../institutions-and-development/reference.md#albouys-critique); [`institutions-and-development`: Two halves of exclusion](../institutions-and-development/reference.md#two-halves-of-exclusion); [`institutions-and-development`: Current vs colonial institutions](../institutions-and-development/reference.md#current-vs-colonial-institutions) |
| Why elites give the vote away, and power that outlasts the law ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)) | [`institutions-and-development` 2.1](../institutions-and-development/lessons/02-01-the-elite-the-citizens-and-the-revolution-constraint.md); [`institutions-and-development` 2.2](../institutions-and-development/lessons/02-02-why-promises-fail-and-the-franchise-does-not.md); [`institutions-and-development` 2.4](../institutions-and-development/lessons/02-04-de-jure-and-de-facto-power.md); [`institutions-and-development`: Franchise as commitment](../institutions-and-development/reference.md#franchise-as-commitment); [`institutions-and-development`: Captured democracy](../institutions-and-development/reference.md#captured-democracy); [`institutions-and-development`: De jure and de facto power](../institutions-and-development/reference.md#de-jure-and-de-facto-power) |
| Coups, legislatures under dictators, a ruler's sources of news ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [4.5](lessons/04-05-media-and-persuasion.md)) | [`institutions-and-development` 2.5](../institutions-and-development/lessons/02-05-coups-and-consolidation.md); [`institutions-and-development` 3.5](../institutions-and-development/lessons/03-05-co-optation-and-the-rulers-sensors-legislatures-media-and-protest.md); [`comparative-politics` 3.7](../comparative-politics/lessons/03-07-how-dictators-survive-parties-legislatures-and-elections.md) |
| Corruption as an equilibrium; detection and pay ([5.1](lessons/05-01-measuring-corruption.md), [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)) | [`institutions-and-development` 4.4](../institutions-and-development/lessons/04-04-bureaucrats-selection-wages-and-the-honest-official.md); [`institutions-and-development` 5.1](../institutions-and-development/lessons/05-01-corruption-as-an-equilibrium.md); [`institutions-and-development`: Perception index](../institutions-and-development/reference.md#perception-index); [`institutions-and-development`: Audit-based measure](../institutions-and-development/reference.md#audit-based-measure); [`institutions-and-development`: Audit probability evidence](../institutions-and-development/reference.md#audit-probability-evidence) |
| Clientelism, brokers, the secret ballot, vote-buying against turnout-buying ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [4.6](lessons/04-06-measuring-what-nobody-admits.md), [4.7](lessons/04-07-vote-buying-in-the-field.md)) | [`institutions-and-development` 5.2](../institutions-and-development/lessons/05-02-clientelism-and-vote-buying.md); [`institutions-and-development`: Clientelist exchange](../institutions-and-development/reference.md#clientelist-exchange); [`institutions-and-development`: Ballot secrecy as a parameter](../institutions-and-development/reference.md#ballot-secrecy-as-a-parameter); [`institutions-and-development`: Broker as agent](../institutions-and-development/reference.md#broker-as-agent); [`institutions-and-development`: Perverse accountability](../institutions-and-development/reference.md#perverse-accountability); [`institutions-and-development`: Vote buying and turnout buying](../institutions-and-development/reference.md#vote-buying-and-turnout-buying) |
| Borders as discontinuities; a total effect against what carries it ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [2.4](lessons/02-04-reading-an-rd-study.md), [2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md), [5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md)) | [`institutions-and-development` 6.1](../institutions-and-development/lessons/06-01-colonial-legacies-what-a-boundary-estimate-identifies.md); [`institutions-and-development`: Total effect and carrier](../institutions-and-development/reference.md#total-effect-and-carrier); [`institutions-and-development`: Dell mita estimate](../institutions-and-development/reference.md#dell-mita-estimate); [`institutions-and-development`: Spatial-noise critique](../institutions-and-development/reference.md#spatial-noise-critique) |
| Path dependence and critical junctures ([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)) | [`institutions-and-development` 6.4](../institutions-and-development/lessons/06-04-path-dependence-and-critical-junctures.md); [`comparative-politics`: Critical juncture](../comparative-politics/reference.md#critical-juncture) |
| Evaluating aid, project by project ([4.1](lessons/04-01-turnout-field-experiments.md), [6.4](lessons/06-04-what-filtering-does-to-a-literature.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)) | [`institutions-and-development` 5.6](../institutions-and-development/lessons/05-06-the-aid-effectiveness-dispute.md) |
| **Regimes, electoral systems and parties** | |
| Choosing cases; Mill's method of difference; selecting on the outcome ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [1.2](lessons/01-02-why-political-treatments-are-never-assigned.md), [6.4](lessons/06-04-what-filtering-does-to-a-literature.md)) | [`comparative-politics` 1.2](../comparative-politics/lessons/01-02-case-selection-and-its-traps.md); [`comparative-politics`: Method of difference](../comparative-politics/reference.md#method-of-difference); [`comparative-politics`: Truncation on the outcome](../comparative-politics/reference.md#truncation-on-the-outcome) |
| Diffusion, common shocks and Galton's problem ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)) | [`comparative-politics` 4.5](../comparative-politics/lessons/04-05-waves-of-democratization.md); [`comparative-politics`: Galton's problem](../comparative-politics/reference.md#galtons-problem); [`comparative-politics`: Diffusion vs common shocks](../comparative-politics/reference.md#diffusion-vs-common-shocks) |
| Regime indices, their coding rules, and hybrid regimes ([1.3](lessons/01-03-measurement-before-identification.md), [2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)) | [`comparative-politics` 3.2](../comparative-politics/lessons/03-02-measuring-regimes-polity-and-freedom-house.md); [`comparative-politics` 3.3](../comparative-politics/lessons/03-03-regimes-of-the-world-and-the-alternation-rule.md); [`comparative-politics` 3.4](../comparative-politics/lessons/03-04-hybrid-regimes.md); [`comparative-politics`: V-Dem](../comparative-politics/reference.md#v-dem); [`comparative-politics`: Why codings diverge](../comparative-politics/reference.md#why-codings-diverge) |
| What a state's capacity is and how it is scored ([5.1](lessons/05-01-measuring-corruption.md)) | [`comparative-politics` 2.1](../comparative-politics/lessons/02-01-what-a-state-is-and-state-capacity.md); [`comparative-politics`: State capacity](../comparative-politics/reference.md#state-capacity); [`comparative-politics`: Latent capacity index](../comparative-politics/reference.md#latent-capacity-index) |
| Modernization theory, its hard cases, and classes as makers of democracy ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md)) | [`comparative-politics` 4.1](../comparative-politics/lessons/04-01-modernization-theory.md); [`comparative-politics` 4.2](../comparative-politics/lessons/04-02-modernizations-hard-cases-india-singapore-and-the-gulf.md); [`comparative-politics` 4.3](../comparative-politics/lessons/04-03-structural-paths-classes-and-democracy.md); [`comparative-politics`: Income-democracy dispute](../comparative-politics/reference.md#income-democracy-dispute) |
| Backsliding, and the quarrel over how to count it ([1.3](lessons/01-03-measurement-before-identification.md), [3.1](lessons/03-01-term-limits-and-accountability-tested.md), [5.1](lessons/05-01-measuring-corruption.md), [6.3](lessons/06-03-measuring-polarization.md)) | [`comparative-politics` 4.7](../comparative-politics/lessons/04-07-backsliding-by-elected-incumbents.md); [`comparative-politics` 4.8](../comparative-politics/lessons/04-08-explaining-and-measuring-backsliding.md); [`comparative-politics`: Expert-coded vs event-based measures](../comparative-politics/reference.md#expert-coded-vs-event-based-measures); [`comparative-politics`: Two meanings of polarization](../comparative-politics/reference.md#two-meanings-of-polarization) |
| Nonviolent uprisings, and what successful cases leave out ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)) | [`comparative-politics` 6.5](../comparative-politics/lessons/06-05-when-uprisings-win-nonviolence-defection-and-2011.md) |
| Which threats are ever carried out: selection in deterrence ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)) | [`conflict-and-bargaining` 2.4](../conflict-and-bargaining/lessons/02-04-deterrence-and-selection-effects.md) |
| Presidential government; decentralization ([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md)) | [`political-institutions` 3.3](../political-institutions/lessons/03-03-presidential-government.md); [`political-institutions` 5.2](../political-institutions/lessons/05-02-decentralization-in-practice.md) |
| Seat formulas in list systems; mixed systems ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md), [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)) | [`political-institutions` 1.3](../political-institutions/lessons/01-03-list-pr-quotas-and-largest-remainders.md); [`political-institutions` 1.4](../political-institutions/lessons/01-04-list-pr-divisor-methods.md); [`political-institutions` 1.5](../political-institutions/lessons/01-05-mixed-systems-mmp-and-parallel.md) |
| District magnitude, thresholds, counting parties ([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md), [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md)) | [`political-institutions` 2.1](../political-institutions/lessons/02-01-measuring-outcomes.md); [`political-institutions` 2.2](../political-institutions/lessons/02-02-district-magnitude-and-thresholds.md); [`political-institutions`: Effective number of parties](../political-institutions/reference.md#effective-number-of-parties); [`political-institutions`: Magnitude or fragmentation first](../political-institutions/reference.md#magnitude-or-fragmentation-first) |
| Drawing districts, and why electoral rules get changed ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [2.1](lessons/02-01-the-close-election-rd.md), [3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)) | [`political-institutions` 2.4](../political-institutions/lessons/02-04-districts-and-electoral-reform.md); [`political-institutions`: Seat-maximizing view of reform](../political-institutions/reference.md#seat-maximizing-view-of-reform) |
| Roll calls and party discipline ([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md), [2.3](lessons/02-03-do-parties-matter.md)) | [`political-institutions` 4.3](../political-institutions/lessons/04-03-parties-organization-and-discipline.md); [`political-institutions`: Party discipline](../political-institutions/reference.md#party-discipline); [`political-institutions`: Rice index](../political-institutions/reference.md#rice-index) |
| Party systems by number and distance ([6.3](lessons/06-03-measuring-polarization.md)) | [`political-institutions` 4.4](../political-institutions/lessons/04-04-party-systems.md); [`political-institutions`: Moderate and polarized pluralism](../political-institutions/reference.md#moderate-and-polarized-pluralism) |
| Merit and patronage in the civil service ([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md)) | [`political-institutions` 6.1](../political-institutions/lessons/06-01-bureaucracy-merit-and-patronage.md) |
| Police patrols and fire alarms ([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md)) | [`political-institutions` 6.2](../political-institutions/lessons/06-02-delegation-and-oversight.md); [`political-institutions`: Police patrols and fire alarms](../political-institutions/reference.md#police-patrols-and-fire-alarms) |
| The China shock in words; who wants protection ([5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md), [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md), [6.3](lessons/06-03-measuring-polarization.md)) | [`international-relations` 5.4](../international-relations/lessons/05-04-the-politics-of-trade.md); [`international-relations`: China shock](../international-relations/reference.md#china-shock); [`international-relations`: Factor mobility](../international-relations/reference.md#factor-mobility) |
| **Law, ethics and the theory of evidence** | |
| Race, equal protection and voting-rights law ([3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)) | [`constitutional-law` 5.1](../constitutional-law/lessons/05-01-plessy-to-brown.md); [`constitutional-law` 5.3](../constitutional-law/lessons/05-03-race-conscious-government-action.md); [`constitutional-law`: Louisiana v. Callais](../constitutional-law/reference.md#louisiana-v-callais) |
| Campaign-finance law in the United States ([4.3](lessons/04-03-campaign-spending.md)) | [`constitutional-law` 6.5](../constitutional-law/lessons/06-05-money-in-politics-buckley-to-citizens-united.md); [`constitutional-law`: NRSC v. FEC](../constitutional-law/reference.md#nrsc-v-fec) |
| John Stuart Mill on the franchise and the open ballot ([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)) | [`history-of-political-thought` 6.4](../history-of-political-thought/lessons/06-04-mill-representative-government.md); [`history-of-political-thought`: Mill on the open ballot](../history-of-political-thought/reference.md#mill-on-the-open-ballot) |
| Using people, deceiving them, and what should not be sold ([4.7](lessons/04-07-vote-buying-in-the-field.md)) | [`ethics` 2.3](../ethics/lessons/02-03-humanity-autonomy-and-the-lie.md); [`ethics`: Mere means and possible consent](../ethics/reference.md#mere-means-and-possible-consent); [`ethics`: Deception and coercion as mere means](../ethics/reference.md#deception-and-coercion-as-mere-means); [`philosophy-of-economics` 5.2](../philosophy-of-economics/lessons/05-02-repugnant-markets-and-blocked-exchanges.md); [`philosophy-of-economics`: Blocked exchanges](../philosophy-of-economics/reference.md#blocked-exchanges) |
| Causes, laws and mechanisms in explanation ([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md)) | [`philosophy-of-science` 4.2](../philosophy-of-science/lessons/04-02-causal-explanation.md); [`philosophy-of-science`: Mechanisms](../philosophy-of-science/reference.md#mechanisms) |
| The replication crisis as a problem about evidence; severity; the order of hypothesis and data ([6.4](lessons/06-04-what-filtering-does-to-a-literature.md), [6.5](lessons/06-05-the-replication-and-pre-registration-turn.md)) | [`philosophy-of-science` 3.3](../philosophy-of-science/lessons/03-03-replication-error-statistics-and-severe-testing.md); [`philosophy-of-science`: Replication crisis](../philosophy-of-science/reference.md#replication-crisis); [`philosophy-of-science`: Positive predictive value](../philosophy-of-science/reference.md#positive-predictive-value); [`philosophy-of-science`: Forking paths](../philosophy-of-science/reference.md#forking-paths); [`philosophy-of-science`: Severity requirement](../philosophy-of-science/reference.md#severity-requirement); [`philosophy-of-science`: Likelihood principle](../philosophy-of-science/reference.md#likelihood-principle); [`philosophy-of-science`: Pre-registration](../philosophy-of-science/reference.md#pre-registration) |
| From places to persons: the ecological fallacy ([1.3](lessons/01-03-measurement-before-identification.md), [5.6](lessons/05-06-what-economic-shocks-do-to-votes.md)) | [`social-theory` 1.4](../social-theory/lessons/01-04-testing-a-social-explanation.md); [`social-theory`: Ecological fallacy](../social-theory/reference.md#ecological-fallacy) |
| How a deliberating group can drift to an extreme ([6.3](lessons/06-03-measuring-polarization.md)) | [`political-philosophy` 5.3](../political-philosophy/lessons/05-03-deliberative-vs-aggregative-democracy.md) |
| **No owner in the library** | |
| Whether it is permissible to run experiments on real elections and real voters ([4.7](lessons/04-07-vote-buying-in-the-field.md)) | No course argues it. 4.7 states the question and the field's own principles; the nearest tools are [`ethics` 2.3](../ethics/lessons/02-03-humanity-autonomy-and-the-lie.md) and [`philosophy-of-economics` 5.2](../philosophy-of-economics/lessons/05-02-repugnant-markets-and-blocked-exchanges.md) |
| *Shelby County v. Holder*, federal preclearance, poll taxes, the Nineteenth Amendment ([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)) | No lesson covers them. The two lessons here state each in a sentence; the neighbouring law is in [`constitutional-law` 5.1](../constitutional-law/lessons/05-01-plessy-to-brown.md) and [`constitutional-law` 5.3](../constitutional-law/lessons/05-03-race-conscious-government-action.md) |

## Pitfalls

One line each, by theme. The words in quotation marks are the mistaken reading; what follows corrects it.

### Trap: what a study claims, and who chose

- **"The estimand is last-term mayors against other mayors."** That is what the data line up. The claim is about the same mayors, with the bar and without it. *([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md))*
- **"A fair lottery settles what the policy would do."** It removes selection, not interference. A clean trial can get the sign of a national rollout wrong. *([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md))*
- **"The signs came out as predicted, so the model is confirmed."** They support every model that predicts those signs. *([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md))*
- **"A precise total effect shows the mechanism."** It adds up every path and names none. A mechanism needs a further prediction that only one story makes. *([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md))*
- **"The implied weight on welfare is 93."** It is about one over a coefficient two standard errors from zero, so it could be 47 or several thousand. *([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md))*
- **"They controlled for a long list, so choice is dealt with."** A control helps only if it holds what the chooser knew, measured before the choice. *([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md))*
- **"The sign of the selection is a fact about the treatment."** It follows from a theory of the choice: if donors back likely winners, the sign for campaign money turns up. *([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md))*
- **"Selected means no effect."** It means the comparison is off. A selected treatment may still work. *([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md))*
- **"0.52 (0.06) is precise, so it is convincing."** A small standard error says how well the *association* is known, not who chose. *([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md))*
- **"With and without the income control, the truth lies in between."** Only if the head start and the growth run the same way ($m\pi \ge 0$). Otherwise both miss on the same side. *([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md))*
- **"The result survives in more countries, so it is causal."** A larger sample tests whether a pattern is stable, not why anyone chose the rule. *([1.2](lessons/01-02-why-political-treatments-are-never-assigned.md))*

### Trap: error in the data and in the scale

- **"Noise can only hide an effect."** True of classical error in a lone regressor. Noise in a control can leave a false effect standing, and error that follows the outcome can reverse a true one. *([1.3](lessons/01-03-measurement-before-identification.md))*
- **"An 80 percent reliable control leaves 20 percent of the bias."** At least 20 percent; one third when $\rho^2 = 0.5$. *([1.3](lessons/01-03-measurement-before-identification.md))*
- **"Half of Americans lie about voting."** Half of validated *nonvoters*, in one online survey of 2008, some of them perhaps failed matches. *([1.3](lessons/01-03-measurement-before-identification.md))*
- **"We held interest fixed."** The regression holds a survey answer fixed. Ask how reliable the controls are, not only the treatment. *([1.3](lessons/01-03-measurement-before-identification.md))*
- **"The district figure is exact, so it can stand in for its residents."** What holds among districts need not hold among persons. *([1.3](lessons/01-03-measurement-before-identification.md))*
- **"A member scored 0.8 is an extremist."** They stand far from the middle of *this* scale, on the questions that came to a vote. *([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md))*
- **"A perfect party-line record shows shared beliefs."** Pressure, agreement and a filtered agenda all leave that record. *([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md))*
- **"The gap is wider than last decade's, so the parties moved apart."** That needs a common ruler, which rests on an assumption about the members who tie the decades together. *([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md))*
- **"The scores show members moving."** With one score per career, any change in a party's mean is replacement of members, by construction. *([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md), [6.3](lessons/06-03-measuring-polarization.md))*
- **"The gap in Congress describes the country."** It is about members' votes, not voters. *([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md))*
- **"40 percent of polarization is unreal."** Parties' share of the distance between *votes*, in one decade, given a model. *([1.4](lessons/01-04-ideal-points-reading-ideology-from-votes.md))*

### Trap: what a close race shows

- **"96 percent win again, so office is worth a great deal."** A reelection rate has no comparison group, and it leaves out members who saw defeat coming and retired. *([2.1](lessons/02-01-the-close-election-rd.md))*
- **"Lee's 7.7 points is what a member gains."** It is what the *party* gains, by member, label and office together. *([2.1](lessons/02-01-the-close-election-rd.md))*
- **"Restrict to those who ran again, to compare like with like."** Running again is a result of winning, so the restriction brings selection back in. *([2.1](lessons/02-01-the-close-election-rd.md))*
- **"Opposite signs in the US and Brazil show what weak parties do."** The difference in sign is a finding; the reason for it is an argument. One outcome is a vote share, the other a win. *([2.1](lessons/02-01-the-close-election-rd.md))*
- **"Affect is zero, so voters have no influence."** Their influence then runs through whom they elect. *([2.3](lessons/02-03-do-parties-matter.md))*
- **"A teacher's bare win shows what teaching does to a mayor."** It shows what happened to the town. Whatever let the teacher draw level took office too. *([2.3](lessons/02-03-do-parties-matter.md))*
- **"The towns balance, so the candidates are alike."** Wrong units: two candidates may differ while their towns match. *([2.3](lessons/02-03-do-parties-matter.md))*
- **"No detectable effect means no effect."** Its interval says which effects are ruled out. *([2.3](lessons/02-03-do-parties-matter.md))*

### Trap: windows, curves and legal thresholds

- **"The density test passed, so the design is clean."** This many races showed no *net* movement. Ask how large a movement they could have missed. *([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md))*
- **"58 against 19 percent is the size of the bias."** It is an imbalance in one trait. The bias depends on what that trait is worth on the outcome. *([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md))*
- **"Bare winners and losers differ inside the window, so the design fails."** A slope makes them differ in every window. It fails only if something *jumps* at zero. *([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md))*
- **"The twenty-setting study refuted the House finding."** It reproduces the imbalance. The two disagree about its cause. *([2.2](lessons/02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md))*
- **"The most precise row is the most reliable."** A standard error counts noise, not bias. The widest window can be the only one whose interval misses the truth. *([2.4](lessons/02-04-reading-an-rd-study.md))*
- **"The narrow row is insignificant, so there is no effect."** Its interval is wide. Read what it rules out. *([2.4](lessons/02-04-reading-an-rd-study.md))*
- **"Robust means safe."** It allows for a bend in the fit. Sorting at zero sits inside every window, so a flat, corrected table can still be wrong. *([2.4](lessons/02-04-reading-an-rd-study.md))*
- **"A wider window makes the result about more races."** Every row aims at a tied race. The window changes how well, not whom. *([2.4](lessons/02-04-reading-an-rd-study.md))*
- **"A number in a law is as good as a lottery."** Someone chose it, other rules may hang on it, and towns know where it is. *([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md))*
- **"The difference in discontinuities removes the other rule."** It removes that rule's *jump*. The estimate is still for places living under it. *([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md))*
- **"Under proportional representation a close race is one between lists of similar size."** It is one where a few votes would move a seat. *([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md))*
- **"Relaxing a rule for small towns shows what imposing it everywhere would do."** Relaxing is not imposing in reverse, and these towns also had lower-paid mayors. *([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md))*
- **"Significant in contested races, not in the others, so contest is the reason."** Test the difference between the groups, not each against zero. *([2.5](lessons/02-05-thresholds-that-are-not-two-party-elections.md))*

### Trap: reforms and last terms

- **"Politician fixed effects deal with selection."** They remove what is permanent. Voters also reward luck, and it does not come back. *([3.1](lessons/03-01-term-limits-and-accountability-tested.md))*
- **"Last terms look no different, so elections do nothing."** An election ahead and an election survived can cancel: $-0.041 - (-0.048) = +0.007$. *([3.1](lessons/03-01-term-limits-and-accountability-tested.md))*
- **"The last-term estimate says what abolishing the limit would do."** It describes officials serving under one. Abolishing it also changes who serves. *([3.1](lessons/03-01-term-limits-and-accountability-tested.md))*
- **"Fewer votes attended is worse service."** The estimate is about *measured* work. *([3.1](lessons/03-01-term-limits-and-accountability-tested.md))*
- **"A nationwide reform has no control group."** Places differ in how hard it bites. The price: the estimate is silent on what moved them all. *([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md))*
- **"The secret ballot cost the right 14 points."** That is how much *more* it lost where estate workers were many. The average fell by 23.3, and the design explains about a third of that. *([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md))*
- **"Imposed from outside is as good as random."** Outsiders step in somewhere for a reason, as in Ticino. *([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md))*
- **"The gap widened after the reform, so it worked."** Not if it was already widening at the same speed. *([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md))*
- **"The pre-period is flat, so trends are parallel."** It rules out only the drift it could have caught. Report that size. *([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md))*
- **"More on education and welfare means a bigger budget."** Composition and total are separate estimates. *([3.2](lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [3.4](lessons/03-04-political-budget-cycles-estimated.md))*

### Trap: many dates, and the election calendar

- **"The Goodman-Bacon weights can be negative."** Never those. The negative weights fall on some state-years' *effects*. *([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md))*
- **"I used a modern estimator, so my controls are clean."** It drops places that have the law. It cannot see who is imitating one. *([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md))*
- **"Modern estimators overturned the literature."** All 49 studies kept their sign. What often went was precision. *([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md))*
- **"3 of 49 changed sign."** 3 of the 11 staggered studies on which other estimators could be run. *([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md))*
- **"No detectable effect on turnout, so nobody was kept from voting."** An average over everyone says little about the few without ID. *([3.3](lessons/03-03-staggered-adoption-and-the-political-reform-literature.md))*
- **"Year effects take care of timing."** They remove only what the places share. A neighbour's year after an election is not shared. *([3.4](lessons/03-04-political-budget-cycles-estimated.md))*
- **"The balance is flat, so there is no cycle."** A government can shift money toward what voters see and leave the total alone. *([3.4](lessons/03-04-political-budget-cycles-estimated.md))*
- **"The pooled effect is the effect somewhere."** It averages unlike groups, and can be the effect in none of them. *([3.4](lessons/03-04-political-budget-cycles-estimated.md))*
- **"A small annual estimate means weak behaviour."** The calendar may have added a boom and its bust together. *([3.4](lessons/03-04-political-budget-cycles-estimated.md))*

### Trap: who got the vote

- **"Poorer new voters mean more redistribution."** Only the new *middle* voter counts, against everyone's mean. *([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md))*
- **"Welfare spending rose, so the median-voter model is right."** Several rivals predict that too. *([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md))*
- **"More unequal, so a larger response."** Only if the old decisive voter stood at or above the mean. *([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md))*
- **"The model fails across countries, so it fails."** It can hold in every country and give a negative slope between them. That this happened in a real sample still has to be shown. *([3.5](lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md))*
- **"The Voting Rights Act covered the South and ended the poll tax."** In 1965 the formula reached Alaska and missed Texas, Florida, Arkansas and Tennessee. The 24th Amendment and *Harper* ended poll taxes. *([3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md))*
- **"State aid rose after the Act."** The estimate is about who got more of the pot, not whether it grew. *([3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md))*
- **"More voters, bigger government: Meltzer and Richard."** The number of voters is not in the model. The decisive voter's relative income is. *([3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md))*
- **"No detected change in the total means no change."** The interval leaves room for a rise, and growing effects push this regression low. *([3.6](lessons/03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md))*

### Trap: field experiments and their size

- **"8.7 points is what canvassing a city adds."** It is the effect on people who opened the door. Per person assigned it was 2.4. *([4.1](lessons/04-01-turnout-field-experiments.md))*
- **"Drop the people we never reached; we cannot have affected them."** That undoes the draw. It is harmless only when the same screening is applied to both groups, as in a placebo design. *([4.1](lessons/04-01-turnout-field-experiments.md))*
- **"A standard error of 0.3 makes the Michigan result dependable elsewhere."** It measures precision in that primary, not how the next election differs. *([4.1](lessons/04-01-turnout-field-experiments.md))*
- **"2.5 per contact beats 0.16 per letter by fifteen times."** Different units: per person contacted against per letter sent. *([4.1](lessons/04-01-turnout-field-experiments.md))*
- **"0.29 (0.25) shows that closeness does not matter."** It bounds the effect of a postcard. *([4.1](lessons/04-01-turnout-field-experiments.md))*
- **"Insignificant means no effect."** It means an effect this design could not tell from zero. Read the interval, then the MDE. *([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md))*
- **"An estimate must exceed the MDE to count."** Significance needs 1.96 standard errors. The MDE is the true effect a plan can rely on finding. *([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md))*
- **"We clustered the standard errors, so the design is fine."** That reports the noise honestly. It repairs no bias and buys no precision. *([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md))*
- **"Significant in a small study, so all the more impressive."** With low power, the estimates that pass are too large on average. *([4.2](lessons/04-02-sizing-and-clustering-an-experiment.md), [6.4](lessons/06-04-what-filtering-does-to-a-literature.md))*
- **"The gap between campaign villages and their neighbours is the campaign's effect."** It adds what was pushed next door, or hides what the neighbours share. Go back to untouched districts. *([4.7](lessons/04-07-vote-buying-in-the-field.md))*
- **"Offers did not change, so the campaign did nothing."** Votes can move while offers do not, as in Uganda. *([4.7](lessons/04-07-vote-buying-in-the-field.md))*
- **"Town meetings ended vote-buying in Benin."** The change in reported cash cannot be told from zero, and the index is mostly about information. *([4.7](lessons/04-07-vote-buying-in-the-field.md))*
- **"The party's share fell, so its voters switched."** They may have stayed home. Look at the denominator. *([4.7](lessons/04-07-vote-buying-in-the-field.md))*

### Trap: money, messages and media

- **"Holding the candidates fixed must bring us closer to the truth."** The cross-section's two errors can cancel, and differencing removes only one. *([4.3](lessons/04-03-campaign-spending.md))*
- **"0.30 (0.19) shows that money does nothing."** Its interval holds zero and also twice the estimate. What it rules out is 2.7. *([4.3](lessons/04-03-campaign-spending.md))*
- **"Spending follows news, which is why 0.30 is so small."** If donors back rising challengers, that makes 0.30 too *large*. *([4.3](lessons/04-03-campaign-spending.md))*
- **"The estimate says what a spending cap would do."** It holds the rival fixed. A cap changes both sides' money, and who runs. *([4.3](lessons/04-03-campaign-spending.md))*
- **"The pooled null shows that information does not matter."** It leaves in everything inside its interval, here up to about 3 points either way. *([4.4](lessons/04-04-information-and-persuasion-experiments.md))*
- **"The pool could detect 5 points, so it rules out only effects above 5."** The 5 says what it would seldom miss. What it rules out is read from the interval. *([4.4](lessons/04-04-information-and-persuasion-experiments.md))*
- **"Good news praises the incumbent."** A poor score is good news to someone who expected a worse one. *([4.4](lessons/04-04-information-and-persuasion-experiments.md))*
- **"The Mexican result is separate evidence against the six trials."** It is one of the six, read in official returns. *([4.4](lessons/04-04-information-and-persuasion-experiments.md))*
- **"A persuasion rate of 28 percent swings elections."** It is multiplied by a small extra audience, and by the share of it not already won. *([4.5](lessons/04-05-media-and-persuasion.md))*
- **"With controls, entry was random."** They only choose which towns to compare. Look at what those towns did before entry, on the best list there is. *([4.5](lessons/04-05-media-and-persuasion.md))*
- **"0.26 and 6.34 points are rival estimates."** One moves a channel by ten numbers, the other removes it altogether. *([4.5](lessons/04-05-media-and-persuasion.md))*

### Trap: hidden answers

- **"A quarter of Nicaragua's voters sold their votes."** The item was about being *offered* something. *([4.6](lessons/04-06-measuring-what-nobody-admits.md))*
- **"The indirect answer is the true one."** It swaps a known bias for noise and new assumptions. Mississippi's list, which failed its own test, still missed by 18 points. *([4.6](lessons/04-06-measuring-what-nobody-admits.md))*
- **"The list is close to the direct answer, so people were honest."** Weak evidence: lists leave bias behind too. *([4.6](lessons/04-06-measuring-what-nobody-admits.md))*
- **"The list passed its test, so it is right."** Lies at the two ends pass the test, and small samples hide breaches. *([4.6](lessons/04-06-measuring-what-nobody-admits.md))*
- **"A yes under randomized response reveals nothing."** It raises the odds. Grounds for suspicion, not proof. *([4.6](lessons/04-06-measuring-what-nobody-admits.md))*
- **"An endorsement effect is the share who support the group."** It is a shift on a rating scale. *([4.6](lessons/04-06-measuring-what-nobody-admits.md))*
- **"Design effect" means one thing.** In 4.2 it is what clusters do to a variance; a *list* design effect is a list that disturbs its own harmless items. *([4.6](lessons/04-06-measuring-what-nobody-admits.md))*

### Trap: corruption, audits and punishment

- **"Measurement error makes my estimate conservative."** Only if the error is unrelated to everything else. A halo can inflate or reverse. *([5.1](lessons/05-01-measuring-corruption.md))*
- **"The index correlates 0.71 with the truth, so it will do."** What matters is what the rest of it goes with. *([5.1](lessons/05-01-measuring-corruption.md))*
- **"A mean log gap of 0.237 is a theft rate."** Its level depends on the engineers' prices and on normal losses. Trust the comparison before the level. *([5.1](lessons/05-01-measuring-corruption.md))*
- **"More convictions, so more corruption."** Or more enforcement. A weak state may leak more and catch less. *([5.1](lessons/05-01-measuring-corruption.md))*
- **"Four-fifths of Uganda's education budget was stolen."** It was one per-pupil grant, and the amount missing hardly moved while the share collapsed. *([5.1](lessons/05-01-measuring-corruption.md))*
- **"Mexico scores 27 and Nigeria 26, so Mexico is cleaner."** Their 90 percent intervals overlap. *([5.1](lessons/05-01-measuring-corruption.md))*
- **"Audits cost corrupt mayors 7 points."** Per extra violation, in towns with at most five, with a standard error of 4.1. The average effect of release is −3.6 (5.3). *([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md))*
- **"The lottery randomized everything."** It drew the date. Corruption and radio stations belong to the towns. *([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md))*
- **"Audits do nothing: the average is near zero."** Split by what the report said. Gains for the clean can hide losses for the corrupt. *([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md))*
- **"Eight points in Indonesia, 8 percent in Brazil: the same finding."** Points of spending against percent of corrupt acts. *([1.1](lessons/01-01-what-an-empirical-political-economy-paper-claims.md), [5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md))*
- **"A flier that moved nobody shows that voters do not care."** Ask how much news arrived, and who believed it. *([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md))*
- **"Votes were lost, so voters were disciplining."** Replacing a bad type costs the same votes. *([5.2](lessons/05-02-audits-transparency-and-electoral-punishment.md))*

### Trap: long history and economic shocks

- **"A strong first stage defends the instrument."** It says that the instrument moves the treatment, not that it has no other road to the outcome. *([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md))*
- **"The instrument gives more than least squares, so it removed noise."** A detour, or a different set of countries, does the same. *([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md))*
- **"Clustering repairs borrowed death rates."** It widens the claim honestly and leaves any bias where it was. *([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md))*
- **"$F$ above 104.7 is the pass mark."** It is the price of keeping 1.96. Below it, use a larger cutoff or an Anderson–Rubin set. *([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md))*
- **"Albouy refuted the institutions hypothesis."** The claim is that these data can neither confirm nor reject it. *([5.3](lessons/05-03-settler-mortality-as-an-estimation-problem.md))*
- **"0.010 proves that income does nothing for democracy."** It is an average over countries, over five years, with an interval. *([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md))*
- **"Country effects control for history."** Only for history that stands still. *([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md))*
- **"−0.035 is the partner of 0.010."** The first leaves out last period's score, the second holds it fixed. Its partner is 0.044. *([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md))*
- **"More countries cure the persistence bias."** More periods do. *([5.4](lessons/05-04-does-income-cause-democracy-the-panel-argument.md))*
- **"−0.596 is a percentage of factory jobs."** It is points of the working-age population. *([5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md))*
- **"Both the shares and the shocks must be as good as random."** Either is enough. Say which. *([5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md))*
- **"722 zones are 722 observations."** Places with similar industries share every surprise. Count the shocks. *([5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md))*
- **"Half of all shift-share findings are false."** Those rejection rates are for made-up shocks with the usual errors. *([5.5](lessons/05-05-trade-shocks-building-a-shift-share-exposure.md))*
- **"No effect on the vote share is no effect."** Seats can change hands, and places move apart, around a still average. *([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md))*
- **"Hard-hit places vote for the far right, so the shock did it."** Look at the previous election first. *([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md))*
- **"The party gained in hard-hit places, so it converted voters."** They may have been punishing whoever governed. It takes elections under both parties. *([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md))*
- **"1.71, 0.132 and 2.05 can be ranked."** Three shocks in three units. *([5.6](lessons/05-06-what-economic-shocks-do-to-votes.md))*

### Trap: text and polarization

- **"Our labels are 90 percent accurate."** Accuracy does not say whom the mistakes are about. If one document in ten has the property, always answering "no" scores 90. *([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md))*
- **"Equal mistakes are harmless."** They keep the sign and shrink the size, and the interval around the shrunken number misses the truth. *([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md))*
- **"A bigger corpus washes out labelling mistakes."** It narrows the interval around the wrong number. *([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md))*
- **"The model gives the same answer every time, so it can be trusted."** It can repeat a mistake. *([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md))*
- **"We hand-checked the flagged documents."** That finds false alarms and never a miss. *([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md))*
- **"The text shows what politicians believe."** It records what they said to that audience. *([6.1](lessons/06-01-text-as-data-from-documents-to-a-validated-label.md))*
- **"A raw score near the middle marks a moderate."** Extreme texts score near the middle too. *([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md))*
- **"The first dimension is ideology."** It is whatever best separates word use: office, country, year. *([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md))*
- **"The top words are the topic's name."** The name is your interpretation, and needs documents behind it. *([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md))*
- **"Slant measures inaccuracy."** It records whose phrases a paper uses. *([6.2](lessons/06-02-scaling-and-topics-measures-nobody-labelled.md))*
- **"The parties' voters are further apart, so views moved apart."** The gap can widen with every opinion unchanged. Ask for the overall spread. *([6.3](lessons/06-03-measuring-polarization.md))*
- **"The thermometer shows neighbours who loathe each other."** It rates a party, and many people picture its politicians. *([6.3](lessons/06-03-measuring-polarization.md))*
- **"More questions, more sorting found: voters have sorted."** Less noise raises the between-party share by itself. *([6.3](lessons/06-03-measuring-polarization.md))*
- **"Polarization causes gridlock, by arithmetic."** It depends on where the pivots go, and the voting rule picks the pivots. *([6.3](lessons/06-03-measuring-polarization.md))*

### Trap: the published record

- **"The estimator is unbiased, so published estimates are right on average."** Unbiased before the filter. *([6.4](lessons/06-04-what-filtering-does-to-a-literature.md))*
- **"Low power means most findings are false."** It means effects missed and effects inflated. The share false depends also on how many tested ideas were true. *([6.4](lessons/06-04-what-filtering-does-to-a-literature.md))*
- **"Journals reject nulls."** In the one drawer that was opened, authors mostly did not write them up. *([6.4](lessons/06-04-what-filtering-does-to-a-literature.md))*
- **"The funnel tilts, so there is publication bias."** Effects that differ, with trials sized to them, tilt it as much. *([6.4](lessons/06-04-what-filtering-does-to-a-literature.md))*
- **"A steep p-curve shows that the effect is real."** A bias shared by all the studies gives the same curve. *([6.4](lessons/06-04-what-filtering-does-to-a-literature.md))*
- **"Significant results are 30 times likelier to appear, so nearly all of them appear."** It is a ratio of chances, not a probability. *([6.4](lessons/06-04-what-filtering-does-to-a-literature.md))*
- **"The literature is filtered, so this estimate is wrong."** A filter speaks about a literature, never about one paper. *([6.4](lessons/06-04-what-filtering-does-to-a-literature.md))*
- **"It reproduced, so it is right."** The same code repeats the same mistake. *([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md))*
- **"The repeat had 80 percent power, so its failure makes the original false."** The 80 percent assumed the published size, and a chance of failing is not a chance of being false. *([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md))*
- **"72 percent of papers replicate."** The unit is a re-analysis, mostly of the same data. *([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md))*
- **"Registered" means pre-registered.** The entry may have come after the data, and may leave the analysis open. *([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md))*
- **"Pre-registered, therefore causal."** A plan fixes what is compared, not whether the comparison is fair. *([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md))*
- **"It was not in the plan, so it is false."** It is a hypothesis for the next study. *([6.5](lessons/06-05-the-replication-and-pre-registration-turn.md))*
