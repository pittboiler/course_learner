# Bayesian Statistics · Lesson 3.5: Combining studies

> ⏱ ~15 min · Module 3: Many groups at once · Builds on: [3.3 How much to pool](03-03-how-much-to-pool.md), [2.4 Comparing two groups](02-04-comparing-two-groups.md) · Unlocks: [6.4 Trials that learn](06-04-trials-that-learn.md)

## Why this matters

By 1991 seven small trials had tested an injection of magnesium for patients with a heart attack. Combined, they were stunning: 25 deaths among 657 treated patients, against 53 among 644 others. Magnesium was cheap and safe. It seemed to halve the odds of dying. In 1995 a trial with 58,000 patients, called ISIS-4, reported. Deaths among the treated: 2,216. Among the others: 2,103. No benefit at all. Meta-analysis is the main tool by which medicine adds up its evidence, and this is its best-known failure. You should understand both the tool and the failure.

## The idea

Several studies ask the same question. You could combine them as if they were one big study, giving each a weight for its precision. That assumes there is *one* true effect.

Usually there is not. Patients, doses and hospitals differ, so each study has its own true effect. This is the eight schools again. A hierarchical model gives you the average effect and the spread. It also answers the question that a doctor really has: what effect should I expect in the *next* place, which is mine?

The model has a blind spot. It takes the studies it is given. It cannot see the ones that were never published.

## The formal version

