# Empirical Political Economy · Lesson 1.4: Ideal points: reading ideology from votes

> ⏱ ~15 min · Module 1: From a model to an estimate · Builds on: [1.3](01-03-measurement-before-identification.md), [`political-economy` 2.1](../../political-economy/lessons/02-01-the-downsian-spatial-model.md), [`political-institutions` 4.2](../../political-institutions/lessons/04-02-committees-and-agenda-control.md), [4.3](../../political-institutions/lessons/04-03-parties-organization-and-discipline.md) · Unlocks: [2.3](02-03-do-parties-matter.md), [6.3](06-03-measuring-polarization.md)

## Why this matters

You have probably seen the chart: two lines, one per party in Congress, drifting apart for fifty years. Nobody was interviewed to draw it. It is made of yes and no, member by member and vote by vote, turned into one number per person. Those numbers feed studies of whether parties matter ([2.3](02-03-do-parties-matter.md)) and of polarization ([6.3](06-03-measuring-polarization.md)). What can they hold?

## The idea

Put the members of a legislature on one left–right line, without knowing who stands where. A vote offers two outcomes, and each member takes the nearer. So a vote cuts the line in two: yes on one side, no on the other. Cut it in enough places and the members' order appears.

[`political-economy` 2.1](../../political-economy/lessons/02-01-the-downsian-spatial-model.md) took positions on this line as known and predicted behaviour. Here behaviour is known and the positions are wanted. [1.3](01-03-measurement-before-identification.md) asked what a measure's error does to an estimate. This lesson asks something earlier: which parts of the measure come from the votes, and which from the scaler, the party leaders, or whoever chose the questions?

## The measure

**Target.** A member's **[ideal point](../reference.md#ideal-point-estimation)**: the policy they would pick on one left–right line. What a scale delivers is a position that summarizes how they *vote*. Whether that can stand for what they want is a question of [construct validity](../reference.md#construct-validity).

**Instrument.** A table of members by recorded votes, filled with yes and no. Not every vote is recorded, and somebody chose the questions.

