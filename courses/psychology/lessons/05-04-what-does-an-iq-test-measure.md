# Psychology · Lesson 5.4: What does an IQ test measure?

> ⏱ ~15 min · Module 5: Growing up and being different · Builds on: [1.2 Measuring what you cannot see](01-02-measuring-what-you-cannot-see.md), [3.3 The short shelf](03-03-the-short-shelf.md) · Unlocks: [5.6 Genes and homes](05-06-genes-and-homes.md)

## Why this matters

Few numbers have done as much harm as the IQ. It was used to keep people out of schools and countries, and in the United States to sterilize them. Few numbers in psychology are also as reliable, or predict as much. Both are true. So it is worth knowing what the number is, better than those who worship it and those who spit on it.

## The idea

In 1904 the Paris authorities asked Alfred Binet for a way to find children who needed help at school. He collected small tasks: repeat these digits, explain this word, what is missing in this picture? He did not believe that he was measuring something fixed. He wanted to know who needed a better lesson.

In the same year Charles Spearman noticed something odd about school marks. Children who are good at one subject tend to be good at the others, even at subjects that seem to have nothing in common. Since then it has been found with every set of mental tasks: words, numbers, puzzles, speed. *All correlations are positive.* There is no law that says it must be so. It might have been that time spent on words is lost for numbers.

Spearman's reading: each task draws on something special to that task and on something common to all. He called the common part $g$. An IQ is an estimate of it, made from many tasks. What $g$ *is* remains open. It may be one thing, such as the size of the shelf in [3.3](03-03-the-short-shelf.md). Or it may be many small abilities that help each other grow, like fitness. A fit person runs, swims and climbs better, and there is no organ of fitness.

An IQ of 100 is not an amount of anything. It is a *rank*, translated. The test makers give the tasks to a large sample, call its average 100 and its standard deviation 15. So the score says where you stand among people of your age and country, in that year.

And "in that year" matters. Every time tests were renewed, people did better on the old one. In the 1980s James Flynn collected the evidence from many countries. Over the twentieth century the average rose by almost 3 points every ten years. Genes cannot change that fast. Whatever the tests measure, the way we live shapes it.

## The formal version

Let three tests correlate at $r_{12}$, $r_{13}$ and $r_{23}$. Suppose that they do so *only* because all draw on one common factor, and let $\lambda_i$ be the correlation of test $i$ with that factor. Then $r_{12} = \lambda_1\lambda_2$, and so on, and one can solve for each:

$$\boxed{\ \lambda_1 = \sqrt{\frac{r_{12}\; r_{13}}{r_{23}}}\ }$$

