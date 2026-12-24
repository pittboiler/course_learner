# Bayesian Statistics · Lesson 5.4: From an odd sample to a population

> ⏱ ~15 min · Module 5: Regression models · Builds on: [5.2 Yes-or-no outcomes](05-02-yes-or-no-outcomes.md), [5.3 Regression in groups](05-03-regression-in-groups.md) · Unlocks: [6.5 One analysis from start to finish](06-05-one-analysis-from-start-to-finish.md)

## Why this matters

In 1936 the *Literary Digest* counted more than two million ballots from its readers and others, and announced that Landon would beat Roosevelt, 57 to 43. Roosevelt won 46 of 48 states. In 2012 four researchers polled users of the Xbox. Their sample was 93 percent male, and two thirds were under 30. On the raw numbers Romney would have won in a landslide. Then they adjusted it, and the adjusted numbers were in line with those of the leading poll analysts. One odd sample is a legend of failure. The other became a standard example of a repair that worked. The difference is the subject of this lesson.

## The idea

Your sample has too many young men. That is a problem only if young men vote differently. So do not ask the sample what the *country* thinks. Ask it what young men think, what older women think, and so on for each kind of person. Then add these up in the proportions in which they exist in the country. The census tells you the proportions.

Fine, but if you cut people by sex, age, race, schooling and state, you get thousands of cells, and most hold nobody or one person. The averages in them are useless. That is a problem you know how to solve. Cells are small groups. Use a multilevel model.

Model, then add up. In the trade it is called MRP, or "Mister P".

## The formal version

Let the population be divided into cells $c = 1, \ldots, C$ with known numbers of people $N_c$, and let $\theta_c$ be the opinion in cell $c$. The population's value is

$$\boxed{\ \theta = \frac{\sum_c N_c\,\theta_c}{\sum_c N_c}\ }$$

