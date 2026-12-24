# Accounting & Corporate Finance · Lesson 4.2: The price of risk

> ⏱ ~15 min · Module 4: Risk · Builds on: [4.1 Spreading it out](04-01-spreading-it-out.md) · Unlocks: [4.3 What capital costs](04-03-what-capital-costs.md), [5.1 Debt or shares?](05-01-debt-or-shares.md), [6.1 Forecast and discount](06-01-forecast-and-discount.md)

## Why this matters

One dollar put into American shares at the start of 1927, with all payments reinvested, had grown to about 16,000 dollars by the end of 2025. The same dollar in short-term government bills grew to 25. That is what bearing risk has paid. But *which* risk? A new drug that may cure a disease or fail is far riskier than a chain of restaurants. Yet there is a good argument that investors should ask for a *lower* return on the drug. This lesson gives the argument, and the rule that nearly every finance department builds on it.

## The idea

From [4.1](04-01-spreading-it-out.md) you know that most of a share's risk disappears in a crowd. Suppose that someone offered a high reward for bearing such a risk. Then well-spread investors would rush in. For them the risk costs nothing. They would push the price up until the reward was gone.

So **nobody gets paid for a risk that can be shed for free**. Only the part that stays is rewarded.

How much of the staying part does a share have? Ask how it moves when the whole market moves. If the market falls by 10 percent, does it fall by 3? By 20? That number is its **beta**. A share with a beta of 2 doubles every shake of the market. One with a beta of zero may jump about wildly, but its jumps have nothing to do with the market's.

Now the drug. Whether it works depends on chemistry and not on the economy. Across a hundred such trials the luck averages out. Its beta is low. The restaurants are full in good years and empty in bad ones, just when your other shares are down as well. *That* hurts, and for that you want to be paid.

## The formal version

