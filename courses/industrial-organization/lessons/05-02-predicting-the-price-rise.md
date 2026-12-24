# Industrial Organization · Lesson 5.2: Predicting the price rise

> ⏱ ~15 min · Module 5: Mergers and supply chains · Builds on: [1.2 Selling several products](01-02-selling-several-products.md), [1.3 What is the market?](01-03-what-is-the-market.md), [5.1 What a merger does](05-01-what-a-merger-does.md) · Unlocks: [7.2 Demand for many products](07-02-demand-for-many-products.md), [7.5 A merger from start to finish](07-05-a-merger-from-start-to-finish.md)

## Why this matters

In [1.2](01-02-selling-several-products.md) a common owner raised two prices from 40 to 55. We could compute that because we were handed the demand curves. In a real case nobody hands you anything. You have the firms' accounts, some customer surveys and thirty days. This lesson gives the shortcut that the authorities use. It needs two numbers for each product, the margin and the share of lost customers who go to the partner. It does not need a market, a share or an index.

## The idea

Ask the merged firm's manager one question. "You raise the price of A and lose a customer. What have you lost?"

Before the merger: the margin on A. After it: the margin on A, *minus* the chance that the customer went to B times the margin on B. Losing a customer hurts less than it did. For the manager, it is as if the cost of serving a customer of A had gone up: every sale of A now costs you a possible sale of B.

We know what firms do when their cost goes up. They raise the price. And we know what would undo it: a real fall in cost of the same size.

## The formal version

