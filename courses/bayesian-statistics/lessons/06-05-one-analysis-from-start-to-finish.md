# Bayesian Statistics · Lesson 6.5: One analysis from start to finish

> ⏱ ~15 min · Module 6: Checking, choosing, deciding · Builds on: [4.4 Has it worked?](04-04-has-it-worked.md), [6.1 Does the model fit?](06-01-does-the-model-fit.md), [6.2 Comparing models](06-02-comparing-models.md), [6.3 From beliefs to decisions](06-03-from-beliefs-to-decisions.md)

## Why this matters

You now have all the parts. This lesson puts them together on one problem, from the first question to the advice. The problem is small and friendly: how likely is a professional golfer to sink a putt, from a given distance? It is a favorite of Andrew Gelman's, for a good reason. The standard model does badly. A model that starts from what a putt *is* does far better with half as many parameters. And then new data arrive and break that one too.

## The idea

An analysis is a loop and not a line.

1. State the question, and what you would do with each answer.
2. Write a model for how the data came about.
3. Choose priors, and look at what they predict.
4. Fit, and check that the computation worked.
5. Check the fitted model against the data.
6. Compare it with others, and improve it for a reason.
7. Go around again until the flaws left over do not matter for the question.
8. Decide, and report all of it.

Most of the insight comes at step 5. A model that fails in an interesting way has taught you something.

## The formal version

**Data.** At 19 distances from 2 to 20 feet, the number of putts tried $n_j$ and made $y_j$, with $y_j \sim \text{Binomial}(n_j, p_j)$. In all there are 5,988 putts.

**Model 1: logistic regression.** $\ln\frac{p}{1-p} = \alpha + \beta x$, with $x$ in feet. Two parameters.

**Model 2: geometry.** The ball has radius $r = 0.84$ inches and the hole $R = 2.125$. A putt from distance $x$ goes in if its angle is off by less than $\arcsin\frac{R - r}{x}$. Let the player's angle error be normal with standard deviation $\sigma$. Then

$$\boxed{\ p(x) = 2\,\Phi\!\left(\frac{1}{\sigma}\arcsin\frac{R - r}{x}\right) - 1\ }$$

