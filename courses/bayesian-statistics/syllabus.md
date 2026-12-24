# Bayesian Statistics — Syllabus

> Mathematics · Tier 1 · 31 lessons · Prereqs: [`prob-stat-refresher`](../prob-stat-refresher/syllabus.md), [`linalg-refresher`](../linalg-refresher/syllabus.md) · Helpful: [`econometrics`](../econometrics/syllabus.md), [`statistical-learning`](../statistical-learning/syllabus.md) · Roadmap id: `bayesian-statistics`

## Goal

Statistics that answers the question you asked. You want to know how likely it is that a vaccine works, that a new design beats the old one, or that a hospital is worse than its neighbors. Bayesian statistics gives those probabilities directly. The price is that you must say what you believed before the data came, and defend it. By the end you can build a model for a real problem, combine it with data, check that it fits, and turn the result into a prediction or a decision.

The course works with small models solved by hand and checked on real data: a vaccine trial, batting averages, radon in houses, damaged seals on the Space Shuttle, golf putts. Deliberately skipped: writing code, though Module 4 teaches what the software does and how to tell when it has failed; what probability *means*, which belongs to [`epistemology`](../epistemology/syllabus.md) and [`philosophy-of-science`](../philosophy-of-science/syllabus.md); measure theory; nonparametric Bayes beyond curves; Bayesian networks; and causal inference, where the hard part is the design ([`econometrics`](../econometrics/syllabus.md)).

## Dangerous Checklist

When you finish, you can:

- [ ] Update a belief with evidence by hand, one piece at a time or all at once
- [ ] Choose a prior you can defend, and show how much the answer depends on it
- [ ] Report an estimate with a credible interval, and say exactly how that differs from a confidence interval
- [ ] Predict the next observation, including after a run of successes or of nothing at all
- [ ] Compute the probability that one option beats another, and by how much
- [ ] Recognize a question that more data of the same kind will never settle
- [ ] Estimate many similar quantities at once, pulling each toward the group by the right amount
- [ ] Explain why the best and worst performers in a table are so often the smallest
- [ ] Say how a Markov chain sampler works, and read the diagnostics that show when it has failed
- [ ] Fit and interpret a regression with priors, for a number, a yes-or-no outcome, or data in groups
- [ ] Test a model against the data it claims to describe, and choose between two models
- [ ] Turn a posterior into a decision, and price the information that would improve it

## Modules

### Module 1: Learning from data

One rule, applied to the simplest question there is: how often does something happen?

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 1.1 | Updating a belief | Revise a set of probabilities as evidence arrives | prior, likelihood, posterior, odds form, updating in sequence |
| 1.2 | Estimating a proportion | Combine a prior with successes and failures | the beta distribution, conjugacy, prior as earlier data |
| 1.3 | Reading a posterior | Summarize a posterior without misreading it | mean, median and mode, credible intervals, credible vs confidence |
| 1.4 | Predicting the next one | Predict data and not just parameters | posterior predictive distribution, rule of succession, zero events |
| 1.5 | Where priors come from | Choose a prior, and test how much it matters | weak and strong priors, flat is not neutral, prior predictive checks, sensitivity |

**Boss problem 1:** A new pump has run 60 trials without a failure, and an older one failed 5 times in 250. Build a prior from the older device and say how much to trust it, find the posterior and its interval, predict failures in the next 100 uses, and show how the answer moves under two other priors.

### Module 2: The standard models

Averages, counts and comparisons: the models that do most of the everyday work.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 2.1 | Averages and precision | Combine measurements of different quality | normal model, precision weighting, prior as an extra measurement |
| 2.2 | When the spread is unknown | Allow for not knowing the noise, and for wild readings | joint posterior, marginalizing, Student's t, robust models |
| 2.3 | Counts and rates | Estimate a rate from events and exposure | gamma–Poisson model, exposure, negative binomial predictions |
| 2.4 | Comparing two groups | Give the odds that B beats A, and the size of the gain | difference of posteriors, probability of superiority, practical equivalence |
| 2.5 | What more data can and cannot settle | Say when the prior washes out and when it never will | large samples, the normal approximation, identification, imperfect tests |

