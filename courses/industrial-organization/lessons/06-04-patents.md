# Industrial Organization · Lesson 6.4: Patents

> ⏱ ~15 min · Module 6: Networks, ideas and regulation · Builds on: [1.1 The markup](01-01-the-markup.md), [6.3 Who innovates?](06-03-who-innovates.md) · Unlocks: [6.5 When one firm is cheapest](06-05-when-one-firm-is-cheapest.md)

## Why this matters

A pill costs cents to make. The first one cost a billion. If anyone may copy it, the price falls to cents and nobody will pay for the next billion. If nobody may copy it, some people will die who could have been cured for cents. Both sentences are true, and every rule about patents is a choice of how much of each to accept. This lesson does the sum for how long a patent should last, and shows something that the sum leaves out: patents also decide *which* illnesses get studied.

## The idea

An idea can be used by a million people without being used up. So once it exists, the right price for using it is zero. But at a price of zero it would not have come to exist.

A patent is a truce. For some years the inventor is a monopolist. Then it belongs to all. Make it longer, and more inventions become worth making. But all inventions, including those that would have been made anyway, stay expensive for longer. The good length is where an extra year stops being worth it.

## The formal version

Per year let an invention bring its owner the profit $\pi$ under a patent and bring buyers a surplus. Compared with free use, society loses a triangle $L$ in each patent year. With an interest rate $r$, a patent of $T$ years is worth, in today's money,

$$V(T) = \pi\cdot\frac{1 - (1 + r)^{-T}}{r}.$$

An invention that costs $R$ is made if

$$\boxed{\ V(T) \ge R\ }$$

*In words:* it is made if the patent years pay for the research.

**Why not for ever?** Profits far away are worth little today. With interest at 10 percent, the first 20 years are worth 85 percent of an endless patent. The remaining years hardly move the inventor and go on costing the public. William Nordhaus showed in 1969 how to balance the two: the best length is finite.

**Length and breadth.** A patent can be long and narrow (only this exact pill) or short and broad (anything that works the same way). Narrow patents invite others to invent around them.

**Other ways to pay.**

- *Prizes.* The state pays for the result and the product is free at once. It needs to know what the result is worth.
- *Grants.* Pay for the work and not for the result. Good for basic science, where nobody can sell the outcome.
- *Secrecy.* Always available. A patent asks you to publish. That is part of the bargain.

**When inventions build on each other.** If each phone needs a thousand patents, their owners can block one another. Then patents can slow research down.

## Picture

