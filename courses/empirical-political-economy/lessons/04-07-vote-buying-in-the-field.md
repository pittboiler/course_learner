# Empirical Political Economy · Lesson 4.7: Vote-buying in the field

> ⏱ ~15 min · Module 4: Voters, campaigns and persuasion · Builds on: [1.1](01-01-what-an-empirical-political-economy-paper-claims.md), [4.1](04-01-turnout-field-experiments.md), [4.2](04-02-sizing-and-clustering-an-experiment.md), [4.6](04-06-measuring-what-nobody-admits.md), [`institutions-and-development` 5.2](../../institutions-and-development/lessons/05-02-clientelism-and-vote-buying.md) · Unlocks: [5.2](05-02-audits-transparency-and-electoral-punishment.md), [6.5](06-05-the-replication-and-pre-registration-turn.md)

## Why this matters

In the last three weeks before Uganda's election of February 2016, civil-society groups ran a large campaign against vote-buying: leaflets, village meetings, public pledges. Afterwards voters reported no fewer offers than voters elsewhere. Yet incumbents seem to have lost votes where the campaign was thickest. What did it change? And would you have noticed, had you compared only neighbouring villages?

## The idea

[`institutions-and-development` 5.2](../../institutions-and-development/lessons/05-02-clientelism-and-vote-buying.md) modelled vote-buying as a [repeated exchange](../../institutions-and-development/reference.md#clientelist-exchange). Before each election a party gives a voter a benefit worth $b$. Voting as told costs her $c$, since she would rather vote otherwise. She weighs the next election at $\delta$, and believes she would be found out with probability $\pi$. She stays bought when

$$\pi \ge \pi^* = \frac{c(1-\delta)}{\delta(b-c)} .$$

A field experiment can push on one of these terms. Its result is then [evidence about that term](../reference.md#secrecy-and-monitoring-experiments), not about "clientelism" at large.

| What is moved | How | What was found |
|---|---|---|
| $\pi$, her [belief about secrecy](../../institutions-and-development/reference.md#ballot-secrecy-as-a-parameter) | letters explaining the secret ballot | United States, 2010: turnout up more than three points among registered people with no record of voting (Gerber and co-authors, 2013) |
| $b$, what the benefit is worth to her | household water cisterns | Brazil's dry north-east: fewer requests to politicians (Bobonis and co-authors, 2022) |
| $c$, through the norm of repaying gifts | a campaign against selling votes, adding that a gift binds nobody | Uganda, below |
| the offer itself | policy meetings instead of rallies | Benin, below |
| the party's view of its [brokers](../../institutions-and-development/reference.md#broker-as-agent) | more polling stations, hence finer results (a rule, not a lottery) | Mexico: turnout and votes for two large parties rise (Larreguy, Marshall and Querubín, 2016) |

(The first, second and last rows rest on abstracts. A felt duty to repay makes voting as told cheaper, so it lowers $c$; weakening it raises $c$, and $\pi^*$ with it. Whether a *legal* change of ballot cut vote-buying is [3.2](03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)'s question.)

The difficulty is that money moves. A broker who finds one village cold can try the next.

## The design

**Estimand.** The effect on offers, votes or turnout of assigning a *place* to the campaign, not of one person hearing it.

**Comparison.** Places drawn by lot for the campaign against places that got none, or got the usual rallies.

**Identifying assumption.** The draw was fair, and nothing done in a campaign village changes what happens in the villages it is compared with. *In words:* the comparison villages show what would have happened without the campaign. The lottery secures the first half. The second, [SUTVA](../../econometrics/reference.md#sutva), is the doubtful one here.

**Result.** [1.1](01-01-what-an-empirical-political-economy-paper-claims.md) showed how [interference](../reference.md#interference-between-units) misleads a fair lottery. This design measures it. Let $\tau_{\text{in}}$ be the campaign's effect in villages that get it, and $\tau_{\text{next}}$ its effect in untreated villages of the same district, both against districts with no campaign at all. Comparing villages *inside* a district finds

$$\tau_{\text{in}}-\tau_{\text{next}} .$$

If the campaign cuts offers by $a$ where it goes and [pushes $h$ next door](../reference.md#displacement-as-interference), that is $-(a+h)$. *In words:* the harm next door is counted as success. If the neighbours move the *same* way, the comparison hides the effect instead.

The cure is [two draws](../reference.md#two-stage-randomization). First draw districts: some get nothing. Then, inside some of the others, draw which villages are left out. Treated and left-out villages are each compared with the untouched districts. This still assumes that nothing leaks *between* districts, and errors must be clustered by district, the unit of the first draw ([4.2](04-02-sizing-and-clustering-an-experiment.md)).

**Two outcomes, not one.** A party's share *of votes cast* falls if its supporters switch, and also if they stay home. [Count per registered voter](../reference.md#share-of-votes-cast-against-share-of-registered) to tell these apart, because [paying for votes and paying for turnout](../../institutions-and-development/reference.md#vote-buying-and-turnout-buying) are different trades.

**What would falsify it.** Left-out villages in campaign districts that differ from villages in untouched ones. Be wary, too, of offers that fall only in a survey, after a campaign has taught people what to answer ([4.6](04-06-measuring-what-nobody-admits.md)).

**Whom it is about.** Places where a party or civic group agreed to take part, in one campaign and one election.

## The evidence

**Benin, 2006: [meetings instead of rallies](../reference.md#randomized-platforms).** Thomas Fujiwara and Leonard Wantchekon (*American Economic Journal: Applied Economics*, 2013). *Compared:* in villages drawn by lot, a presidential candidate's rallies gave way to town-hall meetings on policy, run in his name by the researchers' institute, with no cash or gifts. Elsewhere the rallies went on. *Assumption:* the lot was fair, and no meeting moved votes in a rally village. *Finding:* in official returns from 12 meeting villages and 33 others, whoever came first in a village took 7.3 points less of the vote (s.e. 3.2; randomization p = 0.04), against 66.5 percent in rally villages. The next two gained 3.6 and 3.9. For the sponsoring candidate the sign depended on the place: −12.9 points (4.7) where he was expected to lead, +16.8 (5.7) in the twelve villages where he was not. (Turnout did not detectably change; [4.2](04-02-sizing-and-clustering-an-experiment.md) asks what this design could have seen.)

*Critique.* Votes moved, but did gifts stop? In rally villages 21.6 percent reported receiving cash; with meetings, 4.4 points fewer (2.8), which cannot be told from zero. A "clientelism index" fell by 0.23 standard deviations (0.08; 24 villages), but eight of its nine questions concern information and discussion. And only the sponsor was barred from giving, so 25 rivals could respond. *Reply.* The paper says all this itself. The votes are official counts, and the p-values come from [re-running the lottery](../../econometrics/reference.md#randomization-inference), which suits 45 villages.

**Uganda, 2016: [a campaign against vote-buying](../reference.md#anti-vote-buying-campaigns).** Christopher Blattman, Horacio Larreguy, Benjamin Marx and Otis Reid (working paper, January 2026 version; no journal version found since). *Compared:* 918 parishes, a third with no campaign; in the rest, the share of polling stations treated was itself drawn. *Assumption:* no leakage between parishes. *Offers* (an index of gifts reported by 28,454 voters, in standard deviations, errors clustered by parish): +0.04 (0.02) in treated villages, so no fall. From incumbents, about zero. From challengers, +0.06 (0.02) in treated villages and +0.05 (0.03) in untreated villages of the same parishes. *Votes:* treating a whole parish lowers support for incumbents by 0.17 standard deviations (0.10) in official returns and 0.18 (0.06) in the survey, which the authors put at 3 to 4 points of the vote. In the 2021 presidential vote there was no trace.

For challengers, the gap inside parishes is $0.06-0.05=0.01$: nothing. Only the comparison with untouched parishes suggests that these offers rose.

*Critique.* At treated polling stations, the comparison planned in advance, official support falls by only 0.07 (0.05). The 0.17 is read off a line through the parishes' treated shares, which was not in the plan. Offers are self-reports. And the explanation, that challengers adjust faster than incumbents, was modelled after the results were in. *Reply.* The authors state both departures. Survey and ballots agree in size. And as many treated as untreated villagers report selling a vote in 2011, so the campaign does not seem to have changed what people admit.

In São Tomé and Príncipe a similar campaign weakened the pull of money, but lowered turnout and helped the *incumbent* (Vicente, 2014; abstract only). Who gains may depend on who was buying.

**The pioneer.** In Benin in 2001 four parties let Wantchekon (*World Politics*, 2003) give one village in each of eight districts a purely clientelist message (promises of jobs and local projects, not gifts) and another a purely national one. The clientelist village gave the sponsor the larger share in all eight, by 15.75 points on average (our arithmetic). Had a coin decided which got which, eight out of eight, either way, has probability 2 in 256. The study could not change the result, he argued: the national race was lopsided, and all eight districts were strongholds. The price is that it speaks only of such places.

**What the design may do.** A field experiment on an election [can change who governs](../reference.md#experiments-that-could-change-a-result) people who never agreed to take part. In October 2014 researchers [mailed 102,780 Montana voters](../reference.md#montana-mailer) a flyer titled as a voter guide and bearing the state seal, which placed candidates for a nonpartisan court on a left–right scale. In May 2015 the state's commissioner of political practices found sufficient evidence that it was an election expense that should have been reported, and that the seal was used without permission. One university's review board had cleared only an earlier project in another state; the other's was never asked. The decision rejects the defence that the races were not close enough to be changed, and estimates no effect on them. The American Political Science Association's 2020 principles ask researchers to weigh effects on political processes as well as on participants, and to answer for more than a review board requires. Whether influencing people without telling them wrongs them is for [`ethics` 2.3](../../ethics/lessons/02-03-humanity-autonomy-and-the-lie.md); whether votes should be tradable, for [`philosophy-of-economics` 5.2](../../philosophy-of-economics/lessons/05-02-repugnant-markets-and-blocked-exchanges.md).

**The crux.** When such a campaign moves votes, is it because voters stop feeling bound, or because candidates change where and how they spend?

**What would move it.** Offers recorded candidate by candidate, by a method that needs no admission, at several levels of treatment. Votes that move where no candidate's spending did would embarrass the second reading; its defenders can say that visits and promises moved instead. Votes that move only where new money went would embarrass the first; its defenders can answer that the money came *because* voters were free.

## Where the baseline comes from

![Three rows of eight villages in invented Cimberel. Top, no campaign: 20 offers per 100 voters. Middle, every second village treated: 14 offers there, 26 in the villages beside them, with arrows from the first to the second. Bottom, all treated. A dashed comparison inside the middle row gives minus 12; solid ones with the top row give minus 6 and plus 6](assets/04-07-fig1.svg)

*Example 1's invented numbers: the solid comparisons need the untouched row.*

## Worked examples

**Example 1 (clean): moved, not cut.** Invented Cimberel draws its districts by lot. In some, no village gets the campaign; in others, half do. Offers per 100 voters: untouched districts 20; in half-treated districts, 14 in campaign villages and 26 in the rest.

- *Inside the district:* $14-26=-12$.
- *Against untouched districts:* $\tau_{\text{in}}=14-20=-6$ and $\tau_{\text{next}}=26-20=+6$. *Check:* $-6-6=-12$.
- *The whole half-treated district:* $(14+26)/2=20$, no change.

The campaign moved offers without cutting them, and the naive figure counts the move twice.

**Example 2 (hard): switched, or stayed home?** In invented Kestimune a campaign asks voters to refuse all gifts. Per 100 *registered* voters:

| Villages | Party A | Party B | Stayed home |
|---|---|---|---|
| Without the campaign | 36 | 28 | 36 |
| With it | 30 | 30 | 40 |

A's share of votes cast falls from $36/64=56.25$ to $30/60=50.0$ percent. Did A lose its hold on how people vote, or on whether they vote? Per registered voter A is down 6: B is up 2, and 4 more stay home.

Had only those four left, A would hold $32/60=53.3$ percent: 2.9 of the 6.25 points come from staying home, 3.3 from switching. Take the switchers first and it is 3.1 and 3.1. So the split depends on the order, and these are *net* flows: totals never show who moved.

The two parts point to different trades. If A had been paying opponents for their *votes*, refusing the money frees them to switch. If it had been paying its own passive supporters to *turn out*, refusing it keeps them home. A letter about ballot secrecy could reach only the first trade, since anyone can see who turned out.

## Watch out

- **You might think** a lottery makes neighbouring villages a fair comparison, **but actually** it only makes them alike beforehand. The campaign may then reach both.
- **You might think** a campaign that leaves offers unchanged did nothing, **but actually** votes can move while offers do not, as in Uganda.
- **You might think** a party whose share fell lost voters to its rival, **but actually** they may have stayed home. Look at the denominator.

## One-liner

> A vote-buying experiment speaks about the one term of the bargain it moved, in places that agreed to it; without untouched districts, it cannot tell less vote-buying from vote-buying next door.

## Problems

**P1 (🟢)** *(Formal (a)–(c) · Exegetical (d).)* In invented Kestimune a party pays voters before every election. Voting as told costs a voter $c=1$; she discounts at $\delta=\tfrac12$; the benefit is worth $b=5$ to her.

(a) How likely must she think it that she would be found out, if she is to stay bought?

(b) Letters explaining the secret ballot, sent at random, lower that belief from 0.30 to 0.20 in the harbour town and from 0.60 to 0.40 in the hill town. Where does the exchange end?

(c) Instead of the letters, a water programme lowers the worth of the benefit to 3. What happens in each town?

(d) One line each: which term of the bargain does each treatment move? Then, in one sentence: a report says "secrecy letters do not work", citing the hill town. What did that experiment show?

**P2 (🟡)** *(Formal (a)–(b) · Exegetical (c).)* Read the table. A second campaign in Kestimune drew districts by lot into three groups, and villages by lot inside the half-treated ones. Offers of money per 100 voters:

| Districts | Campaign villages | Other villages |
|---|---|---|
| Untouched | – | 24 |
| Half-treated | 20 | 27 |
| Fully treated | 22 | – |

(a) Compute the comparison inside half-treated districts, and the campaign's effect on each kind of village there.

(b) Half the voters of a half-treated district live in campaign villages. What did the campaign do to such a district as a whole?

(c) A ministry may extend the campaign to every village in the country. Which single comparison should it look at, and why not the largest one? Name one thing that even this comparison leaves out. 70 words or fewer.

**P3 (🔴)** *(Formal (a)–(b) · Evaluative (c).)* The last race for mayor in an invented town in Cimberel was decided by 400 votes. Researchers propose to send a truthful reminder to vote to 40 of its 200 precincts, drawn by lot, with 500 registered voters each. They expect turnout to rise by 3 points there.

(a) How many votes might the study add? If the added voters split 60 to 40, how far would that move the margin? What if all of them vote the same way?

(b) How many precincts could be treated if the worst case in (a) is to stay below the last margin?

(c) The review board approves the plan of 40: the message is true, and the risk to each voter is minimal. Is that enough? In 150 words or fewer, give a verdict, say what the board's test leaves out, propose one change to the design and say what it costs, and answer the strongest reply to your view.

<details>
<summary>Solutions</summary>

**P1** *(Formal (a)–(c) · Exegetical (d))*

(a) She must think it at least this likely:

$$\pi^*=\frac{c(1-\delta)}{\delta(b-c)}=\frac{1\times\tfrac12}{\tfrac12\times 4}=\frac14 .$$

*Check:* loyalty is worth $(5-1)/(1-\tfrac12)=8$. Defecting at $\pi=\tfrac14$ is worth $5+\tfrac12\times\tfrac34\times 8=8$, a tie.

(b) Harbour town: 0.30 is above ¼ and 0.20 is below it, so the exchange **ends**. Hill town: 0.60 and 0.40 are both above ¼, so it **goes on**.

(c) With $b=3$, $\pi^*=\dfrac{\tfrac12}{\tfrac12\times 2}=\dfrac12$. Harbour town: $0.30<\tfrac12$, so it **ends**. Hill town: $0.60>\tfrac12$, so it **goes on**.

**Must hit, strict (a)–(c):**

- $\pi^*=\tfrac14$; the letters end the exchange in the harbour town only.

- $\pi^*=\tfrac12$ when $b=3$; the water programme also ends it in the harbour town only.

**Must hit, strict (d):**

- The letters move $\pi$, her belief about being found out. The water programme moves $b$, what the benefit is worth to her.

- The hill-town result shows that *this* fall in belief, from 0.60 to 0.40, was not enough to cross the threshold *there*. It does not show that belief about secrecy is irrelevant.

**Accept:** in (d), "it moved the belief but not far enough"; "the effect depends on where people started".

**Wrong turns:** reading the hill town's larger fall (0.20 against 0.10) as a stronger treatment, so a bigger effect: what counts is crossing the threshold. Saying that the water programme moves $c$. Treating zero change in votes as zero change in belief.

**Model answer (d):** The letters move $\pi$ and the water programme moves $b$. In the hill town the letters cut the belief from 0.60 to 0.40, which is still above the ¼ at which the exchange breaks; the experiment shows that this push was too small there, not that secrecy does not matter.

---

**P2** *(Formal (a)–(b) · Exegetical (c))*

(a) *Inside half-treated districts:* $20-27=-7$.

*Against untouched districts:* campaign villages $20-24=-4$; other villages $27-24=+3$.

*Check:* $-4-3=-7$.

(b) $(20+27)/2=23.5$, so $23.5-24=-0.5$ per 100 voters.

**Must hit, strict (a)–(b):**

- $-7$, $-4$, $+3$, with the last two measured from 24.

- $-0.5$ for the district.

**Must hit, strict (c):**

- Fully treated against untouched: $22-24=-2$. It is the only comparison in which, as under the ministry's plan, no village nearby is left out.

- The $-7$ counts the 3 offers pushed next door as if they had been prevented, and with every village treated there is no next door to push them to.

- One thing left out: any one of these. It is one election, before parties adapt. Offers may have moved to other districts, which a national campaign would treat too. Reported offers may have changed because people learned what to say.

**Accept:** in (c), "the $-4$ is wrong as well, because it was measured with untreated villages nearby".

**Wrong turns:** using the $-0.5$ as the forecast for the country: that is the effect of treating *half*. Averaging $-7$ and $-2$. Calling 22 against 20 a sign that the campaign failed in fully treated districts: neither number is an effect until it is set against 24.

**Model answer (c):** Fully treated against untouched, −2: only there, as in the plan, is no village left out nearby. The −7 credits the campaign with 3 offers that it pushed next door. The −2 is still one election: once the campaign is everywhere, parties may find other ways to spend, and the table cannot show that.

---

**P3** *(Formal (a)–(b) · Evaluative (c))*

(a) $40\times 500\times 0.03=600$ added votes. Split 60 to 40, that is 360 against 240, so the margin moves by **120**. If all vote the same way it moves by **600**, more than the 400 that decided the last race.

(b) Each precinct adds at most $500\times 0.03=15$ votes, so $15k<400$ gives $k\le 26$: **26 precincts** (390 votes; 27 would give 405).

**Must hit, strict (a)–(b):**

- 600; 120; 600, which exceeds 400.

- 26 precincts.

**Must hit, any verdict (c):**

- What the board's test leaves out: it weighed the risk to each *participant*. A possible change in the result falls on everyone in the town, including people who got nothing and agreed to nothing.

- One concrete change and its price. For example: 26 precincts or fewer (less precision); a race not expected to be close (it speaks only of such races); telling the election authority, or saying on the message who sent it and why (it may change the response).

- The strongest reply to the view taken. *If the answer is "not enough":* any citizen may send a true reminder to vote, parties do far more with no review at all, and refusing such studies leaves those tactics unexamined. *If the answer is "enough":* a citizen does not pick precincts so as to change behaviour and measure it, and nobody in the town could object beforehand.

- What the verdict turns on: how likely the worst case is, or whether a small chance of changing a result needs anyone's agreement.

**Worth credit, not required:** the 3 points are an expectation. If the message did twice as well, even 26 precincts could add 780 votes.

**Wrong turns:** saying the study is safe because 120 is less than 400: that assumes the 60 to 40 split. Saying it is unsafe because it "will" change the result: 600 needs every added vote to go one way. Citing the review board's approval as the answer, when the question is what its test covers.

**Model answer (c), one of several:** Not enough. The board asked what the reminder does to each person who gets it. It did not ask what 600 votes could do to a race last decided by 400, and that would fall on the whole town, including those who were never contacted. I would treat 26 precincts, so that even the worst case at the expected effect stays below the last margin, and pay in precision. The strongest reply is that a true reminder is something any citizen may send, that parties send messages far less innocent, and that caution leaves those unstudied. I accept the first two points. But the researchers chose the places and the scale, so they answer for both. My verdict turns on treating even a small chance of changing a result as something participants cannot accept on others' behalf. If the added votes were shown to split evenly, I would approve 40.

</details>

## Flashback

**From Lesson [4.5](04-05-media-and-persuasion.md) (Media and persuasion):** *(Formal (a), (b) · Exegetical (c).)* **Invented** figures. In inland Addermoss, hills unrelated to politics decide who can receive a talk station. Of all eligible voters:

| Inland | Listen | Support party A |
|---|---|---|
| Strong signal | 40 percent | 31 percent |
| Weak signal | 20 percent | 28 percent |

On the coast nobody can hear it yet, and 80 percent support A. Once a mast is built, half will listen.

(a) Find the effect per listener and the persuasion rate $f$.

(b) The owner's memo: "The mast will bring A 7.5 points." Reconstruct the 7.5. Which number from (a) should travel to the coast instead, and what does it forecast?

(c) Of the coast's future listeners, 90 percent support A already. Redo the forecast. In one sentence: what does it still assume about the other 10 percent?

<details>
<summary>Solution</summary>

(a) *Per listener:* $0.03/0.20=0.15$. *With no station:* $0.28-0.20\times0.15=0.25$. So $f=0.15/0.75=0.20$.

*Check:* $0.25+0.40\times0.20\times0.75=0.31$, and with 0.20 listening, 0.28.

(b) The memo multiplies the effect per listener by the audience: $0.15\times0.5=0.075$. But 0.15 is $f$ times the 75 percent who were still to be won *inland*. On the coast 20 percent are. Carry $f$: $0.5\times0.20\times0.20=0.02$, or **2 points**.

(c) Now 10 percent of listeners are still to be won: $0.5\times0.20\times0.10=0.01$, or **1 point**.

**Must hit, strict (a), (b):**

- 0.15 and 0.20; 7.5 is $0.15\times50$; $f$ forecasts 2 points.

- The effect per listener has inland's [starting point](../reference.md#already-persuaded-share) built into it.

**Must hit, strict (c):**

- 1 point.

- It assumes that these listeners are as open to the station as the inland people from whom $f$ was learned: those who listen *because* the signal is strong.

**Accept:** in (a), 0.21, from putting 0.28 in for 0.25. In (c), "that one [persuasion rate](../reference.md#persuasion-rate) holds everywhere".

**Wrong turns:** carrying over the 3 points: that belongs to 20 extra listeners in 100, among people mostly not for A. Treating $f$ as a constant of nature: it travels better than 0.15, but only under (c)'s assumption.

**Model answer (c):** One point, if the few listeners who do not support A are won over as easily as inland's extra listeners were. (The memo's 7.5 is then impossible: only 5 voters in 100 are listeners still to be won.)

</details>

## Connections

- **Backward:** the bargain is [`institutions-and-development` 5.2](../../institutions-and-development/lessons/05-02-clientelism-and-vote-buying.md)'s, with its [perverse accountability](../../institutions-and-development/reference.md#perverse-accountability). The leak is [1.1](01-01-what-an-empirical-political-economy-paper-claims.md)'s interference, now measured. [4.1](04-01-turnout-field-experiments.md) and [4.2](04-02-sizing-and-clustering-an-experiment.md) supply the lottery and its size, and [4.6](04-06-measuring-what-nobody-admits.md) the doubt about reported offers.
- **Forward:** [5.2](05-02-audits-transparency-and-electoral-punishment.md) turns from messages to lotteries that a state runs itself, deciding which local governments are audited. [6.5](06-05-the-replication-and-pre-registration-turn.md) returns to the analysis plan, and to what a result found outside it is worth.
- **Sideways:** the permission question is where this course stops. [Mere means and possible consent](../../ethics/reference.md#mere-means-and-possible-consent) and [deception as mere means](../../ethics/reference.md#deception-and-coercion-as-mere-means) are argued in [`ethics` 2.3](../../ethics/lessons/02-03-humanity-autonomy-and-the-lie.md), and [blocked exchanges](../../philosophy-of-economics/reference.md#blocked-exchanges) in [`philosophy-of-economics` 5.2](../../philosophy-of-economics/lessons/05-02-repugnant-markets-and-blocked-exchanges.md).
