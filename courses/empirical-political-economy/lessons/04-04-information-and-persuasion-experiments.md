# Empirical Political Economy · Lesson 4.4: Information and persuasion experiments

> ⏱ ~15 min · Module 4: Voters, campaigns and persuasion · Builds on: [4.1](04-01-turnout-field-experiments.md), [4.2](04-02-sizing-and-clustering-an-experiment.md), [`political-economy` 1.4](../../political-economy/lessons/01-04-persuasion-and-the-media.md), [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md) · Unlocks: [4.5](04-05-media-and-persuasion.md), [4.6](04-06-measuring-what-nobody-admits.md), [5.2](05-02-audits-transparency-and-electoral-punishment.md), [6.4](06-04-what-filtering-does-to-a-literature.md), [6.5](06-05-the-replication-and-pre-registration-turn.md)

## Why this matters

Research teams working in six countries agreed on one kind of treatment, the same outcomes and one analysis before anyone had results. The treatment: tell voters how their incumbent has performed. Good news moved the incumbent's vote by 0.6 of a point. Bad news moved it by 0.4, in the *same* direction. Neither can be told from zero. Has anything been learned? Yes, but only if you know how to read a zero.

## The idea

Donors and civic groups spend money on a hope: give voters the facts about their politicians, and votes will follow. [4.1](04-01-turnout-field-experiments.md) let chance decide who gets a visit. An [information experiment](../reference.md#information-experiment) lets chance decide who gets a *fact*.

Two things make the answer hard to read. First, one fact can push people in opposite directions. A score of five out of ten pleases a voter who expected three and disappoints one who expected seven. Average the two and nothing seems to have happened.

Second, one experiment is usually too small. By [4.2](04-02-sizing-and-clustering-an-experiment.md)'s rule, a trial with a standard error of 2.5 points cannot reliably see an effect below 7. Its "no effect" is close to silence. Put several such trials together and the silence becomes a finding: not "zero", but "no more than this".

## The design

**Estimand.** The average effect, on voting for the incumbent, of being *given* a fact about performance. It is taken separately for people to whom the fact is [good news](../reference.md#good-news-bad-news-relative-to-priors), better than they expected, and bad news, worse. "Given", not "read" or "believed": this is an intent-to-treat effect. (In [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md) a bad record costs votes as [punishment or as a sign of a bad type](../../political-economy/reference.md#sanctioning-and-selection). These trials do not say which.)

**Comparison.** Voters assigned the fact against voters assigned none, within the same randomization block.

**Identifying assumption.** Assignment is random, only the information differs between the two groups, and it does not leak from one to the other. *In words:* a leaflet passed over the fence treats the neighbour too, and the difference shrinks.

**Why the sign depends on beliefs.** Let $\mu$ be a voter's best guess about performance and $x$ the score she is told. If her uncertainty and the score's error are both bell-shaped, [updating](../../political-economy/reference.md#bayesian-persuasion) moves her guess to

$$\mu + w\,(x-\mu),\qquad 0<w<1,$$

where $w$ is larger the less sure she was. *In words:* what counts is the news relative to what she expected, times how open she was to it. (In [`political-economy` 1.4](../../political-economy/lessons/01-04-persuasion-and-the-media.md) $\mu$ was a probability, and "persuasion" meant choosing which evidence to show. Here $\mu$ is a mean, and persuasion is a change in votes.)

**Result.** Let $K$ independent trials report estimates $\hat\beta_k$ with standard errors $s_k$. [Inverse-variance pooling](../reference.md#inverse-variance-pooling) gives

$$\hat\beta=\frac{\sum_k \hat\beta_k/s_k^2}{\sum_k 1/s_k^2},\qquad \text{s.e.}(\hat\beta)=\frac{1}{\sqrt{\sum_k 1/s_k^2}} .$$

*In words:* precise trials count for more, and together they see what none could see alone. If the effect is the same everywhere, no other weighting is more precise. If it differs, this average leans toward wherever the precise trials happened to be; counting every trial equally is noisier but answers a cleaner question, the average over places.

**How to read it.** Report a [pooled null](../reference.md#pooled-null) by its [interval](../../prob-stat-refresher/reference.md#confidence-interval): the effects it rules out, and those it leaves in.

**What coordination adds.** More than size. A set of [coordinated trials](../reference.md#coordinated-trials) has one kind of treatment and the same outcomes everywhere, fixed in advance, and a promise to publish every result, so the pool is not a pool of the successes. ([6.4](06-04-what-filtering-does-to-a-literature.md) shows what selection does; [6.5](06-05-the-replication-and-pre-registration-turn.md) takes up registering a plan.)

**What would falsify it.** Treated and control voters who already differed. Control voters who heard the news. Or treated voters who, asked later, cannot say what they were told: then the trial tested the delivery, not the fact.

**Whom it is about.** Voters in these places, given this kind of message, in this way, this close to an election.

## The evidence

**Six coordinated trials.** Thad Dunning and coauthors ("Voter information campaigns and political accountability", *Science Advances*, 2019). *Compared:* voters given nonpartisan facts about the incumbent's record, privately, by flyer, text message or video, within two months of the vote, against voters given none. *Where:* Benin, Brazil, Burkina Faso, Mexico and Uganda (two trials); a seventh, in India, could not be carried out. *Sample:* 24,007 voters in 1,330 blocks; each trial counts equally. News was sorted by the voter's own prior in five trials; the Mexican one, with no baseline survey, split at the median score. *Assumption:* the one above.

*Reported votes for the incumbent*, in percentage points: good news 0.62 (95 percent interval from −1.95 to 3.19); bad news 0.36 (−2.80 to 3.51). *Turnout:* no detectable effect (p = 0.87 and 0.19). By the authors' own after-the-fact simulation, the pool would have detected effects of about 5 points on vote choice and 4 on turnout four times in five.

*Critique.* The treatment is weak: on average it did not detectably change what voters thought of the politicians' honesty and effort. If the chain broke there, before the vote, the result says little about newspapers, courts or public audits ([5.2](05-02-audits-transparency-and-electoral-punishment.md)). *Reply.* It resembles what civic groups and donors in fact pay for, so its failure is news about that. The authors leave open that public delivery or a larger scale would work: three trials also had a public arm, and pooled those show a good-news effect, driven by one study.

*One of the six, measured differently.* The Mexican team (Eric Arias and coauthors, "Priors Rule", *Journal of the European Economic Association*, 2022) also read its trial in official returns, not a survey. There, leaflets reporting audits of how mayors had spent public money *raised* the incumbent party's share by 2.0 points (0.4; 675 precincts, 2015; authors' version): more where voters had been less sure, less where the audit was worse than they had expected. Average beliefs did not detectably move; the authors suggest that voters became surer. As above, news counts relative to the prior.

**One advertisement, asked at once.** Luke Hewitt and coauthors (*American Political Science Review*, 2024). *Compared:* people randomly shown a campaign's advertisement against people shown a public service video, in 146 online survey experiments (617 advertisements, 51 campaign organizations, all on one side of US politics, over 500,000 respondents). *Assumption:* the groups differ only in the video. *Vote choice*, in points: 2.27 (1.60 to 2.94) in 2018; 1.18 (0.86 to 1.51) for lower offices in 2020; 0.85 (0.69 to 1.00) for president in 2020. All the testing firm's experiments of this kind are in, so nothing was filtered. *Critique.* Votes are asked about in the same survey, with no reply from the other side; the authors themselves expect much smaller effects in the field. *Reply.* That makes it an upper end, and useful as one: there is a persuasive effect to be eroded. (A separate series in 2016 puts one advertisement at 0.7 of a point (0.7), which cannot be told from zero: Coppock, Hill and Vavreck, *Science Advances*, 2020.)

**Contact in the field.** Joshua Kalla and David Broockman (*APSR*, 2018) put the average effect of campaign contact and advertising on candidate choice in US general elections at [zero](../reference.md#minimal-persuasion-finding), over 40 field experiments and then nine of their own. (Abstract only, so no interval.) They find effects in two rare cases: a candidate with unusually unpopular positions and a campaign that invests unusually heavily in finding persuadable voters; and contact long before the election, measured at once, which then [decays](../reference.md#persuasion-decay). The finding does not cover turnout, primaries, ballot measures or views on issues. One ten-minute doorstep conversation in South Florida moved attitudes toward transgender people for at least three months (Broockman and Kalla, *Science*, 2016).

**Does information raise turnout?** [`political-economy` 1.3](../../political-economy/lessons/01-03-rational-ignorance-and-the-swing-voters-curse.md) left us a question: do real voters reason as in the [swing voter's curse](../../political-economy/reference.md#swing-voters-curse), where the uninformed abstain so that others can decide? If so, informing them should [raise turnout](../reference.md#information-and-turnout). The six trials detect no change. In an earlier Mexican experiment, news of corruption *lowered* turnout, along with support for incumbent and challenger alike (Alberto Chong and coauthors, *Journal of Politics*, 2015). These studies test whether information raises turnout, not why people abstain. The question stays mostly open.

**The crux.** Is the average near zero because voters do not respond to such facts, or because this delivery never moved their beliefs?

**What would move it.** Trials that first show a change in beliefs and then look for votes. If beliefs move and votes do not, "weak delivery" is in trouble; its defenders can reply that one belief is a small part of a vote. And the same facts delivered publicly, at scale, in several places at once. If votes then move, "voters do not respond" is in trouble; its defenders can reply that a public campaign also changes what newspapers and politicians do.

## Picture

![Forest plot of six invented trials with wide intervals that all include zero, and below them a pooled diamond at 0.60 with an interval from minus 0.4 to 1.6; the areas outside that interval are shaded as ruled out](assets/04-04-fig1.svg)

Each trial alone says almost nothing; the pool leaves only the unshaded strip (invented data, from Example 1).

## Worked examples

**Example 1 (clean): six towns, one leaflet.** Fostrimel and five other **invented** towns run the same trial. Effects on the incumbent's vote, in points:

| Town | Fostrimel | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Estimate | 1.5 | −0.5 | 1.0 | 2.0 | −2.0 | 1.0 |
| Standard error | 1 | 1 | 1 | 2 | 2 | 2 |
| Weight $1/s_k^2$ | 1 | 1 | 1 | ¼ | ¼ | ¼ |

*Pool.* The weights sum to $3.75$. The weighted estimates sum to $1.5-0.5+1.0+\tfrac14(2.0-2.0+1.0)=2.25$. So

$$\hat\beta=\frac{2.25}{3.75}=0.60,\qquad \text{s.e.}=\frac{1}{\sqrt{3.75}}=0.52,$$

with a 95 percent interval from −0.4 to 1.6.

*Do the towns agree?* Square each town's distance from 0.60 in units of its own standard error, and add: 4.4. If all six shared one effect, the sum would average 5, the number of towns minus one. They agree as well as chance allows.

*Read it.* No town is significant alone. Together they rule out gains above 1.6 points and losses above 0.4. "It does nothing" is not established: 1 point is well inside. The pool could [reliably detect](../reference.md#minimum-detectable-effect) $2.8/\sqrt{3.75}\approx1.45$ points; the best single town, only 2.8.

*Another choice.* Counting the towns equally, as the six real trials did, gives 0.50 (0.65).

**Example 2 (hard): a zero made of two reactions.** In Callorund (invented) an audit gives every incumbent 5 out of 10, and each point of opinion is worth 4 points of the vote. *Doubters* expected 3, *admirers* 7. Both weigh the news one half.

- Doubters move to $3+\tfrac12(5-3)=4$: **+4** points for the incumbent.
- Admirers move to $7+\tfrac12(5-7)=6$: **−4** points.

With half of each, the average effect is **0**, although every voter reacted. With 70 percent doubters it is $0.7(4)+0.3(-4)=+1.6$; with 30 percent, −1.6. Same audit, same voters' psychology, opposite headlines. An admirer who was surer of her view ($w=\tfrac14$) moves only to 6.5, or −2 points.

So a null average can hide opposite effects, and the split by news relative to priors must be planned beforehand, or it becomes a search for whichever subgroup worked.

*Where it strains.* It is tempting to explain the six real trials this way. But they planned the split, and both halves sit near zero. Read the intervals: opposite effects of 4 points, as in Callorund, are ruled out there. Opposite effects of 2 points are not.

## Watch out

- **You might think** a pooled null shows that information does not matter, **but actually** it leaves in everything inside its interval: here, up to about 3 points either way.
- **You might think** a pool that could reliably detect 5 points rules out only effects above 5, **but actually** the 5 says what it would seldom *miss*. What it rules out is read from the interval: good news worth more than 3.2.
- **You might think** good news is whatever praises the incumbent, **but actually** a poor score is good news to someone who expected a worse one.

## One-liner

> Pool the trials, then read the interval and not the word "null": it says which effects are ruled out, for this message, delivered this way, to voters who already believed something.

## Problems

**P1 (🟢)** *(Formal: read the estimate.)* The six coordinated trials report, for votes for the incumbent, good news 0.62 points (95 percent interval from −1.95 to 3.19) and bad news 0.36 points (−2.80 to 3.51).

(a) Recover the two standard errors.

(b) What do the intervals say about each claim? One line each.

- (i) "Telling voters about performance has no effect on their votes."
- (ii) "Good news is worth 5 points to an incumbent."
- (iii) "Bad news costs an incumbent 2 points."

**P2 (🟡)** *(Formal (a), (b): estimator algebra · Exegetical (c): diagnose.)* Six civic groups each test the same leaflet, each in its own town and independently, each with a standard error of 2.5 points. In truth the leaflet does nothing anywhere. One group issues this **invented** press release:

> "Our leaflet moves votes. In a randomized trial it raised the incumbent's share by 5.4 percentage points, a result significant at the 5 percent level. We call on election authorities to send it to every household."

(a) What was the chance that at least one of the six would get a significant result, in either direction? How large must any such result be, at least?

(b) Pool the six trials. Find the standard error and the smallest effect the pool can reliably detect (2.8 standard errors), and compare it with a single trial's.

(c) The release reports its own trial correctly. Name two things that a coordinated version would have supplied and this release lacks, and say what each would have prevented. 80 words or fewer.

**P3 (🔴)** *(Formal (a), (b): estimator algebra · Evaluative (c): find the crux.)* An **invented** advertisement adds 1.2 points to a candidate's vote when people are asked at once. Suppose the effect halves every week.

(a) What is left after three weeks? How many voters per arm would an experiment need to detect that reliably, if voters are assigned one by one and the baseline vote is 50 percent? Use $\text{MDE}\approx2.8\sqrt{2p(1-p)/n}$, with $n$ voters per arm.

(b) A large field experiment has 20,000 voters per arm. What can it reliably detect? What can forty of them detect, pooled?

(c) One reviewer writes "advertisements persuade"; another, "campaign contact has no detectable effect by election day". Do the findings conflict? In 120 words or fewer, say what decay alone could account for, name two *other* differences between the two kinds of study, and give one observation that would tell decay apart from them.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) A 95 percent interval is $2\times1.96=3.92$ standard errors wide.

*Good news:* $(3.19+1.95)/3.92=5.14/3.92=$ **1.31** points.

*Bad news:* $(3.51+2.80)/3.92=6.31/3.92=$ **1.61** points.

(b) (i) **Not shown.** Zero is inside both intervals, but so are gains of 3 points and losses of nearly 2.

(ii) **Ruled out**, at the 95 percent level: 5 lies above 3.19, more than three standard errors from the estimate.

(iii) **Not ruled out:** −2 lies inside the interval, whose lower end is −2.80.

**Must hit, strict:**

- Width divided by 3.92, in both cases.

- Each claim compared with the *end of the interval*, not with the estimate or with zero.

**Accept:** "consistent with zero" for (i), if it adds that other values are consistent too. In (iii), "the estimate is positive, so there is no sign of a cost", if it adds that a cost of 2 is still allowed.

**Wrong turns:** "Insignificant, so (i) is true." Dividing the width by 1.96. Rejecting (iii) because the estimate has the wrong sign: the estimate is one point in the interval. Reading 5 as ruled out *because* the pool could detect 5: that figure says what it would probably have found, and the interval says what it excludes.

---

**P2** *(Formal (a), (b) · Exegetical (c))*

(a) Each trial of a useless leaflet has a 5 percent chance of a significant result, so

$$1-0.95^6=0.26 .$$

To be significant, an estimate must lie at least $1.96\times2.5=$ **4.9 points** from zero.

(b) Six equal weights $1/2.5^2$ give $\text{s.e.}=2.5/\sqrt6=$ **1.02 points**. The pool reliably detects $2.8\times1.02\approx$ **2.9 points**. A single trial reliably detects only $2.8\times2.5=$ **7 points**.

**Must hit, strict (a), (b):**

- The complement: one minus the chance that all six are insignificant.

- The threshold in points (4.9), and that it is the *least* a significant result can be.

- Division by $\sqrt6$, not by 6.

**Must hit, strict (c):**

- **All six results, promised in advance whatever they showed.** This prevents the one lucky trial from standing for the six.

- **One treatment, one outcome and one analysis, fixed before the results.** This prevents a group from choosing, afterwards, the outcome or subgroup that happened to work, and makes the six comparable enough to pool.

**Accept:** in (c), "a pooled estimate with its interval", as a third point or in place of the second, if the answer says that it prevents one noisy number from being read as the effect. In (a), 0.265 or "about one in four".

**Wrong turns:** "The numbers must be wrong", or "the group cheated": the trial is reported correctly, and one such result among six is unremarkable. What fails is the step from that trial to "our leaflet moves votes". Naming "more voters" alone: size does not cure selection. Multiplying $6\times0.05=0.30$: close, but it counts double successes twice.

**Model answer (c):** A coordinated version would have bound all six groups to publish, so the release would sit beside five results near zero. Had those averaged zero, the pool would read 0.9 (1.02). It would also have fixed the leaflet, the outcome and the analysis beforehand, so nobody could pick the measure that worked. A significant result from one of six small trials is what a useless leaflet produces about one time in four.

---

**P3** *(Formal (a), (b) · Evaluative (c))*

(a) Three halvings: $1.2\times\left(\tfrac12\right)^3=$ **0.15 points**, or 0.0015 as a share. Solve $0.0015=2.8\sqrt{2(0.25)/n}$:

$$n=0.5\left(\frac{2.8}{0.0015}\right)^2\approx 1{,}742{,}000 \text{ voters per arm.}$$

(b) One experiment: $2.8\sqrt{0.5/20{,}000}=2.8\times0.005=$ **1.4 points**. That is more than the advertisement adds even on the first day.

Forty, pooled: the standard error falls by $\sqrt{40}$, so $1.4/\sqrt{40}=$ **0.22 points**. That is still more than the 0.15 left after three weeks.

**Must hit, strict (a), (b):**

- Eight as the divisor in (a), and 0.15 *points* converted to 0.0015 before solving.

- $\sqrt{40}$ in (b), and the comparison with 0.15.

**Must hit, any verdict (c):**

- What decay alone could do, *under the assumed rate*: shrink 1.2 to 0.15, which even forty large field experiments would miss.

- Two other differences. Any two of: the other side replies in a campaign and not in a survey; a video watched to the end against a leaflet in the bin; a message by video against one by visit or mail; people who take online surveys against voters on a list; a stated intention against a vote cast.

- One observation that separates them, with what each side would expect to see.

**Accept:** either verdict. "No conflict: they estimate different quantities, one on the day and one at the vote." Or "a conflict remains, if the effect turns out not to decay". Re-interviewing a random part of the sample at each date is better than chasing the same people, since those who answer again may differ.

**Wrong turns:** Treating "no detectable effect" as zero and then calling the first study wrong. Treating decay as established: the halving is this problem's assumption. Proposing a larger survey experiment, which measures the first day more precisely and says nothing about the third week.

**Model answer (c), one of several:** They need not conflict, because they measure at different times. At this rate of decay, 1.2 points becomes 0.15, below what even forty large field experiments could see. But decay is not the only candidate. In a campaign the other side answers, and a leaflet may never be read, while a survey shows the whole video. To separate them, draw random subsets of the survey's viewers and ask one after a week and another after three, where no rival advertisement is running. If the gap to the control group fades, decay is at work. If it holds, look to the rival's replies or to attention.

</details>

## Flashback

**From Lesson [4.2](04-02-sizing-and-clustering-an-experiment.md) (Sizing and clustering an experiment):** *(Formal (a), (b) · Exegetical (c).)* In **invented** Silvarune, 200 villages of 76 voters were paired on past turnout; in each pair a coin sent one a loudspeaker van on polling day. Turnout was 2.4 points higher with the van. Three clerks give it three standard errors, in points:

| Voters taken as independent | Villages, pairs ignored | Villages, pairs used |
|---|---|---|
| 0.8 | 1.6 | 1.0 |

(a) Find $\rho$, and the share $R^2$ of the variation between villages that past turnout explains.

(b) How many pairs would reliably detect 1.4 points? Without pairing, how many villages per arm?

(c) The director: "Print 1.6, to be cautious. Anyway, 2.4 is less than we could reliably detect, so it does not count." Answer both sentences in 80 words or fewer.

<details>
<summary>Solution</summary>

(a) Variances go with the *squares* of standard errors. *Pairs ignored:* $(1.6/0.8)^2=4=1+75\rho$, so $\rho=0.04$.

*Pairs used:* $(1.0/0.8)^2=1.5625=0.96+3.04\,(1-R^2)$, so $1-R^2=0.198$ and $R^2\approx0.80$.

(b) This takes a standard error of $1.4/2.8=0.5$. *Paired:* half of 1.0, so four times the pairs: **400**. *Unpaired:* $(1.6/0.5)^2=10.24$ times the 100 villages per arm: **1,024**.

**Must hit, strict (a), (b):**

- 0.04 and about 0.80; 400 pairs; 1,024 villages per arm.

**Must hit, strict (c):**

- The coin was tossed inside pairs, so the noise is 1.0. The 1.6 belongs to a lottery that was not held.

- 2.8 points is the true effect this design can count on finding. An *estimate* needs only 1.96.

**Accept:** printing 1.6 beside 1.0, if it is said to overstate the noise.

**Wrong turns:** in (a), $1-(1.0/1.6)^2=0.61$ for $R^2$: [pairing](../reference.md#blocking-on-past-turnout) cannot touch the variation *inside* villages. In (b), twice the pairs. In (c), choosing a standard error by the verdict it gives.

**Model answer (c):** Chance worked inside pairs, so the standard error must too: 1.0. The 1.6 includes differences between villages that pairing had already removed, and calling that caution throws the design away. The second sentence confuses two lines. A true effect of 2.8 points would be found four times in five, but an estimate is significant beyond 1.96. This one is, with an interval from 0.4 to 4.4.

</details>

## Connections

- **Backward:** This is [4.1](04-01-turnout-field-experiments.md)'s intent-to-treat effect with a fact in place of a visit, and [4.2](04-02-sizing-and-clustering-an-experiment.md)'s detectable effect applied to several trials at once. The accountability it tests is modelled in [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md).
- **Forward:** [4.5](04-05-media-and-persuasion.md) puts one scale on messages that reach different audiences. [4.6](04-06-measuring-what-nobody-admits.md) asks what a reported vote is worth. [5.2](05-02-audits-transparency-and-electoral-punishment.md) turns to audits made public. [6.4](06-04-what-filtering-does-to-a-literature.md) computes what a pool of successes looks like.
- **Sideways:** The voter's update and the pooled estimate are one rule, weight by precision, and a robot uses it to combine its own guess with a noisy sensor ([`robotics` 4.5](../../robotics/lessons/04-05-localization.md)): the weight $w$ is the Kalman gain. Whether informed voters turn out more is [`political-economy` 1.3](../../political-economy/lessons/01-03-rational-ignorance-and-the-swing-voters-curse.md)'s question, still open. Combining studies when the effects themselves differ is [`bayesian-statistics` 3.5](../../bayesian-statistics/lessons/03-05-combining-studies.md).
