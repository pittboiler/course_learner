# Psychology · Lesson 1.1: How big is a difference?

> ⏱ ~15 min · Module 1: How to study a mind · Unlocks: [1.2 Measuring what you cannot see](01-02-measuring-what-you-cannot-see.md), [1.4 Why famous findings failed](01-04-why-famous-findings-failed.md)

## Why this matters

"Men and women are wired differently." "Screens change the teenage brain." "Meditators remember more." Every week brings a headline like these. Nearly all of them report that two averages differ, and that the difference is "significant".

That word tells you only that chance alone would seldom produce such a gap. It does not tell you whether you could ever *notice* it. With enough people in the study, a difference too small to matter to anyone is significant. So the first question about any finding in psychology is not "is it real?" but "how big is it?"

## The idea

Suppose a memory course adds 3 points to a test score. Is that a lot? It depends on how much people differ anyway. If scores usually lie within 2 points of one another, 3 points is enormous. If they are spread over 60 points, you would never see it in a single person.

So measure the gap in units of the ordinary spread. Divide the difference between the averages by the standard deviation. The result is called **Cohen's $d$**, and it works for reaction times, moods and centimeters alike.

You need a feeling for the scale. Among American adults men are on average 175.0 cm tall and women 161.3 cm, and within each sex the standard deviation is about $7.2$. So $d$ is about $1.9$. That is what a difference looks like that you can see from across the street. Hardly anything in psychology comes close. A drug against depression beats a sugar pill by about $0.3$ in the published studies ([7.3](07-03-depression-and-what-helps.md) looks for the rest). The best ways of studying beat the worst by about $0.8$. For mathematics scores of American boys and girls, $d$ is close to zero.

A small $d$ means that the two groups overlap almost completely. Knowing someone's group then tells you next to nothing about that person. But small does not always mean unimportant, as Example 2 shows.

## The formal version

Two groups have averages $M_1$ and $M_2$ and the same standard deviation $s$. Then

$$\boxed{\ d = \frac{M_1 - M_2}{s}\ }$$

