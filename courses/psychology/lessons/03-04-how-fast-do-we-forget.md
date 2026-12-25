# Psychology · Lesson 3.4: How fast do we forget?

> ⏱ ~15 min · Module 3: Learning and memory · Builds on: [3.3 The short shelf](03-03-the-short-shelf.md) · Unlocks: [3.5 How to study](03-05-how-to-study.md), [3.6 Memories that never happened](03-06-memories-that-never-happened.md)

## Why this matters

You finish a book and could talk about it for an hour. A month later you remember that you liked it. Where did the rest go, how fast, and is it really gone?

In 1880 a German scholar named Hermann Ebbinghaus began to find out with the only subject who would put up with it: himself. For months he learned lists of meaningless syllables (*zof*, *wux*, *kep*), waited, and learned them again. His curve has been checked many times since, last by two Dutch researchers in 2015, one of whom spent 70 hours on the same dreary lists. It holds. And it is not the curve that most people would draw.

## The idea

How do you measure a memory that you cannot call up? Ebbinghaus had a lovely idea. Learn the list *again* and see how much faster it goes. If the first time took 1,000 seconds and the second only 600, then something must have been left, even if not one syllable came to mind. He called the gain **savings**.

What he found is that forgetting is violent and then gentle. After an hour more than half of the benefit is gone. After a day two thirds. But after a *month* a fifth is still there. Someone who has survived the first day has survived the worst.

Compare this with a leaking tank or a radioactive atom. These lose the same *share* in every hour. A memory does not. The older it is, the smaller the share that it loses in the next hour. Old memories are tough, and that is why your grandmother's school poem outlives your last meeting.

Why do we forget? Partly things may simply fade. But much forgetting is **interference**: other things that you learned stand in the way. In old laboratory data, people who learned a list, and had learned none before it, remembered about four fifths of it the next day. People who had learned twenty other lists before it remembered about one fifth. The last list was no harder. It was one of a crowd.

So much of what is "gone" is only lost, like a book on the wrong shelf. The right **cue** finds it. A smell brings back a kitchen. A first letter brings back a name.

## The formal version

If the first learning takes $L_1$ seconds and the second $L_2$,

$$\boxed{\ \text{savings} = \frac{L_1 - L_2}{L_1}\ }$$

