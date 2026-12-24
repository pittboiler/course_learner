# Economic History · Lesson 6.3: Leaving gold

> ⏱ ~15 min · Module 6: Gold and the Great Depression · Builds on: [6.1 Money made of gold](06-01-money-made-of-gold.md), [6.2 From crash to depression](06-02-from-crash-to-depression.md) · Unlocks: [6.4 What ended it?](06-04-what-ended-it.md)

## Why this matters

On 21 September 1931 the Bank of England stopped paying out gold. The pound lost a quarter of its value within weeks. Respectable people expected chaos. A former minister of the Labour government that had fallen a month before, trying to defend gold, is said to have complained that nobody had told them one could do that.

There was no chaos. Britain's worst was soon over. France kept its promise, and in 1935 French output was still falling. Dozens of countries made this choice at different times. That makes it one of the best experiments in economic history, and small enough for you to work out by hand.

## The idea

What does leaving gold do?

The central bank is free. It can lower interest rates and let banks have cash, without watching the vault. Prices stop falling, so debts stop growing. The currency is cheaper, so exports sell better.

Now look at who left when. Britain went in September 1931. Sweden, Norway, Denmark, Finland and Portugal followed within weeks, and Japan in December. The United States left in the spring of 1933. Belgium held out to 1935. France, the Netherlands and Switzerland did so until the autumn of 1936, and Italy with them. (Italy had closed its gold window in all but name in 1934. Counting it as leaving then changes little below.)

If gold was the problem, those who left first should have recovered first.

But be careful. Perhaps the countries that left were just healthier. So do not compare *levels*. Compare *changes*. How did each group move after 1931, against how it was moving before? This is a **difference in differences**.

One more thing makes the test good. Norway and Denmark did not leave because of some plan. They sold their bacon, butter and fish to Britain, and when the pound fell they had little choice.

## The formal version

For a group that leaves early (E) and one that stays (L), before and after:

$$\boxed{\ \Delta\Delta = (Y^E_1 - Y^E_0) - (Y^L_1 - Y^L_0)\ }$$

