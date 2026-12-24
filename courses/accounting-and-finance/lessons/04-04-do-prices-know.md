# Accounting & Corporate Finance · Lesson 4.4: Do prices know?

> ⏱ ~15 min · Module 4: Risk · Builds on: [4.2 The price of risk](04-02-the-price-of-risk.md) · Unlocks: [4.5 Owning the whole market](04-05-owning-the-whole-market.md), [5.4 Going public](05-04-going-public.md), [6.3 Buying a company](06-03-buying-a-company.md)

## Why this matters

The space shuttle *Challenger* broke apart on the morning of January 28, 1986. It took a presidential commission more than four months to report that a rubber seal, in a rocket built by Morton Thiokol, had failed. That same day four large contractors of the shuttle saw their shares fall. By the evening three of them were down by only 2 to 3 percent. Thiokol was down by nearly 12 percent. Nobody had announced anything. How could the price know? And if prices are that clever, how can they sometimes be plainly, provably wrong?

## The idea

Nobody at the exchange knew about the seal. But a few people somewhere knew a little: an engineer, a supplier, somebody who had read the wrong memo. Others watched who was selling. Each trade moved the price a bit. A price is a place where scattered bits of knowledge are added up, because anyone who knows better can make money by acting on it.

This has a consequence that sounds odd. If prices already contain what is known, then only *news* can move them. And news, by definition, cannot be foreseen. So good prices should move *at random*. A price chart that looks like a drunkard's walk is not a sign of madness. It is what you would expect if the easy money has been picked up.

But somebody has to pick it up. Correcting a wrong price takes money, time and nerve. Where that is hard or dangerous, wrong prices can live for a while.

## The formal version

