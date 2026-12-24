# Bayesian Statistics · Reference Card

> Open book. This card is meant to be open while you work, including during
> quizzes. Nothing here is something you're expected to recall cold.

A toolkit for learning from data when you already know something: turn beliefs into
curves, update them, borrow strength between groups, compute what has no formula,
check the result, and decide. If you don't know where to start, use
[Which tool for which question](#which-tool-for-which-question).

## Notation

Letters are reused in this subject. The table lists the main second meanings.

| Symbol | Means | First used |
|---|---|---|
| $H_i$, $D$ | an explanation; the data. $D$ is also the variance between filled-in estimates (5.5) | [1.1](lessons/01-01-updating-a-belief.md) |
| $p(\theta)$, $p(y \mid \theta)$, $p(\theta \mid y)$ | prior, likelihood, posterior | [1.1](lessons/01-01-updating-a-belief.md) |
| $\propto$ | "equal up to a factor without $\theta$ in it" | [1.1](lessons/01-01-updating-a-belief.md) |
| $\theta$ | the unknown. $\theta_j$ is the true value in group $j$ | [1.2](lessons/01-02-estimating-a-proportion.md) |
| $a$, $b$ | parameters of a beta or gamma curve. In 6.3, $a$ is an action | [1.2](lessons/01-02-estimating-a-proportion.md) |
| $s$, $f$, $n$ | successes, failures, tries. $s$ is also a sample standard deviation (2.2) or the scale of a prior (3.3, 5.1, 5.6); $f$ is a false-positive rate (2.5), an unnormalized posterior (4.2) and an unknown curve (5.6) | [1.2](lessons/01-02-estimating-a-proportion.md) |
| $\tilde y$, $y^{\text{rep}}$ | a future observation; a fake data set | [1.4](lessons/01-04-predicting-the-next-one.md), [6.1](lessons/06-01-does-the-model-fit.md) |
| $m_0$, $s_0$; $m_1$, $s_1$ | mean and standard deviation of a normal prior; of the posterior | [2.1](lessons/02-01-averages-and-precision.md) |
| $\sigma$, $\sigma_j$ | standard deviation of one reading; standard error of group $j$'s estimate. In 6.5, a golfer's angle error | [2.1](lessons/02-01-averages-and-precision.md), [3.2](lessons/03-02-partial-pooling.md) |
| $\mu$, $\tau$ | mean of a population of groups; standard deviation *between* groups. $\mu$ is also the mean of the readings (2.2) and of a beta curve (1.4) | [3.1](lessons/03-01-the-case-for-shrinking.md), [3.2](lessons/03-02-partial-pooling.md) |
| $\nu$ | degrees of freedom of a $t$ curve | [2.2](lessons/02-02-when-the-spread-is-unknown.md) |
| $\lambda$ | rate of events. In 5.1, the penalty of ridge regression | [2.3](lessons/02-03-counts-and-rates.md) |
| $t$ | exposure (time, miles, people). In 6.2, the spread of a prior; $t_{n-1}$ is Student's curve | [2.3](lessons/02-03-counts-and-rates.md) |
| $\delta$, $\epsilon$ | difference between groups; the margin that does not matter. In 4.5, $\epsilon$ is a step size | [2.4](lessons/02-04-comparing-two-groups.md) |
| $\Phi(z)$ | area under the standard normal curve left of $z$ | [2.4](lessons/02-04-comparing-two-groups.md) |
| $\text{se}$, $\text{se}_+$ | standard error; sensitivity of a test | [2.5](lessons/02-05-what-more-data-can-and-cannot-settle.md) |
| $k$, $n_j$ | number of groups (3.1); members of group $j$. $k$ is also the year of a change (4.3) and $k(x, x')$ a covariance (5.6) | [3.1](lessons/03-01-the-case-for-shrinking.md), [3.4](lessons/03-04-rankings-and-small-groups.md) |
| $S$, $c$ | sum of squared distances from the average ($S_k$ in 4.3 is a running total); share kept when shrinking. $c$ is also a discount (1.5), a cell (5.4) and a threshold (6.4) | [3.1](lessons/03-01-the-case-for-shrinking.md) |
| $B_j$ | shrinkage factor | [3.2](lessons/03-02-partial-pooling.md) |
| $M$, $\theta^{(m)}$ | number of draws; the $m$-th draw. $M_1$, $M_2$ are models (6.2) | [4.1](lessons/04-01-answers-from-random-draws.md) |
| $w_m$, $q$ | weight of a draw; the curve that you draw from | [4.1](lessons/04-01-answers-from-random-draws.md) |
| $r$ | ratio in the Metropolis rule. Also the share who answered (5.4) and the radius of a golf ball (6.5) | [4.2](lessons/04-02-the-metropolis-algorithm.md) |
| $\hat R$, ESS | agreement of chains; effective sample size | [4.4](lessons/04-04-has-it-worked.md) |
| $V$, $\rho_k$ | variance between the chains' averages; correlation of draws $k$ steps apart. In 5.1, $V$ is the covariance of the slopes | [4.4](lessons/04-04-has-it-worked.md) |
| $z$ | standard score. In 5.4, what is known about a state | [4.4](lessons/04-04-has-it-worked.md) |
| $U$, $p$, $H$, $L$ | height, momentum, energy and number of steps in HMC. $L(a, \theta)$ is a loss (6.3) | [4.5](lessons/04-05-faster-samplers-and-approximations.md) |
| $\alpha$, $\beta$ | intercept and slope. In 6.4, $\alpha$ is an error rate | [5.1](lessons/05-01-regression-with-priors.md), [5.2](lessons/05-02-yes-or-no-outcomes.md) |
| $\eta$ | log odds | [5.2](lessons/05-02-yes-or-no-outcomes.md) |
| $\gamma_0$, $\gamma_1$, $u_j$ | group-level intercept, slope and predictor | [5.3](lessons/05-03-regression-in-groups.md) |
| $N_c$ | people in cell $c$ of the population | [5.4](lessons/05-04-from-an-odd-sample-to-a-population.md) |
| $W$, $T$ | average variance within chains (4.4) or within filled-in copies (5.5); total variance (5.5) or the feature tested in a check (6.1) | [4.4](lessons/04-04-has-it-worked.md) |
| $\ell$, $K$ | length scale of a curve; table of covariances. $K$ in 2.1 is the share of the way moved toward a reading | [5.6](lessons/05-06-unknown-curves.md) |
| $c_u$, $c_o$ | cost of one unit too few, one unit too many | [6.3](lessons/06-03-from-beliefs-to-decisions.md) |
| $\theta_0$, $\theta_1$, $w$ | value that counts as no success; value worth finding; discount on old data | [6.4](lessons/06-04-trials-that-learn.md) |
| $R$, $\sigma_d$ | radius of the hole; relative error of a putt's length | [6.5](lessons/06-05-one-analysis-from-start-to-finish.md) |

## Updating a belief

### Prior
What you believe about an unknown before the data at hand, written as probabilities.
*Introduced:* [1.1](lessons/01-01-updating-a-belief.md)

### Likelihood
How well each value of the unknown predicts the data that you got. A function of the unknown, with the data held fixed. It need not add to 1.
*Introduced:* [1.1](lessons/01-01-updating-a-belief.md)

### Posterior
The belief after the data: prior times likelihood, rescaled to add to 1. It is the whole answer. Means and intervals are summaries of it.
*Introduced:* [1.1](lessons/01-01-updating-a-belief.md)

### Odds form
New odds = old odds × likelihood ratio. On the log scale, evidence adds.
*Introduced:* [1.1](lessons/01-01-updating-a-belief.md)

### Beta distribution
A family of curves on 0 to 1, for proportions: $p(\theta) \propto \theta^{a-1}(1-\theta)^{b-1}$. Mean $\frac{a}{a+b}$. $\text{Beta}(1,1)$ is flat.
*Introduced:* [1.2](lessons/01-02-estimating-a-proportion.md)

### Conjugate prior
A prior that keeps its family when updated, so that updating is arithmetic. See [Conjugate updates](#conjugate-updates).
*Introduced:* [1.2](lessons/01-02-estimating-a-proportion.md)

### Prior sample size
How many observations a prior is worth: $a + b$ for a beta, $b$ units of exposure for a gamma, $\sigma^2/s_0^2$ readings for a normal.
*Introduced:* [1.2](lessons/01-02-estimating-a-proportion.md)

### Credible interval
An interval that contains the unknown with the stated probability, given data, model and prior. *Equal-tailed*: cuts the same share off each side.
*Introduced:* [1.3](lessons/01-03-reading-a-posterior.md)

### Highest-density interval
The shortest credible interval. It keeps the most plausible values. It changes if you change the scale.
*Introduced:* [1.3](lessons/01-03-reading-a-posterior.md)

### Credible vs confidence
A confidence interval comes from a recipe that catches the truth in 95 percent of repeated samples. A credible interval is a statement about this unknown. With much data and a weak prior their ends nearly agree.
*Introduced:* [1.3](lessons/01-03-reading-a-posterior.md)

### Posterior predictive distribution
The prediction for new data, averaged over everything you still believe about the parameter.
*Introduced:* [1.4](lessons/01-04-predicting-the-next-one.md)

### Rule of succession
After $s$ successes in $n$ tries, with a flat prior: $P(\text{next succeeds}) = \frac{s+1}{n+2}$.
*Introduced:* [1.4](lessons/01-04-predicting-the-next-one.md)

### Beta-binomial distribution
Number of successes in the next $m$ tries when the rate itself is uncertain. Wider than the binomial by the factor $\frac{a+b+m}{a+b+1}$ in variance.
*Introduced:* [1.4](lessons/01-04-predicting-the-next-one.md)

### Rule of three
No events in $n$ tries: the rate is below about $3/n$, with 95 percent.
*Introduced:* [1.4](lessons/01-04-predicting-the-next-one.md)

### Discounted prior
Old data counted at a fraction of their number, because the old setting was only partly like the new one.
*Introduced:* [1.5](lessons/01-05-where-priors-come-from.md), [6.4](lessons/06-04-trials-that-learn.md)

### Jeffreys' prior
A recipe for a prior that says the same thing in any units. For a proportion, $\text{Beta}(\frac12,\frac12)$.
*Introduced:* [1.5](lessons/01-05-where-priors-come-from.md)

### Prior predictive check
Draw from the prior, make fake data, and see whether they are absurd.
*Introduced:* [1.5](lessons/01-05-where-priors-come-from.md)

### Sensitivity analysis
Repeat the analysis with other defensible priors and show how the answer moves.
*Introduced:* [1.5](lessons/01-05-where-priors-come-from.md)

## The basic models

### Precision
One over the variance. When independent sources are combined, precisions add.
*Introduced:* [2.1](lessons/02-01-averages-and-precision.md)

### Normal-normal model
Normal prior, normal reading with known noise. The posterior mean is the average weighted by precision.
*Introduced:* [2.1](lessons/02-01-averages-and-precision.md)

### Joint posterior
The belief about several unknowns together.
*Introduced:* [2.2](lessons/02-02-when-the-spread-is-unknown.md)

### Marginalizing
Adding up (integrating) over the unknowns that you do not care about. In draws: ignore their columns.
*Introduced:* [2.2](lessons/02-02-when-the-spread-is-unknown.md)

### Robust model
A model in which wild readings can happen, usually with $t$ errors in place of normal ones. A reading at standard score $z$ gets weight proportional to $\frac{1}{\nu + z^2}$.
*Introduced:* [2.2](lessons/02-02-when-the-spread-is-unknown.md)

### Gamma distribution
A family of curves on the positive numbers, for rates: $p(\lambda) \propto \lambda^{a-1}e^{-b\lambda}$. Mean $\frac ab$, variance $\frac{a}{b^2}$. Here $b$ is a *rate*. Some software wants the scale $1/b$.
*Introduced:* [2.3](lessons/02-03-counts-and-rates.md)

### Gamma-Poisson model
Counts with an unknown rate. Add the events to $a$ and the exposure to $b$.
*Introduced:* [2.3](lessons/02-03-counts-and-rates.md)

### Negative binomial distribution
The next count when the rate is uncertain or varies. Variance above its mean.
*Introduced:* [2.3](lessons/02-03-counts-and-rates.md)

### Probability of superiority
$P(\theta_B > \theta_A \mid \text{data})$. It says nothing about how much better.
*Introduced:* [2.4](lessons/02-04-comparing-two-groups.md)

### Practical equivalence
The probability that a difference is too small to matter, with the margin fixed before the data.
*Introduced:* [2.4](lessons/02-04-comparing-two-groups.md)

### Normal approximation
With much data the posterior is close to normal around the maximum-likelihood estimate, and the prior no longer shows. Not true for what the data cannot see, or at the edge of the range.
*Introduced:* [2.5](lessons/02-05-what-more-data-can-and-cannot-settle.md)

### Identification
An unknown is identified if different values of it always give different data. If not, more of the same data never settles it.
*Introduced:* [2.5](lessons/02-05-what-more-data-can-and-cannot-settle.md)

## Groups

### James-Stein estimator
Pull every group's estimate toward the average by the share of the spread that noise explains. For four or more groups the expected total error is always smaller than with raw estimates.
*Introduced:* [3.1](lessons/03-01-the-case-for-shrinking.md)

### Hierarchical model
Data within groups, and groups drawn from a population. The population is the prior, and it is learned from the groups. Also *multilevel* model.
*Introduced:* [3.2](lessons/03-02-partial-pooling.md)

### Shrinkage factor
$B_j$, the share of the variance around the average that is noise. 1 = pull all the way, 0 = leave alone.
*Introduced:* [3.2](lessons/03-02-partial-pooling.md)

### Partial pooling
Between treating groups as separate (no pooling) and as one (complete pooling), with the data choosing the place.
*Introduced:* [3.2](lessons/03-02-partial-pooling.md)

### Exchangeability
Before the data, you could swap the groups' labels without changing what you expect. If you know a difference, model it.
*Introduced:* [3.2](lessons/03-02-partial-pooling.md)

### Empirical Bayes
Estimate the population's $\mu$ and $\tau$, then treat them as known. Fine for hundreds of groups, too sure of itself for a few.
*Introduced:* [3.3](lessons/03-03-how-much-to-pool.md)

### Half-normal prior
The right half of a normal curve. For a spread $\tau$: 95 percent lies below twice the scale.
*Introduced:* [3.3](lessons/03-03-how-much-to-pool.md)

### Small-sample extremes
In a list of averages, both ends belong mostly to groups with little data, because averages scatter by $\sigma/\sqrt n$.
*Introduced:* [3.4](lessons/03-04-rankings-and-small-groups.md)

### Winner's curse in estimates
The largest of many noisy estimates is too large on average. A shrunken estimate is not, if the prior describes the groups.
*Introduced:* [3.4](lessons/03-04-rankings-and-small-groups.md), [6.4](lessons/06-04-trials-that-learn.md)

### Log odds ratio
$\ln\frac{ad}{bc}$ from a two-by-two table. 0 = no effect.
*Introduced:* [3.5](lessons/03-05-combining-studies.md)

### Meta-analysis
Combining studies. *Common effect*: one truth. *Random effects*: each study has its own, around an average.
*Introduced:* [3.5](lessons/03-05-combining-studies.md)

### Publication bias
Studies appear more often when they look good, so the published average is too favorable, most of all for small studies.
*Introduced:* [3.5](lessons/03-05-combining-studies.md)

## Computing

### Monte Carlo
Replace integrals by averages over random draws.
*Introduced:* [4.1](lessons/04-01-answers-from-random-draws.md)

### Monte Carlo error
The error of the computation: $\text{sd}/\sqrt M$. It shrinks with more draws. The uncertainty about $\theta$ does not.
*Introduced:* [4.1](lessons/04-01-answers-from-random-draws.md)

### Importance sampling
Draw from one curve, weight the draws to represent another. Fails when a few weights dominate.
*Introduced:* [4.1](lessons/04-01-answers-from-random-draws.md)

### Metropolis algorithm
Propose a random step; accept with probability $\min(1, \text{ratio of prior} \times \text{likelihood})$; if rejected, count the old value again.
*Introduced:* [4.2](lessons/04-02-the-metropolis-algorithm.md)

### Detailed balance
In the target distribution, traffic from $a$ to $b$ equals traffic from $b$ to $a$. So the target stays put.
*Introduced:* [4.2](lessons/04-02-the-metropolis-algorithm.md)

### Markov chain Monte Carlo
Sampling with a chain of dependent draws whose long-run distribution is the posterior.
*Introduced:* [4.2](lessons/04-02-the-metropolis-algorithm.md)

### Gibbs sampler
Draw each unknown in turn, given the data and the current values of all the others.
*Introduced:* [4.3](lessons/04-03-gibbs-sampling.md)

### Full conditional
The posterior of one unknown given everything else. Find it by crossing out all factors that do not contain it.
*Introduced:* [4.3](lessons/04-03-gibbs-sampling.md)

### Data augmentation
Adding hidden quantities (labels, missing values) as unknowns because it makes every step easy.
*Introduced:* [4.3](lessons/04-03-gibbs-sampling.md), [5.5](lessons/05-05-missing-values.md)

### R-hat
Compares the spread of all chains together with the spread inside one. Demand below 1.01.
*Introduced:* [4.4](lessons/04-04-has-it-worked.md)

### Effective sample size
How many independent draws a dependent chain is worth. Aim for at least 400.
*Introduced:* [4.4](lessons/04-04-has-it-worked.md)

### Funnel
A posterior shape in which one unknown ($\tau$) sets the width for others. No single step size fits.
*Introduced:* [4.4](lessons/04-04-has-it-worked.md)

### Non-centered parameterization
Write $\theta_j = \mu + \tau z_j$ and sample $z_j$. Cures the funnel when groups have little data.
*Introduced:* [4.4](lessons/04-04-has-it-worked.md)

### Hamiltonian Monte Carlo
Roll a ball over the landscape of the negative log posterior and propose where it stops. Needs slopes, so continuous unknowns only.
*Introduced:* [4.5](lessons/04-05-faster-samplers-and-approximations.md)

### Leapfrog step
Half a push, a glide, half a push. It nearly conserves energy.
*Introduced:* [4.5](lessons/04-05-faster-samplers-and-approximations.md)

### Divergent transition
A warning that the simulated ball flew off. The chain is avoiding a region, and the answer may be biased.
*Introduced:* [4.5](lessons/04-05-faster-samplers-and-approximations.md)

### Laplace approximation
A normal curve at the peak with matching curvature. Better on a scale without limits (logs, log odds).
*Introduced:* [4.5](lessons/04-05-faster-samplers-and-approximations.md)

### Variational inference
Finds the closest member of a simple family. Fast. Usually too narrow.
*Introduced:* [4.5](lessons/04-05-faster-samplers-and-approximations.md)


## Regression and structure

### Ridge as a prior
A $N(0, s^2)$ prior on each slope gives ridge regression with penalty $\lambda = \sigma^2/s^2$. A double-exponential prior gives the lasso's peak.
*Introduced:* [5.1](lessons/05-01-regression-with-priors.md)

### Standardizing predictors
Subtract the mean, divide by the standard deviation. Then one prior scale makes sense for all slopes.
*Introduced:* [5.1](lessons/05-01-regression-with-priors.md)

### Logistic regression
A straight line for the log odds of a yes. One unit of $x$ multiplies the odds by $e^\beta$.
*Introduced:* [5.2](lessons/05-02-yes-or-no-outcomes.md)

### Separation
A predictor splits yes and no perfectly. Maximum likelihood runs off to infinity. A mild prior keeps it finite.
*Introduced:* [5.2](lessons/05-02-yes-or-no-outcomes.md)

### Multilevel regression
Each group has its own baseline, drawn around a line in group-level predictors. $\tau$ is what the predictors do not explain.
*Introduced:* [5.3](lessons/05-03-regression-in-groups.md)

### Varying slopes
Slopes that differ between groups, also drawn from a population.
*Introduced:* [5.3](lessons/05-03-regression-in-groups.md)

### Poststratification
Estimate each kind of person, then average with the population's proportions and not the sample's.
*Introduced:* [5.4](lessons/05-04-from-an-odd-sample-to-a-population.md)

### MRP
Multilevel regression and poststratification: a multilevel model fills the thin cells, the census adds them up. It repairs differences between cells and not within them.
*Introduced:* [5.4](lessons/05-04-from-an-odd-sample-to-a-population.md)

### Missing-data kinds
*Completely at random*: for no relevant reason. *At random*: for reasons you can see in the other variables. *Not at random*: because of the missing value itself.
*Introduced:* [5.5](lessons/05-05-missing-values.md)

### Multiple imputation
Several filled-in copies, each with holes drawn from the model, analyzed separately and combined by Rubin's rules.
*Introduced:* [5.5](lessons/05-05-missing-values.md)

### Missing-data sensitivity
Assume that the missing differ from the seen by a stated amount, and see when the conclusion changes.
*Introduced:* [5.5](lessons/05-05-missing-values.md)

### Gaussian process
A prior over curves: values at any set of points are jointly normal, with a covariance that fades with distance.
*Introduced:* [5.6](lessons/05-06-unknown-curves.md)

### Length scale
How fast the tie between two points of a curve fades. The correlation is $0.61$ at one length scale, $0.14$ at two and $0.01$ at three.
*Introduced:* [5.6](lessons/05-06-unknown-curves.md)

## Checking and deciding

### Posterior predictive check
Let the fitted model make fake data. Whatever tells them from the real data is what the model lacks. Test features that the model was not fitted to.
*Introduced:* [6.1](lessons/06-01-does-the-model-fit.md)

### Leave-one-out
Predict each point from the others, and add up the logs of the probabilities given to what happened. Higher is better.
*Introduced:* [6.2](lessons/06-02-comparing-models.md)

### Marginal likelihood
The probability a model gave to all the data, averaged over its *prior*. Vague priors make it small.
*Introduced:* [6.2](lessons/06-02-comparing-models.md)

### Bayes factor
Ratio of two marginal likelihoods. Turns prior odds of models into posterior odds.
*Introduced:* [6.2](lessons/06-02-comparing-models.md)

### Lindley's paradox
With much data a result can be "significant" and yet favor the point hypothesis, because the vague alternative predicted even worse.
*Introduced:* [6.2](lessons/06-02-comparing-models.md)

### Stacking
Weights for combining models, chosen so that the mixture predicts held-out data best.
*Introduced:* [6.2](lessons/06-02-comparing-models.md)

### Expected loss
The loss of an action, averaged over the posterior. Choose the action with the smallest.
*Introduced:* [6.3](lessons/06-03-from-beliefs-to-decisions.md)

### Quantile rule
If too low costs $c_u$ per unit and too high $c_o$, choose the quantile $\frac{c_u}{c_u + c_o}$.
*Introduced:* [6.3](lessons/06-03-from-beliefs-to-decisions.md)

### Value of information
What you expect to lose now, minus what you would lose if you knew the truth first. An upper limit on the worth of any study.
*Introduced:* [6.3](lessons/06-03-from-beliefs-to-decisions.md)

### Stopping rule
The rule for when to end a trial. If it uses only data already seen, the posterior does not depend on it. Error rates do.
*Introduced:* [6.4](lessons/06-04-trials-that-learn.md)

### Operating characteristics
How a design behaves in imagined worlds: false successes when nothing works, power when something does. Found by simulation.
*Introduced:* [6.4](lessons/06-04-trials-that-learn.md)

### Predictive probability of success
The chance, given the data so far, that the finished trial will meet its goal.
*Introduced:* [6.4](lessons/06-04-trials-that-learn.md)

### Generative model
A model built from how the data come about, so that its parameters mean something outside the data.
*Introduced:* [6.5](lessons/06-05-one-analysis-from-start-to-finish.md)

## Formulas and rules

### Which tool for which question

| Question | Tool | Lesson |
|---|---|---|
| How far should this evidence move me? | odds form | [1.1](lessons/01-01-updating-a-belief.md) |
| What is this proportion? | beta curve | [1.2](lessons/01-02-estimating-a-proportion.md) |
| What is this rate per year or per head? | gamma curve | [2.3](lessons/02-03-counts-and-rates.md) |
| What is this average? | precision weighting; $t$ if the noise is unknown | [2.1](lessons/02-01-averages-and-precision.md), [2.2](lessons/02-02-when-the-spread-is-unknown.md) |
| What will happen next? | predictive distribution | [1.4](lessons/01-04-predicting-the-next-one.md) |
| Is B better than A, and enough? | posterior of the difference | [2.4](lessons/02-04-comparing-two-groups.md) |
| Would more data help? | look for what is not identified | [2.5](lessons/02-05-what-more-data-can-and-cannot-settle.md) |
| Many small groups to estimate or rank | partial pooling | [3.2](lessons/03-02-partial-pooling.md), [3.4](lessons/03-04-rankings-and-small-groups.md) |
| Several studies of one question | random effects, prediction for a new study | [3.5](lessons/03-05-combining-studies.md) |
| No formula for the posterior | Gibbs if the pieces are easy, else HMC | [4.3](lessons/04-03-gibbs-sampling.md), [4.5](lessons/04-05-faster-samplers-and-approximations.md) |
| Can I trust the draws? | R-hat, ESS, divergences | [4.4](lessons/04-04-has-it-worked.md) |
| Yes-or-no outcome with predictors | logistic regression | [5.2](lessons/05-02-yes-or-no-outcomes.md) |
| A crooked sample | MRP | [5.4](lessons/05-04-from-an-odd-sample-to-a-population.md) |
| Holes in the data | impute from a model, ask why | [5.5](lessons/05-05-missing-values.md) |
| A curve of unknown shape | Gaussian process | [5.6](lessons/05-06-unknown-curves.md) |
| Is the model any good? | predictive check | [6.1](lessons/06-01-does-the-model-fit.md) |
| Which model? | leave-one-out | [6.2](lessons/06-02-comparing-models.md) |
| What should I do? | expected loss | [6.3](lessons/06-03-from-beliefs-to-decisions.md) |
| May I look at the trial early? | simulate the plan | [6.4](lessons/06-04-trials-that-learn.md) |

### Conjugate updates

| Data | Prior | Posterior |
|---|---|---|
| $s$ successes, $f$ failures | $\text{Beta}(a, b)$ | $\text{Beta}(a + s,\ b + f)$ |
| $y$ events in exposure $t$ | $\text{Gamma}(a, b)$ | $\text{Gamma}(a + y,\ b + t)$ |
| average $\bar y$ of $n$ readings, $\sigma$ known | $N(m_0, s_0^2)$ | precisions add: $\frac{1}{s_0^2} + \frac{n}{\sigma^2}$ |
| $n$ readings, $\sigma$ unknown | flat in $\mu$, $\log\sigma$ | $\mu \sim \bar y + \frac{s}{\sqrt n}t_{n-1}$ |

*([1.2](lessons/01-02-estimating-a-proportion.md), [2.1](lessons/02-01-averages-and-precision.md), [2.2](lessons/02-02-when-the-spread-is-unknown.md), [2.3](lessons/02-03-counts-and-rates.md))*

### Beta curve facts

Mean $m = \frac{a}{a+b}$, variance $\frac{m(1-m)}{a+b+1}$, peak $\frac{a-1}{a+b-2}$ (for $a, b > 1$).

From a mean $m$ and standard deviation $s$: $a + b = \frac{m(1-m)}{s^2} - 1$, then $a = m(a+b)$.

Weight of the prior in the posterior mean: $\frac{a+b}{a+b+n}$.

*([1.2](lessons/01-02-estimating-a-proportion.md), [1.5](lessons/01-05-where-priors-come-from.md))*

### Normal updating

$$m_1 = \frac{m_0/s_0^2 + y/\sigma^2}{1/s_0^2 + 1/\sigma^2}, \qquad \frac{1}{s_1^2} = \frac{1}{s_0^2} + \frac{1}{\sigma^2}$$

Same thing as a step: $m_1 = m_0 + K(y - m_0)$ with $K = \frac{s_0^2}{s_0^2+\sigma^2}$. Next reading: variance $s_1^2 + \sigma^2$. For $n$ readings replace $\sigma^2$ by $\sigma^2/n$.
*([2.1](lessons/02-01-averages-and-precision.md))*

### Predicting the next count

With posterior $\text{Gamma}(A, B)$ and one more unit of exposure: mean $\frac AB$, variance $\frac AB\left(1 + \frac1B\right)$, $P(0) = \left(\frac{B}{B+1}\right)^A$.
*([2.3](lessons/02-03-counts-and-rates.md))*

### Comparing two groups

$$P(\theta_B > \theta_A) \approx \Phi\!\left(\frac{m_B - m_A}{\sqrt{s_A^2 + s_B^2}}\right)$$

Small counts: draw from both posteriors and count.
*([2.4](lessons/02-04-comparing-two-groups.md))*

### Correcting for an imperfect test

Share infected $\pi = \frac{p - f}{\text{se}_+ - f}$, with $p$ the share positive, $f$ the false-positive rate and $\text{se}_+$ the sensitivity.
*([2.5](lessons/02-05-what-more-data-can-and-cannot-settle.md))*

### Shrinkage formulas

$$\begin{gathered}B_j = \frac{\sigma_j^2}{\sigma_j^2+\tau^2}, \qquad \hat\theta_j = B_j\,\mu + (1 - B_j)\,y_j, \\[4pt] \text{variance } \sigma_j^2(1 - B_j)\end{gathered}$$

- With $n_j$ members: $\sigma_j^2 = \sigma^2/n_j$. Own data and the average count equally at $n_j = \sigma^2/\tau^2$.
- Average: $\hat\mu$ weights each group by $\frac{1}{\sigma_j^2+\tau^2}$.
- Rough $\tau^2$: variance of the estimates minus the typical squared standard error (zero if negative).
- James–Stein: keep the share $1 - \frac{(k-3)\sigma^2}{S}$.
- A new group: $N(\mu, \tau^2)$, plus the doubt about $\mu$.

(The variance is for known $\mu$ and $\tau$.)
*([3.1](lessons/03-01-the-case-for-shrinking.md), [3.2](lessons/03-02-partial-pooling.md), [3.4](lessons/03-04-rankings-and-small-groups.md))*

### Prior for a spread

Use a [half-normal](#half-normal-prior) on $\tau$, with twice the scale at the largest spread you find believable. Never $1/\tau$: the posterior collapses at zero. A very wide prior means "hardly pool".
*([3.3](lessons/03-03-how-much-to-pool.md))*

### Combining trials

Log odds ratio $y = \ln\frac{ad}{bc}$, $\text{se} = \sqrt{\frac1a+\frac1b+\frac1c+\frac1d}$. Weights $\frac{1}{\sigma_j^2}$ (common effect) or $\frac{1}{\sigma_j^2+\tau^2}$ (random effects). Range for a new trial: $\mu \pm 1.96\sqrt{V_\mu + \tau^2}$.
*([3.5](lessons/03-05-combining-studies.md))*

### Accuracy of draws

| Quantity | Formula |
|---|---|
| Error of a mean | $\text{sd}/\sqrt{\text{ESS}}$ |
| Error of a probability | $\sqrt{p(1-p)/\text{ESS}}$ |
| ESS of a chain | $M/(1 + 2\sum_k\rho_k)$ |
| ESS of weighted draws | $(\sum w)^2/\sum w^2$ |
| R-hat | $\sqrt{\left(\frac{n-1}{n}W + V\right)/W}$ |

$W$: average variance within chains. $V$: variance of the chain averages.
*([4.1](lessons/04-01-answers-from-random-draws.md), [4.4](lessons/04-04-has-it-worked.md))*

### Sampler settings and warnings

| Sign | Meaning | Do |
|---|---|---|
| Metropolis accepts over 90% | steps too small | larger steps |
| Metropolis accepts under 10% | steps too large | smaller steps |
| R-hat above 1.01 | chains disagree | find out where |
| ESS below 400 | too few useful draws | longer run or new form |
| Divergences | region not entered | non-centered form |
| Low ESS for $\tau$ | funnel | non-centered form |

*([4.2](lessons/04-02-the-metropolis-algorithm.md), [4.4](lessons/04-04-has-it-worked.md), [4.5](lessons/04-05-faster-samplers-and-approximations.md))*

### Leapfrog arithmetic

$p \leftarrow p - \frac\epsilon2\nabla U(\theta)$, then $\theta \leftarrow \theta + \epsilon p$, then $p \leftarrow p - \frac\epsilon2\nabla U(\theta)$. Accept with probability $\min(1, e^{H_{\text{old}} - H_{\text{new}}})$, where $H = U + \frac12|p|^2$ and $U = -\ln(\text{prior}\times\text{likelihood})$.
*([4.5](lessons/04-05-faster-samplers-and-approximations.md))*

### Regression with priors

$$\hat\beta = \left(X^\top X + \tfrac{\sigma^2}{s^2}I\right)^{-1}X^\top y$$

A new case has variance $\sigma^2 + x^\top V x$: scatter plus doubt about the line.
*([5.1](lessons/05-01-regression-with-priors.md))*

### Log odds

| Log odds | −5 | −3 | −2 | −1 | 0 | 1 | 2 | 3 | 5 |
|---|---|---|---|---|---|---|---|---|---|
| Probability | .007 | .05 | .12 | .27 | .50 | .73 | .88 | .95 | .993 |

$p = \frac{1}{1 + e^{-\eta}}$. One unit of $x$ moves $p$ by at most $\beta/4$. Usual prior for a standardized or yes-or-no predictor: $N(0, 2.5^2)$.
*([5.2](lessons/05-02-yes-or-no-outcomes.md))*

### Group-level line

$\alpha_j \sim N(\gamma_0 + \gamma_1 u_j, \tau^2)$. Estimate: $(1 - B_j)\times$ own data $+\,B_j\times$ the line. The line is learned from the number of *groups*. Correlation of two members of a group: $\frac{\tau^2}{\tau^2+\sigma^2}$.
*([5.3](lessons/05-03-regression-in-groups.md))*

### Reweighting a sample

$$\theta = \frac{\sum_c N_c\theta_c}{\sum_c N_c}$$

Bias left in a cell where a share $r$ answered: $(1-r)(p_1 - p_0)$, the gap between answerers and others. It does not shrink with $n$.
*([5.4](lessons/05-04-from-an-odd-sample-to-a-population.md))*

### Rubin's rules

Estimate: the average over the $m$ filled-in copies. Total variance $T = W + \left(1 + \frac1m\right)D$, with $W$ the average squared standard error and $D$ the variance between estimates.
*([5.5](lessons/05-05-missing-values.md))*

### Gaussian process formulas

$k(x, x') = s^2 e^{-(x-x')^2/(2\ell^2)}$. At $1$, $2$, $3$ length scales it is $0.61$, $0.14$, $0.01$ of $s^2$.

$$\begin{gathered}\text{mean } k_\star^\top(K+\sigma^2I)^{-1}y, \\ \text{variance } s^2 - k_\star^\top(K+\sigma^2I)^{-1}k_\star\end{gathered}$$

*([5.6](lessons/05-06-unknown-curves.md))*

### Comparing models

| | Leave-one-out | Bayes factor |
|---|---|---|
| Asks | who predicts better? | how far do beliefs move? |
| Averages over | the posterior | the prior |
| Vague prior | hardly matters | can decide everything |
| Report | difference ± standard error | with other priors too |

Standard error of a difference: $\sqrt n$ times the standard deviation of the $n$ pointwise differences. The most that $z = 2$ can say against a point hypothesis is a factor of $e^2 = 7.4$.
*([6.2](lessons/06-02-comparing-models.md))*

### Best guess for each loss

| Loss | Report |
|---|---|
| squared error | mean |
| absolute error | median |
| $c_u$ per unit too low, $c_o$ too high | quantile $\frac{c_u}{c_u+c_o}$ |

$\text{EVPI} = \min_a E[L(a,\theta)] - E[\min_a L(a,\theta)]$
*([6.3](lessons/06-03-from-beliefs-to-decisions.md))*

### Price of looking

Chance that a useless drug is declared a success (flat prior, equally spaced looks):

| Looks | $P > 0.95$ | $P > 0.975$ | $P > 0.99$ |
|---|---|---|---|
| 1 | 5% | 2.5% | 1% |
| 5 | 13% | 7% | 3.1% |
| 20 | 21% | 12% | 5.8% |

With five looks, about $0.992$ at each holds it to 2.5 percent.
*([6.4](lessons/06-04-trials-that-learn.md))*

### Steps of an analysis

Question and decision → model of how the data arise → priors and what they predict → fit, and check the computation → check the fit → compare and improve for a reason → repeat until the flaws do not matter → decide and report everything.
*([6.5](lessons/06-05-one-analysis-from-start-to-finish.md))*

### What to report

Effect with an interval; model and priors in units; results under other priors; R-hat, ESS, divergences; a check of the fit; how the data were collected and what is missing; models that were dropped; what it means for the decision.
*([6.5](lessons/06-05-one-analysis-from-start-to-finish.md))*

### Numbers worth knowing

| Case | Result | Lesson |
|---|---|---|
| Vaccine trial, 8 against 162 cases | 95.0% effective (90.3 to 97.6) | [1.5](lessons/01-05-where-priors-come-from.md) |
| Newcomb's light, normal and $t$ model | 26.2 and 27.4; modern value 33.0 | [2.2](lessons/02-02-when-the-spread-is-unknown.md) |
| Horse kicks | 122 deaths in 200 corps-years; the counts fit one rate, but one corps had 24 | [2.3](lessons/02-03-counts-and-rates.md), [6.1](lessons/06-01-does-the-model-fit.md) |
| Santa Clara antibody study | 50 of 3,330 positive; 0.1 to 1.9% infected | [2.5](lessons/02-05-what-more-data-can-and-cannot-settle.md) |
| Batting averages | total squared error 3.5 times smaller after shrinking | [3.1](lessons/03-01-the-case-for-shrinking.md) |
| Eight schools | A: raw 28, pooled about 11 | [3.3](lessons/03-03-how-much-to-pool.md) |
| Magnesium | seven trials: odds ratio 0.47; ISIS-4: 1.06 | [3.5](lessons/03-05-combining-studies.md) |
| Coal mines | 3.1 to 0.9 disasters a year, around 1891 | [4.3](lessons/04-03-gibbs-sampling.md) |
| O-rings | odds of damage ×1.26 per degree colder | [5.2](lessons/05-02-yes-or-no-outcomes.md) |
| Radon | soil explains three quarters of the variance between counties | [5.3](lessons/05-03-regression-in-groups.md) |
| Putting | angle error 1.5 degrees; for today's professionals 1.0 | [6.5](lessons/06-05-one-analysis-from-start-to-finish.md) |

## Assumed, not taught here

| Fact | Where it's taught |
|---|---|
| Bayes' rule and conditional probability | [`prob-stat-refresher` 1.2](../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md) |
| Mean, variance, covariance; variances of independent sums add | [`prob-stat-refresher` 2.1](../prob-stat-refresher/lessons/02-01-expectation-variance-moments.md), [`prob-stat-refresher` 3.1](../prob-stat-refresher/lessons/03-01-joint-distributions-covariance.md) |
| Binomial, Poisson and normal distributions | [`prob-stat-refresher` 2.2](../prob-stat-refresher/lessons/02-02-discrete-distributions.md), [`prob-stat-refresher` 2.3](../prob-stat-refresher/lessons/02-03-continuous-distributions.md) |
| Student's $t$, confidence intervals, $p$-values | [`prob-stat-refresher` 4.4](../prob-stat-refresher/lessons/04-04-sampling-distributions-t-and-chi-square.md), [`prob-stat-refresher` 4.2](../prob-stat-refresher/lessons/04-02-confidence-intervals.md), [`prob-stat-refresher` 4.3](../prob-stat-refresher/lessons/04-03-hypothesis-testing.md) |
| Maximum likelihood | [`prob-stat-refresher` 4.1](../prob-stat-refresher/lessons/04-01-estimation-and-mle.md), [`econometrics` 5.1](../econometrics/lessons/05-01-maximum-likelihood-estimation.md) |
| Law of large numbers and the $1/\sqrt n$ rule | [`prob-stat-refresher` 3.2](../prob-stat-refresher/lessons/03-02-sums-and-law-of-large-numbers.md) |
| Least squares (5.1, 5.3) | [`econometrics` 1.3](../econometrics/lessons/01-03-ols-algebra-geometry-projection.md) |
| Matrix products and inverses (5.1, 5.6) | [inverse](../linalg-refresher/reference.md#inverse) |
| Integrals over a curve, area as probability | [integrals](../calc-refresher/reference.md#the-fundamental-theorem) |
| Logs and exponentials | [log laws](../precalculus/reference.md#exponent-and-logarithm-algebra) |

The gamma function $\Gamma(a)$ in 2.3 is the factorial made continuous: $\Gamma(n) = (n-1)!$. You never need its value here. It only makes the area equal to 1.

## Pitfalls

### Reading a posterior
- A probability that B is better says nothing about *how much* better. *([2.4](lessons/02-04-comparing-two-groups.md))*
- "Certain" is not "large", and "uncertain" is not "zero". *([1.3](lessons/01-03-reading-a-posterior.md), [5.1](lessons/05-01-regression-with-priors.md))*
- An interval is right *given the model*. Errors that all readings share are invisible from inside. *([2.2](lessons/02-02-when-the-spread-is-unknown.md), [2.5](lessons/02-05-what-more-data-can-and-cannot-settle.md))*
- When prior and data clash, the normal model gets surer, not less sure. Look for the mistake. *([2.1](lessons/02-01-averages-and-precision.md))*
- A flat prior is flat only in the units you chose. *([1.5](lessons/01-05-where-priors-come-from.md))*

### Groups and rankings
- The best and the worst of a list are mostly the smallest groups. *([3.4](lessons/03-04-rankings-and-small-groups.md))*
- A best estimate of $\tau = 0$ is not proof that all groups are equal. *([3.3](lessons/03-03-how-much-to-pool.md))*
- Random effects gives small studies a large say. Look for effects that fade as studies grow. *([3.5](lessons/03-05-combining-studies.md))*
- For a question about groups, count groups and not members. *([5.3](lessons/05-03-regression-in-groups.md))*
- Do not trust the best of twenty comparisons at face value. *([2.4](lessons/02-04-comparing-two-groups.md), [3.4](lessons/03-04-rankings-and-small-groups.md))*

### Computing
- Rejected Metropolis steps must be counted again. *([4.2](lessons/04-02-the-metropolis-algorithm.md))*
- Chains that agree can all be wrong. Start them far apart. *([4.4](lessons/04-04-has-it-worked.md))*
- More draws make the computation more exact and the conclusion no surer. *([4.1](lessons/04-01-answers-from-random-draws.md))*
- Sampling trouble is often a sign of a poor model. *([4.4](lessons/04-04-has-it-worked.md))*

### Models and data
- Never fit only the cases in which something happened. *([5.2](lessons/05-02-yes-or-no-outcomes.md))*
- A huge crooked sample is still crooked. *([5.4](lessons/05-04-from-an-odd-sample-to-a-population.md))*
- Filling holes with averages creates false certainty. *([5.5](lessons/05-05-missing-values.md))*
- "Missing at random" means "explained by what you see", and no test can confirm it. *([5.5](lessons/05-05-missing-values.md))*
- Far from the data, a curve shows you the prior. *([5.2](lessons/05-02-yes-or-no-outcomes.md), [5.6](lessons/05-06-unknown-curves.md))*

### Checking, comparing, deciding
- A check on a feature that the model was fitted to always passes. *([6.1](lessons/06-01-does-the-model-fit.md))*
- Do not use Bayes factors with vague priors. *([6.2](lessons/06-02-comparing-models.md))*
- 95 percent is not a decision rule. Put in the costs. *([6.3](lessons/06-03-from-beliefs-to-decisions.md))*
- Results of trials that stopped early are exaggerated. *([6.4](lessons/06-04-trials-that-learn.md))*
