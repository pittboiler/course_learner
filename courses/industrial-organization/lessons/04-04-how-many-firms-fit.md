# Industrial Organization · Lesson 4.4: How many firms fit?

> ⏱ ~15 min · Module 4: Collusion and entry · Builds on: [3.2 Location and variety](03-02-location-and-variety.md), [1.4 Counting firms](01-04-counting-firms.md) · Unlocks: [4.5 Moves that keep rivals out](04-05-moves-that-keep-rivals-out.md)

## Why this matters

You want to know how many firms it takes to make a market competitive. Two? Five? Twenty? The best way would be to compare prices and costs, but nobody will show you the costs. Timothy Bresnahan and Peter Reiss found a way round this in 1991. They counted plumbers. In 202 small and isolated American towns they noted only two things: how many people lived there and how many doctors, plumbers or tire dealers there were. From that alone they worked out how fast competition sets in.

## The idea

One doctor needs a certain number of patients to earn a living. Say that it takes 900 people. How many people does it take before a *second* doctor comes?

If two doctors charged as much as one, 1,800 would be enough. But two doctors compete. Fees come down, each patient brings in less, and so each doctor needs *more* patients to live. If the second comes only when the town reaches 3,500, then each doctor now needs 1,750. If the two have the same fixed cost, the margin must have fallen by about half.

Keep going. When one more doctor no longer changes the number of patients that each needs, one more doctor no longer changes the price. Competition has done its work.

## The formal version

