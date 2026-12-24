# Industrial Organization · Lesson 6.1: Network effects

> ⏱ ~15 min · Module 6: Networks, ideas and regulation · Builds on: [3.5 Locked-in customers](03-05-locked-in-customers.md), [4.5 Moves that keep rivals out](04-05-moves-that-keep-rivals-out.md) · Unlocks: [6.2 Platforms](06-02-platforms.md)

## Why this matters

One telephone is useless. Two are worth something. A billion are worth a great deal, and each new owner makes the others' phones a little better without being paid for it. This simple fact makes some markets behave strangely. A product can be good and cheap and fail. A worse one can win and stay for decades. One firm takes nearly everything. When you hear "winner takes all", this lesson is the reason, and it also shows when the phrase is wrong.

## The idea

You join a messaging app because your friends are on it. They are there because you are. So the demand for the app depends on how many people *expect* others to join.

Such a market has two calm places and one tightrope between them. If nobody is there, nobody comes. If many are there, many stay. In between is a tipping point. Below it the app shrinks, because those who joined are disappointed and leave. Above it, it grows by itself.

For the firm this means that the hard part is the beginning. It must get over the hump, with gifts, with a school or a town at a time, or with borrowed users. After that, the hard part is somebody else's.

## The formal version

People differ in how much they care about being connected: $\theta$ (theta) is spread evenly from 0 to 1. If a share $n$ has joined, membership is worth $\theta\,n$. At price $p$, those with $\theta\,n \ge p$ join. The last to join has $\theta = 1 - n$, so

$$\boxed{\ p = n\,(1 - n)\ }$$

This is a [**network effect**](../reference.md#network-effect). *In words:* the price that the last member will pay first *rises* with size, because the network gets better, and then falls, because the people left care less.

For a price between 0 and $\frac14$ there are three outcomes that fit together with what people expect: $n = 0$, a small $n$ and a large $n$. The small one is the [**critical mass**](../reference.md#critical-mass).

**Two networks.** If they cannot talk to each other, each user prefers the larger, and the market tips to one. If they can, and this is called [**interoperability**](../reference.md#interoperability), a user gets the whole network whichever firm they choose. Then the firms compete on price and quality again.

**Who wants to connect?** A small network always does. A large one often refuses, since its size is its advantage.

**When it does not tip.** If people easily use two at once (drivers with two ride apps), if the network is local (a town's dating app), or if tastes differ a lot.

## Picture

![The price that the last member will pay, against network size, a hump with its top at 0.25. A price of 0.16 crosses it at 0.20, the critical mass, and at 0.80, the full size.](assets/06-01-fig1.svg)

## Worked examples

**Example 1: getting over the hump.** At a price of $0.16$ we need $n(1 - n) = 0.16$, so $n = 0.2$ or $n = 0.8$.

With 15 percent on board, the last member values the network at $0.85\times0.15 = 0.128 < 0.16$. People leave, and it dies. With 25 percent, $0.75\times0.25 = 0.1875 > 0.16$. People come, and it grows to 80 percent.

A lower price brings the hump down. At $0.09$ the critical mass is only $0.10$. That is why networks start free. The best price once established is quite different: $p\,n = n^2(1 - n)$ is largest at $n = \frac23$, a price of $0.22$.

**Example 2 (why you'd care): why you still use the old app.** App B is better than app A: each contact on it is worth $1.5$ to you, against 1 on A. All your friends are on A. If a share $x$ of them moves, you should follow when $1.5x > 1 - x$, so when $x > 0.4$.

Everyone would gain if everyone moved. Nobody gains by moving first. So all stay. It is nobody's mistake. Each has made the best choice, given the others.

What could break it? A group that decides together, such as a school class or a firm. An app that sends messages to A's users as well: then moving costs you nothing. That is what interoperability does, and since 2024 European law has required the largest messaging services to open to smaller ones that ask. Notice who has to be forced.

**A dispute worth knowing.** The keyboard layout QWERTY is the standard story of a bad standard that won and stayed. Critics went back to the trials and found the evidence for the rival's superiority poor ([`institutions-and-development` 6.4](../../institutions-and-development/lessons/06-04-path-dependence-and-critical-junctures.md)). The logic of tipping is sound. Whether a *particular* winner is inferior must be shown case by case.

## Watch out

- **You might think** any popular product has network effects. Many people buy the same bread, and it does not taste better for that. Ask: would I pay more if others used it?
- **You might think** the winner is safe forever. Social networks that seemed unbeatable have emptied within a few years. What builds a network fast also takes it down fast.
- **You might think** one network is always bad. If connection is the value, one big network may be best for users. The trouble is then what it charges. Making it share the network with rivals can give you both.

## One-liner

> When the product is the other people, the first thousand customers cost a fortune, the next million come free, and nobody can leave alone.

## Problems

**P1 (🟢)** In the model, the price is $0.21$. (a) Find the critical mass and the full size. (b) The network has 35 percent of people. What happens? (c) What is the highest price at which any network can survive?

**P2 (🟡)** In Example 2, B is worth $z$ per contact and not $1.5$. (a) What share of your friends must move before you do? (b) You can use both apps at a nuisance cost of $0.1$ (all your contacts together are worth 1 on A). A share $x$ of friends is on B only and the rest on A only. When would you add B with $z = 1.5$? (c) What does this say about the power of A?

**P3 (🔴, optional)** (a) Show that the revenue $n^2(1 - n)$ is largest at $n = \frac23$. (b) The owner cares about society, and running the network costs nothing. What price and size are best? (c) Compare the two and explain why the usual monopoly loss is *larger* here than the triangle suggests.

<details>
<summary>Solutions</summary>

**P1.** (a) $n(1 - n) = 0.21$: $0.3$ and $0.7$. (b) It is above $0.3$, so it grows to 70 percent. (c) $\frac14$, at $n = \frac12$.

**P2.** (a) $zx > 1 - x$, so $x > \frac{1}{1 + z}$. (b) When $1.5x > 0.1$, so $x > 0.067$. (c) If people can use both, the hump almost disappears. This is why a leader fights the use of two apps harder than it fights a rival's quality.

**P3.** (a) $2n - 3n^2 = 0$. (b) Price zero and everyone in, $n = 1$. (c) The firm keeps out a third of the people. They lose the network, and the two thirds inside also lose the value of being connected to them. That second loss is in no demand curve drawn for a fixed size.

</details>

## Flashback

**From [5.5](05-05-shutting-rivals-out.md):** Six buyers. A rival earns 20 from each free buyer and has a fixed cost of 70. How many buyers must be signed to keep it out? Each loses 12 by signing, and the monopolist earns 9 per buyer. Is it worth it?

<details>
<summary>Solution</summary>

The rival needs $3.5$, so 4 free buyers. Sign 3, at a cost of 36. The gain is $6\times9 = 54$. Yes.

</details>

## Connections

- **Backward:** Here customers are locked in by each other. In [3.5](03-05-locked-in-customers.md) each was locked in alone.
- **Forward:** [6.2](06-02-platforms.md) has two kinds of user, each of whom comes for the other.
- **Sideways:** Several outcomes that each fit with what everybody expects make a coordination game, as in [`game-theory-refresher` 1.2](../../game-theory-refresher/lessons/01-02-nash-equilibrium.md).
