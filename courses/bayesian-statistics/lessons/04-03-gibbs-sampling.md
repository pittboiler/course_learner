# Bayesian Statistics · Lesson 4.3: Gibbs sampling

> ⏱ ~15 min · Module 4: Computing a posterior · Builds on: [4.2 The Metropolis algorithm](04-02-the-metropolis-algorithm.md), [2.3 Counts and rates](02-03-counts-and-rates.md) · Unlocks: [4.4 Has it worked?](04-04-has-it-worked.md), [5.5 Missing values](05-05-missing-values.md)

## Why this matters

Between 1851 and 1962 there were 191 explosions in British coal mines that killed ten or more people. In the early decades there were about three a year, and later fewer than one. When did things get better? The date of the change is unknown, and so are the two rates. Each would be easy to find if you knew the others. That is a common situation, and it has a common solution: pretend you know, take turns, and keep going around.

## The idea

Three people must agree on a plan, and each can answer one part. If you told the first the date of the change, she would find the rate before it in a second, with the formula of [2.3](02-03-counts-and-rates.md). The same goes for the rate after it. And if you told the third the two rates, he could say which dates are plausible.

So start with any guess for the date. Draw the two rates *given that date*. Draw a date *given those rates*. Repeat. Every draw is a simple one. After a while, the triples you collect are draws from the joint posterior of all three.

## The formal version

