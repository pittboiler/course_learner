# Industrial Organization · Lesson 5.4: Make or buy

> ⏱ ~15 min · Module 5: Mergers and supply chains · Builds on: [5.3 Makers and sellers](05-03-makers-and-sellers.md), [`game-theory-refresher` 4.1](../../game-theory-refresher/lessons/04-01-bargaining.md) · Unlocks: [5.5 Shutting rivals out](05-05-shutting-rivals-out.md)

## Why this matters

A power company builds a plant right beside a coal mine, to save on trains. It is a good plan and costs a billion dollars. The day after it opens, the mine's owner calls: "About the price of coal." Where else will the plant go? The company should have seen this coming, and usually it does. So it does one of three things: it signs a contract for thirty years, or it buys the mine, or it builds somewhere else and pays for the trains. This is the best answer economists have to an odd question: why are there *firms* at all? If markets work so well, why is so much done inside organizations, by order?

## The idea

Ronald Coase asked that question in 1937. Using a market costs something. You have to find people, agree on a price, write it down and check. When this costs more than giving an order, you do the thing yourself.

The strongest case is when one side must invest first in something that is worth much less with anybody else. After that it is stuck, and the other side can ask for a new price. This is a [**hold-up**](../reference.md#hold-up). The damage is not that money changes hands. It is that a clever investor sees it coming and invests too little, or not at all.

A contract could prevent it, if it covered every case. But who can write down everything that may happen in thirty years?

## The formal version

A supplier invests $x$, which creates a value of $v(x)$, and only if the two deal with each other. Afterward they bargain, and each gets half of what is at stake ([`game-theory-refresher` 4.1](../../game-theory-refresher/lessons/04-01-bargaining.md)).

**Best for both together:** choose $x$ so that $v'(x) = 1$, one more unit of value for the last unit spent.

**What the supplier does:** it pays all of $x$ and gets half of $v$. So it stops where

$$\boxed{\ \tfrac12\,v'(x) = 1\ }$$

*In words:* whoever pays for the whole and gets half stops too early.

**What ownership does.** Now let the investor own the asset it needs (the mine, the machine, the brand). If talks fail, it can walk away and still make something of its investment, say half of $v(x)$. With that to fall back on, bargaining gives it $\frac12v + \frac12\cdot\frac12v = \frac34v$, and it invests until $\frac34v'(x) = 1$. More, but still not enough.

This is the idea of [Sanford Grossman, Oliver Hart and John Moore](../reference.md#property-rights-theory). Owning an asset means having the last word on it when the contract is silent. *In words:* give the asset to the side whose investment matters most.

**What a merger costs.** One owner solves the hold-up of the buyer and may create a new one. The old owner of the mine is now an employee. If a good idea earns them nothing, there will be fewer ideas. Firms stay as small as they do because of this.

## Picture

![Total value less investment, against investment. The peak is 100 at an investment of 100. If the investor owns the asset it invests 56 and the value is 93.75. If the two split the value in half, it invests 25 and the value is 75.](assets/05-04-fig1.svg)

## Worked examples

**Example 1: three ways to run it.** An investment of $x$ creates a value of $20\sqrt x$.

| Who gets what | Investment | Value | Value less investment |
|---|---|---|---|
| One owner for all | 100 | 200 | 100 |
| Investor owns the asset ($\frac34$) | 56.25 | 150 | 93.75 |
| Split in half | 25 | 100 | 75 |

Check the last row: $\frac12\times\frac{10}{\sqrt x} = 1$ gives $\sqrt x = 5$. The investor gets $50 - 25 = 25$ and the other side 50. The pair loses a quarter of what it could have made, though nobody cheated and nobody broke a contract.

Moving the ownership of the asset gets most of it back.

**Example 2 (why you'd care): coal.** Paul Joskow collected 277 contracts between American coal mines and power companies. The theory says: where the two are tied to each other, they will sign for longer. In the east there are many mines, many buyers, and railways and barges between them. If a deal goes sour you find another. Contracts there were shorter. In the west there were few mines and few railways, and contracts were longer. The longest were for plants built at the mouth of the mine, where neither side had anywhere else to go. These ran for a decade or more beyond an ordinary contract.

The famous story in this field is about General Motors, which bought Fisher Body, the maker of its car bodies, in 1926. In the textbooks Fisher held GM to ransom. Coase himself went back to the records and wrote in 2000 that it had not happened. The debate goes on. The coal contracts are better evidence: 277 of them, and not one good story.

## Watch out

- **You might think** the hold-up is a matter of dishonest people. Nobody lies in this lesson. The price is simply renegotiated when one side's options have gone.
- **You might think** a firm should own whatever it depends on. You depend on electricity. There are many sellers of it and none has you cornered. What matters is an investment that is worth less elsewhere.
- **You might think** the answer is a longer contract. A long contract with a fixed price turns into a trap of its own when the world changes. People then pay to escape it.

## One-liner

> Whoever must invest before the bargaining needs a promise or a title deed, because once the money is in the ground the price is open again.

## Problems

**P1 (🟢)** For each pair, say whether you expect a spot purchase, a long contract or one owner. (a) A bakery and its flour. (b) An aluminum smelter and the hydroelectric dam beside it. (c) A film studio and a rising star.

**P2 (🟡)** An investment of $x$ creates a value of $12\sqrt x$. (a) Find the best investment and the net value. (b) Find what a supplier invests if it gets half, and the net value. (c) A 20-year contract that gives the supplier all of the added value would cost 5 to write. Is it worth it?

**P3 (🔴, optional)** Both sides invest now. The supplier's investment creates $20\sqrt x$ and the buyer's $8\sqrt y$. Whoever owns the asset gets $\frac34$ of the return on its own investment, and the other side gets $\frac12$. (a) Find the total net value if the supplier owns the asset. (b) Find it if the buyer owns it. (c) Which is better, and what is the rule?

<details>
<summary>Solutions</summary>

**P1.** (a) Spot. Many sellers and nothing specific. (b) One owner or a contract for decades. A smelter cannot move and a dam has few other uses. (c) A contract for several films, signed early. The studio invests in the star's fame, and the star can take it elsewhere.

**P2.** (a) $\frac{6}{\sqrt x} = 1$, so $x = 36$, value 72, net 36. (b) $\frac{3}{\sqrt x} = 1$, so $x = 9$, value 36, net 27. (c) Yes: it brings 9 and costs 5.

**P3.** (a) Supplier: $\sqrt x = 7.5$, net $150 - 56.25 = 93.75$. Buyer: $\frac12\times\frac{4}{\sqrt y} = 1$, $y = 4$, net $16 - 4 = 12$. Total $105.75$. (b) Supplier: $x = 25$, net 75. Buyer: $\frac34\times\frac{4}{\sqrt y} = 1$, $y = 9$, net $24 - 9 = 15$. Total 90. (c) The supplier. Ownership should go to the side whose investment matters more.

</details>

## Flashback

**From [5.3](05-03-makers-and-sellers.md):** Demand is $Q = 60 - p$ and cost is zero. Compare prices with one owner and with a separate maker and shop.

<details>
<summary>Solution</summary>

One owner: $p = 30$. Separate: $w = 30$, $p = 45$, and only 15 units are sold and not 30.

</details>

## Connections

- **Backward:** In [5.3](05-03-makers-and-sellers.md) the trouble was in the price per unit, and a contract cured it. Here it is in what the contract cannot foresee.
- **Forward:** [5.5](05-05-shutting-rivals-out.md) asks what a merger between buyer and supplier does to everyone else.
- **Sideways:** A ruler who may seize what you build is the same problem with an army, in [`institutions-and-development` 1.3](../../institutions-and-development/lessons/01-03-the-commitment-problem.md).