The [**beta**](../reference.md#beta) of asset $i$ is the slope when you regress its return on the market's:

$$\beta_i = \frac{\operatorname{Cov}(R_i, R_M)}{\operatorname{Var}(R_M)}.$$

The [**capital asset pricing model**](../reference.md#capital-asset-pricing-model) (CAPM) says that the required return is

$$\boxed{\ r_i = r_f + \beta_i\,\big(\mathbb E[R_M] - r_f\big)\ }$$

*In words:* the safe rate, plus the reward for market risk times how much of it you carry. The bracket is the [**market risk premium**](../reference.md#equity-premium).

The beta of a mix is the average of the betas: $\beta_P = \sum w_i\beta_i$. Risks do not add up in this way, but betas do.

How large is the premium? From 1927 to 2025 shares beat bills by $8.9$ percentage points in the average year. But that is a noisy average, with a [standard error](../reference.md#standard-error) of 2 points. Looking at prices instead, one can ask which return makes today's price fair, as in [3.4](03-04-shares.md). This *implied* premium, measured over ten-year government bonds, was about $4.4$ percent in November 2026. This course uses $4.4$ with a safe rate of 5 percent.

## Picture

![Required return against beta, starting at 5 percent with no risk. Food at 6.3, utilities at 7.3, restaurants at 8.5, retail at 9.6, chips at 11.3 and cars at 12.6 percent.](assets/04-02-fig1.svg)

## Worked examples

**Example 1: what should each trade earn?** The betas are measured over the 60 months to October 2026.

| Industry | Beta | $5 + 4.4\,\beta$ |
|---|---|---|
| Food | 0.29 | 6.3% |
| Utilities | 0.53 | 7.3% |
| Restaurants | 0.79 | 8.5% |
| Retail | 1.05 | 9.6% |
| Chips | 1.43 | 11.3% |
| Cars | 1.72 | 12.6% |

Why these orders? People eat in every recession and put off buying a car. Firms with high fixed costs ([2.2](02-02-fixed-costs-and-the-break-even-point.md)) swing more. So do firms with much debt ([5.1](05-01-debt-or-shares.md)).

A mix of 60 percent chips and 40 percent utilities has a beta of $0.6\times1.43 + 0.4\times0.53 = 1.07$. It carries about as much market risk as the market itself.

**Example 2 (why you'd care): a wild bet at a low rate.** A lawsuit will be decided in a year. With a chance of one third it pays 300, otherwise nothing. Expected: 100. A toll road will bring in about 100 as well, more in a boom and less in a slump. Its beta is $0.9$.

The lawsuit is far riskier taken alone. You might well get zero. But the judge does not read the stock market page. Beta is 0. A fund that owns hundreds of such claims should pay

$$\frac{100}{1.05} = 95.2,\qquad\text{and for the road only}\qquad \frac{100}{1 + 0.05 + 0.9\times0.044} = 91.8.$$

The risk of the lawsuit is real. It has to be in the sum, but in the right place: in the *top* of the fraction. The 100 is already one third of 300. What does not belong there is an extra punishment in the discount rate because "it is so uncertain". People do this all the time with research, exploration and start-ups.

Two honest limits. If one person had to put a whole fortune into this lawsuit, 95 would be a silly price. The rule is for owners who are spread out. And the rule itself is only roughly right. In the data, shares with low betas have earned more than it says, and those with high betas less.

## Watch out

- **You might think** beta measures how risky a share is. It measures how much of the *market's* risk it adds. Gold miners swing wildly and have often had low betas.
- **You might think** a higher required return is good for a share. It is what buyers *demand*. If it goes up today, the price falls today ([3.4](03-04-shares.md)).
- **You might think** the past premium is a promise. In 24 of these 99 years American shares lost money. And the United States was one of the century's lucky countries. Investors in Russia or China lost everything in the first half of it.

## One-liner

> You are paid only for the risk that cannot be shed, and beta says how much of it you carry.

## Problems

**P1 (🟢)** The safe rate is 4 percent and the market premium 5. (a) Find the required returns for betas of $0.8$ and $1.5$. (b) You put 60 percent into the first and 40 into the second. Find beta and required return.

**P2 (🟡)** For each, say whether it raises, lowers or does not change the return that well-spread investors require. (a) A mining firm finds out that its geologists guess wrong half of the time. (b) A maker of luxury watches starts to sell cheap batteries. (c) A software firm moves its customers from one-off sales to ten-year contracts. (d) A bank's chief gets into a fight with the founder's family.

**P3 (🔴, optional)** Yearly returns on shares minus bills had an average of $8.9$ and a standard deviation of $20.1$ over 99 years. (a) Find the standard error and a 95 percent interval for the true premium. (b) How many years of data would you need for a standard error of 1 point? (c) A firm values a project that pays 100 a year for ever, with $\beta = 1$ and a safe rate of 5. Compare its value at premiums of $4.4$ and $8.9$. What do you conclude about the second digit of any such value?

<details>
<summary>Solutions</summary>

**P1.** (a) $4 + 0.8\times5 = 8$ percent and $4 + 1.5\times5 = 11.5$ percent. (b) $\beta = 0.6\times0.8 + 0.4\times1.5 = 1.08$, so $9.4$ percent. That is also $0.6\times8 + 0.4\times11.5$.

**P2.** (a) No change. It lowers the expected cash, but wrong guesses about rocks are private luck. (b) Lowers it: batteries sell in recessions too. (c) Lowers it: income depends less on this year's economy. (d) No change in the required return, though perhaps in expected profits.

**P3.** (a) $\frac{20.1}{\sqrt{99}} = 2.0$. The interval runs from about $4.9$ to $12.9$. (b) $20.1^2 = 404$ years. (c) $\frac{100}{0.094} = 1{,}064$ and $\frac{100}{0.139} = 719$. The answers differ by a third, and a century of data barely tells the two premiums apart. The second digit is decoration. Give a range.

</details>

## Flashback

**From [4.1](04-01-spreading-it-out.md):** Two shares each have a risk of 30 percent and a correlation of $0.5$. Find the risk of an equal mix.

<details>
<summary>Solution</summary>

$\sqrt{0.25\times900 + 0.25\times900 + 0.5\times0.5\times900} = \sqrt{675} = 26$ percent.

</details>

## Connections

- **Backward:** The return that a yield promises on a risky loan ([3.3](03-03-bonds.md)) also contains a reward of this kind.
- **Forward:** [4.3](04-03-what-capital-costs.md) builds a discount rate from it, and [5.1](05-01-debt-or-shares.md) shows how debt pushes beta up.
- **Sideways:** [`mathematical-finance` 3.2](../../mathematical-finance/lessons/03-02-capm.md) derives the rule. Why the premium has been so large is a famous puzzle ([`grad-macro` 5.5](../../grad-macro/lessons/05-05-equity-premium-puzzle.md)). Beta is the regression slope of [`econometrics` 1.3](../../econometrics/lessons/01-03-ols-algebra-geometry-projection.md).
