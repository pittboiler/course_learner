# Bayesian Statistics · Lesson 4.2: The Metropolis algorithm

> ⏱ ~15 min · Module 4: Computing a posterior · Builds on: [4.1 Answers from random draws](04-01-answers-from-random-draws.md) · Unlocks: [4.3 Gibbs sampling](04-03-gibbs-sampling.md), [4.4 Has it worked?](04-04-has-it-worked.md), [4.5 Faster samplers and approximations](04-05-faster-samplers-and-approximations.md)

## Why this matters

In 1953 five scientists published a way to simulate a box of colliding particles on MANIAC, one of the first electronic computers. Arianna Rosenbluth wrote the code, and the method took the name of the first author on the list, Nicholas Metropolis. It needs three lines. It works for any distribution that you can write down, even if you do not know its normalizing constant. Most statisticians took almost forty years to notice that this was what they had been waiting for. Most Bayesian answers computed today come from its descendants.

## The idea

A politician visits a chain of seven islands. He wants to spend time on each in proportion to its population, but he has no census. Each evening he flips a coin to choose a neighboring island, left or right. If it has more people than his own, he goes. If it has fewer, he goes with probability equal to the ratio: with half as many people, half the time. Otherwise he stays another day. (He also stays if the coin points out to sea.)

He never knows the total population. He only compares two islands at a time. Yet in the long run his days divide among the islands exactly by population.

Now let the islands be values of $\theta$, and the population be prior times likelihood.

## The formal version

