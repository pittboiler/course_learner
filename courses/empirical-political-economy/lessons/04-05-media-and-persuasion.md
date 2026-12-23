# Empirical Political Economy · Lesson 4.5: Media and persuasion

> ⏱ ~15 min · Module 4: Voters, campaigns and persuasion · Builds on: [4.4](04-04-information-and-persuasion-experiments.md), [`econometrics` 4.3](../../econometrics/lessons/04-03-difference-in-differences.md), [`econometrics` 3.6](../../econometrics/lessons/03-06-instrumental-variables.md), [`political-economy` 1.4](../../political-economy/lessons/01-04-persuasion-and-the-media.md), [`political-economy` 4.4](../../political-economy/lessons/04-04-regulatory-capture.md) · Unlocks: [4.6](04-06-measuring-what-nobody-admits.md), [5.2](05-02-audits-transparency-and-electoral-punishment.md), [6.2](06-02-scaling-and-topics-measures-nobody-labelled.md)

## Why this matters

Between 1996 and 2000 a new cable news channel reached about a fifth of the American towns in one well-known study. By that study's estimates, it moved the presidential vote in those towns by less than one point. By the same estimates, it won over somewhere between 3 and 28 percent of the viewers who were not already on its side. Both can be right: the first is a share of everybody, the second a share of a much smaller group.

## The idea

To see what a broadcast does to votes, compare places that receive it with places that do not, and then worry about why some do. A channel enters some towns first, or sits at a handy number on some cable systems and an awkward one on others.

The answer then needs a unit. A broadcast reaches only part of a town, and some of those it reaches agreed with it already. So a small change in the town's vote can be a large change among the few still open to it. The persuasion rate turns the first number into the second. (Persuasion here is a changed act, as in [4.4](04-04-information-and-persuasion-experiments.md), not the design of evidence as in `political-economy` 1.4.)

## The design

**Estimand.** One effect on two scales. The *vote effect* is the change in a party's share, among everybody, where the channel is available. The [persuasion rate](../reference.md#persuasion-rate) $f$ is the share who act because of the message, among people it reaches who would not have acted without it.

