# Macroeconomics · Lesson 2.5: Growth accounting and why countries differ

> ⏱ ~15 min · Module 2: The long run · Builds on: [1.2 Real, nominal, and growth rates](01-02-real-nominal-and-growth-rates.md), [2.4 The Solow model](02-04-the-solow-model.md) · Unlocks: [`grad-macro` 2.6](../../grad-macro/lessons/02-06-growth-accounting.md), [`institutions-and-development`](../../institutions-and-development/syllabus.md)

## Why this matters

[2.4](02-04-the-solow-model.md) said capital alone cannot sustain growth. How would you check that against a real economy? And if some countries produce twenty times as much per worker as others, is it because they have more machines? Both questions yield to the same trick: weight each input by its share of income, add up, and see what is left. What is left is the most important number in long-run economics, and nobody measures it directly.

## The idea

A bakery's output rises 10 percent in a year. It added ovens and hired bakers. If the extra ovens and bakers would on their own have given 7 percent, the other 3 came from doing something better: a new recipe, a better layout, less waste.

Growth accounting does that for a country. The hard part is knowing how much an extra oven "would have given". [2.1](02-01-production-and-who-gets-what.md) supplies the answer: in competitive markets each input is paid what it adds. So capital's share of income tells you how much weight a 1 percent rise in capital deserves.

The leftover is called **total factor productivity** growth, or the **Solow residual**. It is found by subtraction, so it contains technology and also everything mismeasured. Moses Abramovitz called it a "measure of our ignorance".

## The formal version

From $Y = AK^{\alpha}L^{1-\alpha}$ and the growth rules (products add, powers scale):

$$\boxed{\,g_Y = g_A + \alpha\,g_K + (1-\alpha)\,g_L\,}$$

*In words:* output growth is productivity growth, plus capital growth weighted by capital's share, plus labor growth weighted by labor's share.