A firm has a fixed cost $F$ per year, the same for every firm. With $n$ firms in town, each customer brings the industry a variable profit of $v_n$, which falls as $n$ rises. A town of $S$ customers supports $n$ firms if $\frac{S\,v_n}{n} \ge F$. So the smallest town with $n$ firms, the [**entry threshold**](../reference.md#entry-threshold), has

$$S_n = \frac{nF}{v_n}, \qquad\text{and per firm}\qquad s_n = \frac{S_n}{n} = \frac{F}{v_n}.$$

We do not see $F$ or $v_n$. We see $S_n$. In the ratio, $F$ cancels:

$$\boxed{\ \frac{s_{n+1}}{s_n} = \frac{v_n}{v_{n+1}}\ }$$

*In words:* if the next firm raises the number of customers that each one needs by 10 percent, then it has cut the profit per customer by 10 percent or so. A ratio of 1 means that the newcomer changed nothing. Either the firms were already competing as hard as they can, or they had agreed not to compete at all.

**What a model predicts.** On the circle of [3.2](03-02-location-and-variety.md) the margin is $\frac tn$, so $v_n$ falls like $\frac1n$. The ratio $\frac{s_{n+1}}{s_n}$ is $\frac{n+1}{n}$: $2$, then $1.5$, then $1.33$.

## Picture

![Ratio of customers needed per firm, by number of firms. For doctors it is 1.98 for the second, 1.10 for the third and 1.00 for the fourth. For tire dealers 1.82, 1.28, 1.04. For plumbers it is close to 1 throughout.](assets/04-04-fig1.svg)

## Worked examples

**Example 1: reading the table.** These are the published estimates. Towns are in thousands of people.

| | $S_1$ | $S_2$ | $S_3$ | $S_4$ | $S_5$ |
|---|---|---|---|---|---|
| Doctors | 0.88 | 3.49 | 5.78 | 7.72 | 9.14 |
| Tire dealers | 0.49 | 1.78 | 3.41 | 4.74 | 6.10 |
| Plumbers | 1.43 | 3.02 | 4.53 | 6.20 | 7.47 |

*Doctors.* One needs 880 people. Two need $3{,}490$, which is $1{,}745$ each: a ratio of $1.98$. Three need $1{,}927$ each: $1.10$. Four need $1{,}930$ each: $1.00$. Most of the effect of competition comes with the *second* doctor, and it is over by the third or fourth.

*Plumbers.* One needs $1{,}430$ people and five need $1{,}494$ each. Entry hardly changes anything. A lone plumber in a small town already behaves like one of five. Perhaps the plumber from the next town will drive over.

**Example 2 (why you'd care): where the profit went.** American real estate agents have long charged about 6 percent of the price of a house, everywhere. In Boston a house costs several times as much as in a small city, and selling it takes much the same work. So agents in Boston must be rich?

Chang-Tai Hsieh and Enrico Moretti looked. In cities where land is dear, there were *more* agents, each sold *fewer* houses, and they earned no more in real terms than agents elsewhere. The high fee had not made anybody rich. It had drawn people in until each of them earned an ordinary living and stood idle part of the time.

When the price cannot fall, entry eats the profit and turns it into waste. This is the business stealing of [3.2](03-02-location-and-variety.md) in its purest form.

## Watch out

- **You might think** "three or four firms are enough" is a law of nature. These are small-town trades with free entry. In markets with secret deals or high walls, four can be a cozy club.
- **You might think** a ratio of 1 proves competition. It proves that the *next* firm makes no difference. Look also at the level. If $v_1$ is as low as $v_5$, a single firm was already under pressure.
- **You might think** zero profit means that all is well. Example 2 is a market with zero profit, high prices and wasted lives.

## One-liner

> Count the customers that each firm needs: when one more firm stops raising that number, one more firm has stopped mattering.

## Problems

**P1 (🟢)** For tire dealers, use the table. (a) Find the customers per firm $s_1, \dots, s_4$. (b) Find the three ratios. (c) By how much does the arrival of the second dealer cut the profit per customer?

**P2 (🟡)** Pharmacies need towns of $0.53$, $2.12$ and $5.04$ thousand for one, two and three firms. (a) Find the two ratios and compare them with the prediction of the circle model. (b) A town has 4,000 people and one pharmacy. What do you suspect? (c) A law caps the number of pharmacies at one per $5{,}000$ people. Who gains?

**P3 (🔴, optional)** (a) With $n$ Cournot firms, demand per person $1 - p$ and zero marginal cost, the price is $\frac{1}{n+1}$. Show that $v_n = \frac{n}{(n+1)^2}$. (b) Find the predicted ratios $\frac{s_2}{s_1}$ and $\frac{s_3}{s_2}$. (c) Are the doctors' numbers closer to Cournot or to the circle?

<details>
<summary>Solutions</summary>

**P1.** (a) 490, 890, $1{,}137$, $1{,}185$. (b) $1.82$, $1.28$, $1.04$. (c) $v_2 = \frac{v_1}{1.82} = 0.55\,v_1$: by 45 percent.

**P2.** (a) $s = 0.53, 1.06, 1.68$. Ratios $2.00$ and $1.58$, close to the circle's 2 and $1.5$. (b) A town of $2{,}120$ usually supports two. Something keeps the second out: a license, a contract with the only clinic, or a threat. (c) The existing pharmacies, which face no newcomer in towns between $2{,}120$ and $10{,}000$ people.

**P3.** (a) Each person buys $1 - \frac{1}{n+1} = \frac{n}{n+1}$ at a margin of $\frac{1}{n+1}$. (b) $v_1 = \frac14$, $v_2 = \frac29$, $v_3 = \frac{3}{16}$. The ratios are $1.125$ and $1.185$. (c) The first ratio, $1.98$, is the circle's, and the second, $1.10$, is below both. No simple model fits: competition arrives with one jump.

</details>

## Flashback

**From [4.3](04-03-catching-a-cartel.md):** A cartel gains 12 million in all and is caught with a chance of 15 percent. What is the smallest fine that deters it? What if leniency raises the chance to 40 percent?

<details>
<summary>Solution</summary>

$\frac{12}{0.15} = 80$ million. With leniency, $\frac{12}{0.4} = 30$ million.

</details>

## Connections

- **Backward:** [1.4](01-04-counting-firms.md) warned that the number of firms and their size do not tell you how they compete. Here the towns do.
- **Forward:** Entry here is free. In [4.5](04-05-moves-that-keep-rivals-out.md) the firm already in town does something about it.
- **Sideways:** The thresholds come from an ordered version of the choice models in [`econometrics` 5.3](../../econometrics/lessons/05-03-logit-and-probit.md).
