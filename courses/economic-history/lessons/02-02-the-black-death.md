# Economic History · Lesson 2.2: The Black Death

> ⏱ ~15 min · Module 2: The world before growth · Builds on: [2.1 The Malthusian trap](02-01-the-malthusian-trap.md), [1.4 How do we know?](01-04-how-do-we-know.md) · Unlocks: [2.4 Free or bound?](02-04-free-or-bound.md)

## Why this matters

In the summer of 1348 a ship brought the plague to the south coast of England. Three years later close to half of the people were dead. No war has ever done anything like it to England.

It was a catastrophe for those who lived through it. For an economist it is also a rare thing: a huge change in one number, the number of people, while fields, tools and knowledge stayed as they were. If the model of [2.1](02-01-the-malthusian-trap.md) is right, we know what must follow. The survivors must get richer. And then, slowly, they must get poor again. Did they?

## The idea

After the plague there was the same land and half the hands. So each hand had more to work with, and each lord had fields and nobody to plough them. Workers became scarce and could ask for more. Land became plentiful and rents fell.

The people who used to be paid and the people who used to pay understood this very well. In 1351 the English parliament passed the **Statute of Labourers**. It ordered workers to accept the wages of five years before and made it a crime to refuse work at that price. Courts fined workers by the thousand, and wages rose anyway.

Then the model's second half begins. Well-fed people have more children. As their number recovers, the gain should melt away. In England it took very long, because plague came back again and again for a century. Around 1450 there were fewer people than right after the first wave.

## The formal version

Suppose that output is shared between land and labor with a land share $\alpha$, as in $Y = B\,T^{\alpha}L^{1-\alpha}$. Then the wage moves as

$$\boxed{\ \frac{w_1}{w_0} = \left(\frac{L_0}{L_1}\right)^{\alpha}, \qquad \frac{\text{rent}_1}{\text{rent}_0} = \left(\frac{L_1}{L_0}\right)^{1-\alpha}\ }$$

