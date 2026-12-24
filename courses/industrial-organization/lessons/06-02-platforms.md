# Industrial Organization · Lesson 6.2: Platforms

> ⏱ ~15 min · Module 6: Networks, ideas and regulation · Builds on: [1.2 Selling several products](01-02-selling-several-products.md), [6.1 Network effects](06-01-network-effects.md) · Unlocks: [6.5 When one firm is cheapest](06-05-when-one-firm-is-cheapest.md)

## Why this matters

You pay nothing for a search engine, nothing to browse a dating site and less than nothing for your credit card, which gives you money back. A shopkeeper pays 2 percent on each sale made with that card. Is the search engine a gift and the card fee robbery? Neither price means anything alone. A firm that brings two groups together sets *two* prices, and it uses one to pay for the other. Judge one by itself and you will get it wrong. In 2018 the Supreme Court of the United States said so as well, in a case about American Express, by five votes to four.

## The idea

A nightclub owner needs men and women, a newspaper needs readers and advertisers, a card needs shoppers and shops. Each group comes for the other. So the question is not only "how much to charge" but "whom".

Charge the group that wants the other one more. Readers do not come for the advertisements. Advertisers come for the readers. So readers get the paper cheaply and advertisers pay. Each reader who comes is worth something beyond the price of the paper, and the owner is ready to pay for that with a lower price, or a zero price, or a present.

You have seen this before. Cheap cinema tickets sell popcorn ([1.2](01-02-selling-several-products.md)). The new thing is that here the two goods are sold to *different people*, and nobody takes account of what they do to the other side, except the platform.

## The formal version

