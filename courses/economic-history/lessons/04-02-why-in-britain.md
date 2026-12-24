# Economic History · Lesson 4.2: Why in Britain?

> ⏱ ~15 min · Module 4: The Industrial Revolution · Builds on: [1.2 What a wage could buy](01-02-what-a-wage-could-buy.md), [3.3 When did China fall behind?](03-03-when-did-china-fall-behind.md), [4.1 How big was it?](04-01-how-big-was-it.md) · Unlocks: [4.3 Tinkerers, patents and ideas](04-03-tinkerers-patents-and-ideas.md), [5.4 How to catch up](05-04-how-to-catch-up.md)

## Why this matters

Around 1765 a weaver named James Hargreaves built the **spinning jenny**, a wooden frame that let one woman spin many threads at once. By 1788 about 20,000 jennies were at work in Britain. In France in 1790 there were some 900, nearly all in workshops that the state supported, although the government had brought the machine over and promoted it.

Were the French slow to see a good thing? Or did they do the sums and find that for *them* it was not a good thing?

## The idea

A machine does not simply "work" or "not work". It swaps one cost for another. It costs money and saves labor. Whether that is a good deal depends on what money and labor cost where you live.

Robert Allen looked at eighteenth-century prices and saw something odd about Britain. Wages were high and coal was cheap. In France wages were lower, in India far lower, and fuel was dearer. So a machine that saves labor and burns coal pays in Lancashire and loses money elsewhere.

That gives an answer to "why Britain?" that needs no special British genius. The famous machines were invented where it paid to invent them. And as British mechanics made them better, year by year, they used less of everything, until one day they paid in France too. That is when they spread.

It is a beautiful argument, because one can check it with arithmetic. Critics have done so.

## The formal version

Let a machine cost $J$ and the daily wage be $w$. Suppose that the machine saves $S$ days of work a year, needs repairs of $mJ$ a year and lasts $T$ years. If the owner wants a return $r$, the machine pays when

$$\boxed{\ \frac{J}{w} \;\le\; \frac{S}{m + 1/a}, \qquad a = \frac{1 - (1+r)^{-T}}{r}\ }$$

