# International Economics · Lesson 3.6: Import shocks and adjustment

> ⏱ ~15 min · Module 3: Trade policy · Builds on: [1.4 Specific factors: the short run](01-04-specific-factors-the-short-run.md), [3.1 Tariffs and quotas in a small country](03-01-tariffs-and-quotas-in-a-small-country.md) · Unlocks: [5.6 Reading an episode: the US tariffs since 2025](05-06-reading-an-episode-the-us-tariffs-since-2025.md)

## Why this matters

Most economists in 2000 would have told you that workers displaced by imports find other jobs, that regions recover, and that the gains are worth it. The third part held up better than the first two. The rise of China as an exporter was the largest trade shock in modern history, and studying it changed what the profession thinks about *adjustment*: the time between losing one job and having another, which Module 1's models skip.

## The idea

A furniture town loses its factories to imports. In the textbook, workers move to a growing industry, perhaps in another town. In life, a fifty-year-old with a mortgage on a house nobody wants to buy, whose parents live down the road and whose skill is upholstery, does not move. When the factory closes, so do the diner and the dentist. Young people leave, and the town shrinks slowly for decades.

Meanwhile everybody in the country pays a little less for sofas. The gain is spread so thin that nobody notices it. The loss is so concentrated that nobody there talks about anything else. Both are real. The sum is positive. Whether the policy was *good* depends on what was done with the sum.

## The formal version

**The static accounts.** By [3.1](03-01-tariffs-and-quotas-in-a-small-country.md)'s areas, a fall in the import price helps buyers by more than it hurts producers. Divide each by the number of people in the group.

**The dynamic accounts.** Suppose a share $m$ of the workers still stranded finds a comparable job each year. The gap left after $t$ years is

$$\text{gap}_t = (1 - m)^t\,\text{gap}_0, \qquad \text{half-life} = \frac{\ln 0.5}{\ln(1 - m)}.$$

*In words:* the slower people move, the longer the hole lasts, and the more it costs. [1.4](01-04-specific-factors-the-short-run.md) is what the economy looks like with $m = 0$ for whatever is stuck, and [1.5](01-05-stolper-samuelson-the-long-run.md) with $m = 1$.

**What a regional study measures.** Studies of the China shock compare places. Regions differ in what they made in 1990, so they differ in exposure to Chinese imports. Regressing the change in employment on exposure gives

$$\Delta(\text{employment})_i = \alpha + \beta\,\text{exposure}_i + \text{error}_i.$$

