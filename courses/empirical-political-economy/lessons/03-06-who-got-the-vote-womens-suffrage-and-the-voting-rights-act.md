# Empirical Political Economy · Lesson 3.6: Who got the vote: women's suffrage and the Voting Rights Act

> ⏱ ~15 min · Module 3: Rules, reforms and accountability · Builds on: [3.1](03-01-term-limits-and-accountability-tested.md), [3.3](03-03-staggered-adoption-and-the-political-reform-literature.md), [3.5](03-05-the-franchise-and-redistribution-testing-meltzer-richard.md), [`political-economy` 5.3](../../political-economy/lessons/05-03-the-meltzer-richard-model.md), [`constitutional-law` 5.1](../../constitutional-law/lessons/05-01-plessy-to-brown.md) · Unlocks: [4.1](04-01-turnout-field-experiments.md), [5.2](05-02-audits-transparency-and-electoral-punishment.md)

## Why this matters

Just before the Voting Rights Act of 1965, under 8 percent of Mississippi's Black adults were registered to vote. By 1967 the rate was above 50 percent in every Southern state (US Commission on Civil Rights, 1968). Yet the Constitution had barred race discrimination in voting [since 1870](../../constitutional-law/lessons/05-01-plessy-to-brown.md). A right on paper, a name on the roll and a vote cast are [three different treatments](../reference.md#right-registration-and-vote-cast). Do they move public money, and toward whom?

## The idea

