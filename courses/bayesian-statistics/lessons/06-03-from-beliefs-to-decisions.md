# Bayesian Statistics · Lesson 6.3: From beliefs to decisions

> ⏱ ~15 min · Module 6: Checking, choosing, deciding · Builds on: [2.4 Comparing two groups](02-04-comparing-two-groups.md), [5.3 Regression in groups](05-03-regression-in-groups.md) · Unlocks: [6.4 Trials that learn](06-04-trials-that-learn.md), [6.5 One analysis from start to finish](06-05-one-analysis-from-start-to-finish.md)

## Why this matters

A posterior is not a decision. "The chance that your house is above the action level is 72 percent": should you spend 2,000 dollars? "Page B is better with probability 0.96": should you switch? You cannot answer from the probability alone. You need to know what each mistake costs. The last step of an analysis is to put costs and beliefs together. It is short, it is simple arithmetic, and it is often left out. Then a number like 95 percent, chosen by nobody for no reason, makes the decision for you.

## The idea

List what you can do. For each action and each state of the world, write down what you lose. Average the losses over what you believe. Choose the action with the smallest average.

That settles more than it seems to. It says what single number to report when somebody insists on one: it depends on which error hurts more. And it puts a price on information. Find out how much better you would do if you knew the truth. No study can be worth more than that.

## The formal version