*In words:* [the share of the work that you are spared](../reference.md#savings). It is 1 if all is there and 0 if you must start from nothing.

Ebbinghaus' own numbers, from 20 minutes to 31 days, follow a **power law** closely. With $t$ in hours:

$$\text{savings} \approx 0.476\; t^{-0.126}.$$

*In words:* the [forgetting curve](../reference.md#forgetting-curve). Each time the waiting time grows *tenfold*, what is left shrinks to 75 percent of what it was. From 1 hour to 10 is one such step. So is the step from 100 hours to 1,000.

| after | measured | formula |
|---|---|---|
| 20 minutes | $0.58$ | $0.55$ |
| 1 hour | $0.44$ | $0.48$ |
| 9 hours | $0.36$ | $0.36$ |
| 1 day | $0.34$ | $0.32$ |
| 6 days | $0.25$ | $0.25$ |
| 31 days | $0.21$ | $0.21$ |

## Picture

![Savings against time over 31 days. The measured points fall from 0.58 to 0.34 in the first day and then only to 0.21 after a month. The fitted power curve passes through them. A curve that loses the same share every day falls to zero within two weeks.](assets/03-04-fig1.svg)

## Worked examples

**Example 1: one list, twice.** The Dutch subject needed 1,405 seconds for a set of lists and, 20 minutes later, 670 seconds for the same set.

- Savings: $(1{,}405 - 670)/1{,}405 = 0.52$.

After one day the savings were about $0.32$. How long would the second learning take then? $1{,}405 \times (1 - 0.32) = 955$ seconds. Nearly 450 seconds are still being saved, although hardly anything can be recited.

**Example 2 (why you'd care): when to look again.** You leave a lecture. If your memory for it behaves like the curve, how much is lost *when*?

- In the first day: from 1 to $0.32$.
- From the first day to the sixth: $0.32$ to $0.25$.
- From the first month to the third (from 744 hours to 2,200): $0.21$ to $0.476 \times 2{,}200^{-0.126} = 0.18$.

Two thirds of the damage is done before the next evening. So a look at your notes on the *same* or the next day would seem to be worth most. That is half of the truth. The other half is stranger: a review is worth more, not less, when you have *already* begun to forget. [3.5](03-05-how-to-study.md) puts the two together.

Do not trust the *height* of the curve for your own case. Ebbinghaus learned nonsense, just to the point of one perfect recital. Sense, pictures, stories and overlearning lift the curve a great deal. People still recognize the names and faces of most schoolmates decades later. It is the *shape*, steep and then flat, that turns up nearly everywhere.

## Watch out

- **You might think** that what you cannot recall is gone. Savings, recognition and a good cue all show that it often is not.
- **You might think** you should sit in the exam room while studying, because memory depends on the place. The textbook proof was a study of divers who recalled words better in the place where they had learned them, on land or under water. It was repeated in 2021 with sixteen divers and did not come out. Effects of place do exist, but they are small. Effects of *what you were thinking about* are large.
- **You might think** the brain is a hard disk that is filling up. No one has ever reached the limit. Learning makes it easier to learn more of the same kind, because there is more for it to hang on.
- **You might think** forgetting is a fault. You parked your car this morning. It would not help to see every place where you ever parked.

## One-liner

> What survives the first day will probably survive the month.

## Problems

Use $2^{-0.126} = 0.92$ and $10^{-0.126} = 0.75$.

**P1 (🟢)** A list takes 800 seconds to learn and later 520 seconds to learn again. (a) What are the savings? (b) Look at the table: about how long was the pause? (c) The person could not recall a single word before the second round. Does that contradict (a)?

**P2 (🟡)** By the formula savings are $0.476$ after 1 hour. (a) What are they after 10, 100 and 1,000 hours? (b) How much is lost in each of these three steps? (c) A radioactive substance also falls from $0.476$ to $0.357$ in the first 10 hours. What is left of it after 100 hours? ($0.75^{10} = 0.056$)

**P3 (🔴, optional)** Two groups learn the same list of Spanish words. Group A has learned Italian all year and group B nothing. A day later A recalls 40 percent and B 60. (a) Explain this by interference. (b) A's teacher concludes that these students have worse memories. What test would show whether the teacher is right? (c) Which cue would you give A in the exam?

<details>
<summary>Solutions</summary>

**P1.** (a) $280/800 = 0.35$. (b) Between 9 hours and a day. (c) No. The words were not to be found without help, and still the second learning went faster. Savings are a more sensitive measure than recall.

**P2.** (a) $0.357$, $0.268$, $0.201$. (b) $0.119$, $0.089$, $0.067$, though the steps take 9, 90 and 900 hours. (c) It loses a quarter in *every* 10 hours. After 100 hours that is ten times: $0.476 \times 0.75^{10} = 0.476 \times 0.056 = 0.027$. The memory still has ten times as much.

**P3.** (a) For A many Italian words are tied to the same meanings and push themselves forward. (b) Give both groups something with no rival, such as made-up names for made-up tools. If A does as well as B there, its memory is fine. (c) For example, the first letters, or a reminder of a typical Spanish ending: something that fits the Spanish word and not the Italian one.

</details>

## Flashback

**From [3.3](03-03-the-short-shelf.md):** In a test with 10 squares a person notices 52 percent of the changes and gives 12 percent false alarms. How many squares do they hold?

<details>
<summary>Solution</summary>

$K = 10 \times (0.52 - 0.12) = 4$.

</details>

## Connections

- **Backward:** The shelf of [3.3](03-03-the-short-shelf.md) loses things in seconds. This lesson is about what made it past the shelf.
- **Forward:** [3.5](03-05-how-to-study.md) turns the curve into a plan for studying. In [3.6](03-06-memories-that-never-happened.md) the gaps get filled, and not always truthfully.
- **Sideways:** A power law has a straight line on log–log paper, as in [`precalculus` 2.3](../../precalculus/lessons/02-03-exponential-and-logarithmic-functions.md). How connections between nerve cells are strengthened is [`neuroscience` 4.1](../../neuroscience/lessons/04-01-plasticity-ltp-ltd.md).
