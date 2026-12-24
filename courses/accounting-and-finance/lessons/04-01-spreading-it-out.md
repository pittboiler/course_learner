# Accounting & Corporate Finance · Lesson 4.1: Spreading it out

> ⏱ ~15 min · Module 4: Risk · Builds on: [3.4 Shares](03-04-shares.md) · Unlocks: [4.2 The price of risk](04-02-the-price-of-risk.md), [4.5 Owning the whole market](04-05-owning-the-whole-market.md)

## Why this matters

At the end of 2000 the workers of Enron had 62 percent of their pension savings in one share: Enron's. A year later the price had gone from over 80 dollars to under one. Many lost their job and their savings in the same month, for the same reason. The worst of it is that they were never paid for running this risk. Most of the danger in a single share can be made to vanish, for nothing, by holding others beside it. This lesson shows how much of it goes, how much stays, and why a few shares matter more than all the rest.

## The idea

An ice-cream seller has bad summers when it rains. An umbrella seller has bad summers when it shines. Buy half of each and your income is steady. Nothing about either shop has changed. You have merely put together risks that do not move together.

Most firms are not such perfect opposites. In a recession nearly all of them suffer. But a lawsuit at one firm, a bad product at another and a brilliant one at a third have nothing to do with each other. Hold a hundred firms and these private accidents cancel out.

So the risk of a share has two parts.

- **Its own.** It cancels in a crowd.
- **The common part.** Everyone has it, so mixing does not help.

One more thing. The gains of shares are lopsided. A share can lose 100 percent and no more, but it can gain 10,000. A few giants carry the average. If you own a handful of firms, you most likely do not have them.

## The formal version

