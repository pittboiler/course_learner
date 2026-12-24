# Industrial Organization · Lesson 3.2: Location and variety

> ⏱ ~15 min · Module 3: Rivalry · Builds on: [3.1 Price competition between similar products](03-01-price-competition-between-similar-products.md) · Unlocks: [4.4 How many firms fit?](04-04-how-many-firms-fit.md), [6.2 Platforms](06-02-platforms.md)

## Why this matters

Why are there two coffee shops facing each other and none in the next street? Why does a shelf hold forty shampoos that differ mostly in scent? One view says that competition gives people variety. Another says that firms waste money on copies of each other. Harold Hotelling put both views into a picture in 1929: shops along a road. The road can be a real one. It can also be a line from sweet to dry, or from left-wing to right-wing newspapers. The picture tells you where firms stand, how high their prices are, and whether there are too many of them.

## The idea

You buy from the nearest shop unless a farther one is enough cheaper to make up for the walk. So each shop has a small monopoly over its neighbors. How strong it is depends on how much people mind walking.

Where should a shop stand? Two forces pull. Toward the rival, because the customers *between* you are the ones up for grabs, and moving closer wins some of them. Away from the rival, because shops side by side fight on price and shops far apart do not.

How many shops will there be? A new shop counts all of its sales as gain. Most of those sales were taken from the shops next to it. So shops may go on opening after the town has enough.

## The formal version

**Two shops.** Customers are spread evenly along a road of length 1 with a shop at each end. Walking distance $x$ costs $tx$. The customer who is indifferent stands at $x = \frac12 + \frac{p_2 - p_1}{2t}$. Each shop sets its best price, and the result is

$$\boxed{\ p = c + t\ }$$

*In words:* the margin equals the cost of walking the whole road. If people do not mind walking, $t = 0$, and we are back to the price war at cost.

**Where to stand.** If prices are fixed by law, both shops move to the middle. That is Hotelling's [**minimum differentiation**](../reference.md#minimum-differentiation). If prices are free, being at the same spot means selling at cost, and firms keep apart to protect the margin.

