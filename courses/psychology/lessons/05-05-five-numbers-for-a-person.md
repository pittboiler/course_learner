# Psychology · Lesson 5.5: Five numbers for a person

> ⏱ ~15 min · Module 5: Growing up and being different · Builds on: [1.2 Measuring what you cannot see](01-02-measuring-what-you-cannot-see.md), [5.4 What does an IQ test measure?](05-04-what-does-an-iq-test-measure.md) · Unlocks: [5.6 Genes and homes](05-06-genes-and-homes.md), [6.3 Reading other people](06-03-reading-other-people.md)

## Why this matters

Millions of people every year pay to be told that they are an INTJ or a "blue". It is fun, one recognizes oneself, and firms build teams on it. If you take the same test again five weeks later, there is a good chance that you will be a different type.

Yet people do differ, and the differences last. Your tidy friend was tidy at twelve. So how do you describe a person in a way that is still true next year, and what is the description good for?

## The idea

Where should one begin? Two psychologists in the 1930s began with the dictionary. If a difference between people matters, they reasoned, the language will have a word for it. They found some 18,000. Later researchers had people rate themselves and others on such words and looked at which ratings go together. *Talkative, bold, energetic* go together. So do *orderly, punctual, careful*. In many studies and many languages about five bundles appear. They are called the **Big Five**:

- **Openness**: curious, imaginative, likes the new.
- **Conscientiousness**: orderly, reliable, sticks to plans.
- **Extraversion**: sociable, lively, seeks company.
- **Agreeableness**: kind, trusting, gives way.
- **Neuroticism**: worries, is easily upset. The other end is emotional stability.

Each is a *scale* and not a box. On extraversion most people are in the middle. There is no gap between "introverts" and "extraverts", as there is none between "the tall" and "the short".

In 1968 Walter Mischel almost brought the field down. He showed that a trait score correlates with what a person does in one particular situation at only about $0.3$. Put an "honest" child in a different room and it cheats. So is character an illusion, and is the *situation* everything?

The answer took ten years, and you have it already from [1.2](01-02-measuring-what-you-cannot-see.md). One act is one question. It is mostly noise: who was there, how one slept. Add up twenty acts and the noise cancels. No one can say whether your extraverted friend will talk much at lunch today. Whether they will talk more than you do over the year is nearly certain. A trait is an *average* over situations, and it predicts averages.

## The formal version

Let the trait correlate at $R$ with a person's *true average* behavior, and let two single acts of the same kind correlate at $\rho$. Then the trait predicts the sum of $k$ acts at

$$\boxed{\ r_k = R\,\sqrt{\frac{k\rho}{1 + (k-1)\rho}}\ }$$

