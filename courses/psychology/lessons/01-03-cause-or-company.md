# Psychology · Lesson 1.3: Cause or company?

> ⏱ ~15 min · Module 1: How to study a mind · Builds on: [1.1 How big is a difference?](01-01-how-big-is-a-difference.md), [1.2 Measuring what you cannot see](01-02-measuring-what-you-cannot-see.md) · Unlocks: [1.4 Why famous findings failed](01-04-why-famous-findings-failed.md), [7.4 Does therapy work?](07-04-does-therapy-work.md), [7.6 Are phones making the young unhappy?](07-06-are-phones-making-the-young-unhappy.md)

## Why this matters

The psychologist Daniel Kahneman once lectured to flight instructors in the Israeli air force. Praise works better than shouting, he told them. An old hand objected. After praise for a perfect turn, the next one is worse. After a scream for a bad turn, the next one is better. So don't tell me that praise works and shouting doesn't!

The instructor had seen it with their own eyes, hundreds of times. And they were wrong. What they saw would have happened without any praise or shouting. This lesson is about the ways in which honest experience misleads, and about the one simple device that protects you.

## The idea

You see that people who do A are better off than people who don't. There are four explanations.

*A works.* That is the one you want.

*Something else comes with A.* People who meditate also sleep more, earn more and smoke less. Such a companion is called a **confounder**.

*It goes the other way.* Unhappy people may turn to their phones, so that unhappiness makes screen time and not the reverse.

*Nothing happened at all.* This is the instructor's case. A perfect turn is partly skill and partly luck. Luck does not repeat. So after an unusually good turn the next is usually worse, and after an unusually bad one it is usually better, whatever anyone says. This is **regression to the mean**. It strikes whenever people are *chosen because they were extreme*: the saddest patients, the worst schools, the team of the year.

The cure for all three is the same. Toss a coin for each person. Heads get A and tails do not. Now the two groups are alike in sleep, income, luck and everything else that you did not think of, except by chance. And chance you can calculate.

One leak remains. People who know that they are being treated expect to feel better, and report that they do. So give the other group something that looks the same: a sugar pill, a friendly talk. This is the **placebo**. The difference between the two groups is then the effect of the treatment itself.

## The formal version

Let two measurements of the same people have the same average $\mu$ and spread, and let them correlate at $r$. Someone who is $z$ standard deviations from the average the first time will on average be

$$\boxed{\ \hat z_2 = r\,z_1\ }$$

