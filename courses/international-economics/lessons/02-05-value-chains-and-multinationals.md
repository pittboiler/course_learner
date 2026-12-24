# International Economics · Lesson 2.5: Value chains and multinationals

> ⏱ ~15 min · Module 2: Firms, distance, and the size of the gains · Builds on: [1.5 Stolper–Samuelson: the long run](01-05-stolper-samuelson-the-long-run.md), [2.2 Which firms export](02-02-which-firms-export.md), [2.3 Gravity](02-03-gravity.md) · Unlocks: [3.2 The optimal tariff, and who pays](03-02-the-optimal-tariff-and-who-pays.md), [5.6 Reading an episode: the US tariffs since 2025](05-06-reading-an-episode-the-us-tariffs-since-2025.md)

## Why this matters

A phone arrives from China and customs records a few hundred dollars of imports "from China". Much of that money went on to Japan, South Korea, Taiwan and the United States itself. About half of world trade now moves inside chains like this one. If you read trade statistics without knowing it, you will misjudge who depends on whom, and what a tariff hits.

## The idea

Trade statistics record a good at its full price every time it crosses a border. If parts cross once and come back inside a finished product, they are counted twice. That is fine for customs and misleading for almost everything else. The question "who earned this money?" needs **value added**: what each country put in.

Chains change what a tariff does. Tax the finished good and you protect the assembler. Tax the parts and you *hurt* the assembler, who now competes with foreign rivals who buy parts at world prices. A country that taxes both may be protecting one industry by sinking another, and the published tariff on the final good tells you nothing about which.

Finally, the best firms have a third choice besides selling at home and exporting. They can build a plant abroad. That saves the freight and the tariff, and costs a second factory.

## The formal version

