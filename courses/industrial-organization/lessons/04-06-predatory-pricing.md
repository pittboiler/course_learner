# Industrial Organization · Lesson 4.6: Predatory pricing

> ⏱ ~15 min · Module 4: Collusion and entry · Builds on: [4.5 Moves that keep rivals out](04-05-moves-that-keep-rivals-out.md) · Unlocks: [5.5 Shutting rivals out](05-05-shutting-rivals-out.md)

## Why this matters

A small firm starts to sell cheap generic cigarettes. A giant answers with a cheap brand of its own and gives such large discounts that it sells at a loss. The small firm goes to court almost at once. For a year and a half the two bleed, and then the small firm raises its prices. Its claim is **predatory pricing**: the giant lost money on purpose to teach it a lesson. In 1993 the case, *Brooke Group*, reached the Supreme Court of the United States. The small firm lost. Since then almost nobody has won such a case. This lesson is about why judges are so doubtful, and whether they are right.

## The idea

A low price is what competition is for. So a law against low prices is a dangerous thing. Every firm that loses customers will say that the winner's price is "unfair".

How do we tell a fight from a crime? Treat predation as an investment. First the predator pays: it sells below cost, perhaps for years. Then, if the victim leaves, it collects: it raises the price and enjoys the monopoly. The second part is what makes it worth doing, and the second part is what harms buyers. If there is no way to collect later, the buyers got cheap goods and that is all.

And collecting is not easy. The moment that the price goes up, there is room for somebody new.

## The formal version

Let the predator lose $\ell$ a year for $T$ years, and then gain $g$ a year for as long as nobody enters. With an interest rate $r$, and each year a chance $h$ that a new rival ends the party, the investment pays if

$$\boxed{\ \underbrace{\sum_{t=0}^{T-1}\frac{\ell}{(1+r)^t}}_{\text{cost of the war}} \;<\; \underbrace{\frac{g}{(1+r)^T}\cdot\frac{1 + r}{r + h}}_{\text{value of the peace}}\ }$$