*In words:* the [loading](../reference.md#common-factor) of a test says how much it has to do with what is common. With three tests a solution can nearly always be found. With more tests the one-factor idea can fail, and so it can be tested.

A score is then turned into

$$\text{IQ} = 100 + 15\,z,$$

where $z$ is the distance from the average of the norm sample in standard deviations.

## Picture

![Average test score in old norms, 1910 to 2010: a straight line that rises by 0.28 points a year, from 100 to 128. Someone with an average score in 2010 would have had 128 by the norms of 1910.](assets/05-04-fig1.svg)

## Worked examples

**Example 1: finding the common part by hand.** For 687 American volunteers there are three test results: a general admission test, a verbal one and a mathematical one. The correlations are $0.56$ (general, verbal), $0.59$ (general, math) and $0.64$ (verbal, math).

- General: $\sqrt{0.56 \times 0.59/0.64} = 0.72$.
- Verbal: $\sqrt{0.56 \times 0.64/0.59} = 0.78$.
- Math: $\sqrt{0.59 \times 0.64/0.56} = 0.82$.

Check: $0.78 \times 0.82 = 0.64$. Words and numbers go together strongly here. People who take pride in being "a word person and not a number person" are mostly comparing their best with their second best.

**Example 2 (why you'd care): what does it predict?**

- *Itself.* In 1932 nearly every Scottish child of 11 was tested. At 77, 101 of them took the same test again. The correlation was $0.63$. Hardly anything else in a person is as steady over 66 years.
- *School.* In a study of 70,000 English children, ability at 11 and exam results at 16 correlated at $0.81$, with measuring noise removed. It works both ways: each added year of school raises IQ by 1 to 5 points.
- *Work.* For a long time the figure was given as $0.51$. A new analysis in 2022 found that the old corrections had been too generous. Now it is $0.31$. Structured interviews do better, at $0.42$.

What is $0.31$ worth? If a firm takes the best fifth on such a test, those hired lie $1.40$ standard deviations above the average on the test. Their expected performance is $0.31 \times 1.40 = 0.43$ standard deviations above that of people hired by lot. For the firm this is a real gain. For *you* it is a weak forecast. It leaves 90 percent of the differences in performance unexplained.

## Watch out

- **You might think** your great-grandparents, scoring near 70 by today's norms, were dull. They ran farms and wrote fine letters. What rose most are tasks with abstract patterns. Vocabulary and arithmetic rose much less. A century of schools, forms and screens has trained us to think in categories. The rise has now stopped or reversed in several countries. In Norway it did so *between brothers in the same family*, so new genes or new kinds of families are not the reason.
- **You might think** IQ measures how clever someone is in life. It leaves out judgment, drive, imagination, kindness and a hundred special gifts.
- **You might think** a difference between the averages of two groups shows a difference in nature. The Flynn effect alone shows that groups with the *same* genes can differ by 15 points and more. [5.6](05-06-genes-and-homes.md) explains why twin studies cannot settle such a question.
- **You might think** a score is exact. The band is about 9 points to either side ([1.2](01-02-measuring-what-you-cannot-see.md)).

## One-liner

> An IQ is a rank among your contemporaries on what all mental tests have in common.

## Problems

**P1 (🟢)** Three tests correlate at $r_{12} = 0.48$, $r_{13} = 0.42$ and $r_{23} = 0.56$. (a) Find the three loadings. (b) Which test has most to do with the common part? (c) What would the correlations be if there were no common part?

**P2 (🟡)** Norms rise by $0.3$ points a year. A school still uses a test with norms that are 25 years old. (a) What is today's average on it? (b) A child scores 78 on the old norms. The limit for extra help is 75. What would the child score on new norms? (c) Who is harmed by old norms?

**P3 (🔴, optional)** A firm hires the top fifth of applicants ($1.40$ standard deviations above average). (a) Compare the expected gain in performance with a test of $r = 0.31$ and with structured interviews of $r = 0.42$. (b) The old figure for the test was $0.51$. How much had the firm been promised? (c) All the present employees were hired by the test. The boss finds that among them test scores hardly correlate with performance and wants to drop the test. What is wrong with that?

<details>
<summary>Solutions</summary>

**P1.** (a) $\sqrt{0.48 \times 0.42/0.56} = 0.60$, $\sqrt{0.48 \times 0.56/0.42} = 0.80$, $\sqrt{0.42 \times 0.56/0.48} = 0.70$. (b) The second. (c) All zero.

**P2.** (a) About $107.5$. (b) About $78 - 7.5 = 70.5$. (c) Children who need help and do not get it, since old norms make everyone look better.

**P3.** (a) $0.43$ and $0.59$ standard deviations. (b) $0.71$. (c) They were *all* selected for high scores. Among people who hardly differ in the test it can explain hardly anything. To judge the test, one would have to hire some people without regard to it. (Correcting for this effect is just what the old studies had overdone.)

</details>

## Flashback

**From [5.3](05-03-the-first-bond.md):** Children left in poor care score 80 on average, those rescued by lot 92 and other children 104. (a) What share of the gap was closed? (b) What is the gain as a $d$?

<details>
<summary>Solution</summary>

(a) $12/24 = 50$ percent. (b) $12/15 = 0.8$.

</details>

## Connections

- **Backward:** Loadings are correlations with an unseen thing, as the true score was in [1.2](01-02-measuring-what-you-cannot-see.md).
- **Forward:** Whether differences in IQ come from genes or homes is [5.6](05-06-genes-and-homes.md).
- **Sideways:** Finding the few directions that carry most of the variation in many measurements is principal component analysis, [`statistical-learning` 6.1](../../statistical-learning/lessons/06-01-principal-component-analysis.md).
