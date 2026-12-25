# Economic History · Lesson 7.7: Do Roman roads still matter?

> ⏱ ~15 min · Module 7: The long twentieth century · Builds on: [1.4 How do we know?](01-04-how-do-we-know.md), [2.5 Markets before machines](02-05-markets-before-machines.md), [7.6 The golden age and after](07-06-the-golden-age-and-after.md)

## Why this matters

At its height around the year 117 the Roman Empire had some eighty thousand kilometers of paved road. Lay a map of these roads over a satellite picture of Europe at night. Where the roads were dense, the lights are bright today.

Almost two thousand years! It makes a wonderful headline, and there are dozens like it: the slave trade and mistrust, old plows and the role of women, medieval pogroms and modern votes. Are they true? You now have the tools to find out. This last lesson takes one claim and tests it from start to finish.

## The idea

A claim that the distant past shapes the present has to pass four gates.

**Gate 1: is there a pattern at all?** Neighbors resemble one another. A rich county lies next to rich counties. So a map with a thousand counties does not hold a thousand separate facts. It may hold ten. Lay *any* two smooth maps on top of each other, and they will often seem to match.

**Gate 2: could something older explain both?** Romans built roads where there was something to reach: rich plains, passes, ports. Those places might be rich today without any Romans.

**Gate 3: what carried it?** Paving stones do not last two thousand years by magic. Something must have handed the advantage on from century to century.

**Gate 4: where should it fail?** This is the best gate. If you know the carrier, find a place where the carrier *broke*. There the effect should be gone.

For Roman roads such a place exists. Between the fourth and the sixth century the Middle East and North Africa gave up the cart. The camel was cheaper. A camel needs no road. So the roads were left to crumble, while in Europe the carts went on rolling and the roads were mended. Same empire, same engineers, one difference.

## The formal version

Take $n$ places whose values are correlated with one another by $\rho$ on average. They carry as much information as

$$\boxed{\ n_{\text{eff}} = \frac{n}{1 + (n-1)\,\rho}\ }$$