The second part is called [**recoupment**](../reference.md#recoupment). *In words:* add up what the price war costs, and compare it with what the monopoly will bring until the next rival comes.

**The rule in court.** Under *Brooke Group* a plaintiff in the United States must show two things:

1. the price was below a proper measure of the seller's cost, in practice often average variable cost;
2. the seller had a dangerous chance of recouping its losses.

**Why doubters doubt.** The large firm loses *more* than the small one, because it sells more. With 80 percent of the market it loses four times as much on every day of the war. The victim can shut its plant for a while and wait. And a rich backer, who can do the sum above, should be willing to lend to the victim.

**When it can work all the same.** If the victim cannot borrow. If the price war persuades *other* rivals, in other towns, that this market is not worth entering ([reputation](../reference.md#predation-for-reputation)). If the victim can be bought cheaply afterward.

## Picture

![Running total of a predator's profit. Two years at a loss of 8 million bring it to minus 15. With no new rival it turns positive in year 6. If a rival enters in year 5, it stays at minus 4.](assets/04-06-fig1.svg)

## Worked examples

**Example 1: is it a good investment?** A firm loses 8 million a year for two years and then gains 5 million a year. Interest is 10 percent.

The war costs $8 + \frac{8}{1.1} = 15.27$. With no new rival ever, the peace is worth $\frac{5}{1.21}\times\frac{1.1}{0.1} = 45.45$. A splendid deal.

With a new rival in year 5, the peace lasts for years 2, 3 and 4 and is worth $\frac{5}{1.1^2} + \frac{5}{1.1^3} + \frac{5}{1.1^4} = 11.30$. A loss of 4 million.

In general the peace is worth $\frac{5}{1.21}\times\frac{1.1}{0.1 + h}$. It covers the war as long as $h$ is below $0.198$. So the question for the court is quite precise: *is the chance that somebody else enters, in any year, more or less than one in five?* If there are no barriers to entry, predation is a waste of money, and we should expect a low price to have another purpose.

**Example 2 (why you'd care): back to the cigarettes.** Why did the small firm lose? The Court accepted that the giant had sold below cost for a time, and even that it had meant harm. But it did not have a monopoly to collect from. It had about 12 percent of the market. It could recoup only if all six big cigarette makers raised the price of generics *together*, without an agreement. The Court thought that such silent cooperation was too uncertain to count on ([4.2](04-02-secret-cuts-and-price-wars.md)).

You may disagree. Cigarettes were a small club with a long habit of raising prices together. This is what makes the case instructive. The law's second test asks a question about tacit collusion, which economists find hard, and gives it to a jury.

## Watch out

- **You might think** a price below cost is proof. New firms sell below cost while they learn, shops do it to bring you in ([1.2](01-02-selling-several-products.md)), and networks do it to grow ([6.1](06-01-network-effects.md)).
- **You might think** a price *above* cost is always safe for competition. A low-cost giant can drive out a small rival with a price that still covers its own cost. In the United States this is legal. Many economists would keep it so, since a rule against it would punish the efficient.
- **You might think** "nobody wins these cases, so it never happens". If the test is nearly impossible to pass, you learn nothing from the number who pass it.

## One-liner

> Predation is a bet that losses today will buy a monopoly tomorrow, so before you call it a crime ask who would take the other side of the bet.

## Problems

**P1 (🟢)** A bus company with 75 percent of a route's passengers cuts its fare so that each passenger costs it 1 more than the fare. Its rival, with 25 percent, has the same cost and matches. There are $2{,}000$ passengers a day. (a) How much does each lose per day? (b) Which will tire first, if both can borrow at the same rate?

**P2 (🟡)** A firm loses 6 million now and 6 million next year. After that it would gain 3 million a year. Interest is 10 percent. (a) What does the war cost in today's money? (b) What is the peace worth if no one ever enters? (c) What is the highest yearly chance of entry at which the plan still pays?

**P3 (🔴, optional)** A chain has shops in 20 towns, with one possible rival in each. The rivals decide one after another. A price war costs the chain 1 in the town where it is fought. Keeping a rival out is worth $0.5$. (a) Would the chain fight if there were only one town? (b) How many towns must a fight in the first town save to be worth it? (c) If everyone can reason backward from town 20, what do they conclude? What must be added for the reputation to work?

<details>
<summary>Solutions</summary>

**P1.** (a) $1{,}500$ and 500. (b) The large one pays three times as much for the same war. With equal access to credit it has less reason to go on, unless the prize is much larger for it.

**P2.** (a) $6 + \frac{6}{1.1} = 11.45$. (b) $\frac{3}{1.21}\times\frac{1.1}{0.1} = 27.27$. (c) $\frac{3}{1.21}\times\frac{1.1}{0.1 + h} = 11.45$ gives $0.1 + h = 0.238$, so $h = 0.138$, about 14 percent.

**P3.** (a) No: it pays 1 to save $0.5$. (b) More than two. (c) In town 20 there is no one left to impress, so the chain will not fight. Then a fight in town 19 impresses nobody, and so on back to town 1. The threat unravels. It works if the rivals think there is even a small chance that this chain *likes* to fight, or has costs so low that fighting is no loss. Then the early towns are worth a war, to keep that belief alive.

</details>

## Flashback

**From [4.5](04-05-moves-that-keep-rivals-out.md):** In the capacity model a rival's fixed cost is 225. Find $K_d$, the price and the first firm's profit. Does it deter?

<details>
<summary>Solution</summary>

$90 - 30 = 60$, price 40, profit $30\times60 = 1{,}800 > 1{,}012.50$. It deters.

</details>

## Connections

- **Backward:** [4.5](04-05-moves-that-keep-rivals-out.md) kept rivals out before they came and at a profit. Here the rival is already in and the firm pays to remove it.
- **Forward:** [5.5](05-05-shutting-rivals-out.md) looks at contracts that shut rivals out with no loss at all.
- **Sideways:** A threat that unravels from the last town back is a finite repeated game, as in [`grad-game-theory` 3.3](../../grad-game-theory/lessons/03-03-repeated-games-finite-infinite.md). [`conflict-and-bargaining` 3.3](../../conflict-and-bargaining/lessons/03-03-holding-out-against-an-unknown-opponent.md) works out the small doubt that saves it, and [`conflict-and-bargaining` 3.2](../../conflict-and-bargaining/lessons/03-02-the-war-of-attrition.md) the slow war between two bleeding sides.
