# Empirical Political Economy · Lesson 4.3: Campaign spending

> ⏱ ~15 min · Module 4: Voters, campaigns and persuasion · Builds on: [1.2](01-02-why-political-treatments-are-never-assigned.md), [4.1](04-01-turnout-field-experiments.md), [`econometrics` 4.2](../../econometrics/lessons/04-02-first-differencing-random-effects.md), [`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md) · Unlocks: [4.4](04-04-information-and-persuasion-experiments.md), [4.5](04-05-media-and-persuasion.md)

## Why this matters

Take the US House races of 1972 to 1990 in which the same two candidates met more than once. Compare one race with another, and each extra 100,000 dollars a challenger spent goes with 2.7 more percentage points of the vote. Compare each pair only with itself, and the same 100,000 goes with 0.3. Same races, same money, a ninth of the effect. What did the second comparison take out, and what did it leave in?

## The idea

Nobody draws lots for campaign money. Donors give to strong candidates, who would do well without them: quality is an [omitted variable](../../econometrics/reference.md#omitted-variable-bias). And money answers the race. A close [contest](../../political-economy/reference.md#contest-success-function) draws spending from both sides, and each side answers the other, so the expected vote moves the money as well as the money the vote ([simultaneity](../../econometrics/reference.md#simultaneity)). [1.2](01-02-why-political-treatments-are-never-assigned.md) asked who chose the treatment, and what they knew. Here [the answer](../reference.md#campaign-spending-endogeneity) is donors and candidates who were watching the polls.

So compare a candidate with herself. When the same two people meet twice, who they are is the same both times. If she spent more the second time, did she do better the second time? This is [first differencing](../../econometrics/reference.md#first-differencing), from [`econometrics` 4.2](../../econometrics/lessons/04-02-first-differencing-random-effects.md), with a pairing as the unit. It removes everything fixed about the two candidates and their district. It does not remove what happened in between.

## The design

**Estimand.** The change in a candidate's vote share from one more unit of her own spending, *with the rival's spending held fixed*. What she gains once the rival has answered is [a different effect](../reference.md#rival-response-to-spending), with a different size (P2).

**Comparison.** The same two candidates at one meeting and at a later one: change in the vote against change in the money. This is the [repeat-challenger design](../reference.md#repeat-challenger-design).

**Identifying assumption.** Between the two meetings, whatever else changed the expected result did not also change the spending. *In words:* the extra money is not a sign that the race itself had changed.

**Result.** At meeting $t$ of pairing $i$ the candidate spends $s_{it}=a\,q_i+k\,x_{it}+v_{it}$ and wins the share $\beta s_{it}+q_i+x_{it}$ plus noise. Here $q$ is her fixed strength, and $x$ is news that moves the expected result, both in points of the vote; $a$ and $k$ say how money answers each. The rest, $v$, is spending for unrelated reasons. News and $v$ are fresh at each meeting, with variances $V_x$ and $V_v$, and the rival's spending does not change. The regression of the change in the vote on the change in spending gives

$$\beta+\frac{k\,V_x}{k^2V_x+V_v}.$$

*Why:* differencing cancels $q$ but leaves $\Delta x$, whose slope on $\Delta s=k\,\Delta x+\Delta v$ is $\dfrac{2kV_x}{2k^2V_x+2V_v}$. *In words:* the design takes out who the candidates are, not [what has happened to them since](../reference.md#spending-follows-news). If money ignores news ($k=0$), the answer is right. If money chases good news ($k>0$), it is too large; if money is rushed to trouble ($k<0$), too small. The cross-section makes this error too, and adds one about $q$.

**What would falsify it.** Changes in spending that line up with changes in *pre-campaign* polls or race ratings. Then the money followed the news.

**Whom it is about.** Pairs who meet again: mostly losers who thought it worth another try, against winners who stayed. In Levitt's data, about 15 percent of House races.

## The evidence

**[Rematches for the US House](../reference.md#repeat-challenger-design).** Steven Levitt, "Using Repeat Challengers to Estimate the Effect of Campaign Spending on Election Outcomes in the U.S. House" (1994). *Compared:* 299 pairs of candidates over their 633 races, 1972–1990. *Assumption:* candidates' quality and the district's leanings stayed as they were, apart from national swings. *Estimates* (standard errors), in percentage points of the two-party vote per 100,000 dollars at 1990 prices, rival's spending held fixed:

| | Race against race (first meetings, past vote controlled) | Same pair over time |
|---|---|---|
| Challenger's spending | 2.7 (0.3) | 0.30 (0.19) |
| Incumbent's spending | −0.2 (0.3) | 0.09 (0.13) |

The first column is [an old puzzle](../reference.md#incumbent-challenger-spending-asymmetry), reported by Gary Jacobson (1978) for the races of 1972 and 1974: challengers' money seems to win far more votes than incumbents'. The second column all but dissolves it. Its 95 percent intervals stop at 0.67 and 0.34; earlier estimates for challengers, put in the same units, ran from 1.6 to 4.2.

*Critique.* Rematches are unusual races. Spending may still answer news between meetings. And [differencing magnifies recording error](../reference.md#differencing-and-recording-error), which pulls an estimate toward zero (P3). *Reply.* Levitt's own: these races resemble other House races, and analysed the usual way they give the usual 2.7. A challenger who improved between meetings would also have raised more, so 0.30 is if anything too *high*. (Incumbents spend more when threatened, so their 0.09 would be too low.) And federal law makes campaigns itemize what they spend.

**[France and Britain](../reference.md#price-of-a-vote).** Yasmine Bekkouche, Julia Cagé and Edgard Dewitte, "The heterogeneous price of a vote" (2022; read in working paper). *Compared:* candidates by their share of all the money spent in their district, in French legislative elections from 1993 and UK general elections from 1997, both to 2017. *Assumption:* with the candidate and the party's fortunes that year held fixed, nothing else that moved votes also moved that share. *Estimates:* one more percentage point of the district's spending goes with 0.2 to 0.3 of a point of the vote. In logs of votes over abstentions, fixing the candidate shrinks the coefficient from 0.050 (0.001) to 0.019 (0.001) in France (12,882 candidacies) and from 0.023 (0.001) to 0.014 (0.001) in Britain (9,476). As with Levitt, much of the raw association is who the candidates are; unlike with Levitt, a clear part is left.

*Critique.* The authors make it themselves: popularity changes too. So they use an [instrument](../../econometrics/reference.md#instrumental-variable). A French law of 1995 banned donations from firms and other organizations, and candidates who had relied on them in 1993 lost ground in spending in 1997. That works only if the ban moved votes through money alone, and most of the banned money had gone to two big parties. *Reply.* A point of spending share lost this way cost 0.5 to 0.9 percent of the vote share (from 0.005 (0.003) to 0.009 (0.004); at most 1,517 candidates). Plain differences give about the same, so the authors conclude that candidates' fixed traits matter more than their changing ones. The instrument shows no clear link with earlier elections: −0.002 (0.005) for 1988–93, though that interval reaches 0.008.

**Three more designs, by name** (abstracts only). Alan Gerber (1998) instruments US Senate spending with such things as candidates' wealth, and finds the two sides' money about equally productive. Robert Erikson and Thomas Palfrey (2000) argue from a model that the confounding should fade in races expected to be close, so those are the ones to study. Eric Avis and co-authors (2022) use a jump in Brazil's mayoral [spending limits](../reference.md#spending-limits-evidence): stricter ones brought more candidates, less wealthy ones and fewer re-elections, with no clear short-run change in schools or health.

**Two neighbouring questions.** *What is access worth?* When a US senator leaves office, lobbyists who once worked for that senator lose 24 percent of their revenue (Jordi Blanes i Vidal, Mirko Draca and Christian Fons-Rosen, 2012; abstract only). That [prices a connection](../reference.md#price-of-a-connection), not a vote or a law, and it leaves open whether a [future industry job](../../political-economy/lessons/04-04-regulatory-capture.md) makes a regulator softer or tougher. *What may the law limit?* That is [`constitutional-law` 6.5](../../constitutional-law/lessons/06-05-money-in-politics-buckley-to-citizens-united.md)'s subject, most recently in [NRSC v. FEC](../../constitutional-law/reference.md#nrsc-v-fec) (June 2026), on party spending coordinated with candidates.

**The crux.** Once the two candidates are fixed, is the rest of the change in spending news about the race, or luck? And if it is news, does money chase success or run to trouble?

**What would move it.** Money that arrives, or stops, for reasons unrelated to the race: a source banned, a cap that changes at a population threshold. A large effect there would embarrass the reading that money hardly matters; its holders can reply that it describes only those who depended on that source. No effect, tightly estimated, would embarrass the other side, who can reply that a cap also changes who runs. The designs disagree about size. Levitt's and Gerber's both count against the claim that only challengers' money works.

## Picture

![Vote share against spending for three pairings of candidates. Each pairing has two dots joined by a short, gently rising segment. One dashed line through all six dots climbs about twice as steeply.](assets/04-03-fig1.svg)

Between pairings, the line shows who the candidates are; within a pairing, what the money did (Example 1's invented races).

## Worked examples

**Example 1 (clean): three rematches in Crestaval.** Three challengers from the invented Harebell party each meet their own Wicket incumbent twice. The incumbents' spending never changes. Spending is in units of 100,000.

| Pairing | First meeting: spending, vote | Second meeting | Change | Points per unit |
|---|---|---|---|---|
| A | 4, 32 | 8, 34 | +4, +2 | 0.5 |
| B | 10, 39 | 6, 37 | −4, −2 | 0.5 |
| C | 16, 47 | 20, 49 | +4, +2 | 0.5 |

- *Race against race:* the least-squares line through the three first meetings climbs $15/12=1.25$ points per unit; through all six, 1.08.
- *Pair against itself:* 0.5 in every row, and a regression with a dummy for each pairing returns the same 0.5.
- *Where the rest went:* take away 0.5 a unit, and the pairings stand at 30, 34 and 39 at *both* meetings. That is $q$. The stronger the challenger, the more she raised.

In B the money fell and the vote fell with it. That is money at work only if nothing else happened to B. Example 2 drops the assumption.

**Example 2 (hard): equal effects, unequal estimates.** In invented Cadumel a unit of spending is worth exactly 0.5 points to *either* side. News is fresh at each meeting, with variance 4, and counts as good when it favours the challenger. Each point of it brings half a unit more to the challenger, whose donors see a chance, and half a unit more from the incumbent, who is worried. Each side's spending also varies for unrelated reasons, with variance 2 at each meeting. Regress the change in the challenger's vote on *both* changes in spending, so that each is held fixed for the other.

1. *What spending says about news.* Both amounts move with the news alike, so only their sum matters. It moves $\tfrac12+\tfrac12=1$ for one with the news: covariance 4, variance $4+2+2=8$. (In changes, both double.) A unit from either side signals $4/8=0.5$ points of good news for the challenger.
2. *Challenger's money:* $0.5$ (the effect) $+\,0.5$ (the signal) $=1.0$.
3. *Incumbent's money:* it costs the challenger $0.5$ and signals $0.5$, so its coefficient is $0$.

One side's money seems to work twice as well as it does and the other's not at all, [yet the two are equal](../reference.md#incumbent-challenger-spending-asymmetry). The cross-section says the same, louder. Let fixed strength have variance 16 and draw money as news does: the signal is $20/24=0.83$, and the estimates are 1.33 and −0.33.

What gives Cadumel away is a poll from *before* the campaign: the change in either side's spending has a correlation of 0.58 with the change in the news. (In 40,000 simulated pairings the differenced estimates are 1.00 and 0.00.)

## Watch out

- **You might think** fixing the candidates must bring you closer to the truth, **but actually** it can take you further away. If the strong raise more and money is also rushed to trouble, the cross-section's two errors can cancel, and differencing removes only one of them.
- **You might think** 0.30 (0.19) shows that money does nothing, **but actually** its interval, −0.07 to 0.67, holds zero and also twice the estimate. What it rules out is 2.7.
- **You might think** the French effect can be ranked against the American, **but actually** one is per point of a district's total spending and the other per 100,000 dollars.
- **You might think** an effect with the rival held fixed says what a spending cap would do, **but actually** a cap changes both sides' money, and who runs.

## One-liner

> Comparing the same two candidates twice takes out who they are; it cannot take out what has happened to them since, and the donors heard that news too.

## Problems

**P1 (🟢)** *(Formal: read an estimate.)* Use the challenger's row of the US House table. All sums are in 1990 dollars, with the incumbent's spending held fixed.

(a) A challenger spends 500,000 dollars more. What does the same-pair estimate say that goes with, with its 95 percent interval? What did the race-against-race estimate say?

(b) According to the same-pair estimate, what does one point of the vote cost? Give the range that its 95 percent interval allows.

(c) In one sentence: what do the numbers in (a) rule out, and what do they not?

**P2 (🟡)** *(Formal: estimator algebra, then reading.)* In invented Crestaval, each unit Harebell spends adds 0.5 points to Harebell's share, and each unit Wicket spends takes 0.5 points off it. Wicket adds 0.6 units for every unit Harebell adds; the rest of Wicket's spending varies for unrelated reasons, and nothing else moves the vote.

(a) Harebell adds 5 units. What does it gain if Wicket holds still? If Wicket responds as usual?

(b) A study regresses the change in Harebell's share on the change in Harebell's spending *alone*, and finds 0.2. Is it wrong? (40 words or fewer.)

(c) A new cap cuts Harebell's spending by 2 units and Wicket's by 6. What happens to Harebell's share? What would you have said from the 0.2?

**P3 (🔴)** *(Formal (a), (b) · Evaluative (c).)* A critic writes: "Levitt's estimate is small only because spending records are noisy." Let a candidate's true spending vary around her own average with variance $W$, afresh at each meeting. Let each record carry an error with variance $u$, unrelated to everything else. Then differencing multiplies a true effect by $\dfrac{W}{W+u}$.

(a) Let $W=4$ and the true effect be 0.5. What does the design find, on average, if $u=2$? If $u=4$?

(b) How large must $u$ be, as a multiple of $W$, to turn a true 2.7 into 0.30?

(c) How much of the critic's sentence survives (b)? Name another of the lesson's criticisms that (b) does not touch, and evidence that would help to settle the matter. (100 words or fewer. Any verdict.)

<details>
<summary>Solutions</summary>

**P1** *(Formal: read an estimate)*

(a) That is 5 units of 100,000. *Same pair:* $5\times0.30=\mathbf{1.5}$ points, standard error $5\times0.19=0.95$. The interval is $1.5\pm1.96\times0.95$, from **−0.4 to 3.4**. *Race against race:* $5\times2.7=\mathbf{13.5}$ points.

(b) $100{,}000/0.30\approx\mathbf{333{,}000}$ dollars a point. The interval for 100,000 dollars runs from −0.07 to 0.67 points. At its upper end a point costs $100{,}000/0.67\approx149{,}000$ dollars. Going down, the price rises without limit as the effect reaches zero. So: **149,000 dollars or more, with no upper bound**.

(c) They rule out a gain anywhere near 13.5 points; they do not rule out no gain at all, or one of 3 points.

**Must hit, strict:**

- 1.5 with its interval, against 13.5.

- 333,000 dollars, and a price with a floor but no ceiling.

- The interval excludes the race-against-race figure and includes zero.

**Accept:** "at least about 150,000 dollars, possibly infinite". For (c), any effect inside the interval as the example of what is not ruled out.

**Wrong turns:** Multiplying the estimate by 5 but not its standard error. Turning the interval's ends into two prices and reporting "from 149,000 to a negative number": a price per point means nothing once the effect may be zero. "No effect was found, so money does nothing."

---

**P2** *(Formal: estimator algebra, then reading)*

(a) *Wicket holds still:* $0.5\times5=\mathbf{2.5}$ points. *Wicket responds:* it adds $0.6\times5=3$ units, which take off $0.5\times3=1.5$, leaving $\mathbf{1.0}$.

(b) Not wrong: it answers another question. Per unit, $1.0/5=0.2$ is what Harebell gains *after Wicket has answered* ($0.5-0.5\times0.6$). It is not the effect with Wicket's spending held fixed, which is 0.5.

(c) $0.5\times(-2)-0.5\times(-6)=-1+3=\mathbf{+2.0}$ points. From the 0.2 you would have said $0.2\times(-2)=-0.4$: the wrong sign.

**Must hit, strict:**

- 2.5, 1.0, +2.0 and −0.4.

- In (b): 0.2 is a correct estimate of the gain once the rival responds, and not the lesson's estimand.

- In (c): the 0.2 has Wicket's usual response built in, and the cap breaks it. Here Wicket falls by 6, not by $0.6\times2=1.2$.

**Accept:** in (b), "biased", if the answer says biased *for the effect with the rival held fixed*, by $-0.5\times0.6=-0.3$ ([omitted-variable bias](../../econometrics/reference.md#omitted-variable-bias)).

**Wrong turns:** Calling 0.2 simply "biased", without saying for what. Using 0.2 in (c). Reading +2.0 as a case for the cap: the problem says what happens to one party's share, not whether that is good.

---

**P3** *(Formal (a), (b) · Evaluative (c))*

(a) $u=2$: $0.5\times\frac46=\mathbf{0.33}$. $u=4$: $0.5\times\frac48=\mathbf{0.25}$.

*Why the factor:* recorded changes have variance $2W+2u$, of which only $2W$ is real, and $2W/(2W+2u)=W/(W+u)$.

(b) $0.30/2.7=\frac19$, so $W+u=9W$ and $\mathbf{u=8W}$. The error would need eight times the variance of the real changes.

**Must hit, strict (a), (b):**

- 0.33 and 0.25; $u=8W$.

- The error is compared with how much spending varies *for the same candidate*, not across candidates.

**Must hit, any verdict (c):**

- Use (b): recording error shrinks the estimate, but to explain all of the fall it would have to swamp the real changes.

- Name a criticism that (b) does not touch: rematches may be unusual races, or spending may follow news.

- Say what evidence would tell: a second source on the same spending, such as an audit or broadcasters' receipts, to measure $u$; polls taken before the campaign; or money that moved for unrelated reasons.

**Also accept:** that the noise also shrinks the race-against-race estimate, though by less, so the true effect might be above 2.7 and $u$ above $8W$. That "error" could include money honestly recorded that never reached a voter, such as rent or fund-raising costs; that is a stronger form of the criticism, and an audit of what the money bought would test it.

**Wrong turns:** "Differencing makes noise worse, so the estimate is worthless": (b) says how much worse it would have to be. Offering "spending follows news" as a reason why 0.30 is too *small* without saying which way the money ran: if donors back rising challengers, it makes 0.30 too large.

**Model answer (c), one of several:** Half survives. Error does pull 0.30 down, but not from 2.7: recorded *changes* in itemized spending would have to be nearly all noise. A true effect of 0.5 or 0.6 is possible, and also lies inside Levitt's interval. The news criticism is untouched, though it cuts the other way if donors back rising challengers. I would want broadcasters' receipts, to measure $u$, and polls from before each campaign. If changes in spending track those polls, I trust 0.30 less, whatever the records are worth.

</details>

## Flashback

**From Lesson [4.1](04-01-turnout-field-experiments.md) (Turnout field experiments):** *(Formal (a), (c) · Exegetical (b).)* In **invented** Quilvorin every home has two registered voters. A lot drew half the homes for a visit; a second lot named one voter in each of those. Canvassers asked only for the named voter, and spoke to them in 50 percent of the homes. Turnout (ignore sampling error):

| | Percent |
|---|---|
| Homes not drawn, both voters | 37.0 |
| Homes drawn, named voter | 40.5 |
| Homes drawn, housemate | 38.5 |

An invented memo: "Forget the homes not drawn. We compare each named voter with the housemate. A lot chose between two people under one roof: nothing could be fairer."

(a) Per named voter contacted, what effect does the memo's comparison give, and what effect do the homes not drawn give?

(b) What does the second lot guarantee, and what does it not? Two sentences.

(c) Counting both voters, how many extra votes do 100 conversations bring? What must hold in visited homes where nobody was spoken to? One line each.

<details>
<summary>Solution</summary>

(a) *Memo:* $40.5-38.5=2.0$ points per voter named, so $2.0/0.50=\mathbf{4.0}$ per voter contacted. *Homes not drawn:* $40.5-37.0=3.5$, so $3.5/0.50=\mathbf{7.0}$.

*The missing 3.* Housemates gained $38.5-37.0=1.5$ points, or $1.5/0.50=3.0$ per conversation. The memo subtracts that gain: $7.0-3.0=4.0$.

(c) $7+3=\mathbf{10}$ votes per 100 conversations.

**Must hit, strict (a), (c):**

- 4.0 and 7.0, each divided by the [contact rate](../reference.md#contact-rate); 10.

- In those homes the visit changed nobody's turnout: no leaflet, no knock that reminded anyone (the exclusion restriction).

**Must hit, strict (b):**

- It guarantees that named voters and housemates were alike on average *before* the visit.

- It does not guarantee that the visit left housemates alone. [No interference](../../econometrics/reference.md#sutva) fails, and since housemates moved the same way, the memo's figure is too small.

**Accept:** in (b), "spillover" or "a contaminated control group".

**Wrong turns:** "The named voters were a different kind of person": a lot named them. Dividing by 0.25, because one in four of the voters in these homes was spoken to: 3.5 is a gain per *named* voter, and half of those were reached. Calling the memo's method cautious in general: had housemates stayed home because the other went, its figure would be too *large*.

**Model answer (b):** The lot makes the two voters alike, on average, before anyone knocks. It cannot stop them from talking afterwards, so the housemate is partly treated, and the comparison counts only what the visit did to one voter beyond what it did to the other.

</details>

## Connections

- **Backward:** [1.2](01-02-why-political-treatments-are-never-assigned.md) could sign the bias in an incumbent's spending only by saying who supplies the money and why. Here $k$ is that sentence as a number. [4.1](04-01-turnout-field-experiments.md) had no such trouble, because a lottery decided who was visited.
- **Forward:** [4.4](04-04-information-and-persuasion-experiments.md) and [4.5](04-05-media-and-persuasion.md) turn from what is spent to what it buys: contact, information and airtime. [5.4](05-04-does-income-cause-democracy-the-panel-argument.md) puts the same question to whole countries: what is left once each is compared only with itself?
- **Sideways:** the estimator is [`econometrics` 4.2](../../econometrics/lessons/04-02-first-differencing-random-effects.md)'s, which also warns that differencing amplifies measurement error. [`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md) models rivals who spend against each other: in its [lopsided contests](../../political-economy/reference.md#asymmetric-contests) both sides spend less than in an even one, which is one reason why money tracks closeness. That course's [4.4](../../political-economy/lessons/04-04-regulatory-capture.md) asks which way the revolving door turns a regulator; the 24 percent here prices the door and does not answer.
