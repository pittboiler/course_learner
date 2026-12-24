# Industrial Organization · Lesson 3.1: Price competition between similar products

> ⏱ ~15 min · Module 3: Rivalry · Builds on: [1.1 The markup](01-01-the-markup.md), [`micro-refresher` 4.3](../../micro-refresher/lessons/04-03-oligopoly.md), [`game-theory-refresher` 1.4](../../game-theory-refresher/lessons/01-04-cournot-bertrand-applications.md) · Unlocks: [3.2 Location and variety](03-02-location-and-variety.md), [5.2 Predicting the price rise](05-02-predicting-the-price-rise.md), [7.2 Demand for many products](07-02-demand-for-many-products.md)

## Why this matters

Two firms that sell the same thing and compete on price should end up selling at cost, with no profit at all. You met this in [`micro-refresher` 4.3](../../micro-refresher/lessons/04-03-oligopoly.md), and it cannot be the whole story, because Coke and Pepsi have done well for a century. What saves them is that they are not quite the same. This lesson gives rivals products that are *similar*, and that one change makes the model usable. It says how high prices will be, what one firm's trouble does to the other's price, and why a tax on foreign goods raises the price of domestic ones.

## The idea

Undercut a rival who sells the same thing and you get all the customers. Undercut a rival whose product is slightly different and you get *some*. The rest like the other one better and stay. So a price cut wins less, and nobody is driven down to cost.

Now watch how the two prices move together. If Pepsi raises its price, some of its drinkers look at Coke. Coke has more willing customers than before and can raise its own price. So each firm's best price goes *up* when the other's does. Trouble for one firm turns into higher prices at both.

## The formal version

Two brands have demands $q_1 = a - b\,p_1 + d\,p_2$ and the mirror image, with $0 < d < b$, and unit costs $c_1, c_2$. The ratio $\frac db$ is the diversion ratio of [1.2](01-02-selling-several-products.md). It says how close the substitutes are. Firm 1's best price, given the other, is

$$p_1 = \frac{a + b\,c_1 + d\,p_2}{2b}.$$

