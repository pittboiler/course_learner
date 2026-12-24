# Accounting & Corporate Finance · Lesson 2.2: Fixed costs and the break-even point

> ⏱ ~15 min · Module 2: Reading a company · Builds on: [1.2 Profit](01-02-profit.md) · Unlocks: [2.3 Sharing out the overhead](02-03-sharing-out-the-overhead.md), [4.2 The price of risk](04-02-the-price-of-risk.md), [5.2 How much debt?](05-02-how-much-debt.md)

## Why this matters

In 2020 Delta Air Lines sold 64 percent less than in the year before. Few passengers flew, so it needed less fuel and fewer meals. Yet its everyday costs fell by less than half, even with the government paying a part of the wages. An operating profit of $6.6$ billion dollars turned into a loss of $12.5$ billion. About 8 of those $12.5$ billion were the one-time bill for retiring planes and paying people to leave. The rest is arithmetic: a plane costs nearly the same whether it is full or empty. This lesson shows how to work out, before it happens, what a rise or a fall in sales will do to profit.

## The idea

Sort costs by a single question: does this cost change if we sell one more?

Flour does. Rent does not. The first kind is **variable**, the second **fixed**.

Now follow one more loaf. It brings in its price and uses up its flour. What is left over goes toward the rent. Once the rent is covered, what is left over is profit. So the first loaves of the month work for the landlord, and the later ones work for you.

That gives two numbers to know about any business. How many must we sell before we earn anything? And once we are past that, how fast does profit climb?

A business with high fixed and low variable costs climbs fast, and falls as fast. Airlines, hotels, software and steel are like that. A business that pays for things only as it sells them moves gently. Consultants who hire freelancers are like that.

## The formal version

With price $p$, variable cost $v$ per unit, fixed cost $F$ and quantity $q$:

$$\text{profit} = (p - v)\,q - F, \qquad \boxed{\ q^{*} = \frac{F}{p - v}\ }$$