![Value of the patent profits in today's money, against the length of the patent. It rises steeply and then flattens toward 16 thousand. The research cost of 12 thousand is reached at 14.5 years.](assets/06-04-fig1.svg)

## Worked examples

**Example 1: how long is long enough?** A new drug has demand $Q = 100 - p$ and a unit cost of 20. Under a patent the price is 60, 40 are sold, and the profit is $1{,}600$ a year. Buyers have a surplus of 800. After the patent the price is 20, the profit zero and the surplus $3{,}200$. So $L = 3{,}200 - 2{,}400 = 800$ for each patent year.

The research costs $12{,}000$ and interest is 10 percent. The patent must bring $\frac{1 - 1.1^{-T}}{0.1} \ge 7.5$, which means $T = 14.5$ years.

With 10 years it brings only $9{,}831$, the drug is not made, and society loses everything. With 20 years it brings $13{,}622$, the drug is made, and buyers pay the monopoly price for more than five years longer than was needed. With *one* rule for all drugs, both mistakes are bound to happen. Cheap inventions are paid too much, and dear ones are not made.

**Example 2 (why you'd care): which cancers get studied.** A patent runs for 20 years from the *filing*, and a drug has to be tested before it can be sold. The test of a drug for patients who are close to death takes a few years, because one soon sees whether they live longer. The test of a drug that *prevents* cancer takes much longer.

Say 3 years of tests against 15. The first drug has 17 years of sales left and the second has 5. In today's money the first patent is worth $6.0$ years of profit, and the second $0.9$. The second drug might save many more years of life.

Eric Budish, Benjamin Roin and Heidi Williams looked at cancer trials and found the pattern: private firms do much less research where trials must be long. They tested the explanation in a clever way. For some blood cancers the regulator accepts an early sign in the blood in place of survival. There trials are short, and there is more research.

Nobody chose this. It follows from the date on which the clock starts. A patent that began with the first *sale* would give both drugs the same years of protection.

## Watch out

- **You might think** a patent is a right to sell. It is a right to stop others. Your better version of my patented machine may need my permission.
- **You might think** patents always cause monopoly prices. Most cover things with close substitutes, and most earn nothing.
- **You might think** the price fall at the end shows that the patent was a mistake. In [1.1](01-01-the-markup.md) prices fell by over 95 percent once there were many copies. That is the other half of the bargain being kept.

## One-liner

> A patent buys tomorrow's inventions with today's high prices, and since the clock is the same for all, it buys the quick ones first.

## Problems

**P1 (🟢)** Interest is 10 percent. An invention brings $2{,}000$ a year under a patent and costs $10{,}000$. (a) Is a patent of 5 years enough? (The sum of the discount factors is $3.79$.) (b) Is one of 10 years ($6.14$)? (c) How long is just enough?

**P2 (🟡)** In Example 1 the state offers a prize and no patent. (a) What is the smallest prize that gets the drug made? (b) What does society gain compared with a 15-year patent? (The sum of the discount factors for 15 years is $7.61$.) (c) Give two reasons why we do not use prizes for everything.

**P3 (🔴, optional)** (a) What share of the value of an endless patent do the first $T$ years give? Evaluate it for $T = 20$ at 10 percent and at 3 percent. (b) What does this say about long patents when interest is low? (c) In Example 2, find the value of both drugs if the patent runs for 15 years from the first sale. (Discount back to the day of filing.) Does the bias vanish?

<details>
<summary>Solutions</summary>

**P1.** (a) $2{,}000\times3.79 = 7{,}580 < 10{,}000$. No. (b) $12{,}280$. Yes. (c) $1 - 1.1^{-T} = 0.5$, so $T = \frac{\ln 2}{\ln 1.1} = 7.3$ years.

**P2.** (a) $12{,}000$. (b) The triangle is saved for 15 years: $800\times7.61 = 6{,}088$. (c) The state would have to know what each invention is worth and what it costs. The money comes from taxes, which do harm of their own. Politics may choose the winners. With a patent, buyers decide what is valuable.

**P3.** (a) $1 - (1 + r)^{-T}$: 85 percent and 45 percent. (b) Late years count for more, both for the inventor and for the public's loss. (c) 15 years are worth $7.61$ years of profit at the start of sales. Discounted by 3 years: $5.71$. By 15 years: $1.82$. The gap shrinks from 6.6 times to 3.1 times. What is left is the plain cost of waiting, which society has too.

</details>

## Flashback

**From [6.3](06-03-who-innovates.md):** A monopolist earns 120. An invention would raise this to 150. If a newcomer had it, the two would earn 60 and 70. Find what each would pay for it. Would the monopolist invest 40 if there were no threat?

<details>
<summary>Solution</summary>

The monopolist would pay $150 - 60 = 90$ and the newcomer 70. With no threat the invention is worth only 30, so no.

</details>

## Connections

- **Backward:** The game in [1.1](01-01-the-markup.md) with a high markup and no profit was a small case of this. [6.3](06-03-who-innovates.md) showed why the reward matters.
- **Forward:** [6.5](06-05-when-one-firm-is-cheapest.md) has the same conflict between a low price and a covered cost, for pipes and not for ideas.
- **Sideways:** An idea that is not used up is the public good of [`public-economics` 1.1](../../public-economics/lessons/01-01-the-samuelson-rule-beyond-quasilinearity.md). Watt's patent and the Cornish engineers who shared everything are in [`economic-history` 4.3](../../economic-history/lessons/04-03-tinkerers-patents-and-ideas.md).
