# Empirical Political Economy · Lesson 4.2: Sizing and clustering an experiment

> ⏱ ~15 min · Module 4: Voters, campaigns and persuasion · Builds on: [4.1](04-01-turnout-field-experiments.md), [`prob-stat-refresher` 4.3](../../prob-stat-refresher/lessons/04-03-hypothesis-testing.md), [`econometrics` 2.5](../../econometrics/lessons/02-05-clustered-standard-errors.md), [`econometrics` 2.6](../../econometrics/lessons/02-06-bootstrap-and-few-clusters.md) · Unlocks: [4.4](04-04-information-and-persuasion-experiments.md), [4.7](04-07-vote-buying-in-the-field.md), [6.4](06-04-what-filtering-does-to-a-literature.md)

## Why this matters

Before Benin's presidential election of March 2006, some villages, chosen at random, got town meetings about policy where others got the usual rallies. The paper's abstract says that the meetings did not affect turnout. The estimate behind that sentence is 1.5 points, with a standard error of 5.9. What could this experiment have seen?

## The idea

A kitchen scale that reads to the nearest 50 grams will tell you that a letter weighs nothing. The reading is honest, but "letters have no weight" does not follow from it. An experiment has a resolution too. [4.1](04-01-turnout-field-experiments.md) showed that random assignment makes a comparison fair. Fair is not the same as sharp: the two groups still differ by luck, and an effect smaller than the luck goes unseen.

So there are two questions. Before the experiment: how large must an effect be for this design to notice it? After a null: would it have noticed the effect I care about? One number answers both. Three things move it: how many people are assigned, how many of those are reached, and whether they are assigned one by one or a whole precinct at a time.

[`prob-stat-refresher` 4.3](../../prob-stat-refresher/lessons/04-03-hypothesis-testing.md) defined power, and [`econometrics` 2.5](../../econometrics/lessons/02-05-clustered-standard-errors.md) derived what clusters do to a standard error. Here we turn both into a number of percentage points.

## The design

**Estimand.** The intent-to-treat effect of 4.1's [turnout experiment](../reference.md#get-out-the-vote-experiment): what being *assigned* a visit does to turnout. Chance enters at assignment, so we size for assignment first and for contact second.

**Comparison.** Everyone assigned against everyone not assigned, reached or not.

**Identifying assumption.** As in 4.1: assignment is random, and nobody's turnout depends on who else was assigned; for the effect of contact, assignment must also work only through contact. *In words:* chance made the groups, and no visit reaches a control voter. If neighbours talk, assigning whole precincts protects the second part. The rest of this lesson is the price.

