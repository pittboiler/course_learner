# Psychology · Lesson 1.2: Measuring what you cannot see

> ⏱ ~15 min · Module 1: How to study a mind · Builds on: [1.1 How big is a difference?](01-01-how-big-is-a-difference.md) · Unlocks: [1.3 Cause or company?](01-03-cause-or-company.md), [5.4 What does an IQ test measure?](05-04-what-does-an-iq-test-measure.md), [5.5 Five numbers for a person](05-05-five-numbers-for-a-person.md)

## Why this matters

You can weigh a brain, but not a worry. So how does anyone get from "I often feel tense" to a number that deserves to be put into a table?

Psychologists ask many questions, add up the answers and call the sum "anxiety" or "intelligence". That looks like a trick. It is in fact a careful method with a theory behind it, and the theory can say how much of a score is noise. You will use it whenever somebody shows you a test result: an IQ, a personality profile, a satisfaction survey, or your own child's grade.

## The idea

Step on a bathroom scale twice and you get 70.2 and 70.4. The scale is not perfect, but the two numbers nearly agree. Ask someone twice, a week apart, "How anxious are you, from 1 to 7?" You may get a 3 and then a 5. The person has not changed much. The question was read differently, the bus was late, it rained.

So think of every score as two parts: something steady that you want, and something random that you do not. A test is **reliable** if the steady part is large, so that a second measurement would give nearly the same order of people.

How do you get rid of the noise? In the same way as in physics: measure many times and average. A single question is a bad thermometer. Twenty questions are a good one, because the accidents cancel. That is why tests are long and boring.

But reliable is not enough. In the nineteenth century phrenologists read character from bumps on the skull. Two trained men might well have measured the same bumps. Their results had nothing to do with character. A test is **valid** if it measures what its name promises. Reliability you can compute from the test itself. For validity you must look outside: do people with high anxiety scores avoid lifts, sleep badly, see doctors?

## The formal version

Write an observed score as $X = T + E$, where $T$ is the *true score* (the average over endless repetitions) and $E$ is error, unrelated to $T$. The **reliability** is

$$\rho = \frac{\operatorname{Var}(T)}{\operatorname{Var}(X)}.$$