**Boss problem 2:** Two factories report defects over different numbers of machine-hours, and the inspector misses some fraction of them. Estimate each rate, find the probability that the second is worse, and show which part of the answer would survive a hundred times more data.

### Module 3: Many groups at once

Estimate eighteen batters, eight schools or twenty hospitals together, and the answers are better as a group.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 3.1 | The case for shrinking | Show that pulling estimates together beats leaving them alone | Stein's paradox, shrinkage, total squared error, regression to the mean |
| 3.2 | Partial pooling | Write and solve a hierarchical model | group effects, pooling factor, between complete pooling and none |
| 3.3 | How much to pool | Let the data say how different the groups are | posterior for the group spread, empirical vs full Bayes, priors on a spread |
| 3.4 | Rankings and small groups | Read a league table without being fooled | extremes come from small samples, uncertainty of ranks, exaggerated winners |
| 3.5 | Combining studies | Pool several trials, and predict the next | random-effects meta-analysis, heterogeneity, small-study bias |

**Boss problem 3:** Twelve clinics report success rates on patients of very different numbers. Estimate the spread between clinics, pull each estimate toward the group, give the probability that the top clinic really is the best, and predict the rate at a thirteenth.

### Module 4: Computing a posterior

Most posteriors have no formula. This module draws from them instead, and checks the draws.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 4.1 | Answers from random draws | Replace an integral with an average | Monte Carlo error, functions of parameters, importance sampling |
| 4.2 | The Metropolis algorithm | Draw from a distribution you can only compare point by point | Markov chains, accept or reject, detailed balance, step size |
| 4.3 | Gibbs sampling | Solve a hard joint problem one easy piece at a time | full conditionals, latent variables, change points |
| 4.4 | Has it worked? | Decide whether to believe a sampler's output | warm-up, R-hat, effective sample size, funnels, reparameterization |
| 4.5 | Faster samplers and approximations | Say what modern software does, and what it gives up | gradients, Hamiltonian Monte Carlo, variational inference |

**Boss problem 4:** Four chains report on the same two-parameter model, and two disagree. Diagnose the trouble from a table of draws and diagnostics, propose a change of variables that cures it, and work out how many draws the final answer needs.

### Module 5: Regression models

The workhorse of applied statistics, with priors, groups, gaps and curves.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 5.1 | Regression with priors | Fit a line, and predict with all of the uncertainty | priors on coefficients, scaling, coefficient vs prediction uncertainty |
| 5.2 | Yes-or-no outcomes | Model a probability that depends on a measurement | logistic regression, separation, extrapolation |
| 5.3 | Regression in groups | Let each group have its own line, within reason | varying intercepts and slopes, group-level predictors |
| 5.4 | From an odd sample to a population | Correct a poll whose respondents look nothing like the voters | poststratification, partial pooling of cells, what weighting cannot fix |
| 5.5 | Missing values | Treat what you did not see as one more unknown | why values are missing, imputation, selection that cannot be ignored |
| 5.6 | Unknown curves | Put a prior on a whole function | Gaussian processes, covariance and length scale, prediction between points |

**Boss problem 5:** A survey reached many old people and few young ones, in five towns, and a tenth of the incomes are blank. Set up a model for support by age and town, adjust it to the population, say what the blanks could be hiding, and state which conclusions depend on the model and which on the data.

### Module 6: Checking, choosing, deciding

A posterior is only as good as its model. Test it, compare it, then use it.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 6.1 | Does the model fit? | Simulate data from the model and compare them with yours | posterior predictive checks, choosing a test quantity, what a check can miss |
| 6.2 | Comparing models | Choose between models by prediction or by evidence | log score, leave-one-out, Bayes factors, Lindley's paradox, stacking |
| 6.3 | From beliefs to decisions | Choose the action with the best expected result | loss functions, asymmetric costs, value of information |
| 6.4 | Trials that learn | Stop a trial early for good reasons | interim looks, stopping rules, borrowing past data, error rates |
| 6.5 | One analysis from start to finish | Take one real question through the whole course | building, checking and improving a model |

