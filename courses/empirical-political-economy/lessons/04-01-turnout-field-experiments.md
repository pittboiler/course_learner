# Empirical Political Economy · Lesson 4.1: Turnout field experiments

> ⏱ ~15 min · Module 4: Voters, campaigns and persuasion · Builds on: [1.2](01-02-why-political-treatments-are-never-assigned.md), [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md), [3.8](../../econometrics/lessons/03-08-weak-instruments-and-late.md), [`political-economy` 1.2](../../political-economy/lessons/01-02-turnout-and-the-paradox-of-voting.md) · Unlocks: [4.2](04-02-sizing-and-clustering-an-experiment.md), [4.3](04-03-campaign-spending.md), [4.4](04-04-information-and-persuasion-experiments.md), [4.7](04-07-vote-buying-in-the-field.md)

## Why this matters

New Haven, Connecticut, autumn 1998. Canvassers knock at randomly chosen households and urge people to vote. Of the people they speak to, 59.0 percent vote; of everyone else in the study, 44.5 percent. A campaign would claim the gap, which the paper gives as 14.6 points. The experiment's own answer was 8.7, later corrected to 8.4. This lesson is about why the campaign's number is wrong, and whose turnout the smaller one describes.

## The idea

[1.2](01-02-why-political-treatments-are-never-assigned.md) asked [who chose the treatment](../reference.md#who-chose-the-treatment). Here, for once, nobody did: a random draw decided which registered voters to visit. But the draw only decides whose door is *knocked on*. Whether it opens is up to the voter, and people who open may be home more, or have moved less, and may vote more anyway.

So compare the two groups the draw made: everybody assigned a visit, reached or not, with everybody else. That difference is honest but diluted, because many doors stayed shut. Divide it by the share who were reached and the dilution is undone. [`econometrics` 3.6](../../econometrics/lessons/03-06-instrumental-variables.md) built that ratio and [3.8](../../econometrics/lessons/03-08-weak-instruments-and-late.md) said whose effect it is; a [get-out-the-vote experiment](../reference.md#get-out-the-vote-experiment) puts both to work. Turnout comes from public records, not from [asking people](../reference.md#overreported-turnout) ([1.3](01-03-measurement-before-identification.md)).

## The design

**Estimand.** Two. The **intent-to-treat effect** (ITT) is the change in turnout from being *assigned* a visit. The **complier effect** is the change from being *contacted*, among people who can be reached.

**Comparison.** Everyone assigned ($Z=1$) against everyone not assigned ($Z=0$), whether or not the door opened.

**Identifying assumption.** Assignment is random, it moves turnout only through contact, and nobody's turnout depends on who else was assigned. *In words:* a fair draw, the [exclusion restriction](../../econometrics/reference.md#exclusion-restriction), and [no interference](../../econometrics/reference.md#sutva). The last two can fail. In New Haven some people who were not reached got a leaflet or an extra mailing; the authors put the damage below 1 point even if each was worth three mailings. And housemates talk: in two experiments about 60 percent of a visit's effect passed to the other voter in the home (David Nickerson, 2008), a good reason to assign households, not people.

**Result.** Let $c$ be the [contact rate](../reference.md#contact-rate), the share of the assigned who were reached, and $\bar Y$ a group's turnout. Then

$$\tau_{\text{ITT}}=\bar Y_{Z=1}-\bar Y_{Z=0},\qquad \tau_c=\frac{\tau_{\text{ITT}}}{c}.$$

*In words:* the effect of contact was spread over everyone assigned; dividing by $c$ gathers it up again. This is the [Wald estimator](../../econometrics/reference.md#wald-estimator) in a simple case. Nobody in the control group is visited, so there are no always-takers. The [compliers](../../econometrics/reference.md#complier) are the reachable, so this [LATE](../../econometrics/reference.md#late) is the effect on the people actually contacted.

**Result (the tempting comparison).** Compare the contacted with the control group instead. Suppose reachable people vote $g$ more often than unreachable people when nobody visits. The contacted are all reachable, but a share $1-c$ of the control group is not. So [this comparison](../reference.md#contacted-versus-control-comparison) gives

$$\tau_c+(1-c)\,g .$$

*In words:* the effect, plus a gap in habits that no visit caused. It is right only if everyone can be reached, or if being reachable has nothing to do with voting.

**A placebo.** Give half the doors the voting message and half an unrelated one, then [compare openers with openers](../reference.md#placebo-contact-design). If nobody knows at the door which message is coming, the two sets of openers are alike and the unreached can be left out. In Denver in 2002, 47.7 percent of 283 people who heard the voting message voted, against 39.1 percent of 279 who heard about recycling: 8.6 points (standard error 4.1). Measured against a control group nobody approached, the same canvass gave an uninformative 17.7 (18.2), because only 5 percent of the assigned were reached (Nickerson, 2005). With a control group as large as the treated one and the same number of attempts, the placebo is more precise whenever $c<\tfrac12$.

**What would falsify it.** Turnout in *earlier* elections that differs by assignment. Control households that were visited after all. In a placebo design, contact rates that differ between the messages.

**Whom it is about.** Registered voters on a list, in one place and one election; for $\tau_c$, only those who can be reached. (Experiments on policy rather than on voters are in [`institutions-and-development` 5.6](../../institutions-and-development/lessons/05-06-the-aid-effectiveness-dispute.md).)

## The evidence

**A visit: New Haven, 1998.** Alan Gerber and Donald Green (*American Political Science Review*, 2000). *Compared:* 5,794 registered voters assigned a visit with 23,586 not assigned one. (Calls and mail were randomized too, so many in both groups got those.) *Assumption:* the draw was fair and only a conversation moves turnout. *Estimate:* 47.2 percent voted against 44.8. With 27.9 percent contacted, that is $2.43/0.279 = 8.7$ points (standard error 2.6) per person contacted, and 2.4 per person assigned.

*[Critique](../reference.md#imai-gerber-green-exchange).* Kosuke Imai (2005) showed that the assignments on file did not look like a random draw. The authors revised the data; he judged the revised assignments even less random. Matching voters on what was recorded about them ([`econometrics` 3.2](../../econometrics/lessons/03-02-selection-on-observables-propensity-score.md)) turned the effect of *phone calls* from about −5 points into a little more than +6 (3). *Reply.* Gerber and Green (2005) corrected the numbers and kept the conclusions: 8.4 points per person contacted for visits (2.6, from their later review), no gain from brief calls. Imai's gain, they argue, comes from errors of its own, and a repeat of the experiment reproduced both their result and his bias. Later, with 60,000 people assigned calls, matching missed the experimental answer: who can be reached by phone depends on things nobody had recorded (Kevin Arceneaux, Gerber and Green, 2006).

**[A letter](../reference.md#social-pressure-effect): Michigan, 2006.** Gerber, Green and Christopher Larimer (*American Political Science Review*, 2008) drew lots among 180,002 households, 344,084 people, before an August primary. Standard errors are clustered by household, the unit assigned.

| What was sent | Turnout (percent) | Effect (points) |
|---|---|---|
| nothing | 29.7 | |
| a reminder of civic duty | 31.5 | 1.8 |
| duty, and "you are being studied" | 32.2 | 2.6 |
| duty, and the household's own voting record | 34.5 | 4.9 |
| duty, own record and the neighbours' records | 37.8 | 8.1 |

Each effect has a standard error of 0.3 (effects were rounded separately). The last two letters promised an updated chart after the election. These are effects of being *sent* a letter. How many people read one is unknown, so there is no $c$ to divide by.

*Critique.* This was one quiet primary, among people who had voted in November 2004, with likely absentee and Democratic-primary voters left out. In Wisconsin's fiercely contested 2012 recall election the neighbours letter did less (Todd Rogers and co-authors, 2017): about 1 point, and 3 among people whose usual turnout was near 30 percent, according to a 2014 draft review by Gerber and Green. *Reply.* That is smaller, not opposite. A fair draw guarantees the comparison inside one election, not that the next will look the same.

**[Which method?](../reference.md#canvassing-effect-size)** A 2013 review by Green, Mary McGrath and Peter Aronow, as quoted in later articles, pools 71 canvassing experiments at 2.5 points per person *contacted* (95 percent interval from 1.8 to 3.3), ordinary mail at 0.16 per letter *sent* (0.08 to 0.25), and social-pressure mail at 2.85 (2.69 to 3.01). The units differ: at New Haven's contact rate, 2.5 is 0.7 per person assigned. Brief commercial calls do little; unhurried, trained callers did more in some experiments and not in others. In six European countries canvassing gives 0.78 per contact (−0.16 to 1.71), against 2.50 in the United States (1.77 to 3.22) (Yosef Bhatti and co-authors, 2019).

**[Does a close race bring people out?](../reference.md#closeness-and-turnout)** The [calculus of voting](../../political-economy/reference.md#calculus-of-voting) says turnout rises with the [chance of deciding the result](../../political-economy/reference.md#pivot-probability). Close races often do have higher turnout, but they also draw money, news and canvassers. Two designs hold the race fixed and change what people *know* about it.

- *A postcard.* Before the 2014 US governor elections, households were mailed either the closest or the least close recent poll. Turnout was 0.29 of a point higher with the close poll (0.25; 126,126 people; working-paper version). Nobody asked these voters what they believed. The paper's smaller 2010 experiment did: a close poll cut the margin people expected by 2.8 points, and turnout did not follow, though the 2013 draft could not rule out a gain of up to 2.7 points from a margin four points closer (Gerber, Mitchell Hoffman, John Morgan and Collin Raymond, 2020).
- *A published poll.* In Geneva, postal votes in Swiss referendums are counted day by day. A national poll one standard deviation closer brings 0.39 of a point more turnout the day after release (0.17), and about 1.2 over three days; the day before shows no clear difference (−0.07; 0.18) (Leonardo Bursztyn and co-authors, 2024).

**The crux.** When turnout rises in a close race, are voters reacting to their chance of deciding it, or to what parties, newspapers and neighbours do when a race is close?

**What would move it.** The beliefs of 2010 measured at the scale of 2014. Beliefs moved and turnout flat would embarrass the first reading; its defenders can reply that a poll shifts the expected margin, not the belief that one vote decides. Turnout that rises before parties and papers can react would embarrass the second. In Geneva it rose within a day, and parties' newspaper advertisements only after three; but across Swiss cantons, close polls raised turnout most where newspapers covered them.

## One gain, two heights

![Two charts of turnout against the share of people. In the control group, the reachable 30 percent vote at 51 percent and the unreachable 70 percent at 28.1, for a group average of 35.0. In the assigned group the reachable block rises to 56 and the unreachable block does not move, for an average of 36.5. Below, the extra votes are drawn twice: 30 percent wide and 5.0 tall, or 100 percent wide and 1.5 tall](assets/04-01-fig1.svg)

*Example 1's numbers. Area is votes: the same extra votes are 5.0 points on the reachable or 1.5 points on everyone. The control group's split is dashed because nobody can see it directly.*

## Worked examples

**Example 1 (clean): from assigned to contacted.** Invented Westrimund has 24,000 registered voters, one per household; half are assigned a visit. Canvassers reach 30 percent of those. Turnout is 36.5 percent among the assigned and 35.0 in the control group.

- *Assigned:* $36.5-35.0=1.5$ points. Standard error: $\sqrt{(0.365\times0.635+0.35\times0.65)/12000}$, or 0.62 points.
- *Contacted:* $1.5/0.30=5.0$ points; standard error $0.62/0.30=2.1$; 95 percent interval from 1.0 to 9.0.
- *The people nobody can point to.* The contacted voted at 56 percent, so without a visit they would have voted at $56-5=51$, far above the control group's 35. The unreached voted at $(36.5-0.30\times56)/0.70=28.1$. *Check:* $0.30\times51+0.70\times28.1=35.0$, the control group.

**Example 2 (hard): the memo that tidied up.** A campaign in invented Bramisol reports: "We dropped the people we never reached, since we could not have affected them. Of those we spoke to, 52 percent voted; in the control group, 42. Our visits are worth ten points." Its files add that 25 percent of the assigned were reached, and that the whole assigned group voted at 43 percent.

*Repair:* the ITT is $43-42=1$ point and the complier effect $1/0.25=4$.

*Where the other 6 come from:* unvisited, the reachable would have voted at $52-4=48$. The control group mixes them with the unreachable, whose rate $u$ solves $0.25\times48+0.75u=42$, so $u=40$ and $g=8$. The bias is $(1-0.25)\times8=6$. The same memo would credit 6 points to a visit that did nothing. The draw made the two *whole* groups alike; dropping the unreached from one of them undid it. (A simulation with 400,000 voters agrees.)

## Watch out

- **You might think** 8.7 points is what a campaign adds by canvassing a city, **but actually** it is the effect on people who opened the door; per person assigned it was 2.4.
- **You might think** a standard error of 0.3 makes the Michigan result dependable elsewhere, **but actually** it measures precision in that primary, not how the next election differs.
- **You might think** 0.29 (0.25) shows that closeness does not matter, **but actually** it bounds the effect of a postcard.

## One-liner

> Compare the groups the draw made, divide by the share reached, and say whose effect it is: the people who open the door were never a random sample.

## Problems

**P1 (🟢)** *(Formal.)* The phone bank. A campaign in invented Bramisol assigns 9,000 registered voters, one per household, to a phone call and 9,000 to nothing. Callers reach 60 percent of the first group. Turnout is 51.2 percent among those assigned a call and 48.5 percent in the control group.

(a) Compute the intent-to-treat effect and the complier effect, each with its standard error. (Take the contact rate as known.)

(b) In one sentence each, say whom the two numbers are about.

(c) Next time the campaign will call at more hours and reach 80 percent. A colleague forecasts $0.80$ times your complier effect for the new intent-to-treat effect. What must be true of the extra 20 percent? One sentence.

**P2 (🟡)** *(Formal.)* The recycling message. In invented Westrimund, 8,000 doors are assigned a message about voting and 8,000 a message about recycling. At each set of doors, 2,000 people open and hear the message. They vote at 56.0 percent (voting) and 51.5 percent (recycling).

(a) Estimate the effect of contact, with its standard error.

(b) The estimate ignores everyone who did not open. Why is that harmless here, when it ruined the memo in Example 2? Two sentences.

(c) Now suppose instead that the voting message does nothing, so that all 2,000 people who opened to it would vote at 51.5 percent. But those canvassers logged a contact only when the person seemed friendly: they logged 1,600 of the 2,000, and the 400 they left out vote at 41.5 percent. The recycling canvassers logged everybody. What effect does a comparison of *logged* contacts report?

(d) Which number in the campaign's files would have given (c) away?

**P3 (🔴)** *(Formal (a), (b) · Evaluative (c).)* A card and a front page. Use the lesson's two closeness estimates: the 2014 postcard, 0.29 of a point (0.25), and the Geneva poll, 0.39 of a point (0.17) on the first day and about 1.2 over the first three.

(a) Give the 95 percent interval of the postcard estimate.

(b) In the [calculus of voting](../../political-economy/reference.md#calculus-of-voting), write $PB$ for the expected benefit of voting: $P$ is the chance that your vote decides the result and $B$ what that is worth to you. Suppose $B$ is 500 dollars, and each extra dollar of $PB$ brings out another 2 percent of all voters (2 points of turnout). How far does turnout move if (i) people know the *true* $P$ and it rises from 1 in 5 million to 1 in 1 million; (ii) the $P$ people *believe in* rises by one in a thousand? (iii) What is the largest rise in believed $P$ that the interval in (a) allows?

(c) Are the two studies in conflict? 120 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) *Assigned:* $51.2-48.5=2.7$ points. Standard error:

$$\sqrt{\frac{0.512\times0.488+0.485\times0.515}{9000}}=0.0075,\ \text{or } 0.75 \text{ points.}$$

*Contacted:* $2.7/0.60=4.5$ points, standard error $0.75/0.60=1.2$ points.

(b) The 2.7 is about all the voters on the list who were assigned a call, whether or not they picked up. The 4.5 is about the 60 percent who can be reached by this phone bank.

(c) A call must move the newly reached people as much as it moved the people already reached, 4.5 points on average.

**Must hit, strict:**

- 2.7 and 4.5, with the division by 0.60.

- 4.5 is for people who can be reached, not for "voters".

- (c) names the *effect* on the newly reached, not their turnout.

**Accept:** standard errors of 0.74 to 0.75 and 1.2 to 1.25. In (b), "those contacted" for the reachable. In (c), "the same average effect among the harder to reach".

**Wrong turns:** multiplying by 0.60 instead of dividing. In (c), "the extra 20 percent must vote as often as the others": a difference in how often they vote does no harm, because the control group contains such people too.

---

**P2** *(Formal)*

(a) $56.0-51.5=4.5$ points. Standard error:

$$\sqrt{\frac{0.560\times0.440+0.515\times0.485}{2000}}=0.0158,\ \text{or } 1.6 \text{ points.}$$

(b) People open before they know which message is coming, so the openers in both groups are the same kind of person, and the same kind of person is dropped from both. In Example 2 the unreached were dropped from one group only.

(c) The 2,000 openers include $2000\times0.515=1030$ voters, and the 400 left out include $400\times0.415=166$. So the logged group votes at

$$\frac{1030-166}{1600}=\frac{864}{1600}=54.0\text{ percent,}$$

and the comparison reports $54.0-51.5=2.5$ points for a message that does nothing.

(d) The contact rates: $1600/8000=20$ percent for the voting message against $2000/8000=25$ percent for recycling.

**Must hit, strict:**

- (a) 4.5 points, with *no* division by the contact rate: everyone compared was contacted.

- (b) Opening does not depend on the message, and the same screening applies to both groups.

- (c) 54.0 percent and a spurious 2.5 points.

- (d) Unequal contact rates.

**Accept:** in (c), solving $0.8x+0.2\times41.5=51.5$ for $x=54.0$. In (d), "the number of logged contacts per message".

**Wrong turns:** dividing 4.5 by 0.25. In (d), "equal contact rates would have proved the design sound": they are what the design predicts, but two teams could log equally many people and still log different kinds.

---

**P3** *(Formal (a), (b) · Evaluative (c))*

(a) $0.29\pm1.96\times0.25$: from $-0.20$ to $0.78$ of a point.

(b) Turnout moves by $2\times500\times\Delta P=1000\,\Delta P$ points.

(i) $\Delta P=\frac{1}{1{,}000{,}000}-\frac{1}{5{,}000{,}000}=0.0000008$, so turnout moves by $0.0008$ of a point.

(ii) $\Delta P=0.001$, so turnout moves by $1.0$ point.

(iii) $0.78/1000=0.00078$: a rise of at most 0.78 in a thousand.

*In words:* under these assumptions, no turnout study could detect voters who respond to the true chance. A study can only detect a response to beliefs that are far too high.

**Must hit, strict (a), (b):**

- The interval, 0.0008 of a point, 1.0 point, and 0.78 in a thousand.

**Must hit, any verdict (c):**

- What differs: a private card that changes what one household knows, against a published poll that newspapers, parties and neighbours see too.

- The assumption the verdict turns on: that both measure the response of voters' own beliefs, or that the Geneva number also contains what others did with the poll.

- The size of the postcard's effect on beliefs was not measured, so a small effect on turnout may mean a small dose.

- What would settle it: beliefs measured in both, or a poll whose coverage is varied while its content is not.

**Accept:** "no clear conflict, because the interval in (a) contains 0.39", if the answer adds that it does not contain the three-day 1.2, or that the two studies' units differ (closest against least close poll; one standard deviation of closeness).

**Wrong turns:** "the postcard shows no effect": its interval reaches 0.78. "One is significant and the other is not, so they disagree": the difference between them has not been tested.

**Model answer (c), one of several:** Not necessarily. The postcard's interval, up to 0.78, holds Geneva's first day but not its three-day 1.2. The treatments also differ. A card tells one household something, and perhaps moved its beliefs little; a published poll tells everyone, and newspapers and parties react. If the Geneva number contains those reactions, both studies can be right: beliefs alone move few people, and a race that everyone treats as close moves more. To see a conflict is to hold that both measure voters' own response to the same change in belief. The strongest objection to my reading is that Geneva's voters responded within a day, before party advertising changed. Measured beliefs, or coverage varied with the poll fixed, would settle it.

</details>

## Flashback

**From Lesson [3.5](03-05-the-franchise-and-redistribution-testing-meltzer-richard.md) (The franchise and redistribution: testing Meltzer-Richard):** *(Formal (a) · Exegetical (b), (c).)* In each of two towns in **invented** Onvarine, seven adults earn 30, 16, 13, 9, 7, 5 and 4 before tax. In North all voted, but the three richest had three votes each, cast alike; a reform left everyone one. In South only the three richest voted, one vote each; a reform added the next two.

(a) Find the model's tax in each town, before and after. (It is $\frac{\rho-1}{2\rho-1}$ if $\rho>1$, otherwise 0; $\rho$ is the mean over the decisive voter's earnings.)

(b) An invented columnist: "The model says more voters, more redistribution. North gained no voters and its tax rose; South gained two and its tax did not. Wrong twice." Reply in two sentences.

(c) Suppose instead that a study, with no record of who voted, found South's tax rising as much as North's. What would that count against? Name two things to check first. 60 words or fewer.

<details>
<summary>Solution</summary>

(a) The mean is $84/7=12$ throughout.

| | Votes | Middle vote belongs to | $\rho$ | Tax |
|---|---|---|---|---|
| North, before | $9+4=13$ | 13 (the 7th vote) | $12/13$ | 0 |
| North, after | 7 | 9 (the 4th) | $4/3$ | $\frac{1/3}{5/3}=\frac15$ |
| South, before | 3 | 16 (the 2nd) | $3/4$ | 0 |
| South, after | 5 | 13 (the 3rd) | $12/13$ | 0 |

**Must hit, strict (a):**

- 0 to 1/5 in North; 0 and 0 in South.

**Must hit, strict (b):**

- What counts is the [decisive voter's](../reference.md#decisive-voter-not-median-citizen) earnings against the mean, not the number of voters.

- North's fall from 13 to 9, past 12; South's from 16 to 13, still above it.

**Must hit, strict (c):**

- The income account: with 13 still deciding, it predicts no tax.

- Who voted. If the two richest stayed home, 9 decides and the model says 1/5.

- Whether something else that helps the poor reached both towns at once.

**Accept:** in (c), "it favours the rival view, that policy follows the newcomers' organization", with the two checks.

**Wrong turns:** giving North 1/5 before the reform, which counts heads, not votes. Using the mean of South's voters, which gives 2/17 after the reform. In (b), "so the model is right": other accounts may fit too.

**Model answer (b):** The model asks how far the decisive voter stands below the mean of 12, not how many people vote. North's reform took that voter from 13 to 9 and South's only from 16 to 13, so it predicts exactly what happened.

**Model answer (c):** The income account, since South's decisive voter should still be above the mean. First I would check who voted: with the two richest at home, the model itself predicts 1/5. Then I would look for a change that reached both towns: equal rises suggest a common cause.

</details>

## Connections

- **Backward:** [1.2](01-02-why-political-treatments-are-never-assigned.md)'s question gets its cleanest answer here, a random draw, and returns one step later: nobody chose who was assigned, but the voter chose to open the door. The two effects are [`econometrics` 3.6](../../econometrics/lessons/03-06-instrumental-variables.md)'s reduced form and ratio, with [3.8](../../econometrics/lessons/03-08-weak-instruments-and-late.md)'s compliers made easy to picture.
- **Forward:** [4.2](04-02-sizing-and-clustering-an-experiment.md) asks how many voters such an experiment needs, and what assigning whole precincts costs. [4.3](04-03-campaign-spending.md) turns to money, which nobody hands out by lot. [4.4](04-04-information-and-persuasion-experiments.md) uses the same design to ask whether contact changes *whom* people vote for, and [4.7](04-07-vote-buying-in-the-field.md) takes it to vote-buying.
- **Sideways:** why anyone votes at all is [`political-economy` 1.2](../../political-economy/lessons/01-02-turnout-and-the-paradox-of-voting.md)'s [paradox of voting](../../political-economy/reference.md#paradox-of-voting); its letter $D$, the satisfaction of voting itself, is not a treatment. [`social-theory` 6.2](../../social-theory/lessons/06-02-rational-choice-sociology.md) reads the Michigan letters as evidence about norms. Field experiments on policy, and the same compliers, appear in [`institutions-and-development` 5.6](../../institutions-and-development/lessons/05-06-the-aid-effectiveness-dispute.md).