Split the unknowns into parts, $\theta = (\theta_1, \ldots, \theta_J)$. The [**Gibbs sampler**](../reference.md#gibbs-sampler) draws each part in turn from its [**full conditional**](../reference.md#full-conditional), which is its posterior given the data and the current values of all the others:

$$\boxed{\ \theta_j \;\sim\; p(\theta_j \mid \theta_{-j},\, y), \qquad j = 1, \ldots, J, \quad\text{and around again}\ }$$

*In words:* hold everything else fixed, and update one piece as if the rest were known. ($\theta_{-j}$ means "all but the $j$-th".) Nothing is ever rejected, because each piece is drawn from exactly the right curve.

**Finding a full conditional.** Write down prior times likelihood for everything. Cross out each factor that does not contain $\theta_j$. What is left, seen as a function of $\theta_j$, is often a curve you know.

**For the coal mines.** Let year $t$ have $y_t$ disasters. The rate is $\lambda_1$ for the first $k$ years and $\lambda_2$ for the remaining $n - k$. Take $\text{Gamma}(1, 1)$ priors for the rates and equal belief in every $k$. With $S_k = y_1 + \cdots + y_k$ and $S_n$ the total:

$$\begin{gathered}\lambda_1 \mid k \sim \text{Gamma}(1 + S_k,\; 1 + k), \\[4pt] \lambda_2 \mid k \sim \text{Gamma}(1 + S_n - S_k,\; 1 + n - k),\end{gathered}$$

$$P(k \mid \lambda_1, \lambda_2) \;\propto\; \left(\frac{\lambda_1}{\lambda_2}\right)^{\!S_k} e^{-k(\lambda_1 - \lambda_2)}.$$

*In words:* two updates by adding, and one draw from a list of $n - 1$ possible years.

## Picture

![Disasters per year from 1851 to 1962 as thin bars, mostly between 2 and 6 before 1890 and between 0 and 2 after. A line at 3.1 steps down to 0.9 about 1890. Below, a small bar chart gives the posterior for the year of the change, concentrated between 1886 and 1896 with its highest bar at 1891.](assets/04-03-fig1.svg)

## Worked examples

**Example 1: one turn of the wheel.** Start badly, with the change after 1906. Then the first period is 56 years, and the draws came out as $\lambda_1 = 2.14$ and $\lambda_2 = 0.73$. Given these rates, the date was drawn: 1896. The next round gave $2.82$, $0.97$ and 1890. After two rounds the chain is where it belongs.

**Example 2 (why you'd care): the answer.** From 10,000 rounds:

- before the change there were $3.06$ disasters a year (interval $2.5$ to $3.6$);
- after it there were $0.92$ ($0.7$ to $1.2$);
- the rate fell by a factor of $3.3$ ($2.5$ to $4.5$);
- the last year at the high rate was most likely 1891, and between 1886 and 1896 with probability $0.98$.

The factor needed no new theory. Divide the two rates in each draw and look at the results. That is the convenience of [4.1](04-01-answers-from-random-draws.md).

What caused it? The model has a step in it because we put one there. In those years came new safety laws, stronger unions and new ways of cutting coal. The date fits all of them, and the numbers cannot choose. A slow decline over twenty years might fit as well. You would have to try that model too ([6.2](06-02-comparing-models.md)).

**Labels as unknowns.** The same trick handles hidden groups. Suppose heights come from two mixed populations. Treat each person's group as one more unknown. Given the group averages, each label is a small Bayes calculation. Given the labels, each average is easy. Adding unknowns has made the problem *simpler*. This is [**data augmentation**](../reference.md#data-augmentation), and [5.5](05-05-missing-values.md) uses it for missing values.

## Watch out

- **You might think** no rejections means no waste. If two unknowns are strongly tied together, Gibbs can only creep. For two normal variables with correlation $0.99$, moving one at a time makes each round worth only one hundredth of an independent draw. Think of climbing a narrow diagonal ridge while allowed to step only north or east.
- **You might think** you must know the full conditionals by name. If one of them is awkward, use a Metropolis step for that part. Mixing the two is fine.
- **You might think** the labels in a mixture mean something. "Group 1" and "group 2" can swap names halfway through, and then the averages for "group 1" are nonsense. Report things that do not depend on the names, or fix an order.

## One-liner

> When each unknown would be easy if you knew the others, pretend you know them, draw it, and go around the circle.

## Problems

**P1 (🟢)** In the first 41 years there were 127 disasters, and in the remaining 71 there were 64. Given that the change came after year 41, write the full conditionals for $\lambda_1$ and $\lambda_2$, with their means.

**P2 (🟡)** (a) Let $\lambda_1 = 3$ and $\lambda_2 = 1$. Moving the change one year later adds a year with $y$ disasters to the first period. Show that this multiplies the probability by $3^{y}e^{-2}$. For which $y$ does it go up? (b) Two populations have average heights 0 and 4 (in some unit), with standard deviation 1, and are equally common. A person measures $1.5$. With what probability does the sampler put them in the first group? ($e^{-1.125} = 0.325$, $e^{-3.125} = 0.044$) (c) Describe the full cycle of a Gibbs sampler for the two averages and the labels.

**P3 (🔴, optional)** For the eight schools of [3.2](03-02-partial-pooling.md) with a flat prior on $\mu$: (a) write the full conditional of $\theta_j$ given $\mu$ and $\tau$. (b) Write that of $\mu$ given the $\theta_j$ and $\tau$. (Hint: the data $y$ do not appear.) (c) Suppose $\tau$ is currently $0.1$. How far can $\mu$ move in one step? And then the $\theta_j$? What does this predict for the sampler?

<details>
<summary>Solutions</summary>

**P1.** $\text{Gamma}(128, 42)$, mean $3.05$. $\text{Gamma}(65, 72)$, mean $0.90$.

**P2.** (a) $S_k$ grows by $y$ and $k$ by 1, so the factor is $3^y e^{-(3-1)}$. With $e^2 = 7.4$: for $y = 2$ it is $1.2$, for $y = 1$ it is $0.4$. It goes up for $y \ge 2$. (b) $0.325/(0.325 + 0.044) = 0.88$. (c) Given the averages, draw each person's label with probabilities as in (b). Given the labels, draw each group's average from its normal posterior, using only the people now in it. Repeat.

**P3.** (a) Normal with mean $B_j\mu + (1 - B_j)y_j$ and variance $\sigma_j^2(1 - B_j)$. (b) $\mu \sim N(\bar\theta, \tau^2/8)$. Given the $\theta_j$, the data have nothing to add. (c) $\mu$ moves by about $0.1/\sqrt8 = 0.035$. The $\theta_j$ then stay within about $0.1$ of $\mu$. Their small spread in turn keeps the next $\tau$ small. The sampler gets stuck near $\tau = 0$. [4.4](04-04-has-it-worked.md) shows it, and the cure.

</details>

## Flashback

**From [4.2](04-02-the-metropolis-algorithm.md):** The prior times likelihood is $0.006$ at the current value and $0.0015$ at the proposal. What happens?

<details>
<summary>Solution</summary>

Accept with probability $0.25$. Otherwise record the current value once more.

</details>

## Connections

- **Backward:** Each step uses a formula from Module 2: [2.3](02-03-counts-and-rates.md) here, and [2.1](02-01-averages-and-precision.md) for normal models.
- **Forward:** The sticking problem in P3 is the subject of [4.4](04-04-has-it-worked.md).
- **Sideways:** The EM algorithm in [`machine-learning` 3.6](../../machine-learning/lessons/03-06-the-em-algorithm.md) is the cousin that fills in hidden labels by averages instead of draws. When the hidden labels form a chain, as along a genome, [`computational-biology` 3.3](../../computational-biology/lessons/03-03-forward-backward-posterior-decoding.md) finds their probabilities exactly.