*In words:* [the share of the differences between scores that is not noise](../reference.md#reliability). It equals the correlation between two equally good versions of the test.

Three rules follow.

**A band around a score.** With standard deviation $s$, the noise in one score has the size $s\sqrt{1 - \rho}$. This is the [standard error of measurement](../reference.md#standard-error-of-measurement).

**Longer is better.** Make a test $k$ times as long, with questions of the same kind. Its reliability becomes

$$\rho_k = \frac{k\rho}{1 + (k-1)\rho}.$$

*In words:* the [Spearman–Brown rule](../reference.md#spearman-brown-rule). The gains are large at first and then shrink.

**Noise hides connections.** If two things truly correlate at $r_{\text{true}}$, and you measure them with reliabilities $\rho_x$ and $\rho_y$, you will see only

$$\boxed{\ r_{\text{seen}} = r_{\text{true}}\sqrt{\rho_x\,\rho_y}\ }$$

*In words:* [attenuation](../reference.md#attenuation). Bad measurement makes the world look less connected than it is.

## Picture

![Reliability against the number of questions. A single question about nerves has a reliability of 0.47 and five questions 0.81. For openness it runs from 0.24 to 0.60. The points lie on the curves of the Spearman–Brown rule.](assets/01-02-fig1.svg)

The dots are computed from the answers of about 2,700 people to a short personality questionnaire. The curves are the rule. It was worked out in 1910 and still fits.

## Worked examples

**Example 1: how sure is an IQ of 130?** IQ tests have a standard deviation of 15 and a reliability of $0.9$ or a little better, which is as good as psychological tests get. Take $0.9$.

- The noise in one score is $15\sqrt{0.1} = 4.7$ points.
- So 95 of 100 scores lie within $1.96 \times 4.7 = 9$ points of the true value.
- A child who scores 130 probably does not have a true score of 130, though. Among all the children with 130, more were lucky than unlucky. The best guess is $100 + 0.9 \times 30 = 127$.

Suppose a school admits children at 130 and turns them away at 126. It is drawing a line inside the noise.

**Example 2 (why you'd care): the missing connection.** You suspect that anxious people sleep worse, and suppose the true correlation is a healthy $0.5$. Your anxiety scale has a reliability of $0.7$, and your single question about sleep $0.6$. You will find

$$0.5\sqrt{0.7 \times 0.6} = 0.32.$$

The share of variation explained falls from 25 percent to 10. A colleague concludes that sleep has little to do with anxiety. In truth your ruler is bad.

Replace the one question by a diary kept for four nights. By the rule above, reliability rises from $0.6$ to $4(0.6)/(1 + 3(0.6)) = 0.86$, and the correlation you see to $0.5\sqrt{0.7 \times 0.86} = 0.39$. You changed nothing in the world, only in the measuring.

This matters most when *one* thing is measured well and *another* badly. The well-measured one will look like the important one.

## Watch out

- **You might think** a test with many decimals is exact. The band around a single score is often wider than the difference that people argue about.
- **You might think** high reliability shows that the test measures what it claims. It shows that it measures *something* steadily. Shoe size is very reliable.
- **You might think** you can always correct a weak correlation upward by dividing by $\sqrt{\rho_x\rho_y}$. You can, and the corrected number is a guess about a world with perfect tests. Say which one you report. Both numbers are common in this course's later lessons.
- **You might think** more questions always help. Only questions of the same kind do. Adding ten questions about handwriting to an anxiety scale makes it longer and worse.

## One-liner

> Every score is a signal plus an accident, and only repetition can tell you how much is which.

## Problems

**P1 (🟢)** A ten-question quiz has a reliability of $0.5$ and a standard deviation of 4 points. (a) What is the standard error of measurement? (b) What does the reliability become with 20 questions? (c) How many questions do you need for $0.9$?

**P2 (🟡)** Two questionnaires, each with a reliability of $0.8$, correlate at $0.72$. One is sold as a test of "grit" and the other is an old scale of conscientiousness. (a) What is the correlation between the true scores? (b) What does that suggest about grit? (c) Is this a question of reliability or of validity?

**P3 (🔴, optional)** A boss has worked with an employee for years and rates them each spring. The ratings of two different bosses of the same person correlate at $0.5$. A hiring test correlates at $0.25$ with one boss's rating. (a) If the test itself has a reliability of $0.9$, estimate how closely its *score* goes with true performance. (b) A critic says: "The test explains 6 percent of performance." What did the critic leave out? (c) And what could the defender of the test be leaving out?

<details>
<summary>Solutions</summary>

**P1.** (a) $4\sqrt{0.5} = 2.8$ points. (b) $2(0.5)/(1 + 0.5) = 0.67$. (c) Set $k(0.5)/(1 + (k-1)0.5) = 0.9$. Then $0.5k = 0.9 + 0.45k - 0.45$, so $0.05k = 0.45$ and $k = 9$: 90 questions.

**P2.** (a) $0.72/\sqrt{0.8 \times 0.8} = 0.90$. (b) At $0.9$ the two are close to being the same thing under two names. (c) Validity. Both scales are reliable. The question is whether the new one measures something that the old one did not. (A large review of real grit scales found a corrected correlation above $0.8$.)

**P3.** (a) The reliability of a single boss's rating is about $0.5$, the correlation between two bosses. So $0.25/\sqrt{0.5} = 0.35$. The $0.9$ is a trap. The firm hires by the score as it is, noise included, so only the boss's noise is taken off. (Dividing by $\sqrt{0.9 \times 0.5}$ gives $0.37$, the value for a perfect version of the test.) (b) $0.25^2 = 6$ percent is about *this boss's rating*, half of which is noise. For true performance it is nearer $0.35^2 = 12$ percent. (c) The bosses may share the same prejudice. Then their agreement is reliable and wrong, and the "true score" is partly the prejudice.

</details>

## Connections

- **Backward:** Error shrinks when you average because of the rule for sums in [`prob-stat-refresher` 3.2](../../prob-stat-refresher/lessons/03-02-sums-and-law-of-large-numbers.md).
- **Forward:** The pull of an extreme score toward the average is regression to the mean, the trap of [1.3](01-03-cause-or-company.md). The IQ test returns in [5.4](05-04-what-does-an-iq-test-measure.md) and personality in [5.5](05-05-five-numbers-for-a-person.md).
- **Sideways:** In economics the same shrinking is called measurement error in a regression, [`econometrics` 3.5](../../econometrics/lessons/03-05-measurement-error-and-simultaneity.md). "Best guess 127, not 130" is the shrinking of [`bayesian-statistics` 3.1](../../bayesian-statistics/lessons/03-01-the-case-for-shrinking.md).
