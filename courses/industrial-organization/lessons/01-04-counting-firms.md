# Industrial Organization · Lesson 1.4: Counting firms

> ⏱ ~15 min · Module 1: Market power · Builds on: [1.1 The markup](01-01-the-markup.md), [1.3 What is the market?](01-03-what-is-the-market.md) · Unlocks: [5.1 What a merger does](05-01-what-a-merger-does.md), [7.4 Are markups rising?](07-04-are-markups-rising.md)

## Why this matters

"Four firms control 70 percent of the market." You read such a sentence every week, and it is meant to alarm you. Should it? Governments use a number like this to decide which mergers to examine. It is quick to compute and nobody can argue with the arithmetic. What it tells you is less clear. A market can become concentrated because firms bought up their rivals. It can also become concentrated because one firm found a better way to make the thing and everybody moved to it. The number is the same in both cases, and the price moves in opposite directions.

## The idea

You want one figure that says how much a market is in few hands. Adding up the top four shares is simple, but it treats 40-10-10-10 the same as 18-18-17-17. Squaring the shares before you add them fixes that, because squaring gives extra weight to the big ones.

Then ask what the figure *means*. In a standard model of rivals it is tied to the average markup. But it is tied to it as a symptom. Whatever makes some firms big also sets the price, and there is more than one cause.

## The formal version

Let $s_i$ be firm $i$'s share in percent. The [**Herfindahl–Hirschman index**](../reference.md#hhi) is

$$\text{HHI} = \sum_i s_i^2.$$

It runs from near 0 (many tiny firms) to $10{,}000$ (one firm). With $n$ equal firms it is $10{,}000/n$. *In words:* $10{,}000/\text{HHI}$ is the number of equal firms that would give the same figure.

If firms $i$ and $j$ merge and keep their shares, the index rises by

$$\Delta\text{HHI} = (s_i + s_j)^2 - s_i^2 - s_j^2 = 2\,s_i s_j.$$

