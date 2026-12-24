# Macroeconomics · Lesson 2.4: The Solow model

> ⏱ ~15 min · Module 2: The long run · Builds on: [2.1 Production and who gets what](02-01-production-and-who-gets-what.md), [2.3 Saving, investment, and the real interest rate](02-03-saving-investment-and-the-real-interest-rate.md) · Unlocks: [2.5 Growth accounting](02-05-growth-accounting-and-why-countries-differ.md), [`grad-macro` 2.1](../../grad-macro/lessons/02-01-solow-model.md)

## Why this matters

Can a country save its way to wealth? Will poor countries catch up? How long does it take to recover from a war that flattens half the factories? One small model answers all three, and its main answer is a disappointment that shaped modern economics: saving more makes you *richer*, but it does not make you *grow* forever.

## The idea

Think of a workshop where every worker has some machines. Each year the workshop sets aside a fraction of its output to buy more. Each year some machines wear out.

With few machines, every new one adds a lot of output, and there is little to replace, so the stock grows quickly. With many machines, a new one barely helps, while replacing worn-out ones eats more and more of what is set aside. Eventually the whole of new investment goes to standing still.

That resting point is the **steady state**. Saving a larger fraction moves it up, so output climbs to a new, higher plateau and then stops again. For growth that never stops, something has to keep making machines and workers more productive.

## The formal version

Work per worker: $k = K/L$, $y = Y/L$, with $y = f(k) = A k^{\alpha}$. The economy saves and invests a constant fraction $s$ of output. Capital per worker shrinks because machines depreciate at rate $\delta$ and because the labor force, growing at rate $n$, has to be equipped. To a good approximation,

$$\boxed{\,\Delta k = s f(k) - (n+\delta)\,k\,}$$

*In words:* capital per worker rises by what each worker's output sets aside, less what is needed to replace worn machines and equip new workers. The second term is [**break-even investment**](../reference.md#break-even-investment).

