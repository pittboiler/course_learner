# Economic History · Lesson 6.4: What ended it?

> ⏱ ~15 min · Module 6: Gold and the Great Depression · Builds on: [6.2 From crash to depression](06-02-from-crash-to-depression.md), [6.3 Leaving gold](06-03-leaving-gold.md) · Unlocks: [7.3 The great leveling, and after](07-03-the-great-leveling-and-after.md), [7.6 The golden age and after](07-06-the-golden-age-and-after.md)

## Why this matters

Ask at any dinner what ended the Great Depression in the United States. "The New Deal," says one. "The war," says another. "It would have ended sooner if the government had left it alone," says a third.

Christina Romer asked the question in a paper of 1992 and gave an answer that none of the three expected. It had a lot to do with gold that was running away from Hitler.

## The idea

First get the facts in order. The Depression did not simply lie there until 1941. From 1933 to 1937 American output per person grew by almost 8 percent a year. That is among the fastest peacetime growth in American history. But the hole was so deep that even this did not fill it. Then came a second slump in 1937–38, and only after it the war boom.

So there are three questions: what started the recovery, what interrupted it, and what finished it?

Line up the suspects.

*Gold and money.* In April 1933 Roosevelt cut the dollar loose, and in January 1934 he fixed it again at 35 dollars an ounce instead of $20.67$. Gold poured in, first because it bought more dollars and later because Europe was afraid. The Treasury turned it into money, which grew by a third in four years.

*Expectations.* People had learned that prices fall. Now a president said aloud that he wanted them to rise. If you believe that, buying today is cheap.

*Government spending.* The New Deal hired millions. But taxes went up too, and the states cut back. The change in the *deficit*, which is what pushes demand, was small.

*Cartels.* A law of 1933 let firms agree on prices and raised wages by decree. That probably slowed the recovery.

*The tariff of 1930.* It is a popular villain. By Douglas Irwin's estimate it explains 4 or 5 of the 40 points by which American imports fell. Falling prices added to it, since many duties were a fixed number of cents. The largest part was that people had no money.

*War.* From 1940 the government bought without counting.

## The formal version

Let output growth, compared with normal, depend on last year's money growth $m$ (compared with normal) and last year's rise in the budget surplus $s$ as a share of output:

$$\boxed{\ \Delta y = \beta_m\,m + \beta_s\,s\ }$$

