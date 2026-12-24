# Macroeconomics · Lesson 2.3: Saving, investment, and the real interest rate

> ⏱ ~15 min · Module 2: The long run · Builds on: [1.1 GDP, measured three ways](01-01-gdp-three-ways.md), [2.1 Production and who gets what](02-01-production-and-who-gets-what.md), [2.2 Consumption and saving](02-02-consumption-and-saving-in-two-periods.md) · Unlocks: [2.4 The Solow model](02-04-the-solow-model.md), [4.3 The IS curve](04-03-the-is-curve.md), [5.3 Exchange rates and parity](05-03-exchange-rates-and-parity.md)

## Why this matters

Two arguments you hear constantly: "government borrowing pushes up interest rates and crowds out investment", and "the trade deficit is caused by unfair trade". One market settles what is right in the first and what is missing from the second. It is the market for saving, its price is the real interest rate, and the whole analysis is the GDP identity with the terms moved around.

## The idea

Whatever an economy produces and does not consume, privately or through government, is left over for building things. That leftover is national saving. In an economy that trades with nobody, saving *is* investment, because there is nothing else the leftover output can become.

But savers and investors are different people. The real interest rate brings them together. If firms want to build more than people save, they compete for funds, the rate rises, and the weakest projects are dropped until the two match. When the government runs a deficit it takes some of that saving first, and the rate rises on everyone else.

Open the borders and the rate stops doing all the work. A small country can borrow at the world rate. If it wants to build more than it saves, foreigners lend the difference, and the loan arrives as imported goods: a trade deficit. The deficit and the borrowing are one event seen twice.

## The formal version