*In words:* [the gap between the averages, counted in standard deviations](../reference.md#cohens-d).

If both groups follow a bell curve, $d$ can be turned into things that are easier to picture. Let $\Phi(z)$ be the share of a standard normal curve that lies below $z$. Pick one person from each group at random. The chance that the one from the higher group scores higher is

$$P = \Phi\!\left(\frac{d}{\sqrt2}\right).$$

*In words:* the [probability of superiority](../reference.md#probability-of-superiority). At $d = 0$ it is 50 percent, a coin toss.

The share of the two curves that coincides is $2\,\Phi(-d/2)$, the **overlap**.

A correlation $r$ is an effect size too. For two groups of equal size, $r = d/\sqrt{d^2 + 4}$, and $r^2$ is the share of all the variation that goes with the group.

| $d$ | chance that the higher group's person wins | overlap | $r$ | $r^2$ |
|---|---|---|---|---|
| $0.2$ | 56 percent | 92 percent | $0.10$ | $0.01$ |
| $0.5$ | 64 percent | 80 percent | $0.24$ | $0.06$ |
| $0.8$ | 71 percent | 69 percent | $0.37$ | $0.14$ |
| $1.9$ | 91 percent | 34 percent | $0.69$ | $0.47$ |

## Picture

![Two pairs of bell curves. With a difference of 0.3 standard deviations the two curves lie almost on top of each other and share 88 percent of their area. With 1.9, the difference in height between men and women, they stand apart and share 34 percent.](assets/01-01-fig1.svg)

## Worked examples

**Example 1: a memory course.** People who took the course score 103 on average and the others 100. The standard deviation is 15.

- $d = 3/15 = 0.2$.
- Take one person who did the course and one who did not. The first does better in $\Phi(0.2/1.414) = \Phi(0.141) = 56$ percent of such pairs. Without any course it would be 50.
- The two groups overlap by $2\,\Phi(-0.1) = 92$ percent.

The study may well be honest and the result real. The advertisement "improves your memory" is still generous. You would beat a stranger 56 times in 100 and not 50.

**Example 2 (why you'd care): small shifts and long tails.** A stressful year moves the average anxiety score of a whole country up by $d = 0.3$. Nobody would notice that in a friend. But suppose clinics treat everyone who scores more than 2 standard deviations above the old average.

- Before: $\Phi(-2) = 2.3$ percent of people.
- After: the cut now lies only $2 - 0.3 = 1.7$ above the average, and $\Phi(-1.7) = 4.5$ percent.

The waiting rooms are twice as full. The average has hardly moved, and the tail has doubled. So ask two different questions. For *one person*, a small $d$ says little. For *a health service*, or for a cheap measure applied to millions, it may say a great deal.

The same effect works the other way too. If one group is over-represented among the very best at something, that does not show that the groups differ much. Beyond 2 standard deviations a difference of $0.3$ gives two to one, and beyond 3 it already gives $2.6$ to one.

## Watch out

- **You might think** "significant" means large. It means only that chance alone would seldom produce such a gap. A study of 100,000 people finds a $d$ of $0.02$ significant.
- **You might think** a small average difference allows you to predict what someone is like. At $d = 0.2$ the overlap is 92 percent. You would do almost as well by tossing a coin.
- **You might think** $r^2 = 0.01$ means that the thing explains nothing worth knowing. A pill that saves one more person in a hundred has a tiny $r^2$ as well.
- **You might think** $0.2$ is small, $0.5$ medium and $0.8$ large, and that is that. Jacob Cohen offered these labels as a last resort. What counts depends on the cost of the measure and what is at stake.

## One-liner

> Before you ask whether two groups differ, ask how much they overlap.

## Problems

Useful values: $\Phi(0.28) = 0.61$, $\Phi(0.2) = 0.58$, $\Phi(-2.5) = 0.0062$, $\Phi(-2.1) = 0.0179$.

**P1 (🟢)** Children in a reading program score 106 on average and others 100, with a standard deviation of 15. (a) Find $d$. (b) How often does a child from the program beat a child from outside it? (c) By how much do the groups overlap?

**P2 (🟡)** A study reports that hours of gaming and aggression correlate at $r = 0.2$. (a) Which share of the variation in aggression goes with gaming? (b) Turn $r$ into a $d$, using $d = 2r/\sqrt{1 - r^2}$. (c) A newspaper prints: "Gamers are aggressive." Write one sentence that is fair to the number.

**P3 (🔴, optional)** A school offers a place in its special class to every child more than $2.5$ standard deviations above the average. Group A is ahead of group B by $d = 0.4$, and the cut lies $2.5$ above the average of B. (a) Which share of each group gets in? (b) What is the ratio? (c) A visitor sees the class and says: "A must be far more gifted than B." What is wrong with that?

<details>
<summary>Solutions</summary>

**P1.** (a) $6/15 = 0.4$. (b) $\Phi(0.4/1.414) = \Phi(0.283) = 61$ percent of the time. (c) $2\,\Phi(-0.2) = 2(1 - 0.58) = 84$ percent.

**P2.** (a) $0.2^2 = 4$ percent. (b) $0.4/\sqrt{0.96} = 0.41$. (c) For example: "On average people who play more are slightly more aggressive, but the two groups overlap by more than 80 percent, and the study does not say which comes first." (The last part is the subject of [1.3](01-03-cause-or-company.md).)

**P3.** (a) From B, $\Phi(-2.5) = 0.62$ percent. From A the cut is only $2.1$ above the average, so $\Phi(-2.1) = 1.79$ percent. (b) $1.79/0.62 = 2.9$. (c) The visitor judges two whole groups by their extreme ends. There a modest shift is blown up. In the middle, where nearly everyone is, the groups overlap by 84 percent.

</details>

## Connections

- **Backward:** The normal curve and its table are [`prob-stat-refresher` 2.3](../../prob-stat-refresher/lessons/02-03-continuous-distributions.md).
- **Forward:** [1.2](01-02-measuring-what-you-cannot-see.md) asks how good the scores are that go into $d$, and [1.4](01-04-why-famous-findings-failed.md) shows what happens to $d$ when only the striking results are printed.
- **Sideways:** Economists prefer to give effects in dollars or jobs, and standard errors with them: [`econometrics` 2.3](../../econometrics/lessons/02-03-hypothesis-tests-confidence-intervals.md). The two habits have the same aim.
