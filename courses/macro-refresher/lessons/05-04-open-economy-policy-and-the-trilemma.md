# Macroeconomics · Lesson 5.4: Open-economy policy and the trilemma

> ⏱ ~15 min · Module 5: Policy and the open economy · Builds on: [4.4 IS–LM and the policy rate](04-04-is-lm-and-the-policy-rate.md), [5.3 Exchange rates and parity](05-03-exchange-rates-and-parity.md) · Unlocks: [5.5 Reading two episodes](05-05-reading-two-episodes-2008-and-2021-23.md)

## Why this matters

On 16 September 1992 the Bank of England raised its interest rate from 10 to 12 percent in the morning, announced 15 percent for the next day in the afternoon, and by evening had given up and let the pound fall. A country with a serious central bank had lost control of its own interest rate in a day. The reason is a constraint that binds every country, including those in the euro and those pegged to the dollar. It says there are three desirable things and you may have any two.

## The idea

Suppose a country promises that its currency will always trade at a fixed rate against the dollar, and lets money cross its borders freely. Now it wants to cut interest rates below American ones to fight a slump. Every saver would move out: same exchange rate, better return. To keep the promise, the central bank must buy its own currency with its dollars, until the dollars run out or it puts the rate back up. It never had a choice.

It can get the choice back in two ways. Let the currency float, so that a rate cut makes the currency fall. Or block the exit, by controlling movements of capital.

So a fixed exchange rate, free capital movement and an interest rate of your own do not fit together. Every country picks which one to do without.

## The formal version