*In words:* [split a deviation between two pushes](../reference.md#two-shock-rule). We expect $\beta_m > 0$ and $\beta_s < 0$.

Two unknowns need two equations. Romer took them from two years in which both policies turned sharply for reasons that had nothing to do with the economy: 1920–21, when wartime spending ended, and 1937–38, when a new payroll tax and a decision by the Fed came together.

## Picture

![United States output per person from 1929 to 1942, with 1929 as 100, against a trend of 1.8 percent a year. It falls to 69 in 1933, climbs to 93 in 1937, dips in 1938 and passes the trend in 1942.](assets/06-04-fig1.svg)

## Worked examples

**Example 1: two equations.** The data, in percentage points away from normal:

$$1921:\quad -5.54 = -4.24\,\beta_m + 8.78\,\beta_s$$

$$1938:\quad -7.72 = -8.77\,\beta_m + 2.18\,\beta_s$$

To remove $\beta_s$, multiply the first by $2.18$ and the second by $8.78$ and subtract:

$$-12.08 + 67.78 = (-9.24 + 77.00)\,\beta_m \quad\Rightarrow\quad \beta_m = \frac{55.70}{67.76} = 0.82.$$

Then from the second equation $\beta_s = (-7.72 + 8.77\times0.82)/2.18 = -0.24$. (She reports $0.823$ and $-0.233$. We rounded.)

Look at the data and you can see it without algebra. The budget swung *four times as much* in the first year as in the second, but output fell *less*. So the budget cannot be the main force.

**Example 2 (why you'd care): the ledger.** Now run the rule forward from 1933. In most years money grew more than 10 points faster than normal. At $0.82$ each, that is 8 points of extra growth a year.

- *Without the extra money*, output in 1937 would have been nearly 25 percent lower. In 1942, nearly 50 percent.
- *Without the changes in the budget*, hardly any difference before 1942. The surplus changed by less than one point of output in a typical year.

What if the multiplier for spending is really far bigger? Romer tried one from a standard model, almost ten times as large. Until 1941 it changed the result by about 1 percent. Fiscal policy was not a failure. It was not tried on a large scale until the war.

And the war? Unemployment was still about 15 percent in 1940. In 1941, with orders for weapons pouring in, output per person rose by 17 percent and came close to its old trend. Robert Gordon and Robert Krenn, who follow the years 1939 to 1941 quarter by quarter, give most of this last stretch to government spending. So the case for money is strong up to about 1939. Who finished the job is still argued.

*Where it started.* In the spring of 1933 industrial output jumped by 57 percent within four months. The dollar had just been cut loose, and wheat and cotton, which are sold on world markets, rose at once. Joshua Hausman, Paul Rhode and Johannes Wieland followed the sales of new cars county by county. They rose most where farmers grew such crops, and most of all where those farmers were in debt. By their reckoning this path may explain a third or so of the first jump.

*Where it was interrupted.* In 1936–37 the Treasury locked up the gold that came in, the Fed doubled the reserves that banks had to hold, and the first payroll taxes were collected. Output per person fell by 5 percent. This was a small copy of the first mistake.

## Watch out

- **You might think** "money did it" means that the New Deal was useless. Deposit insurance ended bank runs. Work programs fed people. Those are different questions from what moved total output.
- **You might think** two years are enough to pin down two numbers. They are if nothing else happened in those years. Romer says so openly and shows that the result survives large errors.
- **You might think** good policy planned it. Nobody at the Fed was trying to expand money. The gold came because of a devaluation and because of fear in Europe.

## One-liner

> The recovery came mostly from money that arrived as gold, was broken off once by mistake, and was finished by a war that spent without asking.

## Problems

**P1 (🟢)** Use $\beta_m = 0.82$ and $\beta_s = -0.23$. (a) Money grows 12 points faster than normal, and the surplus falls by $1.5$ points of output. How much extra growth follows? (b) What share of it comes from the budget? (c) What change in the surplus would have done as much as the money did?

**P2 (🟡)** In a small country two bad years look like this. Year A: money 5 points below normal, surplus up 4 points, output 6 points below normal. Year B: money 10 below, surplus up 2, output 9 below. (a) Find both multipliers. (b) In year A how much of the fall came from each? (c) You learn that in year B the harvest also failed, which alone cost 3 points. Find the multipliers again. What have you learned about the method?

**P3 (🔴, optional)** "Only the war ended the Depression, so only spending on that scale can end a slump." (a) Which fact of this lesson speaks against the first half? (b) Which fact speaks *for* the power of spending? (c) Interest rates were near zero throughout the 1930s. How could money work at all?

<details>
<summary>Solutions</summary>

**P1.** (a) $0.82\times12 + 0.23\times1.5 = 9.84 + 0.35 = 10.2$ points. (b) $3.4$ percent of it. (c) A fall of $9.84/0.23 = 43$ points of output. By this estimate a deficit could hardly do it. (Other estimates of the multiplier are far larger.)

**P2.** (a) $-6 = -5\beta_m + 4\beta_s$ and $-9 = -10\beta_m + 2\beta_s$. Twice the first minus the second: $-3 = 6\beta_s$, so $\beta_s = -0.5$ and $\beta_m = 0.8$. (b) Money: $-4$. Budget: $-2$. (c) Now $-6 = -10\beta_m + 2\beta_s$. Twice the first minus this: $-6 = 6\beta_s$, so $\beta_s = -1$ and $\beta_m = 0.4$. The budget multiplier has doubled and the money multiplier halved. The method stands or falls with the claim that nothing else happened.

**P3.** (a) Fast growth from 1933 to 1937, years with no war and little extra spending. (That output was close to its trend in 1941 is weaker evidence, because orders for weapons were already large.) (b) After 1940 spending soared and unemployment almost vanished within two years. (c) Through expected prices. If people expect prices to rise, the *real* interest rate falls even when the nominal one is stuck at zero. A cheaper currency and healthier banks help as well.

</details>

## Flashback

**From [6.3](06-03-leaving-gold.md):** A group that left gold went from 96 to 104. A group that stayed went from 95 to 90. Find the difference in differences.

<details>
<summary>Solution</summary>

$8 - (-5) = 13$ points.

</details>

## Connections

- **Backward:** The multipliers of money and banks come from [6.2](06-02-from-crash-to-depression.md).
- **Forward:** The war and the taxes that paid for it are a suspect again in [7.3](07-03-the-great-leveling-and-after.md).
- **Sideways:** What to do when the interest rate is at zero is the subject of [`macro-refresher` 5.1](../../macro-refresher/lessons/05-01-monetary-policy-rules-credibility-and-the-lower-bound.md), and [`macro-refresher` 5.5](../../macro-refresher/lessons/05-05-reading-two-episodes-2008-and-2021-23.md) shows what was learned from the 1930s in 2008. What the factories built once the war orders came is counted in [`world-war-2` 5.3](../../world-war-2/lessons/05-03-arsenals.md). What Roosevelt's government tried in its first hundred days is told in [`american-history-2` 5.1](../../american-history-2/lessons/05-01-a-hundred-days.md).