Let $D_{12}$ be the diversion ratio from product 1 to product 2, and let $m_i = \frac{p_i - c_i}{p_i}$. The merger adds to the cost of selling product 1 the amount $D_{12}(p_2 - c_2)$. If the merger also cuts its cost by a fraction $e$, the [**upward pricing pressure**](../reference.md#upward-pricing-pressure) is

$$\boxed{\ \text{UPP}_1 = D_{12}\,(p_2 - c_2) - e\,c_1\ }$$

*In words:* the profit now recaptured at the partner, less the saving. If it is positive, the price of product 1 will tend to rise. As a share of the price, and without savings, it is $D_{12}\,m_2\,\frac{p_2}{p_1}$.

**From pressure to price.** Pressure is like a cost rise. How much of it reaches the price depends on pass-through ([1.1](01-01-the-markup.md)). For two equal products with straight-line demand the whole price rise is

$$\frac{\Delta p}{p} = \frac{m\,D}{2(1 - D)}.$$

**How large a saving would undo it?** For two equal products, whatever the shape of demand, prices stay put if unit cost falls by the fraction

$$e^\star = \frac{m}{1 - m}\cdot\frac{D}{1 - D}.$$

*In words:* the closer the substitutes and the higher the margins, the larger the saving that is needed. This formula, due to Gregory Werden, is handy because it does not depend on the hardest thing to know.

**Where does $D$ come from?** From surveys ("where would you go if this shop closed?"), from records of customers who left, from the demand systems of [7.2](07-02-demand-for-many-products.md). With nothing better, people assume that lost customers spread in proportion to market shares: $D_{12} = \frac{s_2}{1 - s_1}$.

## Picture

![Price rise after a merger against the diversion ratio, for margins of 20, 50 and 75 percent. The curves bend upward. At a margin of 75 percent and a diversion of one half the rise is 37.5 percent.](assets/05-02-fig1.svg)

## Worked examples

**Example 1: check the shortcut.** In [1.2](01-02-selling-several-products.md) both products sold at 40 with cost 10, and $D = \frac12$. So $m = 0.75$ and

$$\frac{\Delta p}{p} = \frac{0.75\times0.5}{2\times0.5} = 0.375, \qquad 40\times1.375 = 55.$$

Exact. And what saving would have kept the price at 40? $e^\star = \frac{0.75}{0.25}\times\frac{0.5}{0.5} = 3$: a fall in cost of 300 percent. No such thing exists, so no story about savings could rescue this merger.

**Example 2 (why you'd care): what really happens.** A formula is a forecast. What do mergers do in fact? Vivek Bhattacharya, Gastón Illanes and David Stillerman followed prices before and after a large set of American mergers in consumer goods. On average prices hardly moved: between half a percent down and one percent up, depending on the method. The average hides the story. A typical merger ended 4 to 8 points away from it, some with prices well *up* and some with prices well *down*.

So two people can each be right about "what mergers do" and disagree. Some join close rivals and raise prices. Some save real money and cut them. It also shows what the authority is for. Its job is to tell the two kinds apart in advance, not to be for or against mergers.

(The authors stress that these are the mergers that were *allowed*. The worst ones may never have been proposed.)

## Watch out

- **You might think** a small partner is harmless. Diversion need not follow size. A small organic brand may be the first choice of everyone who leaves the big organic brand.
- **You might think** a high margin shows that the firms will gain little from merging, since they already have power. In the formula a high margin makes it *worse*: each recaptured customer is worth more.
- **You might think** positive pressure means that the merger is illegal. UPP is a screen. It leaves out rivals' answers, new entry and changes in quality. Rivals will raise prices too ([3.1](03-01-price-competition-between-similar-products.md)), and new firms may come ([4.4](04-04-how-many-firms-fit.md)).

## One-liner

> After a merger every lost customer has a chance of coming back through the other door: multiply that chance by the margin, and you have the pressure on the price.

## Problems

**P1 (🟢)** Two hotels are alike, with margins of 60 percent. If one is full or too dear, a quarter of its guests go to the other. (a) Find the pressure as a share of the price. (b) Find the price rise with straight-line demand. (c) Find the cost saving that would undo it.

**P2 (🟡)** Merger A joins two firms with margins of 50 percent and a diversion of $0.1$. Merger B joins two with margins of 20 percent and a diversion of $0.4$. In A the two firms have half of the market. In B they have 15 percent. (a) Rank them by predicted price rise. (b) Rank them by the share they control. (c) Explain why the two rankings differ.

**P3 (🔴, optional)** (a) Derive $\frac{\Delta p}{p} = \frac{mD}{2(1 - D)}$ from demands $q_1 = a - bp_1 + dp_2$ and the mirror image. (Before: $p = \frac{a + bc}{2b - d}$. After: $p' = \frac{a + (b - d)c}{2(b - d)}$. Use $D = \frac db$.) (b) Firms with shares of 30 and 20 percent merge. Use shares to find both diversion ratios. (c) When will this method understate the problem?

<details>
<summary>Solutions</summary>

**P1.** (a) $0.25\times0.6 = 15$ percent. (b) $\frac{0.6\times0.25}{2\times0.75} = 10$ percent. (c) $\frac{0.6}{0.4}\times\frac{0.25}{0.75} = 50$ percent of cost.

**P2.** (a) A: $\frac{0.05}{1.8} = 2.8$ percent. B: $\frac{0.08}{1.2} = 6.7$ percent. B is worse. (b) A. (c) Shares treat all rivals as equally close. In B the two are each other's main rivals inside a wide market that was perhaps drawn too wide.

**P3.** (a) $p' - p = \frac{(a + (b-d)c)(2b - d) - 2(b - d)(a + bc)}{2(b - d)(2b - d)} = \frac{d\,(a - (b - d)c)}{2(b - d)(2b - d)}$. Also $p - c = \frac{a - (b - d)c}{2b - d}$. So $\Delta p = \frac{d}{2(b - d)}(p - c)$. Divide by $p$ and put $\frac{d}{b - d} = \frac{D}{1 - D}$. (b) $D_{12} = \frac{0.2}{0.7} = 0.29$, $D_{21} = \frac{0.3}{0.8} = 0.375$. (c) When the two products are closer to each other than to the rest.

</details>

## Flashback

**From [5.1](05-01-what-a-merger-does.md):** A merger raises the price from 50 to 52, cuts sales from 100 to 92 and unit cost from 40 to 39. Find the change in total surplus.

<details>
<summary>Solution</summary>

Saved: $92$. Lost: $(51 - 40)\times8 = 88$. Total: $+4$. Buyers lose $2\times96 = 192$.

</details>

## Connections

- **Backward:** UPP is the second term of the box in [1.2](01-02-selling-several-products.md). It also replaces the test of [1.3](01-03-what-is-the-market.md), which used the same two numbers.
- **Forward:** [7.2](07-02-demand-for-many-products.md) estimates $D$ for 131 cars, and the assumption that customers spread by market share turns out badly.
- **Sideways:** A tax on product 1 of the size of UPP would have the same first effect. [`public-economics` 2.1](../../public-economics/lessons/02-01-partial-equilibrium-incidence.md) traces it to the buyer.
