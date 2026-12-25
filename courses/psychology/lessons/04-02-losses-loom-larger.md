# Psychology · Lesson 4.2: Losses loom larger

> ⏱ ~15 min · Module 4: Judging and deciding · Builds on: [2.1 Just noticeable](02-01-just-noticeable.md), [4.1 Rules of thumb](04-01-rules-of-thumb.md) · Unlocks: [4.3 Now or later](04-03-now-or-later.md)

## Why this matters

I toss a coin. Heads, you win 150 dollars. Tails, you lose 100. Do you play?

Most people say no. But the bet is good. On average it brings 25 dollars, and hardly anyone would be ruined by losing 100. The same people buy a lottery ticket on the way home, which is a bad bet, and an insurance for their phone, which is another one.

These habits look like a jumble. In 1979 Daniel Kahneman and Amos Tversky showed that a few rules produce them all. Their paper became one of the most cited in all of social science. Its main results also came through the replication years nearly unharmed.

## The idea

**We feel changes, not states.** Economists had assumed that people care about how much they own. But a person who went from 4 million down to 3 is miserable, and one who went from 1 up to 1.1 is happy. As with light and weight ([2.1](02-01-just-noticeable.md)), the mind compares with a *reference point*, usually how things are now.

**A loss weighs more than an equal gain.** Losing 100 hurts about twice as much as winning 100 pleases. So a coin toss must offer about 200 against 100 before people like it.

**Small chances loom large.** Going from impossible to 1 percent feels like more than going from 41 to 42. So does going from 99 to certain. In between we notice too little.

Put these together and the jumble falls into order. The lottery ticket is a tiny chance of a gain, overweighted: we *buy* the risk. The phone insurance is a tiny chance of a loss, overweighted: we *pay* to avoid the risk. The bank's sure 80 against an 85 percent chance of 100: near certainty we take the sure thing. And someone facing a nearly sure loss will gamble wildly to get back to even. That is the general who sends in more troops, and the trader who doubles the bet at four in the afternoon.

There is a last twist. If the reference point matters, then *words* can move it. "Two hundred of 600 people will be saved" and "400 of 600 will die" are the same outcome. The first makes people careful, and the second makes them gamble. This is called **framing**.

## The formal version

A gamble gives $x$ with probability $p$ and $y$ otherwise, where each is measured from the reference point. Its value to a person is

$$\boxed{\ V = w(p)\,v(x) + w(1-p)\,v(y)\ },\qquad v(x) = \begin{cases} x & \text{gains}\\ \lambda x & \text{losses.}\end{cases}$$