Let $f(\theta) = p(\theta)\,p(y \mid \theta)$, the posterior without its constant. The [**Metropolis algorithm**](../reference.md#metropolis-algorithm) repeats these steps:

1. From the current $\theta$, propose $\theta' = \theta + \text{a random step}$ (as likely to go one way as the other).
2. Compute $r = f(\theta')/f(\theta)$.
3. Move to $\theta'$ with probability $\min(1, r)$. If you do not move, *write down the current value again*.

$$\boxed{\ P(\text{accept}) = \min\!\left(1,\; \frac{p(\theta')\,p(y \mid \theta')}{p(\theta)\,p(y \mid \theta)}\right)\ }$$

*In words:* always go uphill, and go downhill with a probability equal to the ratio: the further down, the less often. The unknown constant appears above and below, and cancels.

**Why it works.** Take two places $a$ and $b$ with $f(a) < f(b)$. If visits are already in proportion to $f$, then per step the traffic from $a$ to $b$ is $f(a)\times q\times 1$. From $b$ to $a$ it is $f(b)\times q\times\frac{f(a)}{f(b)} = f(a)\,q$. ($q$ is the chance of proposing the step.) The two are equal, so nothing changes. This is [**detailed balance**](../reference.md#detailed-balance). If the chain can also reach every place, and does not run around in a fixed cycle, it settles into this one distribution, wherever it began.

The draws form a [**Markov chain**](../reference.md#markov-chain-monte-carlo): each depends on the one before. So they are *not* independent, and 1,000 of them are worth fewer than 1,000.

## Picture

![Three traces of a Metropolis chain for the streptomycin death rate, over 500 steps. With tiny steps the line drifts slowly like a snake. With medium steps it fills the band between 0.03 and 0.17 like dense grass. With huge steps it is a staircase of long flat stretches.](assets/04-02-fig1.svg)

## Worked examples

**Example 1: by hand.** The islands have populations 1 to 7 (in thousands). He is on island 5. The coin says "4". The ratio is $\frac45$, so he draws a random number: below $0.8$ he goes. Suppose it is $0.91$. He stays, and today counts for island 5 again. Next the coin says "6". The ratio is above 1, so he goes.

After 100 days the shares are rough: $0.01, 0.05, 0.14, 0.17, 0.16, 0.23, 0.24$. After 10,000 they are $0.04, 0.07, 0.11, 0.15, 0.18, 0.21, 0.24$. The populations are $0.04, 0.07, 0.11, 0.14, 0.18, 0.21, 0.25$ of the total.

**Example 2 (why you'd care): how big should the steps be?** Sample the streptomycin death rate, $\text{Beta}(5, 52)$, with a mean of $0.088$, using normal steps of four sizes and 20,000 iterations each. The last column says how many *independent* draws the chain is worth ([4.4](04-04-has-it-worked.md) explains how to compute it).

| Step | Accepted | Worth |
|---|---|---|
| 0.002 | 98% | 21 |
| 0.03 | 74% | 1,400 |
| 0.09 | 42% | 4,300 |
| 0.5 | 9% | 940 |

Accepting nearly everything is a bad sign. It means the steps are too timid to get anywhere. The first chain gave a mean of $0.095$ and would have looked busy all the while. The best steps are about as wide as the posterior itself, with somewhere between a quarter and a half accepted.

## Watch out

- **You might think** a rejected step can be left out of the record. It must be counted again. The repeats are what give high places their extra weight.
- **You might think** the chain is climbing to the best value. It is not an optimizer. It should wander all over the believable region, and it goes downhill by design.
- **You might think** the starting point matters. In the end it does not. But the first steps, on the way from a poor start to the right region, are not fair draws. Throw them away. This is called *warm-up* or *burn-in*.

## One-liner

> Propose a random step, always accept a better place, accept a worse one in proportion, and your time in each place becomes its probability.

## Problems

**P1 (🟢)** (a) On the islands, you are on island 3 and the coin says "2". With what probability do you go? (b) In a real problem you work with logs. The log of prior times likelihood is $-104.2$ now and $-105.4$ at the proposal. With what probability do you accept? ($e^{-1.2} = 0.30$) (c) Why work with logs?

**P2 (🟡)** (a) Your chain accepts 97 percent of its proposals. Is that good? What do you change? (b) A friend deletes all repeated values "because they carry no new information". What does that do to the shares of the islands? (c) A posterior has two separate peaks, far apart. Your steps are small. What will the output look like, and why is it dangerous?

**P3 (🔴, optional)** Three places have weights 1, 2 and 3. From any place, one of the other two is proposed with probability $\frac12$ each. (a) Write down the probability of moving from each place to each other one. (b) Check detailed balance between places 1 and 3. (c) Suppose today's distribution is $\left(\frac16, \frac13, \frac12\right)$. Show that tomorrow's probability of being in place 1 is again $\frac16$.

<details>
<summary>Solutions</summary>

**P1.** (a) $\frac23$. (b) $e^{-105.4 + 104.2} = e^{-1.2} = 0.30$. (c) A product of hundreds of small likelihoods is too small for the computer to store, and turns into zero. Sums of logs are safe.

**P2.** (a) No, the steps are too small. Make them larger until about a quarter to a half are accepted. (b) Not toward anything useful. Say the islands have populations 1 to 7. The largest is where he stays most often, so it loses most: its share falls from 25 to 14 percent, below that of islands 4, 5 and 6. The record no longer matches the populations. (c) It will explore one peak beautifully and never find the other. Nothing in the output looks wrong. Several chains from different starts would show it.

**P3.** (a) From 1: to 2 with $\frac12$, to 3 with $\frac12$. From 2: to 1 with $\frac12\cdot\frac12 = \frac14$, to 3 with $\frac12$. From 3: to 1 with $\frac12\cdot\frac13 = \frac16$, to 2 with $\frac12\cdot\frac23 = \frac13$. (b) $\frac16\times\frac12 = \frac1{12}$ and $\frac12\times\frac16 = \frac1{12}$. (c) From 1 it always leaves, so nothing stays there. From 2: $\frac13\times\frac14 = \frac1{12}$. From 3: $\frac12\times\frac16 = \frac1{12}$. The sum is $\frac16$.

</details>

## Flashback

**From [4.1](04-01-answers-from-random-draws.md):** How many independent draws do you need to know a probability near $0.5$ to within a Monte Carlo error of $0.01$?

<details>
<summary>Solution</summary>

$0.25/M = 0.0001$, so $M = 2{,}500$.

</details>

## Connections

- **Backward:** Everything done with draws in [4.1](04-01-answers-from-random-draws.md) works with these, once you allow for their dependence.
- **Forward:** [4.3](04-03-gibbs-sampling.md) avoids rejections by moving one unknown at a time. [4.5](04-05-faster-samplers-and-approximations.md) proposes much better steps.
- **Sideways:** The original use, in physics, is in [`condensed-matter` 5.3](../../condensed-matter/lessons/05-03-heisenberg-ising.md). [`computational-biology` 2.7](../../computational-biology/lessons/02-07-tree-search-and-support.md) walks over family trees of species by the same three steps.
