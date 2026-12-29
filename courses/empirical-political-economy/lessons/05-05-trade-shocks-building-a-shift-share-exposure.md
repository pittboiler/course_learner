# Empirical Political Economy · Lesson 5.5: Trade shocks: building a shift-share exposure

> ⏱ ~15 min · Module 5: Corruption, institutions and economic shocks · Builds on: [5.4](05-04-does-income-cause-democracy-the-panel-argument.md), [`international-relations` 5.4](../../international-relations/lessons/05-04-the-politics-of-trade.md), [`econometrics` 3.7](../../econometrics/lessons/03-07-two-stage-least-squares.md), [`econometrics` 2.5](../../econometrics/lessons/02-05-clustered-standard-errors.md) · Unlocks: [5.6](05-06-what-economic-shocks-do-to-votes.md)

## Why this matters

News stories say that the towns "hit hardest" by Chinese imports lost their factories, or changed how they vote. Look in the data for the column called "hit" and you will not find it. Customs officers record what enters a country, not which town it hurts. Somebody built that column. This lesson builds one, then asks what must be true before it can carry the word "caused".

## The idea

China joined the World Trade Organization on 11 December 2001. [`international-relations` 5.4](../../international-relations/lessons/05-04-the-politics-of-trade.md) tells the story of the [China shock](../../international-relations/reference.md#china-shock); here we take apart the design behind it.

Towns were specialized before the shock: toys here, machine tools there. Then imports surged in toys and barely moved in machine tools. So give each town a score: how many of its workers were in each industry *before*, times how hard that industry was hit *nationally*. Old local shares times new national shocks make a [shift-share exposure](../reference.md#shift-share-exposure), often called a Bartik instrument after Timothy Bartik's 1991 book.

The score has two ingredients, and that is the puzzle. Which one is supposed to be as good as random? Nobody drew the towns' industries by lot. Perhaps the industries' shocks came close. These are two different arguments with different checks, and a study needs one of them, not both.

## The design

**Estimand.** The effect on a place's outcome of facing 1,000 dollars more in new imports per worker than another place.

**Comparison.** Places whose old industries later met large shocks, against places whose old industries did not. The exposure of place $r$ is

$$B_r=\sum_k s_{rk}\,g_k ,$$

where $s_{rk}$ is the share of $r$'s workers in industry $k$ before the shock, and $g_k$ is the national growth of imports in industry $k$ per worker in that industry. *In words:* add up the national shocks, each counted by how much of the town it touches. (Autor, Dorn and Hanson, below, instead hand out each industry's import growth $\Delta M_k$ by the place's share of its workers, then divide by the place's workers. With $L$ for workers, it is the same sum: $\frac{L_{rk}}{L_k}\cdot\frac{\Delta M_k}{L_r}=\frac{L_{rk}}{L_r}\cdot\frac{\Delta M_k}{L_k}$.)

**An instrument for the shock.** US toy imports may rise because Americans want more toys, or because US toymakers weaken. Then $g_k$ is not only China's doing. So rebuild the exposure from [other rich countries' imports](../reference.md#other-countries-imports) from China in the same industries, with shares ten years older, and use it as an instrument for the actual one ([2SLS](../../econometrics/reference.md#two-stage-least-squares)). That keeps what the countries share, China's rising supply, and strips what is particular to the US. It leaves in anything *else* rich countries share, such as a craze for electronics, or automation. The authors name both as threats, and say they cannot rule out the second. The two accounts below are about the exposure used as the instrument.

**Identifying assumption.** *Account one: [the shares](../reference.md#exogenous-shares)* (Paul Goldsmith-Pinkham, Isaac Sorkin and Henry Swift, *American Economic Review*, 2020). Without the shock, places with different old industries would have seen the same *change* in the outcome. The shocks only weight the shares. *In words:* [parallel trends](../../econometrics/reference.md#parallel-trends), with many ways of being treated. A few industries can be enough. *Check:* find the industries that carry the weight, and ask whether places full of them were already on another path.

**Identifying assumption.** *Account two: [the shocks](../reference.md#exogenous-shocks)* (Kirill Borusyak, Peter Hull and Xavier Jaravel, *Review of Economic Studies*, 2022). The shares may be anything. The shocks are as good as random across industries, there are many of them, and no few dominate. *In words:* industries, not places, are the experiment's subjects. *Check:* did industries with big shocks look like the others beforehand? And how many shocks are there, *effectively*?

**Result.** ([Equivalence](../reference.md#industry-level-equivalence).) The slope from regressing $Y$ on $B$ across places equals a slope across *industries*, where each industry's outcome is the average of $Y$ over places, weighted by how much of that industry they hold. *In words:* under account two the sample is as large as the number of shocks, however many places you have. (Exact when each place's shares sum to one, or when their sum, $S_r$ below, is a control. P3 checks a case.)

**Result.** ([Incomplete shares](../reference.md#share-sum-control).) If $s_{rk}$ are shares of *all* workers but only manufacturing is shocked, then $S_r=\sum_k s_{rk}<1$ and

$$B_r=S_r\times(\text{average shock among } r\text{'s covered industries}).$$

*In words:* a place can look exposed only because it is industrial. Random shocks do not cure this, because their average is not zero. So control for $S_r$, which compares factory towns with factory towns.

**Result.** ([Standard errors](../reference.md#shift-share-standard-errors).) Two places with similar industries share every surprise that hits those industries, recorded or not, however far apart they lie. [Clustering](../../econometrics/reference.md#cluster-robust-variance) by state misses that ([`econometrics` 2.5](../../econometrics/lessons/02-05-clustered-standard-errors.md) gives the general reason). *In words:* similar places are not independent, so compute errors across industries. If every town had a single industry, that would just be clustering by industry.

**What would falsify it.** Places that would be exposed *later* already changing differently. For account two, also shocks that an industry's earlier traits predict.

**Whom it is about.** Differences between places. What the shock did to all of them together sits in the constant, where this design cannot see it.

## The evidence

**The China shock in local labour markets.** David Autor, David Dorn and Gordon Hanson (*American Economic Review*, 2013). *Compared:* 722 US commuting zones, over 1990–2000 and 2000–2007. *Assumption:* zones more exposed to China's rising supply would otherwise have changed like the rest, given controls that include their manufacturing share. *Finding:* 1,000 dollars more per worker lowers [manufacturing employment](../reference.md#manufacturing-and-import-exposure) by 0.596 points of the working-age population per decade (2SLS; s.e. 0.099, clustered by state; 1,444 zone-periods). Ordinary least squares gives 0.171 (0.028), smaller partly, they argue, because American demand lifts imports and factory jobs together. In 2000–2007 exposure had a standard deviation of 2.01 thousand dollars, so one standard deviation is about 1.2 points (our arithmetic). *[Pre-exposure test](../reference.md#pre-exposure-test):* past changes regressed on *future* exposure give +0.43 (0.15) for the 1970s and −0.13 (0.13) for the 1980s. Zones hit later had not been losing factory jobs faster; in the 1970s they did better.

*Critique one: the control.* After 2000, Chinese imports and the decline of US manufacturing both sped up. Borusyak and coauthors (figures from the December 2020 arXiv version) control for the $S_r$ that matches the instrument, and let its slope differ by decade. The estimate falls to −0.267 (0.099, computed across industries), less than half. *Reply.* It is still clear of zero. And, they grant, China may also have moved US manufacturing as a whole, which this control removes from view.

*Critique two: the shares.* A test on all zones can hide trouble in the industries that matter. Goldsmith-Pinkham and coauthors, in their working paper, find that five of 397 industries, led by electronic computers, carry about half the weight; that places with more of these industries often moved differently before the shock; and that [overidentification tests](../../econometrics/reference.md#j-test) reject. They doubt that China's growth was anything like random. *Reply.* Under account two the shares need not be clean. By the formula for the [effective number of parties](../../political-institutions/reference.md#effective-number-of-parties), Borusyak and coauthors count the equivalent of 192 equal shocks across industries and decades (58 if related industries are grouped). They find none of five industry traits significantly related to them. Two of seven *place* traits are: the foreign-born share, and that 1970s growth.

**Made-up shocks.** Rodrigo Adão, Michal Kolesár and Eduardo Morales (*Quarterly Journal of Economics*, 2019; figures from the arXiv version). *Compared:* real outcomes in 722 zones, 2000–2007, with exposures built from real shares and *random* shocks, 30,000 times. *Assumption:* none needed; the true effect is zero by construction. *Finding:* a 5 percent test clustered by state rejects 38.1 percent of the time for the employment rate and 44.8 for manufacturing employment (48.5 and 55.7 with robust errors). *What it does not show:* that half of all shift-share findings are false. For the −0.596, the 95 percent interval goes from [−0.79, −0.40] to [−0.84, −0.35] or [−1.01, −0.36], depending on the correction: longer by a quarter to two thirds, with zero still outside.

**The crux.** Did China's growth strike industries more or less at random, given broad controls, or did it strike a few industries whose towns were already changing?

**What would move it.** An estimate that died without the heaviest industries would bear out the first camp's worry. Autor and coauthors report −0.68 without computers, and −0.51 without apparel, footwear and textiles. An estimate that died when *similar industries* are compared would embarrass account two. Here each camp has its number: −0.310 (0.134) within ten broad sectors, in Borusyak and coauthors' paper; and, cited by the first camp, an early draft of that paper in which finer groups cut the estimate to about a sixth, no longer significant. The same authors' 2025 guide (*Journal of Economic Perspectives*) sets the two checklists side by side. A study should say which it is using.

## Two regions, two scores

![Two stacked bars of import exposure in thousand dollars per worker. Tresquimel: toys 0.90, furniture 1.20, machinery 0.10, total 2.20, with 40 percent of workers in these industries. Dilvaron: toys 0.18, furniture 0.30, machinery 0.03, total 0.51, with 10 percent of workers in them](assets/05-05-fig1.svg)

*Example 1's invented regions: most of the gap is how industrial a region is, not which industries it has.*

## Worked examples

**Example 1 (clean): building the number.** Tresquimel and Dilvaron are invented regions. Shares are of all workers; shocks are in thousand dollars per worker.

| | Toys | Furniture | Machinery | $S_r$ | $B_r$ |
|---|---|---|---|---|---|
| National shock $g_k$ | 9 | 6 | 1 | | |
| Tresquimel's shares | 10% | 20% | 10% | 40% | 0.90 + 1.20 + 0.10 = **2.20** |
| Dilvaron's shares | 2% | 5% | 3% | 10% | 0.18 + 0.30 + 0.03 = **0.51** |

The gap is 1.69. At the published −0.596 it predicts a gap in manufacturing employment of $-0.596\times1.69\approx-1.0$ point.

Now look inside: $2.20=0.40\times5.5$ and $0.51=0.10\times5.1$. The two regions' industries were hit almost equally hard. Give both the same average shock, 5.3, and the gap is still $0.30\times5.3=1.59$. So 1.59 of the 1.69 comes from Tresquimel having four times as many workers in these industries, and industrial regions may have been losing jobs anyway. (Simulated: 500 places, shocks that do nothing, industrial places declining for reasons of their own. Without $S_r$ the slope averages −0.77; with it, about zero.)

**Example 2 (hard): made-up shocks, rebuilt.** Simulated: 700 places in 48 states, 100 industries, 4,000 rounds of random shocks that affect nothing. How often does a 5 percent test reject?

| What else moves the outcome | Robust errors | By state | Across industries |
|---|---|---|---|
| Unrecorded industry shocks | 42% | 23% | 6% |
| Local noise only | 6% | 6% | 7% |

In both rows the estimates average zero. What is wrong in the first is the standard error, and it is wrong only because unrecorded industry shocks tie similar places together.

Now let the shocks be *correlated* with the unrecorded ones, at 0.4: automation, say, reached the same industries. The average estimate is 0.40, for a true effect of zero. No standard error repairs that. The first problem is false precision; this one is account two failing.

## Watch out

- **You might think** −0.596 means 0.6 percent of factory jobs, **but actually** it is points of the *working-age population*.
- **You might think** account one needs towns' industries to be random, or unrelated to how rich towns are, **but actually** it concerns *changes*: without the shock, they would have moved alike.
- **You might think** a pre-exposure test that shows no earlier decline settles it, **but actually** it says nothing about shocks that arrived in the same years.

## One-liner

> Old local shares times new national shocks give a place its exposure; say which of the two is as good as random, control for how much of the place is covered, and count the shocks, not the places.

## Problems

**P1 (🟢)** *(Exegetical: identification argument.)* Three **invented** studies ask what outside shocks did to jobs in the towns of Tresquimel. For each, say in one line which account it can rest on (shares or shocks), and in one line what it should show the reader.

- (i) A treaty among other countries set new tariffs on 400 products, by a formula that ignored Tresquimel. Exposure is each town's product mix in an earlier year, times the tariff changes.
- (ii) World prices moved for four crops. Exposure is each town's crop shares in a census taken 60 years earlier, times the four price changes.
- (iii) One industry, mining equipment, collapsed. Exposure is its share of each town's jobs the year before.

**P2 (🟡)** *(Formal (a), (b) · Exegetical (c): estimator algebra.)* Two industries face national shocks of 5 and 2 thousand dollars per worker. All other industries face none. In three **invented** districts of Dilvaron, the shares of all workers in the two industries are

| District | Industry 1 | Industry 2 |
|---|---|---|
| A | 30% | 10% |
| B | 10% | 10% |
| C | 10% | 30% |

(a) Compute each district's exposure and its share sum.

(b) Compute the exposures again, supposing that both shocks had been 4.

(c) You may compare two districts to learn what import shocks do. Which two, and why not the pair with the largest gap in exposure? If 1,000 dollars per worker costs 0.5 points of manufacturing employment, what gap do you predict for your pair? 60 words or fewer.

**P3 (🔴)** *(Formal (a), (b) · Exegetical (c): estimator algebra, then diagnose.)* Three regions, two industries, national shocks 4 and 0. The regions' shares are $(1,0)$, $(\tfrac12,\tfrac12)$ and $(0,1)$. Their outcomes changed by $-2$, $-0.5$ and $1$.

(a) Compute the three exposures and the slope of the outcome on exposure across regions.

(b) Subtract the mean from the outcomes and from the exposures. For each *industry*, average both over the regions, weighting each region by its share in that industry. Find the slope across the two industries.

(c) An invented colleague extends the study to 900 regions, 300 of each kind, gets nearly the same slope, and writes: "With a *t* statistic of −72, the shock's effect is beyond doubt." What is this study's evidence, and which account could save it? 80 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Exegetical, strict)*

**Must hit, strict:**

- (i) **Shocks.** There are many, and they were set elsewhere for reasons unrelated to these towns. *Show:* products with large and small tariff changes looked alike beforehand, and no few products dominate the towns' exposure.

- (ii) **Shares.** Four shocks are too few for the other account: accidents among four crops do not average out. *Show:* towns growing different crops were moving in parallel before prices moved, above all for the crop that carries most weight.

- (iii) **Shares**, with a single industry. It is a plain difference-in-differences with a dose. *Show:* towns with more of the industry were not already moving differently.

**Accept:** in (i), the shares account as a *second* line of defence, if the answer says that it is a separate argument needing its own check. In (ii), a warning that crop shares 60 years old may predict today's shares only weakly, *in addition* to the check.

**Wrong turns:** "Both conditions must hold": either is enough. In (ii), "old shares are random because they are old": age stops the towns from anticipating the shock, but a town's crops 60 years ago may still go with its path today. In (iii), "one shock from outside, so the shocks account": there is nothing to average over. Asking for shares unrelated to the *level* of jobs.

**Model answer:** (i) Shocks; show that products with big tariff changes looked like the rest beforehand, and how many products effectively count. (ii) Shares; show parallel earlier trends across towns growing different crops. (iii) Shares; show that towns with much mining equipment were on the same path as the others before the collapse.

---

**P2** *(Formal (a), (b) · Exegetical (c))*

(a) *A:* $0.3\times5+0.1\times2=1.7$. *B:* $0.1\times5+0.1\times2=0.7$. *C:* $0.1\times5+0.3\times2=1.1$. Share sums: 0.4, 0.2 and 0.4.

(b) With both shocks at 4, exposure is $4S_r$: **1.6, 0.8 and 1.6**.

(c) Compare **A and C**. The predicted gap is $-0.5\times(1.7-1.1)=-0.3$ points: A loses 0.3 points more than C.

**Must hit, strict (a), (b):**

- Exposures 1.7, 0.7, 1.1 and share sums 0.4, 0.2, 0.4; then 1.6, 0.8, 1.6.

**Must hit, strict (c):**

- A and C have the same share of workers in the shocked industries, so only the *mix* differs. The predicted gap is $-0.3$.

- A and B have the largest gap, 1.0, but A is twice as industrial. Most of that gap, 0.8, would be there even if the two shocks were equal, so anything else that happens to industrial places gets counted as imports.

**Accept:** "In a regression, control for the share sum", as the general version of the same point. A predicted gap of 0.3 with the direction stated in words.

**Wrong turns:** choosing A and B "for power". Choosing B and C: their share sums differ too. Reading $-0.3$ as the loss in A: it is the *difference* between A and C.

**Model answer (c):** A and C. The same share of their workers is in the shocked industries, so their exposures differ only because A holds more of the harder-hit one. A and B differ mainly in how industrial they are, and would differ even if both shocks were equal. Predicted: A loses 0.3 points more than C.

---

**P3** *(Formal (a), (b) · Exegetical (c))*

(a) Exposures: $1\times4=4$, then $\tfrac12\times4=2$, then $0$. The means are 2 for exposure and $-0.5$ for the outcome. In deviations, exposure is $(2,0,-2)$ and the outcome $(-1.5,0,1.5)$, so the slope is

$$\frac{2(-1.5)+0+(-2)(1.5)}{4+0+4}=\frac{-6}{8}=-0.75 .$$

(b) *Industry one* has weights $1,\tfrac12,0$, which sum to 1.5. Outcome: $(-1.5+0+0)/1.5=-1$. Exposure: $(2+0+0)/1.5=\tfrac43$.

*Industry two* has weights $0,\tfrac12,1$. By symmetry its outcome is $1$ and its exposure $-\tfrac43$.

*Slope across the two industries:* $\dfrac{-1-1}{\frac43-(-\frac43)}=\dfrac{-2}{8/3}=-0.75$, the same.

**Must hit, strict (a), (b):**

- Both slopes $-0.75$, the second from two industry averages.

**Must hit, strict (c):**

- The evidence is **two shocks**, not 900 regions. Whatever else hit industry one in those years went to the same regions, in the same proportions, and is counted as the shock.

- The shocks account cannot save it. The **shares** account could, if regions with more of industry one would otherwise have changed like the rest. The evidence for that would be parallel earlier trends.

**Accept:** "Two points always lie on a line, so the industry-level regression has no error left with which to judge itself."

**Wrong turns:** asking for more regions, or for clustering by state: neither adds an industry. "Control for the share sum": here it is 1 everywhere, so incomplete shares are not the problem. "The estimate is therefore wrong": it may be right, but a *t* statistic of −72 is no evidence of it.

**Model answer (c):** Two shocks, copied 900 times. Any other event that hit industry one in the same years reached the same regions and would look the same, so more regions only make the picture sharper, not truer. The shocks account needs many industries. The shares account could save the study, if regions with much of industry one were otherwise moving like the rest; the colleague should show their earlier trends.

</details>

## Flashback

**From Lesson [5.3](05-03-settler-mortality-as-an-estimation-problem.md) (Settler mortality as an estimation problem):** *(Exegetical (a) · Formal (b), (c).)* **Invented** abstract, on Balterow:

> "In the valleys, least squares puts log yield 0.35 higher where all land is registered than where none is. We instrument with the years a royal survey once spent in each district: one more goes with a registered share 0.20 higher and a log yield 0.11 higher. This gives the larger answer because the register is full of errors. The link is robust: even in the hills, where registration has always been illegal, a survey year goes with a log yield 0.04 higher."

Ignore sampling error.

(a) What do the hills show about the instrument? One sentence.

(b) Compute the instrument's estimate, then correct it, supposing that the hills' 0.04 holds in the valleys too. How much of the gap over least squares is left for the register's errors?

(c) The surveyors also dug canals, which only flat land could use. Is the true effect above or below your corrected figure, and why? One sentence.

<details>
<summary>Solution</summary>

(a) In the hills no survey could lead to registration, so there is no first stage. Whatever links survey years to harvests there is a detour, or a trait of the districts surveyed longest.

(b) *The estimate:* $0.11/0.20=0.55$, which is 0.20 above least squares.

*Corrected,* with $\eta=0.04$ in the lesson's [formula](../reference.md#plausible-exogeneity-threshold): $(0.11-0.04)/0.20=0.35$.

*The gap:* the detour adds $0.04/0.20=0.20$, which is all of it. Nothing is left for the register's errors.

(c) Below. Canals make the detour larger in the valleys than in the hills, so more than 0.04 must come off the 0.11.

**Must hit, strict (a):**

- The hills count *against* the instrument: its link to harvests there cannot run through registration.

**Must hit, strict (b), (c):**

- 0.55, then 0.35; none of the gap is left.

- Below, because the hills understate the valleys' detour.

**Accept:** in (a), "the survey was sent to better land". In (b), a warning that the register may still be noisy, if something else pushes least squares up by as much.

**Wrong turns:** "The hills confirm the result": step 2 of [listing the paths](../reference.md#listing-the-paths) says the opposite. $0.55-0.04=0.51$: the 0.04 belongs to the reduced form, so it too must be divided by 0.20. Reading $0.35/0.55=0.64$ as the register's reliability, which assumes that there is no detour.

**Model answer (a):** Survey years go with better harvests even where they could not have led to registration, so the instrument has another road to the outcome.

</details>

## Connections

- **Backward:** [5.4](05-04-does-income-cause-democracy-the-panel-argument.md) compared a country with itself, and a slow common cause was the danger. Here the danger is a common cause that travels with an industry. [5.3](05-03-settler-mortality-as-an-estimation-problem.md) asked [how large a direct effect](../reference.md#plausible-exogeneity-threshold) would explain an instrument's estimate away; this instrument has the same kind of [exclusion restriction](../../econometrics/reference.md#exclusion-restriction), that whatever drives other countries' imports from China reaches US towns only through imports. Counting shocks instead of places is the logic of the [design effect](../reference.md#design-effect-applied) in [4.2](04-02-sizing-and-clustering-an-experiment.md). And [3.2](03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) asked the same question about earlier trends when a rule, not an industry, was the treatment.
- **Forward:** [5.6](05-06-what-economic-shocks-do-to-votes.md) puts votes on the left-hand side of this lesson's regression, and asks of every study which account it uses.
- **Sideways:** [`international-relations` 5.4](../../international-relations/lessons/05-04-the-politics-of-trade.md) tells who wants protection, and its question of whether workers can [move between industries](../../international-relations/reference.md#factor-mobility) is why a national shock leaves local marks at all. The industry-level regression is [`econometrics` 2.5](../../econometrics/lessons/02-05-clustered-standard-errors.md)'s advice, cluster where the treatment is assigned, carried to a treatment assigned to industries. And the count of "effective" shocks is the [effective number of parties](../../political-institutions/reference.md#effective-number-of-parties) from [`political-institutions` 2.1](../../political-institutions/lessons/02-01-measuring-outcomes.md), with industries in place of parties. What a regional estimate can and cannot say about the nation, and what displaced workers lose, is [`international-economics` 3.6](../../international-economics/lessons/03-06-import-shocks-and-adjustment.md). The vote of 2016, state by state, and what the closed factories had to do with it, is weighed in [`american-history-2` 10.3](../../american-history-2/lessons/10-03-the-crash-and-the-vote.md).
