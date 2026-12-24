# International Economics · Lesson 4.4: Price levels and the real exchange rate

> ⏱ ~15 min · Module 4: Deficits, wealth, and exchange rates · Builds on: [1.2 Wages, many goods, and trade costs](01-02-wages-many-goods-and-trade-costs.md), [`macro-refresher` 5.3](../../macro-refresher/lessons/05-03-exchange-rates-and-parity.md) · Unlocks: [4.6 Overshooting](04-06-overshooting.md), [5.5 Currency unions](05-05-currency-unions.md)

## Why this matters

India's economy was worth about 4 trillion dollars in 2025, or about 17 trillion, depending on how you convert rupees. Both numbers are correct. A haircut in Mumbai costs a fraction of one in Zurich, and it is the same haircut. This lesson explains why poor countries are cheap, why that is not a bargain waiting to be exploited, and which of the two numbers to use for which question.

## The idea

Things that can be shipped, such as phones and wheat, cost roughly the same everywhere. If they did not, someone would ship them. Haircuts cannot be shipped.

A barber in Zurich cuts no more heads an hour than one in Mumbai. But the Zurich barber could have been a pharmacist or a machinist, whose work is worth a lot in world markets, so nobody will cut hair in Zurich for a Mumbai wage. The barber's pay is set by what *other* people in that city can produce for export. So where factories are productive, wages are high, and everything that needs local labor is dear.

Rich countries are expensive because they are good at making *tradable* things and only slightly better at cutting hair.

## The formal version