*In words:* the [prospect-theory value](../reference.md#prospect-theory). Losses are multiplied by $\lambda$, and chances are replaced by decision weights $w$.

We leave out one thing, that $v$ also bends a little (the second 100 dollars count for less than the first).

The factor $\lambda$ is [loss aversion](../reference.md#loss-aversion). A review of 607 estimates from 150 articles gives an average of about $2.0$. For the weights, the original data on gains suggest the following.

| chance $p$ | $0.01$ | $0.10$ | $0.50$ | $0.90$ | $0.99$ |
|---|---|---|---|---|---|
| weight $w(p)$ | $0.06$ | $0.19$ | $0.42$ | $0.71$ | $0.91$ |

For mixed bets with chances near one half we shall simply use $w = p$, since both sides are shrunk alike.

## Picture

![Value against gains and losses. For gains the line rises with slope 1. For losses it falls with slope 2. At minus 100 the value is minus 200, at plus 100 it is plus 100. The kink is at the reference point.](assets/04-02-fig1.svg)

## Worked examples

**Example 1: the coin.** Win 150 or lose 100, with $\lambda = 2$.

- $V = 0.5 \times 150 - 0.5 \times 2 \times 100 = 75 - 100 = -25$. No, thank you.
- At which prize would the person just accept? $0.5\,x = 100$, so $x = 200$.

**Example 2 (why you'd care): the same person at two counters.** Each deal has a chance of 1 in 100, and 100 dollars are at stake.

- *Lottery:* a ticket gives 100 dollars with chance $0.01$. A fair price is 1 dollar. It feels like $w(0.01) \times 100 = 6$ dollars. The seller asks 2, and it seems a bargain.
- *Insurance:* a phone worth 100 dollars breaks with chance $0.01$. A fair premium is 1 dollar. The dread is worth about 6. The shop asks 4, and it sells.

The customer pays 6 dollars for things worth 2 and goes home pleased with both. Two industries live on the left end of the table.

That does not make all insurance foolish. If a loss would ruin you, paying more than the average is sensible, for reasons that have nothing to do with $w$. The rule for the wise is dull: insure the house and not the phone.

**How firm is it?** In 2020 researchers in 19 countries put the original questions to 4,098 people again. The pattern came back for 94 percent of the comparisons, though often weaker than in 1979. Loss aversion is disputed at the edges. For very small sums it is weak or absent, some people do not show it, and experienced traders show less. That losses *on average* count for more is well supported. That they count for exactly 2.25 times as much, for everyone, is not.

## Watch out

- **You might think** prospect theory tells you how to choose. It describes what people do. What a rational person should do is another question, which is argued about in decision theory.
- **You might think** loss aversion is the same as disliking risk. In a corner, facing a sure loss, loss-averse people *seek* risk.
- **You might think** framing works only on the inattentive. In the original study doctors chose differently between "90 percent survive" and "10 percent die".
- **You might think** the reference point is always what you have now. It may be what you expected, or what your sister has. Someone who gets a raise of 3 percent and expected 5 has suffered a loss.

## One-liner

> People do not weigh where they will stand but how far they must fall.

## Problems

Take $\lambda = 2$ and the weights of the table.

**P1 (🟢)** (a) A coin toss wins 300 or loses 120. Does the person accept? (b) What is the largest loss they would accept against a win of 300? (c) How much does the bet of (a) bring on average?

**P2 (🟡)** Someone may take 80 dollars for sure or a 90 percent chance of 100. (a) Which is better on average? (b) Which has the higher $V$? ($w(1) = 1$) (c) Now the signs are reversed: lose 80 for sure, or a 90 percent chance of losing 100. Which do they choose, if the same weights hold for losses?

**P3 (🔴, optional)** A colleague rejects a coin toss of $+200$ against $-110$. (a) Check it with $\lambda = 2$. (b) You offer *two* such tosses, to be judged only by the total. The results are $+400$, $+90$ and $-220$ with chances $\tfrac14, \tfrac12, \tfrac14$. Does the colleague accept? (Take the chances as they are.) (c) An investor looks at the value of their shares every day, and another once a year. Shares fall on nearly half of all days, but only in about one year in four. Who will feel worse, and who will be tempted to sell?

<details>
<summary>Solutions</summary>

**P1.** (a) $150 - 120 = +30$. Yes. (b) $0.5 \times 300 = 0.5 \times 2 \times y$ gives $y = 150$. (c) $150 - 60 = 90$ dollars.

**P2.** (a) The gamble: 90 against 80. (b) The sure thing: $80$ against $0.71 \times 100 = 71$. (c) Sure: $-2 \times 80 = -160$. Gamble: $-2 \times 71 = -142$. Now they gamble, which costs 90 on average and not 80. Both times they choose what is worse on average, first out of caution and then out of recklessness.

**P3.** (a) $0.5 \times 200 - 0.5 \times 220 = -10$. Rejected. (b) $\tfrac14 \times 400 + \tfrac12 \times 90 - \tfrac14 \times 440 = 100 + 45 - 110 = +35$. Accepted. Added up, the losses partly disappear. (c) The daily viewer sees a loss almost every second time, and each one hurts double. The yearly viewer owns the same shares and seldom sees a loss. The daily viewer will be tempted to sell.

</details>

## Flashback

**From [4.1](04-01-rules-of-thumb.md):** One in a hundred emails is a fraud. A filter flags 95 percent of frauds and 4 percent of honest emails. An email is flagged. How likely is it to be a fraud? Count 10,000 emails.

<details>
<summary>Solution</summary>

100 frauds, 95 flagged. $9{,}900$ honest ones, 396 flagged. $95/(95 + 396) = 19$ percent.

</details>

## Connections

- **Backward:** The reference point is Weber's comparison with what is already there ([2.1](02-01-just-noticeable.md)).
- **Forward:** So far all payments came at once. [4.3](04-03-now-or-later.md) lets them come later.
- **Sideways:** Whether it can be rational to weigh chances like this is [`decision-theory` 2.3](../../decision-theory/lessons/02-03-the-allais-paradox-and-the-sure-thing-principle.md) and [`decision-theory` 2.4](../../decision-theory/lessons/02-04-risk-beyond-curvature.md). What framing does to the idea that people know what they want is [`philosophy-of-economics` 2.2](../../philosophy-of-economics/lessons/02-02-the-behavioural-challenge.md).
