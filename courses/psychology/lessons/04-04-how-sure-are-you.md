# Psychology · Lesson 4.4: How sure are you?

> ⏱ ~15 min · Module 4: Judging and deciding · Builds on: [1.2 Measuring what you cannot see](01-02-measuring-what-you-cannot-see.md), [1.3 Cause or company?](01-03-cause-or-company.md), [4.1 Rules of thumb](04-01-rules-of-thumb.md) · Unlocks: [4.5 Experts and formulas](04-05-experts-and-formulas.md)

## Why this matters

For ten years American finance chiefs were asked every quarter where the stock market would stand a year later. They were also asked for a low and a high value, such that they were 80 percent sure that the truth would lie between them. If they knew themselves, the truth would fall inside the range 80 percent of the time. It did so 36 percent of the time.

They were not bad at guessing the market. Everyone is. They were bad at knowing *how* bad. That is a separate skill, it can be measured, and to everybody's surprise it can be learned.

## The idea

When a weather forecaster says "70 percent chance of rain" and it stays dry, was the forecast wrong? You cannot tell from one day. But collect all the days on which they said 70. If it rained on 70 percent of these, they are **well calibrated**. "Seventy" from their mouth means seventy.

Forecasters of rain are very well calibrated. Many other experts are not. Doctors have been found far too sure of a pneumonia, and managers far too sure of their budgets. The difference is not intelligence. A forecaster says a number every day and is told the next morning whether it rained. A manager says "we'll be done by June", and by June nobody remembers what was said.

Being calibrated is not enough. Someone who says every day "30 percent, as on an average day" is perfectly calibrated and useless. You also want people to *commit*, to say 5 and 95 when they can. A good score has to reward both.

And what about the famous finding that the incompetent are the most sure of themselves? In 1999 David Kruger and Justin Dunning tested students in logic and grammar and asked each how well they had done compared with others. The worst quarter thought they were above average. (They were not the *most* sure. They placed themselves below the best, only far too high.) "Too stupid to know they are stupid" went around the world. The data are real. But a good part of that picture appears *even if everyone judges themselves equally well*. You already know the reason. It is regression to the mean.

## The formal version

You give a probability $p$ for each of $n$ events. Write $o = 1$ if the event happened and $o = 0$ if not. Your **Brier score** is

$$\boxed{\ B = \frac1n \sum (p - o)^2\ }$$