*In words:* [how much more did the first group change than the second?](../reference.md#difference-in-differences)

With many countries and many dates, fit a line. If $x_i$ is the number of years that country $i$ stayed on gold after Britain had left, and $y_i$ its growth,

$$b = \frac{\sum (x_i - \bar x)(y_i - \bar y)}{\sum (x_i - \bar x)^2}.$$

*In words:* the slope says how much growth goes with [one more year on gold](../reference.md#slope-by-hand).

## Picture

![Output per person with 1929 as 100, averaged over seven countries that left gold in 1931 and five that stayed until 1935 or 1936. In 1931 they stand at 98 and 94. By 1935 the first group is at 108 and the second at 91.](assets/06-03-fig1.svg)

## Worked examples

**Example 1: two groups.** Take the seven countries that left in 1931 (Britain, Sweden, Norway, Denmark, Finland, Portugal, Japan) and five that stayed until 1935 or 1936 (Belgium, France, Netherlands, Switzerland, Italy). Average output per person, 1929 = 100:

| | 1931 | 1935 | Change |
|---|---|---|---|
| Left in 1931 | 98.0 | 108.3 | +10.3 |
| Stayed | 93.6 | 91.0 | −2.6 |

$$\Delta\Delta = 10.3 - (-2.6) = 12.9 \text{ points}.$$

That is a large number, about two fifths of the whole American collapse.

Now attack it. In 1931 the first group already stood $4.4$ points higher. It had been doing better *before* anybody left. If that lead would have gone on growing by itself, part of the $12.9$ is not due to gold.

Look at prices too. In the first group they were the same in 1935 as in 1931. In the second they fell by another 16 percent. That is the path along which the theory says it should work.

**Example 2 (why you'd care): a regression with pencil and paper.** Take four countries. $x$ is the number of years on gold after September 1931, and $y$ the growth of output per person from 1932 to 1935, in percent.

| | $x$ | $y$ | $x - \bar x$ | $y - \bar y$ | product | square |
|---|---|---|---|---|---|---|
| Britain | 0 | 13 | −2.5 | 4.75 | −11.875 | 6.25 |
| United States | 1.5 | 11 | −1 | 2.75 | −2.75 | 1 |
| Belgium | 3.5 | 6 | 1 | −2.25 | −2.25 | 1 |
| France | 5 | 3 | 2.5 | −5.25 | −13.125 | 6.25 |
| Mean or sum | 2.5 | 8.25 | | | −30 | 14.5 |

$$b = \frac{-30}{14.5} = -2.1.$$

Each further year on gold goes with about 2 points less growth. "Four countries, well chosen," you may say. Rightly. With all thirteen the slope is $-2.0$, with a standard error of $0.6$. Portugal hardly grew although it left early, and Finland grew by 21 percent. The line is a tendency.

Barry Eichengreen and Jeffrey Sachs made this comparison famous in 1985. It changed what economists think about the Depression. The countries did not suffer to the same degree, and what divided them was mostly the date on which they let go.

## Watch out

- **You might think** a cheaper currency only steals customers from the neighbors. Partly it does. But if *all* leave gold, no one gains customers and everyone still gains freedom to end deflation.
- **You might think** the pattern proves cause by itself. Countries chose when to leave. What helps is that the smallest ones followed Britain, that the price data fit, and that the result holds up when single countries are dropped.
- **You might think** staying was foolish. In 1931 the French remembered the inflation of the 1920s, which had eaten four fifths of the franc. They were fighting the last war, as people do.

## One-liner

> The countries that broke their promise to gold first were the first to recover.

## Problems

**P1 (🟢)** In 1931 Norway (left that year) and Switzerland (left in 1936) both stood at 98, with 1929 = 100. In 1935 Norway stood at 112 and Switzerland at 89. (a) Find the difference in differences. (b) In 1930 Norway had been at 107 and Switzerland at 98. Why does this make you less sure? (c) In which direction does it push?

**P2 (🟡)** Four countries stayed on gold for 0, 1, 3 and 4 years after the first one left. They grew by 10, 9, 4 and 1 percent. (a) Find the slope by hand. (b) What does the line predict for a country that stayed for 2 years? (c) A fifth country stayed for 4 years and grew by 11 percent. Compute the new slope. What does one country do to your confidence?

**P3 (🔴, optional)** Two countries, each on gold. If one leaves alone it gains 6, and the other loses 2. If both leave, each gains 5. If neither does, both get 0. (a) What does each do? (b) Is this a prisoner's dilemma? (c) Contemporaries called devaluations "beggar thy neighbor". When is this fair, and when not?

<details>
<summary>Solutions</summary>

**P1.** (a) $(112 - 98) - (89 - 98) = 14 + 9 = 23$ points. (b) The two were not on the same path before 1931. Norway fell by 9 points in 1931, from a very good year. (A large strike and lockout that year is part of it.) (c) Upward. Part of the Norwegian rise is a return to normal after one bad year.

**P2.** (a) Means 2 and 6. Products: $-2\times4 = -8$, $-1\times3 = -3$, $1\times(-2) = -2$, $2\times(-5) = -10$, together $-23$. Squares: $4 + 1 + 1 + 4 = 10$. Slope $-2.3$. (b) At the mean of $x$ the line passes through the mean of $y$: 6 percent. (c) New means: $2.4$ and $7$. Products: $-2.4\times3 = -7.2$, $-1.4\times2 = -2.8$, $0.6\times(-3) = -1.8$, $1.6\times(-6) = -9.6$, $1.6\times4 = 6.4$, together $-15.0$. Squares: $5.76 + 1.96 + 0.36 + 2.56 + 2.56 = 13.2$. Slope $-1.14$. One country halves it. With so few points, always check whether the result hangs on one of them.

**P3.** (a) Leaving is better whatever the other does ($6 > 0$ and $5 > -2$). So both leave. (b) No. In a prisoner's dilemma both end up worse off than if both had held back. Here both end up better off. (c) Fair for the one who leaves alone, as the other loses 2. Not fair for the group: a round of devaluations left everyone with easier money. It would have been better still if they had done it together and at once.

</details>

## Flashback

**From [6.2](06-02-from-crash-to-depression.md):** The public holds $c = 0.25$ and banks hold $\rho = 0.15$ per unit of deposits. The base is 400. Find the money supply. A panic raises $c$ to $0.45$. What now?

<details>
<summary>Solution</summary>

$1.25/0.40 = 3.125$, so 1,250. After: $1.45/0.60 = 2.417$, so 967, down by 23 percent.

</details>

## Connections

- **Backward:** Policy at a border, the same idea as in Mississippi ([6.2](06-02-from-crash-to-depression.md)).
- **Forward:** [6.4](06-04-what-ended-it.md) stays with one country, the United States, and splits its recovery.
- **Sideways:** What this comparison needs in order to be valid is spelled out in [`econometrics` 4.3](../../econometrics/lessons/04-03-difference-in-differences.md). Why a promise to hold a rate breaks is [`international-economics` 5.2](../../international-economics/lessons/05-02-the-crisis-you-can-date.md).