This slopes up in $p_2$. Actions with this property are called [**strategic complements**](../reference.md#strategic-complements). *In words:* when you raise your price, I want to raise mine.

At the Nash equilibrium both hold together. With equal costs,

$$\boxed{\ p^\star = \frac{a + b\,c}{2b - d}\ } \qquad\text{and always}\qquad p_i - c_i = \frac{q_i}{-\,\partial q_i/\partial p_i}.$$

*In words:* each brand still follows the rule of [1.1](01-01-the-markup.md), with the elasticity of *its own* demand while the rival's price stays put.

**A demand curve for many brands.** For more than two brands we want one formula with few numbers. The [**logit**](../reference.md#logit-demand) gives brand $j$ the share

$$s_j = \frac{e^{\,v_j - \alpha p_j}}{1 + \sum_k e^{\,v_k - \alpha p_k}},$$

where $v_j$ is how attractive the brand is, $\alpha$ is how much people mind paying, and the 1 stands for buying nothing. The best price of a firm with one brand is then very simple:

$$p_j - c_j = \frac{1}{\alpha\,(1 - s_j)}.$$

*In words:* the margin depends only on how much people mind paying and on the brand's share. Popular brands earn more on each unit.

## Picture

![Best prices of two brands, both sloping up and crossing at 48 and 48. A cost rise of 3 at brand 1 shifts its line to the right, and the crossing moves to 49.60 and 48.40.](assets/03-01-fig1.svg)

## Worked examples

**Example 1: two brands.** Let $q_1 = 120 - 2p_1 + p_2$ and the mirror image, with cost 12. Then $p^\star = \frac{120 + 24}{4 - 1} = 48$. Each sells $120 - 48 = 72$ and earns $36\times72 = 2{,}592$. The margin rule holds: $\frac{72}{2} = 36 = 48 - 12$.

A single owner of both would charge 66 and earn $2{,}916$ on each. So the rivals lose something to competition, but nothing like all of it.

**Example 2 (why you'd care): a tariff on the other brand.** Brand 1 is imported and brand 2 is made at home. A tariff adds 3 to the cost of brand 1. Now the two best prices are

$$p_1 = \frac{120 + 30 + p_2}{4}, \qquad p_2 = \frac{120 + 24 + p_1}{4},$$

which gives $p_1 = 49.60$ and $p_2 = 48.40$. Buyers of the import pay $1.60$ more out of a tax of 3. Buyers of the *home* brand pay $0.40$ more, though it was not taxed. The home firm's profit rises from $2{,}592$ to $2{,}650$.

When the United States put tariffs on imported washing machines in 2018, makers at home raised their prices as well ([`international-economics` 3.1](../../international-economics/lessons/03-01-tariffs-and-quotas-in-a-small-country.md)). The model tells you to expect that, with no agreement of any kind between the firms. It also tells you who will be lobbying for the tariff.

## Watch out

- **You might think** prices that rise together show that the firms are in league. Best replies that slope up produce the same thing. Telling the two apart is the subject of [4.3](04-03-catching-a-cartel.md).
- **You might think** more brands always push the price to cost. In the logit, as shares shrink, the margin falls to $\frac{1}{\alpha}$ and stops. If every product is a little different, a small firm has a little power too.
- **You might think** a firm would gain from being a closer copy of the leader. It would win customers more easily and lose them more easily. Being a closer copy raises $b$ as well as $d$, and the larger $b$ brings the price down. (Raising $d$ alone in the formula *raises* the price, since it also adds customers.) [3.2](03-02-location-and-variety.md) asks where a firm should stand.

## One-liner

> A small difference between products is enough to end the price war, and then one firm's bad news is the other's higher price.

## Problems

**P1 (🟢)** Two brands have $q_1 = 70 - 2p_1 + p_2$ and the mirror image, with cost 10. (a) Find the equilibrium price. (b) Find each firm's profit.

**P2 (🟡)** In a logit market $\alpha = 0.5$ per dollar. Brand A has a share of $0.2$ and brand B has $0.6$. (a) Find the two margins. (b) A hundred new brands enter and all shares become tiny. What margin is left? (c) Compare this with what [`micro-refresher` 4.3](../../micro-refresher/lessons/04-03-oligopoly.md) says about Cournot competition with many firms.

**P3 (🔴, optional)** For the general demands above, let only $c_1$ rise by 1. (a) Show that $p_1$ rises by $\frac{2b^2}{4b^2 - d^2}$ and $p_2$ by $\frac{bd}{4b^2 - d^2}$. (b) Check with Example 2. (c) If both costs rise by 1, how much do prices rise? Why is this more than in (a)?

<details>
<summary>Solutions</summary>

**P1.** (a) $p = \frac{70 + 20}{4 - 1} = 30$. (b) $q = 70 - 30 = 40$, profit $20\times40 = 800$.

**P2.** (a) $\frac{1}{0.5\times0.8} = 2.50$ and $\frac{1}{0.5\times0.4} = 5$. (b) $\frac{1}{0.5} = 2$. (c) In Cournot the products are identical and the margin goes to zero. Here each brand keeps some buyers who like it best, however many others there are.

**P3.** (a) Write changes: $2b\,\Delta p_1 = b + d\,\Delta p_2$ and $2b\,\Delta p_2 = d\,\Delta p_1$. Put the second into the first: $\Delta p_1\left(2b - \frac{d^2}{2b}\right) = b$, so $\Delta p_1 = \frac{2b^2}{4b^2 - d^2}$, and $\Delta p_2 = \frac{d}{2b}\Delta p_1$. (b) $b = 2$, $d = 1$: $\frac{8}{15}$ and $\frac{2}{15}$. Times 3: $1.60$ and $0.40$. (c) $\frac{b}{2b - d} = \frac23$. Each firm also follows the other's rise.

</details>

## Flashback

**From [2.5](02-05-prices-that-follow-the-clock.md):** Early customers pay 60 and late ones 150. Late demand is normal with mean 50 and standard deviation 10. How many units should be held back? (A normal variable exceeds its mean plus $0.25$ standard deviations 40 percent of the time.)

<details>
<summary>Solution</summary>

The ratio is $0.4$, so hold back $50 + 0.25\times10 = 52.5$, about 52 or 53.

</details>

## Connections

- **Backward:** The single owner's price of 66 comes from [1.2](01-02-selling-several-products.md). The gap between 48 and 66 is what competition between the two brands is worth to buyers.
- **Forward:** [5.2](05-02-predicting-the-price-rise.md) works out what happens when the two brands merge. [7.2](07-02-demand-for-many-products.md) repairs the logit, which gets the substitution between brands badly wrong.
- **Sideways:** The logit is the model of [`econometrics` 5.3](../../econometrics/lessons/05-03-logit-and-probit.md) for choices. In [`game-theory-refresher` 1.4](../../game-theory-refresher/lessons/01-04-cournot-bertrand-applications.md) the best replies slope down. Here they slope up.
