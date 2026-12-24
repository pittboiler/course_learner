# Industrial Organization · Lesson 7.2: Demand for many products

> ⏱ ~15 min · Module 7: Market power in data · Builds on: [1.2 Selling several products](01-02-selling-several-products.md), [3.1 Price competition between similar products](03-01-price-competition-between-similar-products.md), [7.1 Estimating demand](07-01-estimating-demand.md) · Unlocks: [7.3 From demand to costs](07-03-from-demand-to-costs.md)

## Why this matters

Suppose that Ford wants to buy the firm that makes your car. Will prices rise? It depends on where you would have gone instead ([5.2](05-02-predicting-the-price-rise.md)). For 131 car models there are more than 17,000 answers of the form "of those who leave model A, this share goes to model B". Nobody can ask them all, and no data set is big enough to estimate them one by one. The trick of modern demand estimation is to get all of them from a few numbers. The first version of the trick is easy and gives absurd answers. The repair is one idea.

## The idea

Do not describe demand car by car. Describe *people*, and describe cars by what people care about: size, power, price. A person looks at the list and takes the best one. Then a new or dearer car is no trouble. You only ask who would now choose differently.

The easy version treats everybody as alike, apart from luck. Then those who leave a car scatter over the others in proportion to how popular they are. A Lincoln buyer is as likely to switch to a small Ford Escort as anybody else. That is silly.

The repair: people *differ*, and they stay the same person when a price changes. Someone who bought a big soft car likes big soft cars. When it gets dear, that person looks for another one.

## The formal version

