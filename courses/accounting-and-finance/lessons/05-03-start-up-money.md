# Accounting & Corporate Finance · Lesson 5.3: Start-up money

> ⏱ ~15 min · Module 5: Paying for it · Builds on: [3.5 Should we do it?](03-05-should-we-do-it.md), [5.1 Debt or shares?](05-01-debt-or-shares.md) · Unlocks: [5.4 Going public](05-04-going-public.md), [5.6 Who runs the firm?](05-06-who-runs-the-firm.md)

## Why this matters

FanDuel, a betting firm, was sold in 2018. The deal put a value of 465 million dollars on its shares. The people who had founded it, and still held shares, received nothing. Investors who had come in later held a special kind of share. Theirs had the right to be paid first, up to 559 million. The sum was not enough, so the line ended before it reached the founders. They went to court over how the price had been set, but the order of payment was in papers they had signed. If you ever start a firm, join one or are paid in its shares, this lesson is the arithmetic that you need.

## The idea

A young firm has no profit, nothing to sell and a good chance of failing. No bank will lend to it. So it sells a part of itself.

How large a part? If investors put in 2 million and the firm with the money in it is said to be worth 8, they get a quarter. The founders keep three quarters of something larger. The next round does it again, and the slices of everyone who came before are cut once more. That is **dilution**. It is not a loss if the cake has grown by more than the slice has shrunk.

But the slices are not equal. Investors usually take *preferred* shares. If the firm is sold cheaply, they get their money back first. If it is sold dearly, they turn into ordinary owners and take their share. They choose whichever is better.

And why do they insist on this? Because most of the firms they back will fail. One or two in a portfolio have to pay for all the others.

## The formal version

$$\text{pre-money value} + \text{new money} = \text{post-money value},$$