*In words:* an average of the cells, weighted by the country and not by the sample. This is [**poststratification**](../reference.md#poststratification).

**The "MR" part.** Estimate $\theta_c$ with a multilevel logistic regression:

$$\begin{gathered}\ln\frac{\theta_c}{1-\theta_c} = \alpha + a_{\text{age}[c]} + a_{\text{sex}[c]} + a_{\text{school}[c]} + a_{\text{state}[c]}, \\[4pt] a_{\text{state}} \sim N(\gamma\,z_{\text{state}},\ \tau^2),\end{gathered}$$

and likewise for the other terms. Here $z$ might be the state's vote last time. *In words:* a 40-year-old woman in Wyoming is estimated from other women, others of 40, and others in Wyoming, and Wyoming itself is judged with the help of its past. This is [**multilevel regression and poststratification**](../reference.md#mrp).

**What must be true.** Within a cell, the people who answered must be like the ones who did not:

$$P(\text{opinion} \mid \text{cell}, \text{answered}) = P(\text{opinion} \mid \text{cell}).$$

The method repairs differences *between* cells. It cannot see differences within them.

## Picture

![Bars for four age groups: their share of the sample against their share of the voters. The youngest are 65 percent of the sample and 19 percent of voters. Under each group stands its support for the candidate, which falls with age from 62 to 41 percent. The raw average is 57.9 and the reweighted average 50.4.](assets/05-04-fig1.svg)

## Worked examples

**Example 1: four cells.** An online poll of 1,000 people about a candidate (numbers invented, with the age mix of the Xbox sample in mind):

| Age | In sample | Support | Share of voters |
|---|---|---|---|
| 18–29 | 650 | 62% | 19% |
| 30–44 | 200 | 54% | 24% |
| 45–64 | 100 | 47% | 38% |
| 65+ | 50 | 41% | 19% |

The raw average is $57.9$ percent. Reweighted, it is

$$0.19\times62 + 0.24\times54 + 0.38\times47 + 0.19\times41 = 50.4.$$

A comfortable lead was an artifact of who was asked. There is a price. The standard error is $2.5$ points instead of $1.6$, as if you had asked 400 people at random. The 150 people over 45 now carry 57 percent of the weight.

**Example 2 (why you'd care): the Xbox.** The team had about 750,000 interviews with some 346,000 people. They cut the population by sex, race, age, schooling, state, party, ideology and the 2008 vote, which makes 176,256 cells. The multilevel model filled them in. The cell sizes came from exit polls of 2008.

Why did it work, when the *Digest* failed? The *Digest*, too, had millions of answers. But it did nothing with who had answered. The Xbox team knew each person's party and past vote. Those two explain most of a vote in America. Once you compare Democrats with Democrats and Republicans with Republicans, it matters much less that they own a game console.

## Watch out

- **You might think** a big sample makes up for a crooked one. Two million ballots gave a very precise estimate of the opinion of people who mail ballots to the *Literary Digest*. Bias does not shrink with $n$.
- **You might think** any set of cells will do. To remove bias, a variable must be tied *both* to answering and to the opinion. Adjusting for age does nothing if people who distrust polls stay away at every age and vote one way.
- **You might think** the model's state estimates are measurements. For a small state the estimate is mostly the prediction from its past and its make-up. If something new and local has happened there, the model will miss it, and its map will look calmer than the country is.

## One-liner

> Do not ask a strange sample about the country; ask it about each kind of person, borrow strength where it is thin, and add up by the census.

## Problems

**P1 (🟢)** Support in three groups is 60, 50 and 40 percent. The sample has 600, 300 and 100 of them. Their shares of the population are 30, 50 and 20 percent. Find the raw and the poststratified averages.

**P2 (🟡)** (a) In one cell there are 10 people, and 7 support the measure. Similar cells average $0.52$ with standard deviation $0.05$. Turn that into a beta prior (about $\text{Beta}(51, 47)$) and give the cell's estimate. (b) How many cells do 2 sexes, 5 age groups, 4 school levels and 51 states (with Washington, D.C.) make? With 10,000 respondents, how many are in an average cell? (c) A survey about trust in science is answered mostly by people who like science. You poststratify by age, sex and schooling. What is left?

**P3 (🔴, optional)** (a) In a cell, a share $r$ of people answer. Those who answer support the measure at rate $p_1$, the others at $p_0$. Show that the bias of the cell's estimate is $(1 - r)(p_1 - p_0)$. (b) Response is 2 percent, and the difference is 4 points. How large is the bias? Does a larger sample reduce it? (c) In 2016 many state polls in the US did not adjust for schooling. College graduates answered more often and favored Clinton more. Which way did this push the polls, and in which states would it do most harm?

<details>
<summary>Solutions</summary>

**P1.** Raw: $0.6\times60 + 0.3\times50 + 0.1\times40 = 55$. Poststratified: $0.3\times60 + 0.5\times50 + 0.2\times40 = 51$.

**P2.** (a) $a + b = 0.52\times0.48/0.0025 - 1 = 99$. $\text{Beta}(51 + 7,\ 47 + 3)$, mean $58/108 = 0.54$. (b) $2\times5\times4\times51 = 2{,}040$ cells, about 5 people each. (c) Within every cell the ones who answered still like science more than those who did not. The estimate stays too high.

**P3.** (a) The cell's truth is $rp_1 + (1-r)p_0$. The estimate is $p_1$. The difference is $(1-r)(p_1 - p_0)$. (b) $0.98\times4 = 3.9$ points. No. (c) Toward Clinton. It does most harm where many voters have no degree and where graduates and others vote very differently, as in the industrial Midwest.

</details>

## Flashback

**From [5.3](05-03-regression-in-groups.md):** A county has 3 homes, $\sigma = 0.6$ and $\tau = 0.2$. The soil line predicts a log level of $1.0$ and its own homes average $1.8$. Find the estimate.

<details>
<summary>Solution</summary>

$\sigma^2/n = 0.12$, $B = 0.12/0.16 = 0.75$: $0.75\times1.0 + 0.25\times1.8 = 1.2$.

</details>

## Connections

- **Backward:** Volunteers were half of the trouble in the Santa Clara study of [2.5](02-05-what-more-data-can-and-cannot-settle.md).
- **Forward:** People who do not answer are missing data. [5.5](05-05-missing-values.md) gives the general theory.
- **Sideways:** The assumption "alike within cells" is the one behind matching and regression in [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md). There the cells hold the treated and the untreated.
