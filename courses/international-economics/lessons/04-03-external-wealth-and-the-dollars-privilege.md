# International Economics · Lesson 4.3: External wealth and the dollar's privilege

> ⏱ ~15 min · Module 4: Deficits, wealth, and exchange rates · Builds on: [4.1 The balance of payments](04-01-the-balance-of-payments.md), [4.2 Borrowing from the world](04-02-borrowing-from-the-world.md) · Unlocks: [5.4 Sudden stops, reserves, and capital controls](05-04-sudden-stops-reserves-and-capital-controls.md), [5.6 Reading an episode: the US tariffs since 2025](05-06-reading-an-episode-the-us-tariffs-since-2025.md)

## Why this matters

At the end of September 2026 foreigners held 70 trillion dollars of claims on the United States, and Americans held 47 trillion on everyone else. The difference, 23 trillion, is about 70 percent of a year's GDP. For decades people have asked how long that can go on. To answer, you need to know what makes the number move. Deficits do, but often they are not the main thing.

## The idea

Your net worth changes for two reasons: you save or overspend, and the things you own change in price. Countries are the same. If you borrow in your own currency and hold shares abroad, then a fall in your currency makes you *richer* in one respect: your foreign shares are worth more at home, and your debts have not moved.

Now suppose people are willing to lend to you cheaply, because your IOUs are the safest and easiest thing in the world to sell, while you invest the money in riskier things that pay more. You can owe more than you own, and still collect more than you pay. That was the position of the United States for a long time. It is called a privilege, and it is really a banker's margin: it pays well until risky assets fall, or until your own shares, which foreigners own, do better than theirs.

## The formal version

