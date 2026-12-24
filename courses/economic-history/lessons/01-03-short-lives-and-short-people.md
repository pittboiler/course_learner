# Economic History · Lesson 1.3: Short lives and short people

> ⏱ ~15 min · Module 1: Measuring the past · Builds on: [1.1 A thousand years in one line](01-01-a-thousand-years-in-one-line.md) · Unlocks: [1.4 How do we know?](01-04-how-do-we-know.md), [4.5 Who gained?](04-05-who-gained.md), [4.6 Fewer children](04-06-fewer-children.md)

## Why this matters

In England in 1841 a newborn could expect to live 42 years. Many people take that to mean that a forty-year-old was old. It is one of the most common mistakes about the past. In the same year a child who had reached its fifth birthday had an even chance of seeing sixty.

Lives and bodies are evidence of a special kind. Nobody has to guess at prices. A burial register does not care what a basket costs, and a skeleton cannot exaggerate. This lesson shows how to read them, and it ends with a puzzle: in Britain and the United States of the 1800s, people got shorter while incomes rose.

## The idea

**Life expectancy at birth** is an average age at death. In the past, deaths came in two heaps. One was in the first few years. The other was in old age. The average fell in between, at an age when few people died.

So a low life expectancy tells you mostly about children. If you want to know about adults, ask a different question: how long could someone expect to live who had already survived childhood?

**Height** tells about the living. How tall you grow depends on your genes and on your early years: how much you ate, minus what illness and work used up. Genes hardly change between one generation and the next. So when the *average* height of a people moves within a century, something in childhood has changed. Armies measured their recruits, prisons their inmates, and the figures go back to the 1700s.

Height is therefore a kind of income statement for childhood. It counts food as a gain and disease as a cost.

## The formal version

Take 1,000 newborns, let $d_x$ be the number who die at about age $x$, and $\ell_a$ the number still alive at age $a$. Then

$$e_0 = \frac{\sum_x x\,d_x}{1000},$$

$$\boxed{\ \text{expected age at death, given survival to } a \;=\; \frac{\sum_{x\ge a} x\,d_x}{\ell_a}\ }$$