**[Value-added trade](../reference.md#value-added-exports).** For each good, follow the final price back to the countries that earned it. Gross exports count every crossing. Value-added exports count what a country contributed to what foreigners finally bought.

**[Effective protection](../reference.md#effective-rate-of-protection).** Let a producer buy inputs worth a share $a$ of the free-trade price of the output. If the output has tariff $t$ and inputs have tariff $t_m$, then value added per unit goes from $1 - a$ to $(1 + t) - a(1 + t_m)$, so it changes by the fraction

$$\boxed{\ ERP = \frac{t - a\,t_m}{1 - a}\ }$$

*In words:* the protection an industry gets is the tariff on what it sells, less the tariff on what it buys, spread over the part it actually does itself. If that part is small, a small tariff goes a long way, in either direction.

**[Proximity against concentration](../reference.md#proximity-concentration-trade-off).** Use [2.2](02-02-which-firms-export.md)'s firm. To serve a foreign market it can export, or open a plant there at fixed cost $f_I > f_x$ and avoid the trade cost:

$$\pi_{\text{export}} = dB\varphi^{\sigma-1} - f_x, \qquad \pi_{\text{plant}} = B\varphi^{\sigma-1} - f_I.$$

*In words:* exporting keeps production in one place and pays freight on every unit; a foreign plant pays once and sells freely. The plant wins when the firm is good enough:

$$\varphi_I^{\,\sigma-1} = \frac{f_I - f_x}{(1 - d)B}.$$

*In words:* the extra fixed cost, divided by the business that trade costs were eating.

## Picture

![Asta ships parts worth 100 to Brel, which adds 30 and ships 130 to Coria. Customs records 230 of exports; people earned 130.](assets/02-05-fig1.svg)

## Worked examples

**Example 1 (who has a deficit with whom?).** In the picture, Coria's trade statistics show a deficit of 130 with Brel and none with Asta. In value added, the deficit is 30 with Brel and 100 with Asta. The *total* is 130 both ways: how you count changes the partners, not the sum.

The famous case is the iPhone 3G in 2009. Yuqing Xing and Neal Detert found that Chinese assembly earned 6.50 dollars per phone, about 4 percent of a factory cost of roughly 179 dollars. The phone still added 1.9 billion dollars to the measured US deficit with China that year. China's part has grown a great deal since, but the general point stands. When the US deficit with China fell by 93 billion dollars in 2025, its deficits with Vietnam and Taiwan rose by 55 and 73 billion. Much of Taiwan's rise was computers for data centers. Some of Vietnam's was Chinese parts taking a different road.

**Example 2 (why you'd care): when protection backfires.** A bicycle maker sells at a world price of 100 and buys 60 of parts and steel, so it adds 40 itself.

| Tariff on bicycles | Tariff on inputs | Value added | $ERP$ |
|---|---|---|---|
| 10% | 0 | $110 - 60 = 50$ | $+25\%$ |
| 10% | 10% | $110 - 66 = 44$ | $+10\%$ |
| 10% | 25% | $110 - 75 = 35$ | $-12.5\%$ |

In the last row the bicycle industry has a tariff wall and is worse off than under free trade. Something like this happened with the US tariffs of 2018 on steel, aluminum and Chinese goods. Aaron Flaaen and Justin Pierce at the Federal Reserve found that manufacturing industries more exposed to the 2018 tariffs saw employment *fall* relative to others: dearer inputs and foreign retaliation outweighed the protection. Far more people work with steel than make it.

**Who builds abroad?** Take $\sigma = 3$, $B = 1$, $f_x = 4$, $d = 1/2.25$ as in [2.2](02-02-which-firms-export.md), and $f_I = 24$. Then $\varphi_I^2 = 20/(1 - 0.444) = 36$, so $\varphi_I = 6$. Firms below 3 stay home, firms from 3 to 6 export, and the very best build a plant. That matches the data: multinationals are fewer, larger and more productive than exporters. In 2024 half of all US goods imports came from a related company, such as a firm's own foreign plant.

## Watch out

- **You might think** value-added accounting shows bilateral deficits are "fake". They are real payments. They are a poor guide to who earns the income and who would be hurt by a tariff, and there is no reason for either version to be zero ([4.1](04-01-the-balance-of-payments.md)).
- **You might think** a multinational's foreign plant replaces home jobs one for one. If the plant avoids a tariff, it replaces exports. If it makes labor-intensive parts cheaply, it can make the home firm more competitive and its home work force larger. Both happen.
- **You might think** taxing each stage a little is mild. A part that crosses the border four times pays four times: at 5 percent a crossing, $1.05^4 = 1.22$. Deep chains exist only where barriers are very low, as inside Europe.

## One-liner

> Goods are counted every time they cross a border but earned only once, and a tariff on what you buy is a tax on what you sell.

## Problems

**P1 (🟢)** A shirt sells for 50 at the world price and uses 35 of cloth and thread. (a) Find the effective protection from a 12 percent tariff on shirts alone. (b) Cloth and thread now also get a 20 percent tariff. Recompute.

**P2 (🟡)** Mine sells ore worth 20 to Smelter. Smelter sells metal worth 70 to Maker. Maker sells machines worth 200, of which 150 go to a fourth country, User, and 50 are sold at home. (a) Find total gross exports. (b) Find each country's value added in User's purchase. (c) User's government is worried about its deficit with Maker. What does value-added accounting say?

**P3 (🔴, optional)** With $\sigma = 3$, $B = 1$, $f_x = 4$ and $f_I = 24$, a new tariff raises the cost of exporting from $\tau = 1.5$ to $\tau = 2$. (a) Find the new export and plant cutoffs. (b) Which firms change what they do, and how? (c) The importing country's president celebrates the new plants. Which firms and which workers does the celebration leave out?

<details>
<summary>Solutions</summary>

**P1.** $a = 0.7$. (a) $0.12/0.3 = 40$ percent. (b) $(0.12 - 0.7\times0.20)/0.3 = -0.02/0.3 = -6.7$ percent. The shirt industry is now worse off than with no tariffs at all.

**P2.** (a) $20 + 70 + 150 = 240$. (b) Three-quarters of the machines go to User, so three-quarters of each country's contribution does: Mine $0.75\times20 = 15$, Smelter $0.75\times50 = 37.5$, Maker $0.75\times130 = 97.5$. Total $150$ ✓. (c) The deficit with Maker is 97.5 rather than 150. User also runs value-added deficits of 37.5 with Smelter and 15 with Mine. A tariff on Maker's machines would hit all three.

**P3.** (a) $d = 1/4$. Export cutoff: $\varphi_x^2 = 4\times4 = 16$, so $\varphi_x = 4$. Plant cutoff: $\varphi_I^2 = 20/0.75 = 26.7$, so $\varphi_I = 5.16$.

(b) Firms between 3 and 4 stop exporting and leave the foreign market. Firms between 4 and 5.16 keep exporting and sell less. Firms between 5.16 and 6 switch from exporting to building: they "jump the tariff".

(c) The plants are real. Left out: buyers who lose the varieties of the firms between 3 and 4 and pay more for those between 4 and 5.16, home producers who bought those goods as inputs, and the new plants' own disadvantage, because each now pays a fixed cost that was not worth paying at the old trade cost. Left out too are the exporting country's workers, whose sales fall or whose jobs move to the new plants. And if the new plants import parts, the tariff hits them as well.

</details>

## Flashback

**From [2.3](02-03-gravity.md) (Gravity):** Two countries sign an agreement that a study says raises their trade by 35 percent. The trade elasticity is 5. What cut in trade costs is that equivalent to?

<details>
<summary>Solution</summary>

$1.35^{1/5} = 1.062$, so it is like removing a trade cost of about 6 percent. (In logs: $\ln1.35/5 = 0.300/5 = 0.060$.)

</details>

## Connections

- **Backward:** Effective protection is [1.5](01-05-stolper-samuelson-the-long-run.md)'s cost-share arithmetic with a purchased input in place of a factor. The plant cutoff adds a third line to [2.2](02-02-which-firms-export.md)'s picture.
- **Forward:** [3.1](03-01-tariffs-and-quotas-in-a-small-country.md) starts the analysis of tariffs properly. [5.6](05-06-reading-an-episode-the-us-tariffs-since-2025.md) applies this lesson to 2025, when parts and finished goods were taxed together.
- **Sideways:** Where a multinational books its *profit* is a separate question from where it builds, and [tax competition](../../public-economics/lessons/08-03-tax-competition.md) is about that. [The production-efficiency theorem](../../public-economics/lessons/04-03-production-efficiency-diamond-mirrlees.md) gives a general reason not to tax inputs.
