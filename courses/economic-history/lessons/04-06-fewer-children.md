# Economic History · Lesson 4.6: Fewer children

> ⏱ ~15 min · Module 4: The Industrial Revolution · Builds on: [2.1 The Malthusian trap](02-01-the-malthusian-trap.md), [4.5 Who gained?](04-05-who-gained.md) · Unlocks: [7.2 Women at work](07-02-women-at-work.md), [7.6 The golden age and after](07-06-the-golden-age-and-after.md)

## Why this matters

In 1800 a white American woman had, on average, seven children. In 1900 she had between three and four, and her granddaughters about two. People were getting richer all the time. By the logic of [2.1](02-01-the-malthusian-trap.md) they should have had *more*.

This is the change that made modern life possible. If every rise in income had been turned into people, as it had been for ten thousand years, railroads and electricity would have given us a very large and very poor population. Instead, for the first time, parents took the gain in another form. Why?

## The idea

Think of a family's children as something that costs time and money. Two decisions have to be made: how *many*, and how much to put into *each*, in care, food and schooling. The two pull against each other. If each child is to go to school until fourteen, each child is dear, and you can afford fewer.

In 1750 schooling was a waste for most. A ploughman who can read ploughs no better. So the best plan was many children, who began to earn at eight.

Two things changed. Industry and trade began to pay for people who could read, reckon and follow a drawing. And children stopped earning, because machines replaced them and because laws sent them to school. Now each child cost more, and spending on a child brought more. Parents moved from *number* to *quality*.

Deaths of small children fell as well, so that fewer births were needed to raise the same family. The whole passage from many births and many deaths to few of both is called the **demographic transition**.

## The formal version

A family has a budget $B$ for its children. Raising one costs $c$. Schooling $e$ per child makes its later value $1 + ge$, where $g$ is what a unit of schooling is worth in the labor market. Suppose the parents care about the number $n$ of children and, half as strongly, about their value: they maximize $\ln n + \tfrac12\ln(1 + ge)$ with $n(c + e) = B$. Then

$$\boxed{\ e = c - \frac{2}{g} \ \text{ if positive, otherwise } 0, \qquad n = \frac{B}{c + e}\ }$$

