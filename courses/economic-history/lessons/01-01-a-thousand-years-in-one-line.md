# Economic History · Lesson 1.1: A thousand years in one line

> ⏱ ~15 min · Module 1: Measuring the past · Unlocks: [1.2 What a wage could buy](01-02-what-a-wage-could-buy.md), [2.1 The Malthusian trap](02-01-the-malthusian-trap.md), [4.1 How big was it?](04-01-how-big-was-it.md)

## Why this matters

An average person in Britain today has about 33 times the income of an average person in England around the year 1300. In dollars, nearly all of that gap opened after 1800. In the five centuries before, a grandchild lived much like a grandparent, and nobody expected anything else.

That is the largest change in human life since farming began, and this whole course is about it. First we have to see it clearly. That takes one series of numbers, one formula, and some care about what the numbers mean.

## The idea

**Income per person** is everything a country produces in a year divided by the people in it. To compare 1300 with today, historians value both years' production at one fixed set of prices. The most used collection is the Maddison Project, which reports everything in dollars of 2011.

Those dollars have a natural floor. A person needs food, some cloth and some fuel. In 2011 prices that costs about 1.90 dollars a day, or roughly 700 dollars a year. No society can live on much less for long. So a useful way to read any old figure is: how many times the floor?

England in 1300 stood at about 1.7 times the floor. Life was hard, but it was not starvation.

Now look at speed. A growth rate is easy to underrate, because it compounds. At 0.2 percent a year, income doubles in about 350 years. At 2 percent it doubles in 35. The first cannot be noticed in a lifetime. The second makes children live in a different world from their parents.

So "how did we get rich?" is really two questions. Why was growth so slow for so long? And what allowed it to become slightly less slow, and then stay that way?

## The formal version

If income per person goes from $y_0$ to $y_T$ in $T$ years, the average growth rate is

$$\boxed{\ g = \left(\frac{y_T}{y_0}\right)^{1/T} - 1\ }$$