**Result.** The [minimum detectable effect](../reference.md#minimum-detectable-effect) (MDE) is the smallest true effect that a planned test will find four times in five. For a two-sided 5 percent test it is $2.8$ standard errors. For turnout, with $n$ voters in each arm and a share $p$ who vote without the treatment,

$$\text{MDE}=2.8\times\text{s.e.}\approx 2.8\sqrt{\frac{2p(1-p)}{n}} .$$

(Each arm's turnout has variance $p(1-p)/n$, and a difference adds the two.) *In words:* an effect has to be nearly three standard errors wide before the design can be relied on to notice it.

*Where 2.8 comes from.* To reject zero, the estimate must land more than 1.96 standard errors away from it. To land there 80 percent of the time, its centre must sit a further 0.84 beyond the line, because 80 percent of a bell curve lies above the point 0.84 standard errors below its centre. $1.96+0.84=2.80$. The 80 percent is a convention, [power](../../prob-stat-refresher/reference.md#type-i-and-type-ii-error-power) of 0.8. (Many books write power as $1-\beta$; in this course $\beta$ is always a coefficient.)

**Three consequences.**

- *Precision goes with* $\sqrt n$. [Half the effect needs four times the voters](../reference.md#mde-for-a-proportion), a third of the effect nine times.
- *Closed doors.* If a share $c$ of those assigned is reached (the [contact rate](../reference.md#contact-rate)), an effect of contact arrives shrunk to $c$ times its size. So [divide the MDE by $c$](../reference.md#mde-per-contact).
- *Whole precincts.* The variance is multiplied by the [Moulton factor](../../econometrics/reference.md#moulton-factor) $1+(\bar n-1)\rho$, and [the MDE by its square root](../reference.md#design-effect-applied). Here $\bar n$ is voters per precinct, and $\rho$ is the share of all variation in turnout that lies between precincts, not inside them. (It is `econometrics`' $\rho_u$, and not the ratio of incomes called $\rho$ in 3.5.) Precincts of unequal size make it worse.

**Blocking.** Precincts with similar turnout last time tend to have similar turnout this time. So [pair precincts on past turnout](../reference.md#blocking-on-past-turnout), then toss a coin inside each pair. If past turnout explains a share $R^2$ of the variation *between* precincts, the variance factor falls from $(1-\rho)+\bar n\rho$, which is $1+(\bar n-1)\rho$ rearranged, to $(1-\rho)+\bar n\rho\,(1-R^2)$. The coin still justifies the comparison. Pairing only removes noise.

**Few clusters.** With a handful of precincts the bell curve is not to be trusted, and neither is the 2.8. [Randomization inference](../../econometrics/reference.md#randomization-inference) needs no curve: reassign the treatment every way the coins could have fallen, recompute, and see how unusual the actual result is. [With $k$ pairs](../reference.md#exact-test-for-matched-pairs) there are $2^k$ ways, so the smallest possible two-sided p-value is $2/2^k$. (For regressions, [`econometrics` 2.6](../../econometrics/lessons/02-06-bootstrap-and-few-clusters.md) adds the [wild cluster bootstrap](../../econometrics/reference.md#wild-cluster-bootstrap).)

**What would falsify it.** The assumption: groups that differed before the experiment, or control voters who were visited. The *sizing*: a baseline rate, contact rate or $\rho$ in the data far from the one planned. One popular check tells you nothing: [power computed at the effect just estimated](../reference.md#power-at-the-estimated-effect) only restates the p-value. An estimate exactly on the 5 percent line always comes out with a power of one half.

**Whom it is about.** The people and places the plan assumed. A $\rho$ borrowed from another country sizes another country's experiment.

## The evidence

Two experiments, read for what they could have found.

**Michigan, 2006: resolution to spare.** Alan Gerber, Donald Green and Christopher Larimer ("Social Pressure and Voter Turnout", *American Political Science Review*, 2008) mailed letters to randomly chosen households before the August primary ([4.1](04-01-turnout-field-experiments.md)). *Compared:* four mailings, about 38,200 people each, with 191,243 people sent nothing, of whom 29.7 percent voted. *Assumption:* chance picked the households, and a letter changed nobody's turnout next door. *Blocking:* households were sorted in postal order into 10,000 cells of 18 neighbours, and in each cell chance picked two for each mailing. *Precision:* the effects of being sent a letter have standard errors of 0.3 of a point, clustered by household. So the design could reliably detect about 0.8 of a point. Its smallest effect, 1.8 points, is six standard errors from zero.

*Critique.* Precision is not reach. These 180,002 households, in one low-turnout primary, answer a narrow question very exactly. *Reply.* A narrow answer that is right can be tested again elsewhere, and such mailings have been (4.1).

**Benin, 2006: a null with little resolution.** Thomas Fujiwara and Leonard Wantchekon ("Can Informed Public Deliberation Overcome Clientelism?", *American Economic Journal: Applied Economics*, 2013) ran the experiment in the opening. *Compared:* official returns from 12 villages with town meetings and 33 with rallies, assigned at random within small groups of villages. *Assumption:* chance picked the villages, and no meeting changed turnout in a control village. *Turnout:* 1.5 points higher (5.9), from 81.9 percent in the control villages, with p = 0.76 by randomization inference (Table 2).

[Now read the null](../reference.md#reading-a-null-by-what-it-could-detect); the arithmetic is ours. The 95 percent interval runs from about −10 to +13 points. The design could reliably detect about 16.5 points at best, and turnout could rise by at most 18.1. So it could count on noticing a rise only if the meetings brought out nine in ten of the people who otherwise stay at home. "No effect on turnout" here means "nothing enormous". To detect 3 points reliably, the same design would need about thirty times as many villages, some 1,360 instead of 45.

*Critique* (ours, from the numbers). The authors suggest that meetings can bring out voters as well as rallies do. The interval also allows a loss of 8 points. *Reply.* They print the p-value, call the estimate statistically insignificant, and read it in context: turnout was already high, and there was no time left to register. The unit was also right, since a meeting is for a village. An honest interval from 45 villages is worth more than a narrow one that counts thousands of voters as independent. (What the meetings did to votes is [4.7](04-07-vote-buying-in-the-field.md)'s story.)

Authors can do this sum themselves. The coordinated trials of [4.4](04-04-information-and-persuasion-experiments.md) (Dunning and coauthors, *Science Advances*, 2019) report that they could detect a change of about 5 points in vote choice with power 0.8. They worked it out afterwards, but from the design and the spread of the outcomes, not from the estimated effect. That is legitimate.

**The crux.** Nobody disputes the arithmetic. It leaves a judgement open: *which effect would have been worth detecting?* A campaign counting the cost of a vote, a government choosing between meetings and rallies, and a theorist asking whether anyone responds at all will answer differently. The design cannot choose for them. Name the effect before the data.

**What would move it.** An interval that lies wholly among effects all sides call too small to matter would embarrass anyone who dismisses every null as weak. A larger study that finds a real effect inside the old interval would embarrass anyone who read "insignificant" as "none".

## Picture

![Two bell curves of equal width, one centred on zero and one centred 2.8 standard errors to the right; a vertical line at 1.96 cuts them, and four fifths of the right-hand curve is shaded beyond it](assets/04-02-fig1.svg)

The significance line sits 1.96 standard errors from zero, the true effect another 0.84 further out: only then do four estimates in five land beyond the line.

## Worked examples

**Example 1 (clean): voters one by one.** Zephimund is an invented town where a local election draws about 20 percent of voters. A campaign assigns 6,400 voters to a visit and 6,400 to nothing. A quarter of the doors open.

$$\text{MDE}=2.8\sqrt{\frac{2(0.20)(0.80)}{6{,}400}}=2.8\times0.00707=0.0198 .$$

That is **1.98 points** for assignment, and $1.98/0.25=7.9$ points for contact. (In simulated elections with a true effect of 1.98 points, the test finds it 78 percent of the time.)

The team hopes for 4 points per contact. Is the plan good enough? Four points per contact is $4\times0.25=1$ point per assignment, about half the MDE. Detecting that takes

$$n=2(0.20)(0.80)\left(\frac{2.8}{0.01}\right)^2=25{,}088$$

voters per arm, nearly four times as many. With 6,400 the team would find its own effect only 29 percent of the time.

**Example 2 (hard): whole precincts.** Suppose canvassers can only work whole precincts. The same 6,400 voters per arm are now 40 precincts of 160, with $\rho=0.02$. That looks harmless: precinct turnout varies around 20 percent with a standard deviation of under 6 points. But

$$1+159(0.02)=4.18,\qquad \text{MDE}=1.98\times\sqrt{4.18}=\mathbf{4.05}\text{ points},$$

or 16.2 per contact. The [effective sample size](../../econometrics/reference.md#effective-sample-size) is 1,531 voters, not 6,400. (If precinct sizes vary by half their mean, the factor is 4.98 and the MDE 4.42.) Ignoring the precincts in the analysis does not bring the precision back. In simulations with no effect at all, a test that treats voters as independent "finds" one about a third of the time.

*What a list of past turnout buys.* Pair precincts on the last election's turnout, which explains three-quarters of the variation between them. With $1-\rho=0.98$ and $\bar n\rho=3.2$:

$$0.98+3.2\times\tfrac14=1.78,\qquad \text{MDE}=1.98\times\sqrt{1.78}=\mathbf{2.64}\text{ points}.$$

Without pairing, that would take 94 precincts per arm. The list is nearly free. *Where it strains:* $\rho$ and $R^2$ are both guesses, best taken from past elections in the same precincts. If old turnout predicts badly this time, the coin still protects you from bias, but the precision you planned on is gone.

## Watch out

- **You might think** an insignificant estimate means no effect, **but actually** it means an effect this design could not tell from zero. Read the interval, then the MDE.
- **You might think** an estimate must exceed the MDE to count, **but actually** significance needs 1.96 standard errors. The MDE is the true effect a plan can count on finding.
- **You might think** a significant result from a small study is the more impressive for it, **but actually** when power is low, the estimates that pass are the lucky ones, too large on average ([6.4](06-04-what-filtering-does-to-a-literature.md)).
- **You might think** clustering the standard errors cured the design, **but actually** it only reports the noise honestly. It repairs no bias.

## One-liner

> Multiply the standard error by 2.8, divide by the share you will reach, and compare the answer with the effect you care about: before the experiment to size it, after a null to read it.

## Problems

**P1 (🟢)** *(Formal: compute.)* Byrolant is an **invented** town where about 50 percent of registered voters turn out. A canvassing experiment will assign 4,900 voters to a visit and 4,900 to no visit, one by one. Half of the doors will open.

(a) Compute the minimum detectable effect for assignment and for contact, in points.

(b) A colleague wants to halve both numbers without changing the contact rate. How many voters per arm does that take?

**P2 (🟡)** *(Formal; the rewriting in (b) is Exegetical: diagnose.)* Money ran short, and the Byrolant experiment was run with only about 2,200 voters per arm. An **invented** memo reports it:

> "Half of our sample was assigned a visit, and we spoke to half of those. Turnout among everyone assigned was 0.4 of a point higher than in the control group (standard error 1.5). The difference is not statistically significant. Door-knocking does nothing, and the money should go elsewhere."

(a) Give the 95 percent interval for the effect of assignment, and the interval for the effect of contact.

(b) What effects of assignment and of contact could this experiment reliably detect? Rewrite the memo's last sentence so that the data support it. 40 words or fewer.

(c) Suppose contact really adds 2.5 points. What is the smallest *significant* positive estimate of the assignment effect that this experiment can print, and how many times larger than the truth is it?

**P3 (🔴)** *(Formal (a), (c) · Evaluative (b).)* In each of six matched pairs of Byrolant precincts, a coin decided which precinct was canvassed. Canvassed minus uncanvassed turnout, in points:

$$3.1,\quad 1.2,\quad 2.4,\quad -0.6,\quad 4.0,\quad 1.9 .$$

(a) Compute the average difference and its exact two-sided p-value. (If canvassing changed nothing, each difference was equally likely to have come out with the opposite sign. Count the sign patterns whose total is at least as far from zero as the actual total.)

(b) For the same six numbers, a colleague gets p = 0.002 from the normal curve and p = 0.028 from a t-test with five degrees of freedom. What would you report, and why do the three p-values differ? 100 words or fewer.

(c) Could five pairs ever have reached the 5 percent level, however large the effect?

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) For assignment:

$$\text{MDE}=2.8\sqrt{\frac{2(0.5)(0.5)}{4{,}900}}=2.8\times0.0101=0.0283,$$

that is **2.83 points**. For contact, divide by the contact rate: $2.83/0.5=\mathbf{5.66}$ **points**.

(b) The MDE falls with $\sqrt n$, so half the MDE takes four times the voters: $4\times4{,}900=\mathbf{19{,}600}$ per arm. Check: $2.8\sqrt{0.5/19{,}600}=0.0141$, or 1.41 points for assignment and 2.83 for contact.

**Must hit, strict:**

- The factor of 2 under the root (two arms, each with its own noise).

- Contact: *divide* by 0.5. The effect of contact has to be larger to be seen, not smaller.

- Four times the voters, not twice.

**Accept:** 2.8 or 2.83 points; 5.6 to 5.7 points; anything near 19,600 that comes from a rounded target.

**Wrong turns:** Multiplying by the contact rate (1.4 points), which makes a half-delivered treatment easier to detect than a fully delivered one. Doubling the sample, which divides the MDE by only $\sqrt2$.

---

**P2** *(Formal; the rewriting in (b) is Exegetical)*

(a) *Assignment:* $0.4\pm1.96\times1.5$, from **−2.5 to 3.3 points**. *Contact:* divide by 0.5: an estimate of 0.8, from **−5.1 to 6.7 points**.

(b) *Assignment:* $2.8\times1.5=\mathbf{4.2}$ **points**. *Contact:* $4.2/0.5=\mathbf{8.4}$ **points**.

(c) A contact effect of 2.5 points is $2.5\times0.5=1.25$ points per assignment. A positive estimate is significant only above $1.96\times1.5=\mathbf{2.94}$ points, which is $2.94/1.25=\mathbf{2.35}$ **times** the truth. Every significant positive estimate exaggerates at least that much.

**Must hit, strict (a) and (c):**

- Both ends of the interval are divided by the contact rate, not only the estimate.

- (c) compares like with like: 2.94 with 1.25, both per assignment (or 5.88 with 2.5, both per contact).

**Must hit, strict (b):**

- Both detectable effects.

- The rewritten sentence says that the experiment was too small to tell, *and* does not say that visits work.

**Accept:** in (b), a sentence built on the interval ("we can rule out gains above about 7 points per contact, and little else"). In (c), "at least 2.35 times" or "more than twice".

**Wrong turns:** "The effect is 0.4 of a point": the estimate is no better known than the zero. "Not significant, so probably small": the interval for contact reaches 6.7. In (c), answering 4.2: that is the true effect the design can count on finding, not the line an estimate must cross.

**Model answer (b):** "This experiment was too small to say whether door-knocking works: it could reliably detect only effects above about 8 points per person contacted, and its results fit a gain of 6 points as well as a loss of 5."

---

**P3** *(Formal (a), (c) · Evaluative (b))*

(a) The total is $3.1+1.2+2.4-0.6+4.0+1.9=12.0$, so the average is **2.0 points**.

There are $2^6=64$ sign patterns. The largest possible total makes every difference positive: $13.2$. Turning one difference negative lowers the total by twice its size, so turning the 0.6 gives $13.2-1.2=12.0$, the actual total. Turning the next smallest, 1.2, gives only $13.2-2.4=10.8$. So two patterns reach 12.0 or more, and their mirror images reach −12.0 or less:

$$p=\frac{4}{64}=\mathbf{0.0625}.$$

(c) **No.** With five pairs there are $2^5=32$ patterns. The most extreme result possible is matched only by itself and its mirror image, so $p\ge 2/32=0.0625$.

**Must hit, strict (a):**

- 64 patterns, not 720 orderings and not $\binom{12}{6}$ splits: the coin was tossed *inside* pairs.

- Both the actual pattern and the all-positive one are counted, and then both tails.

**Must hit, strict (c):**

- The floor $2/2^5$ exceeds 0.05, so the design rules it out before any data arrive.

**Must hit, any verdict (b):**

- What each number assumes. The normal curve treats the standard error as known, which six numbers cannot justify. The t-test allows for estimating it, but assumes that the differences are roughly normal. The exact test assumes only the coins.

- A choice, with a reason other than the side of 0.05 on which the answer falls.

- 0.0625 is not reported as "no effect". The estimate is 2 points, and six pairs can say little more.

**Accept:** the exact p-value alone; or the exact and the t-test together, with the reason they differ; or the t-test as the main figure, if normal differences are defended and the exact one is shown.

**Wrong turns:** Reporting 0.002. Choosing 0.028 because it is significant. In (a), $2/64$, which forgets either the all-positive pattern or the second tail. Splitting the twelve precincts freely, as if there had been no pairs.

**Model answer (b), one of several:** I would report 0.0625 and print 0.028 beside it. The normal curve pretends that we know the noise, and we estimated it from six numbers. The t-test corrects for that but needs normal differences, which six numbers cannot confirm. The exact test needs only the coin tosses, which we know took place. The two serious figures lie on either side of 0.05, so I would not lean on the line. Canvassing went with 2 points more turnout; six pairs are too few to be sure of it.

</details>

## Flashback

**From Lesson [3.6](03-06-who-got-the-vote-womens-suffrage-and-the-voting-rights-act.md) (Who got the vote: women's suffrage and the Voting Rights Act):** *(Formal (a) · Exegetical (b).)* In **invented** Ovendral the northern province ended a registration test; the southern one never had any. The group it shut out averages 25 percent of a county's residents in each province. With county and province-by-year effects, each point of share brought 0.4 more in grants per head after the reform in the north than in the south (an exact fit). The north's average grant did not change; every southern county's rose by 6.

(a) A minister: "$0.4\times25=10$, so at the average share a northern county gained 10 more than a southern one." What did each gain? What is the 10? Above what share did northern counties gain more?

(b) Would these bias the 0.4, and which way? One line each.

(i) A slump in those years cut every northern grant by the same amount.

(ii) A court then made the north pay more to poor counties, where the group is numerous.

(iii) Such counties had received less for decades.

<details>
<summary>Solution</summary>

(a) Southern grants rose by 6 at every share, a slope of 0, so the northern slope is 0.4. The northern changes average zero, so the line crosses zero at the average share: a county with share $b$ gained $0.4(b-25)$.

*At $b=25$:* the northern county gained **0** and the southern one **6**. That is 6 less, not 10 more.

*The 10* is a gap between gaps. Take two counties 25 points apart: the distance between their grants grew by 10 in the north and by 0 in the south.

*Where the north gained more:* $0.4(b-25)>6$, so $b>40$ percent.

*Check:* four northern counties with shares 5, 15, 25 and 55 (average 25) would change by −8, −4, 0 and +12, which averages 0.

**Must hit, strict (a):**

- 0 and 6; a difference between two gaps; 40 percent.

**Must hit, strict (b):**

- (i) No bias: the province-by-year effects absorb whatever hits all northern counties alike.

- (ii) Too high: the north's *tilt* toward these counties changed for a second reason, and the [triple difference](../reference.md#triple-difference) credits the reform with both.

- (iii) No bias: county effects remove a lasting difference.

**Accept:** in (iii), "too high, if that gap was already closing before the reform".

**Wrong turns:** in (a), trusting the 10: it needs counties with *none* of the group to have changed alike in both provinces, and the lines put them at −10 and +6. In (b)(i), "yes, the slump lowers northern grants": it moves [how much, not who](../reference.md#who-got-it-against-how-much).

**Model answer (b):** (i) No: it hit every northern county alike. (ii) Upward: it tilts northern grants the same way as the reform. (iii) No: the gap was there before and after.

</details>

## Connections

- **Backward:** [4.1](04-01-turnout-field-experiments.md) made the comparison fair, and this lesson asks how sharp it is. The variance factor is [`econometrics` 2.5](../../econometrics/lessons/02-05-clustered-standard-errors.md)'s, and the exact test is [`econometrics` 2.6](../../econometrics/lessons/02-06-bootstrap-and-few-clusters.md)'s with pairs.
- **Forward:** [4.4](04-04-information-and-persuasion-experiments.md) pools trials to read a null that no single one could settle. [4.7](04-07-vote-buying-in-the-field.md) returns to Benin for what the meetings did to votes. [6.4](06-04-what-filtering-does-to-a-literature.md) works out what low power does to a published literature.
- **Sideways:** in [`philosophy-of-science` 3.1](../../philosophy-of-science/lessons/03-01-two-schools-of-statistical-inference.md), Neyman says that [power decides](../../philosophy-of-science/reference.md#neyman-pearson-tests) whether a failure to reject can count as confirmation: this lesson puts his point in percentage points. And testing two classifiers on the *same* held-out examples ([`machine-learning` 4.1](../../machine-learning/lessons/04-01-model-selection-and-cross-validation.md)) is blocking: hard examples are hard for both, so their shared noise cancels.