[3.5](03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) extended the vote [down the income ladder](../reference.md#franchise-extension-test), where the [Meltzer–Richard model](../../political-economy/reference.md#meltzer-richard-model) makes its prediction: taxes rise when the decisive voter's income falls relative to the mean. [Enfranchising a group](../reference.md#enfranchisement-of-a-group) defined some other way can change three things:

- **Preferences.** Women and men mostly share households, so women's suffrage hardly moves the middle voter's place in the income distribution. It may change what the middle voter wants.
- **Representation.** The Voting Rights Act brought in people with a shared history, living in particular counties. It gave officials a reason to court those places.
- **Income.** Black Southerners were on average poorer, so the Act moved this too.

Neither isolates the income mechanism. Each can show whether policy follows the people who vote, and that is two questions: [how much was spent, and who got it](../reference.md#who-got-it-against-how-much)? Meltzer and Richard predict how much; most of the evidence here is about who.

## The design

**Estimand.** The effect on public spending, in total and by recipient, of enfranchising a group defined by something other than income.

**Comparison.** *Design A, [staggered laws](../reference.md#staggered-political-reform).* US states gave women the vote at different dates, from Wyoming Territory in 1869 until the 19th Amendment (ratified 18 August 1920; National Archives) bound the states that had not acted. Compare adopters with states not yet treated. *Design B, a coverage rule crossed with exposure.* The Act of 6 August 1965 had a [coverage formula](../reference.md#coverage-formula). It picked places that kept a "test or device" for registration on 1 November 1964 *and* had under 50 percent of voting-age residents registered then, or voting that month. There it suspended literacy tests and required federal approval of changes in voting rules. It covered seven whole states (Alabama, Alaska, Georgia, Louisiana, Mississippi, South Carolina, Virginia) and parts of four others (US Department of Justice). Compare counties with larger and smaller Black populations, before and after, in Southern states that lost a literacy test and in those that had none.

**Identifying assumption.** A: without suffrage, adopters' spending would have moved in parallel with spending in states not yet treated. B: without the Act, the link between a county's Black share and its state aid would have changed alike in both sets of states. *In words:* A needs the date of the law to be unrelated to where spending was heading. B lets whole states drift apart, as long as the *tilt* toward some counties does not.

**Result.** Design B is a [triple difference](../reference.md#triple-difference). Let $b_c$ be county $c$'s Black share in percentage points, $L_s = 1$ in states $s$ that lost a test, and $P_t = 1$ after the Act. In

$$Y_{cst} = a_c + d_{st} + \gamma\, P_t b_c + \delta\, L_s P_t b_c + \varepsilon_{cst},$$

$\delta$ is the change in the slope of $Y$ on $b_c$ in test states, minus the change in the others. The state-by-year effects $d_{st}$ absorb every state's total. *In words:* the estimate says who got more of the pot, not whether the pot grew.

Design A's coefficient is [3.3](03-03-staggered-adoption-and-the-political-reform-literature.md)'s two-way average. After 1920 [no untreated state is left](../reference.md#no-untreated-left), so late adopters are compared with early ones.

**What would falsify it.** Spending that starts to shift toward the new voters before the law, or shifts as much where the law changed nothing. Neither treatment was random. Male voters and legislators chose the suffrage dates. The Act selected on tests and low turnout, the very history whose end is being studied, and such a rule can [catch places having a bad year](../reference.md#coverage-selects-on-the-outcome) (Example 2).

**Whom it is about.** A: US states around 1900 to 1930, including those the Amendment brought in. B: counties in eleven Southern states, around 1960 to 1980.

## The evidence

**[Suffrage and child survival](../reference.md#womens-suffrage-spending-estimates).** Grant Miller (*Quarterly Journal of Economics*, 2008) runs design A on city and state budgets and children's deaths, with state trends and errors clustered by state. *Finding,* in log points: city spending rose by 0.079 (s.e. 0.029; N = 3,661), and its charities, hospitals and corrections by 0.360 (0.105). State social services rose by 0.206 (0.071), but **total state spending changed by −0.057 (0.088)** (N = 688, 1900–1930). Children's deaths from infectious disease fell by 0.175 (0.078), from other causes by 0.067 (0.046). He links the fall to local public-health campaigns.

*Critique.* A state with a strong women's movement may have been building public health anyway. His check on the years before the law finds nothing, but loosely: in the last two, social services moved by 0.129 (0.106), an interval of −0.08 to 0.34 with room for the whole effect. *Reply.* Suffrage dates show no detectable link to the dates of prohibition, labour or pension laws, and deaths fell most where hygiene could act, which a general wave of reform would not predict so neatly.

*Did the total grow?* John Lott and Lawrence Kenny (*Journal of Political Economy*, 1999; read in abstract) report that state spending and revenue, 1870–1940, rose with suffrage and went on rising as more women voted. Miller detects no change. His null does not settle it: [when effects grow, this regression tends to err low](../reference.md#which-way-the-two-way-coefficient-errs). In a simulated calendar like this one, an effect that took twenty years to build came out at under a fifth of its true average. The studies agree that something moved, and disagree on whether the total did.

**[Voting rights and state aid](../reference.md#voting-rights-act-transfer-estimates).** Elizabeth Cascio and Ebonya Washington (*Quarterly Journal of Economics*, 2014; figures from the 2012 working paper) run design B on 1,129 counties. Their test states are the seven that lost literacy tests: North Carolina counts, though only forty of its counties were covered. *Finding:* for each extra percentage point of Black population, in test states relative to the others, log presidential turnout rose by 0.00458 (0.00137) and log state aid per head by 0.00429 (0.00176). At the test states' average Black share, 29 percent, that is 0.124 log points: the gap in aid between such a county and one with no Black residents grew by about 13 percent more than elsewhere. Relative to 1960, the gap in turnout slopes stood at 0.0002 (0.0009) in 1956 and 0.0001 (0.0009) in 1964, then 0.0044 (0.0012) in 1968. Most aid was for schools and roads.

*Critique.* Poll taxes ended in the same years (the 24th Amendment, 1964; *Harper v. Virginia*, 383 U.S. 663, 1966), schools were desegregated, and Black political organization grew. The tests fell in whole states, seven against four, yet in the version read the standard errors treat counties as independent. And aid to a county is not yet a service to its Black residents. *Reply.* Controls for poll taxes, desegregation and activism change little, the comparison states lived through much of it too, and turnout breaks at the first presidential election after the Act.

**Seats, and responses** (three studies read in abstract). In covered counties more Black officials won office, and capital spending grew faster *where members were elected by district* (Bernini, Facchini and Testa, 2023). Black prison admissions rose more in covered states (Eubank and Fresh, 2022): a new right can meet a [response](../../institutions-and-development/reference.md#de-jure-and-de-facto-power). The [mirror image](../reference.md#removal-of-the-vote) is Suresh Naidu's (2012): when Southern states *imposed* poll taxes and literacy tests, each cut turnout by 8 to 22 percent, and teacher–child ratios in Black schools fell by 10 to 23 percent.

**The law today.** In *Shelby County v. Holder* (570 U.S. 529, 25 June 2013) the Supreme Court held the coverage formula unconstitutional, so no place needs advance approval under it. In [*Louisiana v. Callais*](../../constitutional-law/reference.md#louisiana-v-callais) (29 April 2026, 6–3) it read section 2 of the Act more narrowly; the majority says it overruled nothing, the dissent that little of section 2 is left.

**The crux.** When a newly enfranchised group gains spending, is policy following its preferences, its numbers in one place, or its income? If the designs hold, these studies support a premise Meltzer and Richard share with [their rivals](../reference.md#rivals-to-the-median-voter-account): policy follows who votes. They cannot show that it follows the decisive voter's *relative income*.

**What would move it.** Extensions in which one of the three changes alone. Spending that moved as much where newcomers were scattered as where they were concentrated would embarrass the representation reading; its defenders point to the district result. Spending that moved as much where newcomers were no poorer would embarrass the income reading; its defenders answer that taxes and cash grants, not health budgets, are their test.

## Same pot, new shares; bigger pot, same shares

![Two panels of invented data: transfers per head after a reform against the group's share of the county, 10 to 40 percent, with a dashed line at the old level, 100. Left, Ummerlune: a steep line from 94 to 106 crossing the dashed line, average change 0. Right, Bilorand: a nearly flat line from 106.5 to 109.5, all above it, average change plus 8](assets/03-06-fig1.svg)

*Invented data (Example 1): on the left only the shares moved; on the right the pot grew and they hardly did.*

## Worked examples

**Example 1 (clean): how much, and who.** Invented Ummerlune ends a literacy test; invented Bilorand never had one. Each has four counties of equal size. Before, every county got transfers of 100 per head. Afterward:

| Group's share of the county, percent | 10 | 20 | 30 | 40 | Mean change |
|---|---|---|---|---|---|
| Ummerlune | 94 | 98 | 102 | 106 | 0 |
| Bilorand | 106.5 | 107.5 | 108.5 | 109.5 | +8 |

*How much?* Ummerlune's total did not change; Bilorand's rose by 8 per head. Here the reforming province did *less*.

*Who?* The slope of the change on the group's share is $12/30 = 0.4$ in Ummerlune and $3/30 = 0.1$ in Bilorand, so

$$\hat\delta = 0.4 - 0.1 = 0.3 \text{ per percentage point.}$$

A 30-point gap in the group's share brought $0.3 \times 30 = 9$ more in Ummerlune than in Bilorand. A regression with county and province-by-year effects also returns 0.3; those effects have swallowed the 0 and the 8. So "the reform raised aid" is wrong: aid *moved*.

**Example 2 (hard): a rule that catches bad years.** Simulated. A county's turnout is a lasting level (mean 55, standard deviation 8) plus this year's luck (mean 0, standard deviation 6). A law covers every county under 50 percent in 1964, and does **nothing**.

- *Who is covered?* Turnout's standard deviation is $s = \sqrt{8^2 + 6^2} = 10$, so the bar is half a standard deviation below the mean: 31 percent of counties.
- *What happens next?* Covered counties were partly unlucky, and [luck does not repeat](../reference.md#luck-that-does-not-repeat). By [3.1](03-01-term-limits-and-accountability-tested.md)'s formula, $\lambda\sigma^2_{\text{luck}}/s$, they gain $1.141 \times 36/10 = 4.1$ points by 1968, and the others lose $0.509 \times 36/10 = 1.8$. Difference-in-differences, 1964 to 1968: **+5.9 points**.
- *What gives it away?* The gap between the groups is 10.6 points in 1956, 1960 and 1968, and 16.5 in 1964 alone. With 1960 as the base year the estimate is **0**.

This is Ashenfelter's dip ([`econometrics` 4.3](../../econometrics/lessons/04-03-difference-in-differences.md)), built into a statute. Does it undo the real evidence? Cascio and Washington's base year is 1960, and their 1964 estimate is 0.0001 (0.0009): no dip. The real formula also required a test, and low turnout there was old. Finding a *possible* bias is not finding that it is present.

## Watch out

- **You might think** the Act "covered the South", **but actually** the formula reached Alaska and missed Texas, Florida, Arkansas and Tennessee in 1965. And the 24th Amendment and *Harper*, not the Act, ended poll taxes.
- **You might think** more spending after an extension confirms Meltzer and Richard, **but actually** the model is about the decisive voter's relative income, not voters' number or tastes.

## One-liner

> Ask of any extension of the vote what it moved (tastes, places or incomes), whether the outcome is the pot or its shares, and why these places, that year.

## Problems

**P1 (🟢)** *(Formal.)* Read the estimate. Cascio and Washington compare counties in seven Southern states that lost literacy tests with counties in four that had none, about 1960 to 1980, with state effects on the change. Per percentage point of Black population, in test states relative to the others: log turnout +0.00458 (s.e. 0.00137), log state aid per head +0.00429 (0.00176).

(a) Take two counties in a test state, 40 and 10 percent Black. Relative to the same pair elsewhere, how much more did turnout and aid rise in the first? Answer in log points.

(b) Compute the ratio of the aid coefficient to the turnout coefficient. What does it measure? The paper's standard error for it is 0.434: give the 95 percent interval.

(c) "So the Act raised state spending by about 13 percent." Correct this in one or two sentences.

**P2 (🟡)** *(Formal (a) · Exegetical (b).)* Diagnose. An **invented** essay:

> "When women won the vote, American states spent far more. This is Meltzer and Richard at work: more voters, bigger government. The lesson is general. Whoever is added to the rolls, the budget grows, because every new voter is one more person asking for something."

Miller's estimates for US states, 1900–1930, in log points: total spending −0.057 (s.e. 0.088); social services 0.206 (0.071).

(a) Give both 95 percent intervals. What do they allow you to say about the total, and what not? If social services were a fifth of a state's budget, how much would their growth alone add to it?

(b) Suppose total spending *had* risen. Give two reasons why that would still not be "Meltzer and Richard at work". 80 words or fewer.

**P3 (🔴)** *(Formal.)* Derive. In a model, spending on child health is set by the median voter. Men's ideal amounts are spread evenly from 0 to 10. Women's are spread evenly from $g$ to $10 + g$, with $0 < g \le 5$. Women's incomes are distributed exactly as men's are. There are as many women as men; women get the vote and turn out at $p$ times men's rate, $0 < p \le 1$.

(a) Show that the law raises spending by $\dfrac{pg}{1+p}$.

(b) What does the Meltzer–Richard model predict for the tax rate here, and why?

(c) Let $g = 3$. Spending is 1.0 higher soon after the law and 1.5 higher a generation later. What happened to $p$?

(d) Every state's effect grows as in (c). Equal numbers of states adopt at evenly spaced dates, until all have adopted. A researcher regresses spending on state effects, year effects and a "has the law" dummy. Is the coefficient above or below the average effect over state-years with the law? Say why in two sentences.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) The two counties differ by 30 points.

$$30 \times 0.00458 = 0.137, \qquad 30 \times 0.00429 = 0.129 .$$

Turnout rose by **13.7 log points** more and aid by **12.9 log points** more (about 15 and 14 percent).

(b) $0.00429 / 0.00458 = \mathbf{0.94}$: the elasticity of state aid with respect to turnout. (It is an instrumental-variable ratio: the instrument is the loss of the test, times Black share.) The interval is $0.937 \pm 1.96 \times 0.434$, from **0.09 to 1.79**: aid responds, but anything from barely to nearly two for one fits.

(c) The state-by-year effects remove each state's total, so the estimate is about *which counties* received aid. The 13 percent is how much more the gap in aid between a county at the average Black share and one with no Black residents grew in test states than elsewhere; it is not growth in state budgets.

**Must hit, strict:**

- 13.7 and 12.9 log points, stated as relative to the same pair of counties in the comparison states.

- 0.94, read as percent of aid per percent of turnout, with an interval of about 0.09 to 1.79.

- (c) Who received, not how much was spent, *because* each state's total is absorbed.

**Accept:** 14.7 and 13.7 percent in (a), after exponentiating. In (b), the remark that the ratio is the effect of turnout only if ending the test moved aid through turnout alone.

**Wrong turns:** multiplying by 40 instead of by the difference, 30. In (c), objecting only that 13 should be 12.4: that is the log figure, and the error is in what the number is about.

---

**P2** *(Formal (a) · Exegetical (b))*

(a) Total: $-0.057 \pm 1.96 \times 0.088$, from **−0.23 to 0.12**. Social services: $0.206 \pm 1.96 \times 0.071$, from **0.07 to 0.35**.

Social services rose, by about 23 percent at the estimate ($e^{0.206} = 1.229$). For the total, no change was *detected*. A rise of 10 percent (0.095 in logs) lies inside the interval, so it is not excluded; nor is a fall of 20 percent. At a fifth of the budget, social services would add $0.2 \times 22.9 = 4.6$ percent, a rise this estimate could not see.

**Must hit, strict (a):**

- Both intervals; the first contains zero and the second does not.

- "Not detected" is not "did not change": name some rise that the interval allows.

- About 4.6 percent (4.1 if you use 0.206 directly).

**Must hit, strict (b), any two:**

- The model runs through the decisive voter's *income relative to the mean*. Women's incomes come largely from the same households, so suffrage hardly moves it.

- The model's spending is an equal cash grant paid for by a proportional tax. Health and social services are another outcome.

- "More voters" is not a variable in the model. Adding voters richer than the decisive voter would *lower* the predicted tax.

- Any account in which policy follows whoever votes, such as new preferences, predicts a rise too, so the rise would not single out this model.

**Accept:** a doubt about the design (dates chosen by states, late adopters compared with early ones) as an extra. It does not replace either reason, because (b) grants the rise.

**Wrong turns:** "The total did not change." "Miller refutes Meltzer and Richard": an extension that leaves relative income alone cannot test them either way.

**Model answer (b):** The model says the tax rises when the decisive voter becomes poorer relative to the mean. Women shared men's households, so suffrage hardly changed that. A rise would fit a simpler story, that the middle voter now wanted different things. And the model predicts equal cash grants, not health and social services; it has no term for the number of voters.

---

**P3** *(Formal)*

(a) Let men's votes total 1, so that women's total $p$. The median voter's ideal $x$ has half of all votes below it. For $g \le x \le 10$,

$$\frac{x}{10} + p\,\frac{x-g}{10} = \frac{1+p}{2} \quad\Longrightarrow\quad x(1+p) = 5(1+p) + pg \quad\Longrightarrow\quad x = 5 + \frac{pg}{1+p} .$$

*Check the range:* $x \ge 5 \ge g$, and $x \le 5 + g/2 < 10$. Before the law the median man's ideal is 5, so spending rises by $\dfrac{pg}{1+p}$.

(b) **No change.** The new voters' incomes are distributed as the old voters' were, so at any $p$ the median voter's income is what it was, and so is the mean. Their ratio, the model's only statistic, has not moved.

(c) $\dfrac{3p}{1+p} = 1$ gives $p = \tfrac12$, and $\dfrac{3p}{1+p} = 1.5$ gives $p = 1$. Women's turnout rose from **half of men's to equal to it**. The right was granted once; [the votes arrived over a generation](../reference.md#turnout-growth-after-enfranchisement).

(d) **Below.** Late adopters are compared with early adopters, whose spending is still rising because of their own law. That rise is subtracted as if it were a common trend, so the coefficient is too small.

*Why the stem fixes the dates:* if one state adopted early and nearly all the others in the last years, the average would be mostly about new laws, whose effects are still small, and the coefficient could come out above it.

**Must hit, strict:**

- (a) The equation that balances votes on either side of $x$, with women weighted by $p$.

- (b) No change, because the median voter's relative income is unchanged, not because spending is unchanged.

- (c) From $\tfrac12$ to 1.

- (d) Too small, and the reason: already-treated states used as controls while their effect is growing.

**Accept:** in (b), "the tax rate stays where it was, even if the budget is spent on different things". In (d), an answer in terms of negative weights on early adopters' later years.

**Wrong turns:** in (a), averaging the two medians ($5$ and $5+g$) with weights 1 and $p$ gives the right answer here, but only because the spreads are equal and even: show the balance of votes. In (c), saying that preferences changed: $g$ is fixed at 3. In (d), "above, because the effect is growing".

</details>

## Flashback

**From Lesson [3.4](03-04-political-budget-cycles-estimated.md) (Political budget cycles, estimated):** *(Formal (a) · Exegetical (b).)* Towns in **invented** Omdoral vote every fourth year, a quarter of them each year, on dates fixed by law. This year's spending, in percent above each town's own four-year average (ignore sampling error):

| Voting this year | Voted last year | Voted two years ago | Vote next year |
|---|---|---|---|
| +5 | −1 | +1 | +1 |

Suppose that a vote moves spending only in its own year and the next.

(a) A report compares the voting towns with all the others: what effect does it find? Against a normal year, what does a vote do in its own year, and in the next? What does it add over four years?

(b) Two sentences. Which two columns could have shown the supposition to be wrong, and how? Had all four entries been +1, which two kinds of election cycle would still be possible?

<details>
<summary>Solution</summary>

(a) *The report:* $5-\dfrac{-1+1+1}{3}=4\tfrac23$.

*Against a normal year.* The last two groups are having one, and they read $+1$, not 0. So the vote's own year adds $5-1=4$, and the year after $-1-1=-2$.

*Over four years:* $4-2=2$ percent of an average year's spending.

*Check:* in 3.4's two-town case the estimate was $c-a/2$. Here last year's voters are a third of the comparison: $4-\frac{-2}{3}=4\tfrac23$.

**Must hit, strict (a):**

- $4\tfrac23$; then 4 and −2, both read against $+1$; then 2.

**Must hit, strict (b):**

- The last two columns. A gap between them would mean that spending moves a year *before* the vote, or still two years after it.

- Cycles that a yearly total hides: a [change in the mix](../reference.md#total-against-composition), and a [boom and bust inside one year](../reference.md#short-cycle-in-annual-data).

**Accept:** in (b), as one of the two, rises in some towns and cuts in others that average out, for instance because different winners want different things.

**Wrong turns:** in (a), answering 5. The table measures from each town's own average, which is not a normal year; and $c-a/2$, which also gives 5, belongs to two towns. Answering 6: that is the fall from the top to the bottom.

**Model answer (b):** If the last two columns had differed, spending would be moving a year ahead of the vote or two years after it. With $+1$ everywhere, councils could still shift money toward what voters see and cut the rest, or spend before a mid-year vote and save after it.

</details>

## Connections

- **Backward:** [3.5](03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) tested extensions along income, and flagged that [poll taxes and literacy tests](../reference.md#poll-tax-and-literacy-test-removal) in the South also shut out a group. [3.2](03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)'s question, [who changed the rule](../reference.md#who-changed-the-rule), has two answers here: male voters and legislators chose the suffrage dates, and Congress chose the coverage formula.
- **Forward:** a right matters when it is used. [4.1](04-01-turnout-field-experiments.md) randomizes what brings registered voters to the polls, and [5.2](05-02-audits-transparency-and-electoral-punishment.md) asks what voters do with information about those they elected.
- **Sideways:** [`econometrics` 4.5](../../econometrics/lessons/04-05-staggered-adoption-modern-did.md) owns the staggered design. [`institutions-and-development` 2.4](../../institutions-and-development/lessons/02-04-de-jure-and-de-facto-power.md) models why a vote can change hands while outcomes stay put. [`constitutional-law` 5.3](../../constitutional-law/lessons/05-03-race-conscious-government-action.md) teaches the law behind *Callais*, and [`history-of-political-thought` 6.4](../../history-of-political-thought/lessons/06-04-mill-representative-government.md) has Mill's case for women's votes. The meeting of 1848 that asked for the vote, seventy-two years before the Nineteenth Amendment, is told in [`american-history-1` 8.3](../../american-history-1/lessons/08-03-seneca-falls.md). The first years in which Black southerners voted, and what the governments they elected did, are in [`american-civil-war` 8.1](../../american-civil-war/lessons/08-01-the-vote.md). How the Voting Rights Act was won, and how many people registered after it, is told in [`american-history-2` 7.4](../../american-history-2/lessons/07-04-selma.md).