*In words:* [the more acts you add up, the more the trait shows](../reference.md#aggregation). Under the root stands the reliability of $k$ acts, as in the rule for longer tests.

## Picture

![Average conscientiousness, agreeableness and neuroticism by age for 2,750 volunteers, in standard deviations. From the under-18s to the 50s and older, conscientiousness rises by about 0.5, agreeableness by about 0.8, and neuroticism falls by about 0.6.](assets/05-05-fig1.svg)

These are different people of different ages, and all of them took part on the internet. But studies that follow the *same* people for decades show the same drift. With the years we become somewhat more reliable, kinder and calmer. The change is fastest between 20 and 40.

## Worked examples

**Example 1: how can $0.3$ be good news?** Let $R = 0.8$ and $\rho = 0.15$. Two single acts have little in common.

- One act: $0.8 \times \sqrt{0.15} = 0.31$. That is Mischel's number.
- Five acts: the reliability is $0.75/1.6 = 0.47$, and $r = 0.8 \times \sqrt{0.47} = 0.55$.
- Twenty acts: $3/3.85 = 0.78$, and $r = 0.71$.

Both sides had been right. For the next hour look at the situation. For the next year look at the person.

**Example 2 (why you'd care): what follows from a score?** In 2019 Christopher Soto tested 78 published links between the Big Five and how life goes, with large new samples and plans fixed in advance. In the light of [1.4](01-04-why-famous-findings-failed.md) many expected a disaster. But 87 percent of the links came back, at about three quarters of their old size.

Conscientiousness goes with good grades, steady work and a longer life. Neuroticism goes with depression and with trouble in marriage, and extraversion with having many friends. The size is typically $r = 0.1$ to $0.3$, about as much as income or intelligence contributes to the same outcomes. As a forecast for one person this is weak. For a large firm or a health service it is useful.

And the types? Take a test with four scales, each with a retest correlation of $0.8$, and cut each at the middle. For one scale about 80 percent of people land on the same side again. For all four that is $0.8^4 = 41$ percent. So six in ten get another type, though the scales themselves are decent. It is the *cutting* that destroys the information. Most people stand near the middle, where a hair's breadth decides between E and I.

## Watch out

- **You might think** a profile that fits you well must be a good test. Give everyone the *same* text ("you have a great need for others to like you, yet you tend to be critical of yourself") and most rate it as very accurate. Vague and flattering always fits.
- **You might think** traits explain behavior. "He is late because he is unconscientious" only says that he is often late. The trait is a summary, and what lies behind it is another question.
- **You might think** character is fixed at 30. It shifts for life, but slowly, and people keep much of their place in the order.
- **You might think** the five are laws of nature. They are what remains when people use words to describe people. In some small societies without writing the bundles look different.

## One-liner

> A trait tells you little about tomorrow and a good deal about the year.

## Problems

**P1 (🟢)** Let $R = 0.7$ and $\rho = 0.2$. How well does the trait predict (a) one act, (b) four acts, (c) sixteen acts?

**P2 (🟡)** A team test sorts people into "red" and "blue" by cutting one scale at the middle. (a) Kim scores 51 and Lou 49 (of 100), and Max scores 95. Who is more alike, and what does the test say? (b) On retest 80 percent keep their color. How many of 10 people change? (c) How would you report the result instead?

**P3 (🔴, optional)** A manager meets an applicant for an hour, finds them shy and does not hire them for sales. (a) What does Mischel's $0.3$ say about this hour? (b) What would you do instead, using the formula? (c) A colleague says: "Then personality is useless for hiring." Correct them.

<details>
<summary>Solutions</summary>

**P1.** (a) $0.7 \times \sqrt{0.2} = 0.31$. (b) $0.8/1.6 = 0.5$ and $0.7 \times \sqrt{0.5} = 0.49$. (c) $3.2/4 = 0.8$ and $0.7 \times \sqrt{0.8} = 0.63$.

**P2.** (a) Kim and Lou are nearly the same. The test puts Kim with Max and says that Lou is the opposite. (b) About 2, although nobody changed. (c) Give the score with a band around it: "51, give or take 10, close to the average."

**P3.** (a) It was one situation, and an interview is an odd one. It tells little about how someone behaves with customers over months. (b) Collect several samples: results from earlier jobs, references about specific situations, a trial day, a questionnaire. (c) It is useless as a verdict from one impression. A score added to other facts, for many hires, does improve the choice a little.

</details>

## Flashback

**From [5.4](05-04-what-does-an-iq-test-measure.md):** Three tests correlate at $r_{12} = 0.63$, $r_{13} = 0.45$ and $r_{23} = 0.35$. Find the loading of the first one.

<details>
<summary>Solution</summary>

$\sqrt{0.63 \times 0.45/0.35} = \sqrt{0.81} = 0.9$.

</details>

## Connections

- **Backward:** The formula is the longer-test rule and the attenuation rule of [1.2](01-02-measuring-what-you-cannot-see.md) put together.
- **Forward:** We are too quick to see traits in a single act of others: [6.3](06-03-reading-other-people.md). How much of a trait is in the genes is [5.6](05-06-genes-and-homes.md).
- **Sideways:** Aristotle thought of character as a habit that shows over a whole life, and critics have used experiments on the power of the situation against him: [`ethics` 4.3](../../ethics/lessons/04-03-modern-virtue-ethics.md).