The [**efficient market hypothesis**](../reference.md#efficient-market-hypothesis) says that prices reflect available information. How much information?

| Form | Prices contain | So you cannot profit from |
|---|---|---|
| weak | past prices | charts |
| semi-strong | all public news | reading the paper |
| strong | everything, even secrets | inside knowledge |

The strong form is false: insiders do profit, and it is a crime for a reason.

To test the middle one, use an [**event study**](../reference.md#event-study). The [**abnormal return**](../reference.md#abnormal-return) on the day is

$$\boxed{\ AR = R - \beta R_M,\qquad t = \frac{AR}{\sigma}\ }$$

where $R$ is the share's return, $R_M$ is the market's, and $\sigma$ is the usual size of the share's private daily noise. (A tiny constant is left out.) *In words:* what is left after taking out what the market did, compared with an ordinary day.

Every such test is a double one. If you find an abnormal return, either prices were wrong, or your idea of a normal return was. This is the [**joint hypothesis**](../reference.md#joint-hypothesis) problem.

## Picture

![On March 2, 2000 one share of 3Com cost 82 dollars and contained Palm shares worth 145 dollars, so the rest of 3Com was priced at minus 63 dollars.](assets/04-04-fig1.svg)

## Worked examples

**Example 1: measure the news.** A retailer announces weak sales. Its share falls by $6.8$ percent. The market is down $1.5$ percent that day, and the retailer's beta is $1.2$. On normal days its private noise is $1.6$ percent.

Expected from the market alone: $1.2\times(-1.5) = -1.8$ percent. Abnormal: $-6.8 + 1.8 = -5.0$ percent. $t = \frac{-5.0}{1.6} = -3.1$.

So the news cost the owners 5 percent. If the firm was worth 20 billion, that is 1 billion. Courts use this sum to set damages when a firm has hidden bad news. Lawyers on the two sides then argue about beta.

What does "efficient" predict? That the 5 percent happen at once, and that after that day there is no drift. For most large announcements the fall is over in minutes. But not always. After earnings news, prices have tended to creep on in the same direction for weeks.

**Example 2 (why you'd care): two prices that cannot both be right.** On March 2, 2000 the firm 3Com sold 5 percent of its daughter Palm to the public. It would soon hand the rest to its own owners: about $1.525$ Palm shares for each 3Com share.

At the end of that day Palm cost $95.06$. So the Palm shares inside one 3Com share were worth $1.525\times95.06 = 145$ dollars. And a 3Com share cost $81.81$.

The market was saying that the rest of 3Com, a profitable business with a lot of cash, was worth *minus 63 dollars a share*. No forecast is needed to see that this is wrong. A share cannot be worth less than zero.

Why did no one correct it? In principle it is easy: buy 3Com, and sell Palm shares that you have borrowed. But so few Palm shares were in the hands of people who lend that you could hardly borrow any, at any price. This is a [**limit to arbitrage**](../reference.md#limits-to-arbitrage). The mistake was in the newspapers the next day, and it still took months to go away.

Together the two stories say: prices are quick and well informed *where it is easy to trade against a mistake*. When you find a price that looks wrong, ask first what stops others from fixing it.

## Watch out

- **You might think** "efficient" means that prices are right. It means that you cannot easily tell in which direction they are wrong. Cisco's price in 2000 ([3.4](03-04-shares.md)) looks absurd now. Those who bet against such prices in 1998 could be ruined before they were right.
- **You might think** random movement means that shares are a casino. In a casino the average is against you. The walk of share prices has an upward slope, the premium of [4.2](04-02-the-price-of-risk.md).
- **You might think** a rule that worked in past data will work next year. Test enough rules and some will fit by luck. And a rule that is real gets used until it stops working.

## One-liner

> Prices take in news fast wherever someone can profit from correcting them, so before you call a price wrong, ask why it is still there.

## Problems

**P1 (🟢)** A firm with a beta of $0.9$ rises by $4.2$ percent on a day when the market rises by $1.0$. Its usual private noise is $1.5$ percent a day. (a) Find the abnormal return and $t$. (b) The firm was worth 8 billion the evening before. What was the news worth?

**P2 (🟡)** Which form of the hypothesis, if any, does each finding hurt? (a) Shares that have risen for a year go on rising a little for some months. (b) Directors who buy shares in their own firm do better than the market. (c) The average fund manager does not beat the market. (d) A firm changes its name to include "AI", and its share jumps by 30 percent.

**P3 (🔴, optional)** You find two shares that give the same rights and must have the same price in a year. A costs 100 and B costs 80. You buy one B and sell one borrowed A. Your lender lets you do this as long as your loss on paper is below 25. (a) What do you earn if the prices meet? (b) Next month A is at 130 and B at 90. What happens to you? (c) You were right. Say in two sentences why this shows a limit to arbitrage, and why the gap may *widen* because of people like you.

<details>
<summary>Solutions</summary>

**P1.** (a) $4.2 - 0.9 = 3.3$ percent, $t = 2.2$. (b) $0.033\times8 = 0.26$ billion.

**P2.** (a) The weak form, since past prices help to predict. (Or our idea of a normal return misses something.) (b) Only the strong form, if they use what others do not know. But if their purchases are published and you can still profit by copying them, the semi-strong form too. (c) None. It is what the hypothesis predicts. (d) The semi-strong form: a new name is no news about cash. Unless the name tells something true about a new plan.

**P3.** (a) 20: you got 100, paid 80, and at the end the two cancel. (b) You have gained 10 on B and lost 30 on A, a loss of 20. You are still in, but if the gap widens by 5 more you are closed out with a real loss, although the prices will meet in the end. (c) Being right in a year is no use if you must close next month. And when many who hold the same trade are forced out at once, they buy A and sell B, which pushes the gap further open.

</details>

## Flashback

**From [4.2](04-02-the-price-of-risk.md):** The safe rate is 5 percent, the premium $4.4$. A utility has a beta of $0.5$ and a share that you expect to return $8.5$ percent. Is that more than it needs to earn, and by how much?

<details>
<summary>Solution</summary>

It needs $7.2$ percent. You expect $1.3$ points more. The market disagrees with your forecast, or else the price would already be higher.

</details>

## Connections

- **Backward:** The normal return is the CAPM of [4.2](04-02-the-price-of-risk.md).
- **Forward:** [4.5](04-05-owning-the-whole-market.md) asks what this means for people who are paid to beat the market. Event studies measure takeovers in [6.3](06-03-buying-a-company.md).
- **Sideways:** In econometrics an event study is a cousin of difference-in-differences ([`econometrics` 4.4](../../econometrics/lessons/04-04-event-studies-dynamic-did.md)). A price path without foreseeable changes is a martingale ([`probability-theory` 5.3](../../probability-theory/lessons/05-03-martingales.md)).
