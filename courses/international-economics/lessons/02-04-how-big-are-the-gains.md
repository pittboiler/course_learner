# International Economics · Lesson 2.4: How big are the gains?

> ⏱ ~15 min · Module 2: Firms, distance, and the size of the gains · Builds on: [2.3 Gravity](02-03-gravity.md) · Unlocks: [3.4 Preferential deals: creation and diversion](03-04-preferential-deals-creation-and-diversion.md), [5.6 Reading an episode: the US tariffs since 2025](05-06-reading-an-episode-the-us-tariffs-since-2025.md)

## Why this matters

"Trade makes us richer" is not worth much until someone says by how much. Economists have an answer that fits on a napkin. It needs two numbers, both easy to find. For the United States it comes out surprisingly small, a few percent of income, and for a small open economy several times larger. This lesson derives the formula, uses it, and then explains why honest researchers with the same data report 2 percent and 8.

## The idea

Ask a country what share of its spending goes on goods it made itself. If the share is 100 percent, it does not trade and gains nothing. If the share is 50 percent, half of what it buys was better or cheaper from somewhere else.

How much better? That depends on how easily home goods replace foreign ones. If imports were nearly identical to what is made at home, people would switch to them over a tiny price difference, so a large import share is no proof of a large benefit. If imports are special, like coffee in Norway, then even a small share could be worth a great deal.

So the gain is a tug between two numbers: how much you import, and how replaceable it is.

## The formal version

From [2.3](02-03-gravity.md), a country's share of spending on its own goods, its [**domestic expenditure share**](../reference.md#domestic-expenditure-share), is

$$\lambda = \frac{S\,(\text{no trade cost at home})}{P^{-\varepsilon}},$$

where $P$ is the price index of everything the country buys, and $S$ is how attractive its own producers are, $S = A\,w^{-\varepsilon}$: productive ($A$) and cheap to employ ($w$). Rearranging for what a wage buys,

$$\frac wP = \left(\frac{A}{\lambda}\right)^{1/\varepsilon}.$$

*In words:* the real wage is high when a country is productive, and when its own share of its own spending is low.

Under autarky $\lambda = 1$ and $A$ is the same. Divide one by the other:

$$\boxed{\ \frac{\text{real income with trade}}{\text{real income without}} = \lambda^{-1/\varepsilon}\ }$$

This is the [**gains-from-trade formula**](../reference.md#gains-from-trade-formula) of Costas Arkolakis, Arnaud Costinot and Andrés Rodríguez-Clare. *In words:* the home share and the trade elasticity are all you need. You do not have to know whether trade comes from productivity differences, varieties, or firm selection, because each of those models leads to the same expression.

It works for changes too. If a policy moves the home share from $\lambda$ to $\lambda'$, real income changes by the factor $(\lambda'/\lambda)^{-1/\varepsilon}$, not counting any tariff revenue.

## Picture

![Gain from trade against the home share, for elasticities 3, 5 and 10. At a share of 0.93 and elasticity 5 the gain is about 1.5 percent; at 0.5 it is 15 percent.](assets/02-04-fig1.svg)

## Worked examples

**Example 1 (the United States and a small open economy).** For the United States in 2000 the authors use $\lambda = 0.93$: imports were 7 percent of everything Americans bought, including the parts firms bought from each other. With $\varepsilon$ between 5 and 10,

$$0.93^{-1/5} - 1 = 1.5\%, \qquad 0.93^{-1/10} - 1 = 0.7\%.$$

A country that bought half of everything it uses from abroad would gain $0.5^{-1/5} - 1 = 15$ percent.

*Check against a full model.* In [2.2](02-02-which-firms-export.md)'s economy, exports are 16.5 percent of sales, so $\lambda = 0.835$, and firm productivities have tail exponent 4, which plays the role of $\varepsilon$. The formula gives $0.835^{-1/4} - 1 = 4.6$ percent, the number found there by tracking which firms closed.