**Comparison.** *By entry:* the change in the vote where cable carried the channel, against the change where it did not. This is a [difference-in-differences](../../econometrics/reference.md#difference-in-differences) on a [rollout](../reference.md#channel-entry-design). *By position:* places where the channel has a low number, and so is stumbled on more, against places where its number is high. The number is an [instrument](../../econometrics/reference.md#instrumental-variable) for [viewing](../reference.md#channel-position-instrument).

**Identifying assumption.** Entry: without the channel, both kinds of town would have moved alike ([parallel trends](../../econometrics/reference.md#parallel-trends)). Position: the number is unrelated to local politics and affects votes only by changing how much people watch ([exclusion restriction](../../econometrics/reference.md#exclusion-restriction)). *In words:* neither the towns a company picks nor the number it assigns may track where politics was already heading.

Entry is not a lottery. Cable companies add channels where the system has room and the market looks promising. The first study below finds that the channel went to larger systems and, given size, to more Republican areas. Its claim is conditional: among similar systems in the same area, who got the channel was as good as chance.

**Result.** Let $y$ be the share who act, $e$ the [audience share](../reference.md#audience-share) (those the message reaches), and $y_0$ the share who would act with no message at all. Subscripts $T$ and $C$ mark places with and without the channel. If everyone reached who would not otherwise act is won over with the same probability $f$, then $y_j=y_0+e_jf(1-y_0)$ for $j=T,C$. Subtract one from the other and solve:

$$f=\frac{y_T-y_C}{e_T-e_C}\cdot\frac{1}{1-y_0}.$$

*In words:* scale the vote effect up by how few extra people were reached, and again by how few of them were left to persuade. The first factor is a [Wald estimate](../../econometrics/reference.md#wald-estimator), the effect per person reached. Three warnings:

- Nobody observes $y_0$, the [already persuaded](../reference.md#already-persuaded-share). Studies often put $y_C$ in its place. Under the formula's own assumption, $y_0$ is $y_C$ minus $e_C$ times the first factor.
- "Audience" has several definitions, and $f$ depends on the one chosen.
- The second factor uses *everyone's* starting point. It should use that of the people reached (Example 2).

(If $y$ is a party's share of votes *cast*, new voters move the denominator too, and the formula needs a further correction.)

**What would falsify it.** Entry: the two kinds of town already moving apart *before* the channel came. Position: channel numbers that predict votes cast before the channel existed.

**Whom it is about.** Entry: everyone in towns that got the channel early. Position: casual viewers, whose watching depends on where the channel sits, the [compliers](../../econometrics/reference.md#late) of this instrument. Devoted viewers find it at any number.

## The evidence

**Fox News, by entry.** Stefano DellaVigna and Ethan Kaplan ("The Fox News Effect", *Quarterly Journal of Economics*, 2007) study 9,256 towns in 28 states. *Compared:* the change from 1996 to 2000 in the Republican share of the two-party presidential vote, in towns with and without the channel. *Assumption:* similar cable systems in the same area would have moved alike. *Estimate:* with census and cable controls, +0.4 of a point comparing towns within a House district (standard error 0.15, clustered by cable company) and +0.7 within a county (0.14). Within districts, the change *before* entry shows no clear gap: −0.2 (0.3). The persuasion rate is 3 to 8 percent if the audience is people who recalled watching in the past week, and 12 to 28 if it is people whose diaries show at least half an hour.

*Critique.* With no controls the estimate is −0.25 (0.37), so everything rests on comparing like with like. And the list of cable systems was out of date: nearly 40 percent of the towns coded as without the channel had it. The authors of the next study reran both comparisons on a better list. Within districts the effect is +0.36 (0.12), but the gap before entry is now +0.28 (0.21): almost as large, and too noisy to call. *Reply.* Within counties it is the old list that fails the check before entry, −0.7 (0.3), and the better one that passes, +0.05 (0.24), still with an effect: +0.26 (0.14). So the sign survives. But the size within counties falls by more than half, and [random miscoding](../reference.md#misclassified-binary-variable) usually makes an estimate too small, not too large.

**The same channel, by position.** Gregory Martin and Ali Yurukoglu ("Bias in Cable News", *American Economic Review*, 2017; figures from the authors' copy) compare ZIP codes within a state. *Assumption:* the channel's number matters for votes only through viewing. Each step up in number costs 0.174 of a minute of viewing a week (0.028). One more minute a week adds 0.152 of a point to the Republican share in 2008 (95 percent interval 0.056 to 0.277; 17,400 ZIP codes). So a place where the channel sits ten numbers lower watches 1.74 minutes more and votes 0.26 of a point more Republican (0.10 to 0.48; our arithmetic). The positions do not predict the 1996 vote: −0.006 (0.012).

*Critique.* Within counties the interval includes zero (0.157; −0.126 to 0.938). And the paper's largest figures, a Republican share lower by 0.46 of a point in 2000 and 6.34 in 2008 had the channel not existed on cable, come from [a model of viewers and voters](../reference.md#marginal-viewers-against-the-whole-channel), not from the instrument alone. *Reply.* Numbers vary little within a county, so that comparison is weak rather than contrary; and the model's figure for 2000 is close to the entry estimates.

**Other media.**

| Case | What varied | Finding |
|---|---|---|
| Russia, December 1999 | who could receive the one national channel independent of the government | government party −8.9 points, main opposition parties together +6.3, turnout −3.8 (Enikolopov, Petrova and Zhuravskaya, 2011; abstract) |
| [Germany, 1930–33](../reference.md#radio-in-weimar-germany) | strength of the radio signal | a standard deviation more signal: Nazi vote about −0.7 of a point in September 1930; +0.5 in March 1933, once the Nazis ran the radio (Adena and coauthors, 2015; 2013 working-paper figures) |
| Virginia, 2005 | free newspapers, by lot | a paper seen as liberal and one seen as conservative both moved reported votes toward the Democrat, +11.2 points (4.5) and +7.4 (4.5), not distinguishable from each other (Gerber, Karlan and Bergan, 2009) |
| Germany and Italy, broadband | reach of the old telephone network | turnout fell; in Italy that reversed after 2008 (Falck, Gold and Heblich, 2014; Campante, Durante and Sobbrio, 2018; abstracts) |

**[Media capture](../reference.md#media-capture-evidence).** `political-economy` 4.4 [models](../../political-economy/reference.md#media-capture) a government that buys silence, and left the evidence to this course. In 1990s Peru the secret-police chief paid a television owner about 100 times what he paid a judge or a politician (McMillan and Zoido, 2004). In Argentina, 1998–2007, a standard deviation more government advertising in a month went with 0.23 of a front page less on government scandals (Di Tella and Franceschelli, 2011: a correlation, with newspaper and scandal fixed effects). In Hungary, advertising and coverage shifted together when outlets changed owners (Szeidl and Szucs, 2021). (We rely on the abstracts.) These are prices and *content*. What captured content does to votes is a further step, and Russia is the nearest case here. Whether outlets [slant](../../political-economy/reference.md#media-slant) toward readers or owners is a question of measurement, for [6.2](06-02-scaling-and-topics-measures-nobody-labelled.md).

**The crux.** Does the effect on casual viewers at the margin tell us what the whole channel does?

**What would move it.** Variation large enough to reach devoted viewers, or the model's predictions tested on places it was not fitted to. If whole systems lost the channel and votes barely moved, that would embarrass the 6.34; its defenders could reply that years of viewing do not wear off at once. If votes moved by points, that would embarrass anyone who reads 0.26 as the size of the whole effect; they could reply that systems which drop a channel are no random sample either.

## Picture

![One hundred eligible voters drawn as dots, with a box around the forty whom the channel reaches. Grey dots would vote for party A anyway, hollow dots would not. Six dots inside the box are filled in: they changed. Six of a hundred is the vote effect; six of the thirty in the box who were not already for A is the persuasion rate.](assets/04-05-fig1.svg)

One effect, two denominators (invented numbers; nobody outside the box is reached).

## Worked examples

**Example 1 (clean): Hulverane.** In this invented country a station is heard by 45 percent of voters where the signal is strong and 15 percent elsewhere. Of all eligible voters, 27 percent support party A in the first kind of town and 24 percent in the second.

- *Vote effect:* $0.27-0.24=0.03$, three points.
- *Per person reached:* $0.03/(0.45-0.15)=0.10$.
- *Already persuaded:* $y_0=0.24-0.15\times0.10=0.225$.
- *Persuasion rate:* $f=0.10/0.775=0.129$. (With 0.24 standing in for 0.225, 0.132.)

*Check:* $0.225+0.45\times0.129\times0.775=0.27$, and with $0.15$ in place of $0.45$ it is $0.24$. Three votes in a hundred, and one persuadable listener in eight, are the same fact.

**Example 2 (hard): Cambreline.** In another invented country, half the households get a radio by lot and nobody else can hear the station. A quarter of the voters given a radio listen. Party A has 52 percent of those given one and 50 percent of the rest.

The listeners' gain is $0.02/0.25=0.08$, [4.1](04-01-turnout-field-experiments.md)'s complier effect. The usual formula divides by $1-0.50$ and reports **16 percent**. But the people to be persuaded are the *listeners* who were not yet for A, and listeners need not resemble everybody.

- If 78 percent of listeners support A, 70 percent would have anyway. The rate is $8/30$, **27 percent**.
- If 38 percent do, 30 percent would have anyway. The rate is $8/70$, **11 percent**.

Same two averages, three rates: the formula assumed that listeners start where everyone starts. Here the data show which is right, because the listeners' own support can be observed and nobody without a radio could listen. Report their rate. When some people listen everywhere, town averages alone cannot do this (P3).

## Watch out

- **You might think** a persuasion rate of 28 percent means a channel that swings elections, **but actually** the rate is multiplied by a small extra audience, and by the share of it not already won.
- **You might think** controls made entry random, **but actually** they only choose which towns to compare. Look at what those towns did before entry, on the best data there is.
- **You might think** 0.26 and 6.34 points are rival estimates, **but actually** one moves a channel by ten numbers and the other removes it altogether.

## One-liner

> A small vote effect and a large persuasion rate can be the same fact, so before quoting either, say who was reached, how many of *them* were still to be won, and why they were reached at all.

## Problems

**P1 (🟢)** *(Formal.)* An **invented** youth station in Hulverane can be heard in some districts and not in others, because of hills. Turnout is 46 percent of eligible voters where it can be heard and 44 percent where it cannot. In the first kind of district 60 percent listen; in the second 20 percent do, online. Assume one persuasion rate for everybody and nobody put off voting by the station.

(a) Compute the effect per listener, the share who would vote with no station at all, and the persuasion rate $f$.

(b) In one sentence: $f$ is a share *of whom*?

**P2 (🟡)** *(Formal (a)–(b) · Exegetical (c): identification argument.)* Party A's average vote share, in percent, in three elections in Cambreline (**invented**). A new channel entered some towns between the second election and the third, and has not reached the others.

| Towns | First | Second | Third |
|---|---|---|---|
| Channel entered | 48.0 | 48.6 | 49.4 |
| Never entered | 47.0 | 47.2 | 47.4 |

(a) Compute the difference-in-differences estimate of the effect of entry, and the same comparison one election earlier.

(b) How much is left if the earlier difference would have continued anyway? What does the earlier comparison suggest about where the channel went, and is what is left the effect?

(c) A second analyst looks only at towns that have the channel, and uses its number in the line-up as an instrument for viewing. State what must be true of the number, one test of it that uses past elections, and whom the answer is about. 80 words or fewer.

**P3 (🔴)** *(Formal (a)–(b) · Exegetical (c): diagnose.)* From an **invented** press release: "The station persuades one listener in eight." Behind it, a study of towns in Hulverane that differ in signal strength because of terrain. Party A is supported by 24 percent of eligible voters where the signal is strong and 21 percent where it is weak; 50 and 20 percent listen. The study knows only these four averages.

(a) Reproduce "one in eight". What does the calculation assume about how people differ?

(b) Now let people differ in how open they are to the station, and assume only that it puts nobody off party A. For *all* eligible voters, the four averages confine the persuasion rate to the range from

$$\frac{y_T-y_C}{1-y_C}\quad\text{to}\quad\frac{(y_T+1-e_T)-(y_C-e_C)}{1-(y_C-e_C)} .$$

Compute the range, and explain in two sentences why it is so wide.

(c) Rewrite the headline so that it claims only what the study shows, and say what your version leaves out. 60 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) *Per listener:* $\dfrac{0.46-0.44}{0.60-0.20}=\dfrac{0.02}{0.40}=0.05$, five points.

*With no station:* $y_0=0.44-0.20\times0.05=0.43$.

*Persuasion rate:* $f=\dfrac{0.05}{1-0.43}=\dfrac{0.05}{0.57}=0.088$, or 8.8 percent.

*Check:* $0.43+0.60\times0.088\times0.57=0.46$ and $0.43+0.20\times0.088\times0.57=0.44$.

(b) Of listeners who would otherwise have stayed at home.

**Must hit, strict:**

- The vote effect is divided by the *difference* in audiences, 40 points, not by 60.

- The second division is by the share who would not have voted: 57 percent, or 56 if 44 stands in for 43.

- The denominator in (b) has both parts: listeners, *and* people who would not otherwise have voted.

**Accept:** 8.9 percent, from $0.05/0.56$, if the answer says that 44 percent is standing in for the unobserved share.

**Wrong turns:** $0.02/0.60$, which forgets the online listeners. Dividing by $0.43$ in place of $0.57$: the people left to persuade are those who would *not* vote. Reading 8.8 percent as a rise in turnout; turnout rose by two points.

**Model answer (b):** Of the listeners who would not have voted without the station, 8.8 percent voted because of it.

---

**P2** *(Formal (a)–(b) · Exegetical (c))*

(a) *Entry:* $(49.4-48.6)-(47.4-47.2)=0.8-0.2=0.6$ of a point.

*One election earlier:* $(48.6-48.0)-(47.2-47.0)=0.6-0.2=0.4$ of a point.

(b) $0.6-0.4=0.2$ of a point.

**Must hit, strict (a) and (b):**

- 0.6, 0.4 and 0.2.

- The channel cannot have caused the 0.4, which came before it. The channel went to towns where A was already gaining on the rest.

- The 0.2 is not a repaired estimate. It is the effect only if the earlier gap would have gone on at exactly the same pace, and nothing in the table can show that.

**Must hit, strict (c):**

- The number moves votes only by changing viewing, and it is not set according to local politics.

- Test: does the number predict the vote, or the change in the vote, in elections *before* the channel existed?

- The answer is about people whose viewing depends on the number: casual viewers in towns that have the channel.

**Accept:** in (b), "parallel trends fails, so 0.6 is probably too large", with 0.2 given as the figure under a continued trend. In (c), a test on people who receive the channel by satellite, where the cable number does not apply, *in addition* to past elections.

**Wrong turns:** "The earlier 0.4 is an effect of the channel being expected." It would need an argument that voters react to a channel they cannot see. "The towns differ in level (48 against 47), so the design fails": levels may differ, changes may not. In (c), testing whether the number predicts *viewing*: that is relevance, and it says nothing about exclusion.

**Model answer (c):** The number must affect votes only by changing how much people watch, and companies must not have set it with local politics in mind. I would check whether it predicts A's share, or its change, in the first two elections, before the channel existed; it should not. The answer is about casual viewers, who watch more when the channel is easy to find. It says little about devoted viewers, who would find it at any number.

---

**P3** *(Formal (a)–(b) · Exegetical (c))*

(a) Per listener: $0.03/0.30=0.10$. With no station, $0.21-0.20\times0.10=0.19$ support A. So $f=0.10/0.81=0.123$, about one in eight. (With 0.21 standing in for 0.19, $0.10/0.79=0.127$, also one in eight.)

It assumes one rate for everybody: listeners start where everyone starts, and those who listen because of the signal are as open to persuasion as those who listen anywhere and those who never do.

(b) *Lower end:* $\dfrac{0.24-0.21}{1-0.21}=\dfrac{0.03}{0.79}=0.038$.

*Upper end:* $y_T+1-e_T=0.24+0.50=0.74$ and $y_C-e_C=0.21-0.20=0.01$, so $\dfrac{0.74-0.01}{1-0.01}=\dfrac{0.73}{0.99}=0.737$.

The range is **3.8 to 73.7 percent**.

**Must hit, strict (a):**

- 0.10, then a division by about 0.8; and one common rate named as the assumption.

**Must hit, strict (b):**

- Both ends computed.

- The reason: the only persuasion the comparison reveals is among people whose listening depends on the signal, 30 in 100. For the 50 who do not listen even with a strong signal, and the 20 who listen anyway, the study never sees the same kind of person both with and without the station.

**Must hit, strict (c):**

- The claim is limited to people who listen *because* the signal is strong.

- It leaves out at least one of: those who never listen, those who listen anywhere.

**Accept:** in (c), a headline in points of the vote ("Where the signal is strong, party A's support is three points higher"), if it adds that terrain is taken to be unrelated to politics. Keeping "one in eight" for the listeners added by the signal, if the answer says that this still assumes they start where everyone starts; the ten points need no such assumption. In (b), "the never-listeners could be anywhere from unmoved to all won over".

**Wrong turns:** "The range is wide because the sample is small": it would be as wide with every voter in the country, since it comes from what is never observed. Taking the middle of the range as a best guess. "One in eight is wrong": it is inside the range, and right if the assumption holds.

**Model answer (c):** "Among people who listen because the signal is strong, the station adds about ten points to party A's support." This leaves out the half of voters who do not listen even where they could, and the fifth who listen anyway. It also takes for granted that hills have nothing to do with politics.

*For a real case:* New Haven's canvass ([4.1](04-01-turnout-field-experiments.md)) has a usual rate of 15.6 percent. Sung Jae Jun and Sokbae Lee ("Identifying the Effect of Persuasion", *Journal of Political Economy*, 2023) show that the data [confine the rate for all voters](../reference.md#persuasion-bounds) only to between 4.3 and 100 percent.

</details>

## Flashback

**From Lesson [4.3](04-03-campaign-spending.md) (Campaign spending):** *(Exegetical (a), (c) · Formal (b).)* **Invented** rematches in Umbrisane: each challenger meets the same incumbent twice, and no incumbent's spending changes. Some challengers spend 5 units more the second time. Their average change in vote, against challengers whose spending stayed the same:

| Where the 5 units came from | Points |
|---|---|
| Viewers' donations after a good televised debate | $+5$ |
| A new public grant, for challengers in districts above a set area | $+2$ |
| The party's rescue fund, for challengers slipping in the polls | $-2$ |

(a) Which row comes nearest to the effect of money? Which way does each other row err, and why? One line each.

(b) Take that row as right, and the effect per unit as equal everywhere. Find it, and the points of news each other group had between meetings. What would check those two figures?

(c) Answer each in one sentence. Treasurer: "The rescue fund loses us votes." Critic: "Large districts are different, so the grant row is worthless."

<details>
<summary>Solution</summary>

(a) *The grant:* a district's area does not answer the race. *Donations:* too large, since the good debate won votes as well as money. *Rescue fund:* too small, since bad news brought the money.

(b) *Effect:* $2/5=0.4$ points a unit, so 5 units are worth 2 points in every row. The rest is news:

- donations, $5-2=+3$;

- rescue fund, $-2-2=-4$.

*Check:* polls taken before the extra money was spent should have moved by about $+3$ and $-4$, and by about 0 in the grant group.

**Must hit, strict (a), (b):**

- The grant, because of how the money was decided; donations too large, rescue too small.

- 0.4, $+3$, $-4$, and evidence that predates the spending.

**Must hit, strict (c):**

- Treasurer: the row compares slipping candidates with others. Without the money they would have lost 4, not 2.

- Critic: area is the same at both meetings, so [comparing a pair with itself](../reference.md#repeat-challenger-design) removes it. The objection needs large districts to have *moved* differently in between.

**Accept:** in (b), race ratings in place of polls.

**Wrong turns:** averaging the rows (0.33 a unit), as if the errors must cancel. In (b), checking against polls taken after the money was spent: they include its effect.

**Model answer (c):** The fund went to candidates who were already losing 4 points, and on these figures it won 2 of them back. What is fixed about large districts cancels between the two meetings, so the critic must show that something changed in them.

*In [4.3's terms](../reference.md#spending-follows-news):* $k>0$ for donations, $k<0$ for the rescue fund, $k=0$ for the grant.

</details>

## Connections

- **Backward:** [4.4](04-04-information-and-persuasion-experiments.md) randomized the message and knew who received it; here the audience has to be estimated, and it carries as much of the answer as the vote does. The per-listener effect is [4.1](04-01-turnout-field-experiments.md)'s complier effect, and a channel's choice of town is [1.2](01-02-why-political-treatments-are-never-assigned.md)'s question again: who chose the treatment, knowing what?
- **Forward:** [4.6](04-06-measuring-what-nobody-admits.md) turns to acts that people will not report, where the outcome and not the audience is in doubt. [5.2](05-02-audits-transparency-and-electoral-punishment.md) asks whether audits hurt incumbents more where local radio can carry them. [6.2](06-02-scaling-and-topics-measures-nobody-labelled.md) measures slant from the words outlets use.
- **Sideways:** `political-economy` [1.4](../../political-economy/lessons/01-04-persuasion-and-the-media.md) and [4.4](../../political-economy/lessons/04-04-regulatory-capture.md) hold the models of slant and capture whose evidence is here. [`econometrics` 3.8](../../econometrics/lessons/03-08-weak-instruments-and-late.md) explains why an instrument speaks for compliers only. [`institutions-and-development` 3.5](../../institutions-and-development/lessons/03-05-co-optation-and-the-rulers-sensors-legislatures-media-and-protest.md) takes up a ruler who tolerates some free press because it informs him.
