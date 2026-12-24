# International Economics · Lesson 4.2: Borrowing from the world

> ⏱ ~15 min · Module 4: Deficits, wealth, and exchange rates · Builds on: [4.1 The balance of payments](04-01-the-balance-of-payments.md), [`macro-refresher` 2.2](../../macro-refresher/lessons/02-02-consumption-and-saving-in-two-periods.md) · Unlocks: [4.3 External wealth and the dollar's privilege](04-03-external-wealth-and-the-dollars-privilege.md), [5.4 Sudden stops, reserves, and capital controls](05-04-sudden-stops-reserves-and-capital-controls.md)

## Why this matters

In 1977 Norway ran a current-account deficit of 12 percent of GDP. Today that number would set off alarms. Norway was building oil platforms, and by 1984 it had a surplus of almost 5 percent. To know whether a deficit is a disease or an investment plan, you need a model of how large it *ought* to be. The model is a saver choosing between this year and next.

## The idea

A country, like a household, wants steady spending more than steady income. A bad harvest this year is a reason to borrow: the loss is temporary, so spread it over many years. A permanent fall in income is not. If you will be poorer forever, borrowing only postpones the adjustment and makes it larger.

There is a second good reason to borrow. If the country has projects that pay more than the world's interest rate, it should build them, with foreigners' money if its own saving is too small.

So a deficit is right when income is temporarily low or when good investments are plentiful, and it is a warning when it is neither.

## The formal version

Two periods. The country's output is $Y_1$ and $Y_2$, and it can lend or borrow at the world interest rate $r$. It chooses spending $C_1, C_2$ to maximize $\ln C_1 + \beta\ln C_2$, where $\beta$ measures patience. Ignoring investment for now, spending must satisfy

$$C_1 + \frac{C_2}{1+r} = Y_1 + \frac{Y_2}{1+r}.$$

*In words:* what you spend over your life is worth what you earn over your life. Trade must balance over time, not each year.

The best choice makes the last unit equally valuable in both periods, $C_2 = \beta(1+r)C_1$ ([`macro-refresher` 2.2](../../macro-refresher/lessons/02-02-consumption-and-saving-in-two-periods.md)). Combining,

$$\boxed{\ C_1 = \frac{1}{1+\beta}\left(Y_1 + \frac{Y_2}{1+r}\right), \qquad CA_1 = Y_1 - C_1\ }$$

*In words:* spend a fixed share of lifetime wealth, and let the current account absorb the rest. This is the [**intertemporal approach to the current account**](../reference.md#intertemporal-current-account).

**With investment.** Putting $I$ into capital today yields $F(I)$ tomorrow. Build until the last unit just pays the world rate:

$$F'(I) = 1 + r, \qquad CA_1 = Y_1 - C_1 - I.$$

*In words:* with access to world lending, *what to build* depends only on whether it beats the world interest rate, and not on how patient or rich the country is. Saving and investment are separate decisions, and the current account is the gap between them.

## Picture

![Income of 72 now and 90 later, on a line of slope −1.25. Borrowing 8 moves spending to 80 in both periods.](assets/04-02-fig1.svg)

## Worked examples

**Example 1.** Let $r = 25$ percent (think of the periods as six or seven years apart) and $\beta = 0.8$. Then $\beta(1+r) = 1$, so the country wants $C_1 = C_2$. Each unit of lifetime wealth supports $1/1.8$ of spending per period.

| Shock | $Y_1, Y_2$ | $C_1$ | $CA_1$ |
|---|---|---|---|
| None | 90, 90 | 90 | 0 |
| Temporary fall | 72, 90 | 80 | $-8$ |
| Permanent fall | 72, 72 | 72 | 0 |
| Good news about the future | 90, 108 | 98 | $-8$ |

In the second row the country borrows 8, repays 10, and spends $90 - 10 = 80$ ✓. Income fell by 18 and spending by only 10.

*Look at the last two rows together with the second.* The same deficit of 8 comes from bad luck now and from good news later. The deficit alone cannot tell you which.

**An investment boom.** Start from the first row and add projects with $F(I) = 7.5\sqrt I$. The rule $3.75/\sqrt I = 1.25$ gives $I = 9$ and output of 22.5 next period. Lifetime wealth rises by $22.5/1.25 - 9 = 9$, so spending rises by 5 in each period. The current account is $90 - 95 - 9 = -14$. That is Norway: a deficit of this kind makes the country richer in both periods.

**Example 2 (why you'd care): tariffs and the balance.** Will a tariff shrink the deficit? Put it into the model.

*A permanent tariff* makes goods dearer today and tomorrow in the same proportion. It gives no reason to shift spending between the two, and $CA_1$ stays where it was.

*A tariff announced for later* makes today cheap compared with tomorrow. People buy now, and the deficit *grows*. If next period's prices will be 5 percent higher because of a tariff (and the revenue is handed back), spending today rises from 90 to 91.95 and the balance falls from 0 to $-1.95$.

This happened. Through the second half of 2024 the US deficit in goods and services averaged about 81 billion dollars a month. In January to March 2025, with tariffs announced but mostly not yet in force, it averaged 125 billion. In the following six months it averaged 63 billion, as warehouses emptied. Both sides claimed those numbers. For the most part they were timing.

## Watch out

- **You might think** the model says poor countries should run big deficits: they have low incomes now and good projects. On the whole they do not, and in the 2000s money flowed the other way, with China lending to America. Weak property rights, a shortage of trusted assets at home and deliberate buildup of reserves explain part of it. The model is a benchmark. It tells you which facts need explaining.
- **You might think** "temporary" is something a government can see. In 1982, in 2008 and in every commodity boom, countries borrowed against income they believed in. The model is right about what to do *given* the forecast.
- **You might think** borrowing is safe if it is optimal here. The model lets everyone borrow at $r$ and always repay. [5.4](05-04-sudden-stops-reserves-and-capital-controls.md) is about the day the lending stops.

## One-liner

> Borrow against shocks that will pass and projects that beat the world interest rate, adjust to anything permanent, and judge a deficit by what it is for.

## Problems

**P1 (🟢)** With $r = 25$ percent and $\beta = 0.8$, find $C_1$, $C_2$ and $CA_1$ if (a) $Y = (108, 90)$, (b) $Y = (99, 99)$ compared with $(90, 90)$. Which one looks like an oil exporter in a price spike?

**P2 (🟡)** A country has $Y = (90, 90)$ and projects $F(I) = 15\sqrt I$, with $r$ and $\beta$ as above. (a) Find $I$, $C_1$ and $CA_1$. (b) Without access to world lending, could it do the same? Explain what limits investment then. (c) A newspaper says the deficit "is unsustainable, at more than half of GDP". What do you say?

**P3 (🔴, optional)** A government in Example 1's first row cuts taxes by 10 now and will raise them by 12.5 next period, with spending unchanged. (a) What does the model say happens to $C_1$ and $CA_1$? (b) Why, and what does the government's deficit do to private saving? (c) Suppose half of all households spend whatever they have after tax. What happens to $CA_1$?

<details>
<summary>Solutions</summary>

**P1.** (a) Wealth $108 + 72 = 180$, so $C = 100$ in both periods, and $CA_1 = +8$. (b) Wealth $99\times1.8 = 178.2$, so $C = 99$ and $CA_1 = 0$. The first is the oil exporter in a spike: it should save much of a temporary gain (8 of 18 here, and more if the future had more than one period in it). In the second the gain is permanent, so it spends all of it, and is right to.

**P2.** (a) $7.5/\sqrt I = 1.25$, so $I = 36$ and $F = 90$. Wealth $= 90 - 36 + (90 + 90)/1.25 = 198$, so $C_1 = 110$. $CA_1 = 90 - 110 - 36 = -56$.

(b) No. Every unit invested would have to come out of its own consumption. As it saves more, current spending gets scarcer and the return it demands on the project rises above 25 percent, so it stops well short of 36.

(c) The number is large and proves nothing by itself. Next period's income is 180, and repaying $56\times1.25 = 70$ leaves 110. Ask what the money buys, whether the forecast of 90 is believable, and whether lenders can leave before the project pays.

**P3.** (a) Nothing. Lifetime wealth is unchanged, because $12.5/1.25 = 10$. (b) Households see the future tax and save the whole tax cut: private saving rises by 10 as government saving falls by 10. This is Ricardian equivalence ([`macro-refresher` 5.2](../../macro-refresher/lessons/05-02-fiscal-policy-and-the-debt.md)). (c) Those households receive 5 and spend it, so $C_1$ rises by 5 and $CA_1$ falls to $-5$. A government deficit then causes an external deficit, by half its size here.

</details>

## Flashback

**From [3.6](03-06-import-shocks-and-adjustment.md) (Import shocks and adjustment):** 8,000 jobs disappear in a region and 15 percent of those still stranded find comparable work each year. How many remain stranded after 6 years, and what is the half-life?

<details>
<summary>Solution</summary>

$8{,}000\times0.85^6 = 3{,}017$. Half-life $= \ln0.5/\ln0.85 = 4.3$ years.

</details>

## Connections

- **Backward:** [4.1](04-01-the-balance-of-payments.md)'s $S - I$, with a reason for $S$ and a reason for $I$. Trade across time is [1.1](01-01-comparative-advantage.md)'s trade across goods: a country with a high autarky interest rate has a comparative advantage in goods *later*, and imports goods now.
- **Forward:** [4.3](04-03-external-wealth-and-the-dollars-privilege.md) tracks what the borrowing adds up to.
- **Sideways:** This is [`macro-refresher` 2.2](../../macro-refresher/lessons/02-02-consumption-and-saving-in-two-periods.md) with a country in place of a household, and [`grad-macro` 5.1](../../grad-macro/lessons/05-01-permanent-income-life-cycle.md) solves the many-period version with uncertain income. Default, which the budget line here rules out, is [`economics-of-debt` 6.2](../../economics-of-debt/lessons/06-02-reputation-and-eaton-gersovitz.md).
