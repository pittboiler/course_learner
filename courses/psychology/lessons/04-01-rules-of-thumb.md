# Psychology · Lesson 4.1: Rules of thumb

> ⏱ ~15 min · Module 4: Judging and deciding · Builds on: [2.2 Signal or noise?](02-02-signal-or-noise.md), [3.6 Memories that never happened](03-06-memories-that-never-happened.md) · Unlocks: [4.2 Losses loom larger](04-02-losses-loom-larger.md), [4.4 How sure are you?](04-04-how-sure-are-you.md), [7.1 What counts as a disorder?](07-01-what-counts-as-a-disorder.md)

## Why this matters

A test for a rare disease comes back positive. How likely is it that you are ill? In 1998 48 experienced German doctors were given problems like this one, with all the numbers. When the numbers came as percentages, 10 percent of the answers were right. When the *same* numbers came as counts of patients, 46 percent were.

So the doctors were not stupid, and the arithmetic was not hard. The question had been put in a form that the mind handles badly. This lesson is about the shortcuts by which we judge likelihood, where they trip us, and how to rephrase a question so that they don't.

## The idea

Nobody calculates probabilities in daily life. We use rules of thumb that swap a hard question for an easy one. Amos Tversky and Daniel Kahneman described three of them in the 1970s.

**Does it look like it?** (*Representativeness*.) "Linda is 31, outspoken and very bright. As a student she cared deeply about discrimination and took part in demonstrations. Which is more likely: that Linda is a bank teller, or that she is a bank teller and active in the feminist movement?" More than 80 percent choose the second. But every feminist bank teller *is* a bank teller. The second cannot be more likely. It only makes the better story.

**Does it come to mind easily?** (*Availability*.) What kills more people, sharks or falling out of bed? You know films about one of them. We judge how frequent things are by how easily examples come, and that depends on the news.

**Where did I start?** (*Anchoring*.) People watched a wheel of fortune stop at a number and then guessed what percentage of African countries are in the United Nations. The wheel was rigged. After 10 the middle guess was 25, and after 65 it was 45. They knew that the number meant nothing.

Of all the effects tested again in the replication years, anchoring was among the strongest. The Linda result comes back too, though it shrinks when you ask "how many out of 100 such women?".

Are we therefore irrational? Gerd Gigerenzer objects that the rules are mostly *good*. "What comes to mind easily" is usually really frequent. And the mind grew up with counts ("three of the ten who ate these berries were sick") and not with percentages of percentages. Both sides agree on the practical lesson: ask with counts.

## The formal version

Let $p$ be the share of people who are ill, $H$ the share of the ill who test positive and $F$ the share of the healthy who do so all the same. Imagine $N$ people. Then $NpH$ of them are ill and positive, and $N(1-p)F$ are healthy and positive. So

$$\boxed{\ P(\text{ill} \mid \text{positive}) = \frac{pH}{pH + (1-p)F}\ }$$