For trials with yes-or-no outcomes, use the [**log odds ratio**](../reference.md#log-odds-ratio). With $a$ deaths and $b$ survivors among the treated, $c$ and $d$ among the controls,

$$y = \ln\frac{a\,d}{b\,c}, \qquad \text{se} \approx \sqrt{\frac1a + \frac1b + \frac1c + \frac1d}.$$

*In words:* zero means no effect, negative means fewer deaths, and the uncertainty is ruled by the smallest count.

| | Common effect | Random effects |
|---|---|---|
| Assumes | $\theta_j = \mu$ for all trials | $\theta_j \sim N(\mu, \tau^2)$ |
| Weight of trial $j$ | $1/\sigma_j^2$ | $1/(\sigma_j^2 + \tau^2)$ |
| $\mu$ means | *the* effect | the average over trials |

The second is the model of [3.2](03-02-partial-pooling.md), now called a [**random-effects meta-analysis**](../reference.md#meta-analysis). For a new trial the true effect is

$$\boxed{\ \theta_{\text{new}} \sim N(\mu, \tau^2), \quad\text{with variance about } V_\mu + \tau^2\ }$$

*In words:* the doubt about the average, plus the real differences between places. More trials shrink the first. Nothing shrinks the second.

**The missing trials.** If small trials get published only when they look good, the published ones overstate the effect, and the smaller the trial the more it overstates. This is [**publication bias**](../reference.md#publication-bias). A warning sign is an effect that fades as trials get bigger.

## Picture

![Odds ratios for the magnesium trials with 95 percent intervals, on a log scale. The small trials mostly lie below 1 with long intervals. LIMIT-2, with 2,300 patients, is at 0.74. ISIS-4, with 58,000 patients, is at 1.06 with a very short interval.](assets/03-05-fig1.svg)

## Worked examples

**Example 1: the seven trials.** Combined with weights $1/\sigma_j^2$, the odds ratio is $0.47$ with interval $0.28$ to $0.79$. Now let the trials differ, with a half-normal prior of scale $0.5$ on $\tau$. The average odds ratio is $0.45$, from $0.22$ to $0.87$. But for the *next* trial the interval is $0.12$ to $1.5$. So even in 1991, a careful reader of the seven could not exclude that a new trial would find nothing. The headline "halves the odds" described an average, with a lot of room around it.

**Example 2 (why you'd care): sixteen trials.** Add the later ones, up to and including ISIS-4:

| Model | Odds ratio | 95% interval |
|---|---|---|
| Common effect | 1.01 | 0.96 to 1.08 |
| Random effects, average | 0.48 | 0.29 to 0.73 |

Read that twice. Both rows use the same data. In the first, ISIS-4 has 93 percent of the weight, and magnesium does nothing. In the second, each trial is one draw from a population of trials, and ISIS-4 counts for little more than any other. With a true spread of $0.5$, its weight is 16 percent. So the average trial still finds a miracle.

Which row is right? They answer different questions, and the table cannot choose. The random-effects average is the average over *trials like these*. If the small ones are a biased selection, that average is about the bias. If you think that a patient treated early, as in some small trials, truly gains, then the spread is real. (Some experts argued just this. A later trial of early treatment, with over 6,000 patients, found nothing.) What the data do show is a pattern: the two large trials (ISIS-4, and one with 2,300 patients called LIMIT-2) found much smaller effects than the small ones did as a group. That should have been in the model.

## Watch out

- **You might think** a meta-analysis is stronger than any single study. It is as good as its worst inputs. Seven small trials, each with its own flaws, do not add up to one good trial.
- **You might think** random effects is the cautious choice because its interval is wider. It also gives the smallest, least reliable trials far more say.
- **You might think** a prior could not have helped. A skeptic in 1991 might have said: a treatment that cuts heart-attack deaths by a fifth is a triumph, and halving is almost unheard of. With a prior $N(0, 0.1^2)$ on the log odds ratio, the seven trials give an odds ratio of $0.91$, from $0.76$ to $1.09$. That is a reason to run ISIS-4, and no reason to change practice.

## One-liner

> When you add up studies, model how they differ, ask what the next one would show, and worry about the ones you cannot see.

## Problems

**P1 (🟢)** Two trials have log odds ratios $-0.7 \pm 0.3$ and $-0.1 \pm 0.1$. Combine them assuming one common effect. Give the odds ratio and its 95 percent interval.

**P2 (🟡)** The same two trials, now with $\tau = 0.3$. (a) Find the weights, the average and its standard deviation. (b) Give the 95 percent range of the odds ratio for a new trial. (c) The two analyses differ. Which question does each one answer, and which would you put in front of a hospital that is thinking of using the drug?

**P3 (🔴, optional)** A drug does nothing. Many small trials are run, each with standard error $0.5$ on the log scale. Only those with an estimate below $-0.5$ get published. (a) The average of a standard normal, given that it is below $-1$, is $-1.53$. What odds ratio will a perfect meta-analysis of the published trials report? (b) What if the trials are large, with standard error $0.05$, and are published only when below $-0.05$? (c) So what would a plot of effect against trial size look like, and what does it suggest about the magnesium trials? Does it prove it?

<details>
<summary>Solutions</summary>

**P1.** Precisions $11.1$ and $100$: mean $(-7.78 - 10)/111.1 = -0.16$, standard deviation $0.095$. Odds ratio $0.85$, from $0.71$ to $1.03$.

**P2.** (a) Variances $0.09 + 0.09 = 0.18$ and $0.01 + 0.09 = 0.10$, weights $5.6$ and $10$: average $(-3.89 - 1)/15.6 = -0.31$, standard deviation $0.25$. (b) Standard deviation $\sqrt{0.25^2 + 0.3^2} = 0.39$: from $-1.08$ to $0.46$, so odds ratios from $0.34$ to $1.6$. (c) The first: "what is the one effect, if there is only one?" The second: "what is the average, and how much do places differ?" The hospital is a new place, so it needs (b).

**P3.** (a) $-1.53\times0.5 = -0.76$, an odds ratio of $0.47$. (b) $e^{-0.076} = 0.93$. (c) Small trials show large effects, and the effect fades toward 1 as size grows. That is the pattern in the picture, and $0.47$ happens to be what the seven trials gave. It proves nothing by itself: small trials could also have treated earlier or chosen other patients. It does show that a "halving" can be made from nothing.

</details>

## Flashback

**From [3.4](03-04-rankings-and-small-groups.md):** A group has 4 members, $\sigma = 6$ and $\tau = 2$. Its average is 9 and the overall mean is 5. Find $B$ and the shrunken value.

<details>
<summary>Solution</summary>

$\sigma^2/n = 9$, so $B = 9/13 = 0.69$, and $0.69\times5 + 0.31\times9 = 6.2$.

</details>

## Connections

- **Backward:** The weights and the prediction for a new group come from [3.2](03-02-partial-pooling.md), and the prior on $\tau$ from [3.3](03-03-how-much-to-pool.md).
- **Forward:** Using old trials as a prior for a new one, with a discount, returns in [6.4](06-04-trials-that-learn.md).
- **Sideways:** [`empirical-political-economy` 4.4](../../empirical-political-economy/lessons/04-04-information-and-persuasion-experiments.md) reads six trials that were designed from the start to be combined, and [`empirical-political-economy` 6.4](../../empirical-political-economy/lessons/06-04-what-filtering-does-to-a-literature.md) works out what selective publication does to a whole literature.