*In words:* the [average squared miss](../reference.md#brier-score). Zero is perfect. Always saying 50 percent gives $0.25$. The score is built in such a way that you do best, on average, by stating exactly what you believe.

**A machine that makes the Dunning–Kruger picture.** Let $x$ be a person's true rank, from 0 to 100. Suppose that people know their rank only vaguely, and *all equally vaguely*, and that everyone flatters themselves a little. Then the average guess of people at rank $x$ is

$$\hat x = 50 + r\,(x - 50) + c.$$

*In words:* the guess is [pulled toward the middle](../reference.md#dunning-kruger-artifact), because it correlates with the truth only at $r$, and is then lifted by $c$ for everyone.

## Picture

![Self-rated rank against true rank for four quarters of the people, from the formula with r = 0.3 and c = 15. The worst quarter, truly at 12.5, rates itself 54. The best, truly at 87.5, rates itself 76. The line of guesses is much flatter than the line of truth.](assets/04-04-fig1.svg)

## Worked examples

**Example 1: three forecasters.** It rains on four of five days. Anna says 80 percent every day. Ben says 100 percent every day. Carla says 50.

- Anna: $\tfrac15\,(4 \times 0.2^2 + 0.8^2) = \tfrac15\,(0.16 + 0.64) = 0.16$.
- Ben: $\tfrac15\,(4 \times 0 + 1) = 0.20$.
- Carla: $0.25$.

Ben was "right" as often as Anna. He pays for being *certain* on the day when he was wrong. A single "I'm absolutely sure" that fails costs as much as 25 misses of $0.2$.

**Example 2 (why you'd care): the picture without the stupidity.** Put $r = 0.3$ and $c = 15$ into the formula. These are ordinary values.

- The worst quarter has an average rank of $12.5$. Its guess: $50 + 0.3 \times (-37.5) + 15 = 54$. Too high by 41.
- The best quarter has $87.5$. Its guess: $50 + 0.3 \times 37.5 + 15 = 76$. Too low by 11.

That looks just like the famous graph. Yet in this machine the weak know themselves *exactly as well* as the strong. So the graph alone cannot prove that they don't.

To test the idea properly you have to ask whether the guesses of weak people are *more scattered* around their own line. When this was done with 929 adults and a real intelligence test, there was hardly any sign of it. A later study found a small true effect. In another, with about 4,000 people in each of two rounds, those who did badly were also worse at telling which of their answers were right. The honest summary: we are all vague about our own rank, most of us flatter ourselves, and the unskilled do so perhaps a little more. As an insult it does not work.

**Can one learn it?** Between 2011 and 2015 thousands of volunteers competed in forecasting world affairs for an American intelligence agency. An hour of training in probabilities helped, and so did working in teams. The best 2 percent were put together and got better still, year after year. That is not how luck behaves. By [1.3](01-03-cause-or-company.md) the lucky would have fallen back. What did these people do? They began with how often such things happen in general. They broke questions into pieces. They changed their minds often and by little. And they kept score.

## Watch out

- **You might think** one failed forecast refutes a forecaster. "Ten percent" must come true one time in ten, or else it was wrong.
- **You might think** confidence at least shows knowledge. It does so within one person: what you are surer of is more often right. Between people it mostly shows character.
- **You might think** the cure is modesty. Someone who says 60 percent when they are right 90 percent of the time is badly calibrated too. That happens with easy questions.
- **You might think** a wide range is a coward's answer. A range that is too narrow is a false statement about what you know.

## One-liner

> Say how sure you are in numbers, write it down, and look again later.

## Problems

**P1 (🟢)** Four forecasts: 90 percent (it happened), 70 percent (it did not), 20 percent (it did not), 60 percent (it happened). (a) Find the Brier score. (b) Is that better than saying 50 percent each time?

**P2 (🟡)** Take $r = 0.5$ and $c = 10$ in the formula for self-ratings. (a) What does the worst quarter guess (true rank $12.5$), and what does the best ($87.5$)? (b) By how much is each wrong? (c) What happens to the errors if people know their rank perfectly but flatter themselves by 10?

**P3 (🔴, optional)** A manager gave 80 percent ranges for the costs of 20 projects. The true costs fell inside 9 times. (a) How often should they have? (b) What would you advise, besides "make the ranges wider"? (c) The manager replies: "But I was right about which projects would be the dearest." Is that an answer?

<details>
<summary>Solutions</summary>

**P1.** (a) $(0.1^2 + 0.7^2 + 0.2^2 + 0.4^2)/4 = (0.01 + 0.49 + 0.04 + 0.16)/4 = 0.175$. (b) Yes, $0.175 < 0.25$.

**P2.** (a) $50 - 18.75 + 10 = 41$ and $50 + 18.75 + 10 = 79$. (b) The worst are too high by 29, and the best too low by 9. (c) With $r = 1$ everybody is wrong by exactly $+10$ (as far as the scale allows), and the crooked picture disappears.

**P3.** (a) About 16 times. (b) Begin with what similar projects cost in the past, and see how far *their* estimates were off. Write the range down, and compare it with the outcome each time. (c) It answers a different question. Ranking well and knowing one's own error are two skills. The manager may have the first and lack the second.

</details>

## Flashback

**From [4.3](04-03-now-or-later.md):** With $k = 0.1$ per day: what are 120 in 20 days worth today, and 80 in 5 days? Which do you choose?

<details>
<summary>Solution</summary>

$120/3 = 40$ and $80/1.5 = 53$. You take the 80.

</details>

## Connections

- **Backward:** The flat line is regression to the mean ([1.3](01-03-cause-or-company.md)), and vague self-knowledge is a test with low reliability ([1.2](01-02-measuring-what-you-cannot-see.md)).
- **Forward:** If experts misjudge themselves, should we ask them at all? That is [4.5](04-05-experts-and-formulas.md). The confidence of a witness is [3.6](03-06-memories-that-never-happened.md).
- **Sideways:** Why a score that punishes the square of the miss makes honesty the best policy is shown in [`epistemology` 5.2](../../epistemology/lessons/05-02-dutch-books-and-accuracy.md). Engineers of learning machines calibrate their classifiers in the same way: [`machine-learning` 4.2](../../machine-learning/lessons/04-02-classification-metrics.md).
