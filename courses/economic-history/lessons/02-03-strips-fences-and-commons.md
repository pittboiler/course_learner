# Economic History · Lesson 2.3: Strips, fences and commons

> ⏱ ~15 min · Module 2: The world before growth · Builds on: [1.2 What a wage could buy](01-02-what-a-wage-could-buy.md) · Unlocks: [2.5 Markets before machines](02-05-markets-before-machines.md), [7.4 The Soviet experiment](07-04-the-soviet-experiment.md)

## Why this matters

Fly over the middle of England in your mind in the year 1300. The fields have no hedges. Each great field is cut into hundreds of narrow strips, and one family's land lies scattered over all of them: a strip here, two there, one on the far hill. A farmer loses hours just walking from strip to strip. Everyone must sow and harvest at the same time. It looks like madness, and it lasted for more than five hundred years, over much of Europe.

When people keep doing something odd for centuries, economists get curious. Perhaps it solved a problem that we do not see.

## The idea

Here is one problem: a bad harvest kills. A family that eats almost everything it grows cannot afford one failure.

Now, a wet year ruins the low clay and spares the hill. Hail flattens one end of the village and misses the other. If all your land lies in one spot, your year is all good or all bad. If it lies in ten spots, some will do well. The scattered strips are an insurance policy, written in mud.

Insurance has a premium. Walking, turning the plough, quarreling at every boundary and moving at the speed of the slowest neighbor cost output. Deirdre McCloskey, who put this case, reckoned the loss at about 10 percent.

There is a second part to the system: the **commons**. After harvest, and on the rough land all year, everybody's animals grazed together. A field that is shared needs rules, and villages had them: how many sheep each house could keep, and on which day they went out.

Then came **enclosure**. The strips were gathered into compact farms with hedges, and common rights ended. Some of it happened by agreement, and from about 1750 to 1830 thousands of acts of parliament did the rest, over roughly a fifth of England. Yields could rise. But a cottager who had lived by a cow on the common now had neither cow nor common.

## The formal version

Let one spot yield on average $\mu$ with spread $\sigma$, and let yields in any two spots have correlation $\rho$. Land divided over $n$ spots has the spread

$$\boxed{\ \sigma_n = \sigma\sqrt{\frac{1 + (n-1)\rho}{n}}\ }$$

