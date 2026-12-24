# Accounting & Corporate Finance · Lesson 6.5: The option to wait

> ⏱ ~15 min · Module 6: What is it worth? · Builds on: [3.5 Should we do it?](03-05-should-we-do-it.md), [4.2 The price of risk](04-02-the-price-of-risk.md), [6.1 Forecast and discount](06-01-forecast-and-discount.md) · Unlocks: [6.6 One company from start to finish](06-06-one-company-from-start-to-finish.md)

## Why this matters

In the middle of a crowded city there is a parking lot. Around it stand buildings of thirty floors. The owner could sell to a builder tomorrow, at a profit. Is the owner asleep? Gold mines show the same puzzle. A mine that loses money every month often stays open. One that would make money if it opened often stays shut. The rule of [3.5](03-05-should-we-do-it.md) says: do it if NPV is above zero. It leaves out something that the owner of the lot understands very well. If you build today, you give up the right to decide tomorrow.

## The idea

Building is hard to undo. Waiting is not. If you wait for a year, you will know more. If prices have gone up, you build and lose little. If they have collapsed, you do not build and you save a fortune.

So the right to wait is worth something. When you build, you use it up. That is a cost of the project, though no bill comes for it. The correct rule is: build only if the project is worth more than its cost *plus* the option that you kill.

The value of an option has a strange property. **It grows with uncertainty.** In normal projects a wider spread is bad news. But if you can take the good outcomes and refuse the bad ones, you want the spread to be wide.

Waiting is not free either. The lot could be earning rent. A rival might build next door. So the decision is a race between what you learn and what you lose.

Many things that firms do make sense only in this light: a small first shop in a new country, a laboratory that tests ten ideas and drops nine, a clause that lets you cancel.

## The formal version

