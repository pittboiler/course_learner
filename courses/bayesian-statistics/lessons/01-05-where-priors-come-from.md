# Bayesian Statistics · Lesson 1.5: Where priors come from

> ⏱ ~15 min · Module 1: Learning from data · Builds on: [1.2 Estimating a proportion](01-02-estimating-a-proportion.md), [1.4 Predicting the next one](01-04-predicting-the-next-one.md) · Unlocks: [2.1 Averages and precision](02-01-averages-and-precision.md), [3.3 How much to pool](03-03-how-much-to-pool.md), [5.2 Yes-or-no outcomes](05-02-yes-or-no-outcomes.md)

## Why this matters

The prior is where the critics aim. "You can get any answer you like." Sometimes that is true, and there is a way to find out: try several priors and see. For the vaccine trial of [1.2](01-02-estimating-a-proportion.md) you would need an absurd prior to change the conclusion. For a study with ten cases, two reasonable people can reach different answers, and the right response is to say so and collect more data. This lesson is about choosing a prior you can defend, and about showing how much it did.

## The idea

A prior should say what you know before the data and no more. Usually you know *something*. Adults are not nine meters tall. A new teaching method will not double test scores. Most new drugs do little.

There are three sensible stances. If you have real knowledge, use it. If you want the data to do the talking, use a wide prior that only rules out the ridiculous. If the question is contested, use several, including a skeptic's, and report them all.

What you cannot do is have no prior. "All values equally likely" is a claim, and often a strange one.

## The formal version

**From knowledge.** Ask for a center and a range, then match a curve. For a proportion with mean $m$ and standard deviation $s$,

$$a + b = \frac{m(1-m)}{s^2} - 1, \qquad a = m(a+b), \quad b = (1-m)(a+b).$$

*In words:* the spread fixes how many observations your knowledge is worth, and the mean splits them.