*In words:* average the age at death over everyone, or only over those who got as far as $a$. The first is [**life expectancy at birth**](../reference.md#life-expectancy). The second is always at least as large.

## Picture

![Of 1,000 babies born under the conditions of 1841 in England and Wales, 862 reach their first birthday, about 740 their fifth, 380 their sixtieth and 100 their eightieth. The curve drops steeply at the start, then slowly, then steeply again.](assets/01-03-fig1.svg)

## Worked examples

**Example 1: a rough life table.** From England and Wales in 1841, with a sensible average age for each group:

| Age at death | Deaths per 1,000 | Average age | Years lived |
|---|---|---|---|
| under 1 | 138 | 0.3 | 41 |
| 1 to 4 | 122 | 2.5 | 305 |
| 5 to 59 | 360 | 34 | 12,240 |
| 60 to 79 | 280 | 71 | 19,880 |
| 80 and over | 100 | 84.5 | 8,450 |
| **All** | **1,000** | | **40,916** |

At birth: $40{,}916/1000 = 41$ years, close to the 42 of the full table.

For the 740 who reach age five: $\frac{12{,}240+19{,}880+8{,}450}{740} = 54.8$ years.

One quarter of the children die, and that alone takes 14 years off the average.

**Example 2 (why you'd care): richer and shorter.** Average height of men by decade of birth, with income per person in the same decade:

| Born in | US height (cm) | US income | UK height (cm) | UK income |
|---|---|---|---|---|
| 1830 | 173.5 | 3,039 | 166.7 | 3,550 |
| 1850 | 171.1 | 3,632 | 165.6 | 4,332 |
| 1890 | 169.1 | 6,665 | 167.4 | 6,845 |
| 1950 | 177.1 | 15,240 | 176.0 | 11,061 |

American income per person more than doubled from 1830 to 1890, and American men became more than 4 centimeters *shorter*. Why?

One set of answers says that growth had a price that income does not record. People moved into cities without sewers. Children caught more diseases, and new trains and steamers carried germs as well as grain. Food also became dearer compared with manufactured goods, so families bought more shirts and less milk.

Another answer says that the puzzle is partly in the data. Before 1900 many heights come from volunteer soldiers. When wages are good, tall healthy men find better work, and the army gets the others. Then recruits shrink although the people do not. The debate is open. Prisoners, students and soldiers under a draft give different answers in different places.

Either way the lesson holds: "income went up" and "life got better" are two claims, and each needs its own evidence.

## Watch out

- **You might think** a life expectancy of 35 means a society without old people. In England between 1600 and 1800 it was 35 to 40, and yet the most common age for an adult to die was around 70.
- **You might think** a tall people is a rich people. Hunters and herders with little wealth and much space were often taller than farmers in richer kingdoms. Height sees food and disease, not output.
- **You might think** you can judge one skeleton. Within any population heights spread by 6 or 7 centimeters around the mean. Only averages over many people carry the signal.

## One-liner

> A low life expectancy mostly counts dead children, and average height records how childhood went, so both can move against income.

## Problems

**P1 (🟢)** In village A, 300 of 1,000 children die at age 1 and everyone else at 60. In village B, 100 die at age 1, 300 at 30 and 600 at 60. (a) Find the life expectancy at birth in each. (b) Find the expected age at death in each for those who survive infancy. (c) In which village would you rather be twenty?

**P2 (🟡)** Take the table of Example 1. A clean water supply halves the deaths under age five. The 130 saved children then die later in the same proportions as the others: 63 between 5 and 59, 49 between 60 and 79, 18 at 80 or over. (a) Find the new life expectancy at birth. (b) By how much did the expected age at death change for a five-year-old? (c) What does this say about the rise of life expectancy from 42 to over 80?

**P3 (🔴, optional)** Suppose that a country's men have a true average height of 170 cm, with a spread (standard deviation) of 6 cm. In bad years the army recruits a random sample. In good years it gets no one taller than the average. (a) What average does the army record in bad years? (b) In good years the recruits are the lower half of a normal distribution, whose mean lies $0.8$ standard deviations below the center. What average is recorded? (c) How would you test whether a fall in recorded height is real?

<details>
<summary>Solutions</summary>

**P1.** (a) A: $\frac{300\times1+700\times60}{1000} = 42.3$. B: $\frac{100+9{,}000+36{,}000}{1000} = 45.1$. (b) A: 60. B: $\frac{45{,}000}{900} = 50$. (c) In A, although its life expectancy is lower. The number that is always quoted describes the cradle.

**P2.** (a) Deaths are now 69, 61, 423, 329 and 118. Years lived: $21 + 153 + 14{,}382 + 23{,}359 + 9{,}971 = 47{,}886$, so $47.9$ years. (b) $\frac{14{,}382+23{,}359+9{,}971}{870} = 54.8$, the same as before. (c) Saving children gives a jump of 7 years here, and at most about 14 if none died. To get from 55 to over 80, adults have to live longer too, and that came mostly after 1900.

**P3.** (a) 170. (b) $170 - 0.8\times6 = 165.2$ cm. A change of nearly 5 cm, with no change in anyone's body. (c) Look for groups that were not selected in this way: everyone called up under a draft, all schoolchildren, or men from the same place in good years and bad. If the fall appears there too, it is real. You can also check whether recorded height drops exactly when wages rise.

</details>

## Connections

- **Backward:** Like the average income of [1.1](01-01-a-thousand-years-in-one-line.md), life expectancy at birth is a mean that may describe nobody.
- **Forward:** [4.5](04-05-who-gained.md) uses life expectancy in factory towns to judge the Industrial Revolution. [4.6](04-06-fewer-children.md) asks what parents do when children stop dying.
- **Sideways:** The army's tall and short recruits are a case of the selection problem in [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md).
