# Accounting & Corporate Finance · Lesson 3.1: Money later

> ⏱ ~15 min · Module 3: Money and time · Unlocks: [3.2 The same payment every month](03-02-the-same-payment-every-month.md), [3.3 Bonds](03-03-bonds.md), [3.4 Shares](03-04-shares.md), [3.5 Should we do it?](03-05-should-we-do-it.md)

## Why this matters

In 1648 a Dutch water board needed money to repair a dike. It sold a bond for 1,000 guilders and promised to pay interest for ever. Yale University now owns it. In 2015 a curator took it to Amsterdam and collected twelve years of interest: 136 euros and 20 cents. The bond is one of the oldest in the world that still pays. What is a promise like that worth? A stream of money without end has a perfectly ordinary price, and by the end of this lesson you can work it out in your head.

## The idea

Would you rather have 1,000 dollars now or 1,000 in ten years? Now, of course. Prices might rise, the other side might vanish, and above all you could put the money to work in the meantime.

So a dollar later is worth less than a dollar now. How much less? Ask how much you would need *today* to have that dollar *then*. If a safe bank pays 5 percent, then $1/1.05 = 0.952$ dollars today will grow into 1 dollar in a year. So a dollar in a year is worth $0.952$ now. If you could buy it for less you would, and nobody would sell it for less.

This turns every future sum into money of today. And money of today can be added up. A loan, a pension, a factory and a lawsuit all become one number.

The rate is the whole game. It stands for what you *could* have earned elsewhere at the same risk. That is why it is called the opportunity cost of money.

## The formal version

