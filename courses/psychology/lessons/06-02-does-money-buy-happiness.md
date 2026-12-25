# Psychology · Lesson 6.2: Does money buy happiness?

> ⏱ ~15 min · Module 6: Feeling, and other people · Builds on: [1.2 Measuring what you cannot see](01-02-measuring-what-you-cannot-see.md), [2.1 Just noticeable](02-01-just-noticeable.md) · Unlocks: [6.6 Who will help?](06-06-who-will-help.md)

## Why this matters

"Money can't buy happiness," say people who have some. In 2010 a study with 450,000 answers seemed to give the exact limit: 75,000 dollars a year, and beyond that no more good days. A firm in Seattle raised its lowest pay to nearly that sum.

In 2021 a larger study found no limit at all. Then the authors of both sat down together, with a referee, and worked out who was right. It is one of the finest stories of how science should deal with a quarrel. And the answer is one that neither had expected.

## The idea

First ask what is being measured, since "happiness" is two things.

*How do you judge your life as a whole?* Picture a ladder from 0 to 10. This is **life satisfaction**, a verdict.

*How do you feel right now?* This is **mood**, caught by a phone that beeps at odd moments.

Money goes more closely with the first than with the second. That makes sense. When you judge your life you think of what you have reached. When you play with a child you don't.

Second, look at the *shape*. One thousand dollars more changes the life of someone who has five thousand. For someone with half a million it is not noticed. By now you know the pattern: it is Weber's ([2.1](02-01-just-noticeable.md)). What counts is the *percentage*. So put income on a scale on which each step is a *doubling*. Then the curved line becomes nearly straight, for people within a country and for countries among each other. When older studies compared countries in plain dollars, money seemed to stop working at some point. That was in part the wrong axis.

Third, how large is it? Small, among people in one rich country. Income explains 1 to 3 percent of the differences in happiness. Health, love, having work at all, and a sunny or gloomy nature all weigh more.

And we get used to things. After a wedding satisfaction rises and is back near its old level within a few years. Getting used is quick with a new car and slow with a noisy street. After losing a job many never quite come back.

## The formal version

Let $S$ be happiness and $Y$ income. The data fit

$$\boxed{\ S = a + b\,\log_2 Y\ }$$