*In words:* the chance that a normal error stays inside a window that narrows with distance. There is one parameter, and it means something: how straight a professional can putt. This is a [**generative model**](../reference.md#generative-model), built from how the data arise.

**Model 3: angle and distance.** A straight putt can still stop short or run past. Mark Broadie supposed that players aim one foot beyond the hole, and that the ball drops if it would have rolled between 0 and 3 feet beyond. With a relative error of distance $\sigma_d$, multiply the formula above by

$$\Phi\!\left(\frac{2}{(x+1)\sigma_d}\right) - \Phi\!\left(\frac{-1}{(x+1)\sigma_d}\right).$$

*In words:* the chance that the length was right, too.

## Picture

![Share of putts made against distance. Dots fall from 0.93 at 2 feet to 0.16 at 20 feet. The logistic curve is too low at 2 feet, too high around 5 to 10 feet, and too low beyond 18. The geometry curve, with one parameter, follows the dots.](assets/06-05-fig1.svg)

## Worked examples

**Example 1: the first two rounds.** Both fits converge without trouble. Model 1 gives $\alpha = 2.23$ and $\beta = -0.256$. Model 2 gives $\sigma = 0.0267$, which is $1.53$ degrees, known to within $0.02$.

| Distance | Data | Logistic | Geometry |
|---|---|---|---|
| 2 ft | 0.93 | 0.85 | 0.96 |
| 5 ft | 0.59 | 0.72 | 0.58 |
| 10 ft | 0.34 | 0.42 | 0.31 |
| 20 ft | 0.16 | 0.05 | 0.16 |

Leave out one whole distance at a time, refit, and predict it ([6.2](06-02-comparing-models.md)). Geometry wins by 128, with a standard error of 65. (The shortcut with weights fails here. The 1,443 putts from 2 feet have too much influence on the logistic curve.) The number understates how clear it is. The logistic curve is wrong in a *pattern*. It has the wrong shape, and no choice of its two numbers can repair it.

Is the geometry model right? No. In a check with $T$ = the squared, scaled misses added over the 19 distances, the data give 64, and fake data sets give about 19. It fits far better than its rival and still not within binomial noise.

**Example 2 (why you'd care): new data.** In 2018 Broadie published 1.25 million putts, up to 75 feet. These players are better: from 10 feet they make $0.39$ and not $0.34$. Refit the angle, and the model still fails. It makes long putts far too easy. From 50 feet it says $0.09$, and the truth is $0.03$. That failure has a reason that any golfer can tell you. From 50 feet the trouble is not the angle but the length.

Model 3 adds just that. With a small extra error term, its two numbers are $1.02$ degrees and $\sigma_d = 0.08$: professionals judge distance to within 8 percent. At none of the 31 distances does it miss by more than one percentage point.

**The decision.** Because the parameters mean something, you can ask questions that were never in the data. A player can practice until the angle error, or the distance error, is 20 percent smaller. Which one?

| Chance to sink from | 5 ft | 10 ft | 20 ft | 40 ft |
|---|---|---|---|---|
| Now | 0.76 | 0.39 | 0.14 | 0.042 |
| Better angle | 0.85 | 0.47 | 0.18 | 0.052 |
| Better distance | 0.77 | 0.42 | 0.17 | 0.051 |

Work on the angle. From long range the two are equal for sinking the putt. (Though from there the second putt matters more, and that depends on distance.) A logistic regression has no way to say any of this.

## Watch out

- **You might think** the workflow is a way to keep trying until you like the answer. Each change needs a reason that comes from the subject or from a failed check, and you report the models that you dropped.
- **You might think** more parameters fit better. Here one beat two. Structure is worth more than flexibility when you know something about how the data arise.
- **You might think** you are done when the checks pass. You are done when what is left does not matter for the decision. Nobody needs the last half point at 31 feet.

## One-liner

> Build a model from how the data came about, let its failures teach you, and stop when the remaining flaws cannot change what you would do.

## Problems

**P1 (🟢)** Take $\sigma = 0.0267$, and use $\arcsin z \approx z$ for small $z$. The gap $R - r$ is $0.107$ feet. Find $p$ at 5 and 10 feet. ($\Phi(0.80) = 0.788$, $\Phi(0.40) = 0.655$)

**P2 (🟡)** (a) A report reads: "We fitted a Bayesian model with noninformative priors. The effect was positive with probability 0.97." List five things that it should also say. (b) Your model fails a check, and three changes would each repair it. How do you choose? (c) A client says: "Just give me the best model and the number." Give two sentences for an answer.

**P3 (🔴, optional)** (a) For large $x$, use $\Phi(z) \approx \frac12 + 0.4z$ to show that the angle part of the geometry model falls like $\frac{1}{x}$. (b) Show that the distance part of Model 3 also falls like $\frac1x$, so that the product falls like $\frac1{x^2}$. (c) The logistic curve falls like $e^{-0.256x}$. By what factor does each curve fall from 40 to 60 feet? The new data give about $0.042$ at 40 feet and $0.021$ at 60. Which law is closer?

<details>
<summary>Solutions</summary>

**P1.** 5 feet: $0.0214/0.0267 = 0.80$, $p = 2\times0.788 - 1 = 0.58$. 10 feet: $0.40$, $p = 0.31$.

**P2.** (a) Any five of: the size of the effect with an interval; the model and the priors in units; what other priors give; $\hat R$, ESS and divergences; a check of the fit; how the data were collected and what is missing; which other models were tried; what it means for the decision. (b) By which has a reason in the subject, then by which predicts held-out data better, then by which is simpler. If the conclusion is the same under all three, say so and move on. (c) "Our best estimate is this, and the plausible range is that. Under the other reasonable model the number changes by so much, and your decision does not (or does)."

**P3.** (a) $\arcsin\frac{R-r}{x} \approx \frac{R-r}{x}$, so $p \approx 0.8\,\frac{R - r}{\sigma x}$. (b) The two arguments become small: $0.4\left(\frac{2}{(x+1)\sigma_d} + \frac{1}{(x+1)\sigma_d}\right) = \frac{1.2}{(x+1)\sigma_d}$. (c) Geometry alone: $\frac{40}{60} = 0.67$. The product: $0.44$. Logistic: $e^{-5.1} = 0.006$. The data: $0.50$. The product is closest, and at these distances the formula has not quite reached its limit.

</details>

## Flashback

**From [6.4](06-04-trials-that-learn.md):** A plan looks at the data five times and declares success at $P > 0.975$ with a flat prior. The drug is useless. Is the chance of a false success $2.5$ percent? What would you do?

<details>
<summary>Solution</summary>

No, about 7 percent. Simulate the plan and raise the threshold to about $0.992$, or use a skeptical prior.

</details>

## Connections

- **Backward:** Every module is in here: priors ([1.5](01-05-where-priors-come-from.md)), checking the chains ([4.4](04-04-has-it-worked.md)), checking the fit ([6.1](06-01-does-the-model-fit.md)), comparison ([6.2](06-02-comparing-models.md)) and the decision ([6.3](06-03-from-beliefs-to-decisions.md)).
- **Forward:** For models with more parts of the same kind, start with [`statistical-learning`](../../statistical-learning/syllabus.md) or [`time-series`](../../time-series/syllabus.md). For the question of what causes what, go to [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md).
- **Sideways:** The habit of building from the mechanism and not from a convenient curve is that of physics. [`philosophy-of-science` 3.1](../../philosophy-of-science/lessons/03-01-two-schools-of-statistical-inference.md) asks why it should lead to the truth.