**Error model.** The [spatial model](../../political-economy/reference.md#downsian-model) with noise. Member $i$ stands at $x_i$. Yes leads to the outcome $o_y$, no to $o_n$. The member dislikes each by its [squared distance](../../political-economy/reference.md#euclidean-and-quadratic-utility) from $x_i$, plus a random shock for everything the line leaves out. The difference between the two shocks is normal, with mean 0 and standard deviation $\sigma$. (It is a [probit](../../econometrics/reference.md#latent-variable-model) whose regressor is unknown too.)

**Result.** *The [cutpoint](../reference.md#cutpoint).* Let $\Phi$ be the standard normal distribution function. Since $-(x-o_y)^2+(x-o_n)^2 = 2(o_y-o_n)(x-c)$, with $c$ the midpoint,

$$\Pr(\text{yes})=\Phi\big(b\,(x_i-c)\big),\qquad c=\frac{o_y+o_n}{2},\qquad b=\frac{2(o_y-o_n)}{\sigma}.$$

*In words:* a vote reveals which side of the halfway point a member probably stands on. The sign of $b$ says which side voted yes. A vote does not reveal the bill (a small change with little noise looks just like a big one with much) or how much anyone cared. Without shocks every cut is clean (Example 1).

**Result.** *[What the scale cannot say](../reference.md#scale-identification).* Pick any $p$ and any $q \neq 0$. Replace every $x$ by $p+qx$, every $c$ by $p+qc$ and every $b$ by $b/q$. Then $b(x-c)$ is unchanged, and so is every probability. *In words:* the origin, the unit and (with $q<0$) the direction are chosen, not found. The scaler fixes them, say with mean 0, variance 1 and a named member on the right. So "0.4" means nothing alone. Without shocks the votes give an order, up to its mirror image, and no distances at all. With shocks they also give *relative* distances, but those lean on the assumed shape of the noise.

**Result.** *[Discipline looks like agreement](../reference.md#discipline-or-agreement).* In an invented chamber, Wexalon, the Poplar party sits left and the Sundial party right. Leaders push every vote by the same $s$: Sundial members vote as if standing $s$ further right, Poplar members $s$ further left. Then

$$\Pr(\text{yes})=\Phi\big(b\,(x_i \pm s-c)\big),$$

exactly what undisciplined parties $2s$ further apart would produce. *In words:* no number of such votes separates pressure from distance. This is the algebra behind [`political-institutions` 4.3](../../political-institutions/lessons/04-03-parties-organization-and-discipline.md)'s warning that [cohesion](../../political-institutions/reference.md#rice-index) is not [discipline](../../political-institutions/reference.md#party-discipline). What can separate them: votes without pressure, members who change party, or intentions recorded before the whips went to work. (Pressure on only some votes is no kinder: a single whipped vote can blur the order.)

**The agenda.** Roll calls are a [selected sample](../reference.md#selected-agenda), chosen by whoever [controls the agenda](../../political-institutions/reference.md#negative-agenda-control). [`political-institutions` 4.2](../../political-institutions/lessons/04-02-committees-and-agenda-control.md) asked whether a majority party that rarely loses is blocking the bills that would split it, or agrees with the chamber. The votes cannot say: they are the ones that got through. Change the questions and measured distance changes, with nobody moving (Example 2). A majority that allows only votes it will win can even yield a scale that fits perfectly and is wrong.

**Comparing scales.** Two chambers, or two decades, have two arbitrary origins and units. **[Bridging members](../reference.md#bridging-members)**, who voted in both, fix the shift and the stretch. Two are enough to compute them; a third is the first test. The assumption is that they did not move.

A cruder scale is an interest group's rating: the share of its chosen votes on which a member took its side. Put eight members at −4, −3, −2, −1, 1, 2, 3, 4. With cutpoints at −3.5, −1.5, 1.5 and 3.5, the ratings run 0, 25, 25, 50, 50, 75, 75, 100. Crowd all four between −1 and 1, and every rating is 0 or 100. James Snyder (1992) finds such "[artificial extremism](../reference.md#artificial-extremism)" in ratings of Congress.

**Validation.** Does the score predict votes not used to build it? Does it agree with a scale from another source, such as Adam Bonica's (2014) from campaign contributions? Neither check separates preference from pressure: a member who obeys is predictable too.

## The evidence

**Study 1: the congressional scale.** Keith Poole and Howard Rosenthal (1985; book, 1997) place legislators and outcomes together from votes alone, and find that one dimension organizes most voting in Congress. *Compared:* the two parties' mean scores on the first dimension of [DW-NOMINATE](../reference.md#dw-nominate), a scale running from −1 to 1. *Assumption:* each member holds one position for a whole career, so overlapping careers bridge each Congress to the next. (Earlier versions let members drift in a straight line.) *Figures*, computed from Voteview's member file of 22 December 2026: the House gap is **0.565** in the 92nd Congress (1971–72) and **0.912** in the 119th (2025–26, still being updated). In the 92nd, 53 Democrats scored to the right of the leftmost Republican; in the 119th, none. The gap comes without a standard error, though scores are estimates; Clinton, Jackman and Rivers (2004) show how to report each position's uncertainty.

The assumption has a consequence. If no member can move, the whole rise comes from *replacement*, by construction (a few party-switchers, who can get a second score, aside). This file cannot show that anybody's views changed.

*Critique:* the gap mixes preference, pressure and agenda. David Bateman, Joshua Clinton and John Lapinski (2017) add what civil-rights votes were about, and find today's parties relatively less divided than is commonly thought. *In the scale's defence:* it sorts most votes correctly, and claims to summarize behaviour, not motives. What a gap says about polarization waits for [6.3](06-03-measuring-polarization.md).

**Study 2: how much of the distance is discipline?** The [dispute](../reference.md#party-influence-dispute) is over how to break the tie.

- *Lopsided votes.* James Snyder and Tim Groseclose (2000) take positions from lopsided votes, where leaders have little reason to press, then ask whether party still predicts the close ones. They report party influence in nearly every Congress from 1871 to 1998.
- *Switchers.* Nolan McCarty, Poole and Rosenthal (2001), on the House of 1947–1998, give each party its own cutpoint on every vote, and the fit barely improves. But switchers' estimated positions shift, so discipline shows in *where* a member is placed. (The algebra agrees: constant pressure hides in positions, and only pressure that varies needs a second cutpoint.) They say the lopsided-vote method exaggerates. Snyder and Groseclose (2001) reply that it places moderates about as well as extremists, and that counting correctly classified votes badly understates party influence.
- *Whip counts.* Nathan Canen, Chad Kendall and Francesco Trebbi (2020) use the parties' own counts of how members meant to vote, taken before the floor vote. They put the parties' share at **about 40 percent** of polarization in House voting, 1977–1986. The estimate is structural: it holds given their model of agenda, pressure and votes. (The abstract gives no standard error.) It is a share of the distance between *votes* in one decade, not a finding that 40 percent of polarization is unreal. Their later working paper, by another method, says about 65 percent for 2018: a different quantity, not an update.

**The crux.** Whether any votes exist on which members can be taken to act without party pressure. Each method leans on something it treats as out of the leaders' reach: a lopsided vote, a switcher's views, an intention declared early.

**What would move it.** Whip counts for more periods; free votes on questions usually whipped; switchers who moved for reasons unrelated to a change of view. If parties split as sharply when the whips stand down, that embarrasses whoever credits discipline, who can reply that members anticipate their leaders. If they loosen, that embarrasses whoever credits agreement, who can reply that leaders free only the votes that divide their own side.

## What a vote shows

![One left to right line with four members marked in the order C, A, D, B. Three dashed vertical cuts cross it. Vote 1 cuts between C and A, with an arrow showing yes to the right. Vote 2 cuts between A and D, with yes to the right. Vote 3 cuts between D and B, with yes to the left](assets/01-04-fig1.svg)

*Example 1's votes: each shows where the line was cut and who said yes, not where the outcomes lay. The spacing is arbitrary.*

## Worked examples

**Example 1 (clean): an order by hand.** Four members of invented Carvimor cast three votes, without mistakes.

| Member | Vote 1 | Vote 2 | Vote 3 |
|---|---|---|---|
| A | yes | no | yes |
| B | yes | yes | no |
| C | no | no | yes |
| D | yes | yes | yes |

A member alone on one side of a cut must stand at an end. Vote 1 isolates C and vote 3 isolates B, so C and B are the ends. Vote 2 sets A with C, and D with B. The order is **C, A, D, B**, cut between C and A, between A and D, and between D and B. Of the 24 possible orders, only this and its mirror image make no mistake.

Now give C, A, D, B the positions 0, 1, 2, 10, or 0, 7, 8, 9. Both fit all twelve answers. Is B the outlier, or C? Is D closer to A than to B? The votes do not say.

**Example 2 (hard): the questions move, the members do not.** Wexalon has two Poplar members, at −3 and −1, and two Sundial members, at 2 and 4. All vote without error, in two sessions of three votes.

| Session | Cutpoints | Party-line votes | Disagreement within a party | Disagreement across parties |
|---|---|---|---|---|
| First | −2, 0.5, 3 | 1 of 3 | one vote in 3 | two votes in 3, on average |
| Second | 0, 0.5, 1 | 3 of 3 | none | every vote |

At first the cut at −2 splits Poplar and the cut at 3 splits Sundial; later every cut falls between the parties. Any distance built from these votes reports a leap in polarization, yet nobody moved. The questions that divide each party stopped being asked.

**Where it stops.** The second session's votes fit two parties of one mind just as well. What would tell is a question put in both sessions: if nobody moved, it splits the members as before.

## Watch out

- **You might think a member scored 0.8 is an extremist, but actually** they stand further from the middle of *this* scale, on the questions that came to a vote.
- **You might think a perfect party-line record shows shared beliefs, but actually** pressure, agreement and a filtered agenda all leave that record.
- **You might think a wider gap than last decade's means the parties moved apart, but actually** that takes a common ruler, which rests on an assumption about the members who tie the decades together.
- **You might think the congressional gap describes the country, but actually** it is about members' votes, not voters.

## One-liner

> Votes show who stands on which side of which cut; the units are the scaler's, the questions are the agenda setter's, and the votes alone cannot say whether a party that votes together agrees or obeys.

## Problems

**P1 (🟢)** *(Formal (a), (b) · Exegetical (c).)* An invented vote: yes leads to the outcome 0.8, no leaves −0.4, and the difference between a member's two shocks has standard deviation $\sigma = 2$. Use $\Phi(0.6) = 0.726$.

(a) Compute the cutpoint $c$, the slope $b$, and the probability that a member at 0.7 votes yes.

(b) A colleague relabels every position $x$ as $50 + 10x$. Compute the member's new position, the new cutpoint and the new $b$. What is the probability of yes now?

(c) The colleague reports: "She scores 57, so she is 57 percent conservative." In one sentence, what is wrong?

**P2 (🟡)** *(Formal (a), (b) · Exegetical (c).)* The lower and upper chambers of invented Carvimor are scaled separately. Two members have served in both. Their scores are −1 and 1 on the lower chamber's scale, and 30 and 70 on the upper's.

(a) Compute the map $u = p + q\,\ell$ from a lower-chamber score $\ell$ to an upper-chamber score $u$.

(b) An upper-chamber member scores 85. Where is that on the lower chamber's scale?

(c) A third member who served in both turns up, at 0.5 on the lower scale and 45 on the upper. What does the map predict, and by how much does it miss? Name two different explanations for the miss, one line each. Why could the first two members never have revealed it? 80 words or fewer.

**P3 (🔴)** *(Formal (a), (b) · Exegetical (c).)* Diagnose. From an **invented** party-research memo about Wexalon:

> "Roll-call scores put the average Poplar member at −0.5 and the average Sundial member at 0.7, so the two parties' beliefs lie 1.2 apart. Two members crossed from Poplar to Sundial this term, and their scores rose by 0.7 and 0.9. New colleagues, it seems, soon change a person's mind."

Suppose that leaders push every vote by the same $s$, rightward in Sundial and leftward in Poplar, so that a score is a member's own view plus or minus $s$. (Two switchers make an illustration, not an estimate.)

(a) If the switchers' own views did not change, find $s$, the gap between the parties' average views, and the share of the 1.2 that is pressure.

(b) Redo (a) if the switchers' own views moved right by 0.3 on average.

(c) Which assumption carries the memo? What one fact about the switchers would you look for to choose between (a) and (b), and why? 80 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Formal (a), (b) · Exegetical (c))*

(a) The cutpoint is the midpoint: $c = \dfrac{0.8 + (-0.4)}{2} = 0.2$.

The slope is $b = \dfrac{2(0.8 - (-0.4))}{2} = 1.2$.

At $x = 0.7$: $\Pr(\text{yes}) = \Phi(1.2 \times (0.7 - 0.2)) = \Phi(0.6) = 0.726$.

(b) Here $p = 50$ and $q = 10$. The member is at $50 + 7 = 57$, the cutpoint at $50 + 2 = 52$, and $b$ becomes $1.2/10 = 0.12$.

$\Pr(\text{yes}) = \Phi(0.12 \times (57 - 52)) = \Phi(0.6) = 0.726$, as before.

**Must hit, strict (a):**

- The cutpoint is the midpoint of the two outcomes, not the status quo and not the bill.

- $0.2$, $1.2$, $0.726$.

**Must hit, strict (b):**

- $57$, $52$, $0.12$; the probability is unchanged, because $b(x-c)$ is.

**Must hit, strict (c):**

- The zero and the unit were chosen by the colleague, so 57 is not a percentage or an amount of anything.

**Accept:** (c) any sentence saying that only her place relative to others on the same scale has content, or that another equally good relabeling would give her another number.

**Wrong turns:** (a) Forgetting the 2 in $b$, or dividing by $\sigma^2$. (b) Leaving $b$ at 1.2, which gives $\Phi(6)$, a near-certain yes. (c) "The score is noisy": true of real scores, but not the mistake here.

**Model answer (c):** The colleague picked the 50 and the 10, so 57 measures no amount of conservatism; it says only that she stands to the right of a member at 52 and to the left of one at 60.

---

**P2** *(Formal (a), (b) · Exegetical (c))*

(a) Two bridges give two equations: $30 = p - q$ and $70 = p + q$. Adding, $p = 50$; subtracting, $q = 20$. So $u = 50 + 20\,\ell$.

(b) $\ell = \dfrac{85 - 50}{20} = 1.75$.

(c) The map predicts $50 + 20 \times 0.5 = 60$. The member scored 45, a miss of 15 upper-chamber points (0.75 on the lower scale).

**Must hit, strict (a), (b):**

- The shift is 50 and the stretch 20, both from the two bridging members.

- The map is inverted for (b): $1.75$.

**Must hit, strict (c):**

- Predicted 60, a miss of 15.

- *The member moved:* their own position, or the pressure on them, changed between chambers.

- *The scales do not measure the same thing:* the two chambers voted on different questions, so no shift and stretch lines them up.

- Two points always fit a line exactly, so with two bridges there was nothing left over to test.

**Accept:** noise in the estimated scores as one of the two explanations. One of the first two members having moved, which would make the map itself wrong.

**Wrong turns:** "A calculation error." Averaging the third member in and moving on, which hides the only test there is. Concluding that the third member is the one who moved: the miss does not say who.

**Model answer (c):** The map predicts 60, so it misses by 15. Perhaps the member moved between chambers. Or perhaps the chambers vote on different questions, so that their two scales do not measure one thing and no shift and stretch can align them. The first two members could not reveal this: a line passes exactly through any two points, so the assumption that bridging members stay put went untested until a third appeared.

---

**P3** *(Formal (a), (b) · Exegetical (c))*

(a) In Poplar a switcher's score is their view minus $s$; in Sundial it is their view plus $s$. If the view is unchanged, the score rises by $2s$.

Average rise: $(0.7 + 0.9)/2 = 0.8 = 2s$, so $s = 0.4$.

The gap in scores is $0.7 - (-0.5) = 1.2$. It equals the gap in views plus $2s$, so the gap in views is $1.2 - 0.8 = 0.4$.

Share that is pressure: $0.8/1.2 = 2/3$.

(b) The rise is now $0.8 = 2s + 0.3$, so $2s = 0.5$ and $s = 0.25$. The gap in views is $1.2 - 0.5 = 0.7$, and pressure is $0.5/1.2 = 5/12 \approx 42$ percent.

**Must hit, strict (a), (b):**

- A switch changes the push by $2s$, not $s$: it removes one party's and adds the other's.

- (a) $s = 0.4$, gap in views $0.4$, share two thirds.

- (b) $s = 0.25$, gap in views $0.7$, share $5/12$.

**Must hit, strict (c):**

- The assumption: a score *is* a view, that is, $s = 0$. The memo uses it twice, for the gap and for the switchers.

- The fact: *why* they switched, or anything that shows whether their views had changed.

- The link: a switch forced from outside points to (a), a change of mind to (b).

**Accept:** (c) as the fact, what they said or did about the same questions before and after, outside whipped votes. For the assumption, "roll calls reveal beliefs" or "no party pressure".

**Wrong turns:** Setting $0.8 = s$: then the gap in views would be $1.2 - 1.6 = -0.4$, with the parties on the wrong sides of each other, which should raise an alarm. Reading (a) as proof that two thirds of the gap is pressure: it follows only if views stayed put. Naming the small number of switchers as the assumption: it is a weakness, but the memo would fail with two hundred.

**Model answer (c):** The memo assumes that a score is a view, so that $s = 0$. I would look for why the two members crossed. If a redrawn seat or a lost primary pushed them out, their views probably stayed put, and the rise is pressure, as in (a). If they left over a change of mind, part of the rise is theirs, as in (b). The votes themselves cannot tell me which.

</details>

## Flashback

**From Lesson [1.2](01-02-why-political-treatments-are-never-assigned.md) (Why political treatments are never assigned):** *(Formal (a) · Exegetical (b).)* The treasury of invented Folumel drew 40 of its 80 towns by lot and sent each an adviser. Left alone, each half would have ended the year with 10 towns 8 million in arrears, 10 towns 2 million in arrears and 20 owing nothing. An adviser cuts any arrears by 2 million. The treasury's file lists only towns still in arrears. A newspaper averages it: "Advised towns owe more."

(a) Compute the file's gap, advised minus unadvised, and the effect of advisers on average arrears across all towns.

(b) The lot was fair, so what misled the newspaper? Next year the file will cover every town, but the treasury, which knows their books, will pick whom to advise, and be praised for each advised town that ends up owing nothing. Sign that selection. Which way does it push the comparison? 60 words or fewer.

<details>
<summary>Solution</summary>

(a) In millions:

| | Would owe 8 | Would owe 2 | Would owe 0 | Average in the file | Average of all 40 |
|---|---|---|---|---|---|
| Advised | 10 towns at 6 | 10 at 0 | 20 at 0 | $60/10 = 6$ | $60/40 = 1.5$ |
| Not advised | 10 towns at 8 | 10 at 2 | 20 at 0 | $100/20 = 5$ | $100/40 = 2.5$ |

The file shows $6 - 5 = +1$. The effect is $1.5 - 2.5 = -1$.

**Must hit, strict (a):**

- $+1$ in the file, $-1$ in truth. The file's averages divide by the towns *in the file*.

**Must hit, strict (b):**

- [Selection into the record](../reference.md#selection-into-the-record): advice took the ten milder cases out of the file, so its advised towns are only the worst ones.

- Next year's sign is **down**: the treasury will pick towns that would owe little or nothing *anyway*. That flatters the advisers. (If it picks the 40 that would owe nothing, the gap is $0 - 5 = -5$ and the effect on them is zero.)

**Accept:** "the file is a sample cut by its own outcome".

**Wrong turns:** Blaming the lot. Adding controls to the file: none brings back the ten towns. "Down, because advisers cut arrears": that is the effect, not the selection.

**Model answer (b):** Advice lifted ten towns out of arrears, and so out of the file; the advised towns left in it are the worst cases. Next year the treasury will pick towns that were going to be sound. They would owe less even without an adviser: the sign is down, and advisers will look better than they are.

</details>

## Connections

- **Backward:** [1.3](01-03-measurement-before-identification.md) followed an error into an estimate; a roll-call score carries two that more votes do not average away, the leaders' push and the chosen agenda. The line, the midpoint and the squared loss are [`political-economy` 2.1](../../political-economy/lessons/02-01-the-downsian-spatial-model.md)'s, run in reverse.
- **Forward:** [2.3](02-03-do-parties-matter.md) uses roll-call records as an outcome, and asks whether voters move their member's votes or only choose who casts them. [6.2](06-02-scaling-and-topics-measures-nobody-labelled.md) scales documents by their words and meets the same free shift, stretch and flip. [6.3](06-03-measuring-polarization.md) sets the gap between parties beside its rivals.
- **Sideways:** [`political-institutions` 4.2](../../political-institutions/lessons/04-02-committees-and-agenda-control.md) and [4.3](../../political-institutions/lessons/04-03-parties-organization-and-discipline.md) explain who chooses the votes and why members obey; [`political-economy` 3.5](../../political-economy/lessons/03-05-agenda-setters-and-veto-players.md) models the setter. Fixing the scale by decree is what [`econometrics` 5.3](../../econometrics/lessons/05-03-logit-and-probit.md) does with a probit's error variance, and the free mirror image is the arbitrary sign of a principal component in [`statistical-learning` 6.1](../../statistical-learning/lessons/06-01-principal-component-analysis.md).