**Boss problem 6:** A company tests a costly change on a small market. Compare two models for the result, check the winner against the data, find the probability that the change pays, and decide whether to launch, stop, or buy another month of data, and at what price.

## Sources of truth

- Gelman, Carlin, Stern, Dunson, Vehtari and Rubin, *Bayesian Data Analysis* (notation and models throughout; free online)
- McElreath, *Statistical Rethinking* (intuition, Modules 1, 4 and 5)
- Gelman, Hill and Vehtari, *Regression and Other Stories*; Gelman and Hill, *Data Analysis Using Regression and Multilevel/Hierarchical Models* (Module 5)
- MacKay, *Information Theory, Inference, and Learning Algorithms* (Modules 4 and 6; free online)
- Spiegelhalter, Abrams and Myles, *Bayesian Approaches to Clinical Trials and Health-Care Evaluation* (3.5, 6.4)

## Notes

- **Why this course exists.** Bayes' rule turns up in more than thirty courses here, but none taught how to build a full model, pool groups, compute a posterior and check it. Markov chain Monte Carlo was named in several and explained nowhere.
- **Why Tier 1.** It needs densities, means, variances and one 2×2 matrix inverse, and teaches the rest.
- **Scope discipline.** One owner per topic:

| Topic | Owner | Here |
|---|---|---|
| Conjugate models, credible intervals, predictive distributions, hierarchical models, Markov chain Monte Carlo, multilevel regression, model checking, Bayesian decisions | **this course** | Taught |
| Bayes' rule and the base-rate trap | [`prob-stat-refresher` 1.2](../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md) | 1.1 starts where it stops |
| Confidence intervals and hypothesis tests | [`prob-stat-refresher` 4.2](../prob-stat-refresher/lessons/04-02-confidence-intervals.md), [4.3](../prob-stat-refresher/lessons/04-03-hypothesis-testing.md) | Compared with, not taught |
| Whether degrees of belief should obey probability, and what constrains a prior | [`epistemology` 5.4](../epistemology/lessons/05-04-the-problem-of-priors.md) | 1.5 covers choosing one in practice |
| The quarrel between the schools; the likelihood principle; the philosophy of optional stopping | [`philosophy-of-science` 3.1](../philosophy-of-science/lessons/03-01-two-schools-of-statistical-inference.md), [3.2](../philosophy-of-science/lessons/03-02-the-likelihood-principle.md) | 6.4 computes what interim looks do |
| Ridge and lasso as the mode of a posterior | [`statistical-learning` 2.5](../statistical-learning/lessons/02-05-regularization-as-a-bayesian-prior.md) | 5.1 keeps the whole posterior |
| Kernels and support-vector machines | [`machine-learning` 2.4](../machine-learning/lessons/02-04-the-kernel-trick.md), [`statistical-learning` 4.2](../statistical-learning/lessons/04-02-rkhs-and-the-representer-theorem.md) | 5.6 reads a kernel as a covariance |
| The Kalman filter, and regimes | [`time-series` 4.2](../time-series/lessons/04-02-the-kalman-filter.md), [4.4](../time-series/lessons/04-04-regimes.md) | 2.1 is one step of it |
| Mixture models and the EM algorithm | [`statistical-learning` 6.3](../statistical-learning/lessons/06-03-mixture-models-and-em.md) | 4.3 draws the hidden labels instead |
| Variational autoencoders | [`deep-learning` 4.2](../deep-learning/lessons/04-02-variational-autoencoders.md) | 4.5 uses the same bound for a posterior |
| Thompson sampling | [`reinforcement-learning` 4.4](../reinforcement-learning/lessons/04-04-bandits-and-principled-exploration.md) | Cited in 6.4 |
| Random effects as an estimator for panels | [`econometrics` 4.2](../econometrics/lessons/04-02-first-differencing-random-effects.md) | 5.3 reads the same model as partial pooling |
| Decision theory and its critics | [`decision-theory`](../decision-theory/syllabus.md) | 6.3 takes expected loss as given |

- **Real data** are named where they are used and checked at the source when each lesson is written.