**The [trilemma](../reference.md#trilemma).** From uncovered parity, $i = i^* + \text{expected depreciation}$. With capital free to move, a *credible* peg means expected depreciation is zero, so

$$\boxed{\,\text{free capital} + \text{credible peg} \;\Longrightarrow\; i = i^*\,}$$

*In words:* the interest rate is set by whoever you are pegged to.

**The open running economy.** Net exports rise with the real exchange rate: $NX = 100(q-1)$. Prices are fixed at 1 in both countries, so $q = e$. With the multiplier of 2, the IS curve of [4.3](04-03-the-is-curve.md) becomes

$$Y = 1{,}020 - 10i + 200(q-1), \qquad \text{LM:}\;\; \frac MP = 0.5Y - 20i.$$

Capital is perfectly mobile and people expect no change in the exchange rate, so $i = i^* = 2$. At rest $q = 1$, $Y = 1{,}000$ and $M/P = 460$. This setup is the **[Mundell–Fleming model](../reference.md#mundell-fleming-model)**. What differs between regimes is which variable gives way.

- **Floating:** the central bank sets $M$. With $i$ fixed by the world, LM alone determines $Y$. IS then determines $q$.
- **Fixed:** the central bank must hold $q = 1$. IS alone determines $Y$. LM then determines how much $M$ the central bank finds itself supplying.

*In words:* under a float, money rules output and the exchange rate absorbs everything else. Under a peg, spending rules output and the money supply is no longer yours.

## Picture

![A triangle whose corners are free movement of capital, a fixed exchange rate, and one's own interest rate. Each side joins the two a country can have: Hong Kong and euro members give up their own rate, the United States and Japan let the currency float, Bretton Woods restricted capital.](assets/05-04-fig1.svg)

## Worked examples

**Example 1 (the same policy, two regimes).**

*Fiscal expansion, $G$ up 10.* IS becomes $Y = 1{,}040 - 10i + 200(q-1)$.

- *Float:* LM gives $0.5Y = 460 + 40$, so $Y = 1{,}000$, unchanged. IS: $1{,}020 + 200(q-1) = 1{,}000$, so $q = 0.9$. The currency strengthened, net exports fell by 10, and the stimulus leaked abroad entirely.
- *Fixed:* $q = 1$, so $Y = 1{,}020$. LM: $M/P = 510 - 40 = 470$. To stop the currency from rising, the central bank had to supply more money, and it reinforced the stimulus.

*Monetary expansion, $M/P$ up 10 to 470.*

- *Float:* $0.5Y = 510$, so $Y = 1{,}020$, and $q = 1.1$. The currency weakened and exports did the work.
- *Fixed:* impossible. The extra money flows out, the central bank sells reserves to hold the peg, and $M/P$ is back at 460.

| | Float | Fixed |
|---|---|---|
| Fiscal policy | weak | strong |
| Monetary policy | strong | none |

With perfect mobility and fixed prices the entries are extremes, zero or full. In real economies they are matters of degree.

**Example 2 (why you'd care): 1992.** Britain had joined the European Exchange Rate Mechanism, fixing the pound within a band against the German mark, with capital free to move. After reunification Germany ran large deficits, and the Bundesbank raised rates to contain inflation. Britain was in a recession.

In the model, let the foreign rate rise from 2 to 3. Under the peg, $i = 3$, so $Y = 1{,}020 - 30 = 990$, and the money supply shrinks to $0.5(990) - 60 = 435$. A country imports a tightening it did not need. Investors could see that the peg was painful and bet that it would be dropped. Once they expected a fall, $i = i^*$ was no longer enough; the rate had to cover the expected loss too (P3). On that Wednesday it could not. After leaving, Britain cut rates and recovered, and the date is remembered both as a humiliation and as a lucky escape.

## Watch out

- **You might think** a fixed exchange rate gives stability. It moves the instability. The exchange rate is calm, and output, interest rates and reserves absorb the shocks instead.
- **You might think** a floating country is insulated from the world. It chooses its own short rate. Its long rates, asset prices and credit still move with global conditions, and Hélène Rey has argued that floating buys less independence than the triangle suggests.
- **You might think** the trilemma tells you which corner to give up. It gives the price list. Small trading economies often value the peg most, large ones their own rate.

## One-liner

> Fixed exchange rate, free capital, your own interest rate: choose two, and the third is chosen for you.

## Problems

**P1 (🟢)** Which of the three does each arrangement give up?

(a) Portugal, in the euro.

(b) Australia, with a floating dollar and open markets.

(c) A country that pegs to the dollar, sets its own interest rate, and requires permission to move money abroad.

(d) Hong Kong, whose currency has been tied to the US dollar since 1983, with open markets.

**P2 (🟡)** The world interest rate rises from 2 to 3 percent. In the running economy, find $Y$ and $q$ under a float with $M/P$ held at 460, and $Y$ and $M/P$ under a peg. Explain the surprising direction of output under the float.

**P3 (🔴, optional)** Investors come to believe that a peg will be abandoned within a month and that foreign currency will then cost 5 percent more. What annualized interest rate, above the foreign rate, would be needed to persuade them to stay? Compare with raising the rate from 10 to 15 percent a year. Why might the government not even want to win?

<details>
<summary>Solutions</summary>

**P1.** (a) Its own interest rate: it has the most fixed exchange rate possible with its neighbours, and free capital. (b) The fixed exchange rate. (c) Free movement of capital. (d) Its own interest rate: Hong Kong's rates follow the Federal Reserve's, whatever the local economy is doing.

**P2.** *Float:* LM: $0.5Y = 460 + 20(3) = 520$, so $Y = 1{,}040$. IS: $1{,}040 = 1{,}020 - 30 + 200(q-1)$, so $q = 1.25$.

*Peg:* $Y = 1{,}020 - 30 = 990$ and $M/P = 495 - 60 = 435$.

Under the float, capital leaves for the higher return, the currency falls a lot, and exports jump by 25 while investment falls by 5. Net extra demand of 20, times the multiplier 2, is $+40$ ✓. The exchange rate more than made up for the higher interest rate. In practice, exports respond slowly and a big depreciation raises import prices, so real economies rarely enjoy this so cleanly. The contrast in sign, $+40$ against $-10$, is the point: a float turns a foreign tightening into a weaker currency, a peg into a recession.

**P3.** They need to earn an extra 5 percent *in a month*. Compounded over a year: $1.05^{12} - 1 = 80$ percent.

Going from 10 to 15 percent a year adds only about 0.4 percent a month. It is hopeless as a defence, and it also signals alarm. Sweden did raise one overnight rate to 500 percent that same month, and let its currency float in November anyway.

Winning means holding very high rates while the belief lasts, in a country already in recession with many mortgages at floating rates. The defence deepens the slump that makes the peg not worth keeping, investors know that, and so the attack makes sense. A peg can fail only because people think that it will ([`economics-of-debt` 6.5](../../economics-of-debt/lessons/06-05-self-fulfilling-debt-crises.md)).

</details>

## Flashback

**From [Lesson 5.2](05-02-fiscal-policy-and-the-debt.md) (Fiscal policy and the debt):** Debt is 80 percent of GDP, the interest rate 4 percent, nominal growth 5 percent, and the primary deficit 2 percent of GDP. Find next year's ratio, the primary deficit that would hold it at 80, and where the ratio settles if nothing changes.

<details>
<summary>Solution</summary>

$d = \frac{1.04}{1.05}(80) + 2 = 79.24 + 2 = 81.24$ percent.

To hold at 80: $pd = 80\times0.01/1.05 = 0.76$ percent of GDP.

Long run: $d^* = 2(1.05)/0.01 = 210$ percent. Because $i<g$ the ratio does converge, to a level well above today's.

</details>

## Connections

- **Backward:** this is [4.4](04-04-is-lm-and-the-policy-rate.md) with one more equation, $i = i^*$, and one more unknown, $q$. The fiscal multiplier again depends on what monetary policy is doing, and under a peg monetary policy is forced to help.
- **Forward:** [5.5](05-05-reading-two-episodes-2008-and-2021-23.md) uses the whole toolkit on two episodes. How pegs end is [`international-economics` 5.2](../../international-economics/lessons/05-02-the-crisis-you-can-date.md) and [5.3](../../international-economics/lessons/05-03-the-crisis-that-causes-itself.md), and currency unions are [5.5](../../international-economics/lessons/05-05-currency-unions.md).
- **Sideways:** [`international-relations` 5.3](../../international-relations/lessons/05-03-hegemonic-stability-and-the-liberal-economic-order.md) treats the trilemma as a question of who has power over whom, and [`history-of-debt` 5.3](../../history-of-debt/lessons/05-03-bretton-woods-and-the-lending-boom.md) covers the system that chose to restrict capital.