*In words:* starting from some level $a$, [every doubling of income adds the same amount $b$](../reference.md#happiness-and-income). Going from 30,000 to 60,000 adds as much as going from 300,000 to 600,000.

Within the United States $b$ is about $0.08$ standard deviations per doubling for *mood*, and clearly more for satisfaction with life. Between countries, on the ladder from 0 to 10, it is about $0.56$ rungs per doubling.

If two incomes differ by a factor $f$, then $\log_2 f$ is the number of doublings between them.

## Picture

![Life satisfaction against income per person for 134 countries in 2022, on an axis where each step doubles income. The points climb along a straight line by 0.56 rungs per doubling, from about 4 near 2,000 dollars to nearly 7 near 60,000. Some countries lie far off the line: Costa Rica above it, Lebanon and Hong Kong below.](assets/06-02-fig1.svg)

## Worked examples

**Example 1: what is a raise worth?** Take $b = 0.08$ per doubling, for mood, and a pay rise from 50,000 to 60,000.

- $\log_2(60/50) = 0.263$ of a doubling. Effect: $0.263 \times 0.08 = 0.02$ standard deviations.
- For someone with 20,000 the *same* 10,000 dollars is $\log_2(30/20) = 0.585$ of a doubling: $0.05$.
- For someone with 200,000 it is $0.07$ of a doubling: $0.006$.

So 10,000 dollars do eight times as much good at the bottom as at the top. This is the psychological core of the case for taxing the rich more. (Whether it also discourages work is a matter for [`public-economics` 5.1](../../public-economics/lessons/05-01-the-linear-income-tax.md).)

And what is a doubling worth, $0.08$? By [1.1](01-01-how-big-is-a-difference.md) someone with twice the income is happier than someone with half of it in 52 of 100 pairs.

**Example 2 (why you'd care): two studies, one truth.** Kahneman and Deaton had asked in 2010 whether people had been happy *yesterday*, yes or no. By 75,000 dollars nearly everyone said yes. The scale had come to its end, not the happiness. It is like a thermometer that stops at 40 degrees.

Matthew Killingsworth had $1.7$ million reports from 33,391 working adults, on a fine scale and in the moment. The line went on rising beyond 80,000 at the same slope.

In 2023 the two, with Barbara Mellers as referee, split people by how happy they were. For the *unhappiest* 15 percent the curve did flatten, at about 100,000. For everyone else it did not, and for the happiest it even got steeper.

So the first study was right about misery and the second about happiness. The money takes away the troubles that money can take away. What remains of misery, grief or loneliness or depression, does not get smaller with a second hundred thousand.

**Is it a cause?** Perhaps happy people earn more. Lotteries help here, since winners are picked by lot. An old study compared 22 winners with 22 neighbors and found no difference. It is much quoted, and it was far too small ([1.4](01-04-why-famous-findings-failed.md)). A study of thousands of Swedish winners found that large prizes raised satisfaction with life for more than ten years. The effect on mood was smaller. That fits the rest.

## Watch out

- **You might think** a rich country must be happy. The line is an average. Costa Rica lies more than half a rung above it, and Lebanon in its crisis lay nearly three rungs below.
- **You might think** people become happier as their country grows. In the United States income per person has doubled since the 1970s, while the share of "very happy" people did not rise. This is Easterlin's paradox, and it is still argued about. One answer is that we compare ourselves with others, and they became richer as well.
- **You might think** you know what will make you happy. People predict fairly well *whether* something will feel good. They are bad at *how long*.
- **You might think** a correlation of $0.1$ means that money is unimportant. It means that within a rich country it is one thing among many. Ask someone who can't pay the rent.

## One-liner

> Money buys satisfaction by the doubling, and for the most unhappy it soon stops buying relief.

## Problems

Take $b = 0.08$ standard deviations and $0.56$ rungs per doubling.

**P1 (🟢)** Income rises from 40,000 to 160,000 dollars. (a) How many doublings is that? (b) What is the effect on mood in standard deviations? (c) What would you need to get the same again?

**P2 (🟡)** Country A has 4,000 dollars per person and country B 64,000. (a) What difference in life satisfaction does the line predict? (b) A grows at 7 percent a year and doubles its income every ten years. After how many years has it gained one rung, by the line? (c) Why might this forecast be wrong?

**P3 (🔴, optional)** You have 20,000 dollars to give away: either to one family with 200,000 or in equal parts to four families with 20,000 each. (a) Compare the total effect in doublings. (b) A critic says: "Your formula assumes that happiness can be added up across people." Is that right, and does it matter? (c) What would the study of 2023 say about giving money to someone rich and deeply unhappy?

<details>
<summary>Solutions</summary>

**P1.** (a) Two. (b) $0.16$. (c) Four times as much again: 640,000 dollars.

**P2.** (a) Four doublings, $4 \times 0.56 = 2.2$ rungs. (b) $1/0.56 = 1.8$ doublings, about 18 years. (c) The line compares *countries at one time*. Within a country over time the gain has often been smaller, as Easterlin found for the United States.

**P3.** (a) Rich: $\log_2(220/200) = 0.14$. Poor: $4 \times \log_2(25/20) = 4 \times 0.32 = 1.29$. Nine times as much. (b) Yes, it assumes that a step on my scale equals a step on yours. No measurement can prove that. But the ratio is so large that one would have to believe in very odd differences to turn it around. (c) That it will probably not help, since their trouble is not of the kind that money solves.

</details>

## Flashback

**From [6.1](06-01-what-are-feelings-for.md):** With five words to choose from, 60 percent of the answers are right. What share is truly recognized?

<details>
<summary>Solution</summary>

$(0.60 - 0.20)/0.80 = 0.50$.

</details>

## Connections

- **Backward:** The logarithm is Fechner's from [2.1](02-01-just-noticeable.md).
- **Forward:** Love and company weigh more than a raise. When strangers help one another is the question of [6.6](06-06-who-will-help.md).
- **Sideways:** Whether a government *should* maximize such a score is [`philosophy-of-economics` 1.2](../../philosophy-of-economics/lessons/01-02-money-and-happiness-as-measures.md). The economists' version of the curved line, utility as the logarithm of wealth, is [`decision-theory` 1.2](../../decision-theory/lessons/01-02-from-expected-value-to-expected-utility.md).