*In words:* the steady yearly rate that would have led from the first number to the second. Its [**doubling time**](../reference.md#doubling-time) is $\ln 2 / \ln(1+g)$, close to $70$ divided by the rate in percent.

The [**subsistence multiple**](../reference.md#subsistence-multiple) is income divided by the floor, here $y/700$. *In words:* how many bare lives an average income could pay for.

## Picture

![Income per person since 1300 on a scale where equal steps are equal growth rates. Britain creeps up until about 1800 and then climbs steadily. Japan follows after 1870 and shoots up after 1950. China stays flat until about 1980.](assets/01-01-fig1.svg)

The vertical axis is logarithmic: each step up is a doubling. On such a scale a straight line means a constant growth rate, and a steeper line a faster one.

## Worked examples

**Example 1: Britain, century by century.** The figures are for England or Britain in the early years, the United Kingdom later.

| Year | Income per person | Times the floor | Growth per year since the row above |
|---|---|---|---|
| 1300 | 1,159 | 1.7 | |
| 1700 | 2,412 | 3.4 | 0.18% |
| 1800 | 3,343 | 4.8 | 0.33% |
| 1900 | 7,594 | 10.8 | 0.82% |
| 2000 | 31,946 | 45.6 | 1.45% |

Check one: $(7{,}594/3{,}343)^{1/100} - 1 = 2.272^{0.01} - 1 = 0.0082$.

Even the famous nineteenth century managed less than 1 percent a year. What was new was not a burst of speed. It was that growth did not stop.

**Example 2 (why you'd care): modern growth must be recent.** Suppose you had no old data at all. You know that the world's average income in 2022 was about $16{,}700$, that no society lives far below 700, and that growth of 1 percent a year is modest today. How long can the world have been growing at 1 percent?

Go backward until you hit the floor:

$$T = \frac{\ln(16{,}700/700)}{\ln 1.01} = \frac{3.17}{0.00995} \approx 319 \text{ years}.$$

So growth at even that modest rate cannot have started before about 1700. If it had, people would once have lived on incomes that cannot keep anyone alive. This argument needs no medieval account books, and it is hard to escape: for most of history, income per person cannot have been growing much at all.

## Watch out

- **You might think** a flat line means that nothing happened. Between the year 1 and 1700 people learned to use windmills, printing and ocean ships, and the world's population more than doubled. Output grew. Output *per person* hardly did. [2.1](02-01-the-malthusian-trap.md) explains how both can be true.
- **You might think** 1,159 dollars in 1300 means what it would mean today. Nobody in 1300 could buy an antibiotic, and nobody today buys a candle to read by. The further apart two societies are, the less one number can say. Read the digits as "about 1.7 floors", not as 1,159.
- **You might think** an average describes a typical person. If the king takes half, the average says nothing about the ploughman. That is why the next lesson turns to wages.

## One-liner

> Growth of one percent a year is slow enough to miss and fast enough to change everything, and it is so powerful that it cannot be more than a few centuries old.

## Problems

**P1 (🟢)** China's income per person was 882 in 1820 and $19{,}238$ in 2022. (a) By what factor did it grow? (b) What was the average growth rate? (c) In 1978 it was $1{,}744$. Find the growth rates before and after 1978, and say which describes "202 years of growth" better: the average, or the two pieces.

**P2 (🟡)** In 1913 Argentina had 60 percent of the income per person of the United States. By 2022 it had 31 percent. Argentina grew at 1.02 percent a year over those 109 years, and the United States at 1.62. (a) Check that the two growth rates explain the change. (b) If the gap in growth rates stays the same, in how many years will Argentina's share have halved again?

**P3 (🔴, optional)** A writer claims that Rome in the year 100 had an average income of 3,000 of our dollars, and that incomes "fell slowly through the dark ages and recovered by 1300". Western Europe stood at roughly $1{,}200$ in 1300. (a) What does the claim imply about the growth rate from 100 to 1300? (b) Is there anything impossible about it? (c) Rome's empire is often thought to have produced 1.5 to 2 times the floor. Which claim would be easier to defend, and what evidence would you ask of the writer?

<details>
<summary>Solutions</summary>

**P1.** (a) $19{,}238/882 = 21.8$. (b) $21.8^{1/202} - 1 = 1.54$ percent. (c) Before: $(1{,}744/882)^{1/158} - 1 = 0.43$ percent. After: $(19{,}238/1{,}744)^{1/44} - 1 = 5.6$ percent. The two pieces. The average describes no period that anyone lived through.

**P2.** (a) $0.60\times\left(\frac{1.0102}{1.0162}\right)^{109} = 0.60\times0.524 = 0.31$. (b) The share shrinks by a factor of $\frac{1.0102}{1.0162} = 0.9941$ a year. $\ln 0.5/\ln 0.9941 = 117$ years. A gap of $0.6$ points a year is invisible in the news and halves a country's standing in a century.

**P3.** (a) $(1{,}200/3{,}000)^{1/1200} - 1 = -0.08$ percent a year. (b) No. Incomes can fall, and the end of Roman trade and cities may well have made many people poorer. The arithmetic allows it. (c) A figure of $1{,}050$ to $1{,}400$ is easier to defend. An average of 3,000 is more than four times the floor, a level that England reached only in the later 1700s. For so large a claim ask for wages in terms of grain, the share of people in towns, or skeletons. The next lessons show how to use each.

</details>

## Connections

- **Forward:** [1.2](01-02-what-a-wage-could-buy.md) replaces the average with a worker and a shopping basket. [4.1](04-01-how-big-was-it.md) takes the slow growth of the years after 1760 apart.
- **Sideways:** [`macro-refresher` 2.4](../../macro-refresher/lessons/02-04-the-solow-model.md) and [`macro-refresher` 2.5](../../macro-refresher/lessons/02-05-growth-accounting-and-why-countries-differ.md) explain growth with capital and productivity. This course asks when those forces switched on.
