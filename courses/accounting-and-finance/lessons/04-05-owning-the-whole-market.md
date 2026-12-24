# Accounting & Corporate Finance · Lesson 4.5: Owning the whole market

> ⏱ ~15 min · Module 4: Risk · Builds on: [4.1 Spreading it out](04-01-spreading-it-out.md), [4.4 Do prices know?](04-04-do-prices-know.md) · Unlocks: [5.6 Who runs the firm?](05-06-who-runs-the-firm.md)

## Why this matters

In 2007 Warren Buffett made a bet for charity. Over ten years, a plain fund holding the 500 largest American firms would beat any set of hedge funds that a professional could choose. Protégé Partners took it and picked five funds of funds. From 2008 to 2017 the plain fund gained 126 percent. The five gained 88, 42, 27, 22 and 3 percent. The people running them were neither lazy nor stupid. So why did they lose? A large part of the answer needs no data at all. It is addition. (The rest: such funds also bet against shares, which costs them when prices rise, and a fund of funds charges fees on top of fees.)

## The idea

Take all the shares in a market. Together they earn some return, say 8 percent.

Divide the owners into two groups. The passive ones hold a little of everything and do nothing. They earn 8, less a tiny fee. What do the others earn, all together? They hold *the rest of the same market*. So before costs they earn 8 as well.

Some do better, of course. But every winning trade has somebody on the other side. Every dollar earned above the average is matched by a dollar earned below it. Then come the salaries, the research, the trading costs. So after costs the active group *must* earn less than the passive one. This would be true if every one of them were a genius.

That does not prove that nobody can win. It says that the average cannot. If you want to beat the market, you have to answer: who is on the other side, and why are they wrong?

## The formal version

Let $R_M$ be the market's return, $c_P$ the yearly cost of passive owning and $c_A$ that of active. William Sharpe called this the [**arithmetic of active management**](../reference.md#arithmetic-of-active-management):

$$\boxed{\ \text{average passive} = R_M - c_P,\qquad \text{average active} = R_M - c_A\ }$$

*In words:* before costs the two groups tie, so after costs the cheaper one wins.

A yearly cost of $c$ does not take $c$ of your wealth. It takes it every year, from everything. After $T$ years a share of about

$$1 - \Big(\frac{1 + R - c}{1 + R}\Big)^T\approx 1 - e^{-cT}$$

of the final sum is gone.

