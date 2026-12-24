# Bayesian Statistics · Lesson 6.4: Trials that learn

> ⏱ ~15 min · Module 6: Checking, choosing, deciding · Builds on: [2.4 Comparing two groups](02-04-comparing-two-groups.md), [6.3 From beliefs to decisions](06-03-from-beliefs-to-decisions.md), [3.5 Combining studies](03-05-combining-studies.md) · Unlocks: [6.5 One analysis from start to finish](06-05-one-analysis-from-start-to-finish.md)

## Why this matters

In November 2020 a committee opened the sealed data of the Pfizer–BioNTech vaccine trial. There had been 94 cases of Covid-19. They saw that 4 were in the vaccine group and 90 in the placebo group. The plan, written months before, said what would count as success: a posterior probability above $0.995$ that the vaccine was more than 30 percent effective. It was far above. The trial went on past its planned 164 cases, to 170, and the final result was 95 percent. A trial that looks at its data as it goes can save time and lives. It can also fool itself. This lesson is about the difference.

## The idea

Suppose you check a coin after every ten throws, and stop as soon as it "looks unfair". Go on long enough and any coin will look unfair at some moment. If you report that moment as though you had planned to stop there, you mislead people.

A Bayesian has a surprising answer. The posterior after 94 cases depends on the 94 cases. It does not depend on *why* you stopped. If your prior was honest, then your 95 percent statements come true 95 percent of the time, however often you looked.

Both are right, and they answer different questions. One asks: if the drug is useless, how often will this plan call it a success? The other asks: among the drugs that this plan calls a success, how many work? A public authority needs to hear both answers.

## The formal version

