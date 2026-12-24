# Bayesian Statistics · Lesson 3.1: The case for shrinking

> ⏱ ~15 min · Module 3: Many groups at once · Builds on: [1.2 Estimating a proportion](01-02-estimating-a-proportion.md), [2.1 Averages and precision](02-01-averages-and-precision.md) · Unlocks: [3.2 Partial pooling](03-02-partial-pooling.md)

## Why this matters

By late April 1970 Roberto Clemente was batting .400. He had 18 hits in his first 45 tries. At the other end, Max Alvis had 7 in 45, or .156. If you had to guess each player's average for the *rest* of the season, the obvious guess is the average so far. In 1977 Bradley Efron and Carl Morris showed readers of *Scientific American* something better. They pulled every player's number most of the way toward the group average, and the total error fell by a factor of three and a half. The mathematics behind it had shocked statisticians twenty years earlier. This lesson is the reason that this module exists.

## The idea

Line up 18 players by their early averages. The man at the top is there for two reasons. He is probably good, and he has probably been lucky. The man at the bottom is probably worse than most, and probably unlucky. So a list of raw averages is *too spread out*. It contains the real differences plus the luck.

If you know how much luck there is, you can take it out. Pull each number toward the middle until the spread that is left is the spread you believe in.

This is *regression to the mean*, used on purpose.

## The formal version

