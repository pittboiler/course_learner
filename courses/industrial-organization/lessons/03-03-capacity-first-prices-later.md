# Industrial Organization · Lesson 3.3: Capacity first, prices later

> ⏱ ~15 min · Module 3: Rivalry · Builds on: [3.1 Price competition between similar products](03-01-price-competition-between-similar-products.md), [`micro-refresher` 4.3](../../micro-refresher/lessons/04-03-oligopoly.md) · Unlocks: [4.1 When a cartel holds](04-01-when-a-cartel-holds.md), [4.5 Moves that keep rivals out](04-05-moves-that-keep-rivals-out.md)

## Why this matters

In the summer of 1999, California spent about 2 billion dollars on wholesale electricity. In the summer of 2000 it spent 9 billion. Fuel had become dearer and the weather was hot. But when three economists took the bill apart, they put 59 percent of the increase down to market power. Nobody had a monopoly. What the sellers had was a market where the plants were full. A rival whose plant is full cannot take your customers, whatever price you ask. This lesson is about what happens when output has a ceiling, and why firms are so careful about how much they build.

## The idea

[`micro-refresher` 4.3](../../micro-refresher/lessons/04-03-oligopoly.md) left you with two answers. If firms choose quantities, two firms make a profit. If they choose prices, they make none. Which is right?

Think of two hotels. Cutting the price wins guests only while you have rooms. If both hotels are small and full, there is no point in a price cut, since you cannot serve anyone else. So the fierce price war never starts. And the owners knew this when they decided how many rooms to build.

So the two models are not rivals. They describe two stages. First firms build, and that is a choice of *quantity*. Then they compete on price, within what they built. Seen from the beginning, the game looks like Cournot.

## The formal version

Demand is $P = A - Q$. In stage 1 each firm builds capacity $K_i$ at a cost $k$ per unit. In stage 2 they set prices, and producing costs nothing up to capacity.

**Stage 2.** If the capacities are small, both charge the price that sells everything, $P = A - K_1 - K_2$. Would one of them charge more? It would keep only the customers whom the other cannot serve, $A - K - p$ with equal capacities. The best such price is $\frac{A - K}{2}$, and it is no improvement as long as

$$A - 2K \ge \frac{A - K}{2} \iff K \le \frac A3.$$

A lower price does not help either, because the firm is already selling all it has. (This assumes that the cheaper rooms go to those who value them most. If they go to people at random, a dear hotel keeps more customers, and the result no longer holds.)

**Stage 1.** Knowing this, each firm picks $K_i$ to maximize $(A - K_1 - K_2 - k)K_i$. That is the Cournot problem, so

$$\boxed{\ K_i = \frac{A - k}{3}\ }$$