**From earlier data.** If an older study had $s_0$ successes and $f_0$ failures, you could use them in full. If the old setting was only partly like the new one, discount them: $\text{Beta}(1 + c\,s_0,\ 1 + c\,f_0)$ with $0 \le c \le 1$. This is a [**discounted prior**](../reference.md#discounted-prior).

**Flat is not neutral.** If $\theta$ is flat on $(0, 1)$, then $\theta^2$ is not. A flat prior is flat only in the units you happened to choose. One classical answer is [**Jeffreys' prior**](../reference.md#jeffreys-prior), a recipe that gives the same belief in any units. For a proportion it is $\text{Beta}(\frac12, \frac12)$.

**[Prior predictive check](../reference.md#prior-predictive-check).** Before using a prior, draw values from it, make data with them and look. If the made-up data are absurd, so is the prior.

**[Sensitivity analysis](../reference.md#sensitivity-analysis).** Refit with other defensible priors. If the conclusion holds, the choice did not matter. If it changes, *that is the finding*.

## Picture

![Posterior curves for a vaccine's efficacy under a weak prior and a skeptical prior, in two panels. With 1 case against 9, the weak prior gives a wide curve peaking near 0.9 and the skeptic's curve is centered near 0.3. With 8 cases against 162, both curves are narrow and far from zero, near 0.95 and 0.85.](assets/01-05-fig1.svg)

## Worked examples

**Example 1.** *"About 30 percent, give or take 10."* With $m = 0.3$ and $s = 0.1$: $a + b = 0.21/0.01 - 1 = 20$, so $\text{Beta}(6, 14)$. Its middle 95 percent runs from $0.13$ to $0.51$. Show the expert that range. If they say "it could never be over 0.4", the prior is wrong and you have learned something.

*A bad prior caught early.* In models for yes-or-no outcomes one often works with the log odds, $\ln\frac{\theta}{1-\theta}$, and sets a "vague" normal prior on it with standard deviation 10. Draw from it and convert back to $\theta$: about 65 percent of the draws are below $0.01$ or above $0.99$. The prior that was meant to say nothing says that almost everything either never happens or always does. A standard deviation of $1.5$ puts 86 percent of the draws between $0.1$ and $0.9$.

**Example 2 (why you'd care): would a skeptic have believed the vaccine?** Take the trial's own prior, and a skeptic's $\text{Beta}(20, 20)$, centered on no effect and worth 40 cases. Give both of them two trials: a small one with 1 case among the vaccinated against 9, and the real one with 8 against 162. The table shows the middle (median) of what each believes about the efficacy.

| | Weak prior | Skeptic |
|---|---|---|
| 1 against 9: efficacy | 0.86 (0.37 to 0.98) | 0.28 ($-0.26$ to 0.60) |
| 1 against 9: chance it exceeds 30% | 0.98 | 0.46 |
| 8 against 162: efficacy | 0.95 (0.90 to 0.98) | 0.85 (0.78 to 0.90) |
| 8 against 162: chance it exceeds 30% | > 0.9999 | > 0.9999 |

After the small trial the two should argue. After the large one they differ on how good the vaccine is and agree that it works. That is what "the evidence is strong" means: strong enough to move someone who doubted it.

## Watch out

- **You might think** using a prior is less objective than not using one. Choosing the model, the data to include and the question all involve judgment too. The prior at least is written down where others can attack it.
- **You might think** a skeptical prior is always the careful choice. Careful about what? A prior centered on "no harm" is a generous assumption in a study of side effects. Ask which mistake it makes likely.
- **You might think** you may look at the data and then pick the prior. Then the data have been used twice. Write the prior down first. If you must revise it later, say so and show both answers.

## One-liner

> Use what you know, rule out only the ridiculous, and let readers see how the answer moves when the prior does.

## Problems

**P1 (🟢)** An analyst expects a conversion rate of 0.6, give or take 0.15. Find the beta prior, and say how many observations it is worth.

**P2 (🟡)** An old device failed 3 times in 200 uses. A redesigned one has run 40 times without failure. (a) Give the posterior mean failure rate with a flat prior, with the old data in full, and with the old data discounted by $c = 0.25$. (Start from Beta(1, 1) each time.) (b) Which would you use if the redesign changed only the color? If it changed the motor? (c) Someone suggests choosing $c$ after seeing the 40 clean runs. What is wrong with that?

**P3 (🔴, optional)** A square tile has a side somewhere between 0 and 1 meter. (a) If the side is flat on $(0, 1)$, what is the probability that the area is below $\frac14$? (b) If the *area* is flat on $(0, 1)$, what is the probability that the side is below $\frac12$? (c) Both people claimed to know nothing. Find the density of the side in (b), and say what it favors.

<details>
<summary>Solutions</summary>

**P1.** $a + b = 0.24/0.0225 - 1 = 9.7$. So $a = 5.8$, $b = 3.9$: worth about ten observations.

**P2.** (a) Flat: Beta(1, 41), mean $1/42 = 2.4$ percent. In full: Beta(4, 238), mean $4/242 = 1.7$ percent. Discounted: Beta(1.75, 90.25), mean $1.75/92 = 1.9$ percent. (b) Color only: the old data in full. New motor: a small $c$ or none, because the old failures may have had causes that no longer exist. (c) You would tend to pick the $c$ that gives the answer you like, and the same 40 runs would be used once to choose the prior and again to update it. Fix $c$ beforehand or show a range.

**P3.** (a) The area is below $\frac14$ when the side is below $\frac12$: $0.5$. (b) The side is below $\frac12$ when the area is below $\frac14$: $0.25$. (c) $P(\text{side} \le x) = x^2$, so the density is $2x$. It favors large tiles. Being flat about one quantity is an opinion about the other.

</details>

## Flashback

**From [1.4](01-04-predicting-the-next-one.md):** After 11 successes in 14 tries and a flat prior, find the chance that the next is a success, and the chance that the next two both are.

<details>
<summary>Solution</summary>

$\text{Beta}(12, 4)$: $\frac{12}{16} = 0.75$. Both: $\frac{12}{16}\times\frac{13}{17} = 0.57$, a little more than $0.75^2 = 0.56$.

</details>

## Connections

- **Backward:** The prior sample size of [1.2](01-02-estimating-a-proportion.md) is what an expert's range is worth.
- **Forward:** With many groups you can stop guessing the prior and estimate it from the groups themselves: [3.3](03-03-how-much-to-pool.md).
- **Sideways:** Whether pure reason can single out one prior is the question of [`epistemology` 5.4](../../epistemology/lessons/05-04-the-problem-of-priors.md), which has the tile puzzle in its original form.