You have $k$ groups. Group $j$ has an unknown true value $\theta_j$ and one estimate $y_j \sim N(\theta_j, \sigma^2)$, all with the same known $\sigma$. Let $\bar y$ be the average of the estimates and $S = \sum_j (y_j - \bar y)^2$. The [**James–Stein estimator**](../reference.md#james-stein-estimator) is

$$\boxed{\ \tilde\theta_j = \bar y + c\,(y_j - \bar y), \qquad c = 1 - \frac{(k-3)\,\sigma^2}{S}\ }$$

*In words:* keep only a share $c$ of each distance from the average. The more of the spread that noise can explain, the smaller $c$ is. (If $c$ comes out negative, use zero.)

**Stein's result.** For $k \ge 4$ the expected total squared error $\sum_j(\tilde\theta_j - \theta_j)^2$ is smaller than that of the raw estimates *whatever the true values are*. *In words:* it is not a bet that happens to pay when the groups are alike. The raw averages are beaten always.

**Why it works.** Suppose the true values themselves scatter around a center $\mu$ with variance $\tau^2$. By [2.1](02-01-averages-and-precision.md), the best estimate keeps the share

$$c^\star = \frac{\tau^2}{\tau^2 + \sigma^2}$$

of the distance to $\mu$. You do not know $\tau$. But the spread of the raw numbers contains it: on average $S/(k-1) = \sigma^2 + \tau^2$. So the *groups themselves* tell you the prior. Put $S$ into $c^\star$ and you get the formula in the box, up to a small correction.

## Picture

![Two rows of 18 dots joined by lines. Top row: batting averages after 45 tries, spread from .156 to .400. Bottom row: the shrunken estimates, from .242 to .294. All lines lean in toward the average of .265.](assets/03-01-fig1.svg)

## Worked examples

**Example 1: how much to shrink.** The 18 players average $.265$. A player who truly hits $.265$ will, over 45 tries, vary by $\sigma = \sqrt{.265\times.735/45} = .066$. The observed spread is $S = .0824$. So

$$c = 1 - \frac{15\times.066^2}{.0824} = 0.21.$$

Keep a fifth. Clemente goes to $.265 + 0.21\times.135 = .294$, and Alvis to $.242$.

**Example 2 (why you'd care): the check.** The rest of the season is the test, with over a hundred tries for every player but Alvis, who had 70.

| | First 45 | Shrunk | Rest of season |
|---|---|---|---|
| Roberto Clemente | .400 | .294 | .346 |
| Frank Robinson | .378 | .289 | .298 |
| Ron Santo | .244 | .261 | .269 |
| Thurman Munson | .178 | .247 | .316 |
| Max Alvis | .156 | .242 | .200 |

Total squared error over the 18: raw $.075$, shrunk $.021$. The shrunk number was closer for 16 of the 18 players.

Look at Clemente, though. The raw number missed by .054 and the shrunk one by .052, in opposite directions: almost a tie. He was one of the great hitters of the age, and the method pulled him down like anyone else, because it knew nothing about him except 45 tries. The method lowers the *total* error. It makes no promise about any one player, and it is hardest on the truly exceptional.

## Watch out

- **You might think** the method claims that all players are about equal. It claims that 45 tries say little about who differs. With 450 tries, $\sigma^2$ falls by ten and much of the shrinking disappears.
- **You might think** a player who falls back toward the average has lost his edge, or been spoiled by fame. The top of any noisy list falls back. Nothing has to happen to anyone. This one mistake is behind many stories about bosses who find that praise harms and blame helps.
- **You might think** you should shrink anything toward anything. Stein's result holds even for a mix of batting averages and butterfly counts, but then almost nothing is gained and the middle means nothing. Shrink things you would have expected to be alike.

## One-liner

> The extremes of a noisy list are part real and part luck; pull them in by the share that luck can explain.

## Problems

**P1 (🟢)** Six workshops have average scores 10, 14, 9, 17, 12 and 10, each with noise variance $\sigma^2 = 4$. Find $\bar y$, $S$ and $c$. What are the shrunken estimates for 17 and 9?

**P2 (🟡)** (a) Flight instructors noticed that praise after a very good landing was followed by a worse one, and shouting after a very bad landing by a better one. They concluded that shouting works. Explain what else would produce this. (b) What experiment would settle it? (c) A manager looks at 18 salespeople after a month and wants to fire the bottom three. What two numbers would you ask for first?

**P3 (🔴, optional)** (a) Suppose $\theta_j \sim N(\mu, \tau^2)$ and $y_j \sim N(\theta_j, \sigma^2)$. Show that the variance of $y_j$ is $\sigma^2 + \tau^2$. (b) If $\mu$ and $\tau$ are known, show that the expected total squared error is $k\sigma^2$ for the raw estimates and $k\frac{\sigma^2\tau^2}{\sigma^2+\tau^2}$ for the shrunken ones. (c) For the batters $\sigma^2 = .00433$, and $S/(k-1) = .00485$. Estimate $\tau$ and the share $c^\star$. What does this say about how much real batting averages differ?

<details>
<summary>Solutions</summary>

**P1.** $\bar y = 12$, $S = 4 + 4 + 9 + 25 + 0 + 4 = 46$, $c = 1 - \frac{3\times4}{46} = 0.74$. $17 \to 15.7$ and $9 \to 9.8$.

**P2.** (a) A very good landing is part luck, and the next one will on average be closer to that pilot's usual. The same goes for very bad ones. It would happen in silence too. (b) Choose at random, after good and after bad landings, whether to praise, shout or say nothing, and compare the next landing. (c) How much one salesperson's results vary from month to month, and how much the 18 differ over a longer period. If the first is as large as the second, the bottom three are mostly unlucky.

**P3.** (a) $y_j = \theta_j + \text{noise}$, with the two parts independent, so variances add. (b) Each raw estimate has expected squared error $\sigma^2$. Each shrunken one has the posterior variance $\left(\frac1{\sigma^2} + \frac1{\tau^2}\right)^{-1} = \frac{\sigma^2\tau^2}{\sigma^2+\tau^2}$. (c) $\tau^2 = .00052$, so $\tau = .023$ and $c^\star = 0.11$. True averages differ by some 20 points either way, and 45 tries scatter them by 66. (The box gives $0.21$ because of its small correction. With 18 players the estimate of $\tau$ is itself rough, and [3.3](03-03-how-much-to-pool.md) deals with that.)

</details>

## Flashback

**From [2.1](02-01-averages-and-precision.md):** A prior of $50 \pm 5$ meets a measurement of $60 \pm 2.5$. Find the posterior mean.

<details>
<summary>Solution</summary>

Precisions $0.04$ and $0.16$: $(0.04\times50 + 0.16\times60)/0.2 = 58$.

</details>

## Connections

- **Backward:** [2.4](02-04-comparing-two-groups.md) warned that the best of twenty pages is mostly lucky. This is the same thing with a remedy.
- **Forward:** [3.2](03-02-partial-pooling.md) turns the trick into a model that also gives intervals and handles groups of unequal size.
- **Sideways:** Penalties that pull regression coefficients toward zero ([`statistical-learning` 2.3](../../statistical-learning/lessons/02-03-ridge-regression-and-shrinkage.md)) accept a little bias for a lot less noise, exactly as here.