Let $L(a, \theta)$ be the loss from action $a$ when the truth is $\theta$. The best action minimizes the [**expected loss**](../reference.md#expected-loss):

$$\boxed{\ a^\star = \arg\min_a\; E\big[L(a, \theta) \mid y\big] \;\approx\; \arg\min_a\; \frac1M\sum_{m=1}^M L\big(a, \theta^{(m)}\big)\ }$$

*In words:* with posterior draws, compute the loss of each action in each draw, and average.

**One number to report.** The best guess depends on how errors are punished:

| Loss | Best guess |
|---|---|
| Squared error | posterior mean |
| Absolute error | posterior median |
| Too low costs $c_u$ per unit, too high $c_o$ per unit | the quantile $\frac{c_u}{c_u + c_o}$ |

The last row is a [**quantile rule**](../reference.md#quantile-rule). *In words:* if running short is four times as bad as having too much, aim for the 80th percentile.

**The value of information.** With perfect knowledge you would choose the best action for each $\theta$. The [**expected value of perfect information**](../reference.md#value-of-information) is

$$\text{EVPI} = \min_a E[L(a, \theta)] - E\big[\min_a L(a, \theta)\big].$$

*In words:* what you expect to lose now, minus what you would expect to lose if someone told you the truth before you chose. It is never negative. It is zero if no answer could change what you do.

## Picture

![Expected cost against the typical radon level of the county, for three plans. Doing nothing rises steadily and crosses fixing at a level near 2.9. Fixing without a test rises from about 2,800 dollars and is nearly flat, close to 4,000, above a level of 3. Testing first is below both nearly everywhere.](assets/06-03-fig1.svg)

## Worked examples

**Example 1: stock for a weekend.** You expect to sell 100 loaves, give or take 20 (normal). A loaf too many costs 1. A lost sale costs 4. Stock the $\frac{4}{5}$ quantile: $100 + 0.84\times20 = 117$. To ask for "the best forecast" and then bake 100 is to act as though both mistakes cost the same.

**Example 2 (why you'd care): the radon decision.** Take homes with a basement room, as in [5.3](05-03-regression-in-groups.md). Fixing a house costs 2,000 dollars and brings the level down to 2 at most. Suppose that you value the harm of radon at 1,000 dollars per pCi/L over the years you live there. (With these figures fixing just pays at a level of 4, which is where the official action level lies.) A test costs 50 dollars. Average the loss over the possible levels in a house, for three counties:

| County | Typical level | Do nothing | Fix at once | Test first |
|---|---|---|---|---|
| Lac qui Parle | 6.0 | 7,960 | 3,960 | **3,660** |
| Hennepin | 4.0 | 5,230 | 3,900 | **3,270** |
| Aitkin | 2.7 | 3,580 | 3,760 | **2,720** |

(Expected cost in dollars. The test is treated as exact. A noisy one that errs by 20 percent costs about 35 more.)

Read across. In Lac qui Parle, if tests did not exist, you should fix without knowing. In Aitkin you should not. Testing is best everywhere, but it gains the most in Aitkin, about 860 dollars, where doing nothing and fixing are closest. In Lac qui Parle it gains 300. Information is worth most when you are undecided. It is worth nothing when you would do the same whatever it said.

Notice "do nothing" in Hennepin. The *typical* house there is right at 4, but the average house is at $5.2$, because a few are very high. The mean does the damage and not the median.

## Watch out

- **You might think** decisions should wait until a probability reaches 95 percent. If acting costs little and failing to act costs a lot, 20 percent is enough. A smoke alarm that rings at 5 percent is a good alarm.
- **You might think** plugging the best estimate into the loss gives the expected loss. For a loss that curves, it does not. Average the loss, not the unknown.
- **You might think** choosing the losses is subjective, so it should be left out. Leaving it out does not remove it. Every threshold implies a ratio of costs. It is better to see it.

## One-liner

> Average the loss over what you believe and pick the smallest; and before you buy information, ask what answer would change your mind.

## Problems

**P1 (🟢)** A machine breaks down next year with probability $0.3$, which would cost 5,000. A service now costs 1,000 and prevents it. (a) Should you do it? (b) At what probability are you indifferent? (c) How much would a perfect forecast of the breakdown be worth?

**P2 (🟡)** (a) You must announce an arrival time for a train. The posterior is $200 \pm 40$ seconds (normal). A passenger who misses it is three times as unhappy, per second, as one who waits. Which quantile do you announce? (You choose the time that passengers should be there. The 25th percentile of a normal is $0.67$ standard deviations below the mean.) (b) A test for the machine in P1 is right 90 percent of the time in both cases. Then $P(+) = 0.34$, $P(\text{breakdown} \mid +) = 0.79$ and $P(\text{breakdown} \mid -) = 0.045$. What is the expected cost with the test, and what is the test worth? (c) Your boss wants a study that costs 40,000 dollars to decide between two suppliers. What should you compute first?

**P3 (🔴, optional)** (a) Show that the posterior mean minimizes $E[(a - \theta)^2]$. (b) Show that with cost $c_u$ per unit for $a < \theta$ and $c_o$ per unit for $a > \theta$, the best $a$ satisfies $P(\theta < a) = \frac{c_u}{c_u + c_o}$. (Differentiate the expected loss. Raising $a$ by a little saves $c_u$ if $\theta > a$, and costs $c_o$ if $\theta < a$.) (c) Show that EVPI cannot be negative.

<details>
<summary>Solutions</summary>

**P1.** (a) Without: $0.3\times5{,}000 = 1{,}500$. With: 1,000. Yes. (b) $1{,}000/5{,}000 = 0.2$. (c) With a perfect forecast you service only when needed: $0.3\times1{,}000 = 300$. Worth $1{,}000 - 300 = 700$.

**P2.** (a) Announcing too late a time makes people miss the train, at cost 3. Too early makes them wait, at cost 1. In terms of the announced time $a$: too high costs $c_o = 3$, too low $c_u = 1$, so the quantile is $\frac14$: $200 - 0.67\times40 = 173$ seconds. (b) After a positive, service: 1,000. After a negative, do not: $0.045\times5{,}000 = 227$. Expected: $0.34\times1{,}000 + 0.66\times227 = 490$. The test is worth $1{,}000 - 490 = 510$. (c) The EVPI. If even perfect knowledge is worth less than 40,000, no study is worth it.

**P3.** (a) The derivative $2(a - E[\theta]) = 0$. (b) $-c_u P(\theta > a) + c_o P(\theta < a) = 0$, so $P(\theta < a)(c_o + c_u) = c_u$. (c) For every action $a$, $\min_{a'} L(a', \theta) \le L(a, \theta)$ at each $\theta$. Average both sides and then take the smallest right side.

</details>

## Flashback

**From [6.2](06-02-comparing-models.md):** Model A beats B by $4 \pm 5$ in LOO, and B is much simpler to explain. What do you say about prediction, and which would you use?

<details>
<summary>Solution</summary>

The data do not show that A predicts better. B is a reasonable choice, or both, and you should say that they were close.

</details>

## Connections

- **Backward:** The gain that is "big enough to matter" in [2.4](02-04-comparing-two-groups.md) was half of a decision. This is the other half.
- **Forward:** In [6.4](06-04-trials-that-learn.md) each patient treated is a decision about whether to go on learning.
- **Sideways:** [`decision-theory`](../../decision-theory/syllabus.md) asks why anyone should maximize expected utility at all. [`reinforcement-learning` 4.4](../../reinforcement-learning/lessons/04-04-bandits-and-principled-exploration.md) trades learning against earning when choices repeat.