*In words:* [of all the positives, which share is ill](../reference.md#natural-frequencies)? It is Bayes' rule, but you need not remember it. Take 1,000 people and count.

The mistake is to answer with $H$. This is called [base-rate neglect](../reference.md#base-rate-neglect): one forgets how rare the thing was to begin with.

To measure the pull of an anchor, compare two groups:

$$\text{anchoring index} = \frac{\text{difference between the guesses}}{\text{difference between the anchors}}.$$

*In words:* 0 means that the anchor is ignored, and 1 that people simply repeat it. For the wheel it is $(45 - 25)/(65 - 10) = 0.36$.

## Picture

![A tree of counts. Of 1,000 people 10 are ill and 990 are healthy. Of the 10 ill, 8 test positive. Of the 990 healthy, 95 test positive. So 103 are positive, and 8 of them are ill, about 8 percent.](assets/04-01-fig1.svg)

## Worked examples

**Example 1: the positive test.** One percent of women in a screening have breast cancer. The test finds 80 percent of cancers. It also sounds the alarm for $9.6$ percent of the healthy. A woman tests positive.

Take 1,000 women.

- 10 have cancer, and 8 of them test positive.
- 990 do not, and $0.096 \times 990 = 95$ of them test positive as well.
- So $8/(8 + 95) = 8$ percent of the positives have cancer.

Most people, doctors among them, say 70 to 80 percent. They have answered another question: how many of the *ill* test positive. After the test the woman is eight times more at risk than before, and still very probably healthy. She needs a second test and not a farewell.

**Example 2 (why you'd care): who names the first number?** You want to sell a used piano. You hope for 1,500. A buyer opens with 600. Suppose that the anchoring index is $0.36$.

- If you had opened with 2,000 instead, the anchor would have been 1,400 higher.
- That moves the likely result by $0.36 \times 1{,}400 = 504$.

Judges are not immune. In small experiments with German judges and prosecutors, the sentence demanded moved the sentence given, even when the demand was known to come from a pair of dice. What helps? Before you hear a number, write down your own and your reasons for it. If you have heard one already, think up reasons why it might be far wrong. "Just ignore it" does not work.

## Watch out

- **You might think** these errors show a lack of intelligence. Clever people make fewer of some and just as many of others. In the anchoring studies knowing about the effect helped little.
- **You might think** a positive test means nothing if only 8 percent are ill. It raised the risk from 1 percent to 8. The next test starts at 8, and a second alarm then means a good deal more.
- **You might think** everything in the popular books on this has held up. Anchoring, base rates and Linda have. The studies in which reading words about old age made people walk slowly have not.
- **You might think** shortcuts are always worse than calculating. If data are few and the world is changing, a simple rule can beat a complicated model. [4.5](04-05-experts-and-formulas.md) gives examples.

## One-liner

> When somebody gives you a percentage, ask "of whom?", and count a thousand of them.

## Problems

**P1 (🟢)** Two in a hundred passengers carry something forbidden. A scanner spots 90 percent of them and also beeps for 5 percent of the others. (a) Take 1,000 passengers and fill in the counts. (b) It beeps. How likely is it that the passenger carries something? (c) What would base-rate neglect answer?

**P2 (🟡)** Two groups are asked for the price of a flat. The first saw a list price of 300,000 and guesses 340,000 on average. The second saw 500,000 and guesses 410,000. (a) What is the anchoring index? (b) If a third group sees 400,000, what do you predict? (c) What should a surveyor do before opening the seller's file?

**P3 (🔴, optional)** "In 2030 there will be a flood in California that kills more than 1,000 people." Another group reads: "In 2030 an earthquake in California will cause a flood that kills more than 1,000 people." The second group gives the higher probability. (a) Why can that not be right? (b) Which rule of thumb is at work? (c) Why should this worry someone who writes scenarios for a company?

<details>
<summary>Solutions</summary>

**P1.** (a) 20 carry something, and 18 of them set it off. 980 do not, and 49 of them set it off. (b) $18/(18 + 49) = 27$ percent. (c) 90 percent.

**P2.** (a) $(410 - 340)/(500 - 300) = 0.35$. (b) $340 + 0.35 \times 100 = 375$ thousand. (c) Look at the flat, write down a value with reasons, and only then read the list price.

**P3.** (a) Every flood of the second kind is also one of the first kind. A part cannot be more likely than the whole. (b) Representativeness. The earthquake gives the flood a cause and makes a better story. (c) Each added detail makes a scenario more convincing and *less* likely. A rich, vivid plan of the future will be believed too much.

</details>

## Flashback

**From [3.6](03-06-memories-that-never-happened.md):** A guilty suspect is picked in 48 percent of lineups. With an innocent suspect 36 percent of witnesses pick someone, in fair lineups of six. The odds before were 1 to 2. What is the probability of guilt after an identification?

<details>
<summary>Solution</summary>

$F = 36/6 = 6$ percent. The weight is $48/6 = 8$. Odds after: $\tfrac12 \times 8 = 4$ to 1, so 80 percent.

</details>

## Connections

- **Backward:** $H$ and $F$ are the hits and false alarms of [2.2](02-02-signal-or-noise.md).
- **Forward:** The same counts show why few of the people with a "yes" on a questionnaire have a disorder: [7.1](07-01-what-counts-as-a-disorder.md).
- **Sideways:** Bayes' rule is derived in [`prob-stat-refresher` 1.2](../../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md) and used in odds form in [`bayesian-statistics` 1.1](../../bayesian-statistics/lessons/01-01-updating-a-belief.md).
