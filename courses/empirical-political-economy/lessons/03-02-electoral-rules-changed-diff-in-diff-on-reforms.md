# Empirical Political Economy · Lesson 3.2: Electoral rules changed: diff-in-diff on reforms

> ⏱ ~15 min · Module 3: Rules, reforms and accountability · Builds on: [1.2](01-02-why-political-treatments-are-never-assigned.md), [2.5](02-05-thresholds-that-are-not-two-party-elections.md), [`econometrics` 4.3](../../econometrics/lessons/04-03-difference-in-differences.md), [4.4](../../econometrics/lessons/04-04-event-studies-dynamic-did.md), [4.6](../../econometrics/lessons/04-06-synthetic-control.md), [`political-economy` 2.6](../../political-economy/lessons/02-06-electoral-rules-compared-formally.md), [`political-institutions` 2.4](../../political-institutions/lessons/02-04-districts-and-electoral-reform.md) · Unlocks: [3.3](03-03-staggered-adoption-and-the-political-reform-literature.md), [3.5](03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [3.6](03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md), [4.7](04-07-vote-buying-in-the-field.md)

## Why this matters

On 8 October 2026 Italy's Chamber of Deputies passed, by 227 votes to 164, the country's fifth national electoral law since 1993. (As of December 2026 no election has been held under it.) The people who vote on an electoral law are the people it will elect. So when policy changes after a reform, was it the new rule, or whatever made parliament want one?

## The idea

Some places change their electoral rule and others do not. Take the change in an outcome where the rule changed, subtract the change over the same years where it did not, and credit the rule with the rest. That is [difference-in-differences](../../econometrics/reference.md#difference-in-differences) (DiD), taught in [`econometrics` 4.3](../../econometrics/lessons/04-03-difference-in-differences.md). It forgives reformers for *being* different. It does not forgive them for *moving* differently, and [`political-institutions` 2.4](../../political-institutions/lessons/02-04-districts-and-electoral-reform.md) gave a reason to expect that: parties rewrite rules when they expect to gain, or to lose less. [2.5](02-05-thresholds-that-are-not-two-party-elections.md) had a number in a law to lean on. Here there is only a date, and somebody chose it.

The prediction under test is [`political-economy` 2.6](../../political-economy/lessons/02-06-electoral-rules-compared-formally.md)'s. Proportional rule should move spending from [targeted transfers toward broad public goods](../../political-economy/reference.md#public-goods-vs-targeted-transfers): in one model because every extra vote pays, though only if the good is worth enough per head (above 3/2 there); in the other because majoritarian contests are fought in [swing districts](../../political-economy/reference.md#swing-districts). Both models, as set out there, hold the budget fixed. They predict a new *composition*, not a bigger total.

## The design

**Estimand.** The [effect](../reference.md#estimand) of the new rule on policy, in the places that adopted it.

**Comparison.** The change in the outcome $Y$ where the rule changed, minus the change where it did not. If a reform hits a whole country on one day, [compare changes by exposure](../reference.md#exposure-design-for-national-reforms): places where it bites hard against places where it barely bites.

**Identifying assumption.** Without the reform, average outcomes in reforming and non-reforming places would have [moved in parallel](../../econometrics/reference.md#parallel-trends). *In words:* whatever made these places reform was not also changing their policy.

**Result.** With group 1 reforming and group 0 not,

$$\hat\tau=(\bar Y_{1,\text{post}}-\bar Y_{1,\text{pre}})-(\bar Y_{0,\text{post}}-\bar Y_{0,\text{pre}}).$$

An [event study](../../econometrics/reference.md#event-study) draws the same contrast year by year, and its pre-reform years are a check, if they had [a real chance to fail](../../econometrics/reference.md#minimum-detectable-violation).

Now let $v$ be the strength of a rising party, worth $\beta$ to $Y$ per point, with everything else parallel. Let $\Delta v_1$ and $\Delta v_0$ be its growth in the two groups, growth that would have come without the reform. Then

$$E[\hat\tau]=\tau+\beta(\Delta v_1-\Delta v_0).$$

*In words:* if the old parties change the rule *because* a challenger is growing, the estimate also picks up the challenger's growth. That is [endogenous electoral reform](../reference.md#endogenous-electoral-reform), and the [seat-maximizing view](../../political-institutions/reference.md#seat-maximizing-view-of-reform) says to expect it.

**[Who changed the rule?](../reference.md#who-changed-the-rule)** Sort reforms by the chooser: a majority that expects to gain; voters, by popular initiative; [an outsider](../reference.md#reform-imposed-from-outside), such as a court or a central government; a rule about something else, such as a [population count](../reference.md#population-threshold-design) or a shortage of machines. Parallel trends gets easier to believe as the chooser's stake in seats falls. It is never automatic: why did the outsider pick *these* places?

**Places the reform exempts.** If a reforming state leaves some places under the old rule, their change against similar places elsewhere shows what *else* was happening in that state. That tests parallel trends; subtracted, it is a correction, the [triple difference](../reference.md#triple-difference), if the other shock hit exempt and covered places alike and the reform did not spill over.

**What would falsify it.** Gaps already moving before the rule changed, or an "effect" of [reforms that were proposed and defeated](../reference.md#failed-reform-placebo).

**Whom it is about.** Places that reformed, when they did.

**[One reforming country](../reference.md#one-reforming-country).** Build a [synthetic control](../../econometrics/reference.md#synthetic-control) from $J$ countries that did not reform ([`econometrics` 4.6](../../econometrics/lessons/04-06-synthetic-control.md)). The smallest possible p-value is $1/(J+1)$, [fixed before any data are seen](../../econometrics/reference.md#discreteness-floors-on-p-values). And the test asks whether the gap is unusual, not why the country reformed.

## The evidence

(Figures for the first two studies come from their free early versions.)

**[Swiss cantons](../reference.md#proportional-rule-and-spending).** Patricia Funk and Christina Gathmann (*Journal of the European Economic Association*, 2013). *Compared:* spending per head in 25 cantons, 1890–2000, as 23 of them moved to proportional rule. *Assumption:* apart from each canton's own straight-line trend, spending would have moved alike. *Finding:* in log points, education $+0.207$ (s.e. 0.064), welfare $+0.423$ (0.181), roads $-0.319$ (0.191). (The first two are [23 and 53 percent](../../econometrics/reference.md#log-points-to-percent).) Within five years either side of the first election: $+0.096$ (0.037), $+0.219$ (0.148), $-0.286$ (0.095). *Total:* $+0.072$ (0.056) and $+0.025$ (0.035), neither clearly different from zero ($N = 2{,}631$ canton-years).

*Critique.* All but one chose the rule: eleven by popular initiative, the rest through parliament and a referendum. Those with no dominant old party were likelier to switch, so a changing party system may lie behind both. Education spending was already rising one to three years before. *Reply.* The left's strength before reform does not predict adoption. *Failed* attempts were not followed by more education or welfare spending, as they should have been if demand for change were doing the work. The early rise may be old parties adjusting between the law and the first election under it. The exception is the clean case in miniature: after violence in 1890 the federal government imposed the rule on Ticino. (With nearly twenty adoption dates, this is also [3.3](03-03-staggered-adoption-and-the-political-reform-literature.md)'s [staggered case](../reference.md#staggered-political-reform).)

[`political-institutions` 2.2](../../political-institutions/lessons/02-02-district-magnitude-and-thresholds.md) asked whether [larger districts create parties, or the reverse](../../political-institutions/reference.md#magnitude-or-fragmentation-first). Here the arrow runs both ways: after the switch a cantonal parliament had 0.66 more parties (0.15; fifteen cantons), *and* fragmented party systems were likelier to switch.

**[The secret ballot in Chile](../reference.md#secret-ballot-reform-estimates).** Jean-Marie Baland and James Robinson (*American Economic Review*, 2008). Parties printed their own ballots, so a landlord could learn which one a worker took. A law of 31 May 1958 brought in a single official ballot, everywhere at once. *Compared:* 246 municipalities, by how many voters were *inquilinos*, resident workers on large estates. *Assumption:* without the reform, the right's vote (Conservatives and Liberals) would have moved alike where they were many and few. *Finding:* for each inquilino per voter (the average is 0.165), the right's share changed by $-0.435$ (0.082) between 1957 and 1965, or $-0.294$ (0.090) with province-by-year effects. By 1965 the old link between estates and the right's vote had gone.

*Critique.* Another law banned pacts between parties, a new Christian Democratic party rose, and an average municipality cast two and a half times as many votes in 1965 as in 1957. The authors themselves think it was probably President Ibáñez's gamble to upset the existing balance. With one of their six measures of exposure the change is $-0.022$ (0.172). The pre-reform check is reassuring but weak: against 1949, the link had moved by $+0.090$ (0.082) in 1953 and $-0.004$ (0.082) in 1957, but a drift of 0.23, which is 83 percent of the later change, would have been missed one time in five. *Reply.* The break comes on the date the ballot theory names, $-0.164$ (0.083) in 1961, then $-0.280$ (0.084), and the other five measures all show a fall.

[`institutions-and-development` 5.2](../../institutions-and-development/lessons/05-02-clientelism-and-vote-buying.md) asked what [secrecy](../../institutions-and-development/reference.md#ballot-secrecy-as-a-parameter) does to vote-buying. This is half an answer: it concerns votes cast under an employer's eye, not votes bought ([4.7](04-07-vote-buying-in-the-field.md)).

**Between countries.** The [cross-country estimates](../reference.md#constitutions-and-spending-dispute) of [1.2](01-02-why-political-treatments-are-never-assigned.md), and those of Gian Maria Milesi-Ferretti, Roberto Perotti and Massimo Rostagno (2002), find proportional systems spending more on welfare and transfers; 1.2's find bigger governments too. Few of these countries change rule, so the studies compare histories. The Swiss study agrees on composition, not on size.

**A rule nobody chose for its seats.** In Brazil's 1998 election voting machines were short, so only towns above 40,500 voters got them: the share of ballots that were valid rose by 11.8 points (1.5), and as whole states switched, health's share of state spending rose by 3.4 points (0.8), on a mean of 9.9 (Thomas Fujiwara, 2015). (Open against closed lists, in [`political-institutions` 1.3](../../political-institutions/lessons/01-03-list-pr-quotas-and-largest-remainders.md), and ticket-splitting in mixed systems, in [1.5](../../political-institutions/lessons/01-05-mixed-systems-mmp-and-parallel.md), have thinner causal evidence.)

**The crux.** Do reforming places change *because* the rule changed, or did the rule change because they were already changing?

**What would move it.** Reforms ordered by someone with no seats at stake; defeated reforms; the challenger's vote *before* each reform. An "effect" of defeated reforms would embarrass the first reading; its defenders reply that the threat of reform already changes behaviour. A break where an outsider imposed the rule would embarrass the second; its defenders reply that the outsider came because of a crisis.

## A trend that continues, and a break

![Two event-study charts. Left, Example 2: the gap between reforming and other provinces is 4, 6.5, 9 and 11.5 in years 1 to 4, with the reform after year 2; a dashed line through the first two points passes through the last two. Right, Chile: the link between estate workers and the right's vote, measured against 1949, is 0.090 in 1953 and minus 0.004 in 1957, then minus 0.164 in 1961 and minus 0.280 in 1965, with 95 percent bars](assets/03-02-fig1.svg)

*Left (invented): the "effect" is the old trend, carried on. Right (Baland and Robinson, 2008, Table 5): flat before the ballot law, falling after it. Bars are 1.96 standard errors.*

## Worked examples

**Example 1 (clean): Chile in four numbers.** The right's average vote share, by whether a municipality had few or many inquilinos (split at the median):

| | 1957 | 1965 | Change |
|---|---|---|---|
| Few | 0.321 | 0.159 | $-0.162$ |
| Many | 0.491 | 0.188 | $-0.303$ |

The DiD is $-0.303-(-0.162)=-0.141$: the right lost 14 points *more* where inquilinos were many. *By exposure:* one standard deviation is 0.144, and $-0.435\times0.144=-0.063$, or 6.3 points.

*What it is not.* "The secret ballot cost the right 14 points" is [the wrong reading](../reference.md#exposure-estimate-is-not-the-national-effect). The average share fell from 0.407 to 0.174, by 23.3 points. At mean exposure (0.165) the estimate accounts for $0.435\times0.165=7.2$ of them, 31 percent (19 to 42 across the 95 percent interval), and only if places with no inquilinos were untouched by the reform. The rest happened everywhere; this design cannot say why.

**Example 2 (hard): a reform chosen because a rival was growing.** In some provinces of invented Balumet a new party is gaining six points a year. After year 2 the old parties there replace one-member districts with five-member ones, to stop it sweeping them. Spending per resident is 20, plus half the new party's share, plus a common year effect (0, 1, 1, 2). **The reform itself does nothing.**

| Year | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| New party's share, reforming | 18 | 24 | 30 | 36 |
| New party's share, others | 10 | 11 | 12 | 13 |
| Spending, reforming | 29 | 33 | 36 | 40 |
| Spending, others | 25 | 26.5 | 27 | 28.5 |

- *DiD, two years against two:* $(38-31)-(27.75-25.75)=+5$.
- *The bias formula:* $\beta(\Delta v_1-\Delta v_0)=\tfrac12(12-2)=5$. All of it is bias.
- *Year by year, against year 2:* $-2.5,\ 0,\ +2.5,\ +5$. The first number gives it away: the gap was already widening by 2.5 a year. Carry that on and nothing is left.

*Trap 1:* "the gap widened after the reform, so it worked." *Trap 2:* "control for the new party's share." Here that returns 0, the truth, because we planted a rival who ignores the reform. A real reform may change the rival's share too (in the Swiss study the left's seats rose by 6.6 points, s.e. 2.4), and then the control deletes part of the effect ([1.2](01-02-why-political-treatments-are-never-assigned.md)).

## Watch out

- **You might think** a nationwide reform has no control group, **but actually** places differ in how hard it bites. The price: the estimate compares places, and is silent on what moved them all.
- **You might think** a rule imposed from outside is as good as random, **but actually** outsiders step in somewhere for a reason, as in Ticino.
- **You might think** a flat pre-period proves parallel trends, **but actually** it only rules out the drift it could have caught.

## One-liner

> Electoral rules are written by the people they elect, so before crediting a reform with what followed, ask who changed the rule, and whether things were already moving.

## Problems

**P1 (🟢)** *(Formal (a), (b) · Exegetical (c).)* Invented Perrigund, alone among its neighbours, moved from party lists to one-member districts. A synthetic control built from 11 countries tracks its spending on broad programmes closely before the reform. Afterwards Perrigund falls below it. The ratio of post-reform to pre-reform error is 6.8 for Perrigund; when each of the 11 is treated as if it had reformed, the largest ratio is 5.2.

(a) Give the p-value.

(b) How many donor countries would the design need before *any* result could reach 0.05?

(c) Perrigund's parliament chose the reform during a budget crisis. Suppose there had been 99 donors and the p-value were 0.01. In two sentences: does that answer the worry about the crisis?

**P2 (🟡)** *(Exegetical.)* Three invented reforms. Each study asks what the reform did to spending on broad programmes per resident.

- **(A)** Balumet's governing party, losing its seats in the cities, moves from one-member to three-member districts in 10 of 30 regions.

- **(B)** In Perrigund a court orders extra seats wherever the last census found more than 90,000 residents per member.

- **(C)** Balumet's parliament makes the ballot secret everywhere on one day. Before, the share of voters whose choice could be seen ran from 5 percent in some regions to 60 percent in others.

For each, in one line per item: (i) who chose, and what they stood to gain; (ii) the comparison you would make; (iii) one threat that remains.

**P3 (🔴)** *(Formal (a), (b) · Exegetical and formal (c).)* Region $i$'s spending in period $t$ is

$$Y_{it}=a_i+y_t+\tau D_{it}+\beta v_{it}+u_{it}.$$

There are two periods. Between them group 1 reforms ($D$ goes from 0 to 1) and group 0 does not. $v$ is a rival party's vote share in points, which the reform does not affect, and $u$ averages zero in each group and period.

(a) Show that the DiD of group averages has mean $\tau+\beta(\Delta v_1-\Delta v_0)$.

(b) Let $\beta=0.5$. The rival gained 9 points in the reforming regions and 2 in the others, and the DiD is 4.3. Find $\tau$.

(c) Another analyst knows $\beta=0.5$ but does not observe $v$. Against the same comparison group she finds 4.3 for regions whose parties chose the reform and 0.8 for regions where a court imposed it. If the reform does the same thing everywhere, how much more must the rival have grown in the first set of regions than in the second? Then give the other explanation of the gap, and one piece of evidence that would tell the two apart. (60 words or fewer for the prose.)

<details>
<summary>Solutions</summary>

**P1** *(Formal (a), (b) · Exegetical (c))*

(a) Twelve ratios are ranked: Perrigund's and the 11 donors'. Only Perrigund's is as large as 6.8, so

$$p=\frac{1}{11+1}=\frac1{12}=0.083 .$$

This is the smallest p-value the design can give, however large the gap.

(b) The floor is $1/(J+1)$. It reaches 0.05 when $J+1\ge 20$, so $J=19$.

**Must hit, strict (a), (b):**

- $1/12$, with Perrigund itself counted in the ranking.

- 19 donors.

**Must hit, strict (c):**

- No. The rank says that Perrigund's gap is unusual among countries; it does not say that the rule caused it.

- A crisis that would have cut spending anyway produces the same gap, and hits only Perrigund, so more donors do not help.

**Accept:** in (c), "it is a test against chance, not against a rival cause", with the crisis named as that cause.

**Wrong turns:** $1/11$, which leaves Perrigund out of its own ranking. Reading 6.8 against 5.2 as "only slightly larger": the test uses the order, not the distance. In (c), "yes, because 0.01 is very small".

**Model answer (c):** No. A p-value of 0.01 would say that a gap this large is rare among countries that did not reform, but the crisis is also something only Perrigund had, and it could have cut spending under the old rule too.

---

**P2** *(Exegetical, strict)*

**Must hit, strict (A):**

- (i) The governing party, to save seats it was about to lose.

- (ii) The change in the 10 regions against the change in the other 20.

- (iii) The party's decline, or whatever drives it, may cause both the reform and the change in spending: regions already moving would have moved anyway.

**Must hit, strict (B):**

- (i) A court, with no seats to win.

- (ii) Places just above 90,000 against places just below (a [population threshold](../reference.md#population-threshold-design)), or changes in places above against places below.

- (iii) Places over the bar have been growing fast, and growth changes what residents need; staying near the bar reduces this. Also accepted: another rule tied to the same number.

**Must hit, strict (C):**

- (i) Parliament, for the whole country; what its majority expected to gain is not stated, so it has to be asked.

- (ii) No region is untreated, so compare changes across regions by how visible votes were before.

- (iii) Anything else that hit the high-visibility regions in those years, such as a farm crisis or a new party that grew there.

**Accept:** in (B), the threat that the outsider's choice still follows a rule about *growing* places, put in any words. In (C), low-visibility regions as the "nearly untreated" group.

**Wrong turns:** "(C) has no control group, so nothing can be learned." It has degrees of exposure, at a price: the answer is about differences between regions, not the national change. In (B), "a court decided, so the places are as good as random."

**Model answer (C):** Parliament chose, for everyone at once, and I would ask what its majority expected. I would compare the change in spending in regions where most votes could be seen with the change where few could. The threat is anything else that struck the first kind of region in the same years.

---

**P3** *(Formal (a), (b) · Exegetical and formal (c))*

(a) *First difference, within a group.* Averaging over a group and subtracting the first period from the second removes $a_i$:

$$\Delta\bar Y_1=\Delta y+\tau+\beta\,\Delta v_1+\Delta\bar u_1,\qquad \Delta\bar Y_0=\Delta y+\beta\,\Delta v_0+\Delta\bar u_0 .$$

*Second difference, between groups.* The common change $\Delta y$ cancels:

$$\Delta\bar Y_1-\Delta\bar Y_0=\tau+\beta(\Delta v_1-\Delta v_0)+(\Delta\bar u_1-\Delta\bar u_0).$$

The last bracket has mean zero, which gives the claim.

(b) The bias is $0.5\times(9-2)=3.5$, so $\tau=4.3-3.5=0.8$.

(c) With the same $\tau$ and the same comparison group, $\tau$ and $\Delta v_0$ cancel from the difference of the two estimates:

$$4.3-0.8=\beta(\Delta v_{\text{chose}}-\Delta v_{\text{court}})\quad\Longrightarrow\quad \Delta v_{\text{chose}}-\Delta v_{\text{court}}=\frac{3.5}{0.5}=7\ \text{points.}$$

**Must hit, strict:**

- (a) Both differences, saying what each removes, and where the mean-zero condition is used.

- (b) $\tau=0.8$.

- (c) 7 points; *and* the other reading: the effects differ, because parties reform where the reform does most, so each number may be right for its own regions; *and* one piece of evidence that separates them.

**Accept:** as evidence, the rival's vote before and after in both sets of regions; whether the gap to the comparison group was already opening before the reform; or defeated reforms in regions like the first set. For "effects differ", any reason why chosen and court-imposed regions would respond differently.

**Wrong turns:** in (b), adding the bias instead of subtracting it, which gives 7.8. In (c), concluding that 0.8 is *the* effect because a court is neutral: it is the effect for court-chosen regions, and only if the rival grew there no faster than in the comparison group.

**Model answer (c):** The rival must have grown 7 points more where parties chose. Or the effect itself is larger there: parties adopt a reform where it will change most, so 4.3 and 0.8 are both right, for different places. The rival's vote before and after the reform, in both sets, would tell: 7 extra points favours the first reading, equal growth the second.

</details>

## Flashback

**From Lesson [2.5](02-05-thresholds-that-are-not-two-party-elections.md) (Thresholds that are not two-party elections):** *(Formal (a) · Exegetical (b), (c).)* In invented Luvorine, two rules used to switch at 12,000 residents: from there up, towns had a salaried treasurer and had to put tax rises to a referendum. A reform then extended the referendum to all towns of 5,000 or more. No other law changed, and no other rule switches at either number. Fitted limits for local tax, as a percentage of residents' income:

| | Just below | Just above |
|---|---|---|
| At 12,000, before | 6.0 | 5.1 |
| At 12,000, after | 5.0 | 5.3 |
| At 5,000, after | 5.7 | 5.2 |

(a) Ignoring sampling error, estimate the referendum's effect at each number. State the assumption used at 12,000 in one line.

(b) Is the estimate at 12,000 about towns with a treasurer or without one? Why? Two sentences.

(c) An invented columnist: "The two estimates differ, so one must be wrong." Reply in one sentence. Then name one check at 5,000 that needs data from before the reform.

<details>
<summary>Solution</summary>

(a) *At 12,000.* Before the reform the jump is both rules together: $5.1-6.0=-0.9$. After it both sides hold referendums, so the jump is the treasurer alone: $5.3-5.0=+0.3$. The referendum is the old jump minus the new one, a [difference in discontinuities](../reference.md#difference-in-discontinuities) read backwards:

$$-0.9-0.3=-1.2 \text{ percentage points.}$$

*Check by sides.* The law changed only below the line. There the tax moved by $-1.0$; above, by $+0.2$; and $-1.0-0.2=-1.2$.

*At 5,000.* One rule, so a plain RD: $5.2-5.7=-0.5$.

**Must hit, strict (a):**

- $-1.2$ and $-0.5$.

- Assumption: under the old law, the gap at 12,000 would have stayed at $-0.9$.

**Must hit, strict (b):**

- Without. Near that number only the towns just below changed rule, and they have no treasurer.

**Must hit, strict (c):**

- Both can be right: each is about towns near its own number.

- The jump at 5,000 before the reform, which should be zero.

**Accept:** in (b), "either", if the answer adds the assumption that the two rules do not interact. In (c), whether towns began to bunch on one side of 5,000 only after the reform.

**Wrong turns:** "after minus before" by rote, which gives $+1.2$. That order suits a rule that *arrives* at the number; here it stopped switching there. Reading $-0.9$ as the referendum alone.

**Model answer (b):** Without one. Towns above 12,000 held referendums all along, so the reform is seen only in the towns just below, and those have no treasurer.

</details>

## Connections

- **Backward:** [1.2](01-02-why-political-treatments-are-never-assigned.md) asked [who chose the treatment](../reference.md#who-chose-the-treatment); here the answer signs the bias. [2.5](02-05-thresholds-that-are-not-two-party-elections.md) used rules that switch at a number, and its difference in discontinuities subtracts an old jump just as this lesson subtracts an old path. Calling education "broad" and roads "targeted" is Funk and Gathmann's classification, and so a question of [construct validity](../reference.md#construct-validity) ([1.3](01-03-measurement-before-identification.md)).
- **Forward:** [3.3](03-03-staggered-adoption-and-the-political-reform-literature.md) asks what the two-way regression does when reforms come at many dates, as in Switzerland. [3.5](03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) and [3.6](03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) treat extensions of the vote as reforms, and 3.6 meets the triple difference again. [4.7](04-07-vote-buying-in-the-field.md) tests [secrecy by experiment](../reference.md#secrecy-and-monitoring-experiments). When [a chosen and an imposed reform give different numbers](../reference.md#imposed-and-chosen-reforms-compared) (P3), the choice is between bias and different effects, a question that returns with every design.
- **Sideways:** [`political-economy` 2.6](../../political-economy/lessons/02-06-electoral-rules-compared-formally.md) left open whether rules cause spending patterns; the Swiss estimates speak to composition and leave the selection of reformers in dispute. [`political-institutions` 2.4](../../political-institutions/lessons/02-04-districts-and-electoral-reform.md) explains why rules change, which is the threat to identification here. [`econometrics` 4.6](../../econometrics/lessons/04-06-synthetic-control.md) owns the synthetic control. Mill defended the [open ballot](../../history-of-political-thought/reference.md#mill-on-the-open-ballot) as a matter of public duty; the Chilean study is about votes that an employer could observe.