$\beta$ is a [**relative effect**](../reference.md#relative-effect): how much *worse* an exposed place did than an unexposed one. *In words:* whatever happened to every region alike, such as cheaper goods, more exports or a different exchange rate, sits in $\alpha$ and cannot be separated from everything else in it. Multiplying $\beta$ by average exposure and calling it "jobs lost to China" assumes that $\alpha$ contains no effect of trade. ([`empirical-political-economy` 5.5](../../empirical-political-economy/lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) builds the exposure measure and tests it.)

**Compensation.** Three kinds of scheme, by what they pay for:

| Scheme | Pays for | Weakness |
|---|---|---|
| [Adjustment assistance](../reference.md#adjustment-assistance) | retraining and support after a proven trade loss | narrow, slow to approve |
| Wage insurance | part of the gap between old and new wage | does not help those who never find work |
| Place-based support | the town, not the person | may hold people where the jobs are not |

## Picture

![The share of a jobs gap still open, for mobility of 10 and 25 percent a year. Half is closed after 6.6 years in one case and 2.4 in the other.](assets/03-06-fig1.svg)

## Worked examples

**Example 1 (per person).** A country buys sofas with $D = 100 - P$ and makes $S = P$, with quantities in millions of sofas and prices in dollars. Imports get cheaper and $P$ falls from 30 to 20. Buyers gain 750 million and producers lose 250 million, for a net 500 million *every year*.

There are 5 million households, and 10,000 jobs in the sofa industry. That is $+150$ dollars a year for each household and $-25{,}000$ a year for each job, borne by the industry's owners and workers together. Nobody will march for 150 dollars.

*Add adjustment*, which those areas leave out, because they assume that anyone let go walks into an equally good job. Output falls by a third, so 3,333 people lose their jobs. Suppose each earned 45,000, is out of work for two years, and then earns 15 percent less for ten. At 4 percent interest the loss is $84{,}900 + 50{,}600 = 135{,}500$ dollars per person, or about 450 million in all. That is a *one-time* cost of roughly one year's net gain. The country comes out ahead after a year. The people laid off never do.

**Example 2 (why you'd care): what the China shock showed.** David Autor, David Dorn and Gordon Hanson found that American regions more exposed to Chinese imports lost more manufacturing jobs, and went on to show the effects were *still there* in 2019, nearly a decade after the shock itself had leveled off. The regions adjusted mainly by people leaving work, not by leaving town. Out-migration showed up only among foreign-born workers and natives aged 25 to 39.

A full model of the economy, by Lorenzo Caliendo, Maximiliano Dvorkin and Fernando Parro, puts the loss at about 0.55 million manufacturing jobs, 16 percent of the decline in those years, and finds a gain for the country as a whole. The two results do not conflict. One is about differences between places and the other about the sum.

*What was done?* American adjustment assistance reached a small share of those hurt. The people it did reach were helped: Benjamin Hyman compared workers whose applications went by chance to lenient or strict examiners, and found that approval was worth about 50,000 dollars in extra earnings over ten years. The program's authority to accept new applicants ended in July 2022, before the largest tariff changes in a century, and as of late 2026 it had not been renewed.

*Would a tariff do the job?* Compare the prices. The washing-machine tariff cost buyers 815,000 dollars *per year* per job. Most of it was a transfer to manufacturers and sellers, but for the same sum you could make good Example 1's displaced worker, in full and for life, six times over. And a tariff arriving fifteen years later does not reopen the same factory or hire the same person.

## Watch out

- **You might think** "$\beta$ is negative, so trade destroyed jobs nationally". Suppose the unexposed regions *gained* jobs because exports grew. $\beta$ would be just as negative, and the national total could be zero.
- **You might think** compensation is a detail, because the gains are large enough to pay for it. [1.4](01-04-specific-factors-the-short-run.md)'s test says only that it *could* be paid. If it predictably is not, then "trade makes us better off" uses the word "us" loosely.
- **You might think** this is about trade. Automation, a mine closing and a new bypass do the same thing to a town. The case for helping displaced workers does not depend on who displaced them, and a scheme that asks for proof that it was imports wastes effort on the question.

## One-liner

> The country's gain is an annual sum spread thin and the town's loss is a one-time blow that lasts decades, so the case for trade is only as good as what is done in between.

## Problems

**P1 (🟢)** In a declining region, 6,000 jobs vanish. How many of the gap's 6,000 remain after 5 and 15 years if 10 percent of the stranded find comparable work each year? If 5 percent do? Give both half-lives.

**P2 (🟡)** Across regions, a 1,000-dollar rise in imports per worker is associated with a fall of 0.6 percentage points in the manufacturing share of employment. The average region's exposure rose by 1,800 dollars. (a) What national fall does multiplying give? (b) In fact the national share fell by 2.5 points. What share of the fall is "explained"? (c) Suppose exports, encouraged by a weaker currency, raised manufacturing by 0.3 points in every region. How does the answer to (a) change, and does $\beta$?

**P3 (🔴, optional)** The government in Example 1 can spend 200 million once. Option A: wage insurance that pays each displaced worker half of their earnings gap in years 3 to 12. Option B: a tariff of 5 on sofas, kept for ten years. (a) Find the present value of A's cost at 4 percent. (b) Find B's annual cost to buyers, and the jobs it saves if jobs are proportional to home output. (c) Which would you choose, and what would a sofa worker say about it?

<details>
<summary>Solutions</summary>

**P1.** At 10 percent: $6{,}000\times0.9^5 = 3{,}543$ and $6{,}000\times0.9^{15} = 1{,}235$; half-life 6.6 years. At 5 percent: $6{,}000\times0.95^5 = 4{,}643$ and $6{,}000\times0.95^{15} = 2{,}780$; half-life 13.5 years.

**P2.** (a) $0.6\times1.8 = 1.08$ points. (b) $1.08/2.5 = 43$ percent. (c) The effect of trade on the country is then $-1.08 + 0.3 = -0.78$ points. $\beta$ does not change, because the 0.3 is the same everywhere and is absorbed by $\alpha$. The multiplication in (a) was right about differences and wrong about the total.

**P3.** (a) The gap is 15 percent of 45,000, or 6,750 a year. Half is 3,375. Present value of the ten payments: $3{,}375\times8.111/1.04^2 = 25{,}300$ dollars per worker, times 3,333 is 84 million. Well within budget.

(b) The price is 25 instead of 20. Buyers lose $5\times\frac12(80 + 75) = 387.5$ million a year. Home output is 25 instead of 20. Output of 30 employed 10,000, so this saves about 1,670 jobs, at 230,000 dollars per job per year. (Producers get 112.5 and the treasury 250 of it. The waste is 25 million a year.)

(c) A is far cheaper and reaches all of the displaced. A sofa worker may still prefer B: it keeps the job itself, the town and the skill, where A offers a check. It does so for half of those affected. If work has value beyond the wage, that belongs in the comparison, and it can be priced. Counting only waste, B costs $25$ million over 1,670 jobs, about 15,000 dollars per job per year. The rest of the 230,000 moves from buyers to owners and the treasury, and whether you mind depends on who they are.

</details>

## Flashback

**From [3.4](03-04-preferential-deals-creation-and-diversion.md) (Preferential deals):** A country with $D = 100 - P$, $S = P$ and a tariff of 12 on a world price of 20 signs a deal with a partner selling at 22. Find creation, diversion and the net effect.

<details>
<summary>Solution</summary>

Before: price 32, $M_0 = 100 - 64 = 36$. After: price 22, $M_1 = 56$. Creation $\frac12\times10\times20 = 100$. Diversion $2\times36 = 72$. Net $+28$.

</details>

## Connections

- **Backward:** The slow lane between [1.4](01-04-specific-factors-the-short-run.md) and [1.5](01-05-stolper-samuelson-the-long-run.md). The totals are [3.1](03-01-tariffs-and-quotas-in-a-small-country.md)'s areas with the arrow reversed.
- **Forward:** [5.6](05-06-reading-an-episode-the-us-tariffs-since-2025.md) looks at a policy sold as the remedy for this lesson's losses.
- **Sideways:** [`empirical-political-economy` 5.5](../../empirical-political-economy/lessons/05-05-trade-shocks-building-a-shift-share-exposure.md) and [`empirical-political-economy` 5.6](../../empirical-political-economy/lessons/05-06-what-economic-shocks-do-to-votes.md) ask whether the exposure measure is credible and what it did to votes. [`international-relations` 5.4](../../international-relations/lessons/05-04-the-politics-of-trade.md) tells the political story. [`public-economics` 7.2](../../public-economics/lessons/07-02-optimal-unemployment-insurance-baily-chetty.md) works out how generous insurance for job loss should be.
