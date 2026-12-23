# Empirical Political Economy · Lesson 6.3: Measuring polarization

> ⏱ ~15 min · Module 6: Measurement at scale, and the credibility of the literature · Builds on: [1.4](01-04-ideal-points-reading-ideology-from-votes.md), [6.1](06-01-text-as-data-from-documents-to-a-validated-label.md), [6.2](06-02-scaling-and-topics-measures-nobody-labelled.md), [`political-economy` 3.5](../../political-economy/lessons/03-05-agenda-setters-and-veto-players.md), [`comparative-politics` 4.8](../../comparative-politics/lessons/04-08-explaining-and-measuring-backsliding.md) · Unlocks: [Boss problem 6](../syllabus.md)

## Why this matters

In invented Sorimel, the average views of the two parties' voters are twice as far apart as they used to be. Not one voter has changed an opinion (Example 1). So when a headline says that voters are polarizing, what is it claiming? The word covers at least four things, which can move separately.

## The idea

Picture two crowds, one per party, standing along a line of views. The crowds' averages can part because people walk outward. They can also part while everyone stands still, if people swap crowds until each holds the like-minded. Or nothing moves on the line at all, and the two crowds simply come to dislike each other. Meanwhile their representatives may draw apart.

[1.4](01-04-ideal-points-reading-ideology-from-votes.md) measured that last distance, between legislators' votes. This lesson sets it beside its rivals and asks which claim each number can support.

## The measure

**Target.** Four claims share one word.

