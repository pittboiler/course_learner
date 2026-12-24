# Industrial Organization · Lesson 2.3: Versions

> ⏱ ~15 min · Module 2: Pricing · Builds on: [2.1 Different prices for different groups](02-01-different-prices-for-different-groups.md), [2.2 Fees and meters](02-02-fees-and-meters.md) · Unlocks: [2.4 Bundles](02-04-bundles.md), [6.5 When one firm is cheapest](06-05-when-one-firm-is-cheapest.md)

## Why this matters

In May 1990 IBM brought out a cheaper version of its laser printer. It printed 5 pages a minute and the original printed 10. The two machines were almost the same inside. The cheap one had *extra* chips, whose only job was to make it wait. IBM had spent money to make a printer worse. A year later Intel sold a processor with its math unit switched off for 333 dollars, and the same chip with the unit on for 588. The French engineer Jules Dupuit had explained the trick in 1849. Railways then ran third-class carriages without roofs. The roofs were not left off to save money, he said, but to frighten the people who could pay for second class.

## The idea

A seller has two kinds of customer and cannot tell them apart. If it asks "are you willing to pay a lot?" everyone says no. So it offers a choice: a good version at a high price and a basic one at a low price. People sort themselves.

The danger is that the rich customer looks at the basic version and finds it good enough. To prevent that, the seller can make the premium price lower, or make the basic version *worse*. It does some of each. The harm to the basic version is not aimed at the people who buy it. It is aimed at the people who might.

## The formal version

A customer of type $\theta$ gets $\theta q - P$ from a version of quality $q$ at price $P$. Types are $\theta_L < \theta_H$, and a share $\lambda$ of customers are high. Quality costs $\frac12q^2$ per unit. A menu $(q_L, P_L), (q_H, P_H)$ must satisfy two conditions:

- the low type is willing to buy: $\theta_L q_L - P_L \ge 0$;
- the high type prefers the premium version: $\theta_H q_H - P_H \ge \theta_H q_L - P_L$.

Both hold with equality at the best menu. So $P_L = \theta_L q_L$, and the high type keeps

$$\theta_H q_H - P_H = (\theta_H - \theta_L)\,q_L.$$

