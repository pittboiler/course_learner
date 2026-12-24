# Industrial Organization · Lesson 7.4: Are markups rising?

> ⏱ ~15 min · Module 7: Market power in data · Builds on: [1.1 The markup](01-01-the-markup.md), [1.4 Counting firms](01-04-counting-firms.md), [7.3 From demand to costs](07-03-from-demand-to-costs.md) · Unlocks: [7.5 A merger from start to finish](07-05-a-merger-from-start-to-finish.md)

## Why this matters

In 2020 three economists published a number that went around the world. In 1980, they said, American firms charged on average 21 percent above marginal cost. By 2016 it was 61 percent. If that is so, it could explain slow wages, low investment and a good deal of political anger. In 2025 another three went through the same accounts and found that much of the rise depends on which firms were left out. Two careful teams, one set of books. This lesson is not here to say who won. It shows where the number comes from, so that you can see which screws are loose.

## The idea

You cannot estimate demand for a whole economy. But you can look at firms from the other side. A firm uses inputs that it can adjust freely, such as materials and hours. If it has no power over its price, what it pays for them is in a fixed proportion to its sales, given by its technology. If it pays *less* than that, something is being added to the price. That is the markup.

So: sales, divided by the cost of adjustable inputs, times a number for technology. All of it is in company accounts. It is brilliant, because it needs no demand. And everything hangs on two choices. Which costs are adjustable? And how do you average over thousands of firms?

## The formal version

A firm minimizes its cost. Let $\theta$ be the percentage by which output rises when the adjustable input rises by 1 percent. Then

$$\boxed{\ \mu = \frac pc = \theta\times\frac{\text{sales}}{\text{cost of the adjustable input}}\ }$$