1. *[Divergence](../reference.md#party-divergence):* people's views are spreading out.
2. *[Sorting](../reference.md#partisan-sorting):* party labels and views are coming to match.
3. *[Affective polarization](../reference.md#affective-polarization):* each side feels colder toward the other than toward its own.
4. *Elite distance:* the parties' legislators vote further apart.

Two of these are [already in use](../../comparative-politics/reference.md#two-meanings-of-polarization). [`comparative-politics` 4.8](../../comparative-politics/lessons/04-08-explaining-and-measuring-backsliding.md) means the third, and the distance between parties in [`political-institutions` 4.4](../../political-institutions/lessons/04-04-party-systems.md) is close to the fourth.

**Instrument.** For divergence, the *spread*: the standard deviation of everybody's views, party ignored. For sorting, three numbers: the *gap* $g$ between the parties' mean views; the [overlap](../reference.md#party-overlap) (at each position take the smaller of the two parties' shares, then add up); and the share of all variance that lies between the parties. For feeling, the [feeling thermometer](../reference.md#feeling-thermometer): rate each party from 0 (cold) to 100 (warm), and take own party minus other. For elites, roll calls ([DW-NOMINATE](../reference.md#dw-nominate)).

**Error model.** Four ways a number moves while nobody does.

- *Noise.* [Classical error](../../econometrics/reference.md#classical-measurement-error) in survey answers adds to every spread and to no mean. So it leaves $g$ alone and *lowers* the between-party share. Averaging more questions removes noise, so a survey that adds questions can report more sorting with nobody sorting (Problem 2).
- *Mode and wording.* Interviews move from the doorstep to the screen, and questions are rewritten.
- *[Who counts as a partisan](../reference.md#partisan-composition-effect).* If lukewarm members stop naming a party, the average feeling of those left hardens (Problem 1).
- *Luck.* With very many words to choose from, two groups look different by chance (Study 3).

**Result.** *[Variance between parties](../reference.md#variance-between-parties).* Take two parties of equal size. Let $\sigma^2$ be the variance of everyone's views and $w^2$ the average variance inside a party. Then

$$\sigma^2 = w^2 + \left(\frac{g}{2}\right)^2 .$$

Each party's mean sits $g/2$ from the overall mean, and total variance is within plus between (the [law of total variance](../../probability-theory/reference.md#conditional-expectation-the-working-rulebook)). With party shares $p$ and $1-p$, the last term is $p(1-p)g^2$. The between-party share, $(g/2)^2/\sigma^2$, is the $R^2$ of a regression of views on party. *In words:* if the country as a whole has not spread out, the party averages can part only if the parties, on average, become more alike inside. That is sorting. A wider gap alone cannot tell sorting from divergence; the overall spread can.

**Gridlock is another question.** With pivotal voting ([`political-economy` 3.5](../../political-economy/lessons/03-05-agenda-setters-and-veto-players.md)), the policies nobody can change fill the [interval](../reference.md#gridlock-interval) between two particular members, picked out by the voting rule. Party means do not enter (Example 2).

**Validation.** Same questions, same mode, same definition of a partisan at both dates. Better, the same people. For feelings, check that the thermometer goes with something people *do*.

## The evidence

**Study 1: did views spread or sort?** Seth Hill and Chris Tausanovitch (2015) *compare* the US public across surveys from 1956 to 2012, putting everyone on one scale and carrying each person's uncertainty along (a guard against noise). *Assumption:* a question repeated years later still means the same thing. *Estimates* (authors' manuscript): the standard deviation in 2012 is about **5 percent** above its all-years value, and not distinguishable from 1956 (the 95 percent intervals overlap widely). The share of variance lying between party groups (independents included) rose from **under 10 percent to nearly 40**. For senators the spread rose by 35 percent from the 1960s, and the between-party share passes 90. (Compare changes within each series, never levels across them. Each senator is held at one position, so that rise is replacement by construction.)

Alan Abramowitz and Kyle Saunders (2008) stress the gap. Between 1972 and 2004, the distance between the average ideological self-placements of *non-activist* Democrats and Republicans nearly doubled (as reported by Iyengar, Sood and Lelkes, 2012).

*Critique of the first:* the surveys allow few very extreme answers, so a stretch at the ends could be missed. The authors say so, check the tails and find little. *Critique of the second:* a doubled gap is just what sorting alone produces. *The reply open to it:* however the camps formed, a voter now faces two that disagree on more at once, and that changes politics. Both sets of numbers can be right.

**Study 2: feelings.** Matthew Tyler and Shanto Iyengar (2024) *compare* partisans' ratings in the American National Election Studies. *Assumption:* changes in the survey itself did not make the rise. They test who answers, what was asked just before, and the move online. *Estimates* (no standard errors in the text): the own-minus-other gap was **24 degrees in 1980 and 51 in 2020**. Held to face-to-face interviews (2020 imputed), the rise is **18.9** points, not 27.1, so the move online made some of it, not most. Partisans rating the other party at exactly zero went from 8 percent (2000) to 40 percent (2020).

Which rating moved? In one university's tabulation of the same survey, from 1978 to 2024 own-party warmth went from 70.7 to 70.1 and other-party warmth from 48.0 to 20.6. The gap grew by 26.8 points: 27.4 from the other side's colder ratings, less 0.6 from the own side.

*Elsewhere:* Levi Boxell, Matthew Gentzkow and Jesse Shapiro (2024) fit a straight line for each of 12 countries over four decades. In points per decade: United States **5.6** (95 percent interval from 3.7 to 7.5); Switzerland 5.1 (−2.4 to 12.6, six surveys: wide enough to hold both zero and the US figure); Germany **−3.7** (−4.3 to −3.1). Six of the twelve fell.

*Critique:* a line hides turns: fitted from 2000 on, it rises in ten of the twelve. And people asked about "the other party" think of its politicians more than its voters (James Druckman and Matthew Levendusky, 2019). *Reply:* [choices](../reference.md#behavioral-partisanship) show a similar pattern. Asked to award a scholarship, 79 percent of Democrats (202 of 255) and 80 percent of Republicans (96 of 120) chose their own side's candidate (Iyengar and Sean Westwood, 2015). That is a task in a study, not life outside it. And experiments that undid about three decades' worth of dislike shifted support for democratic norms by no detectable amount (David Broockman, Joshua Kalla and Westwood, 2023): a null on one short-run route.

**Study 3: a measure wrong by construction.** Gentzkow, Shapiro and Matt Taddy (2019) ask [how well a neutral listener could guess](../reference.md#language-partisanship) a member of Congress's party from one minute of speech: about .54 in the 1870s, .57 by 1990, **.73** by 2007–09, where **.50 is guessing** (it is a guessing rate, not a share of speech). The obvious estimator finds recent speech no more partisan than in the past. It also finds large "differences" when party labels are shuffled at random, because among half a million phrases many are used by one side only by luck.

**In Congress, and on the map.** The House gap, 0.565 in the 92nd Congress and 0.912 in the 119th (file of 22 December 2026), is [1.4](01-04-ideal-points-reading-ideology-from-votes.md)'s. Each member has one score for a career, so the growth is replacement by construction, and the gap mixes views, [pressure](../reference.md#party-influence-dispute) and [agenda](../reference.md#selected-agenda). [Who lives near whom, and who reads what](../reference.md#residential-and-media-segregation), are different facts: Americans who move do land nearer their own side, but about five times too weakly to sustain the map (Gregory Martin and Steven Webster, 2020), and online news audiences were far less segregated than neighbours, co-workers and family (Gentzkow and Shapiro, 2011).

**The crux.** Is sorting polarization? Both sides accept that party and views line up better, and that the gap between the parties' voters grew. They part on whether that deserves the word when the overall spread has barely moved. (Morris Fiorina, Samuel Abrams and Jeremy Pope, 2005, say no.)

**What would move it.** On the facts: the same people followed for years, showing whether views or labels moved first; or a scale with room at the ends, where a stretch would embarrass whoever says views have not spread. On the word: nothing empirical. You may accept every number here and choose either usage, if you say which.

## One gap, two histories

![Three panels of 200 stacked voters coloured by party: at minus 1 and plus 1 before and after sorting, at minus 2 and plus 2 after divergence. Bars show gap, spread and overlap](assets/06-03-fig1.svg)

*Sorimel's voters (invented): the second and third panels have the same gap, and neither the same spread nor the same overlap.*

## Worked examples

**Example 1 (clean): one gap, two histories.** Sorimel has 100 voters at −1 and 100 at +1, in two parties of 100. At first 65 members of the Thimble party stand at −1 and 35 at +1; the Weathervane party is the mirror image. The party means are −0.3 and 0.3.

| | Gap $g$ | Spread | Overlap | Between-party share |
|---|---|---|---|---|
| Before | 0.6 | 1 | .70 | 9% |
| Sorting: 15 people leave each party for the other | **1.2** | **1** | **.40** | **36%** |
| Divergence: nobody switches, every view doubles to ±2 | **1.2** | **2** | **.70** | **9%** |

The Result checks: $1 = 0.64 + 0.6^2$ after sorting, $4 = 3.64 + 0.6^2$ after divergence. The gap doubles both ways, and only the other columns know which happened. (The sorting row was chosen to echo Study 1.)

*Where it stops.* Suppose those 30 people had kept their party and switched views instead. The sorting row would be the same. Only following the same people would tell.

**Example 2 (hard): farther apart and less stuck.** Ebrolin's council has nine members and needs **six** votes to change a policy. Each votes for whatever is closer to their own position, and anyone may propose.

| | Thimble | Weathervane | Party gap | Stuck policies |
|---|---|---|---|---|
| Before | −3, −2, −2, −1 | 0, 2, 2, 3, 3 | 4 | −1 to 2 (width 3) |
| After an election | −6, −5, −4, −1 | 0, 0, 5, 7, 8 | **8** | −1 to 0 (width **1**) |

Support for a move right starts at the right-hand end, so six votes must reach the fourth member from the left. A move left must reach the sixth. A policy between those two is stuck. The parties are twice as far apart and *fewer* policies are stuck: the extremes moved out, one pivot moved in and the other stayed. A policy at 1 was safe before and is not now.

*Turn it round.* If eight votes were needed, the pivots would be the second and eighth members. The stuck interval would grow from −2 to 3 (width 5) to −5 to 7 (width **12**), and more distance would go with more gridlock. The rule decides whose positions matter.

## Watch out

- **You might think a wider gap between parties' voters means voters moved apart, but actually** it can widen with every opinion unchanged. Ask for the overall spread.
- **You might think the thermometer shows neighbours who loathe each other, but actually** it rates a party, and many people picture its politicians.
- **You might think "polarization causes gridlock" is arithmetic, but actually** it is a claim about where the pivots go when parties separate.

## One-liner

> Say which polarization you mean: views spreading, labels matching views, feelings cooling and legislators parting are four claims with four numbers, and a wider gap between party averages cannot say which of the first two happened.

## Problems

**P1 (🟢)** *(Formal (a), (b) · Exegetical (c).)* Two **invented** surveys from Ebrolin rate parties from 0 (cold) to 100 (warm).

(a) Among its partisans, average warmth toward their own party went from 72 to 69 in ten years, and toward the other party from 45 to 30. By how much did the own-minus-other gap grow, and how much of that came through each rating?

(b) In one town, 40 strong partisans have an average gap of 45, and 60 weak partisans an average gap of 15. Later, 30 of the weak ones stop naming a party. Nobody's ratings change. What was the average gap among the town's partisans, and what is it now?

(c) A reporter reads (b) as "partisans are growing more hostile". In one sentence, what happened instead?

**P2 (🟡)** *(Formal.)* Two parties of equal size, equally spread inside. The spread (standard deviation) of all voters' views is 1 in both of two years. The gap between the party means goes from 0.8 to 1.4.

(a) Compute the spread inside each party and the between-party share of variance, in both years.

(b) With an overall spread of 1, what is the largest gap possible, and what would the two parties look like?

(c) Now suppose the truth never moved from the first year (gap 0.8, spread 1). The first survey asked one question, and each answer is the person's view plus independent noise of variance 1. The second survey averaged four such questions, with separate noise in each. What gap and what between-party share does each survey report in a large sample? What should an analyst have done before writing "voters have sorted"?

**P3 (🔴)** *(Formal (a) · Exegetical (b).)* Match the claim to the measure. **Invented** figures for Sorimel, whose two parties have equally many voters:

| | 2000 | 2024 |
|---|---|---|
| Spread of all voters' views | 1.00 | 1.02 |
| Between-party share of that variance | .10 | .35 |
| Partisans' warmth to own party, to other party | 70, 45 | 68, 23 |
| Gap between the parties' legislators (roll calls) | 1.0 | 1.6 |
| Width of the interval of stuck policies | 1.2 | 0.9 |

An editorial makes three claims. (i) "Voters hold more extreme views than a generation ago." (ii) "Neighbours can no longer stand one another." (iii) "With the parties in the chamber this far apart, less can be changed."

(a) Compute the gap between the two parties' voters in each year.

(b) For each claim: name the row that bears on it, say what that row shows, and give one way it could mislead. 150 words or fewer in total.

<details>
<summary>Solutions</summary>

**P1** *(Formal (a), (b) · Exegetical (c))*

(a) Before: $72-45=27$. After: $69-30=39$. The gap grew by 12 points: $+15$ because the other party is rated colder, and $-3$ because the own party is too.

(b) Before: $\dfrac{40\times45+60\times15}{100}=\dfrac{2700}{100}=27$.

After: $\dfrac{40\times45+30\times15}{70}=\dfrac{2250}{70}\approx 32.1$.

**Must hit, strict (a), (b):**

- $+12$, split as $+15$ and $-3$: a cooler own side *narrows* the gap.

- $27$, then about $32.1$, dividing by the 70 partisans who are left.

**Must hit, strict (c):**

- Nobody's feelings changed. The group being averaged did, because the lukewarm left it.

**Accept:** (c) "selection into the label", "a composition effect".

**Wrong turns:** (a) "Both sides like their own party more", when own-party warmth fell. (b) Dividing by 100, which counts people who no longer name a party as partisans with a gap of zero, and gives 22.5.

**Model answer (c):** Thirty lukewarm people stopped calling themselves partisans, so the average is now taken over a keener group, though everyone feels exactly as before.

---

**P2** *(Formal)*

(a) From the Result, $w^2 = \sigma^2-(g/2)^2$.

First year: $w^2 = 1-0.4^2 = 0.84$, so $w \approx 0.92$, and the between-party share is $0.16$.

Second year: $w^2 = 1-0.7^2 = 0.51$, so $w \approx 0.71$, and the share is $0.49$.

(b) $w^2$ cannot be negative, so $g/2 \le 1$ and $g \le 2$. At $g=2$ nothing is left inside: everyone in a party holds the same view, one party at 1 below the overall mean and the other at 1 above.

(c) Noise leaves the means alone, so both surveys report a gap of $0.8$. It adds its own variance to the total: $1$ with one question, $1/4$ with an average of four.

First survey: $\dfrac{0.16}{1+1} = 0.08$. Second survey: $\dfrac{0.16}{1+0.25} = 0.128$.

The reported share rises by 60 percent, though nobody changed a view or a party.

**Must hit, strict:**

- (a) $0.92$ and $0.71$; $0.16$ and $0.49$.

- (b) $2$, with no spread inside either party.

- (c) The gap is $0.8$ in both. The shares are $0.08$ and $0.128$. Noise enters the total variance and not the gap between the means.

- (c) The remedy: compare the same single question at both dates, or estimate the noise and take its variance out of both years.

**Accept:** (c) as the remedy, "use the same number of questions both times", or "compare the gaps, which noise does not touch". Standard deviations given as $\sqrt{0.84}$ and $\sqrt{0.51}$.

**Wrong turns:** (a) Using $g^2$ in place of $(g/2)^2$, which makes the second year's $w^2$ negative. Reading (a) as "voters moved apart": the overall spread is 1 in both years. (c) Dividing the noise's standard deviation, not its variance, by four.

---

**P3** *(Formal (a) · Exegetical (b))*

(a) The share is $(g/2)^2/\sigma^2$, so $g = 2\sigma\sqrt{\text{share}}$.

2000: $2\times1.00\times\sqrt{0.10}\approx 0.63$. 2024: $2\times1.02\times\sqrt{0.35}\approx 1.21$.

**Must hit, strict (a):**

- $0.63$ and $1.21$: the voters' gap nearly doubled.

**Must hit, strict (b):**

- (i) The *spread*. It rose 2 percent, so there is next to no support for the claim. The gap in (a) does not rescue it: with the spread almost flat, that is sorting.

- (ii) The *thermometers*. The own-minus-other gap went from 25 to 45, and 22 points of colder feeling toward the other party account for it (less 2 from the own side). But the row rates a party, not neighbours.

- (iii) The *stuck interval*. It narrowed, which is against the claim. The legislators' gap does not bear on it without the voting rule and the pivots.

- One way each row could mislead, tied to that row.

**Accept:** ways to mislead: (i) questions that allow no extreme answer, or different questions in the two years; (ii) a change of interview mode, a change in who names a party, or "the other party" heard as its politicians; (iii) positions estimated from votes on a chosen agenda, scales that are not comparable between years, or a changed voting rule. Any answer to "so is Sorimel polarized?" passes if it says in which sense.

**Wrong turns:** Using the between-party share for (i): it tracks who belongs to which party, not how extreme anyone is. Using the legislators' gap for (iii), as the editorial does. Reading (ii) as proof about neighbours, because the numbers are large.

**Model answer (b):** (i) The spread. It rose 2 percent, so views are hardly more extreme; the voters' gap nearly doubled because party and views came to match. It would mislead if the questions offered no extreme answers. (ii) The thermometers. The gap rose from 25 to 45, through colder ratings of the other party. But they rate a party, and people may be thinking of its politicians; the claim needs a question about neighbours, worded alike in both years. (iii) The stuck interval. It narrowed from 1.2 to 0.9, so more can be changed, not less. The legislators' gap grew, but the pivots decide, and they moved closer together. It would mislead if the two years' scales were not comparable.

</details>

## Flashback

**From Lesson [6.1](06-01-text-as-data-from-documents-to-a-validated-label.md) (Text as data: from documents to a validated label):** *(Formal (a), (b) · Exegetical (c).)* Which party in **invented** Bunderlow insults its rival more often? A labeller marks 30 percent of party A's 5,000 speeches as insulting, and 24 percent of party B's 5,000. People then hand-code 100 random speeches from each party:

| Who says "insulting"? | both | only the hand code | only the machine | neither |
|---|---|---|---|---|
| Party A | 9 | 3 | 18 | 70 |
| Party B | 22 | 8 | 1 | 69 |

(a) Find each party's corrected share, and the gap (A minus B) before and after correction.

(b) For each party, compare the standard error of the corrected share with that of the hand codes alone. (The machine's share of all 5,000 is known exactly; only the sample is noisy.)

(c) An invented colleague: "The machine read everything, so using it always beats 100 hand codes alone." Two sentences: when does it, and when not?

<details>
<summary>Solution</summary>

(a) *Party A:* hand .12, machine .27 in the sample, so $.30+(.12-.27)=.15$.

*Party B:* hand .30, machine .23, so $.24+(.30-.23)=.31$.

The gap goes from $+.06$ to $-.16$: the sign flips.

(b) Hand minus machine is $+1$, $-1$ or $0$. Its variance is the share of wrong labels less the squared mean; divide the standard deviation by $\sqrt{100}$.

| | corrected | hand codes alone |
|---|---|---|
| Party A | $\sqrt{.21-.15^2}/10=.043$ | $\sqrt{.12\times.88}/10=.032$ |
| Party B | $\sqrt{.09-.07^2}/10=.029$ | $\sqrt{.30\times.70}/10=.046$ |

The machine helps for B and hurts for A.

**Must hit, strict (a), (b):**

- .15 and .31; $+.06$, then $-.16$.

- .043 against .032; .029 against .046.

**Must hit, strict (c):**

- The [correction](../reference.md#hand-coded-correction) swaps the noise of the thing counted for the noise of the machine's mistakes. It wins only where the mistakes vary less.

**Accept:** dividing by 99. "Use the hand codes alone for A", or "give the machine less weight there".

**Wrong turns:** one pooled correction for both parties, which cancels in the gap and leaves the false $+.06$. "The corrected share for A is biased": both estimates are right on average, because the sample is random. Trusting accuracy: a labeller that is right 90 percent of the time would still hurt if 5 speeches in 100 were insulting.

**Model answer (c):** It does where its mistakes vary less than the thing counted, as for B, with 9 wrong labels against 30 insulting speeches. Where insults are rare and false alarms common, as for A (21 wrong labels against 12), the corrected share is still right on average but noisier than the hand codes.

</details>

## Connections

- **Backward:** [1.4](01-04-ideal-points-reading-ideology-from-votes.md) built the scale behind the legislators' gap, and what it cannot say about views carries over. [6.1](06-01-text-as-data-from-documents-to-a-validated-label.md) and [6.2](06-02-scaling-and-topics-measures-nobody-labelled.md) made language a measure; Study 3 shows one that needs correcting before it is read. [5.6](05-06-what-economic-shocks-do-to-votes.md) asked whether trade shocks pushed votes [to the right or apart](../reference.md#rightward-or-polarized): the same question of which claim an outcome supports.
- **Forward:** The estimates here reached print. [6.4](06-04-what-filtering-does-to-a-literature.md) asks what that filter does to a literature, and [6.5](06-05-the-replication-and-pre-registration-turn.md) what can be done about it.
- **Sideways:** Three courses sent you here. [`comparative-politics` 4.8](../../comparative-politics/lessons/04-08-explaining-and-measuring-backsliding.md) reports the argument that hostility between voters lets backsliding go unpunished: that is the thermometer's sense, not the spread's. [`political-institutions` 4.4](../../political-institutions/lessons/04-04-party-systems.md) places [party systems](../../political-institutions/reference.md#moderate-and-polarized-pluralism) by the distance between parties, which says nothing about how alike each is inside. In [`political-economy` 2.1](../../political-economy/lessons/02-01-the-downsian-spatial-model.md) platforms converge on the [median voter](../../political-economy/reference.md#median-voter-theorem); as far as roll calls can show, the parties in Congress do not. The word has other lives: a deliberating group's drift in [`political-philosophy` 5.3](../../political-philosophy/lessons/05-03-deliberative-vs-aggregative-democracy.md), and districts hit by trade moving apart in [`international-relations` 5.4](../../international-relations/lessons/05-04-the-politics-of-trade.md).