Start from $Y = C + I + G + NX$. Define [**national saving**](../reference.md#national-saving) as output not consumed by households or government, $S = Y - C - G$. Then

$$\boxed{\,S - I = NX\,}$$

*In words:* the trade balance equals saving minus investment. This is an accounting identity, true in every country every year.

Adding and subtracting taxes net of transfers $T$ splits saving by owner:

$$S = \underbrace{(Y - T - C)}_{\text{private saving}} + \underbrace{(T - G)}_{\text{public saving}}.$$

*In words:* a budget deficit is negative public saving.

**Closed economy.** In the long run output is fixed by supply at $\bar Y$ ([2.1](02-01-production-and-who-gets-what.md)). Let consumption depend on after-tax income and investment on the real rate, $I = I(r)$ with $I'(r)<0$, because a higher rate disqualifies more projects. With $NX = 0$,

$$\bar Y - C(\bar Y - T) - G = I(r).$$

*In words:* $r$ is whatever makes investment equal saving. The rate that does this when output is at its long-run level is the [**natural rate of interest**](../reference.md#natural-rate-of-interest), $r^n$. It returns as the pivot of Module 4.

If $G$ rises, $S$ falls one for one, $r$ rises and $I$ falls by the same amount: **[crowding out](../reference.md#crowding-out)**, complete because output cannot rise.

**Small open economy.** Capital flows freely and the world real rate $r^*$ is given. Then $I = I(r^*)$ does not respond to domestic saving, and

$$NX = S - I(r^*).$$

*In words:* saving shocks move the trade balance instead of investment. A budget deficit then produces a trade deficit, the "twin deficits".

## Picture

![Saving is vertical at 140 and shifts left to 100. Investment slopes down. The closed-economy rate rises from 4 to 5. At a world rate of 3, investment is 180 and saving 100, so 80 is borrowed abroad.](assets/02-03-fig1.svg)

## Worked examples

**Example 1 (closed economy).** $\bar Y = 2{,}000$, $G = 400$, $T = 300$, $C = 100 + 0.8(Y-T)$, $I = 300 - 40r$ with $r$ in percent.

$C = 100 + 0.8(1{,}700) = 1{,}460$, so $S = 2{,}000 - 1{,}460 - 400 = 140$: private saving $1{,}700 - 1{,}460 = 240$, public saving $-100$. Setting $300 - 40r = 140$ gives $r = 4$ percent.

Now $G$ rises by 40. Saving falls to 100, $300 - 40r = 100$ gives $r = 5$ percent, and investment falls from 140 to 100. Every unit of new government purchases replaced a unit of private investment. In [4.4](04-04-is-lm-and-the-policy-rate.md) output can move, and this stops being true.

**Example 2 (why you'd care): the same economy, open.** Let the world rate be 3 percent. Investment is $300 - 40(3) = 180$ whatever happens at home.

*Before:* $NX = 140 - 180 = -40$. *After the rise in* $G$: $NX = 100 - 180 = -80$. Investment is protected and the trade balance takes the hit, so the country now owes foreigners more.

The United States in 2025 had $NX = -921$ billion, or $-3.0$ percent of GDP. By the identity, it invested 3.0 percent of GDP more than it saved. A tariff that leaves saving and investment unchanged cannot change that number; it can only change which goods and which partners make it up, usually with the exchange rate moving to compensate ([5.3](05-03-exchange-rates-and-parity.md)). To argue a policy will shrink the trade deficit, you must say whose saving rises or whose investment falls. Whether the deficit is a problem is a further question: borrowing to build and borrowing to consume leave different things behind.

## Watch out

- **You might think** $S - I = NX$ says deficits at home *cause* trade deficits. It is an identity, so it says only that the sides move together. A model such as the small open economy adds the direction, and an investment boom gives a trade deficit with no change in saving (P2).
- **You might think** "investment" and "saving" are the same act. Buying shares is saving. Building a warehouse is investment. The market between them is this lesson.
- **You might think** the US is a "small open economy". It is large enough to move $r^*$, so its deficits do some of both: raise rates a little and attract capital.

## One-liner

> What a country does not consume it can invest; if it invests more than that, the difference is borrowed abroad and shows up as a trade deficit.

## Problems

**P1 (🟢)** In Example 1's closed economy, instead of raising $G$, the government cuts taxes by 50. Find the change in consumption, national saving, the real rate and investment. Compare with the 40 rise in $G$.

**P2 (🟡)** A new technology makes projects more attractive: $I = 340 - 40r$, with everything else as in the original Example 1. Find $r$ and $I$ in the closed economy, and $I$ and $NX$ in the open one at $r^* = 3$. In which case does the technology get built?

**P3 (🔴, optional)** A small open economy's government widens its deficit by 1 percent of GDP through tax cuts. Find the change in $NX$ as a share of GDP if households (a) spend the whole tax cut, (b) save 30 percent of it, (c) save all of it, expecting higher taxes later. What do estimates of the "twin deficits" effect therefore really measure?

<details>
<summary>Solutions</summary>

**P1.** Disposable income rises 50, so $C$ rises $0.8\times 50 = 40$. National saving falls 40, to 100: private saving rises by 10 and public saving falls by 50. Then $r = 5$ percent and $I = 100$. Exactly the same outcome as the 40 rise in $G$, because both cut national saving by 40. A tax cut crowds out by the part that is spent.

**P2.** *Closed:* saving is still 140, so $340 - 40r = 140$ gives $r = 5$ and $I = 140$. Investment does **not** rise. The better projects win the funds and the rate prices out others. *Open:* $I = 340 - 120 = 220$, up from 180, and $NX = 140 - 220 = -80$. The technology adds to total investment only where foreign saving can pay for it. This trade deficit reflects good prospects, not extravagance.

**P3.** National saving changes by the rise in private saving minus the 1 percent. $I$ is fixed by $r^*$, so $\Delta NX = \Delta S$.

(a) $\Delta S = 0 - 1 = -1$: $NX$ falls 1 percent of GDP.

(b) $\Delta S = 0.3 - 1 = -0.7$: falls 0.7 percent.

(c) $\Delta S = 1 - 1 = 0$: no change (Ricardian equivalence, [2.2](02-02-consumption-and-saving-in-two-periods.md)).

So the estimates measure how private saving responds to public borrowing, which depends on expectations, borrowing limits and who receives the cut. There is no reason for one number to fit every country and decade.

</details>

## Flashback

**From [Lesson 2.1](02-01-production-and-who-gets-what.md) (Production and who gets what):** An economy has $Y = 2K^{1/4}L^{3/4}$ with $K = 625$ and $L = 81$. Find output, the real wage, the rental rate, and check that payments exhaust output.

<details>
<summary>Solution</summary>

$625^{1/4} = 5$ and $81^{3/4} = 27$, so $Y = 2\cdot5\cdot27 = 270$.

$w = \tfrac34\cdot\tfrac{270}{81} = 2.5$ and $R = \tfrac14\cdot\tfrac{270}{625} = 0.108$.

Payments: $2.5\times81 + 0.108\times625 = 202.5 + 67.5 = 270$ ✓. Labor's share is $202.5/270 = 75$ percent, the exponent on $L$.

</details>

## Connections

- **Backward:** $S - I = NX$ is [1.1](01-01-gdp-three-ways.md)'s expenditure identity rearranged, and the consumption function's slope of 0.8 is [2.2](02-02-consumption-and-saving-in-two-periods.md)'s MPC.
- **Forward:** [2.4](02-04-the-solow-model.md) follows what investment does to the capital stock over decades. [4.3](04-03-the-is-curve.md) lets output move, so that saving adjusts through income as well as through $r$.
- **Sideways:** [`public-economics`](../../public-economics/syllabus.md) asks what taxes do to saving; [`economics-of-debt` 6.1](../../economics-of-debt/lessons/06-01-the-transfer-problem-and-original-sin.md) runs $S - I = NX$ backwards, when a debtor country has to produce a trade surplus to pay. Who a country runs its deficit *with*, and how large it should be, are [`international-economics` 4.1](../../international-economics/lessons/04-01-the-balance-of-payments.md) and [4.2](../../international-economics/lessons/04-02-borrowing-from-the-world.md). The rule that a firm uses to compare a project with the interest rate is [`accounting-and-finance` 3.5](../../accounting-and-finance/lessons/03-05-should-we-do-it.md).