**What the authorities do with it.** Under the 2023 [Merger Guidelines](../reference.md#merger-thresholds) of the United States, a merger is presumed to be harmful if it leaves the index above $1{,}800$ and raises it by more than 100. It is also presumed harmful if the merged firm has over 30 percent and the index rises by more than 100. The firms may then try to prove otherwise. From 2010 to 2023 the lines were $2{,}500$ and 200.

**What the index says about price.** Take Cournot competition with different costs ([`micro-refresher` 4.3](../../micro-refresher/lessons/04-03-oligopoly.md)). Each firm's margin is $\frac{p - c_i}{p} = \frac{s_i}{\varepsilon_M}$, with $s_i$ here a fraction. Average the margins, weighting by share:

$$\boxed{\ \sum_i s_i\,\frac{p - c_i}{p} = \frac{\sum_i s_i^2}{\varepsilon_M} = \frac{\text{HHI}/10{,}000}{\varepsilon_M}\ }$$

*In words:* the average margin is the index divided by the elasticity of market demand. So concentration and margins go together. That does *not* mean that concentration causes high prices. In the formula both are results, and the costs and the number of firms are the causes.

## Picture

![Price against the concentration index. One curve rises from about 43 to 60 as the number of equal firms falls to two. From the same point another curve falls to 50 while the index rises to 6,800, as one of two firms becomes cheaper.](assets/01-04-fig1.svg)

## Worked examples

**Example 1: a merger on paper.** Five firms have 30, 25, 20, 15 and 10 percent. The index is $900 + 625 + 400 + 225 + 100 = 2{,}250$, like $4.4$ equal firms. The two smallest propose to merge. The rise is $2\times15\times10 = 300$, to $2{,}550$. That is above $1{,}800$ with a rise over 100, so it is presumed harmful. The firms could still show that the two of them can only stand up to the big three together.

**Example 2 (why you'd care): two stories, one index.** Demand is $P = 100 - Q$. Two Cournot firms each have a cost of 40. The price is $\frac{100 + 40 + 40}{3} = 60$. Each sells 20, so the index is $5{,}000$.

Now firm 1 invents a process that costs 10. The price falls to $\frac{100 + 10 + 40}{3} = 50$. Firm 1 sells 40 and firm 2 sells 10. The shares are 80 and 20, and the index *rises* to $6{,}800$. Firm 1's profit goes from 400 to $1{,}600$. Consumer surplus goes from 800 to $1{,}250$. A newspaper would report "market becomes more concentrated, leader's profits quadruple". It would be true, and buyers are better off.

**In real data** the two stories are mixed. For 1,149 airline routes in the United States between 1997 and 2000, take the share of the largest carrier. Comparing routes with each other (in 2000, adjusted for distance), a share 10 points higher goes with fares about 3 percent higher. Comparing each route *with itself* over those years, it goes with fares about 1.7 percent higher. The second comparison removes whatever is fixed about a route, such as rich travelers or a crowded airport. It still cannot tell you why the share changed.

## Watch out

- **You might think** the index measures competition. It measures shares, and only after you have chosen the market ([1.3](01-03-what-is-the-market.md)). Define it too widely and any merger looks harmless.
- **You might think** a rise in national concentration means less choice where you live. Large chains can raise the national figure while adding a second shop to towns that had one.
- **You might think** few firms means high prices. Two firms with identical products and no limits on output can compete the price down to cost, as [`micro-refresher` 4.3](../../micro-refresher/lessons/04-03-oligopoly.md) showed. How firms compete matters as much as how many there are.

## One-liner

> Concentration is a symptom: before you prescribe, find out whether the patient swallowed its rivals or outran them.

## Problems

**P1 (🟢)** A market has shares 40, 30, 20 and 10. (a) Compute the index. (b) The second and the fourth merge. Find the new index. (c) Is the merger presumed harmful under the 2023 thresholds?

**P2 (🟡)** Three Cournot firms have shares 50, 30 and 20 percent in a market with elasticity 1.5. (a) Find the average margin. (b) Find each firm's margin. (c) Which has the lowest cost? (d) A politician proposes to split the largest firm in two equal halves. Name one reason the price might fall and one reason it might rise.

**P3 (🔴, optional)** (a) Derive $\frac{p - c_i}{p} = \frac{s_i}{\varepsilon_M}$ from firm $i$'s first-order condition $P(Q) + P'(Q)q_i = c_i$. (b) For $P = 100 - Q$ with costs 10 and 40, check the box: compute the left side, the index and the elasticity.

<details>
<summary>Solutions</summary>

**P1.** (a) $1{,}600 + 900 + 400 + 100 = 3{,}000$. (b) $+\,2\times30\times10 = 600$, so $3{,}600$. (c) Yes: above $1{,}800$ and up by more than 100. The merged share of 40 percent also passes the 30 percent line.

**P2.** (a) HHI $= 2{,}500 + 900 + 400 = 3{,}800$, so $\frac{0.38}{1.5} = 25$ percent. (b) $33$, $20$ and $13$ percent. (c) The largest: all sell at the same price, and it has the largest margin. (d) Down, because there are more independent sellers. Up, if the large firm was cheap *because* it was large, or because its good management cannot be cut in two.

**P3.** (a) $P - c_i = -P'q_i$. Divide by $P$: $\frac{P - c_i}{P} = -\frac{P'Q}{P}\cdot\frac{q_i}{Q} = \frac{s_i}{\varepsilon_M}$. (b) $P = 50$, shares $0.8$ and $0.2$. Left: $0.8\times\frac{40}{50} + 0.2\times\frac{10}{50} = 0.68$. The index is $0.68$ and $\varepsilon_M = 1\times\frac{50}{50} = 1$. Equal.

</details>

## Flashback

**From [1.3](01-03-what-is-the-market.md):** A group of products has a margin of 20 percent and a group elasticity of 3. Is it a market by the test with a 5 percent rise? What about a 10 percent rise?

<details>
<summary>Solution</summary>

At 5 percent the critical loss is $\frac{0.05}{0.25} = 20$ percent and the actual loss is 15, so yes. At 10 percent it is $\frac{0.1}{0.3} = 33$ percent against a loss of 30, so yes again.

</details>

## Connections

- **Backward:** Each margin in the box is the Lerner rule of [1.1](01-01-the-markup.md) with the firm's own elasticity $\varepsilon_M/s_i$.
- **Forward:** [5.1](05-01-what-a-merger-does.md) asks when a merger is worth its cost savings. [7.4](07-04-are-markups-rising.md) asks whether concentration and markups have been rising across a whole economy.
- **Sideways:** The same index of squared shares counts the "effective number" of parties in [`political-institutions` 2.1](../../political-institutions/lessons/02-01-measuring-outcomes.md). The step from comparing routes to comparing a route with itself is [`econometrics` 4.1](../../econometrics/lessons/04-01-panel-data-fixed-effects.md).
