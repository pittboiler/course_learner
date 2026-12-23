# Empirical Political Economy · Lesson 5.4: Does income cause democracy? The panel argument

> ⏱ ~15 min · Module 5: Corruption, institutions and economic shocks · Builds on: [5.3](05-03-settler-mortality-as-an-estimation-problem.md), [`comparative-politics` 4.1](../../comparative-politics/lessons/04-01-modernization-theory.md), [`econometrics` 4.1](../../econometrics/lessons/04-01-panel-data-fixed-effects.md), [`econometrics` 4.2](../../econometrics/lessons/04-02-first-differencing-random-effects.md) · Unlocks: [5.5](05-05-trade-shocks-building-a-shift-share-exposure.md), [5.6](05-06-what-economic-shocks-do-to-votes.md)

## Why this matters

Plot countries by income and by democracy, and the dots climb. The usual moral is that growth brings the vote. But that plot compares the rich with the poor. It never watches anyone *get* rich. In 2008 four economists did, comparing each country only with its own past, and the slope fell from 0.072 to 0.010. Had they removed a confounder, or thrown away the answer?

## The idea

Rich countries differ from poor ones in many old ways: who settled them, where borders fell, which bargains rulers struck. If one old event ([a critical juncture](../../comparative-politics/reference.md#critical-juncture)) made a country both rich and democratic, the two travel together today even if neither moves the other. So ask instead: when a country is richer than *its own* average, is it soon more democratic than *its own* average?

[`comparative-politics` 4.1](../../comparative-politics/lessons/04-01-modernization-theory.md) sets out the [dispute](../../comparative-politics/reference.md#income-democracy-dispute) in words, and [`econometrics` 4.1](../../econometrics/lessons/04-01-panel-data-fixed-effects.md) built the tool, [unit fixed effects](../../econometrics/reference.md#unit-fixed-effect): [subtract each unit's own mean](../../econometrics/reference.md#within-transformation). Here we ask what the subtraction removes, and what it costs.

## The design

**Estimand.** The effect of higher income on a country's democracy score five years later, against the score it would have had without the extra income. The score is Freedom House's index of political rights, rescaled to run from 0 to 1 (years before 1972 come from another source); it has errors of its own ([1.3](01-03-measurement-before-identification.md)). The design speaks to income moving a country *along* this scale.

**Comparison.** A *pooled* regression lines up rich countries with poor ones. *Country effects* line up each country with [itself](../reference.md#within-country-estimate), net of world trends: the periods when it was richer than usual against those when it was poorer.

**Identifying assumption.** Whatever else moves democracy is fixed for each country, or common to all countries in a given year, or unrelated to the timing of its income. *In words:* history may set a country's level, but nothing peculiar to that country moves both at once.

**Result.** *What is removed.* The pooled slope is a [weighted average](../reference.md#pooled-between-within) of two others:

$$\hat\beta_{\text{pooled}}=w\,\hat\beta_{\text{between}}+(1-w)\,\hat\beta_{\text{within}},$$

where *between* uses only countries' averages, *within* only departures from them, and $w$ is the share of the variation in income that lies between countries. *In words:* the pooled slope answers two questions at once, and since income varies mostly between countries, it mostly answers the first. A [cause that acted long ago](../reference.md#fixed-history-and-moving-causes) and still sets both levels is part of the averages, so country effects delete it. A cause that *moves* during the sample is not deleted (Example 1).

**Result.** *What it costs.* Three things.

1. *Blur.* Subtracting averages keeps the noise in income and drops most of the signal, so [attenuation](../../econometrics/reference.md#classical-measurement-error) grows (Problem 2).
2. *Slowness.* If income works [over fifty years](../reference.md#slow-effects-and-short-steps), most of its effect sits in the country's average, and five-year steps never see it.
3. *Persistence.* Democracy today depends on democracy yesterday, so the regression includes last period's score, with coefficient $\rho$. If income adds $\beta$ each period, a lasting rise adds $\beta/(1-\rho)$ [in the long run](../reference.md#long-run-effect-with-a-lag). But with country effects and $T$ periods, the estimated $\rho$ is [too low by roughly $(1+\rho)/T$](../reference.md#short-panel-persistence-bias), however many countries there are (Nickell, 1981). *Why:* last period's score contains last period's shock, and subtracting averages puts minus a $T$-th of that shock into this period's error. *In words:* a short panel makes democracy look forgetful, which shrinks the long-run effect too. The cures are more periods, or older scores as instruments for the lag (Arellano and Bond, 1991; [`econometrics` 4.2](../../econometrics/lessons/04-02-first-differencing-random-effects.md) gives the idea).

**An instrument for income.** Country effects cannot handle causes that move. So find something that [shifts income](../reference.md#instruments-for-income) and has [no other road](../../econometrics/reference.md#exclusion-restriction) to democracy. The 2008 authors try two, and call neither perfect: the country's past savings rate, and its trading partners' income, weighted by trade. Take savings through [5.3's four steps](../reference.md#listing-the-paths):

- *List the paths.* Savings also reflect who holds wealth, and the regime in power, or one people see coming, may shape them.
- *Look for traces.* Adding labour's share of income, or three past democracy scores, still gives a slope just below zero.
- *Size what would matter.* To hide an effect as large as the pooled one (0.233, below), ten points more saving would have to lower the score *directly* by 0.036 (our arithmetic).
- *Say what stays untested.* Savings that respond to a regime change people expect.

For partners' income, the worry is that partners' *democracy* travels with it. The authors add it as a control and see no effect, in a noisy test.

**What would falsify it.** The assumption: income that rises *after* democracy does. The zero: a clearly positive within slope once the panel is longer or the index better.

**Whom it is about.** Countries whose income moved relative to their own average, 1960–2000. A country that grew in step with the world contributes little. And an [absent within effect](../reference.md#absent-within-effect) is not an absent effect: it may be small, slow, blurred, or of opposite sign in two groups.

## The evidence

**Study 1: the panel.** Daron Acemoglu, Simon Johnson, James Robinson and Pierre Yared ("Income and Democracy", *American Economic Review*, 2008) follow up to 150 countries in five-year steps, 1960–2000. *Compared:* as above; standard errors are clustered by country. *Assumption:* no country-specific cause moves income and democracy together. Slopes are per log point of income; a doubling is 0.69 of one.

| What is compared | Estimate | Our 95 percent interval |
|---|---|---|
| *Last score included (Table 2)* | | |
| Countries with one another | 0.072 (0.010) | 0.05 to 0.09 |
| Each country with itself | 0.010 (0.035) | −0.06 to 0.08 |
| The same, older values as instruments | −0.129 (0.076) | −0.28 to 0.02 |
| *Last score left out (Table 5)* | | |
| Countries with one another | 0.233 (0.013) | 0.21 to 0.26 |
| Each country with itself | 0.044 (0.051) | −0.06 to 0.14 |
| Income moved by savings | −0.035 (0.094) | −0.22 to 0.15 |

(945 observations in the first two rows, 838 in the third, 900 in the last three.) Compare within a block, never across: the upper slopes are one period's effect, the lower ones also carry what earlier income did.

*Critique from inside.* The second interval just contains 0.072, five-year steps miss slow effects, and the authors themselves note that country effects can worsen measurement error. *Reply.* Leave out the last score, and the within interval stops at 0.14, far below 0.233. In 25-year steps from 1875 to 2000 (25 countries, another index) the within slope is −0.020 (0.093), though that interval reaches 0.16 and the pooled slope there is only 0.116. And most leftover bias, they argue, would push the within slope *up*: democracy may raise income, and third causes tend to lift both.

*Critique from outside.* Two independent teams kept the country effects and questioned the *average* (read here in abstract only, so without coefficients).

- Matteo Cervellati, Florian Jung, Uwe Sunde and Thomas Vischer (*American Economic Review*, 2014) reproduce the zero in the full sample, then split it. The effect is **negative in former colonies and positive elsewhere**, and among colonies it varies with colonial history and early institutions. This holds, they report, with other data and methods.
- Enrique Moral-Benito and Cristian Bartolucci (*Economics Letters*, 2012) find that the relation bends: a **positive effect in low-income countries only**.

If either is right, 0.010 describes no country in particular. Nor do the two splits obviously agree, since many former colonies are poor.

*A defender's answer* (ours; we found no published reply). Splits chosen after a zero can [find patterns by chance](../../econometrics/lessons/02-07-multiple-testing-specification-search.md). And if income's effect depends on colonial history, history is doing the work the 2008 paper assigns it. But that concedes something: a positive effect among non-colonies, if causal, is an effect of income, which the 2008 reading denies.

**Study 2: the instruments** (same authors, same article). *Compared:* each country with itself, using only the income changes that past savings, or trading partners' income, predict. *Assumption:* neither reaches democracy by another road. Savings give the −0.035 in the table; its fair partner is 0.044. Partners' income gives **−0.213 (0.150)**, beside a within slope of 0.038 (0.045) in the same table (Table 6, 906 observations). Both first stages have a *t* near 5. *Critique.* Beyond the exclusion worries, the intervals (the second runs from −0.51 to 0.08) rule out the pooled 0.233 but not a modest positive effect. And these are averages too, so the two teams' objection carries over. *Reply.* The two instruments could fail in different ways, yet neither points up. In a 2009 paper (*Journal of Monetary Economics*) the authors extend the null to both the arrival and the survival of democracy.

**The crux.** Are the lasting causes that make rich countries democratic *separate* from income, or are they income working slowly? If separate, country effects isolate income. If not, they delete it. The two re-examinations add a prior question: is there one effect to estimate at all?

**What would move it.** Income shocks from outside politics that *last*. If democracy followed a generation later, the 2008 reading would be embarrassed; its authors could point to their long panel. If it did not, the slow-effect reading would be; its defenders could ask for longer still. For the splits: whether the same groups divide again in years or indices that neither team used.

## Picture

![Nine points in three groups. A short gentle line runs through each group and one steep line runs through all nine.](assets/05-04-fig1.svg)

Each region climbs gently (0.5); the steep line (1.7) is mostly the difference between their histories (Example 1).

## Worked examples

**Example 1 (clean): a planted history.** Invented Darvolin has three regions and three decades. Openness of government is history (0 in North, 3 in Centre, 6 in South) plus 0.5 × income.

| | Income | Openness |
|---|---|---|
| North | 2, 3, 4 | 1, 1.5, 2 |
| Centre | 4, 5, 6 | 5, 5.5, 6 |
| South | 6, 7, 8 | 9, 9.5, 10 |

- *Within:* one more unit of income goes with 0.5 more openness in every region. That is the planted effect.
- *Between:* the averages are (3, 1.5), (5, 5.5) and (7, 9.5), a slope of 2.
- *Shares:* income varies by $3\times(4+0+4)=24$ between regions and $3\times(1+0+1)=6$ within, so $w=0.8$.
- *Pooled:* $0.8\times2+0.2\times0.5=1.7$.

Now let a cause move. In decade 3 a port opens in Centre. It adds 3 to income and, by itself, 3 to openness, so Centre ends at income 9 and openness $3+4.5+3=10.5$. The within slope doubles to **1.0**. Decade effects do not help, since only Centre has a port: with them the slope is 1.5. (The 2008 authors say as much: their estimates mislead if a critical juncture falls *inside* the sample.)

**Example 2 (hard): 150 countries, seven periods.** Simulated panels. Income adds 0.10 a period, persistence is 0.70, so the long-run effect is $0.10/0.30=0.33$. Fixed histories raise both income and democracy. Averages over 200 panels (40 for the last row):

| | Income | Persistence | Long run |
|---|---|---|---|
| Truth | 0.10 | 0.70 | 0.33 |
| Pooled | 0.198 | 0.92 | 2.5 |
| Country effects, 7 periods | 0.088 | 0.42 | 0.15 |
| Country effects, 40 periods | 0.099 | 0.65 | 0.29 |

Pooling mistakes lasting histories for persistence and overstates everything. Country effects cure that and get one period's effect nearly right, but lose over half of the long run. The rule of thumb predicts a fall in persistence of $1.7/7=0.24$; the full formula gives the 0.28 seen here. The remedy is more years, not more countries.

## Watch out

- You might think 0.010 shows that income does nothing, **but actually** it is an average over countries, over five years, with an interval. Ask what each of the three could hide.
- You might think country effects "control for history", **but actually** they control for history that *stands still*. An old trait whose influence grows gets through.

## One-liner

> Comparing a country with its own past deletes every cause that stands still, but it also blurs, forgets and averages: a zero within countries says what did not happen on average, soon enough to see.

## Problems

**P1 (🟢)** *(Exegetical.)* A study of invented Rustimane follows its districts from 1980 to 2020. It regresses turnout in local elections on district income, with district effects and year effects. For each cause below, say whether district effects remove it, year effects remove it, or neither does. One line each.

- (i) Mountains, which have always made voting harder, by the same amount.
- (ii) A national law of 1996 that moved every local election to the same day.
- (iii) A mine that opened in one district in 2003.
- (iv) An old university, whose influence grows as the country modernizes.
- (v) Better roads, which reached different districts in different years.

Then name the cause that worries you most, with a reason. 40 words or fewer.

**P2 (🟡)** *(Formal (a), (b) · Exegetical (c).)* In a second Rustimane study (invented), the outcome is a score for how openly each district is governed. The pooled slope on income is 0.90, the within slope 0.15. Of the variation in measured income, 75 percent lies between districts.

(a) Find the between slope.

(b) Measured income has reliability 0.90 in the pooled data, and its error is classical and all within districts. Set the total variance of measured income to 1. What is the reliability of *demeaned* income?

(c) A critic: "The fall from 0.90 to 0.15 is just measurement error." Check this with numbers. 60 words or fewer.

**P3 (🔴)** *(Formal (a), (b) · Exegetical (c).)* From Table 2 of the 2008 article, with the last score included:

| | Slope per log point | Standard error | Coefficient on the last score |
|---|---|---|---|
| Countries with one another | 0.072 | 0.010 | 0.706 |
| Each country with itself | 0.010 | 0.035 | 0.379 |

(a) For each row, what does the point estimate imply for a lasting *doubling* of income, in the long run, on the 0–1 scale?

(b) Take the top of the within slope's 95 percent interval. Find the long-run effect per log point that it implies, first with persistence 0.379, then with 0.706. Compare both with the pooled row's. Why might the true persistence lie between the two?

(c) Rewrite "Economists have shown that income does not affect democracy" so that it is true of the within row. Then give the authors' best reason for a stronger statement than yours. 90 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Exegetical)*

- (i) District effects: fixed, with a fixed effect.
- (ii) Year effects: common to all districts from 1996 on.
- (iii) Neither: it starts partway through, in one district.
- (iv) Neither: the university is fixed, but its *effect* changes over time, and in one place only.
- (v) Neither: it moves, at a different time in each district.

**Must hit, strict:**

- All five classifications.

- The most worrying cause is one that neither removes, with the reason that it moves income *and* may move turnout by a road other than income.

**Accept:** (iii), (iv) or (v) as the most worrying, with that reason. For (ii), "year effects, provided the law mattered equally everywhere".

**Wrong turns:** calling (iv) fixed because the building is old. What matters is whether its contribution to turnout stands still. Calling (iii) harmful merely because it raises income: a mine that changed turnout *only* through income would be a help, the very variation the design needs.

**Model answer (last part):** (v). Roads raise income and also make polling places easier to reach, so the two would rise together even if income did nothing. They reached many districts, at different times, so neither set of effects removes them.

---

**P2** *(Formal (a), (b) · Exegetical (c))*

(a) $0.90=0.75\,\hat\beta_{\text{between}}+0.25\times0.15$, so $\hat\beta_{\text{between}}=\dfrac{0.90-0.0375}{0.75}=\mathbf{1.15}$.

(b) Reliability 0.90 means an error variance of 0.10. The within variance is 0.25, and it contains all of that error, so the signal in it is 0.15. The reliability of demeaned income is $0.15/0.25=\mathbf{0.6}$.

(c) If error were the whole story, there would be one true slope, about $0.90/0.90=1$, and the within slope would be about $0.6\times1=0.6$. It is 0.15.

**Must hit, strict (a), (b):**

- 1.15; 0.6.

- In (b), the *whole* error is set against a quarter of the variance.

**Must hit, strict (c):**

- A number for what error alone predicts (0.6), or the within slope corrected for error ($0.15/0.6=0.25$), set beside the figure it should match.

- So error explains part of the fall, and most of it is difference between districts.

**Accept:** "about 0.6", since a few years' average keeps a little of the error and the split is not exact.

**Wrong turns:** a reliability of 0.90 for demeaned income, which forgets that demeaning removed signal only. Concluding that 0.25 is the *effect* of income: it still contains every cause that moves.

**Model answer (c):** With error alone, the true slope would be about 1 and the within slope about 0.6. We see 0.15. Correcting 0.15 for error gives only 0.25, still far below 1. Error explains some of the fall, but most of it is that rich and poor districts differ in lasting ways.

---

**P3** *(Formal (a), (b) · Exegetical (c))*

(a) A doubling is $\ln2=0.693$ log points.

Pooled: $\dfrac{0.072}{1-0.706}=0.245$ per log point, and $0.245\times0.693=\mathbf{0.17}$.

Within: $\dfrac{0.010}{1-0.379}=0.016$, and $0.016\times0.693=\mathbf{0.01}$.

(b) The top of the interval is $0.010+1.96\times0.035=0.0786$.

With 0.379: $0.0786/0.621=\mathbf{0.13}$, about half the pooled 0.245.

With 0.706: $0.0786/0.294=\mathbf{0.27}$, a little above it.

Pooling mistakes lasting histories for persistence, so 0.706 is probably too high. A short panel with country effects understates persistence, so 0.379 is probably too low.

**Must hit, strict (a), (b):**

- 0.17 and 0.01; 0.13 and 0.27.

- One reason for each end: histories push the pooled coefficient up, few periods push the within one down.

**Must hit, strict (c):**

- The rewrite names the comparison (a country with its own past) and the horizon (five-year steps), and says "did not detect", not "showed there is none".

- It leaves room for effects the interval allows, or for effects that differ across countries.

- The authors' reason: other designs that also remove history (older values as instruments, income moved by savings or by partners, a panel from 1875) find no positive effect either.

**Accept:** as the authors' reason, that leftover bias should push the within slope up; or that, with the last score left out, the within interval excludes the pooled slope.

**Wrong turns:** reading 0.010 as proof of zero. Reading 0.072 as causal because it is significant. Using $\log_{10}$, or a doubling as one log point.

**Model answer (c):** "In five-year steps from 1960 to 2000, countries that became richer than their own average did not, on average, become detectably more democratic; a modest effect, or effects of opposite sign in different countries, cannot be ruled out." The authors can say more because the finding does not rest on this row alone. Older values as instruments, income moved by savings or by trading partners, and a panel reaching back to 1875 all remove history by some other route, and none finds a positive effect.

</details>

## Flashback

**From Lesson [5.2](05-02-audits-transparency-and-electoral-punishment.md) (Audits, transparency and electoral punishment):** *(Formal (a) · Exegetical (b).)* Twice, invented Averlock audited towns' past budgets, then drew lots to publish half the reports before the mayoral vote and half after. Each time, half the audits found 30 percent wasted and half found 10. Effect of release on the mayor's vote, in points (ignore sampling error):

| Waste found | 30 percent | 10 percent | Average |
|---|---|---|---|
| Round 1 | −8 | +2 | −3 |
| Round 2 | −2 | +8 | +3 |

A newspaper: "Publication used to cost mayors votes; now it wins them. Voters no longer mind waste."

(a) Let release move the vote by $-s\,(R-m)$: $R$ is the waste found, $m$ what voters everywhere expected, $s=k\,w\,d$ as in 5.2. Find $s$, $m$ and the punishment in each round.

(b) 90 words or fewer: what changed, and what would the table show if the newspaper were right? An auditor adds: "Fear of audits has cut waste." Why can this lottery not show that, and what should be drawn by lot instead?

<details>
<summary>Solution</summary>

(a) *Round 1:* $-s(30-m)=-8$ and $-s(10-m)=2$. Subtract: $-20s=-10$, so $s=0.5$. Then $30-m=16$ and $m=14$.

*Round 2:* again $-20s=-2-8=-10$, so $s=0.5$. Now $30-m=4$ and $m=26$.

*[Punishment](../reference.md#electoral-punishment):* $-8-2=-10$ and $-2-8=-10$. It equals $-s(30-10)$: what voters expected cancels.

*Check:* the average finding is 20, and $-0.5(20-14)=-3$, $-0.5(20-26)=+3$.

**Must hit, strict (a):**

- $s=0.5$ and punishment $-10$ in both rounds; $m=14$, then 26.

**Must hit, strict (b):**

- Voters came to expect more waste, so the same reports were [better news](../reference.md#news-relative-to-priors).

- If nobody minded, $k=0$, so $s=0$ and every effect would be zero.

- The lots were drawn *after* the money was spent, so both halves had faced the same threat. Draw the [threat](../reference.md#audit-threat-experiment) instead, announce it before the spending, and compare waste.

**Accept:** "the table fixes only the product $k\,w\,d$: voters may mind *less* if more of them read or believe the reports".

**Wrong turns:** reading −8 to −2 as fading punishment: that is release on wasteful mayors alone, and it moves with $m$. Answering the auditor with "waste was the same in both rounds": two dates are not two threats.

**Model answer (b):** Voters expected 14 percent waste, then 26, so the same findings came as better news. Release still served wasteful mayors 10 points worse than careful ones. Had voters stopped minding, every entry would be zero. The lots were drawn after the budgets were spent, so both halves had been equally afraid of an audit. To test fear, draw towns to be told, before they spend, that an audit is certain, and compare their waste with that of the rest.

</details>

## Connections

- **Backward:** [5.3](05-03-settler-mortality-as-an-estimation-problem.md) had one number per country and needed an instrument to deal with history; here repeated observations delete whatever part of history stands still. The blur is [1.3](01-03-measurement-before-identification.md)'s: a [noisy control](../reference.md#reliability-of-a-control) lost signal when the treatment was taken out, and noisy income loses it when averages are. [`comparative-politics` 4.1](../../comparative-politics/lessons/04-01-modernization-theory.md) has the theory's versions, and its [4.2](../../comparative-politics/lessons/04-02-modernizations-hard-cases-india-singapore-and-the-gulf.md) the hard cases.
- **Forward:** partners' income weighted by trade is already a shift-share: fixed weights times shocks from elsewhere. [5.5](05-05-trade-shocks-building-a-shift-share-exposure.md) builds one for import competition and asks what makes it valid, and [5.6](05-06-what-economic-shocks-do-to-votes.md) reads what such shocks do to votes. Splits found after a zero return in [6.4](06-04-what-filtering-does-to-a-literature.md).
- **Sideways:** the pooled and within slopes are the two panels of [`econometrics` 4.1](../../econometrics/lessons/04-01-panel-data-fixed-effects.md)'s Simpson's paradox. Why old choices last is [`institutions-and-development` 6.4](../../institutions-and-development/lessons/06-04-path-dependence-and-critical-junctures.md)'s. The arrow from democracy *to* income is another question with another design (Acemoglu, Naidu, Restrepo and Robinson, "Democracy Does Cause Growth", 2019); do not chain the two.
