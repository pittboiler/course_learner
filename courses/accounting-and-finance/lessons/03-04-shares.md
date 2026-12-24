# Accounting & Corporate Finance · Lesson 3.4: Shares

> ⏱ ~15 min · Module 3: Money and time · Builds on: [3.1 Money later](03-01-money-later.md), [2.1 Return on capital](02-01-return-on-capital.md) · Unlocks: [4.2 The price of risk](04-02-the-price-of-risk.md), [5.5 Giving money back](05-05-giving-money-back.md), [6.1 Forecast and discount](06-01-forecast-and-discount.md), [6.2 By comparison](06-02-by-comparison.md)

## Why this matters

On March 27, 2000, Cisco was the most valuable company in the world, at about 555 billion dollars. It made the switches of the internet, and it was a superb firm. Its shares cost around 200 times its yearly profit. In the 26 years since, that profit has grown fivefold. And yet it took until late in 2025 for the share price to pass that day's. Nothing went wrong with the firm. What was wrong was the forecast *inside the price*. Every share price contains one, and you can take it out and look at it.

## The idea

What do you own when you own a share? A small part of everything that the firm will ever pay its owners. No date at the end, no fixed amounts.

"But I shall sell it next year." Fine. The buyer will pay you for what comes after. That buyer sells to another. Follow the chain and only the payments are left. So a share is worth the present value of all future payments to its owners.

That sounds useless. Who knows those payments? But turn it around. The *price* is known. So ask: what future would make this price right? Then judge whether you believe it.

One thing surprises almost everybody. **Growth by itself is worth nothing.** To grow, a firm keeps profits and does not pay them out. If the new money earns only what the owners could have earned elsewhere, they have gained nothing by it. Growth is worth paying for when the new money earns *more* than it costs.

## The formal version

