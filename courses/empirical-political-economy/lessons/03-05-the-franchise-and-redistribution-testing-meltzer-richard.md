# Empirical Political Economy · Lesson 3.5: The franchise and redistribution: testing Meltzer-Richard

> ⏱ ~15 min · Module 3: Rules, reforms and accountability · Builds on: [1.2](01-02-why-political-treatments-are-never-assigned.md), [3.2](03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [`political-economy` 5.3](../../political-economy/lessons/05-03-the-meltzer-richard-model.md), [5.4](../../political-economy/lessons/05-04-the-political-economy-of-inequality.md) · Unlocks: [3.6](03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md), [5.4](05-04-does-income-cause-democracy-the-panel-argument.md)

## Why this matters

Some American states used to charge a fee to vote. The 24th Amendment (ratified 23 January 1964) barred it in federal elections; *Harper v. Virginia State Board of Elections* (24 March 1966) ended it in state ones. Drop such a fee and the electorate gets poorer, though nobody's income has changed. That looks like the experiment a famous model of redistribution asks for. How nearly is it?

## The idea

In the [Meltzer–Richard model](../../political-economy/reference.md#meltzer-richard-model) a tax takes the same share of everyone's earnings and pays it back in equal amounts. People below the mean gain from some tax, and majority rule gives the choice to the middle voter, ranked by earnings. The further she stands below the mean, the more tax she wants.

The tempting test compares countries: is there more redistribution where the [mean is further above the median](../../political-economy/reference.md#mean-to-median-ratio)? But unequal countries also differ in turnout, parties and history, and past redistribution shaped their [inequality](../reference.md#endogenous-inequality) ([1.2](01-02-why-political-treatments-are-never-assigned.md)). And the middle voter [need not be the middle citizen](../reference.md#decisive-voter-not-median-citizen).

Extending the vote down the income ladder is a sharper test. It changes *who is in the middle* and leaves the ladder alone.

## The design

**The prediction.** Write $y$ for earnings before any tax ($w^2$ in [`political-economy` 5.3](../../political-economy/lessons/05-03-the-meltzer-richard-model.md)), $\bar y$ for the mean over *all* adults, $y_v$ for the decisive (middle) voter's earnings, and $\rho = \bar y / y_v$ (a ratio here, not a correlation). The chosen tax rate is

$$t^* = \frac{\rho - 1}{2\rho - 1} \ \text{ if } \rho > 1, \qquad t^* = 0 \ \text{ otherwise.}$$

**Estimand.** The effect on taxes and transfers of [extending the vote down the income ladder](../reference.md#franchise-extension-test).

**Comparison.** Places where a rule kept out many poor adults against places where it kept out few, before and after it fell.

**Identifying assumption.** Without the extension, spending in the two kinds of place would have moved in parallel. *In words:* nothing else that helps the poor arrived in the same places at the same time.

**Result.** An extension moves $y_v$ and leaves $\bar y$ where it was. So the model predicts:

1. [no change in the tax](../reference.md#no-response-until-below-the-mean) until the decisive voter falls below the mean;
2. from there on, the poorer she is, the higher the tax and the equal grant;
3. if the old decisive voter was above the mean, [a larger response](../reference.md#interaction-as-a-prediction) where the new one is further below it, as in more unequal places. (If the old one was already below, more inequality can mean a *smaller* response: $t^*$ flattens toward ½.)

*In words:* the model does not say "more voters, more spending". It says where on the ladder the new middle voter stands.

**Which extensions qualify.** Property, literacy and poll-tax rules, because they sort people by income or something close to it. Two cautions. In the US South, literacy tests and poll taxes also kept Black citizens from voting; ending them changed more than the electorate's income ([3.6](03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md)). And a right to vote is not a vote cast.

**[Is the spending the model's redistribution?](../reference.md#is-it-the-models-redistribution)** Three questions for any study. Who pays, in proportion to what? Who receives: everyone equally, or a group? Does spending follow the decisive voter's *relative* income, or just the number of voters?

**What would falsify it.** The decisive voter falls well below the mean, votes, is not blocked, and taxes and transfers stay put.

**Whom it is about.** Places whose rules fell, when they fell. *Why* rulers extend the vote is not tested here ([`institutions-and-development` 2.1](../../institutions-and-development/lessons/02-01-the-elite-the-citizens-and-the-revolution-constraint.md)–[2.2](../../institutions-and-development/lessons/02-02-why-promises-fail-and-the-franchise-does-not.md), [`comparative-politics` 4.3](../../comparative-politics/lessons/04-03-structural-paths-classes-and-democracy.md)). But a [vote conceded to calm unrest](../../institutions-and-development/reference.md#franchise-as-commitment) arrives with the unrest, which may move spending by itself.

## The evidence

**[Poor relief after 1894](../reference.md#english-franchise-spending-studies).** Jonathan Chapman ("Democracy, Redistribution, and Inequality", *Journal of the European Economic Association*, 2026; figures from Table 2 of the 2020 working paper). In rural England and Wales, elected boards set relief for the poor and paid for it with a local tax on property. The rules favoured owners: extra votes for property, a property test for board members, no secret ballot, and seats for unelected magistrates. An 1894 reform ended all four, in every union (a group of parishes) at once; it equalized votes more than it added voters. With none left unreformed, the design asks something narrower.

*Compared:* the change in relief per head in more and in less unequal unions (225 unions, 1885–1905, 4,725 union-years). *Assumption:* without the reform, relief would have moved in parallel in the two. *Estimate:* after 1894 relief rose by 0.34 standard deviations more in the most unequal third of unions than in the least unequal third (s.e. 0.079, clustered by union; union and year effects), or 0.24 (0.074) with all controls. The paper puts it at 6–9 percent of the earlier median. That is the *gap* between two kinds of union, not the reform's whole effect. The author reads it as support for Meltzer and Richard.

*Critique.* Nobody assigned inequality. The working paper judges it by a proxy, the share of domestic servants kept by the top 5 percent of households in 1881, which goes with land suited to cereals (correlation 0.48). Four rules fell together. And the middle third of unions shows the same gap as the top third (0.35, s.e. 0.080), so the response does not climb steadily with inequality. *Reply.* The paper finds little sign of diverging trends before 1894, and similar results when unions with different soil, density or age structure may react differently. With union trends, the gap opened at once in the top third and only gradually in the middle. The author suggests that what mattered was an elite able to hold spending down before the reform. Relief rose less where landed elites held power (published abstract).

**[Poll taxes and literacy tests](../reference.md#poll-tax-and-literacy-test-removal).** Thomas Husted and Lawrence Kenny (*Journal of Political Economy*, 1997), read only in abstract: directions, no sizes. *Compared:* 46 US states, 1950–88, as the two barriers ended. *Assumption:* states whose barriers fell would otherwise have moved like the rest. *Finding:* turnout rose, most among the poor, and the decisive voter became poorer; welfare spending rose and other spending did not change. The abstract credits the end of the barriers together with a fall in voters' income relative to their state's and Republicans' loss of state office. *Critique:* federal action ended many barriers between 1964 and 1966, when much else was changing in the same states. *Reply:* a general change should show in other spending too. That does not cover a change aimed at the poor: Medicaid dates from July 1965.

**Town spending, 1867–1900.** Chapman again (*Journal of Politics*, 2024): 150 English towns, 4,810 town-years, town and year effects. Tax receipts and spending per head on public goods such as water, sewers and streets were highest where about half of adult men could vote. Beyond that they were lower, by up to about 15 percent of median receipts and 25 percent of median spending (Figure 2). By law these towns could not provide welfare or schooling. What the two show *together* is left for the end of the module.

**[Between countries, two signs](../reference.md#cross-country-redistribution-estimates).** Itay Machtei, Evelyne Huber and John Stephens (2025) pool rich democracies, 1963–2019. Redistribution is *lower* where the mean is further above the median (−43.755; no standard error printed; N = 542), and higher with unions and left government. Branko Milanovic (2000, abstract; 79 observations, 24 democracies) finds *more* redistribution to the poor where market incomes are more unequal, but much weaker evidence that the median voter is the reason. The measures differ, the signs are opposite, and in neither did anything from outside move inequality or the vote. Comparing *changes* across countries, 1816–2000, Kenneth Scheve and David Stasavage (2012, abstract) find little evidence that suffrage raised inheritance taxes.

**[Six rivals](../reference.md#rivals-to-the-median-voter-account).** [`political-economy` 5.4](../../political-economy/lessons/05-04-the-political-economy-of-inequality.md) left five to be told apart; [`institutions-and-development` 2.4](../../institutions-and-development/lessons/02-04-de-jure-and-de-facto-power.md) adds the last. No study here separates them all.

| Rival | After the vote is extended | What would tell |
|---|---|---|
| [Turnout skew](../../political-economy/reference.md#turnout-weighted-median) | the new voters stay home; $y_v$ barely moves | spending that follows votes cast, not rights |
| [Mobility beliefs](../../political-economy/reference.md#prospect-of-upward-mobility) | they expect to rise above the mean | telling some of them the odds\* |
| Second dimension | they vote on religion or nation | a separate vote on taxes, same people |
| [Probabilistic voting](../../political-economy/reference.md#probabilistic-voting) | parties court whoever switches most readily | policy that tracks the swing group's income |
| Fairness beliefs | they oppose transfers they think undeserved | support that moves with the believed *cause* of poverty |
| [Captured democracy](../../institutions-and-development/reference.md#captured-democracy) | they vote for taxes; elites undo it by other means | elite money and effort rising after the reform |

\*Alberto Alesina, Stefanie Stantcheva and Edoardo Teso (2018, abstract; five countries): pessimistic information raised support for redistribution among left-wing respondents, not right-wing ones.

**The crux.** Does policy follow the *income* of the decisive voter, or the *organization* of whoever is newly inside?

**What would move it.** An extension along income alone, with votes cast observed and transfers as the outcome. Transfers that rose even where the decisive voter stayed above the mean would embarrass the income account; it can reply that few studies measure her income. Transfers that rose in step with her fall below the mean, whoever was organized, would embarrass the other; it can reply that extensions bring organizers with them.

## Only the marker moves

![Two bar charts of the same seven incomes, 30, 12, 8, 6, 4, 2 and 1, with the mean, 9, as a dashed line. Left, the three richest vote; the middle voter earns 12, above the line, and the tax is zero. Right, all vote; she earns 6, below it, and the tax is one quarter](assets/03-05-fig1.svg)

*Filled bars vote. Incomes and mean are the same on both sides; only the voter in the middle changes.*

## Worked examples

**Example 1 (clean): nobody's income changes.** Invented Tasquorel has seven citizens with untaxed earnings 30, 12, 8, 6, 4, 2 and 1; the mean is 9. A property rule lets only the three richest vote.

- *Before:* the decisive voter earns 12, so $\rho = 9/12 < 1$ and the tax is **0**.
- *Everyone votes:* she earns 6, so $\rho = 3/2$ and $t^* = \frac{1/2}{2} =$ **1/4**. The grant is $t(1-t)\bar y = \frac14 \cdot \frac34 \cdot 9 \approx 1.69$ each.
- *Another start:* if the richest five already voted, she earned 8 and the tax was 1/10. Adding the poorest two moves it by only 0.15: what matters is *who was already in*.
- *A more unequal ladder:* 46, 5, 4, 3, 2, 2, 1, mean still 9. Going from three voters to seven moves the tax from 4/13 to 2/5, by 0.09, not 0.25. The old decisive voter, at 5, was already below the mean (prediction 3's condition).

**Example 2 (hard): [true in every country, false across them](../reference.md#true-within-false-across).** Three invented countries have seven citizens and mean earnings of 9. The model holds in each. In P (18, 13, 10, 7, 6, 5, 4) everyone votes; in Q (24, 14, 8, 6, 5, 4, 2) the poorest two do not; in R (34, 12, 7, 4, 3, 2, 1) only the richest three do.

| | Mean/median | Decisive voter | Tax | Tax if all voted |
|---|---|---|---|---|
| P | 1.29 | 7 | 2/11 = 0.18 | 0.18 |
| Q | 1.50 | 8 | 1/10 = 0.10 | 1/4 = 0.25 |
| R | 2.25 | 12 | 0 | 5/14 = 0.36 |

- *Across countries:* more inequality, *less* redistribution (slope −0.17, correlation −0.97). *Within Q and R:* extending the vote raises the tax, by 0.15 and 0.36.
- *What it shows:* a negative slope between countries does not refute the model. *What it does not show:* that this happened in any real sample. "Turnout explains it" has to be demonstrated.

## Watch out

- **You might think** poorer new voters mean more redistribution, **but actually** only the new *middle* voter counts, against everyone's mean.
- **You might think** higher welfare spending confirms the model, **but actually** several rivals predict it too: a reduced form is not a mechanism.

## One-liner

> An extension tests Meltzer and Richard only through the voter it puts in the middle: is she below the mean, does she vote, and is the money a transfer she would choose?

## Problems

**P1 (🟢)** *(Formal (a) · Exegetical (b).)* Invented Bescaline has nine citizens with untaxed earnings 24, 16, 13, 11, 9, 7, 5, 3 and 2. At first the five richest vote. A first reform admits the next two; a second admits everyone. Everybody entitled to vote does so.

(a) Compute the decisive voter's earnings, $\rho$ and the model's tax at each of the three stages.

(b) A study of the first reform alone finds no change in taxes and concludes that the model fails. Reply in two sentences.

**P2 (🟡)** *(Exegetical.)* Match evidence to rivals. Invented Tasquorel extends the vote to everyone, and taxes do not move. Here are four separate invented findings, each from a different possible Tasquorel:

(A) One in five of the newly eligible registered to vote.

(B) The new voters voted, and told interviewers that they wanted higher taxes. The largest landowners' spending on campaigns tripled.

(C) In a separate referendum on taxes the new voters backed an increase. In assembly elections they split by church.

(D) A third of the new voters expected to earn more than the mean within ten years. Those who were shown the true odds raised the tax they preferred.

For each finding, name the rival from the table that fits best, and give one fact that would make you doubt the match. One line for each rival and one for each doubt.

**P3 (🔴)** *(Formal (a)–(c) · Exegetical (d).)* In an invented region, untaxed earnings are spread so that for every $x$ between 0 and 1 a share $x$ of adults earn more than $x^{-1/2}$. The mean is then 2. The richest share $v$ of adults has the vote, and all of them use it.

(a) Show that $\rho = \sqrt{2v}$.

(b) For which $v$ is the tax zero? Compute the tax at $v = 1$.

(c) The vote is extended from $v = 0.3$ to everyone, but only half of the newly eligible register, the same half share at every level of earnings. All who are registered vote. Compute the decisive voter's earnings and the tax.

(d) A second region has the same earnings and the same reform, but everyone registers, and its tax rises by more. Which rival does (c) describe? What would you measure to tell it from an elite that blocks the tax? 60 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Formal (a) · Exegetical (b))*

(a) The mean over all nine is $90/9 = 10$, and it is the same at every stage: people without a vote still pay and receive.

| Who votes | Decisive voter | $\rho$ | Tax |
|---|---|---|---|
| richest five | 13 (third of five) | $10/13 = 0.77$ | 0 |
| richest seven | 11 (fourth of seven) | $10/11 = 0.91$ | 0 |
| all nine | 9 (fifth of nine) | $10/9 = 1.11$ | $\dfrac{1/9}{11/9} = \dfrac{1}{11} \approx 0.09$ |

**Must hit, strict (a):**

- The mean of all nine citizens, 10, at every stage.

- Decisive voters 13, 11 and 9: the middle of those who *vote*.

- Taxes 0, 0 and 1/11.

**Must hit, strict (b):**

- The model itself predicts no change from the first reform, because the decisive voter (11) is still above the mean (10).

- So a finding of no change cannot count against it. The second reform, which takes her below the mean, could test it.

**Accept:** in (b), "the first reform had no power to test the model", if the reason is that the decisive voter stayed above the mean.

**Wrong turns:** using the median *citizen*, 9, at every stage, which gives 1/11 throughout and hides the reform. Using the mean of the voters instead of the mean of everyone. In (b), claiming that the null *supports* the model: other accounts predict no change too.

**Model answer (b):** After the first reform the decisive voter still earns more than the mean, so the model predicts exactly what the study found, a tax of zero before and after. Only the second reform puts someone below the mean in the deciding seat, so that is the one to study.

---

**P2** *(Exegetical, strict)*

**Must hit, strict:**

- (A) **Turnout skew.** The right was extended, the electorate barely was. *Doubt:* if even those who registered were enough to put the decisive voter below the mean, turnout cannot explain the missing tax.

- (B) **Captured democracy.** The voters wanted the tax and voted; the losing side raised its effort. *Doubt:* if landowners' campaign spending was already climbing before the reform, or tripled just as much where the vote was not extended.

- (C) **A second dimension.** On taxes alone they want more; with religion on the ballot too, they divide. *Doubt:* if the people who voted in the referendum were not the people who voted for the assembly.

- (D) **Mobility beliefs.** They vote on the income they expect, and correcting the expectation moves them. *Doubt:* if the change in preferences had faded by election day, or if those who expected to rise wanted no less tax than the rest to begin with.

- Full marks need a doubt in each case, not only a label.

**Accept:** any doubt that names an observable fact which the rival does not predict, or which a different rival predicts better. For (C), "probabilistic voting" only if the answer adds that parties then court the voters who are least tied to a church, and names a fact that would show it.

**Wrong turns:** calling (A) a refutation of the model: it says who decides, and the new voters are not deciding. Offering "more data" as the doubt. Reading (B)'s tripling as proof: the timing and a comparison are missing.

**Model answer:** (A) Turnout skew; I would doubt it if the voters who did turn out already had a middle voter below the mean. (B) Captured democracy; I would doubt it if landowners' spending was rising just as fast before the reform. (C) Second dimension; I would doubt it if different people voted in the two contests. (D) Mobility beliefs; I would doubt it if the experiment's effect was gone a month later.

---

**P3** *(Formal (a)–(c) · Exegetical (d))*

(a) *Who decides.* The voters are the richest share $v$. The middle one has half of them above her, a share $v/2$ of all adults. *What she earns:* $y_v = (v/2)^{-1/2}$. *The ratio:*

$$\rho = \frac{\bar y}{y_v} = 2\left(\frac{v}{2}\right)^{1/2} = \sqrt{4 \cdot \frac v2} = \sqrt{2v} .$$

(b) The tax is zero when $\rho \le 1$, that is $2v \le 1$, so **$v \le \tfrac12$**. The first half of the climb changes nothing. At $v = 1$, $\rho = \sqrt 2 = 1.414$ and

$$t^* = \frac{0.414}{1.828} = \mathbf{0.23} .$$

(c) *Voters:* the old 0.3, plus half of the other 0.7, which is 0.35. Together 0.65 of all adults. *The middle one* has 0.325 above her. The old voters account for 0.3 of that, so she is 0.025 of voters further down. Only every second adult there votes, so that takes $0.025/0.5 = 0.05$ of adults. She stands at top share $0.3 + 0.05 = 0.35$.

$$y_v = 0.35^{-1/2} = 1.69, \qquad \rho = \frac{2}{1.69} = 1.18, \qquad t^* = \frac{0.183}{1.366} = \mathbf{0.13} .$$

**Must hit, strict (a):**

- The decisive voter at top share $v/2$, not $v$, and the mean of all adults, 2.

**Must hit, strict (b):**

- $v \le \tfrac12$, and 0.23.

**Must hit, strict (c):**

- 0.65 of adults vote; the middle voter is at top share 0.35, earning 1.69; the tax is 0.13. (Before the reform it was 0.)

**Must hit, strict (d):**

- (c) is turnout skew.

- Measure votes *cast* by income, and work out who the actual decisive voter was. Under turnout skew the tax matches the one she wants. Under an elite block it stays below that.

**Accept:** in (c), $t^*$ between 0.13 and 0.14 from rounding. In (d), also measuring the elite's effort (campaign money, control of offices) before and after, if the answer says that turnout skew predicts no rise.

**Wrong turns:** placing the middle voter at $0.65/2 = 0.325$ of *adults*, which forgets that half of the adults below 0.3 do not vote (it gives 0.11). In (d), comparing the tax with what the median *citizen* wants: both rivals fall short of that.

**Model answer (d):** Turnout skew. I would use records of who voted to find the actual decisive voter's income and the tax she should want, here 0.13. If the tax equals that, low registration explains the shortfall. If it is lower still, and the elite's political spending rose after the reform, something is blocking what the voters chose.

(The decisive voter in (a) and (c) was checked by counting two million simulated adults.)

</details>

## Flashback

**From Lesson [3.3](03-03-staggered-adoption-and-the-political-reform-literature.md) (Staggered adoption and the political reform literature):** *(Formal (a), (b) · Exegetical (c).)* In **invented** Olumbrel a merit law, once in force, gives public jobs by examination. It is passed one year and comes into force the next: in North in year 3, in East in year 4. West passes none. People hired per 10,000 residents (bold: law in force):

| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| North | 30 | 35 | **25** | **27** |
| East | 24 | 25 | 29 | **21** |
| West | 27 | 28 | 28 | 30 |

(a) A study takes each province's change since the year before its law came into force, minus the average change in provinces where none is in force yet. What does it report for North in year 3 and East in year 4?

(b) What did governments do in the year of passing? Re-date the treatment and recompute both figures.

(c) A critic: "Hiring jumped first, and the outcry brought the law." If so, and hiring would have stayed high without it, do the figures in (b) overstate the cut or understate it? What fact would tell the two stories apart? Two sentences.

<details>
<summary>Solution</summary>

(a) *North:* $25-35=-10$; East and West change by $+4$ and $0$, on average $+2$. Estimate **−12**. *East:* $(21-29)-(30-28)=$ **−10**.

(b) They hired early. Against West, in the year of passing: North $(35-30)-(28-27)=+4$, East $(29-25)-(28-28)=+4$.

So [date the law](../reference.md#which-date-is-the-treatment-date) from its passing: start from the year before that, and use only provinces that have passed nothing.

*North:* $(25-30)-(28-27)=$ **−6**. *East:* $(21-25)-(30-28)=$ **−6**.

*Check:* the 12 for North is 6 too many: 4 from its own inflated starting year, 2 because half its control group was rushing too.

**Must hit, strict (a), (b):**

- $-12$ and $-10$; a rush of 4; $-6$ and $-6$, with West the only control.

**Must hit, strict (c):**

- Understate: from the year before force, against West, both cuts are 10.

- *When* hiring rose: a rush starts once the law is passed or expected, the critic's jump before anyone proposed one.

**Accept:** in (c), whether the extra hires were in posts the examination would soon cover.

**Wrong turns:** blaming negative weights: no province with a law in force served as a control. Starting North from year 1 but keeping East as a control, which gives $-8$.

**Model answer (c):** They understate it: if hiring would have stayed high, the year before force is the right start, and against West the law cut hiring by 10. I would check whether hiring rose before anyone proposed the law, as the critic needs, or only once it was on its way.

</details>

## Connections

- **Backward:** the prediction is [`political-economy` 5.3](../../political-economy/lessons/05-03-the-meltzer-richard-model.md)'s and the first five rivals are [5.4](../../political-economy/lessons/05-04-the-political-economy-of-inequality.md)'s, whose turnout example is an extension run backwards. [1.2](01-02-why-political-treatments-are-never-assigned.md) says why inequality is nobody's treatment. [3.2](03-02-electoral-rules-changed-diff-in-diff-on-reforms.md) compares places more and less exposed to one reform, as Chapman does.
- **Forward:** [3.6](03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) takes extensions that do not run along income: women's suffrage and the Voting Rights Act, where [the group matters](../reference.md#enfranchisement-of-a-group) as much as its earnings. [5.4](05-04-does-income-cause-democracy-the-panel-argument.md) moves to whole countries and [compares each with its own past](../reference.md#within-country-estimate), with democracy as the outcome. [4.1](04-01-turnout-field-experiments.md) asks what turns a right to vote into a vote.
- **Sideways:** [`institutions-and-development` 2.1](../../institutions-and-development/lessons/02-01-the-elite-the-citizens-and-the-revolution-constraint.md) and [`comparative-politics` 4.3](../../comparative-politics/lessons/04-03-structural-paths-classes-and-democracy.md) build on elites who fear redistribution; this lesson asks only whether it comes, not whether the fear caused the reform. [De jure and de facto power](../../institutions-and-development/reference.md#de-jure-and-de-facto-power) names the gap between a right to vote and a say in policy. The design is a [difference-in-differences](../../econometrics/reference.md#difference-in-differences) in exposure, with [parallel trends](../../econometrics/reference.md#parallel-trends) assumed between more and less unequal places. What tax a society *should* choose is [`public-economics` 5.1](../../public-economics/lessons/05-01-the-linear-income-tax.md)'s question.