*In words:* if building comes first, price competition ends at the Cournot price. This is the [**Kreps–Scheinkman result**](../reference.md#kreps-scheinkman) of 1983.

**Two kinds of rivalry.** If I build more, your best reply is to build less. Such choices are [**strategic substitutes**](../reference.md#strategic-substitutes). If I raise my price, your best reply is to raise yours: strategic complements, as in [3.1](03-01-price-competition-between-similar-products.md). The difference decides whether it pays to look tough, and [4.5](04-05-moves-that-keep-rivals-out.md) is built on it.

**When capacity is large but not huge.** If $K > \frac A3$, no pair of steady prices works. Undercutting pays when prices are high, and leaving the crowd to the rival pays when prices are low. Prices move about. F. Y. Edgeworth pointed this out in 1897.

## Picture

![Best capacities of two firms, sloping down and crossing at 30 each with a price of 40. On the line where price equals cost, 45 each, neither makes a profit.](assets/03-03-fig1.svg)

## Worked examples

**Example 1: two hotels.** Demand is $P = 100 - Q$ rooms, and a room costs 10 a night to build and keep. Each owner builds $\frac{90}{3} = 30$. The price is 40 and each earns $30\times30 = 900$.

*Check stage 2.* A hotel that asked more than 40 would face the demand $70 - p$ left over by the other, and its best price there is 35, below 40. So it stays at 40.

*What if both had built 40?* The price that fills all rooms is 20, and each would take in 800. But one hotel could ask 30, rent 30 of its rooms and take in 900. So 20 does not hold. Prices will jump around, and both owners will regret the building.

**Example 2 (why you'd care): the plant that was switched off.** A firm has five power plants of 100 units each. Running costs 30 per unit. With all five on, the price is 40 and the firm earns $500\times10 = 5{,}000$ an hour. It shuts one "for repairs". Other plants are full, demand hardly falls, and the price goes to 60. The firm now earns $400\times30 = 12{,}000$.

Note what made this possible. The firm is not a monopolist. Its rivals are at their ceilings, and buyers do not see the hourly price, so they do not respond. On a cool day, with idle plants all around, the same trick would lose money. That is the pattern the study found in California: the gap above competitive prices was concentrated in the summer months, when demand was high. Severin Borenstein, James Bushnell and Frank Wolak took apart the rise from $2.04$ to $8.98$ billion dollars. Higher costs explained 21 percent, the normal earnings of cheap plants when prices are high explained 20 percent, and market power explained 59 percent.

## Watch out

- **You might think** the model with quantities is unrealistic because firms post prices. Ask what is hard to change. If building takes years and prices change daily, the quantity is the real decision.
- **You might think** spare capacity is good news for a firm. It tempts everyone to cut prices. Hence the talk of "capacity discipline" by airline managers. It is legal to build little. It is not legal to agree on it.
- **You might think** a shortage of supply during a crisis is proof of withholding. Plants do break down. The question is whether the plants that were off would have made money at the going price.

## One-liner

> Firms fight with prices but they decide the war with cement: once capacity is built small, there is nothing to win by cutting.

## Problems

**P1 (🟢)** Demand is $P = 130 - Q$ and capacity costs 10 per unit. (a) Find the capacities, the price and the profit of each of two firms. (b) Check that neither wants to raise its price in stage 2.

**P2 (🟡)** For each industry, say whether competition is closer to choosing quantities or to choosing prices, and why. (a) Cruise ships. (b) Downloadable software. (c) Two moving companies that can rent extra vans by the day.

**P3 (🔴, optional)** (a) Show that the capacities in the box always satisfy $K \le \frac A3$, so that the stage-2 prices do hold. (b) A flood destroys a third of both hotels in Example 1, so each has 20 rooms. Find the price and the income of each hotel. (c) Their *profit* rose. Why did they not build 20 in the first place?

<details>
<summary>Solutions</summary>

**P1.** (a) $K = \frac{120}{3} = 40$, $P = 50$, profit $40\times40 = 1{,}600$. (b) The best price on the leftover demand $130 - 40 - p$ is 45, below 50.

**P2.** (a) Quantities. Ships take years to build, and then they are filled at whatever price does it. (b) Prices. One more copy can be served at once at no cost. Differences between products have to do the work here. (c) Prices, since capacity can be added in a day.

**P3.** (a) $\frac{A - k}{3} \le \frac A3$ since $k \ge 0$. (b) $P = 60$, income $20\times60 = 1{,}200$ each, against $30\times40 = 1{,}200$ before. It is exactly the same here, while the upkeep of 10 rooms is saved, so the *profit* rises from 900 to $1{,}000$. (c) At 20 rooms each, one owner alone would gain by adding rooms: with the other at 20, the best is $\frac{90 - 20}{2} = 35$. Each expected the other to give in to this.

</details>

## Flashback

**From [3.2](03-02-location-and-variety.md):** Around a lake live 400 people, with $t = 50$ and $F = 800$. Find the number of shops with free entry, the margin, and the number that would be best.

<details>
<summary>Solution</summary>

$\sqrt{\frac{50\times400}{800}} = 5$ shops, margin 10. The best number is $2.5$, and 3 does slightly better than 2.

</details>

## Connections

- **Backward:** [3.1](03-01-price-competition-between-similar-products.md) escaped the price war through differences between products, and this lesson through limits on output.
- **Forward:** P3 is a cartel that did not hold. [4.1](04-01-when-a-cartel-holds.md) asks when it would. [4.5](04-05-moves-that-keep-rivals-out.md) uses capacity as a threat.
- **Sideways:** [`game-theory-refresher` 2.2](../../game-theory-refresher/lessons/02-02-subgame-perfection-commitment.md) solves games backward in the same way. [`international-economics` 3.5](../../international-economics/lessons/03-05-industrial-policy.md) asks whether a government should pay a firm to build more, so that foreign rivals build less.
