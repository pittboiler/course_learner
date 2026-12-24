# Bayesian Statistics · Lesson 4.5: Faster samplers and approximations

> ⏱ ~15 min · Module 4: Computing a posterior · Builds on: [4.2 The Metropolis algorithm](04-02-the-metropolis-algorithm.md), [4.4 Has it worked?](04-04-has-it-worked.md), [2.5 What more data can and cannot settle](02-05-what-more-data-can-and-cannot-settle.md) · Unlocks: [5.3 Regression in groups](05-03-regression-in-groups.md), [5.6 Unknown curves](05-06-unknown-curves.md)

## Why this matters

A Metropolis walker in one dimension is fine. In a hundred dimensions it is a drunk in a dark warehouse. Almost every direction leads somewhere worse, so it must take tiny steps, and tiny steps get nowhere. Modern programs such as Stan and PyMC handle thousands of unknowns because they use a better walker, one that feels the slope of the ground. This lesson explains how it works, so that you know what the program is doing and what its warnings mean. It also covers the approximations that people use when even this is too slow.

## The idea

Turn the posterior upside down. High probability becomes a valley. Put a ball at your current place and give it a push in a random direction. It rolls along the valley floor, up one side, slows, turns and comes back. After a while, stop it. That is your proposal.

The ball has gone a long way, and it is still in the valley, because the slope kept steering it. A random walker would have climbed out and been rejected.

The push is new each time, so the ball visits everything. The physics is ordinary mechanics, and energy conservation does the work that rejection did before.

## The formal version