**Example 2 (why you'd care): why estimates disagree.** Take the first formula seriously and three things push the number up.

*One: goods differ.* Suppose 95 percent of spending is on ordinary goods with $\lambda = 0.95$ and $\varepsilon = 5$, and 5 percent is on fuels and minerals with $\lambda = 0.2$ and $\varepsilon = 1$, because oil has no home-made substitute. Treat it as one big sector and $\lambda = 0.9125$, for a gain of 1.8 percent. Do each sector separately and multiply, with spending shares in the exponents:

$$0.95^{-0.95/5}\times0.2^{-0.05/1} - 1 = 1.0098\times1.0838 - 1 = 9.4\%.$$

Five percent of spending produced most of the gain. The average elasticity hides the goods you cannot do without.

*Two: imports are inputs.* If half the value of output is materials, cheaper materials make home goods cheaper, which makes materials cheaper again. The exponent doubles, to $1/(0.5\,\varepsilon)$, and the first number becomes $0.93^{-1/2.5} - 1 = 2.9$ percent.

*Three: which elasticity?* Trade responds slowly. One careful study of tariff changes finds an elasticity of about 0.76 in the first year and about 2 after a decade. With $\varepsilon = 2$, $0.93^{-1/2} - 1 = 3.7$ percent.

Costinot and Rodríguez-Clare's review puts the range for the United States at **2 to 8 percent** of GDP. The honest summary: large in dollars, modest beside a century of growth, and very uneven across countries.

## Watch out

- **You might think** the formula says what a country would lose from a tariff. It compares today with *no trade at all*, a very large and never-observed change. For a policy, find the change in $\lambda$, and remember that a tariff also brings revenue and moves the terms of trade ([3.2](03-02-the-optimal-tariff-and-who-pays.md)).
- **You might think** $\lambda$ is one minus imports over GDP. US imports in 2025 were 13.8 percent of GDP, but GDP counts only final value, while imports include parts. The right denominator is all sales, which is nearly twice as big. Using GDP gives $\lambda = 0.86$ and double the gain.
- **You might think** 1.5 percent settles the argument over trade. The formula adds everyone up. It says nothing about who gets the gain, how long the losers search for work, or whether trade speeds up innovation. The first two are [1.4](01-04-specific-factors-the-short-run.md) and [3.6](03-06-import-shocks-and-adjustment.md). The third is open.

## One-liner

> The gain from trade is the home share raised to minus one over the elasticity: small for a big country that can replace its imports, large for a small one that cannot.

## Problems

**P1 (🟢)** Find the gains from trade for (a) $\lambda = 0.75$, $\varepsilon = 5$; (b) $\lambda = 0.75$, $\varepsilon = 2.5$; (c) $\lambda = 0.5625$, $\varepsilon = 5$. What do you notice about (b) and (c)?

**P2 (🟡)** New trade barriers raise a country's home share from 0.93 to 0.96. (a) What is the loss in real income at $\varepsilon = 5$, ignoring tariff revenue? (b) A commentator says: "Imports fell by almost half, so the harm must be enormous." Respond with the number. (c) Name two costs that the number leaves out.

**P3 (🔴, optional)** After Brexit one study put UK GDP by 2025 at 6 to 8 percent below what it would have been. Take the UK's home share as 0.85 (counting all purchases). (a) With $\varepsilon = 5$, what is the UK's *entire* gain from trade with everyone, by the formula? (b) What does comparing (a) with the study tell you? Give two channels that the formula leaves out, and one reason for caution about the study.

<details>
<summary>Solutions</summary>

**P1.** (a) $0.75^{-0.2} - 1 = 5.9$ percent. (b) $0.75^{-0.4} - 1 = 12.2$ percent. (c) $0.5625^{-0.2} - 1 = 12.2$ percent. They are equal, because $0.5625 = 0.75^2$. Halving the elasticity is worth the same as squaring the home share.

**P2.** (a) $(0.96/0.93)^{-1/5} - 1 = -0.63$ percent.

(b) The import share did fall from 7 to 4 percent, but the first imports to go are the ones easiest to replace. Real income falls by 0.6 percent. For an economy of 30 trillion dollars that is about 190 billion a year: a real cost, not a catastrophe.

(c) Any two of: moving costs for workers and firms; sectors with low elasticities (Example 2); imported inputs; uncertainty that delays investment; retaliation against exports. (Tariff revenue goes the other way.)

**P3.** (a) $0.85^{-1/5} - 1 = 3.3$ percent.

(b) The estimated loss from *part* of the UK's trade getting *somewhat* harder is about twice the formula's gain from *all* of it. Both cannot be right about the same thing. Left out of the formula: years of uncertainty that held back investment; management time; inputs and services, where barriers rose most and elasticities are low; productivity gains from competition. Caution about the study: the "would have been" path is built from other countries, and the pandemic and the energy shock hit the UK in the same years.

</details>

## Flashback

**From [2.2](02-02-which-firms-export.md) (Which firms export):** With $\sigma = 3$, $B = 1$, $f = 1$, $f_x = 2$ and $\tau = 2$, find both cutoffs. What fraction of surviving firms export if the number of firms above $\varphi$ falls with $\varphi^{4}$?

<details>
<summary>Solution</summary>

$\varphi_d = 1$. $d = 2^{-2} = 1/4$, so $\varphi_x^2 = 2/(1/4) = 8$ and $\varphi_x = 2.83$. The fraction is $(1/2.83)^4 = 1/64 = 1.6$ percent.

</details>

## Connections

- **Backward:** The price that decides the gain in [1.3](01-03-the-terms-of-trade.md) has disappeared: $\lambda$ already contains it.
- **Forward:** [5.6](05-06-reading-an-episode-the-us-tariffs-since-2025.md) uses the change version on the US tariffs since 2025. [3.4](03-04-preferential-deals-creation-and-diversion.md) applies it to a trade bloc.
- **Sideways:** Turning a few observed shares and one elasticity into a welfare number is the [sufficient-statistics](../../public-economics/lessons/05-03-the-saez-formula.md) style of public economics. Economic growth is where the really large numbers are: [`macro-refresher` 2.5](../../macro-refresher/lessons/02-05-growth-accounting-and-why-countries-differ.md).