*In words:* if materials and labor make up a smaller part of sales than technology would explain, the rest is markup. This is the [**production approach**](../reference.md#production-approach) (Robert Hall, 1988; Jan De Loecker and Frederic Warzynski, 2012). Here $\mu$ is price *over* cost, so $1.21$ means 21 percent above.

*Why it is true.* One percent more input costs one percent of its bill, and gives $\theta$ percent more output. So the marginal cost is $c = \frac{\text{bill}}{\theta\,q}$. Divide $p$ by it.

**From firms to the economy.** The average weighs firms by their sales. So it can rise in two ways:

- *within*: the typical firm raises its markup
- *between*: buyers move to firms that always had high ones ([**reallocation**](../reference.md#reallocation))

They look the same in the average and mean different things. The second can be what you get when the *better* firms win ([1.4](01-04-counting-firms.md)).

## Picture

![Average price over marginal cost. As published in 2020 it rises from 1.21 in 1980 to 1.61 in 2016. With more firms and without finance it goes from about 1.17 to about 1.36.](assets/07-04-fig1.svg)

## Worked examples

**Example 1: how to raise a markup without touching a price.** A shop has sales of 100. The goods it sells cost 70, and it spends 20 on head office and software. With $\theta = 0.85$ and only the goods counted as adjustable, $\mu = 0.85\times\frac{100}{70} = 1.21$. Profit is 10.

Now it buys a computer system. The goods, better managed, cost 60, and head office costs 30. Sales are still 100 and the profit is still 10. But $\mu = 0.85\times\frac{100}{60} = 1.42$.

Did market power rise? Marginal cost fell and the price did not, so the gap is real. But it pays for the system. That is lesson [1.1](01-01-the-markup.md) again: a markup is not a profit. If you count head office as adjustable too, the ratio is $\frac{100}{90}$ in both years, and nothing has happened.

**Example 2 (why you'd care): the evidence, both ways.**

*The first team* (Jan De Loecker, Jan Eeckhout and Gabriel Unger) found that the *median* firm did not change at all. The rise was at the top: firms with high markups raised them further, and they also grew. They also found that overhead rose, but not enough to eat up the rise, and that the average rate of profit went from 1 to 8 percent.

*The second team* (Lanier Benkard, Nathan Miller and Ali Yurukoglu) found that the first had left out 27 percent of the available observations, by rules that are in the published computer code but, they say, not in the article. With them back in, the average ends as high, but it rises late and mainly through finance, where interest received counts as sales and interest paid often does not count as a cost. Without finance it goes from about $1.17$ in 1980 to $1.36$ in 2016, half the published rise. Most of that came before 1988, and since then it has moved from just under $1.30$ to about $1.35$. Inside the average firm, markups *fell*. Buyers moving to high-markup firms remained. The first team answered, as the second quotes them, that the larger sample is distorted by some drug companies. The second says that it is not.

*What do single industries say?* This is where Module 7 pays off, since for one industry you can estimate demand. For **cars** from 1980 to 2018, markups *fell* although prices rose, as competition grew and cars got better. For more than a hundred kinds of **groceries and household goods** from 2006 to 2019, markups *rose*, mostly because costs fell and prices did not follow, and because shoppers became less careful about price.

So "are markups rising?" may be the wrong question. In some places they are, for several different reasons, and the reasons decide whether anyone should do something.

## Watch out

- **You might think** a careful study with thousands of firms must be right to the second digit. Another choice of firms cut the rise from 40 points to about 20. Start in the late 1980s and not in 1980, and it is nearer 7. Ask what was dropped, and which year the story begins.
- **You might think** a rise in the average means that your shop charges more. In the published numbers the middle firm did not move.
- **You might think** the critics showed that market power is no problem. They showed that this number does not prove that it grew everywhere. Beer, in the next lesson, is a case where it did grow.

## One-liner

> One markup for a whole economy is a fraction with a judgment on top, a judgment below, and thousands of different stories in between.

## Problems

**P1 (🟢)** A bakery has sales of 500 and spends 340 on flour, energy and hourly wages. $\theta$ is $0.8$. (a) Find $\mu$. (b) It also pays 120 for rent and managers. What is its profit? (c) What would you tell a newspaper that writes "bakery charges 18 percent too much"?

**P2 (🟡)** An economy has two firms. A has a markup of $1.2$ and 75 percent of sales. B has $2.0$ and 25 percent. (a) Find the average. (b) B grows to 50 percent of sales. Nobody changes a markup. Find the new average. (c) Give one story in which this is good news and one in which it is bad. (d) What data would tell the two apart?

**P3 (🔴, optional)** A firm's output is $q = Av^\theta$, where $v$ is an input bought at the price $w$. (a) Find the cost of producing $q$ and the marginal cost. (b) Show that $\frac pc = \theta\,\frac{pq}{wv}$. (c) An economist uses $\theta = 0.85$ for all years, but technology really moved from $0.85$ to $0.75$. Has the economist found a rise that is not there? (d) Use this to say why the demand approach and this one should be tried on the same industry.

<details>
<summary>Solutions</summary>

**P1.** (a) $0.8\times\frac{500}{340} = 1.18$. (b) $500 - 340 - 120 = 40$, 8 percent of sales. (c) A price equal to marginal cost would bring in $\frac{340}{0.8} = 425$, and costs are 460. The bakery would close. Some markup is needed to pay the rent.

**P2.** (a) $0.75\times1.2 + 0.25\times2.0 = 1.40$. (b) $1.60$. (c) Good: B makes something better or cheaper, and buyers came to it. Bad: B bought up its rivals or shut them out. (d) What happened to B's prices, quality and costs, and why the buyers moved. A high share won by low prices looks different from one won by mergers.

**P3.** (a) $v = \left(\frac qA\right)^{1/\theta}$, and the cost is $wv$. Marginal cost is $\frac{wv}{\theta q}$. (b) $\frac{p}{wv/(\theta q)} = \theta\,\frac{pq}{wv}$. (c) Yes. If the true markup stayed the same, a smaller $\theta$ means a smaller share of sales for the input. With $\theta$ held fixed, that is read as a markup $\frac{0.85}{0.75} = 1.13$ times as large. (d) They rest on different assumptions: one on technology and what counts as adjustable, the other on demand and conduct. If they agree, that is worth something.

</details>

## Flashback

**From [7.3](07-03-from-demand-to-costs.md):** A brand sells at 8 with an elasticity of 5. (a) Find its cost if it is priced on its own. (b) Its owner has a second brand that would catch 25 percent of those who leave, with the same price and elasticity. Find the cost now.

<details>
<summary>Solution</summary>

(a) $8 - \frac85 = 6.40$. (b) $m = 1.6 + 0.25m$ gives $m = 2.13$ and a cost of $5.87$.

</details>

## Connections

- **Backward:** Markup without profit is from [1.1](01-01-the-markup.md), and the winning of better firms from [1.4](01-04-counting-firms.md). [7.3](07-03-from-demand-to-costs.md) finds the same number from the demand side.
- **Forward:** [7.5](07-05-a-merger-from-start-to-finish.md) takes one industry where we know what happened.
- **Sideways:** The share of sales that goes to an input, and what it says about technology, is the growth accounting of [`grad-macro` 2.6](../../grad-macro/lessons/02-06-growth-accounting.md).