If the payment to owners (the dividend) will be $D_1$ next year and grows at $g$ for ever, and owners require a return $r$, then [3.1](03-01-money-later.md) gives the [**dividend growth model**](../reference.md#dividend-growth-model):

$$\boxed{\ P = \frac{D_1}{r - g}\ }\qquad\text{or, turned around,}\qquad r = \frac{D_1}{P} + g.$$

*In words:* your return is the dividend yield plus the growth.

Where does $g$ come from? If the firm keeps a share $b$ of its earnings and earns $\text{ROE}$ on new money, then $g = b\times\text{ROE}$.

Split the price into two parts, where $E_1$ is next year's earnings per share:

$$P = \underbrace{\frac{E_1}{r}}_{\text{if it never grew}} + \underbrace{\text{PVGO}}_{\text{value of growth}}$$

The second part is the [**present value of growth opportunities**](../reference.md#value-of-growth). The [**price-earnings ratio**](../reference.md#price-earnings-ratio) $P/E$ is high when $r$ is low or when that second part is large.

## Picture

![Price-earnings ratio against growth, with a required return of 10 percent. If new money earns 15 percent the ratio rises from 10 to 15 at 6 percent growth. If it earns 10 percent the ratio stays at 10. If it earns 7 percent it falls.](assets/03-04-fig1.svg)

## Worked examples

**Example 1: three firms that grow.** Each will earn 5 a share next year and pay out 3 of it. Owners want 10 percent. They differ in what the 2 that are kept will earn.

| New money earns | Growth $g$ | Price $\frac{3}{0.10 - g}$ | $P/E$ | Value of growth |
|---|---|---|---|---|
| 15% | 6% | 75 | 15 | 25 |
| 10% | 4% | 50 | 10 | 0 |
| 7% | 2.8% | 41.7 | 8.3 | $-8.3$ |

A firm that never grew and paid out all 5 would be worth $\frac{5}{0.10} = 50$.

Look at the middle row. The firm grows by 4 percent a year for ever, and it is worth the same as one that stands still. The last row is worse. This firm grows, and its managers are proud of it, and its owners would be richer if it stopped.

**Example 2 (why you'd care): open up Cisco's price.** In March 2000 the firm was worth 555 billion. It earned $2.67$ billion in that business year. Suppose that an owner wanted 10 percent a year for the risk. (Cisco paid no dividend then.) What had to happen in the next 15 years?

- The value must grow to $555\times1.1^{15} = 2{,}318$ billion.
- By then Cisco is a grown-up firm. Say its $P/E$ is 20. Then it must earn $\frac{2{,}318}{20} = 116$ billion a year.
- From $2.67$ to 116 is a factor of 43. Over 15 years, that is **29 percent a year, every year**.

Hardly any firm that is already large has done this. In fact Cisco earned $13.3$ billion in its 2026 business year. That is growth of about 6 percent a year.

You did not need to know the future to be worried in 2000. You needed to say out loud what the price was assuming. The price could still have been right: some firms do amazing things. But a buyer should know which miracle is included.

## Watch out

- **You might think** a low $P/E$ means "cheap". It may mean slow growth, high risk, or earnings that are about to fall. A ratio is a question and not an answer.
- **You might think** the formula works for firms that pay no dividend. Not directly. Use the cash that they *could* pay out ([6.1](06-01-forecast-and-discount.md)), or a forecast in stages (P3).
- **You might think** the last digit of $\frac{D_1}{r - g}$ means something. With $r - g = 4$ percent, one point more on $g$ raises the price by a third, and one point less lowers it by a fifth. The formula is for understanding prices. It is a poor machine for producing them.

## One-liner

> A share price is a forecast in disguise, and growth adds to it only when new money earns more than it costs.

## Problems

**P1 (🟢)** A share will pay $2.40$ next year, growing at 4 percent for ever. Owners want 9 percent. (a) What is it worth? (b) It trades at 60. What return would a buyer earn if the forecast is right?

**P2 (🟡)** A share costs 60 and will pay $1.50$ next year. The required return is 8 percent. (a) What growth does the price assume? (b) The firm keeps half of its earnings. What must new money earn? (c) News comes out, and buyers now expect growth of 5 percent. Where does the price go, and by what percentage?

**P3 (🔴, optional)** A firm has just paid a dividend of 1. It will grow by 20 percent a year for five years, and then by 4 percent for ever. Owners want 9 percent. (a) Find the five dividends. (b) Find the price at the end of year 5. (c) Find the price today. (d) What share of today's price comes from after year 5? What does that tell you about a careful five-year forecast?

<details>
<summary>Solutions</summary>

**P1.** (a) $\frac{2.40}{0.05} = 48$. (b) $\frac{2.40}{60} + 0.04 = 8$ percent, less than owners want.

**P2.** (a) $g = 0.08 - \frac{1.50}{60} = 5.5$ percent. (b) $\frac{5.5}{0.5} = 11$ percent. (c) $\frac{1.50}{0.03} = 50$, down 17 percent. Half a point of growth, for ever, is a great deal. This is why a share can fall sharply on news that sounds dull.

**P3.** (a) $1.20,\ 1.44,\ 1.73,\ 2.07,\ 2.49$. (b) $\frac{2.49\times1.04}{0.09 - 0.04} = 51.8$. (c) The dividends are worth $6.73$ today, and $\frac{51.8}{1.09^5} = 33.6$. Together $40.4$. (d) 83 percent. You can forecast the next five years as carefully as you like. Most of the price rests on what you believe about the time after them.

</details>

## Flashback

**From [3.3](03-03-bonds.md):** A bond has a duration of 7 years and a price of 950. Yields fall from $5$ to $4.5$ percent. About where does the price go?

<details>
<summary>Solution</summary>

$\frac{7}{1.05}\times0.5 = 3.3$ percent up: about 982.

</details>

## Connections

- **Backward:** Growth creates value only when return on capital ([2.1](02-01-return-on-capital.md)) beats its cost. This is the same idea, seen from the share price.
- **Forward:** [4.2](04-02-the-price-of-risk.md) says where $r$ comes from. [6.6](06-06-one-company-from-start-to-finish.md) opens up Costco's price as we did Cisco's.
- **Sideways:** A price can also rise because everyone expects it to rise. When that can last is the subject of [`grad-macro` 3.3](../../grad-macro/lessons/03-03-money-rational-bubbles.md), and the South Sea bubble of 1720 is in [`history-of-debt` 3.3](../../history-of-debt/lessons/03-03-the-south-sea-bubble.md).