*In words:* when workers become scarce their pay rises, by more the more land matters, and the income of land falls. This is the [**factor scarcity**](../reference.md#factor-scarcity) rule.

## Picture

![England from the 1300s to the 1690s. Population falls by half around 1350 and stays low until 1500, then doubles. Real wages do the opposite: they double by the 1440s and fall back by 1600. Output per person rises after the plague and does not fall back.](assets/02-02-fig1.svg)

## Worked examples

**Example 1: how large should the raise be?** Let land and labor each earn half, so $\alpha = \tfrac12$, and let half of the people die.

$$\frac{w_1}{w_0} = 2^{1/2} = 1.41, \qquad \frac{\text{rent}_1}{\text{rent}_0} = \left(\tfrac12\right)^{1/2} = 0.71.$$

Workers who survive earn 41 percent more. Landlords lose 29 percent. Total output falls by the same 29 percent.

**Example 2 (why you'd care): what the English data say.**

| Decade | People (millions) | Daily real wage | Output per person |
|---|---|---|---|
| 1340s | 4.6 | 100 | 100 |
| 1350s | 2.6 | 136 | 126 |
| 1400s | 2.1 | 182 | 140 |
| 1440s | 1.9 | 218 | 136 |
| 1600s | 4.3 | 110 | 145 |

*The 1340s are set to 100. People: the ten-year average, so it includes the plague of 1349.*

Three readings, each with a lesson.

*The first half of the model passes.* From the 1340s to the 1400s population fell to 45 percent of its old level and the daily wage rose by 82 percent. That fits $\alpha = \ln 1.82/\ln 2.22 = 0.75$.

*The size is in doubt.* Output per person rose by only 40 percent, which fits $\alpha = 0.43$. We met this gap in [1.4](01-04-how-do-we-know.md). Day wages may overstate the gain if people chose to work fewer days.

*The second half passes for wages and fails for output.* By the 1600s the population was nearly back, and so was the wage: up just 10 percent on the 1340s. That is the trap at work. But output per person was still 45 percent higher. With as many people as before the plague, England produced far more. Something had changed that the model does not contain: more wool and cattle, more trade, more days of work, more people in towns. The English were already leaving the trap, long before any steam engine.

## Watch out

- **You might think** the plague made people rich at once. In the 1350s prices jumped too, and lords fought back. Wages took two generations to reach their height.
- **You might think** the same plague had the same effect everywhere. In Italy much of the gain was lost again by 1600, with no lasting rise in output. In parts of eastern Europe and in Egypt, peasants ended up with *less*. Scarce workers can be paid more, or they can be tied down. [2.4](02-04-free-or-bound.md) asks which.
- **You might think** this shows that population loss is good for an economy. The survivors' income rose because land was the bottleneck. In a modern economy, where ideas and markets grow with the number of people, the sum comes out differently.

## One-liner

> The plague halved the number of workers and raised the price of work, just as the Malthusian model says, but England kept a part of the gain that the model would have taken back.

## Problems

**P1 (🟢)** In a region land and labor each earn half of output. A plague kills 36 percent of the people. (a) By how much does the wage rise? (b) By how much does total rent fall? (c) A lord proposes to cut each tenant's rent by a tenth to keep them. Is that likely to be enough?

**P2 (🟡)** In Example 1 a law now holds the wage at its old level. Take $Y = 20\sqrt{L}$, with 100 workers before and 50 after, so that the wage is $10/\sqrt{L}$. (a) At the old wage, how many workers would the lords together like to hire? (b) How many are there? (c) What will a lord with an empty barn do, whatever the law says? (d) Which lords gain most from strict enforcement?

**P3 (🔴, optional)** "Between the 1340s and the 1600s wages came back to where they started, so the plague made no difference in the long run." (a) Use the table to argue for this. (b) Use it to argue against. (c) Name two things you would like to know about the years 1350 to 1600 to decide whether the plague *caused* the lasting rise in output per person, or whether it would have come anyway.

<details>
<summary>Solutions</summary>

**P1.** (a) $0.64^{-1/2} = 1.25$: up 25 percent. (b) $0.64^{1/2} = 0.8$: down 20 percent. (c) Total rent falls by 20 percent with the same land, so rent per acre falls by a fifth. A lord who gives a tenth is still dearer than the neighbors will soon be. Expect him to give more, or to lose tenants.

**P2.** (a) The old wage is $10/\sqrt{100} = 1$. At a wage of 1 they want $\sqrt{L} = 10$, so 100 workers. (b) 50. (c) Offer more in secret: a better meal, a cottage, a "gift", a higher rate in kind. Every lord gains by poaching, so the cap leaks. (d) Lords who would lose workers in open bidding: those with poor land or bad reputations, and small gentry who had to hire. The greatest lords could often afford to pay.

**P3.** (a) Wage 110 against 100 and population 4.3 against 4.6: by the trap's own two numbers, the shock has worn off. (b) Output per person is at 145. If that comes from new kinds of farming, more trade and more regular work which began when labor was scarce, the plague left a mark. (c) For example: whether output per person was already rising before 1348 (it was not, much), whether regions that lost more people changed more, and whether the change to sheep and cattle came first where labor was scarcest. The comparison between regions is the strongest, because all of them share whatever else happened in England.

</details>

## Flashback

**From [2.1](02-01-the-malthusian-trap.md):** Births are $12 + 8w$ and deaths $48 - 10w$ per 1,000. Find the income at which population stands still. A plague raises $w$ to 3 for the survivors. How fast does the population then grow?

<details>
<summary>Solution</summary>

$12 + 8w = 48 - 10w$ gives $w^{*} = 2$. At $w = 3$ births are 36 and deaths 18, so the population grows by 18 per 1,000, or $1.8$ percent a year. (If plague returns every few years, deaths are higher and the recovery stalls. That is what England saw.)

</details>

## Connections

- **Backward:** This is [2.1](02-01-the-malthusian-trap.md) run as an experiment, with the measurement doubts of [1.4](01-04-how-do-we-know.md).
- **Forward:** [2.4](02-04-free-or-bound.md) explains why the same shock freed peasants in the west and bound them in the east.
- **Sideways:** The wage rule is the marginal product of labor from [`macro-refresher` 2.1](../../macro-refresher/lessons/02-01-production-and-who-gets-what.md). The same disease had come once before, in 541, and historians still argue about how many it killed: [`roman-empire` 7.4](../../roman-empire/lessons/07-04-the-plague-of-541.md). The plague in Constantinople in 1347, in an empire already ruined by civil war, belongs to [`byzantium` 8.1](../../byzantium/lessons/08-01-jewels-of-glass.md).