*In words:* what counts is the price of the machine [**measured in days of work**](../reference.md#machine-in-days). The dearer the labor, the cheaper the machine.

(The factor $a$ is the value today of one pound a year for $T$ years.)

## Picture

![Return on a spinning jenny as its price in days of work rises. The curve falls from very high returns to zero. England at 134 days earns 38 percent, France at 311 days earns 2.5 percent, and the required 15 percent is reached at 223 days.](assets/04-02-fig1.svg)

## Worked examples

**Example 1: Allen's sum.** Robert Allen puts the price of a small jenny at 70 shillings in England, or 840 pence, where a spinner earned $6.25$ pence a day. For France he takes 140 livres, or 2,800 sous, and 9 sous a day.

$$\text{England: } \frac{840}{6.25} = 134 \text{ days}, \qquad \text{France: } \frac{2{,}800}{9} = 311 \text{ days}.$$

Spinners worked part time, about 100 days a year. The jenny made a spinner three times as productive. So she can do the old work in a third of the time and save $S = 67$ days. Take repairs of 10 percent a year, ten years of life, and a required return of 15 percent, so that $a = 5.02$. The limit is

$$\frac{67}{0.10 + 0.199} = 223 \text{ days}.$$

England lies below it and France above. The returns come out at 38 percent in England and $2.5$ percent in France. The French did their sums.

**Example 2 (why you'd care): one assumption later.** Look at the line "she can do the old work in a third of the time". Why should she stop there? With a jenny in the house, a French spinner could go on working her 100 days and sell three times the yarn. Then the machine is worth $S = 200$ days a year, if yarn still sells at the old price. The limit becomes $200/0.299 = 668$ days.

Now it pays in both countries. The return is 139 percent in England and 54 percent in France.

So which is right? If *everybody* spins three times as much, the price of yarn collapses and the old wage per pound with it, which speaks for Allen. He also thinks that spinners at home worked until they had earned what the family needed, and then stopped. But if one woman is early, she can sell all she makes. The verdict hangs on a question about markets and habits, and not on anything the machine does.

Other critics went after the inputs.

- *Wages.* Work records of thousands of spinners show that most earned much less than Allen assumed. Allen replies that the records do not say how many hours the women worked, and that many come from schools and charities.
- *Places.* If dear labor caused machines, the English counties with the highest wages should have industrialized first. They did not. Mills grew where wages had been *low*, and where there were many smiths, clockmakers and millwrights ([4.3](04-03-tinkerers-patents-and-ideas.md)).
- *Coal.* The first cotton mills ran on water.

Allen's formula survives all this. Whether the numbers that go into it explain Britain is still argued.

## Watch out

- **You might think** high wages always lead to machines. Wages may be high *because* workers are productive. What matters is the cost of labor per piece of work, compared with the cost of capital.
- **You might think** that if a machine does not pay today in some country, its people are backward. They may be the ones doing the sums correctly.
- **You might think** this explains why Britain *invented*. It explains which inventions were worth *using*. High wages can point inventors in a direction. They cannot supply the inventor.

## One-liner

> A machine is cheap or dear in days of work, and the jenny cost an English spinner 134 days and a French one 311.

## Problems

**P1 (🟢)** A loom costs 600. The daily wage is 5. It saves 60 days of work a year, needs no repairs and lasts ten years. (a) What is its price in days? (b) At a required return of 10 percent, $a = 6.14$. Does it pay? (c) In another country the wage is 1. And there?

**P2 (🟡)** A new engine saves 10 days of labor a year and burns 8 bags of coal. In Newcastle a day of labor costs 20 and a bag of coal 5. In Paris labor costs 10 and coal 20. (a) Find the yearly saving in each place. (b) Engineers cut the coal use. At how many bags does it begin to pay in Paris? (c) What does this suggest about when and why British machines spread to the Continent?

**P3 (🔴, optional)** Use Allen's numbers for France: $J/w = 311$ days, 100 spinning days, repairs 10 percent, required return 15 percent, output held constant. (a) How many days must a jenny save to pay? (b) How many times as productive as a wheel must it be? (c) Later jennies had 80 to 120 spindles instead of 24. What might this say about the delay? (d) A minister offers to pay a part of the price of a jenny. What part is needed at $S = 67$?

<details>
<summary>Solutions</summary>

**P1.** (a) 120 days. (b) The limit is $60\times6.14 = 369$ days. Yes. (c) 600 days, above the limit. No.

**P2.** (a) Newcastle: $200 - 40 = 160$. Paris: $100 - 160 = -60$. (b) When $20x < 100$, below 5 bags. (c) Improvements made in Britain, where coal use hardly mattered at first, brought the engine to the point where it paid elsewhere. The machines spread when they had become good enough for places with cheap labor and dear coal. That was decades later.

**P3.** (a) $S = 311\times0.299 = 93$ days. (b) $100(1 - 1/P) = 93$ gives $P = 14.5$. (c) A machine that was three times as productive did not pay. One with four times as many spindles might. Perhaps the French were waiting for a better machine and not for better ideas. (d) The price must fall from 311 to 223 days, by 28 percent.

</details>

## Flashback

**From [4.1](04-01-how-big-was-it.md):** Output grows by 3 percent, capital by 4 and labor by 1. Capital's share is $0.4$. Find TFP growth and the growth of output per worker.

<details>
<summary>Solution</summary>

$3 - 1.6 - 0.6 = 0.8$ percent. Output per worker grows by 2 percent.

</details>

## Connections

- **Backward:** The high wage is the welfare ratio of [1.2](01-02-what-a-wage-could-buy.md), and the doubts about it are those of [1.4](01-04-how-do-we-know.md).
- **Forward:** [4.3](04-03-tinkerers-patents-and-ideas.md) is the rival answer. [5.4](05-04-how-to-catch-up.md) asks how latecomers can turn this to their advantage.
- **Sideways:** The sum is a present value, as in [`accounting-and-finance` 3.2](../../accounting-and-finance/lessons/03-02-the-same-payment-every-month.md). Inventions that follow prices return in [`macro-refresher` 2.5](../../macro-refresher/lessons/02-05-growth-accounting-and-why-countries-differ.md) as the source of $A$.