**How many shops.** Let $L$ customers live around a circle of length 1, and let each shop have a fixed cost $F$. This is [Salop's circle](../reference.md#salop-circle). With $n$ shops evenly spaced the price is $c + \frac{t}{n}$, each sells $\frac{L}{n}$, and shops enter until profit is zero:

$$\frac{t}{n}\cdot\frac{L}{n} = F \quad\Longrightarrow\quad n_{\text{free}} = \sqrt{\frac{tL}{F}}.$$

The number that makes the total of fixed costs and walking as small as possible is only half of that, $n_{\text{best}} = \frac12\sqrt{tL/F}$. *In words:* in this model free entry brings twice as many shops as it should. The reason is [**business stealing**](../reference.md#business-stealing): the newcomer's sales are mostly somebody else's.

## Picture

![Cost to society against the number of shops. Fixed costs rise with the number and walking falls. The total is lowest at 2 shops, and free entry gives 4.](assets/03-02-fig1.svg)

## Worked examples

**Example 1: bakeries around a lake.** A thousand people live around a lake. Walking all the way round would cost each of them 40 in time and effort. A bakery costs $2{,}500$ to run, apart from the bread. Then

$$n_{\text{free}} = \sqrt{\frac{40\times1{,}000}{2{,}500}} = 4.$$

Each bakery adds $\frac{40}{4} = 10$ to its cost, sells to 250 people and just covers the $2{,}500$.

What does this cost the town? Four bakeries cost $10{,}000$. On average people walk $\frac{1}{16}$ of the way round, which costs $2.50$ each and $2{,}500$ together. Total $12{,}500$. With two bakeries it would be $5{,}000 + 5{,}000 = 10{,}000$. Two of the four bakeries are there to share customers and do little to shorten the walk.

**Example 2 (why you'd care): too many radio stations?** Steven Berry and Joel Waldfogel studied radio in 135 American cities. A new station pays the full cost of broadcasting, and most of its listeners come from other stations. From the point of view of stations and advertisers, they put the waste of free entry at 45 percent of the industry's revenue. Far fewer stations could have sold nearly the same number of ears.

Then comes the other half of the story. Listeners do not pay, so their pleasure in having more choice appears in no station's accounts. The authors asked how much that pleasure would have to be worth for the actual number of stations to be right. The answer: about three times what advertisers pay for the marginal listener. You may well think that it is.

So "too many" has two sides. Business stealing makes for too many firms. Pleasure that the seller cannot charge for makes for too few. Only numbers can tell you which wins.

## Watch out

- **You might think** two shops side by side must be a mistake. If prices do not matter much, or if shoppers come to compare (shoes, furniture), standing together makes sense.
- **You might think** the result "twice as many as it should be" is general. It belongs to the circle. In other models of taste, variety is worth more and entry can be too small.
- **You might think** Hotelling's middle is good for customers. Shops at one-quarter and three-quarters of the road would halve the average walk. Two newspapers in the center leave readers at both ends with a long way to go.

## One-liner

> Difference is what a firm sells to escape the price war, and a new firm's gain is mostly its neighbor's loss.

## Problems

**P1 (🟢)** Two ice-cream sellers stand at the ends of a beach 1 kilometer long, with 200 bathers spread evenly. Walking costs a bather 2 per kilometer, and an ice cream costs 1 to make. (a) Find the price and each seller's profit. (b) The town makes both sell from one kiosk in the middle, side by side. What happens to the price?

**P2 (🟡)** A town around a lake has $L = 900$, $t = 100$ and $F = 2{,}500$. (a) Find the number of shops with free entry, the margin and the best number. (b) The population grows to four times its size. Find the new number and margin. (c) Does the number of shops *per person* rise or fall?

**P3 (🔴, optional)** (a) On the circle, a shop charging $p$ next to rivals charging $\bar p$ sells $L\left(\frac1n + \frac{\bar p - p}{t}\right)$. Derive the price $c + \frac tn$. (b) Show that the average walk is $\frac{1}{4n}$, and derive $n_{\text{best}}$ by minimizing $nF + \frac{tL}{4n}$.

<details>
<summary>Solutions</summary>

**P1.** (a) $p = 1 + 2 = 3$. Each sells 100 and earns 200. (b) Now all bathers can compare at no cost. The price falls to 1. The walk is shorter for those in the middle and the sellers have lost everything, so they will not like the plan.

**P2.** (a) $\sqrt{\frac{100\times900}{2{,}500}} = \sqrt{36} = 6$. The margin is $\frac{100}{6} = 16.67$, and the best number is 3. (b) $\sqrt{144} = 12$ shops, margin $8.33$. (c) It falls by half: four times the people and twice the shops. Bigger shops with lower prices are what a large town gives you.

**P3.** (a) Maximize $(p - c)\left(\frac1n + \frac{\bar p - p}{t}\right)$: $\frac1n + \frac{\bar p - p}{t} - \frac{p - c}{t} = 0$. With $p = \bar p$: $p - c = \frac tn$. (b) Shops are $\frac1n$ apart, so the farthest customer walks $\frac{1}{2n}$ and the average one half of that. Then $F - \frac{tL}{4n^2} = 0$ gives $n = \frac12\sqrt{tL/F}$.

</details>

## Flashback

**From [3.1](03-01-price-competition-between-similar-products.md):** Brands have $q_1 = 50 - p_1 + 0.5p_2$ and the mirror image, with cost 10. Find the equilibrium price and quantity.

<details>
<summary>Solution</summary>

$p = \frac{50 + 10}{2 - 0.5} = 40$. Each sells $50 - 40 + 20 = 30$. Check: $\frac{30}{1} = 30 = 40 - 10$.

</details>

## Connections

- **Backward:** Hotelling's road is a way to *explain* the $d$ of [3.1](03-01-price-competition-between-similar-products.md): brands close together are close substitutes.
- **Forward:** [4.4](04-04-how-many-firms-fit.md) uses "four times the people, twice the shops" to learn about competition by counting plumbers.
- **Sideways:** Two parties and voters on a line give the median voter in [`political-economy` 2.1](../../political-economy/lessons/02-01-the-downsian-spatial-model.md). There are no prices in politics, so nothing pushes the parties apart.