An [**index fund**](../reference.md#index-fund) holds every share in proportion to its market value. A manager's [**alpha**](../reference.md#alpha) is the return above what the CAPM requires for the risk that was taken.

## Picture

![Ten thousand dollars growing at 7 percent for 40 years. Without cost it becomes 150 thousand, with a cost of 1 percent a year 103 thousand, and with 2 percent 70 thousand.](assets/04-05-fig1.svg)

## Worked examples

**Example 1: what does one percent cost?** Ten thousand dollars grow for 40 years at 7 percent.

- No cost: $10{,}000\times1.07^{40} = 150{,}000$.
- One percent a year: $10{,}000\times1.06^{40} = 103{,}000$.
- Two percent: $70{,}000$.

One percent sounds like a tip. It takes 31 percent of the final sum. Two percent takes more than half. The owner put up all the money and bore all of the risk.

**Example 2 (why you'd care): skill or luck?** A thousand managers who know nothing toss coins. Each has an even chance of beating the market in any year. After ten years, how many have won *every* year?

$$1{,}000\times\Big(\frac12\Big)^{10}\approx1.$$

There will be about one with a perfect record. The magazines will find that person, print a portrait and ask for the secret. So a great record, picked from a thousand after the fact, proves little.

How to tell luck from skill? Look at what happens *next*. If records are skill, winners keep winning. In most studies of funds they do not, or only for a short time. Losers do persist: high costs come back every year.

The score for all funds together: of the American funds that try to beat the 500 largest firms, 93 percent had fallen behind over the 20 years to mid-2026. Over ten years it was 83 percent.

Why so many more than half? Costs are one reason. Another is [4.1](04-01-spreading-it-out.md). If a few giants make most of the gains, a fund that holds only some shares will usually miss them. The *typical* selection trails the average even before costs.

So why does anyone try? Because someone must. If all owners held everything and nobody read the accounts, prices would stop meaning anything, and reading accounts would pay very well. In balance there are just enough mistakes left to pay the people who look for them. This is the [**Grossman–Stiglitz**](../reference.md#grossman-stiglitz-paradox) argument. The market is as efficient as it is *because* many clever people fail to believe that it is.

## Watch out

- **You might think** that this proves there is no skill. It is about averages. There seem to be skilled managers. They tend to notice it, raise their fees or close the door, and keep most of the gain.
- **You might think** an index fund is safe. It has got rid of the private risks and kept all of the common one. It fell by half between 2007 and 2009.
- **You might think** this is advice about what to do with your savings. It is arithmetic about averages. It leaves out your taxes, your debts, your plans and your nerves.

## One-liner

> Before costs the active players together *are* the market, so after costs they must fall behind it, and most of the money is lost quietly in the percentage that sounded small.

## Problems

**P1 (🟢)** Someone leaves $20{,}000$ for 30 years. The market earns 6 percent. (a) What is it worth with no costs, and with costs of $1.2$ percent a year? (b) What share of the final sum went on costs? (c) Compare this with the approximation $1 - e^{-cT}$.

**P2 (🟡)** The market returns 8 percent. Passive owners pay $0.1$ and active ones 1 percent. (a) What do the two groups earn on average after costs? (b) Half of the active money is run by professionals, who earn 9 before costs. What does the other half earn, before and after? (c) If the losing half gives up and buys index funds, what happens to the professionals?

**P3 (🔴, optional)** Of 2,000 managers, 1 percent have real skill and beat the market with a chance of $0.7$ each year. The others have a chance of $0.5$. (a) How many of each kind do you expect to win ten years in a row? (b) You meet one with such a record. How likely is it that this one has skill? (c) The person who sells you the fund knows all of this. Which records will you be shown?

<details>
<summary>Solutions</summary>

**P1.** (a) $20{,}000\times1.06^{30} = 114{,}900$ and $20{,}000\times1.048^{30} = 81{,}600$. (b) 29 percent. (c) $1 - e^{-0.36} = 30$ percent. Close.

**P2.** (a) $7.9$ and 7. (b) The active group earns 8 before costs on average, so the other half earns 7, and 6 after costs. (c) They have lost the people they were winning from. The remaining active money is now all professional, and its average before costs is again 8. As the weak leave, winning gets harder for the strong.

**P3.** (a) Skilled: $20\times0.7^{10} = 0.56$. Unskilled: $1{,}980\times0.5^{10} = 1.93$. (b) $\frac{0.56}{0.56 + 1.93} = 23$ percent. Better than the 1 percent you started with, and still most likely luck. (c) The winners. Funds that did badly are closed or merged into others, and their records disappear. Of the funds that existed 20 years ago, only a little more than a third are still there.

</details>

## Flashback

**From [4.3](04-03-what-capital-costs.md):** A firm is worth 80 in shares and 20 in debt. Owners want 10 percent, lenders 5, tax is 20 percent. Find WACC.

<details>
<summary>Solution</summary>

$0.8\times10 + 0.2\times5\times0.8 = 8.8$ percent.

</details>

## Connections

- **Backward:** Lopsided gains come from [4.1](04-01-spreading-it-out.md), and the reasons why prices are hard to beat from [4.4](04-04-do-prices-know.md).
- **Forward:** When index funds own a fifth of every firm, who watches the managers? See [5.6](05-06-who-runs-the-firm.md).
- **Sideways:** Picking the best of a thousand records is multiple testing ([`econometrics` 2.7](../../econometrics/lessons/02-07-multiple-testing-specification-search.md)). Shrinking a lucky record toward the average is the subject of [`bayesian-statistics` 3.4](../../bayesian-statistics/lessons/03-04-rankings-and-small-groups.md).