This is the [**information rent**](../reference.md#information-rent). *In words:* the better the basic version, the more you must leave to your best customers. The best qualities are

$$\boxed{\ q_H = \theta_H, \qquad q_L = \theta_L - \frac{\lambda}{1 - \lambda}(\theta_H - \theta_L)\ }$$

*In words:* the premium version is exactly as good as it should be. The basic one is worse than it should be, and the more high types there are, the worse it gets. If $q_L$ would be negative, the basic version is not sold at all.

## Picture

![Price against quality. The basic version has quality 3 and price 12, on the line of what the light buyer will pay. The premium version has quality 5 and price 22, on a steeper line through the basic version. Without the threat of switching it would sell for 25.](assets/02-03-fig1.svg)

## Worked examples

**Example 1: two versions of a program.** There are 100 firms and 100 students. A copy costs nothing.

| | Full version | Lite version |
|---|---|---|
| Firm | 200 | 100 |
| Student | 80 | 60 |

*One version.* Sell the full one at 200 to firms: $20{,}000$. (At 80 to everyone: $16{,}000$.)

*Two versions.* Sell lite at 60. A firm could get $100 - 60 = 40$ from it, so the full version must leave a firm at least 40. Its price is 160. Total: $16{,}000 + 6{,}000 = 22{,}000$.

The seller earns more, each firm saves 40, and the students now have a program. Everybody gains or breaks even. And the lite version may have cost extra work to make.

*A worse lite version.* Remove a feature that firms need, so that lite is worth 60 to a firm and 50 to a student. Sell it at 50. A firm gains only 10 from switching, so the full price rises to 190. Total: $19{,}000 + 5{,}000 = 24{,}000$. Harming the lite version pays, and all of the gain comes through the price of the full one.

**Example 2 (why you'd care): the airline seat.** Let $\theta_L = 4$, $\theta_H = 5$ and half the passengers be high types. If the airline could read minds, it would sell comfort 4 at 16 and comfort 5 at 25. It cannot. The best menu is

$$q_L = 4 - 1\times1 = 3, \quad P_L = 12, \qquad q_H = 5, \quad P_H = 25 - 3 = 22.$$

Economy is less comfortable than its own passengers would like *and would pay for*. If 80 percent of the passengers were high types, $q_L = 4 - 4 = 0$: no economy class at all. The knee room in economy is set by who sits in business.

## Watch out

- **You might think** a crippled cheap version shows that the seller despises cheap customers. It shows that it is worried about losing expensive ones.
- **You might think** a law that bans damaged versions gives students the full version for the low price. In Example 1 the seller would go back to one version at 200, and students would get nothing.
- **You might think** more choice on the menu is a service. Each extra version is there to draw a line between customers. Look at what the *next* version up gives you to see where the line is.

## One-liner

> When customers will not say what they would pay, offer them a menu, and spoil the cheap dish just enough that the rich do not order it.

## Problems

**P1 (🟢)** A streaming service has 100 fans and 100 casual viewers. Fans value the version without ads at 20 and the one with ads at 12. Casual viewers value them at 9 and 7. (a) Find the best single price for the version without ads. (b) Find the best prices for two versions, and the revenue.

**P2 (🟡)** In the model take $\theta_L = 6$, $\theta_H = 8$ and $\lambda = \frac12$. (a) Find the qualities and prices. (b) Find the information rent. (c) At what share $\lambda$ of high types does the seller drop the basic version?

**P3 (🔴, optional)** (a) Write the seller's average profit per customer as a function of $q_L$ and $q_H$, using the two conditions with equality. (b) Derive the box. (c) Show that the low type's condition and the high type's condition together imply that the high type is willing to buy.

<details>
<summary>Solutions</summary>

**P1.** (a) At 20: $2{,}000$. At 9: $1{,}800$. So 20. (b) With ads at 7, a fan could gain 5, so the version without ads costs 15. Revenue $1{,}500 + 700 = 2{,}200$.

**P2.** (a) $q_H = 8$, $q_L = 6 - 2 = 4$. $P_L = 24$, $P_H = 64 - 2\times4 = 56$. (b) 8. (c) $6 = \frac{\lambda}{1 - \lambda}\times2$ gives $\frac{\lambda}{1 - \lambda} = 3$, so $\lambda = \frac34$.

**P3.** (a) $(1 - \lambda)\left(\theta_L q_L - \frac12q_L^2\right) + \lambda\left(\theta_H q_H - (\theta_H - \theta_L)q_L - \frac12q_H^2\right)$. (b) For $q_H$: $\theta_H - q_H = 0$. For $q_L$: $(1 - \lambda)(\theta_L - q_L) - \lambda(\theta_H - \theta_L) = 0$. (c) $\theta_H q_H - P_H \ge \theta_H q_L - P_L \ge \theta_L q_L - P_L \ge 0$.

</details>

## Flashback

**From [2.1](02-01-different-prices-for-different-groups.md):** Two groups have demands $q = 80 - p$ and $q = 40 - p$, with zero cost. Would a seller limited to one price serve both? Do separate prices raise total surplus?

<details>
<summary>Solution</summary>

Both: $120 - 2p$, price 30, profit $1{,}800$. Only the first: price 40, profit $1{,}600$. So it serves both, and separate prices of 40 and 20 sell the same 60 units. Total surplus falls.

</details>

## Connections

- **Backward:** [2.1](02-01-different-prices-for-different-groups.md) needed a student card. The menu needs nothing. The two-part tariff of [2.2](02-02-fees-and-meters.md) is a menu too, where use sorts the customers.
- **Forward:** [6.5](06-05-when-one-firm-is-cheapest.md) turns the model around: a regulator offers a firm a menu, and the firm reveals how efficient it is.
- **Sideways:** [`grad-micro` 5.3](../../grad-micro/lessons/05-03-screening.md) screens insurance customers in the same way, and [`public-economics` 5.2](../../public-economics/lessons/05-02-the-mirrlees-problem.md) screens workers with a tax schedule. "No distortion at the top" appears in all three.