*In words:* [spreading out](../reference.md#risk-pooling) removes the part of the risk that is local. What is left, $\sigma\sqrt{\rho}$, is the weather that hits everyone.

Scattering is worth it when the fall in the chance of disaster matters more to the family than the lost average.

## Picture

![Possible harvests from one compact field and from four scattered strips. The compact field gives 6 or 14. The strips give between 5.4 and 12.6, mostly near 9, and fall below the hunger line of 7 once in sixteen years instead of every second year.](assets/02-03-fig1.svg)

## Worked examples

**Example 1: strips as insurance.** A spot gives 14 in a good year and 6 in a bad one, with equal chances. A family needs 7 to get through the winter. Take spots whose luck is independent, and let scattering cost 10 percent of output.

| Spots | Average harvest | Chance of falling below 7 |
|---|---|---|
| 1 | 10 | 1/2 |
| 2 | 9 | 1/4 |
| 4 | 9 | 1/16 |

With four spots a hungry year needs all four to fail: $\left(\tfrac12\right)^4 = \tfrac1{16}$. The family gives up a tenth of its food on average, and disaster goes from every second year to once in sixteen.

Is it a good deal? It depends on what else is on offer. Could the family store grain? Rats, rot and high interest made that dear. Could it borrow, or count on cousins? Some historians, looking at the harvest records of large estates, think that scattering bought too little safety for its price and that stored grain or village help did more. The logic is not in question. The size is.

**Example 2 (why you'd care): did enclosure raise output?** Compare parishes in 1830 that were enclosed by act of parliament with those that were not. The enclosed ones had yields only 3 percent higher. A triumph for hedges? Hardly.

But the parishes were not picked at random, and many of the others had already been enclosed by private agreement. A recent study therefore uses the luck of politics. A petition for enclosure went to a committee of parliament, and some committees were friendlier than others. The study asks how often petitions from similar, nearby parishes passed, which says something about the committee and little about the soil. For parishes whose enclosure hung on that luck, it finds yields about 45 percent higher.

The same study finds land ownership much more unequal where enclosure happened. So two old stories may both be right. Enclosure grew more grain, and it took from the poorest. When a gain is created and moved at the same time, "was it good?" has no answer until you say for whom.

(Do not read 45 percent as the effect everywhere. It holds for the places that luck decided. And the gap between 3 and 45 shows how much hangs on finding a fair comparison.)

## Watch out

- **You might think** a system that lasted for centuries must have been efficient. It must have been good enough for those who could change it. Changing it needed the consent of many, and some would have lost.
- **You might think** a common is always ruined by overgrazing. That is true of land open to *everyone*. A village common had members, limits and fines, and many lasted for centuries.
- **You might think** spreading risk always works. If $\rho$ is high it hardly does. Ten strips do not help against a summer in which it rains over the whole county.

## One-liner

> Scattered strips cost some grain every year and saved lives in the bad ones, and when they were swept away there was more grain, and fewer people owned it.

## Problems

**P1 (🟢)** A single field has a spread of $\sigma = 4$. (a) Find the spread for 4 independent spots. (b) Find it for 4 spots with correlation $0.5$. (c) Find the lowest spread that any number of spots can reach with correlation $0.5$.

**P2 (🟡)** The family of Example 1 can instead keep one field with an average of 10 and store grain. To be safe it must hold a reserve of 3 units. Each year the stored grain costs 30 percent of its amount, through rot, mice and the interest it could have earned. (a) What does this safety cost a year? (b) Compare with the scattering of Example 1. (c) What would make storage clearly better, and has that happened since?

**P3 (🔴, optional)** A village of 20 families produces 100 on open land and pays 20 of it in rent. After enclosure the land is let in five large farms. Output is 110 and rent is 45. (a) How much did output rise? How much did landowners gain? (b) What happened to everyone else's income? (c) A pamphlet says: "Rents doubled, which proves how much more productive enclosed land is." What is wrong? (d) What payment would have made nobody lose?

<details>
<summary>Solutions</summary>

**P1.** (a) $4/\sqrt4 = 2$. (b) $4\sqrt{\frac{1 + 1.5}{4}} = 4\times0.79 = 3.16$. (c) $4\sqrt{0.5} = 2.83$. Half of the correlation is enough to take most of the benefit away.

**P2.** (a) $0.3\times3 = 0.9$ units. (b) Scattering costs $1.0$ on average and still fails once in sixteen years. In these numbers storage is slightly better, as long as three bad years do not come in a row. (A bad year is one unit short, so a reserve of 3 covers two of them, even with the losses.) (c) Lower interest, dry barns, or a market where a family can sell in good years and buy in bad ones. All of that came with time. When it did, the reason for the strips was gone, and their cost was not.

**P3.** (a) Output rose by 10 percent. Landowners went from 20 to 45. (b) From 80 to 65, a loss of 15. (c) Rent rose by 25 and output by only 10. So 15 of the 25 was moved, not made. Rent measures what the owner can take, and before enclosure custom had kept a part from him. (d) At least 15 a year to those who farmed, worked and grazed there. The owners would still have gained 10. The acts did award some land to people with a formal right of common, but the plots were small and many cottagers had no such right on paper.

</details>

## Flashback

**From [2.2](02-02-the-black-death.md):** Land earns 40 percent of output. A plague cuts the population to 60 percent of what it was. By how much does the wage rise?

<details>
<summary>Solution</summary>

$(1/0.6)^{0.4} = 1.23$, so by 23 percent.

</details>

## Connections

- **Backward:** The hunger line here is the basket of [1.2](01-02-what-a-wage-could-buy.md).
- **Forward:** [7.4](07-04-the-soviet-experiment.md) and [7.5](07-05-chinas-two-turns.md) watch two governments abolish the family farm altogether.
- **Sideways:** The formula is the one behind a diversified portfolio in [`accounting-and-finance` 4.1](../../accounting-and-finance/lessons/04-01-spreading-it-out.md). The problem of a pasture open to everyone is a game in [`game-theory-refresher` 1.4](../../game-theory-refresher/lessons/01-04-cournot-bertrand-applications.md). A farming family around 800, with its strips, its dues and its week, is met in [`early-middle-ages` 5.1](../../early-middle-ages/lessons/05-01-the-people-of-the-manor.md).
