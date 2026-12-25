# Psychology · Lesson 1.4: Why famous findings failed

> ⏱ ~15 min · Module 1: How to study a mind · Builds on: [1.1 How big is a difference?](01-01-how-big-is-a-difference.md), [1.3 Cause or company?](01-03-cause-or-company.md) · Unlocks: [4.2 Losses loom larger](04-02-losses-loom-larger.md), [6.4 Going along](06-04-going-along.md)

## Why this matters

Hold a pen between your teeth and you are forced to smile. In 1988 students who did so found cartoons funnier. The study went into every textbook. In 2016 seventeen laboratories repeated it with nearly 2,000 people. The first study had found a difference of $0.82$ points. The seventeen found $0.03$.

It was not alone. In 2015 a large team repeated 100 studies from three leading journals. Of the originals, 97 percent had been "significant". Of the repetitions, 36 percent were, and the effects were on average half as large.

No one had to cheat for this to happen. It follows from arithmetic, and once you see how, you can guess which of today's findings will go next.

## The idea

Imagine that a hundred teams each test some idea, with 25 people in each group. Suppose the effect is real but small, $d = 0.2$. By [1.3](01-03-cause-or-company.md) the typical accident with 25 people is $0.28$. So the results are scattered widely around the truth: some teams find $0.7$, some nothing, some the reverse.

Now add one rule. Journals print only results that are "significant", which here means a $d$ above $0.55$. The teams that found $0.1$ or $0.3$ put their work in a drawer. What does the reader see? About a dozen published studies, all agreeing, with a large effect of about $0.7$. Each of them is an honest report of a lucky draw.

That is the first engine: **small studies plus a filter**. The filter does not only choose *which* effects appear. It makes every one of them too big.

The second engine is freedom. Did the course improve memory? Not significantly. But for women? Without the two sleepy students? After a week, and not after a day? Each look is another lottery ticket. If nothing at all is going on, twenty independent looks give at least one "significant" result 64 percent of the time. The authors may never notice that they did this. The story they tell afterward sounds as if it had been the plan.

The cure is to fix the plan first. In a **registered report** the journal judges the question and the method *before* there are any data, and prints the result whatever it is. When psychologists compared the two kinds of article, 96 percent of the ordinary ones confirmed their first hypothesis. Of the registered ones, 44 percent did.

## The formal version

With $n$ people in each of two groups, an observed $d$ is scattered around the true one with a spread of $\sqrt{2/n}$. It counts as significant if it exceeds $1.96\sqrt{2/n}$. The **power** of a study is its chance of getting there:

$$\boxed{\ \text{power} = \Phi\!\left(\frac{d}{\sqrt{2/n}} - 1.96\right)\ }$$