**The posterior ignores the stopping rule.** If the decision to stop depends only on data already seen, it multiplies the likelihood by something without $\theta$ in it, and that cancels. This is the [**stopping-rule principle**](../reference.md#stopping-rule).

**The error rate does not.** A design has a rule such as "stop for success if $P(\theta > \theta_0 \mid y) > c$ at any look". Its [**operating characteristics**](../reference.md#operating-characteristics) are found by simulation:

$$\boxed{\ \begin{aligned}\alpha &= P(\text{success declared at some look} \mid \theta = \theta_0) \\ \text{power} &= P(\text{success declared at some look} \mid \theta = \theta_1)\end{aligned}\ }$$

Here $\theta_0$ is the value that counts as "no success", and $\theta_1$ is a value worth finding. *In words:* invent a world where the drug is useless, run the whole plan ten thousand times on the computer, and count the false successes. Then do the same in a world where it works. If $\alpha$ is too high, raise $c$.

**Stopping for futility.** Midway, use the predictive distribution of [1.4](01-04-predicting-the-next-one.md) to find the chance that the *finished* trial will succeed. If it is tiny, stop. ([Predictive probability of success](../reference.md#predictive-probability-of-success).)

**Borrowing.** Old data from similar patients can enter as a prior, with a discount $w$ between 0 and 1: $y_0$ successes in $n_0$ old patients count as $w\,y_0$ in $w\,n_0$. This is the discounted prior of [1.5](01-05-where-priors-come-from.md), where the discount was called $c$.

## Picture

![Chance that a useless drug is declared a success, against the number of looks at the data. With the rule "posterior probability above 0.95" it climbs from 5 percent at one look to 13 at five looks and 31 at one hundred. With 0.99 it climbs from 1 to 3 to 9.5 percent.](assets/06-04-fig1.svg)

## Worked examples

**Example 1: the price of looking.** Use a flat prior, equal spacing, and a drug that does nothing.

| Looks | Rule $P > 0.95$ | $P > 0.975$ | $P > 0.99$ |
|---|---|---|---|
| 1 | 5.0% | 2.5% | 1.0% |
| 5 | 13% | 7% | 3.1% |
| 20 | 21% | 12% | 5.8% |

To hold false successes at $2.5$ percent with five looks, demand about $0.992$ at each. Now let the truth vary. Draw each drug's effect from $N(0, 0.3^2)$, counted in standard errors of a single look, and use this same curve as the prior in place of the flat one. Look 20 times and stop at $P > 0.95$. Among the drugs declared a success, 96 percent really work, as the posterior said. Analyze the same drugs with the flat prior, and only 84 percent do. The posterior is honest if the prior describes the drugs you test. If you test mostly useless ones, use a prior that says so.

**Example 2 (why you'd care): the vaccine plan.** The prior was the $\text{Beta}(0.700102, 1)$ of [1.5](01-05-where-priors-come-from.md), on the share of cases that are in the vaccine group. As first planned, there were looks at 32, 62, 92 and 120 cases and a final count at 164. Success needed a posterior probability above $0.995$ at a look, or $0.986$ at the end. In numbers of cases, at most 6 of 32, 25 of 92, or 53 of 164 could be in the vaccine group.

Simulate it. If the vaccine were only 30 percent effective, the plan would declare success $2.2$ percent of the time. At 60 percent effective it would do so in 88 percent. So the thresholds were tuned to satisfy the classical demand. The regulator got its error rate, and the public got a direct probability. The real result, 4 of 94 and then 8 of 170, was so clear that nothing turned on the fine print.

**A practical wrinkle.** Trials that stop early look better than they are. Take a drug for which the full trial would on average land 3 standard errors above zero, five looks, and the rule $0.99$. The trials that stop at the first look report an effect about twice the true one. A flat prior takes that at face value. A skeptical prior pulls it back. This is the winner of [3.4](03-04-rankings-and-small-groups.md) once more.

## Watch out

- **You might think** Bayesian trials need no error rates because the posterior is always valid. It is valid *given the prior*. The error rate protects those who do not share it. Regulators care about both. The FDA's draft guidance of January 2026 on Bayesian trials discusses thresholds tuned to the classical error rate, thresholds read directly as probabilities, and the operating characteristics of either.
- **You might think** you can decide to look more often once the trial is running. You can, and your own posterior is unharmed. But the promised error rate was for the old plan. Write the plan down first.
- **You might think** borrowing old data is free information. If this year's patients differ, it adds bias. Test your plan in a world where the old data mislead.

## One-liner

> The posterior does not care when you stopped, but the public should care how often your plan would cheer for nothing: design with the second, report the first.

## Problems

**P1 (🟢)** An early trial has 40 patients on the new drug, with 12 failures. An earlier trial of the same drug had 20 failures in 100. With a $\text{Beta}(1, 1)$ start, find the posterior mean failure rate when the old data count with weight $0$, $0.2$ and $1$.

**P2 (🟡)** A trial treats up to 30 patients. It succeeds if at the end $P(\theta > 0.5) > 0.975$, which takes 21 successes. (a) After 10 patients there are 5 successes. The predictive probability of reaching 21 is $0.06$. After 7 successes it would be $0.51$. What do you do in each case? (b) A colleague looks at a flat-prior posterior after every single patient and stops at $P > 0.95$. What do you warn about, and what are two cures? (c) An advocate says: "The trial was stopped early because the effect was so large. So the drug is better than we hoped." Comment.

**P3 (🔴, optional)** (a) You throw a coin until you see 3 tails, and it takes 12 throws. Someone else throws 12 times and sees 3 tails. Write both likelihoods for $\theta = P(\text{tails})$, and show that the posteriors are the same. (b) The classical one-sided $p$-values for "fair" are $0.033$ and $0.073$. Why do they differ? (c) Give a situation in which the reason for stopping *does* carry information about $\theta$.

<details>
<summary>Solutions</summary>

**P1.** $w = 0$: $13/42 = 0.31$. $w = 0.2$: $(1 + 4 + 12)/(2 + 20 + 40) = 17/62 = 0.27$. $w = 1$: $33/142 = 0.23$.

**P2.** (a) After 5: stop, or be ready to explain why not. The remaining patients would almost surely be treated for a trial that fails. After 7: go on. (b) If the drug is no better than $0.5$, such a plan will declare success far more often than 5 percent of the time. Raise the threshold after simulating the plan, or use a skeptical prior. (c) Trials stop early when the data run high, so the estimate at that moment is exaggerated. Expect a smaller effect in practice.

**P3.** (a) $\binom{11}{2}\theta^3(1-\theta)^9$ and $\binom{12}{3}\theta^3(1-\theta)^9$. They differ only by a constant, which cancels. (b) A $p$-value adds up the probability of results that did not happen but could have, and the two plans have different lists of these. (c) When the decision used something not in the data: the coin's owner stopped you because he knew that a run of tails was coming, or a sponsor closed a trial after seeing side effects that are not reported.

</details>

## Flashback

**From [6.3](06-03-from-beliefs-to-decisions.md):** Launching a product costs 200 if it fails and gains 100 if it succeeds. You believe in success with probability $0.6$. Launch? What is perfect information worth?

<details>
<summary>Solution</summary>

$0.6\times100 - 0.4\times200 = -20$, so do not launch, for a value of 0. With perfect information: $0.6\times100 = 60$. It is worth 60.

</details>

## Connections

- **Backward:** The comparison of two groups is that of [2.4](02-04-comparing-two-groups.md), repeated at each look, and the vaccine's prior was worked out in [1.5](01-05-where-priors-come-from.md).
- **Forward:** Planning by simulation is step one of [6.5](06-05-one-analysis-from-start-to-finish.md).
- **Sideways:** [`econometrics` 2.7](../../econometrics/lessons/02-07-multiple-testing-specification-search.md) counts looks across many hypotheses, as we counted looks over time. [`philosophy-of-science` 3.2](../../philosophy-of-science/lessons/03-02-the-likelihood-principle.md) argues over whether the reason for stopping should matter at all.
