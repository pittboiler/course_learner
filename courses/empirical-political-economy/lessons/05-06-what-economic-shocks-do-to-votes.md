# Empirical Political Economy · Lesson 5.6: What economic shocks do to votes

> ⏱ ~15 min · Module 5: Corruption, institutions and economic shocks · Builds on: [5.5](05-05-trade-shocks-building-a-shift-share-exposure.md), [5.4](05-04-does-income-cause-democracy-the-panel-argument.md), [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md), [`international-relations` 5.4](../../international-relations/lessons/05-04-the-politics-of-trade.md) · Unlocks: [6.2](06-02-scaling-and-topics-measures-nobody-labelled.md), [6.3](06-03-measuring-polarization.md)

## Why this matters

One study of US House races from 2002 to 2010 finds that districts hit harder by Chinese imports became more likely to elect a Republican. The same table finds no detectable change in the Republican share of the vote. A headline can be written from either half: "trade moved votes", "trade moved no votes". Before arguing about what hard times do to politics, find out which column the other person is reading.

## The idea

A shock hits some places harder than others. At the next elections, compare them. [5.5](05-05-trade-shocks-building-a-shift-share-exposure.md) built the [exposure](../reference.md#shift-share-exposure) for trade; a difference-in-differences does the same job for welfare cuts. What is new here is the other side of the regression.

[Six different outcomes](../reference.md#six-vote-outcomes) travel under the word "votes": a party's share; the chance that it wins the seat; the share of whoever is in office; one side of a referendum; the distance between places or groups; how legislators vote. A shock can move one and leave another alone. And a single outcome can move for two reasons: voters may punish whoever governs, or change sides whoever governs.

## The design

**Estimand.** The effect on *one named outcome*, at named elections, of a place's being hit harder than other places.

**Comparison.** More exposed places against less exposed ones, in the same elections, and best in *changes*: each place against its own earlier vote.

**Identifying assumption.** Without the shock, the outcome would have changed alike in both, given the controls. *In words:* the hard-hit places were not already on their way. A study that compares [levels, not changes](../reference.md#votes-in-levels-or-changes) needs more: that these places would have voted alike all along.

**Result (punishment or realignment).** Voters who punish hardship hurt the incumbent ([`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md)'s [accountability](../../political-economy/reference.md#electoral-accountability)). Voters who change sides help one party, whoever governs. Suppose the shock moves party A's share by $a-p$ when A is in office and by $a+p$ when B is. Then

$$a=\tfrac12\,(E_{A\text{ out}}+E_{A\text{ in}}),\qquad p=\tfrac12\,(E_{A\text{ out}}-E_{A\text{ in}}),$$

where $E$ is the estimated effect on A's share in each case, $a$ the [realignment and $p$ the punishment](../reference.md#punishment-or-realignment). *In words:* average the two effects to see who gained for good; halve their difference to see who was blamed. This simple split is ours, and it assumes that both forces are equally strong whoever governs. One election, or several under the same party, cannot separate them.

**Result (share, seats, distance).** An average share can stand still while seats change hands and places move apart, if some places move one way and the rest the other. *In words:* ["no effect on the vote share" is not "no effect"](../reference.md#share-against-win-probability).

**What would falsify it.** Exposed places already moving the same way before the shock ([5.5's test](../reference.md#pre-exposure-test)). For levels: a shock that "predicts" the *previous* election.

**Whom it is about.** Exposed places relative to others; a swing shared by the whole country drops out. And *places*: the result does not say who in them changed ([ecological fallacy](../../social-theory/reference.md#ecological-fallacy)), and people move.

## The evidence

Each study measures its shock in its own unit, so sizes cannot be ranked across studies. The trade and unemployment rows are [two-stage least squares](../../econometrics/reference.md#two-stage-least-squares).

| Study | Shock, and what it is set against | Estimate (standard error) |
|---|---|---|
| Autor and coauthors 2020: 3,107 US counties | import penetration (growth of Chinese imports as a share of the US market, in a place's industries), per point; Republican share for president, change since 2000 | to 2008: +1.59 (0.85) points; to 2016: +1.71 (0.90) |
| same: US House, 2002–2010 | the same; chance that a Republican wins | +24.08 (12.07) points |
| | Republican share | −1.08 (5.98) points |
| | turnout | +5.27 (1.94) points |
| Colantone and Stanig 2018: districts, 15 countries, 1988–2007 | imports, per 1,000 euros per worker; radical-right share | 0.132 (0.051), as a proportion |
| Algan and coauthors 2017: 209 European regions, 2000–2017 | unemployment, per point; populist share | +2.05 (0.53) points |
| | far-right share | +0.82 (0.58) points |
| Fetzer 2019: British districts, local elections | welfare cuts after 2010; UK Independence Party (UKIP) share | +0.014 (0.003) points per pound per adult; +6.46 at the average cut |
| Steinmayr 2021: Upper Austria, 2015 | refugees passing through; far-right share | about +1.5 points |
| | refugees hosted; far-right share | about −4 points |

**[Trade and US elections](../reference.md#trade-shocks-and-votes).** David Autor, David Dorn, Gordon Hanson and Kaveh Majlesi ("Importing Political Polarization?", 2020) use 5.5's design and its assumption, with controls for region, demographics, earlier votes and industry mix, including the [manufacturing share](../reference.md#share-sum-control) that 5.5 insists on. A district at the 75th percentile of exposure became 11.8 points likelier to elect a Republican than one at the 25th. Its average Republican share did not detectably move (our 95 percent interval −12.8 to 10.6 per point of penetration). How can both hold? The authors' breakdown, itself imprecise, has Republicans gaining in competitive seats and losing in safe ones. The winners changed in kind too. Conservative Republicans gained, mostly at the expense of moderate Democrats; where minorities were the majority, liberal Democrats gained. That is [polarization with a rightward tilt](../reference.md#rightward-or-polarized), not one shift.

The presidential rows allow the split. A Republican was in office in 2008 and a Democrat in 2016, so $a=1.65$ and $p=0.06$: nearly all shift. That is a hint, no more: two elections, each with $t$ near 1.9, sharing their counties, their starting year and the one shock of 2000–2008. Studies that score the *incumbent* do find punishment. Layoffs caused by foreign competition cost the president's party more votes than other layoffs did (Yotam Margalit, 2011), and rising imports go with a lower vote for it (Bradford Jensen and coauthors, 2017).

*Critique.* Yi Che and coauthors (2022) take the 2000 change in US trade policy toward China as the shock and find that exposed areas moved toward *Democrats*, relative to the 1990s, a gain that fades after 2010. James Feigenbaum and Andrew Hall (2015) find exposed members voting for more protection, and no effect on which party held the seat, 1990–2010. *Reply.* Autor and coauthors find no Republican House gains before 2010 either, and call their own small fall in the share broadly in line with Che's. On the presidency the signs do conflict; they answer that the years and the specification differ. They call their evidence "strong though not definitive".

**[The far right in Europe, twice](../reference.md#european-far-right-disagreement).** Italo Colantone and Piero Stanig (2018; numbers from the working paper) compare districts within a country and election, using Chinese imports to the United States as the instrument. The radical right did better where imports had grown faster over the two years before.

*Critique.* That sets a change in imports against a *level* of votes. Annika Backes and Steffen Müller (2024; numbers from the discussion paper) try three outcomes on 493 region-elections, 1997–2007, per 1,000 euros per worker:

- this election's far-right share: 3.7 (1.2) points (per standard deviation of the shock, 1.0 point, against 1.7 in the 2018 study);
- the *previous* election's, which the shock cannot have moved: 3.4 (1.2);
- the *change* between them: 0.2 (0.5), by our arithmetic an interval from −0.8 to 1.2.

Hard-hit regions already voted further right. In changes, the short-run gains went to far-left (0.8 (0.3)) and populist parties (1.4 (0.6), but 0.3 (1.0) without the 21 that followed extreme shocks, which the authors count as informative). In the long run, regions hit harder in 2000–2007 did move toward populists and, less, toward the far right. *Reply.* The first authors had let regions with different industries, skills and immigrant shares follow separate paths, and their estimate held (0.093 to 0.196 in nine versions). None of the nine holds past votes fixed.

**[Cuts](../reference.md#austerity-and-votes) and [lost jobs](../reference.md#unemployment-and-populist-votes).** Thiemo Fetzer (2019; numbers from the accepted manuscript) compares districts before and after the cuts: UKIP gained more where they bit harder, with no divergence beforehand in these elections, and individuals followed over time moved the same way. That Leave would have lost the 2016 referendum without the cuts is his extrapolation from UKIP votes, not an estimate. Yann Algan and coauthors compare each region with itself, with construction's pre-crisis share of the economy as the instrument for unemployment. Populists as a whole gained; the far-right part cannot be told from zero, though it can with separate period effects for groups of countries (1.79 (0.83)).

**[Migration](../reference.md#migration-and-the-unit-of-analysis).** Denmark assigned refugees to municipalities almost at random. Anti-immigration parties gained where more were sent, except in the largest cities, where if anything they lost (Christian Dustmann and coauthors, 2019). Andreas Steinmayr's two Austrian rows have opposite signs, and they are two treatments: people passing through a town, and people housed in it. A region's immigrant share is a third: across British regions, total immigration did not go with more support for Leave, though immigration from the newer EU members did (Colantone and Stanig, "Global Competition and Brexit", 2018).

**The crux.** In Europe: were the hard-hit regions already voting that way? In the United States: do voters follow the loss itself, or whichever party stands for protection at that election, as Che and coauthors read it?

**What would move it.** For Europe, the 2018 districts re-examined in changes: an effect that survived would embarrass the critics, none would embarrass the original reading. Its authors can point to their nine versions; the critics to the previous election. For the United States, the same shock where the parties' positions on trade were reversed, and the same voters followed under presidents of both parties.

## Picture

![Eight districts on a scale of party A's share, before and after a shock. Among the four exposed districts two move right across the 50 percent line and two move left by the same amount. The four unexposed districts stay where they were.](assets/05-06-fig1.svg)

Example 2's districts (invented): the average stands still, two seats change hands, and the exposed districts end further apart.

## Worked examples

**Example 1 (clean): who was blamed, who gained?** In invented Zostremor, factories close. In exposed districts, relative to the rest, party A's share moves by −1 point at elections A fights from office and by +5 at elections B does.

1. *Realignment:* $a=\tfrac12\,(5+(-1))=2$.
2. *Punishment:* $p=\tfrac12\,(5-(-1))=3$.
3. *Check:* $a-p=-1$ and $a+p=5$.

An analyst who sees only the elections under B reports a five-point conversion to A. One who sees only those under A reports that voters turned against it. Each has read one number as one thing. The truth is a lasting gain of 2 points, hidden or swollen by 3 points of blame.

**Example 2 (hard): three true headlines.** Invented Dombrisel has eight equal districts. Party A's share, before and after a shock:

| | Close seats | Seats safe for B |
|---|---|---|
| Exposed | 48 → 51, 49 → 52 | 40 → 37, 35 → 32 |
| Unexposed | 48 → 48, 49 → 49 | 40 → 40, 35 → 35 |

1. *Share:* the exposed change by $(3+3-3-3)/4=0$, the unexposed by 0. Effect: **0**.
2. *Seats:* A wins none of the exposed seats before and two of four after. Effect on its chance of winning: **+50 points**.
3. *Distance:* the exposed districts spanned $49-35=14$ points and now span $52-32=20$.

"The shock did nothing." "The shock handed A two seats." "The shock pushed districts apart." Each is true, of a different outcome. Flat trends before the shock would not have warned you. Splitting by kind of seat does: +3 where it was close, −3 where it was safe.

## Watch out

- You might think a party's gain in hard-hit places is a conversion, **but actually** it may be blame for whoever governed. You need elections under both parties.
- You might think a shock that goes with a high far-right vote raised it, **but actually** the vote may have been high already. Ask for the previous election.
- You might think the populist, far-right and far-left rows add up, **but actually** the categories overlap.
- You might think a rise in UKIP's vote is a vote for Leave, **but actually** a party's share and a referendum are two outcomes, and the step between them is an extrapolation.

## One-liner

> Before asking whether a shock moved votes, ask which outcome, measured against which earlier election, and who was in office at the time.

## Problems

**P1 (🟢)** *(Exegetical: read the estimate.)* From the US study above, House elections 2002–2010, effects per percentage point of import penetration, comparing places: chance that a Republican wins +24.08 (12.07) points; Republican share −1.08 (5.98) points; turnout +5.27 (1.94) points. Mark each sentence true, false or not shown, with the number or the reason that decides it. One line each.

(i) "Import competition raised the Republican share of the House vote by 24 points."

(ii) "Import competition had no effect on House elections."

(iii) "Places hit harder saw turnout rise more."

(iv) "Workers who lost their jobs to imports switched to the Republicans."

**P2 (🟡)** *(Formal (a), (b) · Exegetical (c).)* In a second shock in invented Zostremor, party A's share in exposed districts, relative to the rest, moves by −2.0 points (standard error 1.0) at elections held with A in office and by +3.0 (1.0) at elections held with B in office. The two estimates are independent.

(a) Compute $a$ and $p$.

(b) Compute their standard errors and 95 percent intervals (1.96 standard errors either side).

(c) What may the author claim about each, and which assumption of the split would you question first? 60 words or fewer.

**P3 (🔴)** *(Formal (a), (b) · Exegetical (c).)*

(a) Colantone and Stanig's estimate is 0.132 (0.051): the radical right's share, as a *proportion*, per 1,000 euros of extra imports per worker. In their data a region at the 75th percentile of exposure is 50 euros per worker above one at the 25th. Turn the estimate and its 95 percent interval into percentage points for that gap. A newspaper writes: "Imports gave the far right 13 points." What did it do?

(b) Now invented Dombrisel, in a later decade. Imports surge between two elections, in some regions only. The far-right share, in percent:

| Regions | Before the surge | After |
|---|---|---|
| Hard-hit | 11.0 | 12.5 |
| Others | 7.0 | 8.0 |

What does a study report if it compares levels after the surge? What if it compares changes? What share of the first number was there before the surge, and which election would have warned the study's reader?

(c) Correct each sentence in one sentence, using this lesson's evidence. "Trade caused the rise of the far right in Europe." "It has now been shown that trade had nothing to do with it."

<details>
<summary>Solutions</summary>

**P1** *(Exegetical: read the estimate)*

**Must hit, strict:**

- (i) *False.* 24.08 is the chance of *winning the seat*, per point of penetration. The share is −1.08 (5.98), which cannot be told from zero.

- (ii) *False.* The chance of winning moved: the interval is 0.4 to 47.7, only just clear of zero. Turnout moved too.

- (iii) *True.* +5.27 (1.94), interval 1.5 to 9.1.

- (iv) *Not shown.* The units are places. Other voters may have moved, or turned out, or moved in; and gains among one group can offset losses in another.

**Accept:** for (ii), "false for winning and for turnout, not shown for the share". For (iv), "ecological fallacy".

**Wrong turns:** calling (ii) true because the share's interval includes zero: that is one outcome of three, and its interval is so wide that it rules out little. Calling (iv) false: the table does not contradict it, it cannot speak to it.

---

**P2** *(Formal (a), (b) · Exegetical (c))*

(a) $a=\tfrac12\,(3.0+(-2.0))=\mathbf{0.5}$ and $p=\tfrac12\,(3.0-(-2.0))=\mathbf{2.5}$ points.

(b) Each is half a sum or half a difference of independent estimates, so the variances add either way:

$$\text{s.e.}=\tfrac12\sqrt{1.0^2+1.0^2}=0.71 .$$

Intervals: $0.5\pm1.39$, or **−0.9 to 1.9**, for $a$; $2.5\pm1.39$, or **1.1 to 3.9**, for $p$.

**Must hit, strict (a), (b):**

- 0.5 and 2.5; the same standard error, 0.71, for both.

- Variances add for the difference as well as for the sum.

**Must hit, strict (c):**

- Punishment can be told from zero. A lasting shift cannot, which is not proof that there was none: the interval allows almost 2 points.

- An assumption *of the split*: that voters punish A and B equally for this shock, or that the shift to A is the same size whoever governs.

**Accept:** in (c), "the two sets of elections differ in something besides who governs", with an example.

**Wrong turns:** a standard error of 0 for $p$, from subtracting variances. "There was no realignment." Questioning only the parallel-trends assumption: it is needed for each of the two estimates, but it is not what the split adds.

**Model answer (c):** Voters blamed whoever governed: 2.5 points, clearly above zero. A lasting move to A is possible, up to about 2 points, but not shown. I would first question equal blame. If voters hold B more responsible for such shocks, they punish B more than A, and the split counts half the extra blame as realignment.

---

**P3** *(Formal (a), (b) · Exegetical (c))*

(a) Fifty euros is 0.05 of the unit. The effect is $0.132\times0.05=0.0066$, or **0.66 of a point**. The interval in the paper's units is $0.132\pm1.96\times0.051$, from 0.032 to 0.232; times 0.05, that is **0.16 to 1.16 points**.

The newspaper read a slope as an effect: 13 points would go with 1,000 euros more per worker, twenty times the gap between those two regions.

(b) *Levels after:* $12.5-8.0=\mathbf{4.5}$ points. *Changes:* $(12.5-11.0)-(8.0-7.0)=\mathbf{0.5}$ of a point.

The gap was already $11.0-7.0=4$ points, so $4/4.5$, or **eight ninths**, of the first number was there before the surge. The *previous* election gives the warning: the same comparison finds an "effect" of 4 on votes the surge cannot have moved.

**Must hit, strict (a), (b):**

- 0.66, with 0.16 to 1.16; the gap in exposure is what the newspaper left out.

- 4.5, 0.5 and eight ninths, with the earlier election named as the check.

**Must hit, strict (c):**

- First sentence: the estimates compare more with less exposed regions, and either say that a typical gap in exposure is worth under a point, or say that the short-run effect on the far right is disputed because hard-hit regions already voted further right.

- Second sentence: the reanalysis finds no robust *short-run* effect on the *far right*. It reports short-run gains for far-left and populist parties, or later gains for populists and, less, for the far right.

**Accept:** in (b), "nearly 90 percent". In (c), any wording that keeps "compared with less exposed regions" in the first and "short-run" or "far right" in the second.

**Wrong turns:** reporting 0.0066 points: the estimate is a proportion. Reading the 0.5 in (b) as proof of an effect: it still needs parallel changes, and a standard error. In (c), replacing one overstatement with the other.

**Model answer (c):** "Regions whose industries faced faster-growing Chinese imports gave the far right somewhat more votes than other regions did, but how much of that gap was there beforehand is disputed." "A reanalysis finds no robust short-run gain for the far right once each region is compared with its own past, but does find gains for populist parties, and later, smaller ones for the far right."

</details>

## Flashback

**From Lesson [5.4](05-04-does-income-cause-democracy-the-panel-argument.md) (Does income cause democracy? The panel argument):** *(Formal (a) · Exegetical (b).)* An **invented** study follows Beldimoor's 60 districts through 8 council elections (an earlier one supplies the first lag). It regresses the share of seats contested on log income and the last election's share, with district and year effects. Coefficients: 0.06 on income, 0.40 on the last share.

(a) Take the 0.06 as right. What long-run effect per log point does the study imply? By 5.4's rule of thumb, what true persistence shows up as 0.40 here, and what long-run effect goes with it?

(b) Three referees each want one change: (i) 600 districts, not 60; (ii) a control for distance from the capital; (iii) a control for whether the railway, which spread in these years, had arrived. What would each do? One line each. Which cures the fault in (a), and if none, what would? One sentence.

<details>
<summary>Solution</summary>

(a) *As printed:* $0.06/(1-0.40)=0.10$.

*Persistence.* With $T=8$, the estimate is [too low](../reference.md#short-panel-persistence-bias) by about $(1+\rho)/8$. So $\rho-\frac{1+\rho}{8}=0.40$, which gives $\frac78\rho=0.525$ and $\rho=0.60$.

*Long run:* $0.06/(1-0.60)=0.15$. The study reports two thirds of it.

*Check:* $0.60-1.60/8=0.40$. (The full formula behind the rule gives 0.63 and 0.16.)

**Must hit, strict (a):**

- 0.10; 0.60; 0.15.

**Must hit, strict (b):**

- (i) Smaller standard errors, around the same wrong persistence.

- (ii) Nothing: distance stands still, so district effects have already removed it.

- (iii) It could remove a bias in the 0.06: the railway is a [cause that moves](../reference.md#fixed-history-and-moving-causes), and neither set of effects deletes it.

- None cures (a). More elections would help, or older shares as instruments for the last one.

**Accept:** in (a), 0.575 and 0.14, from putting 0.40 in for $\rho$ in the correction. In (ii), "it matters only if the pull of distance changes over the years". In (iii), "needed only if the railway reached contests by some road other than income".

**Wrong turns:** in (a), correcting downwards, to 0.20 or so: a short panel makes persistence too *low*. In (b), choosing (i) because 60 is a small number: this bias depends on elections per district, not on districts.

**Model answer (b):** (i) Gives a more precise estimate of the wrong persistence. (ii) Changes nothing; district effects already hold whatever stands still. (iii) Is worth having: a railway may raise income and also bring in candidates. None cures (a), which needs more elections: with 16 the rule gives a persistence of 0.50 and a long-run effect of 0.12, closer but still short.

</details>

## Connections

- **Backward:** [5.5](05-05-trade-shocks-building-a-shift-share-exposure.md) built the exposure and said what identifies it; every trade estimate here inherits its assumptions, and its warning about standard errors. [5.4](05-04-does-income-cause-democracy-the-panel-argument.md) compared each country with its own past, for the reason that divides the two European studies. The punishment term is the vote that [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md) models with a [retrospective cutoff](../../political-economy/reference.md#retrospective-cutoff).
- **Forward:** [6.3](06-03-measuring-polarization.md) asks what "polarized" means once parties and voters, not places, are measured, and separates [divergence](../reference.md#party-divergence) from [sorting](../reference.md#partisan-sorting). [6.4](06-04-what-filtering-does-to-a-literature.md) asks what a literature of estimates with $t$ near 2 looks like after [filtering](../reference.md#significance-filter).
- **Sideways:** [`international-relations` 5.4](../../international-relations/lessons/05-04-the-politics-of-trade.md) tells the [China shock](../../international-relations/reference.md#china-shock) in words and asks who wants protection; this lesson adds what the votes show. The comparison of levels fails for the reason [`econometrics` 4.3](../../econometrics/lessons/04-03-difference-in-differences.md) subtracts the earlier period. The economics of those losses, and what compensating them would cost, is [`international-economics` 3.6](../../international-economics/lessons/03-06-import-shocks-and-adjustment.md).
