# Psychology · Reference Card

> Open book. This card is meant to be open while you work, including during
> quizzes. Nothing here is something you're expected to recall cold.

Tools for judging claims about people: how large an effect is, how it was measured, and compared with whom.
If you don't know where to start, use [Which tool for which question](#which-tool-for-which-question). If someone
hands you a study, use [Six questions for any study](#six-questions-for-any-study). The numbers that come up again
and again are in [Sizes worth remembering](#sizes-worth-remembering).

Research, not advice. For your own health ask a doctor. In an emergency in the United States call or text 988.

## Notation

Letters are reused. The table lists the main second meanings.

| Symbol | Means | First used |
|---|---|---|
| $M$, $s$ | average of a group; standard deviation. In 5.1, $s$ is a share of babies | [1.1](lessons/01-01-how-big-is-a-difference.md) |
| $d$, $g$ | gap between two averages in standard deviations. $g$ is the same with a small correction for small groups. In 2.4 and 4.3, $g$ is a gap in time. In 5.4, it is what all mental tests share | [1.1](lessons/01-01-how-big-is-a-difference.md) |
| $r$, $r^2$ | correlation; share of the variation that goes together | [1.1](lessons/01-01-how-big-is-a-difference.md) |
| $\Phi(z)$, $z(p)$ | share of a bell curve below $z$; the point with a share $p$ below it. Each undoes the other | [1.1](lessons/01-01-how-big-is-a-difference.md), [2.2](lessons/02-02-signal-or-noise.md) |
| $X$, $T$, $E$ | observed score, true score, error | [1.2](lessons/01-02-measuring-what-you-cannot-see.md) |
| $\rho$ | reliability. In 5.5, the correlation between two single acts | [1.2](lessons/01-02-measuring-what-you-cannot-see.md) |
| $n$ | people per group, or in all. In 2.1, Stevens' exponent. In 2.4, the number of things on the screen. In 6.4 and 6.6, voices or bystanders | [1.3](lessons/01-03-cause-or-company.md) |
| $k$ | how many times longer a test is; the number of judges or acts. In 2.1, Weber's share. In 3.2, all the behavior there is. In 4.3, impatience. In 6.1, the number of answers to choose from | [1.2](lessons/01-02-measuring-what-you-cannot-see.md), [2.1](lessons/02-01-just-noticeable.md) |
| $I$, $\Delta I$ | strength of a stimulus; smallest change that is noticed. In 7.3, $\bar I$ is the average improvement | [2.1](lessons/02-01-just-noticeable.md) |
| $H$, $F$ | hit rate, false-alarm rate | [2.2](lessons/02-02-signal-or-noise.md) |
| $d'$, $x^*$ | sensitivity; best place for the line | [2.2](lessons/02-02-signal-or-noise.md) |
| $\sigma$, $1/\sigma^2$ | size of the random error of a clue; its precision | [2.3](lessons/02-03-seeing-is-guessing.md) |
| $p$ | a chance or a share: how common something is (2.2, 4.1), a forecast (4.4), how often one voice is right (6.4) | [2.2](lessons/02-02-signal-or-noise.md) |
| $C_F$, $C_M$ | cost of a false alarm; cost of a miss | [2.2](lessons/02-02-signal-or-noise.md) |
| $\theta$, $S$, $D$ | angle in the eye, size, distance. $S$ is also the strength of a feeling (2.1) and happiness (6.2). In 4.3, $D$ is a delay. In 3.5, the time for which you want to remember | [2.3](lessons/02-03-seeing-is-guessing.md) |
| $a$, $b$ | in 2.4, base time and time per item. In 6.2, height and slope of the income line. In 6.6, $b$ is what help is worth and $c$ what it costs. Elsewhere $c$ sets the units (2.1), counts the pieces in a chunk (3.3) or measures flattery (4.4) | [2.4](lessons/02-04-what-you-miss.md) |
| $V$ | strength of an expectation (3.1, 7.2); value of a gamble or of a later reward (4.2, 4.3) | [3.1](lessons/03-01-learning-from-surprise.md) |
| $\alpha$, $\lambda$ | learning speed; what really came. In 4.2, $\lambda$ is loss aversion. In 5.4, $\lambda_i$ is a loading | [3.1](lessons/03-01-learning-from-surprise.md), [4.2](lessons/04-02-losses-loom-larger.md) |
| $R$ | rewards per hour (3.2); share recalled (3.5); trait against true average (5.5); callback ratio (6.5). $R_e$ is everything else that is pleasant | [3.2](lessons/03-02-rewards-and-habits.md) |
| $B$ | behavior (3.2); Brier score (4.4); an act (6.3) | [3.2](lessons/03-02-rewards-and-habits.md) |
| $K$, $N$ | number of things held in mind; number shown | [3.3](lessons/03-03-the-short-shelf.md) |
| $w(p)$, $v(x)$ | weight of a chance; value of a gain or loss | [4.2](lessons/04-02-losses-loom-larger.md) |
| $r_{MZ}$, $r_{DZ}$ | correlation of identical and of fraternal twins | [5.6](lessons/05-06-genes-and-homes.md) |
| $A$, $C$, $E$ | shares of the differences that go with genes, the common home, and everything else | [5.6](lessons/05-06-genes-and-homes.md) |
| $p_o$, $p_e$, $\kappa$ | agreement seen, agreement by chance, kappa | [7.1](lessons/07-01-what-counts-as-a-disorder.md) |
| $p_T$, $p_C$ | share that recovers with treatment and in the comparison group | [7.4](lessons/07-04-does-therapy-work.md) |
| $h$, $S(t)$ | half-life; share still dependent after $t$ years | [7.5](lessons/07-05-when-wanting-takes-over.md) |
| $\delta$ | shift of an average, in standard deviations. In 4.3, what a day of waiting leaves of a value | [7.6](lessons/07-06-are-phones-making-the-young-unhappy.md) |

## Which tool for which question

| Question | Tool | Where |
|---|---|---|
| Two groups differ. Is it much? | [Cohen's d](#cohens-d), [probability of superiority](#probability-of-superiority) | [1.1](lessons/01-01-how-big-is-a-difference.md) |
| How exact is one person's score? | [standard error of measurement](#standard-error-of-measurement) | [1.2](lessons/01-02-measuring-what-you-cannot-see.md) |
| They got better after the treatment | [regression to the mean](#regression-to-the-mean), then [drug against placebo](#drug-against-placebo) | [1.3](lessons/01-03-cause-or-company.md), [7.3](lessons/07-03-depression-and-what-helps.md) |
| Would this come out again? | [power](#power), [winner's curse](#winners-curse) | [1.4](lessons/01-04-why-famous-findings-failed.md) |
| Is a 1-point change noticeable? | [Weber's law](#webers-law) | [2.1](lessons/02-01-just-noticeable.md) |
| A detector, witness or doctor says "yes" | [sensitivity d prime](#sensitivity-d-prime), [natural frequencies](#natural-frequencies) | [2.2](lessons/02-02-signal-or-noise.md), [4.1](lessons/04-01-rules-of-thumb.md) |
| Two clues disagree | [cue weighting](#cue-weighting) | [2.3](lessons/02-03-seeing-is-guessing.md) |
| Can one do both at once? | [attentional bottleneck](#attentional-bottleneck) | [2.4](lessons/02-04-what-you-miss.md) |
| Why was nothing learned? | [Rescorla–Wagner rule](#rescorla-wagner-rule) | [3.1](lessons/03-01-learning-from-surprise.md), [7.2](lessons/07-02-fear-that-feeds-itself.md) |
| Why does the behavior go on? | [matching law](#matching-law) | [3.2](lessons/03-02-rewards-and-habits.md), [7.5](lessons/07-05-when-wanting-takes-over.md) |
| How should I study? | [spacing rule](#spacing-rule), [share lost](#share-lost) | [3.5](lessons/03-05-how-to-study.md) |
| Someone refuses a good bet | [prospect theory](#prospect-theory) | [4.2](lessons/04-02-losses-loom-larger.md) |
| Someone changes their mind as the day comes near | [preference reversal](#preference-reversal) | [4.3](lessons/04-03-now-or-later.md) |
| How good is a forecaster? | [Brier score](#brier-score) | [4.4](lessons/04-04-how-sure-are-you.md) |
| Committee or formula? | [noise in judgment](#noise-in-judgment), [equal weights](#equal-weights) | [4.5](lessons/04-05-experts-and-formulas.md) |
| "It is 60 percent genetic" | [heritability](#heritability) | [5.6](lessons/05-06-genes-and-homes.md) |
| Does money make happy? | [happiness and income](#happiness-and-income) | [6.2](lessons/06-02-does-money-buy-happiness.md) |
| What does this act say about the person? | [what an act tells](#what-an-act-tells) | [6.3](lessons/06-03-reading-other-people.md) |
| Everybody says so. Should I? | [weight of a crowd](#weight-of-a-crowd) | [6.4](lessons/06-04-going-along.md) |
| Is there discrimination? | [callback ratio](#callback-ratio) | [6.5](lessons/06-05-us-and-them.md) |
| Will anyone help? | [someone helps](#someone-helps) | [6.6](lessons/06-06-who-will-help.md) |
| Do two experts agree? | [kappa](#kappa) | [7.1](lessons/07-01-what-counts-as-a-disorder.md) |
| How many must be treated? | [number needed to treat](#number-needed-to-treat) | [7.4](lessons/07-04-does-therapy-work.md) |
| A share rose. Could this cause explain it? | [shift from two shares](#shift-from-two-shares) | [7.6](lessons/07-06-are-phones-making-the-young-unhappy.md) |

## Six questions for any study

1. **How large?** Turn the result into $d$ or into "of 100 people". *([1.1](lessons/01-01-how-big-is-a-difference.md))*
2. **Measured how, and how steadily?** Ask for the reliability. *([1.2](lessons/01-02-measuring-what-you-cannot-see.md))*
3. **Compared with whom, and who decided who was in which group?** Only a coin rules out what nobody thought of. *([1.3](lessons/01-03-cause-or-company.md))*
4. **How many people, and would it come out again?** Look for a large repetition with a plan fixed beforehand. *([1.4](lessons/01-04-why-famous-findings-failed.md))*
5. **Who is missing?** Dropouts, people who never came, studies in the drawer. *([1.4](lessons/01-04-why-famous-findings-failed.md), [7.4](lessons/07-04-does-therapy-work.md), [7.5](lessons/07-05-when-wanting-takes-over.md))*
6. **Could it run the other way, or could a third thing cause both?** *([1.3](lessons/01-03-cause-or-company.md), [7.6](lessons/07-06-are-phones-making-the-young-unhappy.md))*

## Definitions: measuring

### Reliability

The share of the differences between scores that is not noise.

$$\rho = \frac{\operatorname{Var}(T)}{\operatorname{Var}(X)}$$

It equals the correlation between two equally good versions of a test. It does not show *what* is measured (that is **validity**).

*Introduced:* [1.2](lessons/01-02-measuring-what-you-cannot-see.md)

### Random assignment

A coin decides who gets the treatment. The groups then differ only by accident, by about $\sqrt{2/n}$ standard deviations with $n$ people in each. *Random sampling* is something else: it decides to whom the result applies.

*Introduced:* [1.3](lessons/01-03-cause-or-company.md)

### Power

The chance that a study notices an effect that is real. The usual aim is 80 percent. See [the formula](#planning-a-study).

*Introduced:* [1.4](lessons/01-04-why-famous-findings-failed.md)

### Winner's curse

If only significant results are printed, the printed effects are too large, and the more so the smaller the study. With true $d = 0.2$ and 25 people per group they are $3.4$ times too large on average.

*Introduced:* [1.4](lessons/01-04-why-famous-findings-failed.md)

### Heritability

The share of the *differences between people*, in one population at one time, that goes with differences in their genes. It says nothing about one person, about differences between groups, or about what a new environment could do.

*Introduced:* [5.6](lessons/05-06-genes-and-homes.md)

### Intention to treat

Everyone is counted in the group to which the coin assigned them, whether they finished or not.

*Introduced:* [7.4](lessons/07-04-does-therapy-work.md)

## Definitions: mind and behavior

### Base-rate neglect

Answering "how likely is it that the ill test positive?" when asked "how likely is it that a positive is ill?" The rarity of the thing is forgotten. See [natural frequencies](#natural-frequencies).

*Introduced:* [4.1](lessons/04-01-rules-of-thumb.md)

### Attentional bottleneck

Two decisions can't be made at the same moment. If the first takes $t_1$ and the second signal comes after a gap $g$, the second response is late by $\max(0,\ t_1 - g)$.

*Introduced:* [2.4](lessons/02-04-what-you-miss.md)

### Loss aversion

A loss weighs about twice as much as an equal gain: $\lambda \approx 2$ on average over 607 estimates. The reference point need not be what you have. It may be what you expected.

*Introduced:* [4.2](lessons/04-02-losses-loom-larger.md)

### Overregularization

Bending an irregular word by the rule, as in *goed*. The rate is such forms divided by all past forms of irregular verbs. It shows that the child has found the rule.

*Introduced:* [5.2](lessons/05-02-learning-to-talk.md)

### Big Five

Five scales on which people's words for people fall: openness, conscientiousness, extraversion, agreeableness, neuroticism. Scales, not types.

*Introduced:* [5.5](lessons/05-05-five-numbers-for-a-person.md)

### Correspondence bias

Taking what someone does as a sign of what they are, though the situation would have made most people do it. The **halo effect** is a relative: one good trait colors the others.

*Introduced:* [6.3](lessons/06-03-reading-other-people.md)

### Diffusion of responsibility

The more people are present, the less likely *each one* is to act. The chance that *someone* acts need not fall.

*Introduced:* [6.6](lessons/06-06-who-will-help.md)

### Exposure

Going toward a harmless thing that one fears, without a crutch (a **safety behavior**), until the predicted disaster has visibly failed to come. The old fear is overlaid and not erased.

*Introduced:* [7.2](lessons/07-02-fear-that-feeds-itself.md)

### Wanting and liking

Two systems in the brain. Drugs can drive the wanting up while the liking fades.

*Introduced:* [7.5](lessons/07-05-when-wanting-takes-over.md)

## Formulas: how large, how sure

### Cohen's d

$$d = \frac{M_1 - M_2}{s}$$

The gap between two averages, counted in standard deviations. For two groups of equal size $r = d/\sqrt{d^2 + 4}$.

*Introduced:* [1.1](lessons/01-01-how-big-is-a-difference.md)

### Probability of superiority

Pick one person from each group. The one from the higher group scores higher with chance $P = \Phi(d/\sqrt2)$. The curves overlap by $2\Phi(-d/2)$.

| $d$ | wins | overlap | $r$ |
|---|---|---|---|
| $0.1$ | 53 percent | 96 percent | $0.05$ |
| $0.2$ | 56 percent | 92 percent | $0.10$ |
| $0.3$ | 58 percent | 88 percent | $0.15$ |
| $0.5$ | 64 percent | 80 percent | $0.24$ |
| $0.8$ | 71 percent | 69 percent | $0.37$ |
| $1.0$ | 76 percent | 62 percent | $0.45$ |
| $1.9$ | 91 percent | 34 percent | $0.69$ |

*Introduced:* [1.1](lessons/01-01-how-big-is-a-difference.md)

### Values of the bell curve

$z(1-p) = -z(p)$. In the table $\Phi(z) = p$.

| $p$ | $0.50$ | $0.58$ | $0.60$ | $0.69$ | $0.70$ | $0.75$ | $0.80$ |
|---|---|---|---|---|---|---|---|
| $z$ | $0$ | $0.20$ | $0.25$ | $0.50$ | $0.52$ | $0.67$ | $0.84$ |

| $p$ | $0.84$ | $0.90$ | $0.93$ | $0.95$ | $0.975$ | $0.98$ | $0.99$ |
|---|---|---|---|---|---|---|---|
| $z$ | $0.99$ | $1.28$ | $1.48$ | $1.64$ | $1.96$ | $2.05$ | $2.33$ |

*Introduced:* [1.1](lessons/01-01-how-big-is-a-difference.md), [2.2](lessons/02-02-signal-or-noise.md), [7.6](lessons/07-06-are-phones-making-the-young-unhappy.md)

### Standard error of measurement

$$s\sqrt{1 - \rho}$$

The noise in one score. About 95 percent of the time the true score lies within two of these. For an IQ with $\rho = 0.9$ it is $4.7$ points, so the band is about 9 to either side.

*Introduced:* [1.2](lessons/01-02-measuring-what-you-cannot-see.md)

### Spearman-Brown rule

$$\rho_k = \frac{k\rho}{1 + (k-1)\rho}$$

Reliability of a test $k$ times as long, or of the average of $k$ judges.

*Introduced:* [1.2](lessons/01-02-measuring-what-you-cannot-see.md), [4.5](lessons/04-05-experts-and-formulas.md)

### Attenuation

$$r_{\text{seen}} = r_{\text{true}}\sqrt{\rho_x\,\rho_y}$$

Noisy measures make things look less connected than they are.

*Introduced:* [1.2](lessons/01-02-measuring-what-you-cannot-see.md)

### Regression to the mean

$$\hat z_2 = r\,z_1$$

Whoever is extreme once is on average less extreme the next time, without any cause.

*Introduced:* [1.3](lessons/01-03-cause-or-company.md)

### Planning a study

$$\text{power} = \Phi\!\left(\frac{d}{\sqrt{2/n}} - 1.96\right)$$

For 80 percent power one needs about $n = 16/d^2$ people per group. With $m$ looks at pure noise the chance of at least one "finding" is $1 - 0.95^m$.

*Introduced:* [1.4](lessons/01-04-why-famous-findings-failed.md)

### Distance from a coin toss

$$z = \frac{s - 0.5}{\sqrt{0.25/n}}$$

For $n$ yes-or-no choices with a share $s$ of "yes". Accidents stay within $\pm 1.96\sqrt{0.25/n}$ in 95 of 100 cases.

*Introduced:* [5.1](lessons/05-01-what-babies-know.md)

### Difference of two shares

The typical accident is

$$\sqrt{\bar p\,(1 - \bar p)\left(\tfrac1{n_1} + \tfrac1{n_2}\right)}$$

with $\bar p$ the share in both groups together. Beyond two of these, chance is a poor explanation.

*Introduced:* [6.1](lessons/06-01-what-are-feelings-for.md), [6.5](lessons/06-05-us-and-them.md)

### Correction for guessing

$$p_{\text{true}} = \frac{p - 1/k}{1 - 1/k}$$

With $k$ answers to choose from. [Kappa](#kappa) has the same form.

*Introduced:* [6.1](lessons/06-01-what-are-feelings-for.md)

### Kappa

$$\kappa = \frac{p_o - p_e}{1 - p_e}, \qquad p_e = ab + (1-a)(1-b)$$

Agreement beyond chance, when two judges say "yes" with shares $a$ and $b$.

*Introduced:* [7.1](lessons/07-01-what-counts-as-a-disorder.md)

### Shift from two shares

$$\delta = z(1 - p_0) - z(1 - p_1)$$

Turns a rise from $p_0$ to $p_1$ above a line into a shift of the average.

*Introduced:* [7.6](lessons/07-06-are-phones-making-the-young-unhappy.md)

## Formulas: senses and attention

### Weber's law

$$\frac{\Delta I}{I} = k$$

Noticeable steps between $I_0$ and $I$: $N = \ln(I/I_0)/\ln(1+k)$ (Fechner).

*Introduced:* [2.1](lessons/02-01-just-noticeable.md)

### Stevens' power law

$S = c\,I^{\,n}$. Exponents: brightness $0.33$, loudness $0.67$, length $1.0$, electric shock $3.5$.

*Introduced:* [2.1](lessons/02-01-just-noticeable.md)

### Sensitivity d prime

$$d' = z(H) - z(F)$$

How well someone can tell "there" from "not there", whatever they like to say.

*Introduced:* [2.2](lessons/02-02-signal-or-noise.md)

### Best criterion

$$x^* = \frac{d'}{2} + \frac{1}{d'}\ln\!\left(\frac{1-p}{p}\cdot\frac{C_F}{C_M}\right)$$

Say yes above $x^*$, measured from the middle of the "nothing there" curve. Rare things move the line up, costly misses move it down.

*Introduced:* [2.2](lessons/02-02-signal-or-noise.md)

### Cue weighting

$$\hat x = \frac{x_1/\sigma_1^2 + x_2/\sigma_2^2}{1/\sigma_1^2 + 1/\sigma_2^2}, \qquad \frac1{\hat\sigma^2} = \frac1{\sigma_1^2} + \frac1{\sigma_2^2}$$

*Introduced:* [2.3](lessons/02-03-seeing-is-guessing.md)

### Size and distance

$S \approx \theta D$. The size you see is the image times the distance you *suppose*.

*Introduced:* [2.3](lessons/02-03-seeing-is-guessing.md)

### Visual search

$T_{\text{there}} = a + b\,(n+1)/2$ and $T_{\text{not there}} = a + b\,n$. If the target jumps out, $b \approx 0$.

*Introduced:* [2.4](lessons/02-04-what-you-miss.md)

## Formulas: learning and memory

### Rescorla-Wagner rule

$$\Delta V = \alpha\,(\lambda - V_{\text{total}})$$

Learning is a share of the surprise, and $V_{\text{total}}$ adds up *all* signals present.

| Case | What happens |
|---|---|
| outcome keeps coming | $V$ climbs toward 100: $V_n = 100\,(1 - (1-\alpha)^n)$ |
| outcome stops (extinction, exposure) | $V_n = V_0\,(1-\alpha)^n$ |
| a new signal added to one that already predicts | no surprise, so nothing is learned about it (blocking) |
| the feared thing is avoided | no occasion, so $V$ stays |
| a crutch with $V_c < 0$ is there | the total is near zero, so the fear is protected |

The rule treats extinction as erasing. In life the old link stays and can return.

*Introduced:* [3.1](lessons/03-01-learning-from-surprise.md), [7.2](lessons/07-02-fear-that-feeds-itself.md)

### Matching law

$$\frac{B_1}{B_1 + B_2} = \frac{R_1}{R_1 + R_2}, \qquad B = k\,\frac{R}{R + R_e}$$

Behavior is divided like the rewards. The poorer the rest of life ($R_e$), the stronger one single reward.

*Introduced:* [3.2](lessons/03-02-rewards-and-habits.md)

### Working memory capacity

$K = N\,(H - F)$ for $N$ items shown. The usual result is about 3 to 4. With $c$ pieces per chunk one can repeat $K \times c$ pieces.

*Introduced:* [3.3](lessons/03-03-the-short-shelf.md)

### Savings

$$\text{savings} = \frac{L_1 - L_2}{L_1}$$

The share of the work of learning that you are spared the second time.

*Introduced:* [3.4](lessons/03-04-how-fast-do-we-forget.md)

### Forgetting curve

Savings $\approx 0.476\,t^{-0.126}$ with $t$ in hours. Every tenfold wait leaves 75 percent. Fast at first, then slow, and so not a half-life.

*Introduced:* [3.4](lessons/03-04-how-fast-do-we-forget.md)

### Share lost

$1 - R_2/R_1$. Compare methods by what is left after a week and not after five minutes.

*Introduced:* [3.5](lessons/03-05-how-to-study.md)

### Spacing rule

Gap between two sessions: 20 to 40 percent of the time you want to remember, if that is a week, and 5 to 10 percent if it is a year.

*Introduced:* [3.5](lessons/03-05-how-to-study.md)

### Weight of an identification

$$\text{odds after} = \text{odds before} \times \frac{H}{F}$$

$H$ and $F$ are the chances that a guilty and an innocent suspect is picked. Fillers catch guesses.

*Introduced:* [3.6](lessons/03-06-memories-that-never-happened.md)

## Formulas: judging and choosing

### Natural frequencies

$$P(\text{ill} \mid \text{positive}) = \frac{pH}{pH + (1-p)F}$$

Take 1,000 people and count: ill and positive, healthy and positive.

*Introduced:* [4.1](lessons/04-01-rules-of-thumb.md)

### Anchoring index

Difference between the guesses divided by the difference between the anchors. 0 means ignored, 1 means repeated.

*Introduced:* [4.1](lessons/04-01-rules-of-thumb.md)

### Prospect theory

$$V = w(p)\,v(x) + w(1-p)\,v(y)$$

with $v(x) = x$ for gains and $\lambda x$ for losses.

| $p$ | $0.01$ | $0.10$ | $0.50$ | $0.90$ | $0.99$ |
|---|---|---|---|---|---|
| $w(p)$ | $0.06$ | $0.19$ | $0.42$ | $0.71$ | $0.91$ |

For mixed bets near one half the course uses $w = p$.

*Introduced:* [4.2](lessons/04-02-losses-loom-larger.md)

### Hyperbolic discounting

$$V = \frac{A}{1 + kD}$$

After a wait of $1/k$ a reward has lost half its value.

*Introduced:* [4.3](lessons/04-03-now-or-later.md)

### Preference reversal

$$D^* = \frac{A_1(1 + kg) - A_2}{k\,(A_2 - A_1)}$$

Nearer than $D^*$ the small early reward wins, further away the large late one does. With a constant rate, $V = A\,\delta^D$, there is no flip.

*Introduced:* [4.3](lessons/04-03-now-or-later.md)

### Brier score

$$B = \frac1n \sum (p - o)^2$$

Zero is perfect, and always saying 50 percent gives $0.25$. **Calibrated** means that of all events given 70 percent, 70 percent happen.

*Introduced:* [4.4](lessons/04-04-how-sure-are-you.md)

### Dunning-Kruger artifact

$\hat x = 50 + r\,(x - 50) + c$. Weak knowledge of one's rank ($r$ small) plus some flattery for all ($c$) draws the famous picture, without any special blindness of the unskilled.

*Introduced:* [4.4](lessons/04-04-how-sure-are-you.md)

### Noise in judgment

$$r_{\text{judge}} = r_{\text{rule}}\sqrt{\rho}$$

Cures: write the rule down, or average judges who decide separately.

*Introduced:* [4.5](lessons/04-05-experts-and-formulas.md)

### Equal weights

Turn each fact into a $z$-score, with the sign such that more is better, and add. Nearly as good as the best weights, and safer with few cases.

*Introduced:* [4.5](lessons/04-05-experts-and-formulas.md)

## Formulas: growing up and differing

### Transition probability

$P(Y \mid X)$: how often $XY$ occurs divided by how often $X$ occurs. Words end where it drops.

*Introduced:* [5.2](lessons/05-02-learning-to-talk.md)

### Share of the gap closed

$$\frac{M_{\text{rescued}} - M_{\text{left}}}{M_{\text{never}} - M_{\text{left}}}$$

*Introduced:* [5.3](lessons/05-03-the-first-bond.md)

### Common factor

$$\lambda_1 = \sqrt{\frac{r_{12}\,r_{13}}{r_{23}}}$$

How strongly test 1 depends on what three tests share. Check: $\lambda_1\lambda_2 = r_{12}$. IQ is a rank in disguise: $100 + 15z$ among people of the same age and year. Norms age by about $0.28$ points a year.

*Introduced:* [5.4](lessons/05-04-what-does-an-iq-test-measure.md)

### Aggregation

$$r_k = R\sqrt{\frac{k\rho}{1 + (k-1)\rho}}$$

How well a trait predicts the sum of $k$ acts. One act: weak. Twenty acts: strong.

*Introduced:* [5.5](lessons/05-05-five-numbers-for-a-person.md)

### Twin formulas

$$A = 2\,(r_{MZ} - r_{DZ}), \qquad C = 2\,r_{DZ} - r_{MZ}, \qquad E = 1 - r_{MZ}$$

They assume that genes simply add, and that identical twins are not treated more alike in ways that matter. A negative $C$ says that an assumption has failed.

*Introduced:* [5.6](lessons/05-06-genes-and-homes.md)

## Formulas: other people

### Happiness and income

$S = a + b\,\log_2 Y$. Each doubling adds $b$: about $0.08$ standard deviations of mood between people in the United States (more for satisfaction with life), and $0.56$ rungs of a ladder from 0 to 10 between countries. Doublings between two incomes: $\log_2$ of their ratio.

*Introduced:* [6.2](lessons/06-02-does-money-buy-happiness.md)

### What an act tells

$$\text{odds after} = \text{odds before} \times \frac{P(B \mid \text{has the trait, situation})}{P(B \mid \text{has it not, situation})}$$

If anyone would do it there, the ratio is 1.

*Introduced:* [6.3](lessons/06-03-reading-other-people.md)

### Weight of a crowd

$$\text{odds after} = \text{odds before} \times \left(\frac{p}{1-p}\right)^{n}$$

For $n$ voices that judged *separately* and are each right with chance $p$. People who copy count as one.

*Introduced:* [6.4](lessons/06-04-going-along.md)

### Callback ratio

$R = p_A/p_B$. For the same number of calls B must send $R$ times as many applications. One call takes $1/p$ applications on average.

*Introduced:* [6.5](lessons/06-05-us-and-them.md)

### Someone helps

$$P(\text{someone helps}) = 1 - (1 - p_n)^{\,n}$$

*Introduced:* [6.6](lessons/06-06-who-will-help.md)

### Volunteer's dilemma

Help costs $c$ and is worth $b$ to everyone. For cool calculators a given person stays away with chance $(c/b)^{1/(n-1)}$, and nobody helps with chance $(c/b)^{n/(n-1)}$. Real people help more than that.

*Introduced:* [6.6](lessons/06-06-who-will-help.md)

## Formulas: treating

### Drug against placebo

What the doctor sees is what placebo gives (time, regression to the mean, hope, care) plus what the drug adds. Only $\bar I_{\text{drug}} - \bar I_{\text{placebo}}$ belongs to the drug.

*Introduced:* [7.3](lessons/07-03-depression-and-what-helps.md)

### Number needed to treat

$$\text{NNT} = \frac{1}{p_T - p_C}$$

Count everyone who was assigned. The easier the comparison (waiting list, then usual care, then placebo), the smaller the number looks.

*Introduced:* [7.4](lessons/07-04-does-therapy-work.md)

### Recovery curve

$$S(t) = \left(\tfrac12\right)^{t/h}$$

Half-lives of dependence in a survey of 43,093 adults: nicotine 26 years, alcohol 14, cannabis 6, cocaine 5.

*Introduced:* [7.5](lessons/07-05-when-wanting-takes-over.md)

## Sizes worth remembering

| What | Size | Where |
|---|---|---|
| Large repetition of 100 studies: effects shrank to | about half | [1.4](lessons/01-04-why-famous-findings-failed.md) |
| Loss aversion | about 2 | [4.2](lessons/04-02-losses-loom-larger.md) |
| Rises in test scores in the 20th century | almost 3 points per decade | [5.4](lessons/05-04-what-does-an-iq-test-measure.md) |
| IQ at 11 with IQ at 77 | $r = 0.63$ | [5.4](lessons/05-04-what-does-an-iq-test-measure.md) |
| Ability test with job performance; structured interview | $r = 0.31$; $0.42$ | [5.4](lessons/05-04-what-does-an-iq-test-measure.md) |
| One trait with one act | $r \approx 0.3$ | [5.5](lessons/05-05-five-numbers-for-a-person.md) |
| Average share of genes over all twin studies | about one half | [5.6](lessons/05-06-genes-and-homes.md) |
| People telling lies from truth | 54 percent right | [6.3](lessons/06-03-reading-other-people.md) |
| Asch: answers that went along; with one ally | 37 percent; about a quarter of that | [6.4](lessons/06-04-going-along.md) |
| Milgram: went to the end, all versions; range | 44 percent; 3 to 93 | [6.4](lessons/06-04-going-along.md) |
| Extra calls for white over Black applicants, pooled studies | 36 percent | [6.5](lessons/06-05-us-and-them.md) |
| Public fights in which someone stepped in | 91 percent | [6.6](lessons/06-06-who-will-help.md) |
| Cognitive behavioral therapy for anxiety, against placebo | $g = 0.56$ | [7.2](lessons/07-02-fear-that-feeds-itself.md) |
| Antidepressants against placebo | $d \approx 0.24$; 15 more in 100 improve a lot | [7.3](lessons/07-03-depression-and-what-helps.md) |
| Therapy for depression: symptoms halved | 41 percent, against 17 with usual care | [7.4](lessons/07-04-does-therapy-work.md) |
| Digital technology with young people's well-being | $r \approx 0.06$ | [7.6](lessons/07-06-are-phones-making-the-young-unhappy.md) |
| Leaving social media for some weeks | $0.05$ to $0.17$ standard deviations of mood | [7.6](lessons/07-06-are-phones-making-the-young-unhappy.md) |

## Assumed, not taught here

| Fact | Where it's taught |
|---|---|
| Average, variance and standard deviation | [`prob-stat-refresher` 2.1](../prob-stat-refresher/lessons/02-01-expectation-variance-moments.md) |
| The bell curve, and $\Phi$ | [`prob-stat-refresher` 2.3](../prob-stat-refresher/lessons/02-03-continuous-distributions.md) |
| Correlation | [`prob-stat-refresher` 3.1](../prob-stat-refresher/lessons/03-01-joint-distributions-covariance.md) |
| Why averages of many are steady, $\sigma/\sqrt n$ | [`prob-stat-refresher` 3.2](../prob-stat-refresher/lessons/03-02-sums-and-law-of-large-numbers.md), [`prob-stat-refresher` 3.3](../prob-stat-refresher/lessons/03-03-central-limit-theorem.md) |
| Conditional probability and Bayes' rule. Odds are $p/(1-p)$, and back: odds$/(1 + \text{odds})$ | [`prob-stat-refresher` 1.2](../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md) |
| Confidence intervals, tests, the 5 percent level | [`prob-stat-refresher` 4.2](../prob-stat-refresher/lessons/04-02-confidence-intervals.md), [`prob-stat-refresher` 4.3](../prob-stat-refresher/lessons/04-03-hypothesis-testing.md) |
| Independent events: chances multiply (6.4, 6.6) | [`prob-stat-refresher` 1.2](../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md) |
| Logarithms and powers (2.1, 3.4, 6.2, 7.5). $\log_2 x = \ln x/\ln 2$ | [`precalculus` 2.3](../precalculus/lessons/02-03-exponential-and-logarithmic-functions.md) |
| Mixed strategies (6.6) | [`game-theory-refresher` 1.3](../game-theory-refresher/lessons/01-03-mixed-strategies.md) |

## Pitfalls

### Reading a study
- "Significant" does not mean large. *([1.1](lessons/01-01-how-big-is-a-difference.md))*
- An average difference says little about one person. *([1.1](lessons/01-01-how-big-is-a-difference.md))*
- Reliable is not the same as valid. Shoe size is very reliable. *([1.2](lessons/01-02-measuring-what-you-cannot-see.md))*
- People come when they are at their worst, so they will get better anyway. *([1.3](lessons/01-03-cause-or-company.md))*
- Statistical controls remove what was measured. Only the coin removes the rest. *([1.3](lessons/01-03-cause-or-company.md))*
- Ten lucky studies agree with each other nicely. *([1.4](lessons/01-04-why-famous-findings-failed.md))*
- "No evidence of an effect" from a small study is not evidence of no effect. *([1.4](lessons/01-04-why-famous-findings-failed.md), [7.6](lessons/07-06-are-phones-making-the-young-unhappy.md))*

### Seeing and remembering
- A high hit rate without the false alarms says nothing. *([2.2](lessons/02-02-signal-or-noise.md))*
- Knowing about an illusion does not remove it. *([2.3](lessons/02-03-seeing-is-guessing.md))*
- Looking is not seeing, and experts are not immune. *([2.4](lessons/02-04-what-you-miss.md))*
- A repeated punishment that is expected teaches nothing new. *([3.1](lessons/03-01-learning-from-surprise.md))*
- Negative reinforcement is a reward: something bad ends. *([3.2](lessons/03-02-rewards-and-habits.md))*
- Memory for things on a screen is not needed. "Seven items on a slide" is a misuse. *([3.3](lessons/03-03-the-short-shelf.md))*
- What can't be recalled need not be gone. *([3.4](lessons/03-04-how-fast-do-we-forget.md))*
- What feels easy while studying is often forgotten first. Teaching to a "learning style" brings no reliable gain. *([3.5](lessons/03-05-how-to-study.md))*
- Vivid and certain is not the same as true. *([3.6](lessons/03-06-memories-that-never-happened.md))*

### Judging and choosing
- Most positives of a test for a rare thing are false. *([4.1](lessons/04-01-rules-of-thumb.md), [7.1](lessons/07-01-what-counts-as-a-disorder.md))*
- Prospect theory describes. It does not advise. *([4.2](lessons/04-02-losses-loom-larger.md))*
- Waiting for a marshmallow foretells little. *([4.3](lessons/04-03-now-or-later.md))*
- One failed forecast refutes nobody. *([4.4](lessons/04-04-how-sure-are-you.md))*
- A formula repeats the prejudice in its data. It cures noise, not bias. *([4.5](lessons/04-05-experts-and-formulas.md))*

### Differences between people
- A baby that does not search may still know. One that stares may not. *([5.1](lessons/05-01-what-babies-know.md))*
- The "30 million words" come from 42 families. *([5.2](lessons/05-02-learning-to-talk.md))*
- The bond needs somebody who comes back, not the mother in the first hour. *([5.3](lessons/05-03-the-first-bond.md))*
- Tests are ranks within a year, not amounts. *([5.4](lessons/05-04-what-does-an-iq-test-measure.md))*
- Cutting a scale into types throws away most of what it knows. *([5.5](lessons/05-05-five-numbers-for-a-person.md))*
- Heritable does not mean fixed, and a share within groups says nothing about gaps between groups. *([5.6](lessons/05-06-genes-and-homes.md))*

### Other people
- A face is not a feeling. *([6.1](lessons/06-01-what-are-feelings-for.md))*
- Money helps by the doubling, so 1,000 dollars are not the same to all. *([6.2](lessons/06-02-does-money-buy-happiness.md))*
- Before you judge a person, ask who would not have done it there. *([6.3](lessons/06-03-reading-other-people.md))*
- "65 percent obey" is one version out of more than twenty. *([6.4](lessons/06-04-going-along.md))*
- A poster that says how many misbehave makes it normal. *([6.4](lessons/06-04-going-along.md))*
- The implicit test is a tool for averages and not for judging a person. *([6.5](lessons/06-05-us-and-them.md))*
- Contact works for the people one meets, less for the rest. *([6.5](lessons/06-05-us-and-them.md))*
- "38 neighbors watched" never happened. *([6.6](lessons/06-06-who-will-help.md))*

### When the mind hurts
- A diagnosis is a name and not an explanation. *([7.1](lessons/07-01-what-counts-as-a-disorder.md))*
- A crutch protects the fear. *([7.2](lessons/07-02-fear-that-feeds-itself.md))*
- "Mostly placebo" and "saved my life" can both be true. *([7.3](lessons/07-03-depression-and-what-helps.md))*
- Never stop a medicine suddenly because of something you read. *([7.3](lessons/07-03-depression-and-what-helps.md))*
- A large effect may only mean a weak comparison. *([7.4](lessons/07-04-does-therapy-work.md))*
- A clinic sees the long cases. Most people get free of an addiction. *([7.5](lessons/07-05-when-wanting-takes-over.md))*
- Two lines that rise together prove little. *([7.6](lessons/07-06-are-phones-making-the-young-unhappy.md))*