*In words:* below a certain [return to schooling](../reference.md#quantity-quality) nobody goes to school and more income means more children. Above it, schooling and small families come together.

## Picture

![Births and deaths against income. At first both behave as in the Malthusian model and cross at an income of 2. But births peak and then fall below their old level as incomes rise, while deaths go on falling. To the right of the crossing births stay above deaths, but the gap gets smaller and smaller.](assets/04-06-fig1.svg)

Past the hump, population still grows, but ever more slowly. Income keeps rising as long as output grows faster than that. A little steady progress is now enough.

## Worked examples

**Example 1: a century in four lines.** Raising a child costs $c = 10$.

| | Budget $B$ | Cost $c$ | Return $g$ | Schooling $e$ | Children $n$ |
|---|---|---|---|---|---|
| 1750 | 60 | 10 | 0.1 | 0 | 6 |
| Richer, no use for school | 90 | 10 | 0.2 | 0 | 9 |
| School pays | 90 | 10 | 1 | 8 | 5 |
| And children no longer earn | 90 | 20 | 1 | 18 | 2.4 |

The second line is Malthus: more income, more children. The third and fourth are the way out. Income has not changed between lines 2 and 4. What changed is what a child costs and what schooling brings. In the last line each child has $1 + 18 = 19$ times the later value of an unschooled one.

(To check line 3: the condition for the best $e$ is $\frac{g/2}{1+ge} = \frac{1}{c+e}$. With $e = 8$ both sides are $\frac1{18}$.)

**Example 2 (why you'd care): does the evidence agree?** The story makes predictions. Let us be fair about which ones hold.

*More schooling, fewer children.* In Prussia in 1849, long before the decline, counties where more children went to school had fewer births, and the counties with more schooling later saw births fall faster. Yes.

*Richer and more industrial countries first.* No. The first country with small families was France, where births fell before 1830, in villages, among peasants who were neither rich nor well schooled. England, with all its factories, waited until the late 1870s.

*Falling child deaths first.* Sometimes. In Sweden, yes. In Germany the two fell at about the same time. In France and the United States births fell while child deaths were still high.

*The date.* Across Europe, countries at very different incomes began within a few decades of each other. Neighbors who shared a language often changed together. In England births began to drop in 1877, the year of a famous trial over a pamphlet about contraception, which sold in huge numbers.

So ideas travel too. People had to come to think that the size of a family is something one *decides*. The economic model tells you why a small family became attractive. It says less about when people felt free to have one.

## Watch out

- **You might think** the pill did it. Family size had already fallen to about two in much of Europe by the 1930s, a generation before modern contraception.
- **You might think** fewer births at once mean fewer people. Britain's population went on growing for decades, because the many children born earlier were having children themselves.
- **You might think** this made countries rich. It let growth show up as income per person. The growth itself still had to come from the machines and ideas of this module.

## One-liner

> The trap opened when a child became something to invest in instead of a pair of hands, and parents chose two at school over six in the field.

## Problems

**P1 (🟢)** Take $B = 120$ and $c = 12$. (a) Find $e$ and $n$ when $g = 0.1$. (b) Find them when $g = 0.5$. (c) At which $g$ does schooling begin?

**P2 (🟡)** A woman has 7 births, and 3 in 10 children die before they are five. Her granddaughter has $2.4$ births, and 1 in 20 dies. (a) How many children survive in each family? (b) By how much would births have to fall to explain *only* the change in deaths, if families want the same number of survivors? (c) What part of the fall in births (in log terms) can the fall in deaths explain?

**P3 (🔴, optional)** A government in a poor country wants smaller families. It considers (i) child benefits, (ii) enforcing a ban on child labor, (iii) free secondary schools (which lower the price of $e$ to parents), (iv) clinics that save infants. (a) Use the model to say what each does to $n$. (b) Which effects are outside the model? (c) In 1960 South Korean women had six children, and in 2020 fewer than one. What does this suggest about "too many" and "too few" as fixed problems?

<details>
<summary>Solutions</summary>

**P1.** (a) $12 - 20 < 0$, so $e = 0$ and $n = 10$. (b) $e = 12 - 4 = 8$ and $n = 120/20 = 6$. (c) When $c = 2/g$, at $g = 1/6$.

**P2.** (a) $4.9$ and $2.28$. (b) To $4.9/0.95 = 5.16$ births, a fall of $1.84$. (c) $\ln(7/5.16)/\ln(7/2.4) = 0.305/1.070 = 0.285$, about 29 percent. Most of the change is that families *want* fewer survivors.

**P3.** (a) (i) Raises $B$ or lowers $c$, so $n$ rises. (ii) Raises $c$: $e$ rises and $n$ falls. (iii) Schooling becomes more attractive. With cheaper $e$ each child gets more of it. So much more, in this model, that the cost of a child rises after all, and $n$ falls. If children stay in school instead of earning, $c$ rises too, and $n$ falls further. (iv) Fewer births are needed for the same survivors, so births fall, though the number of living children may not. (b) For example: women's own schooling and pay, religion, knowledge of contraception, old-age pensions that replace children as security. (c) That births respond strongly to conditions and that yesterday's worry can turn into its opposite within one lifetime.

</details>

## Flashback

**From [4.5](04-05-who-gained.md):** Output per worker grows by $1.2$ percent a year and the wage by $0.5$ percent for 40 years. The labor share was 60 percent. What is it at the end?

<details>
<summary>Solution</summary>

$60\times e^{(0.005 - 0.012)\times40} = 60\times0.756 = 45$ percent.

</details>

## Connections

- **Backward:** This bends the birth line of [2.1](02-01-the-malthusian-trap.md).
- **Forward:** [7.2](07-02-women-at-work.md) shows what small families did for women's work.
- **Sideways:** Choosing between number and quality under a budget is the consumer problem of [`micro-refresher` 1.2](../../micro-refresher/lessons/01-02-utility-maximization-marshallian-demand.md), with a budget line that is bent.
