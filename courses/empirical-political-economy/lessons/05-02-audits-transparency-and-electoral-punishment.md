# Empirical Political Economy · Lesson 5.2: Audits, transparency and electoral punishment

> ⏱ ~15 min · Module 5: Corruption, institutions and economic shocks · Builds on: [5.1](05-01-measuring-corruption.md), [3.1](03-01-term-limits-and-accountability-tested.md), [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md), [`institutions-and-development` 4.4](../../institutions-and-development/lessons/04-04-bureaucrats-selection-wages-and-the-honest-official.md) · Unlocks: [6.4](06-04-what-filtering-does-to-a-literature.md), [6.5](06-05-the-replication-and-pre-registration-turn.md)

## Why this matters

From 2003, Brazil drew towns by lottery and sent federal auditors to open their books. The findings were published, for some towns just before the mayoral election of 2004 and for others just after. Do voters throw out a mayor whose report is bad? Published answers run from a heavy penalty to almost exactly nothing, once within a single study. This lesson shows what an audit lottery can settle, and why the answers disagree.

## The idea

A scandal usually surfaces because someone wanted it to: a rival, a reporter, an unpaid contractor. So mayors hit by scandal differ from the rest before any voter hears a word ([selection into political treatment](../reference.md#selection-into-political-treatment)). A lottery that decides *when* the books are opened breaks that link. Take two mayors with the same findings against them, one published before the vote and one after. The second shows how the first would have done had voters not been told.

[`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md) explains why it matters: elections restrain politicians only if voters see and respond. [5.1](05-01-measuring-corruption.md) supplied the measures.

## The design

**Estimand.** The [effect of disclosure](../reference.md#effect-of-disclosure): of publishing what an audit found before voters choose rather than after, on whether the mayor is re-elected, at a given finding. It is not the effect of being corrupt. Two versions: the average effect of release, and [punishment](../reference.md#electoral-punishment), its effect on mayors found corrupt minus its effect on mayors found clean.

**Comparison.** In an [audit-lottery design](../reference.md#audit-lottery-design), towns audited before the election against towns audited after it, *with the same finding*. Two tempting alternatives fail. Corrupt against clean, among reports already out, mixes disclosure with everything else about corrupt towns. Audited against never audited loses the finding: nobody knows what the other books would have shown.

**Identifying assumption.** At a given finding, towns audited before and after the vote would have voted alike without the reports, and auditors would have found the same on either date. *In words:* the calendar is random; the corruption is not.

**Result.** Let $A=1$ if the report came out before the vote, $C=1$ if it found corruption (a yes-or-no finding, not 5.1's level), and $\bar Y$ the share of mayors re-elected.

$$\text{punishment}=\big(\bar Y_{A=1,C=1}-\bar Y_{A=0,C=1}\big)-\big(\bar Y_{A=1,C=0}-\bar Y_{A=0,C=0}\big),$$

which is the coefficient on $A\times C$ when $Y$ is regressed on $A$, $C$ and $A\times C$. *In words:* how much more release costs the corrupt than the clean. The coefficient on $C$ alone is the gap when voters were not told, and has no causal reading. If a share $q$ is found corrupt in each group,

$$\text{average effect}=\text{effect on the clean}+q\times\text{punishment}.$$

*In words:* release that helps clean mayors and hurts corrupt ones can average out to nothing.

**What would falsify it.** Traits fixed before the audit, such as the mayor's last margin, that differ across the election date; or findings that do.

**Whom it is about.** Mayors allowed to run again, in the kind of town that was in the draw, at that election.

**One loss, two motives.** `political-economy` 4.1 gives voters two reasons to drop a corrupt mayor: to discipline, and to replace a bad type ([sanctioning and selection](../../political-economy/reference.md#sanctioning-and-selection)). Both predict the same lost votes, so [votes cannot tell them apart](../reference.md#sanctioning-or-selection-from-votes). Sanctioning works through fear, though, so it should also show in what officials do when they expect an audit and can still run ([3.1](03-01-term-limits-and-accountability-tested.md)).

**The other margin: deterrence.** `institutions-and-development` 4.4's chance of detection can itself be randomized, in an [audit-threat experiment](../reference.md#audit-threat-experiment). Benjamin Olken worked in 608 Indonesian villages, each about to build a road with grant money. Some were told, before building began, that an audit was certain. Elsewhere the chance stayed near 4 percent. (Auditors read their findings out at a village meeting.) The outcome is [missing expenditure](../reference.md#missing-expenditure). Officials in neighbouring villages talk, so whole subdistricts were assigned together and errors are [clustered](../../econometrics/reference.md#cluster-robust-variance) there.

**Why tests of voters disagree.** For voters who share a prior belief, suppose a report moves the mayor's support by

$$-k\,w\,d\,(R-m).$$

Here $R$ is the corruption reported and $m$ what voters already believed; $d$ is the share who take the report in, $w$ how far their belief moves toward it, and $k$ the support lost per point of believed corruption. *In words:* a report matters only through its [news](../reference.md#news-relative-to-priors). So a zero has four readings: nobody minds ($k$), nobody read it ($d$), nobody believed it ($w$), or everybody knew ($R=m$). Outside the formula lie two more: the setting, and which results get published ([6.4](06-04-what-filtering-does-to-a-literature.md)).

## The evidence

**Brazil, 2004: Ferraz and Finan (2008).** Claudio Ferraz and Frederico Finan, "Exposing Corrupt Politicians" (*Quarterly Journal of Economics*). The draw covered municipalities under 450,000 inhabitants, about 92 percent of some 5,500. (Since August 2015 not every audit is drawn by lot.) *Compared:* 373 whose mayor could run again, 205 audited before the vote and 168 after. *Assumption:* the lottery set the date. Earlier traits show no systematic difference, and violations found average 1.58 before and 1.95 after (standard error of the gap 0.36). *Estimates,* in points of the chance of re-election: release on average, **−3.6 (5.3)**, our 95 percent interval −14 to 7, so a sizeable loss is not ruled out. Here $C$ is a count, so punishment is *per extra corrupt violation*: −3.8 (3.5) in the full sample, **−7.0 (4.1)** in towns with at most five, −8.8 (4.3) with at most four. Each local AM station steepens that slope by **11.8 (4.5)** ([radio](../reference.md#radio-heterogeneity)). At three violations that means −16.1 points with one station and −3.7 with none; at zero violations with a station, +17 ($p=.09$ for both radio figures).

*Critique.* Without radio, the headline needs the trim at five, and the count treats every violation alike. Several estimates sit near the 10 percent line. And only the date was drawn by lot: towns with a station may differ in other ways. *Reply.* The trim drops eleven towns, under 3 percent. The radio estimate needs no trim, and it survives when the effect of release may also vary with literacy, income, urbanization and inequality.

**Indonesia: Olken (2007).** "Monitoring Corruption" (*Journal of Political Economy*; figures from the October 2005 working paper). *Compared:* villages told an audit was certain against villages at the usual chance. *Assumption:* the draw. *Estimates,* in log points of missing spending: 0.277 at the usual chance and 0.192 under a certain audit, **−0.085 (0.044)**, for the road alone (477 villages); **−0.091 (0.043)** with ancillary works (538). That is about 8 *points* of spending, or 30 *percent* of what went missing; about 19 percent still did. Inviting villagers to accountability meetings, drawn separately, gave −0.021 (0.035).

*Critique.* With effects for each randomization stratum the road figure falls to −0.048 (0.033), and one announced audit is not a permanent policy. *Reply.* Those effects discard 13 of the 50 strata, where all villages or none were audited; the wider outcome holds at −0.090 (0.036).

**Is it fear of voters?** Two hints. Olken's audits cut missing spending by a further 0.306 log points (0.176; 428 villages) where the village head faced an election within two years. In Brazil, mayors who could run again misappropriated 27 percent less than mayors who could not (Ferraz and Finan, 2011). Sanctioning predicts both. But neither the election dates nor the terms were drawn by lot.

**Surveys against the field.** Taylor Boas, Daniel Hidalgo and Marcus Melo (2019) used both methods in Pernambuco, Brazil, in 2016. Told that an imaginary mayor's accounts had been rejected, respondents were **44 points** less likely to vote for him. Handed a flier saying so of their own mayor, respondents later reported the same votes as those without one: the estimate is almost exactly **zero** (the accepted version, our source, gives no standard errors in its text). Trevor Incerti's meta-analysis (2020) finds [the same gap](../reference.md#survey-and-field-gap-on-corruption): about 32 points lost in survey experiments, zero in field experiments.

**Elsewhere.** Past audits in Brazil went with about 8 *percent* fewer corrupt acts later ([1.1](01-01-what-an-empirical-political-economy-paper-claims.md)). In Puerto Rico, audits timed before elections went with less corruption then and no lasting fall (Bobonis, Cámara Fuertes and Schwabe, 2016). In Mexico, each local media station strengthened punishment by up to 1 point of the vote (Larreguy, Marshall and Snyder, 2020), and audit leaflets *raised* the incumbent party's vote, less where the audit was worse than expected (Arias and co-authors, 2022; one of the six trials pooled in [4.4](04-04-information-and-persuasion-experiments.md)).

**The crux.** Do surveys and field trials estimate one quantity, at least one of them with bias, or two quantities: a judgment on a described candidate, and a choice at the polls with everything else on the ballot?

**What would move it.** Field trials that measure $m$, $w$ and $d$ and deliver big news by broadcast. If beliefs move and votes do not, that embarrasses those who blame weak fliers; they can answer that a rival's campaign repeats a charge and a trial does not. And surveys about the respondent's own mayor, set against jobs and clinics. If the 32 points survive there, that embarrasses those who blame cheap answers; they can answer that an interview still costs nothing.

## A small average can hide two large effects

![Four lines of re-election rates, report released after the vote on the left and before it on the right. Corrupt with radio falls from 56 to 36 percent; clean with radio rises from 48 to 60; corrupt without radio slips from 56 to 52; clean without radio stays at 48. A dashed line for the average falls only from 52 to 49.](assets/05-02-fig1.svg)

Example 1's invented towns: release sinks corrupt mayors and lifts clean ones where a radio station carries the news, and the average barely moves.

## Worked examples

**Example 1 (clean): a small average, a large punishment.** Invented Oxtremel draws 400 towns by lot, and 50 fall in each of eight cells. Percent of mayors re-elected, by when the report came out:

| | No radio: after | before | effect | Radio: after | before | effect |
|---|---|---|---|---|---|---|
| Corrupt | 56 | 52 | −4 | 56 | 36 | −20 |
| Clean | 48 | 48 | 0 | 48 | 60 | +12 |

- *Average effect:* $(-4-20+0+12)/4=-3$ points, standard error 5.0. "Audits do nothing."
- *Punishment:* $-4-0=-4$ (14.1) without radio, $-20-12=-32$ (13.9) with it. The difference, −28 (19.8), cannot be told from zero even here.
- *Pooled over radio:* clean $+6$, corrupt $-12$, punishment $-18$ (9.9). Check: $6+\tfrac12(-18)=-3$.
- *The tempting comparison:* among released reports, corrupt mayors win 44 percent and clean ones 54, a gap of −10. It understates −18, because where voters were not told, corrupt mayors were 8 points *more* likely to win.

**Example 2 (hard): same voters, two methods.** In invented Cumbrisol every point of the budget believed wasted costs a mayor $k=0.6$ points of support.

- *Survey.* Two imaginary mayors waste 50 percent and nothing. Respondents take both descriptions as given, so support differs by $0.6\times50=30$ points.
- *Flier.* The real report says 25 where voters expected 20. Four in ten read it, and move halfway: $-0.6\times0.5\times0.4\times5=-0.6$ points.

A factor of 50 with one $k$: 10 times the contrast, 2 times the belief, 2.5 times the reach. With 2,000 voters per arm and support near one half, the flier trial's standard error is 1.6 points, and the [smallest effect it would reliably detect](../reference.md#minimum-detectable-effect) is 4.4. It would report "no effect".

**Where it stops.** This shows that the two results *can* coexist among voters who punish, not that this is why they do. Voters who mind only when an interviewer asks would give 30 in the survey and 0 in the trial, and this trial could not tell 0 from −0.6.

## Watch out

- **You might think** audits cost corrupt mayors 7 points, **but actually** that is per extra violation, in towns with at most five, with a standard error of 4.1. The average effect is −3.6.
- **You might think** the lottery randomized everything in the study, **but actually** it drew the date. Corruption and radio stations belong to the towns.
- **You might think** a flier that moves nobody shows that voters do not care, **but actually** it shows that *this dose of this news* did not move them.

## One-liner

> An audit lottery estimates what telling voters does, not what corruption does: split the effect by what the report said before you trust the average, and ask how much news arrived before you read a zero.

## Problems

**P1 (🟢)** *(Exegetical.)* Invented Cumbrisol draws 200 towns by lot and audits them in the order drawn. The first 100 reports are published before the mayoral election, the other 100 after it. The ministry wants to know what disclosure does to mayors found corrupt. Three proposals:

- (i) among reports published before the vote, compare corrupt mayors with clean ones;
- (ii) compare corrupt mayors published before the vote with mayors of towns never drawn;
- (iii) compare corrupt mayors published before the vote with corrupt mayors published after it.

(a) Choose one, and state its identifying assumption for Cumbrisol in one sentence.

(b) What goes wrong with each of the other two? One line each.

(c) An auditor lets slip that the most complicated cases were put off until after the election. Which part of your assumption fails, and what in the data would show it? Two sentences.

**P2 (🟡)** *(Formal (a), (b) · Exegetical (c).)* In a later round the lottery's order was kept. Mayors re-elected, out of 60 towns in each cell:

| | Published after the vote | Published before the vote |
|---|---|---|
| Corruption found | 27 | 18 |
| Nothing found | 30 | 33 |

(a) Compute the effect of release on each kind of mayor, and the punishment, in percentage points.

(b) Compute the standard error of the punishment, treating the cells as independent with variance $p(1-p)/n$ each, and the 95 percent interval. What does the interval leave open?

(c) A columnist writes: "Voters are disciplining their mayors." Which half of that sentence can the design support, and which can it not? Name one kind of evidence that would help with the other half. 60 words or fewer.

**P3 (🔴)** *(Formal (a) · Exegetical (b).)* A flier trial in invented Oxtremel. The flier's figure for waste is 8 points worse than voters expected; 30 percent of them read it, and readers move halfway toward it. Suppose each point of believed waste costs the mayor 0.75 points of support. The trial's standard error is 1.5 points.

(a) What effect should the trial find? Could it tell these voters from voters who do not mind waste at all? With the same reading and the same trust, how much worse than expected would the news have to be for the trial to detect it reliably (an effect of 2.8 standard errors)?

(b) The trial finds nothing. A survey about an imaginary mayor had found a 30-point loss. Columnist A: "Voters punish waste; the flier was just too weak." Columnist B: "The trial was the real thing; voters only *say* they punish waste." Using the lesson's $k$, $w$, $d$, $R$ and $m$, state the one proposition that A must affirm and B must deny. Then give one result that would move A and one that would move B. 120 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Exegetical, strict)*

**Must hit, strict (a):**

- Proposal (iii).

- The assumption: the lottery's order, and nothing about the towns, decided who was published before the vote; so corrupt mayors published after it show how those published before would have done without disclosure.

**Must hit, strict (b):**

- (i) Corrupt and clean towns differ in other ways that move votes, disclosed or not.

- (ii) Nobody knows which mayors of undrawn towns are corrupt, so the finding is not held fixed: corrupt mayors are compared with a mixture.

**Must hit, strict (c):**

- Timing was no longer set by lot: it depended on what the auditors were finding, so "corrupt, after" contains harder cases than "corrupt, before".

- It would show as a difference across the election date in what was found (more or graver violations after the vote), or in traits fixed before the audit.

**Accept:** in (a), "timing is as good as random" with the lottery named. In (b)(ii), "it mixes in clean mayors". In (c), any named finding or earlier trait compared between the two halves.

**Wrong turns:** asking for a bigger sample in (c): that makes a wrong comparison precise. Choosing (i) because every town in it was drawn by lot: the lot did not decide who was corrupt.

**Model answer:** (a) Proposal (iii). Because the lot fixed the order, corrupt mayors published after the vote would have done as well, on average, as those published before it had nothing been published. (b) (i) picks up whatever else is different about corrupt towns. (ii) sets corrupt mayors against an unknown mixture of corrupt and clean ones. (c) The part that says the lot set the date fails: the after group now holds the harder cases. Reports published after the vote would list more, or graver, violations on average.

---

**P2** *(Formal (a), (b) · Exegetical (c))*

(a) Rates: corrupt, after $27/60=45\%$, before $18/60=30\%$. Clean, after $30/60=50\%$, before $33/60=55\%$.

Effect on corrupt mayors: $30-45=-15$ points. Effect on clean mayors: $55-50=+5$ points.

Punishment: $-15-5=-20$ points.

(b) Sum of variances:

$$\frac{0.45\cdot0.55+0.30\cdot0.70+0.50\cdot0.50+0.55\cdot0.45}{60}=\frac{0.955}{60}\approx0.0159,$$

so the standard error is $\sqrt{0.0159}\approx0.126$, or 12.6 points.

Interval: $-20\pm1.96\times12.6$, from about $-44.7$ to $+4.7$.

It leaves open anything from a punishment of about 45 points to release being slightly *kinder* to corrupt mayors than to clean ones. The sign itself is not settled at the 5 percent level.

**Must hit, strict (a):**

- $-15$, $+5$ and $-20$.

**Must hit, strict (b):**

- About 12.6 points, an interval of about $-45$ to $+5$, and the statement that zero is inside it.

**Must hit, strict (c):**

- At most, the design supports that *release lowers corrupt mayors' chance of re-election* relative to clean ones' (and here even that is imprecise).

- It cannot support "disciplining", because voters replacing a bad type would cast the same votes.

- Evidence for the other half concerns officials' conduct: for example, whether mayors who expect an audit steal less when they can run again than when they cannot.

**Accept:** in (b), an interval using 2 in place of 1.96. In (c), "sanctioning or selection" by name.

**Wrong turns:** $30-55=-25$ in (a): that is corrupt against clean among released reports. Reading (b) as "voters do not punish". In (c), offering a larger vote loss as evidence of discipline: both motives predict it.

**Model answer (c):** At most it supports the part about losing: release seems to lower corrupt mayors' chance of re-election, though the estimate is imprecise. It cannot say that voters mean to discipline; they may simply prefer someone more honest. Comparing how much mayors steal under a certain audit when they can and cannot run again would help.

---

**P3** *(Formal (a) · Exegetical (b))*

(a) Effect: $-0.75\times0.5\times0.3\times8=-0.9$ points.

The 95 percent interval reaches $1.96\times1.5\approx2.9$ points either side, so an estimate near $-0.9$ comes with an interval from about $-3.8$ to $2.0$. It contains zero comfortably. Voters who do not mind waste ($k=0$) would produce an estimate near 0 with the same interval, so the trial cannot tell the two apart.

Reliable detection needs an effect of $2.8\times1.5=4.2$ points. With the same reading and trust each point of news is worth $0.75\times0.5\times0.3=0.1125$ points of support, so the news would have to be $4.2/0.1125\approx37$ points worse than expected.

**Must hit, strict (a):**

- $-0.9$; the trial cannot tell; about 37 points.

**Must hit, strict (b):**

- The proposition: *in the voting booth, waste that voters believe in costs the mayor support*, that is, $k$ at the polls is well above zero, as it is in the survey. A affirms it and puts the zero down to a small $w\,d\,(R-m)$. B denies it, whatever the dose.

- Moves A: a trial that is shown to have shifted beliefs a lot (large $w\,d\,(R-m)$, measured) and still finds no lost votes.

- Moves B: real votes lost after large, widely received, believed news, for example in a trial by broadcast or in an audit lottery.

**Accept:** the same proposition put as "the survey and the ballot measure the same $k$". Any result in which the dose is measured or clearly large, and the outcome is a real vote.

**Wrong turns:** naming "whether surveys are reliable" with no link to votes. Offering a second flier trial of the same size: part (a) shows that both columnists predict its result. "Surveys are always wrong", or "fliers never work". Multiplying by 0.7 in (a) (the share who did *not* read it).

**Model answer (b):** They disagree about $k$ at the polls. A says that waste, once believed, costs votes, and that this flier delivered too little: a small $w\,d\,(R-m)$. B says $k$ is near zero in the booth however large the news, and that only interviews make it look large. A should be moved by a trial that measures beliefs, shows that they shifted a great deal, and finds no lost votes. B should be moved by mayors losing real votes after a report that was broadcast, believed and worse than people expected. The trial we have moves neither: both predict that it finds nothing.

</details>

## Flashback

**From Lesson [4.7](04-07-vote-buying-in-the-field.md) (Vote-buying in the field):** *(Formal (a) · Exegetical (b), (c).)* In **invented** Arbenock a lot chose districts for a campaign against vote-buying, then half the villages in each. Money turned away can cross into the next district, but no farther. Offers per 100 voters (equally many voters in each row; ignore sampling error):

| Villages | Offers |
|---|---|
| Campaign districts, with the campaign | 18 |
| Campaign districts, left out | 37 |
| Untouched districts that border a campaign district | 34 |
| Untouched districts farther away | 30 |

(a) The organizers report "19 fewer offers". Measure the campaign's effect on each kind of village in campaign districts, first against all untouched districts, then against the far ones only. On the second reading, what share of the offers kept out of campaign villages turned up elsewhere?

(b) Each of those two baselines has a weakness that the other lacks. Name both, and one check on the far one. 60 words or fewer.

(c) A newspaper: "The offers merely moved, so no votes can have changed." Reply in one sentence.

<details>
<summary>Solution</summary>

(a) *All untouched districts:* $(34+30)/2=32$. With the campaign $18-32=-14$; left out $37-32=+5$.

*Far districts only:* $18-30=-12$ and $37-30=+7$. Bordering districts gained $34-30=+4$.

*Share:* the rows are equal in size, so $(7+4)/12=$ **11/12** turned up elsewhere.

*Check:* $-14-5=-12-7=-19$. The organizers' gap is the same whatever the baseline, so it cannot reveal a bad one.

**Must hit, strict (a):**

- $-14$ and $+5$; $-12$ and $+7$; 11/12, which needs the $+4$ over the border.

**Must hit, strict (b):**

- All untouched districts: a fair draw, but some were reached by [displaced offers](../reference.md#displacement-as-interference).

- Far districts: not reached, but the lot did not make them far. Their place on the map did, so they may differ anyway.

- A check: offers at the previous election, far against bordering; or comparing districts with equally many neighbours.

**Must hit, strict (c):**

- Offers and votes are two outcomes: a voter may be paid and no longer feel bound, or be paid by a different party.

**Wrong turns:** "The lot was fair, so every comparison in the table is." In (a), 7/12, which forgets the border.

**Model answer (b):** All untouched districts are a fair draw, but money reached some of them, so 32 is too high. The far ones were not reached, but geography, not the lot, made them far: remote districts may always see fewer offers. I would compare far and bordering districts at the election before the campaign.

**Model answer (c):** Votes can change while the number of offers does not, because someone who is still paid may stop voting as told, or may now be paid by another party.

</details>

## Connections

- **Backward:** [5.1](05-01-measuring-corruption.md) says what the auditors' figure is worth, and [3.1](03-01-term-limits-and-accountability-tested.md) tests fear of voters without audits, through the [last term](../reference.md#term-limit-test). The estimand that opens this lesson is [1.1](01-01-what-an-empirical-political-economy-paper-claims.md)'s first step; the interview that costs nothing is [4.6](04-06-measuring-what-nobody-admits.md)'s [social-desirability bias](../reference.md#social-desirability-bias).
- **Forward:** [6.4](06-04-what-filtering-does-to-a-literature.md) shows what a [significance filter](../reference.md#significance-filter) does to estimates that sit, like several here, near two standard errors. [6.5](06-05-the-replication-and-pre-registration-turn.md) asks what a second study can and cannot settle.
- **Sideways:** [4.4](04-04-information-and-persuasion-experiments.md) pools trials that hand voters facts, and reads their [null](../reference.md#pooled-null) by its interval. Olken's treatment is the detection chance $p$ of [`institutions-and-development` 4.4](../../institutions-and-development/lessons/04-04-bureaucrats-selection-wages-and-the-honest-official.md), moved from 0.04 to 1 ([its evidence card](../../institutions-and-development/reference.md#audit-probability-evidence)). In the terms of [`political-institutions` 6.2](../../political-institutions/lessons/06-02-delegation-and-oversight.md), an audit lottery is a [police patrol and a scandal a fire alarm](../../political-institutions/reference.md#police-patrols-and-fire-alarms): somebody chose to pull the alarm.