A [**platform**](../reference.md#platform) serves readers and advertisers. Readers: $n_R = a - p_R$. Advertisers: $n_S = d + g\,n_R - p_S$, so each extra reader raises what every advertiser will pay by $g$. Costs are zero. The best price for readers satisfies

$$\boxed{\ p_R = \underbrace{\frac{n_R}{-\,\partial n_R/\partial p_R}}_{\text{as if alone}} \;-\; \underbrace{g\,n_S}_{\substack{\text{what one more reader}\\ \text{is worth to the other side}}}\ }$$

*In words:* start with the ordinary markup and take off what the reader brings in from the advertisers. If that is large, the price is zero or below.

**What follows.**

- A price below cost on one side is not by itself predation. It is there in the long run and for a monopolist too.
- A high price on the other side is not by itself proof of monopoly.
- More competition can move the *balance* between the sides, and make one side pay more.
- To judge a rule, count what it does to both sides.

**Where users go.** People often use only one platform on their side (one phone) and the other side must be on all of them (app makers write for both). The side that stays put is fought over. The other side has no choice and pays. This is called a [competitive bottleneck](../reference.md#competitive-bottleneck).

## Picture

![Prices to readers and advertisers against how much advertisers want the space. Readers pay 10 when it is 30, nothing when it is 60, and are paid when it is higher. Advertisers pay 40 and 60.](assets/06-02-fig1.svg)

## Worked examples

**Example 1: a newspaper.** Let $n_R = 60 - p_R$ and $n_S = 30 + n_R - p_S$.

*Two separate offices.* The readers' office sees demand of $60 - p_R$ and charges 30, for 30 readers. The advertising office then faces $60 - p_S$ and charges 30, for 30 pages. Total $900 + 900 = 1{,}800$.

*One owner who sees both.* The best is $p_R = 10$ with 50 readers and $p_S = 40$ with 40 pages. Check the box: $50 - 1\times40 = 10$. Profit is $500 + 1{,}600 = 2{,}100$.

*Advertisers become keener.* Replace 30 by 60. Then 60 readers and 60 pages: $60 - 60 = 0$. The paper is free. Nobody decided to be generous. It is what the box says.

**Example 2 (why you'd care): who pays for your cash back?** A card costs the shop 2 percent and gives the shopper 1 percent back. Shops usually charge the same price however you pay. Say that a basket costs the shop 100, that margins are thin and that three quarters of the baskets are paid by card. The shop has to charge about $1.5$ percent more, *to everyone*.

- The card user pays $101.50$ and gets about 1 back: about $100.50$ in all.
- The person with cash pays $101.50$ and gets nothing.

So each time you use the card, the group as a whole pays a little more. But if you alone went back to cash, you would only lose your 1 percent. Everybody holds a card for a good reason, and people without one pay for it. On the average they are poorer.

Governments have stepped in. Since 2015 the European Union has capped the fee between the banks at $0.2$ percent for debit cards and $0.3$ percent for credit cards. Fees fell, and so did rewards. As the box predicts, you cannot push down one price and leave the other where it was.

## Watch out

- **You might think** "if you are not paying, you are the product". It is half right. You are one side. You also get something for it. The question is whether you get enough, and with no rival platform around you may not.
- **You might think** a platform is any firm with two kinds of customer. A supermarket buys the milk and sells it. A platform lets the two sides deal with *each other*, and each cares how many of the other there are.
- **You might think** the side that pays nothing cannot be harmed. It can be paid in worse quality: more advertisements, less privacy, longer waits.

## One-liner

> A platform sells each side to the other, so read its two prices together, and look for the side that cannot leave.

## Problems

**P1 (🟢)** A dating site has costs of zero. Women join as $n_W = 50 - p_W$. Men join as $n_M = 20 + n_W - p_M$. The best prices turn out to give 40 women and 30 men. (a) Find both prices. (b) Check the box. (c) Find the profit.

**P2 (🟡)** A food app charges restaurants 25 percent of each order and gives diners free delivery. (a) A city caps the charge at 15 percent. What do you expect for diners? (b) Restaurants put higher prices on the app than in the dining room. The app's contract forbids it. Why does the app want this rule, and who is hurt by it? (c) Diners use one app and restaurants are on all three in town. Which side will pay more?

**P3 (🔴, optional)** (a) Derive the box from the profit $p_R n_R + p_S n_S$. (Hold $n_S$ fixed: when one more reader joins, $p_S$ can rise by $g$ for every advertiser.) (b) In Example 1 with general $a$ and $d$ and $g = 1$, show that $n_R = \frac{2a + d}{3}$ and $p_R = \frac{a - d}{3}$. (c) When is the paper free?

<details>
<summary>Solutions</summary>

**P1.** (a) $p_W = 50 - 40 = 10$ and $p_M = 20 + 40 - 30 = 30$. (b) $40 - 30 = 10$. (c) $400 + 900 = 1{,}300$.

**P2.** (a) Delivery fees or higher service charges for diners, since a diner now brings in less from the other side. Fewer orders may follow. (b) If a dish costs the same everywhere, the diner has no reason to order directly, and the app's fee is hidden in all prices. People who eat in the dining room pay for the app too. (c) Restaurants. Each app is the only way to its own diners.

**P3.** (a) One more reader needs a price cut that costs $n_R\big/\left(-\frac{\partial n_R}{\partial p_R}\right)$ on the others, brings in $p_R$, and lets the platform charge $g$ more to each of $n_S$ advertisers. At the best price $p_R + g\,n_S = n_R\big/\left(-\frac{\partial n_R}{\partial p_R}\right)$. (b) $a - n_R = n_R - n_S$ gives $n_S = 2n_R - a$. For advertisers, $p_S = n_S$, so $d + n_R - n_S = n_S$ and $n_S = \frac{d + n_R}{2}$. Together $n_R = \frac{2a + d}{3}$, and $p_R = a - n_R = \frac{a - d}{3}$. (c) When $d = a$. Above that, readers are paid.

</details>

## Flashback

**From [6.1](06-01-network-effects.md):** In the network model the price is $0.24$. Find the critical mass and the full size. What happens to a network that starts at 30 percent?

<details>
<summary>Solution</summary>

$n(1 - n) = 0.24$: $0.4$ and $0.6$. At 30 percent the last member values it at $0.21 < 0.24$, and it shrinks to nothing.

</details>

## Connections

- **Backward:** The box is that of [1.2](01-02-selling-several-products.md) with a cross-effect between groups. The network effect of [6.1](06-01-network-effects.md) now runs from one side to the other.
- **Forward:** [6.5](06-05-when-one-firm-is-cheapest.md) regulates a single price. A rule for a platform has to reckon with two.
- **Sideways:** [`grad-game-theory` 6.3](../../grad-game-theory/lessons/06-03-stable-matching-market-design.md) designs markets that match two sides when no prices are allowed.
