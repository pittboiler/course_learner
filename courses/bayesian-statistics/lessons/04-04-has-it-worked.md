# Bayesian Statistics · Lesson 4.4: Has it worked?

> ⏱ ~15 min · Module 4: Computing a posterior · Builds on: [4.2 The Metropolis algorithm](04-02-the-metropolis-algorithm.md), [4.3 Gibbs sampling](04-03-gibbs-sampling.md), [3.3 How much to pool](03-03-how-much-to-pool.md) · Unlocks: [6.5 One analysis from start to finish](06-05-one-analysis-from-start-to-finish.md)

## Why this matters

A sampler always gives you numbers. It gives them when it has worked, and also when it has spent the night in one corner of the space. There is no error message. The averages have decimals and the plots have curves. So nobody should believe a chain because it finished. This lesson is the short list of checks that you should see in any report of a Bayesian analysis, and must run in your own.

## The idea

You cannot prove that a chain has explored everything. You can catch it failing.

Send out several explorers from very different places. If they all come back with the same map, good. If each has a different map, at least some of them never left home. One explorer alone can never tell you this.

Then ask how much each has seen. A chain that creeps gives thousands of nearly equal values. Count what they are worth.

## The formal version

**Do the chains agree?** Run several chains (four is usual) from scattered starts. Let $W$ be the average variance *within* a chain, $V$ the variance *between* the chain averages, and $n$ the length of a chain. The statistic [**R-hat**](../reference.md#r-hat) is

$$\boxed{\ \hat R = \sqrt{\frac{\frac{n-1}{n}W + V}{W}}\ }$$

*In words:* the spread you see when you put all chains together, compared with the spread inside one. If they have all found the same distribution, it is 1. The usual demand today is $\hat R < 1.01$. (Good software splits each chain in half first, so that a chain that is still drifting disagrees with itself.)

**What are they worth?** Let $\rho_k$ be the correlation between draws $k$ steps apart. The [**effective sample size**](../reference.md#effective-sample-size) of $M$ draws is

$$\text{ESS} = \frac{M}{1 + 2\sum_{k\ge1}\rho_k}.$$

*In words:* the number of independent draws that would give the same accuracy. Use it in place of $M$ in the error formula of [4.1](04-01-answers-from-random-draws.md). A common rule asks for at least 400 in total.

**If it fails, change the shape.** Often the trouble is not the length of the run but the geometry. In a hierarchical model, small $\tau$ squeezes all the $\theta_j$ against $\mu$, and large $\tau$ lets them spread. The posterior is shaped like a [**funnel**](../reference.md#funnel): no single step size suits both the neck and the mouth. The cure is to sample other variables:

$$\theta_j \sim N(\mu, \tau^2) \qquad\Longleftrightarrow\qquad \theta_j = \mu + \tau\,z_j, \quad z_j \sim N(0, 1).$$

*In words:* draw standard scores and scale them afterward. It is the same model, but $z_j$ and $\tau$ are independent in the prior, so the funnel is gone. This is the [**non-centered**](../reference.md#non-centered-parameterization) form.

## Picture

![Left: the draws in the ordinary form, the effect for school A less mu against the logarithm of tau. They form a funnel, wide at the top and a thin neck at the bottom. Right: the same posterior with the standard score z for school A. The cloud is an even band with no neck.](assets/04-04-fig1.svg)

## Worked examples

**Example 1: R-hat by hand.** Two short chains: $4, 6, 5, 5$ and $8, 10, 9, 9$. Their averages are 5 and 9, so $V = 8$. Each has variance $0.67$, so $W = 0.67$. Then

$$\hat R = \sqrt{\frac{0.75\times0.67 + 8}{0.67}} = 3.6.$$

Each chain alone looks perfectly calm. Together they are a disaster.

**Example 2 (why you'd care): the eight schools again.** Run a Gibbs sampler with a flat prior on $\tau$, four chains of 2,000 rounds, and drop the first 200 of each. That leaves 7,200 draws. The exact answers are known from the one-dimensional curve of [3.3](03-03-how-much-to-pool.md).

| | $\hat R$ for $\ln\tau$ | ESS for $\ln\tau$ | $P(\tau < 1)$ |
|---|---|---|---|
| Ordinary form | 1.015 | 160 | 0.07 to 0.14 |
| Non-centered | 1.001 | 3,300 | 0.10 to 0.11 |
| Exact | | | 0.103 |

($\hat R$ is from one run. For the other two columns I repeated everything 400 times. The last one shows the middle 90 percent of the runs.)

The ordinary form is not absurd, but one run of it can miss by a third. The chain visits the narrow neck where $\tau$ is small only rarely, and once inside it stays for long. So some runs see too much of it, and others too little. The non-centered form costs the same and is worth twenty times as much.

Did the warnings go off? The low ESS did, every time. $\hat R$ stayed below $1.01$ in about half of the runs. Look at both.

The lesson is general. If the diagnostics complain, do not simply run ten times longer. Ask what shape the posterior has, and write the model in variables that make it round.

## Watch out

- **You might think** $\hat R = 1.00$ proves success. It proves that the chains agree. If all four miss the same far peak, they agree and are wrong. Start them far apart, and use what you know about the problem. This version of $\hat R$ also looks at averages only. Software compares the spreads of the chains as well.
- **You might think** you should thin the chain, keeping every tenth draw, to make draws independent. This throws information away. Keep them all and report the ESS.
- **You might think** a sampling problem is the computer's problem. Very often it is the model's. When a parameter cannot be learned from the data and has a vague prior, the chain drifts because the posterior really is that wide. ([2.5](02-05-what-more-data-can-and-cannot-settle.md))

## One-liner

> Run several chains from different places, check that they agree and what they are worth, and if they struggle, change the shape and not the running time.

## Problems

**P1 (🟢)** (a) Two chains read $2, 4, 3, 3$ and $3, 5, 4, 4$. Each has variance $0.67$, and the averages are 3 and 4. Find $\hat R$. (b) A parameter has posterior standard deviation 2 and ESS 400. What is the Monte Carlo error of its mean? (c) 4,000 draws have ESS 400. Roughly how many steps does the chain need to forget where it was?

**P2 (🟡)** For each report, say what is wrong and what you would do. (a) One chain, 100,000 draws, smooth histogram, no other checks. (b) $\hat R = 1.4$ for one parameter. The author has averaged the four chains. (c) $\hat R = 1.00$ everywhere, ESS 35 for $\tau$. (d) Four chains agree, but each was started at the maximum of the posterior, and an expert says that two explanations fit the data.

**P3 (🔴, optional)** (a) Show that $\theta = \mu + \tau z$ with $z \sim N(0,1)$ gives $\theta \sim N(\mu, \tau^2)$. (b) With very precise data on every group, the ordinary form works better than the non-centered one. Why? (Suppose the data fix $\theta_j$ almost exactly. What does that do to the pair $\tau$, $z_j$?) (c) A posterior has two equal peaks, and each chain falls into one at random and stays. With four chains, how likely is it that all sit in the same one, so that $\hat R$ looks perfect?

<details>
<summary>Solutions</summary>

**P1.** (a) $V = 0.5$: $\hat R = \sqrt{(0.5 + 0.5)/0.67} = 1.22$. Not good enough. (b) $2/\sqrt{400} = 0.1$. (c) About $4000/400 = 10$.

**P2.** (a) One chain cannot show that it is stuck. Run at least four from scattered starts. (b) The average of four different answers is no answer. Find out where the chains disagree, and why. (c) The chains agree, but 35 draws are too few for an interval, and the low ESS for $\tau$ points to a funnel. Try the non-centered form. (d) They all started on the same peak. Start some at the other explanation.

**P3.** (a) A shifted and scaled normal is normal, with mean $\mu$ and standard deviation $\tau$. (b) If $\theta_j$ is fixed, then $z_j = (\theta_j - \mu)/\tau$, so whenever $\tau$ changes $z_j$ must change with it. The two become tightly tied and move badly. In the ordinary form there is no trouble, since well-measured $\theta_j$ do not collapse toward $\mu$. (c) $2\times\left(\frac12\right)^4 = \frac18$.

</details>

## Flashback

**From [4.3](04-03-gibbs-sampling.md):** Two unknowns have a joint posterior proportional to $\lambda^{7}e^{-\lambda(3 + x)}$, seen as a function of $\lambda$. What is the full conditional of $\lambda$?

<details>
<summary>Solution</summary>

$\text{Gamma}(8,\, 3 + x)$.

</details>

## Connections

- **Backward:** The stuck sampler was predicted in [4.3](04-03-gibbs-sampling.md), P3, from the model of [3.2](03-02-partial-pooling.md).
- **Forward:** [6.5](06-05-one-analysis-from-start-to-finish.md) runs the whole list on a real analysis.
- **Sideways:** The formula for ESS is that of [`time-series` 1.2](../../time-series/lessons/01-02-autocorrelation-and-stationarity.md) for the average of a series that remembers its past.