A [**real option**](../reference.md#real-option) is the right, without the duty, to do something with a real asset later: start, expand, stop or switch.

*One step.* The finished project is worth $V$ today. In a year it will be worth $uV$ or $dV$. The safe rate is $r$, and building costs $K$. Define

$$q = \frac{(1 + r) - d}{u - d},$$

$$\boxed{\ \text{value of waiting} = \frac{q\,\max(uV - K, 0) + (1 - q)\,\max(dV - K, 0)}{1 + r}\ }$$

$q$ is the [**risk-neutral probability**](../reference.md#risk-neutral-probability). It is not the true chance. It is the weight that prices the project itself correctly: $\frac{q\,uV + (1 - q)\,dV}{1 + r} = V$. *In words:* use the weights that the market has already put on up and down, and average what you would do in each case.

*Rule:* build now only if $V - K$ is larger than the value of waiting.

If the project pays a share $\delta$ of its value during the year, and you miss it by waiting, replace $V$ on the right by $(1 - \delta)V$.

## Picture

![The value of a building lot against the value of the finished house, with a building cost of 100. Building now pays from 100. Waiting is worth more until the house is worth 122.](assets/06-05-fig1.svg)

## Worked examples

**Example 1: the lot.** A finished house would be worth 110 today. It costs 100 to build, now or in a year. Next year the house will be worth 143 or 88 ($u = 1.3$, $d = 0.8$). The safe rate is 5 percent.

*Build now:* $110 - 100 = 10$. A positive NPV. The old rule says go.

*Wait:* if up, build and gain 43. If down, do nothing. $q = \frac{1.05 - 0.8}{0.5} = 0.5$.

$$\frac{0.5\times43 + 0.5\times0}{1.05} = 20.5.$$

Waiting is worth twice as much. The project is good, and doing it *now* is a mistake that costs $10.5$.

Why trust this strange $q$? Because you could make the same payoff with things that have a price. Hold $\frac{43}{55} = 0.78$ of a finished house and borrow $65.5$. If up: $0.78\times143 - 68.8 = 43$. If down: $0.78\times88 - 68.8 = 0$. That costs $86 - 65.5 = 20.5$ today. Two things that pay the same must cost the same.

**Example 2 (why you'd care): when is the time?** Suppose now that a finished house would bring in rent of 8 percent of its value during the year. Then waiting costs something. The house will be worth $0.92\times1.3 = 1.196$ or $0.92\times0.8 = 0.736$ times today's value.

At $V = 110$: waiting is worth $\frac{0.5\times(131.6 - 100)}{1.05} = 15$. Still more than 10. Wait.

At $V = 130$: waiting is worth $\frac{0.5\times55.5}{1.05} = 26.4$, and building now 30. Build.

The two are equal at $V = 122$. So the owner should not ask "is the house worth more than it costs?" but "is it worth *22 percent more* than it costs?" With more uncertainty this gap gets wider.

This explains many things. Why firms ask for returns far above their cost of capital. Why investment freezes when nobody knows what the tax or the tariff will be next year, even if both possible answers would be bearable. And the mines: two researchers followed 285 gold mines in North America over ten years. Openings and closings fit this logic fairly well. To close a mine costs money, and so does reopening it. So a mine stays open below the price at which it breaks even, and stays shut above it, because its owners wait to be sure.

## Watch out

- **You might think** the option argument means "always wait". It is weak when rivals can take the chance from you, when little will be learned, or when the project earns a lot in the meantime.
- **You might think** "strategic option value" may be added to any project that fails the test. Ask: what exactly will we learn, by when, and what would make us stop? If nobody can answer, there is no option. There is only a hope.
- **You might think** uncertainty is good. It is good for the holder of a choice. For someone who has already built, it is only risk.

## One-liner

> An investment that cannot be undone uses up the right to decide later, so it has to beat not only its cost but also the value of waiting.

## Problems

**P1 (🟢)** A license lets you build a wind farm for 100, now or in a year. A finished one is worth 100 today, and next year 120 or 90. The safe rate is zero. (a) What is the NPV of building now? (b) Find $q$ and the value of waiting. (c) What is the most that you would pay for the license?

**P2 (🟡)** A drug has a chance of 20 percent to work. Finding out costs 10 now. Building the plant costs 100 next year, and a working drug is then worth 200. A drug that fails is worth nothing. The safe rate is 5 percent, and whether the drug works has nothing to do with the economy. (a) Value the plan "test and build whatever happens". (b) Value the plan "test, and build only if it works". (c) Where does the difference come from? Why is this called an option to abandon?

**P3 (🔴, optional)** Take Example 1, but with $u = 1.5$ and $d = 0.7$. (a) Find $q$ and the value of waiting. (b) Compare with Example 1 and explain. (c) A minister says: "We have only announced that there *may* be a new yearly tax on all buildings, old and new, from next year. Nobody has paid a cent yet, so it cannot have done any harm." Answer.

<details>
<summary>Solutions</summary>

**P1.** (a) 0. (b) $q = \frac{1 - 0.9}{0.3} = \frac13$. Waiting: $\frac13\times20 = 6.7$. (c) $6.7$. A project with an NPV of zero can carry a valuable right.

**P2.** (a) $-10 - \frac{100}{1.05} + \frac{0.2\times200}{1.05} = -67.1$. (b) $-10 + \frac{0.2\times(200 - 100)}{1.05} = +9.0$. (c) In four of five cases you save the 100 for the plant. You buy information for 10 and can walk away. Judged as one block, the project looks terrible. This is why research is paid for in stages, and start-ups too ([5.3](05-03-start-up-money.md)).

**P3.** (a) $q = \frac{1.05 - 0.7}{0.8} = 0.4375$. If up, the house is worth 165 and you gain 65. Value: $\frac{0.4375\times65}{1.05} = 27.1$. (b) It was $20.5$. The house is worth the same 110 today, but the good case is better and the bad case does not concern you. (c) The announcement has widened the spread. Owners who would have built this year now gain more by waiting to see. Building stops at once. Uncertainty about a tax can hold back more investment than the tax. (If the tax spared houses that already stand, the threat would do the opposite: everybody would hurry.)

</details>

## Flashback

**From [6.4](06-04-buying-with-borrowed-money.md):** A fund puts in 100, borrows 200, and buys a firm at 6 times its EBITDA of 50. It sells at 7 times an EBITDA of 50, with debt of 150. Split the gain.

<details>
<summary>Solution</summary>

Out: $350 - 150 = 200$. Gain 100: growth 0, multiple $1\times50 = 50$, debt 50.

</details>

## Connections

- **Backward:** This repairs the NPV rule of [3.5](03-05-should-we-do-it.md) for decisions that can wait.
- **Forward:** A young or fast-growing firm is a bundle of such options, which is one reason why its price can look too high ([6.6](06-06-one-company-from-start-to-finish.md)).
- **Sideways:** The one-step tree is the first step of [`mathematical-finance` 1.5](../../mathematical-finance/lessons/01-05-binomial-model-risk-neutral-valuation.md). When to stop waiting is an optimal stopping problem ([`mathematical-finance` 4.4](../../mathematical-finance/lessons/04-04-american-options-optimal-stopping.md)). An incumbent who must commit for the sake of its rivals has the opposite interest: see [`industrial-organization` 4.5](../../industrial-organization/lessons/04-05-moves-that-keep-rivals-out.md).
