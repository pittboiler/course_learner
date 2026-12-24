# Industrial Organization · Lesson 4.1: When a cartel holds

> ⏱ ~15 min · Module 4: Collusion and entry · Builds on: [3.3 Capacity first, prices later](03-03-capacity-first-prices-later.md), [`game-theory-refresher` 2.3](../../game-theory-refresher/lessons/02-03-repeated-games-folk-theorem.md) · Unlocks: [4.2 Secret cuts and price wars](04-02-secret-cuts-and-price-wars.md), [5.1 What a merger does](05-01-what-a-merger-does.md)

## Why this matters

Every cartel has the same weak point: each member would earn more by cheating. Yet cartels in vitamins, cement and air freight lasted for years, while others fell apart in weeks. You know from [`game-theory-refresher` 2.3](../../game-theory-refresher/lessons/02-03-repeated-games-folk-theorem.md) that repeated dealing can hold a bargain together. This lesson turns that idea into a checklist. Given an industry, should you expect its firms to collude? Regulators ask the same question each time two firms want to merge, because fewer firms can keep a promise that more firms could not.

## The idea

A member who cuts its price today gets a feast: nearly the whole market, until the others notice. Then the deal is off and there is a famine. It stays honest if the famine is worse than the feast is good.

So look at two things. **How big is the feast?** With two firms, cheating turns half of the market into all of it. With ten, it turns a tenth into all of it. More firms, more temptation. **How soon and how sure is the famine?** If prices are posted on the street, you are caught by noon. If deals are secret and signed for three years, you can feast for a long time. Everything on the checklist works through one of the two.

## The formal version

Let $n$ equal firms with the same cost share a profit of $\pi$ in each period. A firm that undercuts takes all of $\pi$ once, and after that nobody earns anything. A sum received one period later is worth $\delta$ (delta) of the same sum today. Staying honest is best if

$$\frac{\pi}{n}\cdot\frac{1}{1 - \delta} \ge \pi \iff \boxed{\ \delta \ge 1 - \frac1n\ }$$

This is the [**critical discount factor**](../reference.md#critical-discount-factor). *In words:* the more firms share the profit, the more patient each must be.

**What goes into $\delta$.** It is not only the interest rate. Let a period be the time until a cheat is found, let the interest rate per period be $r$, and let the market's profit grow by a fraction $g$ per period. Then

$$\delta = \frac{1 + g}{1 + r}.$$

*In words:* slow detection and shrinking markets both make firms act impatiently, however calm the managers are.

**The checklist.**

| Helps collusion | Hurts collusion |
|---|---|
| Few firms | Many firms, easy entry |
| Prices everyone can see | Secret discounts |
| Many small orders | A few huge orders |
| Growing or steady demand | A dying market |
| Similar products and costs | One firm with much lower cost |
| Firms that meet in many markets | Firms that meet in one |

## Picture

![Patience needed against the number of firms, rising from 0.5 for two firms to 0.9 for ten. A line at 0.91 marks a cheat found after one year at 10 percent interest, and a line at 0.75 one found after three years.](assets/04-01-fig1.svg)

## Worked examples

**Example 1: how long until you are caught?** Five firms share a market. Interest is 10 percent a year. They need $\delta \ge 0.8$.

If prices show within a year, $\delta = \frac{1}{1.1} = 0.91$. The deal holds. If discounts are hidden in three-year contracts, $\delta = \frac{1}{1.1^3} = 0.75$. It fails. With *four* firms the need is exactly $0.75$ and it just holds.

So a merger from five firms to four can matter a great deal in this market, even if the merged firm would be small. This is called a [coordinated effect](../reference.md#coordinated-effects), and [5.1](05-01-what-a-merger-does.md) comes back to it.

**Example 2 (why you'd care): the dam.** Four cement firms share a monthly profit of 100, so each gets 25. With $\delta = 0.95$ per month, the future is worth $25\times\frac{0.95}{0.05} = 475$ to each. Cheating in a normal month gains 75. No one is tempted.

Then the government orders cement for a dam, and that month the market is worth $1{,}000$. The gain from undercutting is now $750 > 475$. Everyone can see this, and the deal cannot hold at the full price. What can hold is a month's profit of at most $\frac{475}{0.75} = 633$. The cartel must *lower* its price for the big order, to make it less tempting.

This is why governments are told to buy in a few big lots and not in many small ones. A big order is a cartel's worst moment.

## Watch out

- **You might think** collusion needs a meeting in a hotel room. The formula has no meeting in it. Firms may get there by watching each other. The law treats the two cases differently ([4.3](04-03-catching-a-cartel.md)).
- **You might think** the condition tells you that firms *will* collude. It says that they *could*. The same patient firms could also go on competing for ever.
- **You might think** harsh competition hurts cartels. The fear of it is what holds them together. If the famine after a break-up were mild, cheating would be cheap.

## One-liner

> A cartel holds when cheating wins little, shows quickly and costs a future worth having.

## Problems

**P1 (🟢)** Three firms sell the same product, and a cheat is found after a period with $\delta = 0.6$. (a) Can they collude? (b) Two of them merge. Can the remaining firms collude? (c) What does this say about judging a merger by its size alone?

**P2 (🟡)** Interest is 10 percent a year and cheating is noticed after a year. (a) A market shrinks by 20 percent a year. What is $\delta$, and what is the largest number of firms that can collude? (b) Answer again for a market that grows by 5 percent.

**P3 (🔴, optional)** The same two firms meet in markets A and B. In A, cheating would gain a firm 50 and cost it 90 later. In B it would gain 50 and cost 30. (a) Where can they collude, taking each market alone? (b) They agree that cheating in one ends the deal in both. What will a cheat do, and can they collude in both? (c) Airlines that share many routes are said to price more gently on all of them. Does this fit?

<details>
<summary>Solutions</summary>

**P1.** (a) They need $\frac23$. No. (b) Two firms need $\frac12$. Yes. (c) A small merger can move a market from one kind of behavior to another.

**P2.** (a) $\delta = \frac{0.8}{1.1} = 0.727$. We need $1 - \frac1n \le 0.727$, so $n \le 3.67$: at most 3. (b) $\delta = \frac{1.05}{1.1} = 0.955$ and $n \le 22$.

**P3.** (a) Only in A. (b) If the whole deal is lost anyway, a cheat will cheat in both: it gains 100 and loses 120. So it stays honest, and collusion holds in both. The 40 to spare in A covers the 20 missing in B. (c) Yes. Each airline can answer a price cut on one route with cuts on routes that matter more to the rival.

</details>

## Flashback

**From [3.5](03-05-locked-in-customers.md):** A phone service costs 25 to supply and switching costs a customer 10. Find the prices for new and old customers. What does a customer pay in total over two periods?

<details>
<summary>Solution</summary>

New 15, old 35. In total 50, which is the cost.

</details>

## Connections

- **Backward:** The flooded hotels in [3.3](03-03-capacity-first-prices-later.md) earned more with fewer rooms but had no way to hold to it. Now they do.
- **Forward:** [4.2](04-02-secret-cuts-and-price-wars.md) removes the assumption that cheating is seen for certain.
- **Sideways:** [`game-theory-refresher` 2.3](../../game-theory-refresher/lessons/02-03-repeated-games-folk-theorem.md) has the general theorem. [`conflict-and-bargaining` 6.4](../../conflict-and-bargaining/lessons/06-04-trade-agreements-as-repeated-games.md) uses the same sum to ask when a trade agreement holds.