$p - v$ is the [**contribution margin**](../reference.md#contribution-margin), and $q^{*}$ is the [**break-even point**](../reference.md#break-even). *In words:* divide the bill that does not move by what each sale contributes to it.

How sharply does profit react to sales? The [**degree of operating leverage**](../reference.md#operating-leverage) is

$$\frac{\%\text{ change in profit}}{\%\text{ change in quantity}} = \frac{(p - v)\,q}{(p - v)\,q - F}.$$

*In words:* contribution divided by profit. Close to break-even it is huge, because profit is tiny. Far above, it approaches 1.

One more rule falls out. If a sale does not disturb other sales and there is room to spare, *any* price above $v$ improves the result.

## Picture

![Two ways to run a bakery. Baking by hand breaks even at 1,000 loaves a month, the oven at 2,000. The lines cross at 3,000 loaves, and above that the oven earns more.](assets/02-02-fig1.svg)

## Worked examples

**Example 1: a burger bar.** A burger sells for 12 and uses 4 of ingredients. Rent, wages and the rest are $40{,}000$ a month.

Contribution: $12 - 4 = 8$. Break-even: $\frac{40{,}000}{8} = 5{,}000$ burgers.

At $6{,}000$ burgers, contribution is $48{,}000$ and profit is $8{,}000$. Leverage: $\frac{48{,}000}{8{,}000} = 6$.

So 10 percent more customers should mean 60 percent more profit. Check: at $6{,}600$, contribution is $52{,}800$ and profit $12{,}800$, up by 60 percent. And 10 percent fewer customers take profit down to $3{,}200$. A bar that looks healthy is one bad season away from losses. Its owner should know that the number is 6.

**Example 2 (why you'd care): hands or an oven?** Bread sells for 5. Baked by hand, a loaf costs 3 and the fixed cost is $2{,}000$ a month. With a big oven a loaf costs 1 and the fixed cost is $8{,}000$.

| Loaves | By hand | With the oven |
|---|---|---|
| 1,000 | 0 | $-4{,}000$ |
| 2,000 | 2,000 | 0 |
| 3,000 | 4,000 | 4,000 |
| 4,000 | 6,000 | 8,000 |
| 6,000 | 10,000 | 16,000 |

The oven saves 2 a loaf and costs $6{,}000$ more a month, so it pays from $\frac{6{,}000}{2} = 3{,}000$ loaves.

But "which is cheaper at the volume that we expect?" is only half of the question. The other half is "how sure are we?" If you expect $4{,}000$ but could easily get $1{,}500$, the oven is a bet. Buying it turns a small worry about demand into a large one about money.

The same choice hides in every contract. Hire staff or use an agency? Buy servers or rent them by the hour? Pay a singer a fee or a share of the tickets? Each time you are choosing where on this picture to stand.

## Watch out

- **You might think** fixed costs are fixed forever. They are fixed within a range and for a while. Sell twice as many burgers and you need a second kitchen. Over ten years nearly everything varies.
- **You might think** average cost should guide the price for one more customer. A hotel's cost per guest includes the building. An empty room costs that much too.
- **You might think** "any price above $v$" is a business plan. It is a rule for filling a spare seat. If it teaches regular guests to wait for the discount, the sale *does* disturb the others. And if all sales are priced like that, nobody pays the rent.

## One-liner

> The first sales pay for the fixed costs and the later ones pay you, so the more of your costs are fixed, the more a small change in sales moves your profit.

## Problems

**P1 (🟢)** A yoga studio has fixed costs of $9{,}000$ a month. A class ticket is 18, and each guest costs 3 (tea, towels, card fees). (a) Find the break-even number of guests. (b) Find profit at 800 guests. (c) Find the degree of operating leverage there, and use it to predict profit at 880.

**P2 (🟡)** The burger bar of Example 1 thinks of cutting its price by 10 percent. (a) By what percentage must its sales rise to earn the same profit? (b) Its rival has the same price, but ingredients cost 8 and fixed costs are $16{,}000$. By what percentage must the rival's sales rise? (c) Who should worry about a price war?

**P3 (🔴, optional)** The two bakeries of Example 2 sell $1{,}000$ or $7{,}000$ loaves, each with chance one half. (a) Find the expected profit of each. (b) Each also has to pay $3{,}000$ a month on a loan. Which can fail to pay, and by how much is it short? (c) What does this say about who should borrow a lot?

<details>
<summary>Solutions</summary>

**P1.** (a) $\frac{9{,}000}{15} = 600$. (b) $15\times800 - 9{,}000 = 3{,}000$. (c) $\frac{12{,}000}{3{,}000} = 4$. Ten percent more guests, 40 percent more profit: $4{,}200$. Check: $15\times880 - 9{,}000 = 4{,}200$.

**P2.** (a) The new price is $10.80$ and contribution $6.80$. To keep $8q$: $\frac{8}{6.8} = 1.176$, so $17.6$ percent more. (b) Contribution falls from 4 to $2.80$: $\frac{4}{2.8} = 1.43$, so 43 percent more. (c) The rival. The bar with low variable costs can live with a low price for longer, as long as it fills up. That is why price wars are common in trades with high fixed costs.

**P3.** (a) By hand: $\frac{0 + 12{,}000}{2} = 6{,}000$. Oven: $\frac{-4{,}000 + 20{,}000}{2} = 8{,}000$. (b) Both fail in the bad month. By hand the bakery is short of $3{,}000$, with the oven of $7{,}000$. In the good month both can pay. (c) Fixed costs and interest work in the same way: both must be paid whatever happens. A firm that has many of one should be careful with the other. [5.2](05-02-how-much-debt.md) comes back to this.

</details>

## Flashback

**From [1.4](01-04-things-that-wear-out.md):** A machine bought for 90,000 will last six years with no scrap value. In year 1 the firm wrongly books the whole price as an expense. By how much is year 1's profit too low, and year 2's too high?

<details>
<summary>Solution</summary>

The right expense is $15{,}000$ a year. Year 1 shows $90{,}000$, so profit is $75{,}000$ too low. Year 2 shows none, so profit is $15{,}000$ too high.

</details>

## Connections

- **Backward:** The income statement of [1.2](01-02-profit.md) mixes fixed and variable costs. You have to sort them yourself.
- **Forward:** [2.3](02-03-sharing-out-the-overhead.md) asks which product should carry the fixed costs. [4.2](04-02-the-price-of-risk.md) finds that shares of firms with many fixed costs swing more with the economy.
- **Sideways:** A price above variable cost is worth taking in the short run. That is the shutdown rule of [`micro-refresher` 3.3](../../micro-refresher/lessons/03-03-profit-maximization-supply.md).