*In words:* [the chance that a real effect will be noticed](../reference.md#power). (The tiny chance of a significant result in the wrong direction is left out.)

Whatever is printed must lie above the bar. So the average printed effect is larger than the true one, and the lower the power the worse the [inflation](../reference.md#winners-curse):

| true $d$ | people per group | power | average printed $d$ | too big by a factor of |
|---|---|---|---|---|
| $0.2$ | 25 | 11 percent | $0.69$ | $3.4$ |
| $0.4$ | 20 | 24 percent | $0.81$ | $2.0$ |
| $0.4$ | 100 | 81 percent | $0.45$ | $1.1$ |

With $m$ independent looks at pure noise, the chance of at least one "finding" at the 5 percent level is $1 - 0.95^m$.

## Picture

![Each dot is one of 97 repeated studies. Across: the size of the original effect, as a correlation. Up: the size of the repeated effect. Most dots lie below the diagonal, and many lie close to zero. The averages are 0.40 and 0.20.](assets/01-04-fig1.svg)

If the originals had been right on average, the dots would lie on both sides of the diagonal. Here 81 of 97 lie below it.

## Worked examples

**Example 1: how large should the study have been?** You believe in an effect of $d = 0.4$.

- With 20 people per group the spread is $\sqrt{2/20} = 0.316$. The power is $\Phi(0.4/0.316 - 1.96) = \Phi(-0.70) = 24$ percent. Three times out of four you will miss a thing that is really there.
- With 100 it is $\Phi(0.4/0.141 - 1.96) = \Phi(0.87) = 81$ percent.

For decades 20 per group was the custom. A field that works like this will often fail to find what is true, and when it does find it will exaggerate.

**Example 2 (why you'd care): reading the next headline.** An invented one: "Looking at a photo of the sea makes people more patient. Forty students took part." Three questions will do.

- *How many people?* About 20 in each group. Only an effect of $0.62$ or more could have been significant. So the printed effect is at least that large, and probably too large.
- *How surprising is it?* An effect of $0.6$ is what one hopes for from a very good teaching method. From a photo?
- *Was the plan fixed beforehand, and has anyone else done it?* If neither, wait.

When people were asked to bet on which studies would survive a repetition, they did fairly well. The surprising ones with a small sample and a $p$ just under $0.05$ were the ones that fell.

**What fell and what stood?** Many famous results about subtle hints fell or shrank to almost nothing: words about old age that make people walk slowly, a pose that makes them bold, willpower that runs out like fuel. The solid stock of the field stood: the way we see and hear (Module 2), learning and forgetting (Module 3), the effect of a starting number on a guess ([4.1](04-01-rules-of-thumb.md)). Of 78 links between personality and life outcomes, 87 percent were found again, at about three quarters of their old size.

## Watch out

- **You might think** a failed repetition proves that the first result was false. It may have been a poor copy, or itself unlucky. That is why the best tests use many laboratories at once.
- **You might think** the crisis shows that psychology is not a science. Few fields have checked themselves so publicly. Where cancer biology and economics did the same, they found shrinking too.
- **You might think** a result found many times in small studies must be true. Ten lucky draws from the same filter agree with one another nicely.
- **You might think** the failures were a matter of different countries or students. In a test of 28 effects in many places, *which effect* it was mattered far more than *where* it was tried.

## One-liner

> If only the lucky draws are printed, every printed draw looks lucky for a reason.

## Problems

Useful values: $\Phi(-0.84) = 0.20$, $\Phi(0.87) = 0.81$, $\Phi(-1.25) = 0.11$.

**P1 (🟢)** A true effect is $d = 0.2$. (a) What is the power with 50 people per group? ($\sqrt{2/50} = 0.2$, and $\Phi(-0.96) = 0.17$.) (b) And with 400? (c) What is the smallest $d$ that can be significant with 50 per group?

**P2 (🟡)** A student compares two groups on ten different questionnaires. One of them gives $p = 0.03$, and the student writes the article about that one. (a) If nothing is going on, how likely is at least one result below $0.05$? ($0.95^{10} = 0.60$) (b) What should the article say? (c) What should the student do next?

**P3 (🔴, optional)** Two studies of the same idea appear. Study A: 20 per group, $d = 0.75$. Study B: 400 per group, $d = 0.18$. Both are significant. (a) Which is nearer the truth, and why does A come out so high? (b) A friend averages them: "about $0.47$." What is wrong with that? (c) Weight each by its number of people instead. What do you get?

<details>
<summary>Solutions</summary>

**P1.** (a) $\Phi(0.2/0.2 - 1.96) = \Phi(-0.96) = 17$ percent. (b) $\sqrt{2/400} = 0.071$, so $\Phi(2.83 - 1.96) = \Phi(0.87) = 81$ percent. (c) $1.96 \times 0.2 = 0.39$, twice the true effect.

**P2.** (a) $1 - 0.60 = 40$ percent. (b) That ten questionnaires were used, and what all ten showed. (c) Treat the one result as an idea. Write down the plan, collect new data for that one question, and report whatever comes.

**P3.** (a) B. With 20 per group nothing below $1.96\sqrt{0.1} = 0.62$ could have been significant, so A had to be high in order to be printed. (b) It treats a study of 40 people like one of 800. (c) $(40 \times 0.75 + 800 \times 0.18)/840 = 174/840 = 0.21$. Even this is a little too high, since A went through a filter.

</details>

## Flashback

**From [1.2](01-02-measuring-what-you-cannot-see.md):** A question about mood has a reliability of $0.4$. (a) What is the reliability of six such questions together? (b) True mood and true sleep correlate at $0.5$, and sleep is measured perfectly. What do you see with one question, and with six?

<details>
<summary>Solution</summary>

(a) $6(0.4)/(1 + 5(0.4)) = 2.4/3 = 0.8$. (b) $0.5\sqrt{0.4} = 0.32$ with one and $0.5\sqrt{0.8} = 0.45$ with six.

</details>

## Connections

- **Backward:** Power is the spread of [1.3](01-03-cause-or-company.md) put to work.
- **Forward:** From here on, each lesson says how its main result has fared. The great shows of social psychology are in [6.4](06-04-going-along.md).
- **Sideways:** What fraction of significant findings is true depends on how many of the tested ideas were true to begin with: [`philosophy-of-science` 3.3](../../philosophy-of-science/lessons/03-03-replication-error-statistics-and-severe-testing.md). The arithmetic of many looks is [`econometrics` 2.7](../../econometrics/lessons/02-07-multiple-testing-specification-search.md), and the same repair in political science is [`empirical-political-economy` 6.5](../../empirical-political-economy/lessons/06-05-the-replication-and-pre-registration-turn.md).