For two assets with weights $w_1, w_2$, risks (standard deviations) $\sigma_1,\sigma_2$ and [correlation](../reference.md#correlation) $\rho$:

$$\sigma_P^2 = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2\,w_1w_2\,\rho\,\sigma_1\sigma_2 .$$

For $n$ shares held in equal parts, each with risk $\sigma$, and correlation $\rho$ between any two:

$$\boxed{\ \sigma_P^2 = \frac{\sigma^2}{n} + \Big(1 - \frac1n\Big)\rho\,\sigma^2\ }$$

*In words:* the first part shrinks as you add names, and the second does not. In the limit, risk is $\sigma\sqrt{\rho}$.

This is [**diversification**](../reference.md#diversification). The part that vanishes is called *specific* or *idiosyncratic* risk. The part that stays is *market* or *systematic* risk.

## Picture

![Risk against the number of shares held. It falls from 30 with one share to 24 with two, 20 with five and 18 with ten, and then flattens above a floor of 16.](assets/04-01-fig1.svg)

## Worked examples

**Example 1: two shares.** One has a risk of 20 percent, the other of 40. You hold half of each.

- If they move in lockstep ($\rho = 1$): $0.5\times20 + 0.5\times40 = 30$ percent. The plain average.
- If $\rho = 0.25$: $\sqrt{0.25\times400 + 0.25\times1600 + 0.5\times0.25\times800} = \sqrt{600} = 24.5$ percent.
- If they are opposites ($\rho = -1$): 10 percent.

You gain from mixing whenever the correlation is below 1. It does not need to be negative.

How does it look in real data? Over the last twenty years the shares of a typical American *industry* had a yearly risk of about 23 percent. Mix five industries and it is about 19. Mix all 49 and it is $17.5$. An industry is already a crowd of firms, so the gain is smaller than with single shares. But look at the floor. Seventeen percent a year is left after you have done everything that mixing can do.

**Example 2 (why you'd care): the few that make the many.** Ten shares cost 1 each. Twenty years later one is worth 8, two are worth $1.5$, two are worth 1 and five are worth $0.4$.

- The average is $\frac{8 + 3 + 2 + 2}{10} = 1.5$. A gain of 50 percent.
- The *typical* share (the median) is worth $0.7$. A loss.
- Without the one winner the other nine average $0.78$.

Now pick two at random. In 80 percent of all cases the winner is not among them, and you probably lose. Buy all ten and you have $1.5$ for sure.

This is how real markets look. Hendrik Bessembinder followed about 30,000 American shares from 1926 to 2025. Only 41 percent of them did better over their lives than short-term government bills. Some 4 percent account for *all* the wealth that shares created beyond bills.

And what did people do? In a large study of American brokerage accounts from the 1990s, the average household owned four different shares.

## Watch out

- **You might think** that to diversify means to own many things. Twelve technology firms are one bet with twelve names. What counts is that they do not move together.
- **You might think** knowing a firm well makes its share safe for you. Enron's workers knew Enron well. And your job is already a large holding in your employer.
- **You might think** the correlations of quiet years will hold in a crisis. In a panic everything is sold at once and correlations jump. Mixing works least when you need it most, though it still helps.

## One-liner

> Risks that have nothing to do with each other cancel in a crowd, and what is left is the risk that all share.

## Problems

**P1 (🟢)** Shares each have a risk of 40 percent, and any two have a correlation of $0.25$. Find the risk of an equal mix of (a) 4, (b) 16 and (c) very many of them.

**P2 (🟡)** An insurer sells 10,000 car policies. Each has expected claims of 500, with a standard deviation of 3,000. (a) Suppose accidents are independent. Find total expected claims, their standard deviation, and the ratio of the two. (b) Now the policies are for floods in one valley, with a correlation of $0.05$ between any two. Find the standard deviation *per policy*, and compare it with 500. (c) Why is private flood insurance hard to find?

**P3 (🔴, optional)** A market has 100 shares. Four of them will make all of the gains, and nobody knows which. (a) You pick 5 at random. Show that the chance of having none of the four is about 81 percent. Do it by multiplying the chances one pick after the other. (b) With 20 picks it is 40 percent, with 50 it is 6. What is the *expected* number of winners you hold in each case, as a share of what you own? (c) So why does it matter how many you hold, if you are not worried about ups and downs from year to year?

<details>
<summary>Solutions</summary>

**P1.** (a) $\sqrt{\frac{1600}{4} + 0.75\times400} = \sqrt{700} = 26.5$. (b) $\sqrt{100 + 375} = 21.8$. (c) $40\sqrt{0.25} = 20$.

**P2.** (a) Expected: 5 million. Standard deviation: $3{,}000\times\sqrt{10{,}000} = 300{,}000$. Ratio: 6 percent. (b) $3{,}000\times\sqrt{0.0001 + 0.05} = 671$ per policy, which is 134 percent of the expected claim. The crowd hardly helps. (c) All the claims come in the same week. A tiny correlation is enough, once there are many policies, to turn insurance into a bet on the weather. Insurers pass such risks on to others around the world, or to the state.

**P3.** (a) $\frac{96}{100}\times\frac{95}{99}\times\frac{94}{98}\times\frac{93}{97}\times\frac{92}{96} = 0.81$. (b) Always 4 percent of what you own: $0.2$, $0.8$ and 2 winners. (c) The average outcome is the same, but the *typical* one is not. With five shares you nearly always miss the winners, and once in a while you get rich. It is like a lottery whose tickets are fairly priced. Holding all of them turns the lottery into its average.

</details>

## Flashback

**From [3.6](03-06-the-cash-that-a-project-adds.md):** A shop spent 40 on a trial of robots. Buying them now costs 100 and saves 130 (value today). Someone says that the project loses 10. What do you answer?

<details>
<summary>Solution</summary>

The 40 is gone in both cases. Buying adds 30.

</details>

## Connections

- **Forward:** If a part of the risk can be shed for nothing, nobody will pay you to carry it. That is the seed of [4.2](04-02-the-price-of-risk.md).
- **Sideways:** The variance of a sum is from [`prob-stat-refresher` 3.1](../../prob-stat-refresher/lessons/03-01-joint-distributions-covariance.md) and [`prob-stat-refresher` 3.2](../../prob-stat-refresher/lessons/03-02-sums-and-law-of-large-numbers.md). How to find the best mix of many assets is in [`mathematical-finance` 3.1](../../mathematical-finance/lessons/03-01-mean-variance-efficient-frontier.md).