Everything but $g_A$ is measured, so the [**Solow residual**](../reference.md#solow-residual) is

$$g_A = g_Y - \alpha\,g_K - (1-\alpha)\,g_L.$$

**Per worker.** Subtract $g_L$ from both sides, with $y = Y/L$ and $k = K/L$:

$$g_y = g_A + \alpha\,g_k.$$

*In words:* output per worker grows because workers have more capital, or because everything works better.

**Levels: comparing countries.** The same function compares places instead of years. For two countries,

$$\frac{y_1}{y_2} = \frac{A_1}{A_2}\left(\frac{k_1}{k_2}\right)^{\alpha}.$$

There is a subtlety. A country with better technology *accumulates more capital because of it*, so crediting that capital to thrift is unfair. Rewriting in terms of the capital–output ratio removes the induced part:

$$y = A^{\frac{1}{1-\alpha}}\left(\frac{K}{Y}\right)^{\frac{\alpha}{1-\alpha}}.$$

*In words:* output per worker depends on productivity, amplified, and on how capital-intensive the economy is relative to its output. With $\alpha = 1/3$ the exponents are $3/2$ and $1/2$. This is called **development accounting**.

## Picture

![Bars for US private nonfarm business, 1987 to 2025. Output per hour grew 2.0 percent a year. It splits into productivity 0.9, more capital per hour 0.9, and a more skilled work force 0.3.](assets/02-05-fig1.svg)

## Worked examples

**Example 1 (the residual).** An economy with $\alpha = 0.3$ grows 3.5 percent a year. Capital grows 5 percent and labor 1 percent.

$$g_A = 3.5 - 0.3(5) - 0.7(1) = 3.5 - 1.5 - 0.7 = 1.3\%.$$

Capital explains 1.5 points, labor 0.7 and productivity 1.3. Per worker: $g_y = 2.5$ and $\alpha g_k = 0.3(4) = 1.2$, leaving $1.3$ ✓.

For the United States, the picture gives the Bureau of Labor Statistics' figures. Over 38 years, a bit under half of the growth in output per hour was productivity. The Bureau separates out a more educated and experienced work force; in the simple formula above, that 0.3 would be hidden inside $g_A$. Each better measurement of inputs shrinks our ignorance a little.

**Example 2 (why you'd care): is it machines?** Output per worker in the richest economies is something like twenty times that in the poorest. Suppose capital per worker were the only difference, with the same $A$ and $\alpha = 1/3$. Then

$$20 = \left(\frac{k_1}{k_2}\right)^{1/3} \;\Longrightarrow\; \frac{k_1}{k_2} = 20^3 = 8{,}000.$$

The marginal product of capital is $\alpha y/k$, so in the poor country it would be $8{,}000/20 = 400$ times higher. If a machine earned 10 percent in the rich country, it would earn 4,000 percent in the poor one. Capital would pour in and close the gap. Nothing like that happens, so capital cannot be the main story. Robert Lucas made this argument in 1990, and it is known as the Lucas paradox.

The levels formula puts a size on it. If the rich country has $K/Y = 3$ and the poor one $1.5$, capital intensity accounts for a factor $(3/1.5)^{1/2} = 1.41$. The remaining $20/1.41 = 14$ is schooling and productivity. Why productivity differs so much is the question [`institutions-and-development`](../../institutions-and-development/syllabus.md) is about.

## Watch out

- **You might think** the residual *is* technology. It is whatever the inputs miss: better management, moving workers from farms to factories, unmeasured skills, idle machines in a recession, and errors in the data.
- **You might think** the accounting shows what *caused* growth. It divides up what happened. If better technology caused the investment, its true contribution is larger than $g_A$ (P3).
- **You might think** the weights should sum to more than one if both inputs are vital. The weights are income shares and sum to one under constant returns. "Vital" is about the total; the weights are about the margin.

## One-liner

> Weight input growth by income shares and subtract: what is left is productivity, and it is most of why some countries are rich.

## Problems

**P1 (🟢)** Output grows 4 percent, capital 6 percent and labor 1.5 percent, with $\alpha = 1/3$. Find the Solow residual and the contribution of each input.

**P2 (🟡)** US output per hour grew 2.0 percent a year from 1987 to 2025. Suppose it had grown 1.6 percent instead. How much lower would output per hour be at the end? What does this say about arguments over a few tenths of a point?

**P3 (🔴, optional)** An economy is on a Solow growth path where technology makes output per worker and capital per worker both grow at 2 percent a year, with $\alpha = 1/3$. What does growth accounting attribute to capital, and what to productivity? If technology had stood still, how much of the 2 percent would have remained? Reconcile the two answers.

<details>
<summary>Solutions</summary>

**P1.** Capital: $\tfrac13(6) = 2.0$. Labor: $\tfrac23(1.5) = 1.0$. Residual: $4 - 2 - 1 = 1.0$ percent. Half the growth was capital, a quarter labor, a quarter productivity.

**P2.** $1.020^{38} = 2.122$ and $1.016^{38} = 1.828$. Ratio $1.828/2.122 = 0.861$: about 14 percent lower. (Equivalently, the actual level is 16 percent above the slower path.) Four tenths of a point, too small to notice in any year's data, is worth about a seventh of output per hour after 38 years. This is why economists argue so hard over whether a productivity slowdown or a speed-up is real.

**P3.** *Accounting:* capital gets $\alpha g_k = \tfrac13(2) = 0.67$ points and productivity $g_A = 1.33$. It says a third of growth came from capital.

*Counterfactual:* with no technical progress the economy sits at a steady state where output per worker is constant ([2.4](02-04-the-solow-model.md)). **None** of the 2 percent remains.

Both are right, about different questions. Accounting asks how much of growth *passed through* more machines. The counterfactual asks what would have happened without better technology, and the machines were there only because better technology kept making them worth buying. The $K/Y$ version agrees with the counterfactual: on this path $K/Y$ is constant, so it credits capital with nothing.

</details>

## Flashback

**From [Lesson 2.3](02-03-saving-investment-and-the-real-interest-rate.md) (Saving, investment, and the real interest rate):** A closed economy has $\bar Y = 1{,}500$, $G = 250$, $T = 200$, $C = 35 + 0.75(Y-T)$ and $I = 400 - 40r$ ($r$ in percent). Find national saving and the real rate. The government then cuts taxes by 40. Find the new rate.

<details>
<summary>Solution</summary>

$C = 35 + 0.75(1{,}300) = 1{,}010$, so $S = 1{,}500 - 1{,}010 - 250 = 240$. Then $400 - 40r = 240$ gives $r = 4$ percent.

The tax cut raises consumption by $0.75\times40 = 30$, so saving falls to 210 and $400 - 40r = 210$ gives $r = 4.75$ percent. Investment falls by 30, the part of the tax cut that was spent.

</details>

## Connections

- **Backward:** the formula is [1.2](01-02-real-nominal-and-growth-rates.md)'s growth-rate arithmetic applied to [2.1](02-01-production-and-who-gets-what.md)'s production function. In calculus terms it is a total differential of $\ln Y$, with the income shares as elasticities ([`calc-refresher` 4.1](../../calc-refresher/lessons/04-01-partial-derivatives-and-gradient.md)).
- **Forward:** Module 3 leaves production behind and asks what sets the price level. [`grad-macro` 2.5](../../grad-macro/lessons/02-05-endogenous-growth-ak-ideas.md) explains where $A$ comes from, and [2.6](../../grad-macro/lessons/02-06-growth-accounting.md) derives the weights for any constant-returns technology from competitive factor pricing.
- **Sideways:** the empirical search for why $A$ differs between countries runs through [`institutions-and-development`](../../institutions-and-development/syllabus.md). The same account for Britain's Industrial Revolution, where the remainder turns out surprisingly small, is [`economic-history` 4.1](../../economic-history/lessons/04-01-how-big-was-it.md).