**[Steady state](../reference.md#steady-state).** Set $\Delta k = 0$ with $A = 1$:

$$s\,k^{*\alpha} = (n+\delta)k^* \quad\Longrightarrow\quad k^* = \left(\frac{s}{n+\delta}\right)^{\frac{1}{1-\alpha}}, \qquad y^* = \left(\frac{s}{n+\delta}\right)^{\frac{\alpha}{1-\alpha}}.$$

*In words:* thriftier countries with slower population growth settle at more capital and more output per worker. Because $\alpha<1$, $f$ flattens out while break-even investment rises along a straight line, so the two cross exactly once above zero and every starting point leads there.

**What saving cannot do.** At $k^*$, output per worker is constant. Raising $s$ gives growth *during the transition* and a higher *level* afterwards, with no lasting change in the growth rate. If technology improves steadily (a labor-augmenting rate $g$), output per worker grows at exactly $g$ in the long run, whatever $s$ is; [`grad-macro` 2.1](../../grad-macro/lessons/02-01-solow-model.md) does that version.

**The [golden rule](../reference.md#golden-rule).** More saving is not always better, since the point is to consume. Steady-state consumption is $c^* = f(k^*) - (n+\delta)k^*$, largest where

$$f'(k_{gr}) = n + \delta.$$

*In words:* build capital until the last machine's product only just covers its own upkeep. For Cobb–Douglas this happens when $s = \alpha$.

## Picture

![Investment per worker is a flattening curve and break-even investment a straight line. They cross at k-star equal to 8, where both are 0.48. To the left investment exceeds break-even and capital grows; to the right it falls.](assets/02-04-fig1.svg)

## Worked examples

**Example 1 (steady state).** $f(k) = k^{1/3}$, $s = 0.24$, $n + \delta = 0.06$.

$$k^* = \left(\frac{0.24}{0.06}\right)^{3/2} = 8, \qquad y^* = 8^{1/3} = 2, \qquad c^* = 0.76\cdot 2 = 1.52.$$

Check: investment $0.24\times2 = 0.48$; break-even $0.06\times8 = 0.48$ ✓.

*Golden rule:* $s = 1/3$ gives $k_{gr} = (0.3333/0.06)^{3/2} = 13.1$, $y = 2.357$ and $c = 1.571$. Getting there would raise consumption by about 3 percent in the end, and lower it on the way.

**Example 2 (why you'd care): saving more.** From that steady state, raise $s$ to $0.30$.

*Where it ends:* $k^* = 5^{3/2} = 11.18$ and $y^* = 2.236$, up 11.8 percent.

*How fast it starts:* capital grows at $\Delta k/k = s k^{\alpha-1} - (n+\delta) = 0.30\cdot 8^{-2/3} - 0.06 = 0.075 - 0.06 = 1.5$ percent a year. Output per worker grows a third as fast ($\alpha = 1/3$): 0.5 percent.

*What it costs:* consumption falls at once from $1.52$ to $0.70\times2 = 1.40$, and ends at $1.565$.

So a permanent rise in thrift by a quarter buys a growth spurt that starts at half a percent a year and fades, for a total gain under 12 percent. Simulating the model, half of the gain takes about 17 years. A country that has grown several-fold did not do it this way alone.

## Watch out

- **You might think** a high-saving country grows faster. In transition, yes. In steady state, no: the level differs, the growth rate does not.
- **You might think** poor countries must catch up with rich ones. The model says each country heads to *its own* steady state. Countries with the same $s$, $n$, $\delta$ and technology converge; others need not ([2.5](02-05-growth-accounting-and-why-countries-differ.md)).
- **You might think** the steady state is a standstill. Total output still grows at $n$, and per worker at $g$ once technology improves.

## One-liner

> Capital runs into diminishing returns and upkeep does not, so saving sets how high you climb and only technology keeps you climbing.

## Problems

**P1 (🟢)** With $f(k) = k^{1/2}$, $s = 0.20$ and $n+\delta = 0.10$, find $k^*$, $y^*$ and $c^*$, and check that investment equals break-even.

**P2 (🟡)** Example 1's economy is at its steady state when a war destroys half its capital and none of its workers. By how much does output per worker fall? Compare the marginal product of capital before and after, and find the initial growth rate of output per worker. Why did several economies grow unusually fast after 1945?

**P3 (🔴, optional)** Derive the golden-rule condition, show that it requires $s = \alpha$ under Cobb–Douglas, and explain why an economy with $s > \alpha$ could make *every* generation better off by saving less.

<details>
<summary>Solutions</summary>

**P1.** $k^* = (0.20/0.10)^{1/(1/2)} = 2^2 = 4$, $y^* = 2$, $c^* = 0.8\times2 = 1.6$. Investment $0.2\times2 = 0.4$; break-even $0.10\times4 = 0.4$ ✓.

**P2.** $k$ falls from 8 to 4, so $y$ falls from 2 to $4^{1/3} = 1.587$, down 20.6 percent. Half the capital costs a fifth of the output, because of diminishing returns.

Marginal product $f'(k) = \tfrac13k^{-2/3}$: before, $\tfrac13\cdot\tfrac14 = 0.083$; after, $\tfrac13\cdot0.397 = 0.132$. Each new machine is worth 59 percent more.

Capital growth: $0.24\cdot4^{-2/3} - 0.06 = 0.0952 - 0.06 = 3.5$ percent a year, so output per worker grows at first by about $3.5/3 = 1.2$ percent. An economy far below its steady state, with its workers and know-how intact, grows quickly by rebuilding. That is one standard account of the fast postwar growth in Germany and Japan. The model's 1.2 percent is well short of what those countries achieved, so adopting better technology must have done much of the work.

**P3.** Steady-state consumption is $c(k) = f(k) - (n+\delta)k$. Setting $c'(k)=0$ gives $f'(k_{gr}) = n+\delta$; since $f''<0$ this is a maximum. In any steady state $sf(k) = (n+\delta)k$, so at the golden rule

$$s = \frac{(n+\delta)k_{gr}}{f(k_{gr})} = \frac{f'(k_{gr})k_{gr}}{f(k_{gr})} = \alpha$$

for Cobb–Douglas, whose elasticity of output to capital is $\alpha$ everywhere.

If $s>\alpha$, capital is above $k_{gr}$ and its upkeep costs more than it yields. Cut $s$ to $\alpha$: consumption jumps today because less is set aside, and it stays above its old path all the way to a steady state with *higher* consumption. Nobody loses. This is **dynamic inefficiency**. For $s<\alpha$ there is a real trade: today's consumers pay for tomorrow's.

</details>

## Flashback

**From [Lesson 2.2](02-02-consumption-and-saving-in-two-periods.md) (Consumption and saving in two periods):** A household has $y_1 = 20$, $y_2 = 24.2$, faces $r = 0.10$, and has $\beta = 1/1.1$. Find its consumption in each period and what it borrows or saves. What happens to $c_1$ if it cannot borrow?

<details>
<summary>Solution</summary>

$W = 20 + 24.2/1.1 = 20 + 22 = 42$. Since $\beta(1+r) = 1$, $c_1 = c_2 = c$ with $c(1 + 1/1.1) = 42$, so $c = 42\times1.1/2.1 = 22$.

It borrows 2 and repays 2.2, leaving $24.2 - 2.2 = 22$ ✓. If it cannot borrow, $c_1 = 20$ and $c_2 = 24.2$, and it would spend all of a small windfall now.

</details>

## Connections

- **Backward:** $s f(k)$ is [2.3](02-03-saving-investment-and-the-real-interest-rate.md)'s saving equal to investment, year after year. The marginal product $f'(k)$ is [2.1](02-01-production-and-who-gets-what.md)'s rental rate, so capital deepening lowers interest rates and raises wages.
- **Forward:** [2.5](02-05-growth-accounting-and-why-countries-differ.md) asks how much of actual growth was capital. [`grad-macro` 2.2](../../grad-macro/lessons/02-02-convergence-solow-diagram.md) measures the speed of convergence, and [2.3](../../grad-macro/lessons/02-03-ramsey-cass-koopmans.md) lets households choose $s$ with this module's Euler equation.
- **Sideways:** $\Delta k = sf(k) - (n+\delta)k$ is a one-dimensional dynamical system with a stable fixed point ([`dynamical-systems`](../../dynamical-systems/syllabus.md)). P3's result for overlapping generations is [`grad-macro` 3.2](../../grad-macro/lessons/03-02-dynamic-inefficiency.md). A state that forced up its saving rate for decades, and ran into this diagram, is [`economic-history` 7.4](../../economic-history/lessons/07-04-the-soviet-experiment.md).