In the [logit](../reference.md#logit-demand) of [3.1](03-01-price-competition-between-similar-products.md), $s_j = \frac{e^{\delta_j}}{1 + \sum_k e^{\delta_k}}$, where $\delta_j$ is the value of $j$ less $\alpha p_j$, and the 1 stands for buying nothing. Two facts make it popular and one ruins it.

**Easy to estimate.** Since $\ln s_j - \ln s_0 = \delta_j$, you regress this on price and features, with an instrument for the price.

**Easy to use.** The elasticity of $j$ is $\alpha p_j(1 - s_j)$.

**The trouble.** Of those who leave $j$, the part that goes to $k$ is

$$D_{jk} = \frac{s_k}{1 - s_j}.$$

*In words:* they spread by market share, whatever they have just left. This is [**independence of irrelevant alternatives**](../reference.md#independence-of-irrelevant-alternatives).

**The repair.** Let tastes and incomes vary between people. Each person $i$ has their own logit $s_{ij}$ and minds paying by their own $\alpha_i$. Then

$$\boxed{\ D_{jk} = \frac{\text{average of } s_{ij}\,s_{ik}\,\alpha_i}{\text{average of } s_{ij}(1 - s_{ij})\,\alpha_i}\ }$$

*In words:* cars $j$ and $k$ are close rivals if *the same people* like them both. This is the [**random-coefficients logit**](../reference.md#random-coefficients) of Steven Berry, James Levinsohn and Ariel Pakes (1995), known as BLP. A computer looks for the spread of tastes that fits the shares in many years.

**Instruments.** Good cars cost more, so price and unseen quality move together, as in [7.1](07-01-estimating-demand.md). BLP use the *rivals'* features. If many similar cars are on sale, a car's price is squeezed, for a reason that has nothing to do with its own quality.

## Picture

![Where buyers of a Lincoln Town Car go. In the plain logit 91 percent stop buying cars, 0.18 percent go to the Cadillac DeVille and 0.44 to the Honda Accord. With people who differ: 5.5, 6.3 and 1.9 percent.](assets/07-02-fig1.svg)

## Worked examples

**Example 1: two kinds of people.** There are two big cars, L and C, and a small car S. Half of the people are *rich*: 30 percent of them take L, 30 percent take C, and 40 percent buy nothing. The other half are *careful*: 30 percent take S and 70 percent buy nothing. (Everyone cares equally about a dollar.)

Over all, each car has a share of $0.15$, and 55 percent buy nothing.

*If everyone were alike.* Of those who leave L, $\frac{0.15}{0.85} = 17.6$ percent go to C, and the same number to S. The other 65 percent buy nothing.

*What really happens.* Only the rich buy L. Of those who leave it, $\frac{0.3}{0.7} = 42.9$ percent go to C, *none* to S, and 57.1 percent buy nothing.

Within each group the simple formula is right. It is the mixing that breaks it. If L and C merge, the simple formula misses more than half of the pressure on the price. If L and S merge, it sees trouble where there is none.

**Example 2 (why you'd care): 131 real cars.** For this lesson the BLP model was fitted again to its original data, cars sold in the United States from 1971 to 1990. For 1990 it says:

| Of those who leave the... | to its closest rival | to no new car |
|---|---|---|
| Lincoln Town Car | Cadillac DeVille, $6.3\%$ | $5.5\%$ |
| Toyota Corolla | Ford Escort, $4.8\%$ | $28.7\%$ |
| *Any car, plain logit* | *under $0.5\%$* | *about $91\%$* |

In the plain logit nearly everyone who leaves a Lincoln walks, because in any year nine households in ten buy no new car. In the repaired model, people who bought a Lincoln are people who were *going to buy a car*. Its closest rival is the Cadillac, which sells little but to the same people.

The prices follow. In a plain logit a car that costs seven times as much is about seven times as elastic. So a BMW 735i would face far keener buyers than a Mazda 323. The repaired model gives $2.96$ for the BMW and $4.25$ for the Mazda. The rich care less.

## Watch out

- **You might think** the plain logit is wrong because it has too few numbers. The repair adds only a handful. What matters is what they are *about*.
- **You might think** the estimated tastes are facts about people. They are what makes the model fit. With different features on the list, or another idea of who "might have bought", the results move.
- **You might think** a high elasticity between two goods is needed for a merger to matter. It is the diversion that counts, together with the margin.

## One-liner

> Two products are rivals when the same people want both, and no market share will tell you that.

## Problems

**P1 (🟢)** Half the town goes by car and half by a blue bus. The company paints half of its buses red, and nobody cares about the color. (a) What shares does the plain logit give for car, blue bus and red bus, if the three are equally liked? (b) What will happen really? (c) Which kind of merger would the plain logit get wrong here?

**P2 (🟡)** In a plain logit two cereals have shares of $0.2$ and $0.3$, and half of the shoppers buy none. $\alpha = 2$ per dollar and the prices are 3 dollars and $2.50$. (a) Find $\delta$ for both. (b) Find the two elasticities. (c) What part of those who leave the first go to the second? (d) The first is a sugary cereal for children and the second is bran. Would you trust (c)?

**P3 (🔴, optional)** (a) From $s_j = \frac{e^{\delta_j}}{1 + \sum e^{\delta_k}}$ with $\delta_j = v_j - \alpha p_j$, show that $\frac{\partial s_j}{\partial p_j} = -\alpha s_j(1 - s_j)$ and $\frac{\partial s_k}{\partial p_j} = \alpha s_js_k$. (b) Derive $D_{jk}$. (c) Show that the ratio $\frac{s_j}{s_k}$ does not depend on any third product, and connect this to P1.

<details>
<summary>Solutions</summary>

**P1.** (a) A third each. (b) Car one half, each bus a quarter. (c) A merger of the two bus lines. It sees them as no closer to each other than to the car, and misses that together they are the only bus.

**P2.** (a) $\ln\frac{0.2}{0.5} = -0.92$ and $\ln\frac{0.3}{0.5} = -0.51$. (b) $2\times3\times0.8 = 4.8$ and $2\times2.5\times0.7 = 3.5$. (c) $\frac{0.3}{0.8} = 37.5$ percent. (d) No. Those who leave a sweet cereal mostly go to other sweet cereals. The formula only knows that bran is popular.

**P3.** (a) Differentiate the quotient: $\frac{\partial s_j}{\partial \delta_j} = s_j - s_j^2$ and $\frac{\partial s_k}{\partial \delta_j} = -s_ks_j$, and $\frac{\partial \delta_j}{\partial p_j} = -\alpha$. (b) The ratio of what $k$ gains to what $j$ loses is $\frac{\alpha s_js_k}{\alpha s_j(1 - s_j)} = \frac{s_k}{1 - s_j}$. (c) $\frac{s_j}{s_k} = e^{\delta_j - \delta_k}$. A red bus takes from the car and the blue bus in proportion, so that the ratio stays at one. In truth it takes only from the blue bus.

</details>

## Flashback

**From [7.1](07-01-estimating-demand.md):** On calm days a stall sells 600 crates at 20 dollars. On stormy days it sells 480 at 22. Find the elasticity with logarithms.

<details>
<summary>Solution</summary>

$\ln 0.8 = -0.223$ and $\ln 1.1 = 0.0953$. The elasticity is $2.34$.

</details>

## Connections

- **Backward:** The diversion ratio is from [1.2](01-02-selling-several-products.md) and the logit from [3.1](03-01-price-competition-between-similar-products.md). The instrument is that of [7.1](07-01-estimating-demand.md).
- **Forward:** [7.3](07-03-from-demand-to-costs.md) turns these elasticities into costs that no one has published.
- **Sideways:** The formula is the logit of [`econometrics` 5.3](../../econometrics/lessons/05-03-logit-and-probit.md), with many choices in place of two. Letting each person have their own coefficients is the idea behind [`bayesian-statistics` 5.3](../../bayesian-statistics/lessons/05-03-regression-in-groups.md).
