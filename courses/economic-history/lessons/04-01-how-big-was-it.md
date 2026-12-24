# Economic History · Lesson 4.1: How big was it?

> ⏱ ~15 min · Module 4: The Industrial Revolution · Builds on: [1.1 A thousand years in one line](01-01-a-thousand-years-in-one-line.md), [1.4 How do we know?](01-04-how-do-we-know.md) · Unlocks: [4.4 Steam's long road](04-04-steams-long-road.md), [7.1 The dynamo and the computer](07-01-the-dynamo-and-the-computer.md)

## Why this matters

Ask anyone what happened in Britain around 1800 and you will hear of steam, smoke and roaring change. Now ask a statistician. Between 1780 and 1831 output per worker rose by about four tenths of a percent a year. At that pace it takes nearly two centuries to double.

A revolution that you can hardly see in the figures? Both pictures are right. To see how, you need to split growth into its parts, and that is one of the most useful tricks in economics.

## The idea

A country can produce more for three reasons. It has more workers. It gives them more machines and buildings. Or it gets more out of each hour and each machine. The first two are *inputs*, and we can count them. The third cannot be seen directly. We find it by subtraction, as whatever growth is left over. Economists call it **total factor productivity**, or TFP. Moses Abramovitz called it "a measure of our ignorance".

Now to the riddle. The famous changes, such as cotton spinning, iron and steam, were spectacular. But around 1780 they were a small corner of the economy. Most people farmed, sewed, built, served and carted, much as their parents had. If one twentieth of an economy grows tenfold while the rest crawls, the total does not leap.

It does something else. It makes the fast part bigger. Each year the fast sector counts for more, and so the growth of the whole speeds up although no sector does. A revolution can start in one corner and be over before the averages notice it.

## The formal version

With $Y$ output, $K$ capital, $L$ labor, and $g$ for growth rates,

$$\boxed{\ g_Y = \alpha\,g_K + (1-\alpha)\,g_L + g_A\ }$$

where $\alpha$ is the share of income that goes to capital (here $0.4$) and $g_A$ is [TFP growth](../reference.md#growth-accounting). *In words:* output growth is the weighted growth of the inputs plus a remainder.

And when an economy has parts, its growth is $\ g_Y = \sum_i s_i\,g_i$, where $s_i$ is the share of part $i$ in total output. *In words:* a sector matters by its size times its speed.

## Picture

![Stacked bars of British growth in three periods. In 1760 to 1780 growth of 0.6 percent comes only from capital and labor. In 1780 to 1831 growth of 1.7 percent has 0.3 from productivity. In 1831 to 1873 growth of 2.4 percent has 0.75 from productivity.](assets/04-01-fig1.svg)

## Worked examples

**Example 1: Britain's books.** These are Nicholas Crafts's estimates, in percent a year.

| | Capital | Labor | TFP | Output |
|---|---|---|---|---|
| 1760–1780 | 0.25 | 0.35 | 0.00 | 0.6 |
| 1780–1831 | 0.60 | 0.80 | 0.30 | 1.7 |
| 1831–1873 | 0.90 | 0.75 | 0.75 | 2.4 |

Read the middle row. Labor contributed $0.80$ with a weight of $0.6$, so the workforce grew by $0.80/0.6 = 1.33$ percent a year. Output per worker therefore grew by $1.7 - 1.33 = 0.37$ percent. Most of the growth in the famous years was *more people working*.

But look at what did *not* happen. In the trap of [2.1](02-01-the-malthusian-trap.md), a population growing this fast should have pushed income down hard. Here income per worker rose, if only a little. That is the revolution. It lies in what failed to go wrong.

**Example 2 (why you'd care): why historians changed their minds.** Older estimates made growth after 1780 look much faster. The main reason was a question of weights.

Suppose that in fifty years the modern sector grows twelvefold and everything else by half. If the modern sector was 5 percent of the economy at the start,

$$0.05\times12 + 0.95\times1.5 = 2.03, \quad\text{or } 1.4 \text{ percent a year.}$$

If you think it was 15 percent, you get $3.08$, or $2.3$ percent a year. The same mills and the same yarn, and quite another revolution.

Better records of what people did for a living showed that the modern part had started smaller than was thought. So growth had been slower. Notice what this also says about the *end* of the period. The modern sector now makes up $0.6/2.03 = 30$ percent of the total instead of 5. From here on its speed shows in every average.

## Watch out

- **You might think** slow growth means that nothing important happened. A growth rate of $0.4$ percent that never stops beats a burst of 3 percent that fades. Britain is where growth stopped fading.
- **You might think** TFP measures technology. It measures everything the other columns miss: technology, better organization, longer hours if workers are counted by heads, and plain errors in the data.
- **You might think** capital did it. Britain did invest more. But machines were built because there were new machines worth building. Growth accounting tells you what grew together, and leaves open what caused what.

## One-liner

> The Industrial Revolution was a storm in a corner of the economy, and it became a revolution because the corner grew into the house.

## Problems

**P1 (🟢)** In a country capital grows by $2.5$ percent a year, labor by $1.5$ and output by $2.5$. Capital earns 40 percent of income. (a) Find TFP growth. (b) Find the growth of output per worker. (c) Working days got longer by $0.3$ percent a year, but labor was counted in heads. Correct your answer to (a).

**P2 (🟡)** A modern sector makes up 10 percent of an economy and grows by 6 percent a year. The rest grows by 1 percent. (a) Find total growth in the first year. (b) After 40 years, how large is the share of the modern sector? (c) Find total growth then. (d) No sector has sped up. What has?

**P3 (🔴, optional)** "TFP growth was zero from 1760 to 1780, so there was no technical progress in Britain in those years." The spinning jenny, the water frame and Watt's engine all date from then. Give three ways in which both statements about the period can be true.

<details>
<summary>Solutions</summary>

**P1.** (a) $2.5 - 0.4\times2.5 - 0.6\times1.5 = 0.6$ percent. (b) $1.0$ percent. (c) Labor really grew by $1.8$ percent. TFP is $2.5 - 1.0 - 1.08 = 0.42$ percent. Some of the "technology" was tired people.

**P2.** (a) $0.1\times6 + 0.9\times1 = 1.5$ percent. (b) $0.1\times1.06^{40} = 1.029$ and $0.9\times1.01^{40} = 1.340$, so $1.029/2.369 = 43$ percent. (c) $0.434\times6 + 0.566\times1 = 3.2$ percent. (d) The average has shifted its weight toward the fast sector. Growth of the whole more than doubled by arithmetic alone.

**P3.** For example: (i) the inventions existed but few people used them yet, and an invention adds to output only when it is used; (ii) they were used in sectors too small to move the total; (iii) other things got worse at the same time, such as harvests, or population pressed on the land, and TFP is a net sum. A fourth is that the data for these years cannot tell $0.0$ from $0.2$.

</details>

## Flashback

**From [3.3](03-03-when-did-china-fall-behind.md):** In some year China's income per person is 1,100 and Britain's 2,000. How rich must the Yangzi delta be, compared with the Chinese average, to match Britain? Is it possible?

<details>
<summary>Solution</summary>

$k^{*} = 2{,}000/1{,}100 = 1.8$. That is a little above the usual range of $1.5$ to $1.75$, and the data are rough. It cannot be ruled out.

</details>

## Connections

- **Backward:** Remainders inherit errors, as [1.4](01-04-how-do-we-know.md) warned.
- **Forward:** [4.4](04-04-steams-long-road.md) uses the same bookkeeping on steam. [7.1](07-01-the-dynamo-and-the-computer.md) finds the same slow start for electricity and computers.
- **Sideways:** The formula comes from the growth model of [`macro-refresher` 2.5](../../macro-refresher/lessons/02-05-growth-accounting-and-why-countries-differ.md).