**Hamiltonian Monte Carlo (HMC).** Define a height $U(\theta) = -\ln[p(\theta)\,p(y \mid \theta)]$. Give each unknown a *momentum* drawn from $N(0, 1)$, and call the list of them $p$. (A bare $p$ is now a momentum. $p(\cdot)$ with brackets is still a density.) The energy is $H = U(\theta) + \frac12|p|^2$. Follow the motion in $L$ small steps of size $\epsilon$. One [**leapfrog**](../reference.md#leapfrog-step) step is

$$p \leftarrow p - \tfrac\epsilon2\nabla U(\theta), \qquad \theta \leftarrow \theta + \epsilon\,p, \qquad p \leftarrow p - \tfrac\epsilon2\nabla U(\theta),$$

where $\nabla U$ is the list of slopes of $U$, one for each unknown. At the end the new place is accepted with probability

$$\boxed{\ \min\!\left(1,\; e^{\,H_{\text{old}} - H_{\text{new}}}\right)\ }$$

*In words:* half a push, a glide, half a push. In exact mechanics the energy would not change and every proposal would be accepted. The small error of the steps is what the last line corrects. This is [**HMC**](../reference.md#hamiltonian-monte-carlo). Stan's version chooses $L$ by itself, stopping when the path begins to turn back.

**A warning to respect.** Where the valley is far narrower than $\epsilon$, the ball flies off and the energy explodes. The program reports a [**divergence**](../reference.md#divergent-transition). It marks a region that the chain cannot enter, such as the neck of a funnel. Even a few divergences mean that the answer may be biased. Rewrite the model ([4.4](04-04-has-it-worked.md)).

**Approximations instead of draws.**

| Method | What it does | Weak point |
|---|---|---|
| [Laplace](../reference.md#laplace-approximation) | Normal curve at the peak, with matching curvature | Skewed posteriors |
| [Variational](../reference.md#variational-inference) | Finds the closest curve $q$ within a simple family | Usually too narrow |

"Closest" means the $q$ with the smallest average of $\ln\frac{q(\theta)}{p(\theta \mid y)}$ over $q$, the Kullback–Leibler divergence of [`information-theory` 1.4](../../information-theory/lessons/01-04-relative-entropy-kl-jensen.md). It turns sampling into optimization, which is fast.

## Picture

![Contours of a long, narrow, tilted posterior. A random-walk chain takes many short steps and covers one end. A single HMC path, a smooth curve, runs from one end of the valley to the other.](assets/04-05-fig1.svg)

## Worked examples

**Example 1: one leapfrog step.** Take a standard normal posterior, so $U = \theta^2/2$ and $\nabla U = \theta$. Start at $\theta = 1$, $p = 1$, with $\epsilon = 0.5$:

$$\begin{gathered}p = 1 - 0.25\times1 = 0.75, \quad \theta = 1 + 0.5\times0.75 = 1.375, \\[4pt] p = 0.75 - 0.25\times1.375 = 0.41.\end{gathered}$$

The energy was $1.000$ and is now $1.028$. Accept with probability $e^{-0.028} = 0.97$, after a move of $0.375$ in a direction that was not blind.

**Example 2 (why you'd care): a hundred dimensions.** The target is 100 independent standard normals. Both methods are tuned reasonably well, and both get 20,000 evaluations of the density or its slope.

| | Accepted | Independent draws (ESS) |
|---|---|---|
| Random-walk Metropolis | 24% | 70 |
| HMC, 5 steps of 0.3 | 91% | 3,000 |

HMC gives over 40 times as much here, and the gap grows with dimension. For a random walk the number of steps per useful draw grows like the number of unknowns $d$. For HMC it grows roughly like $d^{1/4}$. The price is that HMC needs slopes. Software finds them automatically, but the unknowns must be continuous. A change point or a label has no slope, so average it out or use Gibbs.

**How wrong is a fast approximation?** The simplest variational family treats all unknowns as independent. Suppose the truth is two standard normals with correlation $0.9$. The approximation gets the means right and gives each a standard deviation of $\sqrt{1 - 0.81} = 0.44$ instead of 1. An honest interval of $\pm2$ becomes $\pm0.9$. For a quick look or for picking a model to study, this can be fine. For a decision that depends on the risk, it is not.

## Watch out

- **You might think** a good sampler removes the need for checks. HMC fails more loudly, which is a virtue. Still read $\hat R$, ESS and the divergences every time.
- **You might think** you can cure divergences by making $\epsilon$ smaller. Sometimes. If they persist, the shape is the problem.
- **You might think** the highest point of the posterior is where the draws should be. In 100 dimensions almost no draws are near it. For 100 standard normals the distance from the center is about 10, give or take less than 1. The peak is high, but there is hardly any room there.

## One-liner

> HMC lets the slope of the posterior carry the walker a long way at once; when it reports trouble, believe it.

## Problems

**P1 (🟢)** Do one more leapfrog step from Example 1: start from $\theta = 1.375$, $p = 0.406$, with $\epsilon = 0.5$. Find the new $\theta$ and $p$ and the energy. Which way is the ball now moving?

**P2 (🟡)** Choose a method for each and say why: exact formula, Gibbs, HMC, Laplace, or variational. (a) A proportion with a beta prior. (b) A hierarchical regression with 300 unknowns. (c) A model with 50 million users, refitted every night, to rank films. (d) A mixture with a hidden label for each of 200 people. (e) A logistic regression with three unknowns and 100,000 cases.

**P3 (🔴, optional)** The streptomycin death rate has posterior $\text{Beta}(5, 52)$, whose exact 95 percent interval is $0.030$ to $0.173$. (a) The peak is at $\frac{4}{55}$. The Laplace approximation there has standard deviation $\sqrt{m(1-m)/55}$. Compute the interval. (b) On the log-odds scale the peak is at $\ln\frac{5}{52}$ with standard deviation $\sqrt{\frac15 + \frac1{52}} = 0.468$. Compute that interval and turn it back into rates. (c) Which is better, and why?

<details>
<summary>Solutions</summary>

**P1.** $p = 0.406 - 0.344 = 0.0625$, $\theta = 1.375 + 0.031 = 1.406$, $p = 0.0625 - 0.352 = -0.289$. Energy: $\frac12(1.406^2 + 0.289^2) = 1.031$. It has reached the top of its climb and is rolling back.

**P2.** (a) Formula. (b) HMC: many continuous unknowns, tied together. (c) Variational: the ranking needs means, quickly, and nobody will act on the width of the interval. (d) Gibbs, or average out the labels and use HMC. (e) Laplace: with so much data for so few unknowns the posterior is very nearly normal.

**P3.** (a) $0.073 \pm 1.96\times0.035$: from $0.004$ to $0.141$. (b) $-2.34 \pm 0.92$: from $-3.26$ to $-1.42$, which is $0.037$ to $0.194$. (c) The second. Its errors are $+0.007$ and $+0.021$, against $-0.026$ and $-0.032$. The posterior is lopsided on the scale of rates and much closer to normal on the log-odds scale.

</details>

## Flashback

**From [4.4](04-04-has-it-worked.md):** Four chains have average within-variance 9, and the variance between their averages is $0.09$. The chains are long. Find $\hat R$. Good enough?

<details>
<summary>Solution</summary>

$\sqrt{(9 + 0.09)/9} = 1.005$. Yes, below $1.01$. Check the ESS too.

</details>

## Connections

- **Backward:** The accept step is that of [4.2](04-02-the-metropolis-algorithm.md), with energy in place of prior times likelihood. Laplace is the approximation of [2.5](02-05-what-more-data-can-and-cannot-settle.md).
- **Forward:** Logistic and multilevel regressions ([5.2](05-02-yes-or-no-outcomes.md), [5.3](05-03-regression-in-groups.md)) are fitted this way in practice.
- **Sideways:** The motion is that of [`analytical-mechanics` 2.3](../../analytical-mechanics/lessons/02-03-energy-and-hamiltonian.md), with the log posterior as the landscape. The variational idea returns as the training goal in [`deep-learning` 4.2](../../deep-learning/lessons/04-02-variational-autoencoders.md).