With rate $r$ per year, a payment $C$ in $t$ years has the [**present value**](../reference.md#present-value)

$$\boxed{\ PV = \frac{C}{(1 + r)^t}\ }$$

*In words:* undo $t$ years of growth. For several payments, add up the present values of each.

Two patterns without an end have short answers. A [**perpetuity**](../reference.md#perpetuity) pays $C$ every year for ever, starting in a year. One that grows starts with $C$ and rises by a share $g$ each year.

$$PV = \frac Cr,\qquad\qquad PV = \frac{C}{r - g}\quad(g < r).$$

Why $C/r$? Put that sum in the bank. It earns $r\times\frac Cr = C$ a year. You take out $C$, and the sum is still there. It can go on for ever.

One rule of thumb is worth keeping. Money doubles in about $\frac{72}{\text{rate in percent}}$ years. At 6 percent that is 12 years.

## Picture

![What a payment of 1,000 is worth today, by the number of years until it comes. At 3 percent it falls slowly, at 10 percent it has almost vanished after 40 years.](assets/03-01-fig1.svg)

## Worked examples

**Example 1: warming up.** Take $r = 5$ percent.

- 1,000 in ten years: $\frac{1{,}000}{1.05^{10}} = 614$.
- The same at 3 percent: $744$. At 10 percent: $386$.
- 1,000 in fifty years, at 5 percent: $87$.
- Yale's bond pays about $11.35$ euros a year for ever: $\frac{11.35}{0.05} = 227$ euros.

Yale paid $24{,}000$ euros for it in 2003. It bought a piece of history on goatskin, and not a stream of interest. Every other bond-holder should do the sum first.

**Example 2 (why you'd care): what is a 2-billion-dollar jackpot?** In November 2022 a single Powerball ticket won "2.04 billion dollars". The winner could choose. Either 30 payments over 29 years, each 5 percent larger than the last, that add up to $2.04$ billion. Or $997.6$ million at once.

Has the lottery cheated the winner by half? Work it out. For the payments to add up to $2{,}040$ million, the first must be about $30.7$ million and the last about $126.4$ million. Most of the money comes late.

Now bring them back to today. At 5 percent something neat happens. Each payment grows by 5 percent and shrinks by 5 percent. So each is worth $30.7$ million today, and all thirty are worth $921$ million. At 3 percent they are worth $1{,}234$ million. At about $4.4$ percent they are worth $997.6$ million.

So $4.4$ percent is the rate at which the two offers are the same. That was close to what long government bonds paid in that month. The lottery had simply looked up the price of the bonds. The headline number was never an amount of money. It adds dollars of 2022 to dollars of 2051, as if they were the same thing.

If you can earn more than $4.4$ percent with equal safety, take the cash. If you would spend it all in three years, take the payments.

## Watch out

- **You might think** discounting is about inflation. It would be there without inflation, because money can be put to work. Inflation is one of the things inside the rate. How to keep the two straight comes in [3.6](03-06-the-cash-that-a-project-adds.md).
- **You might think** the last years of a long stream matter a lot. At 10 percent, 1,000 dollars in 40 years are worth 22 today. That is a great comfort when you value a factory. It is a serious problem when you value the climate.
- **You might think** you can put any $g$ into $C/(r - g)$. If $g$ comes close to $r$, the answer explodes. Nothing grows faster than the economy for ever, so a large $g$ belongs to a few years and not to eternity.

## One-liner

> A sum of money without a date is not a sum of money: bring every payment back to today, and only then add.

## Problems

**P1 (🟢)** Take 6 percent. (a) Find the present value of 500 in three years. (b) Which is worth more today: 420 now, or 200 in one year and 300 in four years? (c) About how long does it take for money to double, and then to double again?

**P2 (🟡)** A piece of land brings in a rent of 40 a year, and the rate is 8 percent. (a) What is it worth if the rent stays at 40 for ever? (b) What if it grows by 3 percent a year? (c) The rent stays flat, but the rate falls to 4 percent. What happens to the price? Who gains, and does the land produce more?

**P3 (🔴, optional)** You want to spend $40{,}000$ a year (in today's prices) in each of 25 years after you stop working. Savings earn 5 percent a year above inflation. (a) Show that you need about $564{,}000$ on the day you stop. ($1$ a year for 25 years, at 5 percent, is worth $14.09$ at the start. [3.2](03-02-the-same-payment-every-month.md) shows why.) (b) How much must you save per year for 40 years, at the end of each year? Use $\frac{1.05^{40} - 1}{0.05} = 120.8$. (c) You start ten years later. The number is now $66.4$. What is the price of waiting?

<details>
<summary>Solutions</summary>

**P1.** (a) $\frac{500}{1.06^3} = 420$. (b) $\frac{200}{1.06} + \frac{300}{1.06^4} = 188.7 + 237.6 = 426$. The two payments, by a little. (c) 12 years, and 12 more: four times as much after 24.

**P2.** (a) $\frac{40}{0.08} = 500$. (b) $\frac{40}{0.08 - 0.03} = 800$. (c) $\frac{40}{0.04} = 1{,}000$. The price doubles and the land grows not one potato more. Whoever owns it when the rate falls gains, and whoever wanted to buy it later pays. This is how a fall in interest rates makes owners of houses and shares richer.

**P3.** (a) Twenty-five payments of $40{,}000$: $40{,}000\times\frac{1 - 1.05^{-25}}{0.05} = 40{,}000\times14.09 = 563{,}800$. (b) $\frac{563{,}800}{120.8} = 4{,}667$ a year. (c) $\frac{563{,}800}{66.4} = 8{,}490$ a year. Ten years of waiting raise the yearly bill by more than 80 percent. The first payments have the longest time to grow.

</details>

## Flashback

**From [2.2](02-02-fixed-costs-and-the-break-even-point.md):** A cinema has fixed costs of 30,000 a month. A ticket sells for 11 and costs 1. It now sells 4,000 tickets. How much does profit change, in percent, if sales rise by 5 percent?

<details>
<summary>Solution</summary>

Contribution $10\times4{,}000 = 40{,}000$, profit $10{,}000$, leverage 4. Profit rises by 20 percent.

</details>

## Connections

- **Forward:** The rest of the module is this formula in different clothes: a loan ([3.2](03-02-the-same-payment-every-month.md)), a bond ([3.3](03-03-bonds.md)), a share ([3.4](03-04-shares.md)) and a project ([3.5](03-05-should-we-do-it.md)).
- **Sideways:** The sum of a geometric series does all the work here ([`precalculus` 3.3](../../precalculus/lessons/03-03-series-and-infinite-geometric-sum.md)). Whether we may discount the welfare of people not yet born is argued in [`philosophy-of-debt` 6.2](../../philosophy-of-debt/lessons/06-02-public-debt-and-the-unborn.md). How people really discount, and why they change their minds as the day comes near, is [`psychology` 4.3](../../psychology/lessons/04-03-now-or-later.md).