the second time. *In words:* [regression to the mean](../reference.md#regression-to-the-mean). Only the share $r$ of any extreme comes back.

Suppose that you now assign $n$ people to each of two groups by [coin toss](../reference.md#random-assignment). By luck alone the averages will still differ. The typical size of that accident, in standard deviations, is

$$\sqrt{\frac{2}{n}}.$$

*In words:* with 50 people in each group, chance gives gaps of about $0.2$, which is as large as many real effects. With 200, about $0.1$.

## Picture

![Two test scores for 200 simulated people. The lowest 15 percent on the first test, in red, average 1.55 standard deviations below the middle. On the second test, without any treatment, the same people average about 0.9 below.](assets/01-03-fig1.svg)

## Worked examples

**Example 1: the course that did nothing.** A company screens its staff for stress and sends the worst 15 percent to a workshop. Stress is measured again a month later. The two measurements correlate at $0.6$.

- In a normal curve the most extreme 15 percent lie on average $1.55$ standard deviations from the middle.
- With no workshop at all they would come back to $0.6 \times 1.55 = 0.93$.
- That is an improvement of $0.62$ standard deviations. It is more than twice what an antidepressant adds to a sugar pill ([7.3](07-03-depression-and-what-helps.md)).

The workshop leader shows a slide: "participants improved by $0.62$". Every word is true. The participants thank the leader, and mean it.

What should the company have done? Take the worst 30 percent, toss a coin for each, and send half. Both halves will drift back toward the average. If the workshop works, its half will drift further.

**Example 2 (why you'd care): taking apart an improvement.** In 232 trials of drugs against depression, filed with the American drug agency, patients on the drug improved by $9.8$ points on a scale of 52. Patients on the sugar pill improved by $8.0$.

- What the patient sees: a gain of $9.8$ points after starting the pill.
- What the pill's chemistry adds: $9.8 - 8.0 = 1.8$ points, or 18 percent of it.

And the other $8.0$? It is *not* all "the power of belief". People enter such a trial when they feel worst, so regression to the mean is in there. Most episodes of depression also end by themselves in time. Then there is hope, and a doctor who listens every week. To pull these apart you would need a third group that gets nothing at all.

So a patient who says "this pill cured me" and a skeptic who says "it was all in your mind" are making the same mistake. Neither saw what would have happened without it. We come back to these trials in [7.3](07-03-depression-and-what-helps.md).

## Watch out

- **You might think** a control group is there to show that untreated people do *not* get better. It is there to show *how much* they do.
- **You might think** random assignment and random sampling are the same. *Sampling* decides who is in the study, and so to whom the result applies. *Assignment* decides who gets the treatment, and so whether you may speak of a cause. Most experiments in psychology have the second without the first. Their subjects are students.
- **You might think** "correlation is not causation" lets you ignore a correlation. It is a reason to ask which of the four explanations is true. Smoking was convicted without a single trial on people.
- **You might think** statistical controls do the work of a coin. They remove the confounders you measured. The coin removes the ones you never thought of as well.

## One-liner

> People come to you at their worst, so they will get better: ask how much better they get than people like them who were left alone.

## Problems

**P1 (🟢)** Two exams correlate at $0.7$. The top 20 percent on the first lie $1.4$ standard deviations above the average. (a) Where will they lie on average on the second? (b) The teacher gave them a book as a prize after the first exam. Did the book harm them? (c) What happens to the worst 20 percent?

**P2 (🟡)** A town puts speed cameras at the ten crossings that had the most accidents last year. Accidents there fall by 40 percent. (a) Name the two explanations that compete. (b) Design a fair test with the money for ten cameras. (c) The mayor says that it would be immoral to leave dangerous crossings without a camera. Answer in two sentences.

**P3 (🔴, optional)** Children who eat breakfast do better at school. (a) Give one confounder and one way in which the arrow could be reversed. (b) A trial with 50 children in each of two groups offers free breakfast to one of them and finds a gain of $0.15$ standard deviations. How large is the typical accident? What do you conclude? (c) About how many children per group would bring the typical accident down to $0.05$?

<details>
<summary>Solutions</summary>

**P1.** (a) $0.7 \times 1.4 = 0.98$ above. (b) There is no sign of that. A fall from $1.4$ to $0.98$ is exactly what happens without a prize. (c) They rise from $-1.4$ to about $-0.98$, also without any help.

**P2.** (a) The cameras work, or last year's ten worst crossings were partly unlucky and would have improved anyway. (b) Take the *twenty* worst, toss a coin and equip ten. Compare the two sets of ten in the following year. (c) For example: "We have only ten cameras, so ten crossings go without in any case, and a coin is a fair way to choose. And if cameras do not help, next year's money should go to something that does."

**P3.** (a) Families with regular mornings and more money may provide breakfast, sleep and help with homework. Reversed: children who do badly may dread school and have no appetite. (b) $\sqrt{2/50} = 0.2$. The gain is smaller than a typical accident, so the trial tells you almost nothing, neither that breakfast helps nor that it does not. (c) $\sqrt{2/n} = 0.05$ gives $n = 2/0.0025 = 800$.

</details>

## Flashback

**From [1.1](01-01-how-big-is-a-difference.md):** A course raises scores from 50 to 54, with a standard deviation of 8. Find $d$, and use $\Phi(0.354) = 0.64$ to say how often a graduate beats someone who did not take it.

<details>
<summary>Solution</summary>

$d = 4/8 = 0.5$. The chance is $\Phi(0.5/1.414) = \Phi(0.354) = 64$ percent.

</details>

## Connections

- **Backward:** Regression to the mean is noise at work: the less reliable the test ([1.2](01-02-measuring-what-you-cannot-see.md)), the stronger the pull.
- **Forward:** [1.4](01-04-why-famous-findings-failed.md) asks what happens when the typical accident is as large as the effect and only the winners are printed. Trials of therapies are the subject of [7.4](07-04-does-therapy-work.md).
- **Sideways:** The idea of "what would have happened otherwise" is made exact in [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md). In genetics the same formula tells a breeder how much of a parent's advantage returns in the young: [`genetics` 4.2](../../genetics/lessons/04-02-response-to-selection-qtl.md).