$$\text{investors' share} = \frac{\text{new money}}{\text{post-money}}$$

If later investors take a share $s$, everyone else's share is multiplied by $1 - s$. This is [**dilution**](../reference.md#dilution).

A [**liquidation preference**](../reference.md#liquidation-preference) of one times the investment $I$, without further rights, together with a share $\alpha$ of the firm, pays at a sale price $S$

$$\boxed{\ \text{investors get}\ \max\big(\min(S, I),\ \alpha S\big)\ }$$

*In words:* first claim on their own money, or their slice of everything, whichever is larger. They convert once $\alpha S > I$, so above $S = \frac I\alpha$. That is exactly the post-money value of their round.

Common variations: *participating* shares take the preference *and* a slice of the rest. A preference of two times doubles $I$. Later rounds are often paid before earlier ones.

## Picture

![Six million for 30 percent, with first claim. Up to a sale price of 6 million investors take all. Between 6 and 20 they get 6 and founders the rest. Above 20 both follow their percentages.](assets/05-03-fig1.svg)

## Worked examples

**Example 1: who owns what?** Two founders start with 100 percent.

*Round A:* investors put in 2 million at a pre-money value of 6. Post-money: 8. They get $\frac28 = 25$ percent. Founders: 75.

*Round B:* 10 million at a pre-money value of 30. Post-money: 40. New investors: 25 percent. Everyone else keeps $\frac34$ of what they had. Founders: $75\times0.75 = 56.25$. Round A: $25\times0.75 = 18.75$.

The founders' share fell from 75 to 56 percent. On paper its value rose from 6 to $22.5$ million.

"On paper" is to be taken literally. The 40 million is the price of a *preferred* share multiplied by all shares. The founders' ordinary shares do not have the same rights and are worth less. A newspaper that reports a "one-billion-dollar start-up" has done this multiplication.

**Example 2 (why you'd care): the same firm sold at four prices.** One round only. Investors put in 6 million for 30 percent, with a preference of one times.

| Sold for (million) | Preference | 30% | **Investors** | **Founders** | Founders' share |
|---|---|---|---|---|---|
| 4 | 4 | 1.2 | 4 | 0 | 0% |
| 15 | 6 | 4.5 | 6 | 9 | 60% |
| 20 | 6 | 6 | 6 | 14 | 70% |
| 60 | 6 | 18 | 18 | 42 | 70% |

A founder who thinks "we own 70 percent" is right only from 20 million up.

This changes behavior. Say that there is an offer of 15 million. Founders would get 9. Alternatively they go on, with an even chance of 30 or 0. Founders expect $\frac{21}{2} = 10.5$ and want to go on. Investors expect $\frac92 = 4.5$ and would rather take their 6. The firm as a whole is worth the same either way. The contract has put the two sides on opposite ends of the table. It is wise to talk about this before the round and not at the sale.

**Why so strict?** Ten investments of 1 million each: five are lost, three return their money, one returns 3 and one returns 20. Sum: 26. Over ten years that is 10 percent a year. Take away the one star, and it is 6: a heavy loss. A count of 21,000 financings from 2004 to 2013 found the same shape. In 65 percent the investors got back less than they had put in. In 4 percent they got ten times or more.

## Watch out

- **You might think** the round with the highest valuation is the best offer. A high price with a double preference can be worse than a modest one without. Read the terms before the number.
- **You might think** options from a start-up are worth your percentage times the valuation. Your shares are ordinary ones. They come after all the preferences, and you usually pay to exercise them.
- **You might think** investors are greedy if they ask for ten times their money. At that rate of failure, a plan that promises only three times can hardly pay for the others.

## One-liner

> Your percentage tells you what you get in a good sale, and the order of payment tells you what you get in all the others.

## Problems

**P1 (🟢)** A founder owns 100 percent. Investors put in 1 million at a pre-money value of 4, and later others put in 6 million at a pre-money value of 18. (a) Find everyone's share after both rounds. (b) What is the founder's stake worth on paper after each round?

**P2 (🟡)** Investors put 5 million in for 25 percent, with a preference of one times. (a) At what sale price do they convert? (b) The firm is sold for 12 million. Who gets what? (c) An employee holds 1 percent of the ordinary shares that make up the other 75. (So that person owns $0.75$ percent of the firm.) What does the employee get at 12 million, and at 100 million?

**P3 (🔴, optional)** In Example 2 the investors offer a better price: 6 million for only 20 percent, but with *participating* shares. They first take 6 and then 20 percent of the rest. (a) Find what the founders get at sale prices of 15, 20, 60 and 200. (b) Compare with the original deal. At which price are the founders equally well off? (c) A founder sees "a valuation of 30 instead of 20" and is delighted. What would you say?

<details>
<summary>Solutions</summary>

**P1.** (a) After round 1: founder 80, first investors 20. Round 2: post-money 24, new share 25 percent. Founder 60, first investors 15, new 25. (b) $0.8\times5 = 4$ million, then $0.6\times24 = 14.4$ million.

**P2.** (a) Above $\frac{5}{0.25} = 20$ million. (b) Investors 5 (25 percent would be only 3), the others 7. (c) At 12 million: 1 percent of 7 million, $70{,}000$. At 100 million the investors convert, and the employee gets $0.75$ percent: $750{,}000$.

**P3.** (a) Founders get 80 percent of what is above 6: $7.2$, $11.2$, $43.2$ and $155.2$. (b) Original deal: 9, 14, 42 and 140. Equal when $0.8\,(S - 6) = 0.7S$, so $S = 48$ million. (c) The new deal is better only if the firm is sold for more than 48 million. Below that it is worse, by up to $2.8$ million at a price of 20. The headline price has been paid for with a right that counts in ordinary outcomes. Ask how likely 48 million is.

</details>

## Flashback

**From [5.2](05-02-how-much-debt.md):** Why would a firm like this not simply borrow the 6 million, to save tax?

<details>
<summary>Solution</summary>

It has no profit, so there is no tax to save. It would face interest at once, and in trouble nothing could be sold: its value is in its people.

</details>

## Connections

- **Backward:** A preferred share is a cross between the debt and the shares of [5.1](05-01-debt-or-shares.md).
- **Forward:** At a listing the preferred shares usually turn into ordinary ones ([5.4](05-04-going-public.md)).
- **Sideways:** The payoff has a kink like an option, which [`mathematical-finance` 1.5](../../mathematical-finance/lessons/01-05-binomial-model-risk-neutral-valuation.md) prices. Staged money and control rights are answers to hidden information and hidden effort ([`grad-micro` 5.4](../../grad-micro/lessons/05-04-moral-hazard-principal-agent.md)).