Two sectors: tradables $T$ and nontradables $N$ ([recall 1.2](../reference.md#nontraded-goods)). A worker makes $z_T$ units of tradables or $z_N$ of nontradables per hour. (These are productivities, so $z = 1/a_L$.)

- [**Law of one price**](../reference.md#law-of-one-price), for tradables only: $P_T = e P_T^*$.
- One wage in each country, equal to the value of an hour's output: $w = P_T z_T = P_N z_N$.

The second line gives $\dfrac{P_N}{P_T} = \dfrac{z_T}{z_N}$. *In words:* services are dear where factories are productive.

Let the price level be $P = P_T^{1-\gamma}P_N^{\gamma}$, where $\gamma$ is the share of nontradables in spending. Then $P = P_T(z_T/z_N)^\gamma$, the same holds abroad, and dividing,

$$\boxed{\ \frac{P}{eP^*} = \frac1q = \left(\frac{z_T/z_N}{z_T^*/z_N^*}\right)^{\gamma}\ }$$

Here $q = eP^*/P$ is the real exchange rate; up means home goods are cheaper.

*In words:* a country's price level relative to others depends on how much better it is at tradables than at nontradables, compared with them. This is the [**Balassa–Samuelson effect**](../reference.md#balassa-samuelson-effect).

In growth rates, with $g$ for productivity growth,

$$-\frac{\Delta q}{q} \approx \gamma\,\big[(g_T - g_N) - (g_T^* - g_N^*)\big].$$

*In words:* a country catching up in its export industries has a real appreciation on the way. It can come through a stronger currency or through higher inflation.

## Picture

![Price level relative to the US against income per person for sixteen countries. It mostly rises, from 0.15 to 0.29 for Egypt, India and Indonesia to 1.12 and 1.18 for Switzerland and Iceland.](assets/04-04-fig1.svg)

## Worked examples

**Example 1.** Richland's workers are five times as productive in tradables as Poorland's, and equally productive in services. Half of spending is on services, $\gamma = 0.5$.

*Wages:* five times as high in Richland, since tradables cost the same. *Services:* five times as dear. *Price level:* Poorland's is $5^{-0.5} = 0.45$ of Richland's.

*Real income:* a Poorland worker earns one-fifth as much at the market exchange rate, but $0.2/0.45 = 0.45$ as much in terms of what it buys. **The gap at market rates overstates the gap in living standards**, here by more than two to one.

Now look at the dots. India's price level is 0.23 of America's. The model gets the direction right, and the rough size, with only one idea in it.

**Example 2 (why you'd care): two sizes of India.** In 2025 India's income per person was about 11,800 dollars at [purchasing-power parity](../reference.md#purchasing-power-parity) (PPP) and $11{,}800\times0.229 = 2{,}700$ at market rates. When do you use which?

- *How well do people live?* PPP. A meal is a meal.
- *How much oil, how many jet engines, how much dollar debt can it pay for?* Market rates. The seller of a jet engine does not accept haircuts.
- *Is it a rival to a larger power?* Neither alone. Soldiers and shipyard labor are paid at local prices, and imported chips at world prices.
- *How big is the world economy?* At market rates the rich countries' share looks larger. At PPP China's economy is larger than America's. At market rates it is not.

Beware of anyone who picks whichever serves the argument without saying so.

*And growth.* Suppose Poorland's tradable productivity grows 6 percent a year and its services 2, against Richland's 2 and 1. Its price level rises relative to Richland's by $0.5\times[(6-2)-(2-1)] = 1.5$ percent a year. If its currency is pegged to Richland's, it will have 1.5 points more inflation *without any policy error*. Ireland, Slovakia and Latvia lived through a version of that inside or on the way into the euro, mixed with a credit boom, and it was hard to tell the two apart ([5.5](05-05-currency-unions.md)).

## Watch out

- **You might think** a cheap country has an undervalued currency. Compare it with countries of similar income. A price level of 0.3 is normal for a poor country and would be astonishing for a rich one.
- **You might think** real exchange rates move because of haircuts. Over *decades* and between rich and poor countries, that is a large part of it. Between rich countries and over months, the real exchange rate moves because $e$ does, and even the prices of tradables drift apart. Shops, brands and local costs separate markets. Sticky prices do too, which is [4.6](04-06-overshooting.md).
- **You might think** the law of one price holds for anything you can ship. For wheat and copper, nearly. For a car or a pair of jeans, differences of 20 or 30 percent across borders last for years.

## One-liner

> Trade equalizes the price of what can be shipped, wages follow productivity in those things, and so whatever must be done on the spot is dear in rich countries.

## Problems

**P1 (🟢)** Country A is 4 times as productive as country B in tradables and 1.5 times as productive in nontradables, and $\gamma = 0.6$. (a) Find A's price level relative to B's. (b) Find wages and real wages in A relative to B.

**P2 (🟡)** In 2025 India's price level was 0.229 and Germany's 0.802, with the US at 1. Income per person at PPP was 11,800 and 76,400 dollars. (a) Find Indian income relative to German at PPP and at market rates. (b) An Indian nurse considers moving to Germany for two years to send money home. Which comparison matters for the savings sent, and which for the living costs while there?

**P3 (🔴, optional)** A catching-up country has pegged its currency to that of its rich partner. Its inflation is 3.5 percent, against the partner's 2. Its finance minister says the difference is Balassa–Samuelson and harmless. A critic says the economy is overheating and exports are being priced out. (a) What would you look at to tell? (b) Suppose productivity in tradables is growing 3 points faster than the partner's, wages 7 points faster, and services productivity equally in both. What do you conclude?

<details>
<summary>Solutions</summary>

**P1.** (a) $(4/1.5)^{0.6} = 2.667^{0.6} = 1.80$. (b) Wages are 4 times as high (tradables cost the same). Real wages are $4/1.80 = 2.22$ times as high.

**P2.** (a) At PPP: $11{,}800/76{,}400 = 15$ percent. At market rates multiply by the ratio of price levels, $0.229/0.802 = 0.286$: $4.4$ percent.

(b) Savings sent home are earned in euros at market rates and spent at Indian prices, so each euro buys 3.5 times as much as in Germany. Living costs are paid at German prices. That is why a migrant can live modestly abroad and support a household at home. The gain comes from working where the tradables sector is productive.

**P3.** (a) Look at the tradable sector. In the harmless story, wages rise in line with tradable productivity, so the labor cost of a unit of exports does not rise relative to the partner's, and services alone get dearer. In the critic's, wages rise faster than tradable productivity, exports lose ground and the current account worsens.

(b) Unit labor costs in tradables are rising $7 - 3 = 4$ points a year faster than the partner's. Only 3 points of wage growth are covered. The critic is right, although part of the inflation gap would exist in any case. With the peg, there is no exchange rate to correct it.

</details>

## Flashback

**From [1.2](01-02-wages-many-goods-and-trade-costs.md) (Many goods, wages, and trade costs):** Foreign needs, relative to Home, 6, 4, 2 and 1 times as many hours for goods A, B, C and D. Home's relative wage is $w/w^* = 2.4$. (a) Who makes what with free trade? (b) With an iceberg cost $\tau = 1.25$, which goods are not traded?

<details>
<summary>Solution</summary>

(a) Home makes goods where $a^*/a > 2.4$: A and B. Foreign makes C and D.

(b) At this relative wage, Home makes a good for itself if $a^*/a > 2.4/1.25 = 1.92$, and Foreign makes a good for itself if $a^*/a < 2.4\times1.25 = 3$. Both hold only for C ($2$), so C is not traded. Home exports A and B, and imports D.

</details>

## Connections

- **Backward:** The wage link is [1.2](01-02-wages-many-goods-and-trade-costs.md)'s relative wage, and nontraded goods first appeared there as goods that trade costs keep at home.
- **Forward:** [5.5](05-05-currency-unions.md) asks what happens to such a country inside a currency union. [4.6](04-06-overshooting.md) explains the movements this lesson cannot.
- **Sideways:** [`macro-refresher` 5.3](../../macro-refresher/lessons/05-03-exchange-rates-and-parity.md) introduced PPP and its slow half-life. When services get dearer *over time* in one country for the same reason, it is called Baumol's cost disease. International comparisons of poverty use PPP throughout, so a revision of price surveys can move hundreds of millions of people across a poverty line. Why a pull this slow takes most of a century of data to detect is worked out in [`time-series` 3.2](../../time-series/lessons/03-02-testing-for-a-unit-root.md), P3.