The [**net international investment position**](../reference.md#net-international-investment-position) is $W = A - L$: assets abroad less liabilities to foreigners. It moves by

$$W_{t} = W_{t-1} + CA_t + VAL_t.$$

*In words:* last year's position, plus the current account, plus [**valuation effects**](../reference.md#valuation-effects), which are changes in the price or exchange rate of what is already held.

**As a share of GDP.** Use lower case for ratios and let nominal GDP grow at $g$. Without valuation effects $w_t = \dfrac{w_{t-1}}{1+g} + ca$. The position stays constant when

$$\boxed{\ ca = \frac{g}{1+g}\,w\ }\qquad\text{and a constant } ca \text{ leads to}\quad w \to ca\,\frac{1+g}{g}.$$

*In words:* growth shrinks an old debt relative to income, so a debtor country can run a deficit forever and stay equally indebted. A deficit of any constant size leads to a finite position.

(GDP and the deficit are measured in the same year, and $w$ at its end.)

**The [stabilizing trade balance](../reference.md#stabilizing-trade-balance).** Let foreign assets $a$ pay $y_A$ and liabilities $\ell$ cost $y_L$. Leaving out transfers, $ca = tb + y_A a - y_L\ell$, so

$$tb = \frac{g}{1+g}\,w - (y_A a - y_L\ell).$$

*In words:* the trade deficit a country can keep is what growth allows, plus its net income from abroad. The difference $y_A - y_L$ is the [**exorbitant privilege**](../reference.md#exorbitant-privilege), a phrase from 1960s France.

## Picture

![US external assets 143, liabilities 213, net −70 percent of GDP. After a 10 percent fall of the dollar, assets rise to 153 and the net position to −60.](assets/04-03-fig1.svg)

## Worked examples

**Example 1 (can it last?).** Take the US figures: $a = 143$, $\ell = 213$, $w = -70$, in percent of GDP, with nominal growth of 4 percent.

*Constant position:* $ca = \frac{0.04}{1.04}\times(-70) = -2.7$ percent of GDP. The actual deficit was 4.4 percent in the third quarter of 2026, so without valuation gains the position gets worse. If the deficit stayed at 5 percent, $w$ would approach $-5\times1.04/0.04 = -130$.

*With privilege.* If assets earn 5 percent and liabilities cost 3, net income is $7.15 - 6.39 = +0.8$. The sustainable trade balance is $-2.7 - 0.8 = -3.5$ percent of GDP.

*Without it.* If both pay 4 percent, net income is $-2.8$, and the sustainable trade balance is $-2.7 + 2.8 = +0.1$. The privilege is worth 3.6 percent of GDP a year in imports.

Which is it now? For most of the past half-century net investment income was positive in spite of the debt. In the second quarter of 2026 the primary-income balance, which is mostly investment income, was slightly negative, $-18$ billion dollars. The margin has narrowed a great deal.

**Example 2 (why you'd care): trillions that nobody traded.** Suppose the dollar falls 10 percent against everything. Roughly two-thirds of US foreign assets are not in dollars, and nearly all its liabilities are. Assets gain $\frac23\times143\times0.10\approx10$ percent of GDP. The rest of the world's net claim on America has shrunk by that much without any default. A country whose debts are in dollars cannot do this: a fall in its currency makes it *poorer* (P2).

The effect can go the other way. Andrew Atkeson, Jonathan Heathcote and Fabrizio Perri found that most of the fall in the US position since 2007 came from valuation and not from borrowing. American shares rose far more than foreign ones, and foreigners own a large part of them. Americans did well, and so did those foreigners.

And measurement matters. In March 2026 the position at the end of 2025 was published as $-27.5$ trillion dollars. In June, after an annual revision that among other things changed how foreign-owned US companies are valued, it was $-21.9$ trillion. A difference of 5.7 trillion is five years of current-account deficits. Keep that in mind when someone draws a line through this series and extends it.

## Watch out

- **You might think** a negative position means the country is poor or insolvent. The United States owes 70 percent of one year's income, against domestic wealth of several years' income. The question is the terms on which the debt is held.
- **You might think** foreigners hold all this because they trust American policy. They hold it because it is easy to sell in a crisis, is accepted as collateral everywhere, and there is no comparable alternative of the same size. That can persist through a lot of bad policy, and nobody knows how much.
- **You might think** valuation gains are free money. A country that gains predictably from depreciation will be charged for it in advance, through higher interest rates. Gains come from surprises.

## One-liner

> External wealth moves with deficits and with prices; growth lets a debtor run a deficit forever, and earning more on assets than you pay on debts lets it run a larger one, for as long as lenders agree.

## Problems

**P1 (🟢)** A country has $w = -50$ percent of GDP and nominal growth of 5 percent. What current account keeps $w$ constant? If it runs a deficit of 4 percent forever, where does $w$ go?

**P2 (🟡)** Country R has assets of 100 (all in foreign currency) and liabilities of 150 (half in foreign currency). Country E has assets of 20 (all in foreign currency) and liabilities of 70 (all in foreign currency). Both have $w = -50$. The home currency falls 20 percent, so that each unit of foreign currency is worth 20 percent more. Find both new positions. (Ignore the change in GDP.) Which country's central bank can let the currency fall in a crisis?

**P3 (🔴, optional)** Let assets and liabilities both pay $r$ on last year's position. (a) Show that the stabilizing trade balance is $tb = -\dfrac{r - g}{1+g}\,w$. (b) For $w = -70$ and $g = 4$ percent, find it at $r = 2$, $4$ and $6$ percent. (c) Lenders become nervous and raise $r$ from 2 to 6. By how much must the trade balance rise, and what does this suggest about the phrase "sustainable as long as conditions hold"?

<details>
<summary>Solutions</summary>

**P1.** $ca = \frac{0.05}{1.05}\times(-50) = -2.4$ percent. With a deficit of 4, $w \to -4\times1.05/0.05 = -84$ percent.

**P2.** R: assets 120, liabilities $75\times1.2 + 75 = 165$, so $w = -45$. E: assets 24, liabilities 84, so $w = -60$. R gains 5 and E loses 10 from the same depreciation. R can let its currency absorb a shock. For E a depreciation raises its debts just when it needs relief, which is [5.4](05-04-sudden-stops-reserves-and-capital-controls.md)'s problem.

**P3.** (a) Last year's position grows by $r$, GDP grows by $g$, and the trade balance is added: $w_t = \dfrac{1+r}{1+g}\,w_{t-1} + tb$. Setting $w_t = w_{t-1} = w$ gives $tb = \left(1 - \dfrac{1+r}{1+g}\right)w = -\dfrac{r-g}{1+g}\,w$ ✓.

(b) $r = 2$: $-1.35$. $r = 4$: 0. $r = 6$: $+1.35$ percent of GDP. (Example 1 gave $+0.1$ at 4 percent because it applied returns to this year's position, not last year's.)

(c) By 2.7 percent of GDP, permanently, with no change in the debt. Whether a position is sustainable depends on the interest rate, and the interest rate depends on whether lenders think it is sustainable. That circle is what makes debt crises possible ([5.3](05-03-the-crisis-that-causes-itself.md), [`economics-of-debt` 6.5](../../economics-of-debt/lessons/06-05-self-fulfilling-debt-crises.md)).

</details>

## Flashback

**From [4.1](04-01-the-balance-of-payments.md) (The balance of payments):** Private saving is 180, investment 210, and the government's budget deficit 50. The country receives net investment income of 15 and pays net transfers of 5. Find the current account and the trade balance.

<details>
<summary>Solution</summary>

$CA = 180 - 50 - 210 = -80$. $TB = -80 - 15 + 5 = -90$.

</details>

## Connections

- **Backward:** [4.2](04-02-borrowing-from-the-world.md) chose a deficit for one period. This adds them up, and adds the price changes the two-period model left out.
- **Forward:** [5.4](05-04-sudden-stops-reserves-and-capital-controls.md) is what happens when the lending stops. [5.6](05-06-reading-an-episode-the-us-tariffs-since-2025.md) asks what a falling dollar did in 2025.
- **Sideways:** The arithmetic is [`macro-refresher` 5.2](../../macro-refresher/lessons/05-02-fiscal-policy-and-the-debt.md)'s debt dynamics with foreigners as the creditors. Why poorer countries cannot borrow in their own money is [original sin](../../economics-of-debt/lessons/06-01-the-transfer-problem-and-original-sin.md).