independent ones. *In words:* [neighbors repeat each other](../reference.md#effective-sample). The usual standard error must then be multiplied by $\sqrt{1 + (n-1)\rho}$.

(This is for the average of correlated values. For a slope the idea is the same, and the formula is more complicated.)

## Picture

![Two smooth random curves along a line of 60 places, drawn by a computer independently of each other. They rise and fall together by chance, with a correlation of 0.7 and a t-statistic of 7.](assets/07-07-fig1.svg)

## Worked examples

**Example 1: how many facts are in a map?** You have 100 regions, and the correlation between any two is $0.2$.

$$n_{\text{eff}} = \frac{100}{1 + 99\times0.2} = \frac{100}{20.8} = 4.8.$$

A hundred regions, and not quite five facts. Suppose your regression gave a $t$ of 4, which looks overwhelming. Divide by $\sqrt{20.8} = 4.6$, and it is $0.9$. Nothing.

Is that realistic? I let a computer draw pairs of smooth random maps with 100 places each. The maps had nothing to do with each other. At a moderate degree of smoothness the usual test called 44 percent of the pairs "significant at the 5 percent level". (The pair of curves in the picture was picked for its looks. It was the 161st I drew. That, too, is how findings get into newspapers.)

Timothy Conley and Morgan Kelly took thirty published studies of this kind and replaced the historical cause by such noise. After correcting for neighbors, few of the thirty results still came near the usual standard. That does not make them false. It means that the maps alone do not show it.

**Example 2 (why you'd care): the four gates for Roman roads.** Carl-Johan Dalgaard and coauthors did this work.

*Gate 1.* In Europe the density of Roman roads goes with modern roads, with people and with lights at night. The link remains after allowing for geography and for differences between countries. Passed, with the caution you have just learned about neighbors.

*Gate 2.* They control for the lay of the land. And they point out that main roads were mostly built to move soldiers. They run straight over hills and swamps, from camp to camp, and were not laid out to serve towns. Half passed. Perhaps the generals, too, preferred good land.

*Gate 3.* The carrier seems to be *market towns*. Fairs and markets grew up along the roads, towns along the markets, and new roads were built to the towns. Passed, as a plausible story with some evidence.

*Gate 4.* In antiquity the roads went with more activity in *both* halves of the empire. Today they do so only in Europe. In the Middle East and North Africa, where carts disappeared, the link is close to zero.

| Link between Roman roads and | Europe | Middle East and North Africa |
|---|---|---|
| activity in late antiquity | yes | yes |
| modern roads and income | yes | no |

This is a difference in differences across 1,500 years. If good land were the whole story, it would show up in both columns. The last cell is empty, and that is the strongest argument for the roads.

*Verdict.* Roman roads probably do still matter a little, because every century found it worth repairing them. They mattered as long as someone used them. Not even stone persists by itself.

## Watch out

- **You might think** a correction for neighbors is a technical detail. It can turn a finding into nothing. When you read about the deep past, look for it first.
- **You might think** a failed test shows that history does not matter. It shows that this map cannot tell. Sometimes archives can.
- **You might think** persistence means fate. In this course you have seen a plague, a steam engine, an opened port and a secret paper in Anhui break with the past. What lasts does so because people keep it up.

## One-liner

> Before you believe that the distant past explains the present, count the independent facts, look for an older cause, name the carrier, and find the place where it broke.

## Problems

**P1 (🟢)** A study has 60 regions with an average correlation of $0.1$ and reports $t = 3.5$. (a) Find the effective number of regions. (b) Correct the $t$. (c) The authors collect data for 1,000 smaller districts in the same area, with the same correlation. How many facts do they have now? What do you conclude?

**P2 (🟡)** "Regions of Europe that had a printing press by 1500 are richer today." Take this claim through the four gates. For each one, write down what you would check, in one or two sentences.

**P3 (🔴, optional)** Go back to one claim of this course: slave-trade ports and British growth ([3.2](03-02-slavery-and-the-atlantic-economy.md)), mechanics and industrial counties ([4.2](04-02-why-in-britain.md)), or railways and Indian farm income ([5.6](05-06-the-account-books-of-empire.md)). (a) Which of the four gates does the evidence pass most clearly? (b) Which is its weakest? (c) What one piece of new evidence would change your mind?

<details>
<summary>Solutions</summary>

**P1.** (a) $60/(1 + 5.9) = 8.7$. (b) $3.5/\sqrt{6.9} = 1.33$: not significant. (c) $1{,}000/(1 + 99.9) = 9.9$. Hardly more than before. With $\rho$ fixed, no number of districts gets beyond $1/\rho = 10$. Cutting the same map into smaller pieces makes no new facts.

**P2.** A good answer might say: *Gate 1.* Allow for neighbors. Compare with random smooth maps. *Gate 2.* Presses went to towns that were already rich and had a university. Compare towns of equal size and wealth in 1450, for instance by their distance from Mainz, from where printers spread out. *Gate 3.* Books, schools, merchants' manuals, the Reformation: check whether press towns had more schools in 1600 and 1700. *Gate 4.* Find press towns where printing was later suppressed, or lands where it was banned for long. The advantage should be missing there.

**P3.** There is no single right answer. A sound one names a comparison. For the Indian railways, gate 2 is strong, as lines that were planned and not built show no effect. Gate 1 is weaker, since neighboring districts share weather and markets. Evidence that the unbuilt lines ran through districts that were poorer for some other reason would shake it.

</details>

## Flashback

**From [7.6](07-06-the-golden-age-and-after.md):** The leader has an income of 40,000 and grows by $1.5$ percent. A follower that can catch up has 10,000. With $\beta = 2$ percent per unit of log gap, how fast will it grow?

<details>
<summary>Solution</summary>

$1.5 + 2\times\ln4 = 1.5 + 2.77 = 4.3$ percent.

</details>

## Connections

- **Backward:** "How do we know?" was the question of [1.4](01-04-how-do-we-know.md). Here it is once more, with everything you have learned since.
- **Forward:** Take the method with you. It works for any claim that begins with "ever since".
- **Sideways:** Correlated neighbors are the clusters of [`econometrics` 2.5](../../econometrics/lessons/02-05-clustered-standard-errors.md). How the past gets carried on, by institutions or by culture, is the subject of [`institutions-and-development` 6.3](../../institutions-and-development/lessons/06-03-culture-or-institutions.md) and [`institutions-and-development` 6.4](../../institutions-and-development/lessons/06-04-path-dependence-and-critical-junctures.md). Why Rome built roads and colonies across Italy in the first place is in [`roman-republic` 2.3](../../roman-republic/lessons/02-03-allies-who-paid-in-soldiers.md).
