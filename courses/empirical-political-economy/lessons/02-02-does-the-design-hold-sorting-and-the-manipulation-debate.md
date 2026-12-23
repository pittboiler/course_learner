# Empirical Political Economy · Lesson 2.2: Does the design hold? Sorting and the manipulation debate

> ⏱ ~15 min · Module 2: Close elections and the regression-discontinuity design · Builds on: [2.1](02-01-the-close-election-rd.md), [1.3](01-03-measurement-before-identification.md), [`econometrics` 4.7](../../econometrics/lessons/04-07-regression-discontinuity.md), [`econometrics` 2.7](../../econometrics/lessons/02-07-multiple-testing-specification-search.md), [`prob-stat-refresher` 4.3](../../prob-stat-refresher/lessons/04-03-hypothesis-testing.md) · Unlocks: [2.3](02-03-do-parties-matter.md), [2.4](02-04-reading-an-rd-study.md), [2.5](02-05-thresholds-that-are-not-two-party-elections.md), [6.4](06-04-what-filtering-does-to-a-literature.md)

## Why this matters

In 1984 the race for Indiana's 8th district in the US House had two winners. The state's recount named the challenger. The House, which judges its own elections, ran a count under different rules, named the incumbent by four votes, and seated the incumbent. [2.1](02-01-the-close-election-rd.md)'s [close-election design](../reference.md#close-election-design) treats the two sides of a zero margin as comparable. If the better-equipped side can turn a narrow loss into a narrow win, they are not, and the jump at zero mixes what winning does with what kind of candidate wins close fights.

## The idea

Suppose nobody can place a race precisely. Then races that end a hair from zero should fall on either side about equally often, and the two groups should look alike in everything settled before the vote. So check two things: how many races fall on each side, and what their pasts look like.

[`econometrics` 4.7](../../econometrics/lessons/04-07-regression-discontinuity.md) introduced both checks in words. This lesson puts numbers on them: how lopsided is too lopsided, how much bias that could mean, and how little a pass may be worth. [Sorting](../reference.md#sorting-at-the-threshold), or "manipulation", here means getting onto the winning side by any route, from hard campaigning to good lawyers; fraud is only one of them.

## The design

**Estimand.** The jump at $M=0$, where $M$ is a party's margin in points, in something the result cannot have changed: the density of $M$ (how many races land at each margin), or a trait fixed beforehand, such as who held the seat. Under a sound design the true value is zero.

**Comparison.** [Bare wins against bare losses](../reference.md#density-test-for-close-elections), within half a point or so. In a wide window a raw count misleads: a party that usually wins has more races at $+5$ than at $-5$ with no sorting at all. So the [density test](../../econometrics/reference.md#mccrary-density-test) of McCrary (2008) fits the density on each side and compares the heights at zero. (Cattaneo, Jansson and Ma, 2020, need no bins.)

**Identifying assumption.** No one can place a race *precisely* on the winning side of zero. *In words:* money, effort and lawyers may all move the vote, as long as nobody can aim for 50.1 percent and be sure of not getting 49.9. Lee and Lemieux's guide (2010) draws the line there: influence is harmless, exact control is not.

**Result 1 (the count).** A party wins $k$ of $n$ close races, with $k>n/2$. If each race is equally likely to fall on either side, independently of the others, the [exact two-sided p-value](../reference.md#exact-binomial-test) is
$$p = 2\Pr\!\left(\text{Bin}(n,\tfrac12)\ge k\right).$$
*In words:* the chance of a split at least this lopsided, in either direction, when nobody sorts. The normal z-test of [`prob-stat-refresher` 4.3](../../prob-stat-refresher/lessons/04-03-hypothesis-testing.md) approximates it, but runs too small when races are few.

**Result 2 (the bias).** On each side of zero a share $s$ of races has a trait, call it "strong", worth $e$ on the outcome whoever wins. A share $a$ of the strong bare losers is turned into winners, and nobody else moves. With $x=sa$,
$$\frac{\text{wins}}{\text{losses}}=\frac{1+x}{1-x},\qquad \text{jump in the strong share}=\frac{2x(1-s)}{1-x^{2}},$$
and the [RD estimate is off](../reference.md#one-way-sorting-bias) by $e$ times that jump. *In words:* the same movement makes the count lopsided and the winners stronger, and the estimate credits winning with what strength did. (P3 derives it.)

A count sees only [net movement](../reference.md#net-movement-only). If reversals run in opposite directions it can stay level while the *kind* of race still jumps. Hence the second check, [balance on predetermined traits](../reference.md#balance-on-predetermined-traits): run the RD on each trait.

**What would falsify it.** A step in the density, or a jump at zero in a predetermined trait, larger than chance allows, after correcting for how many traits were tested (the [false discovery rate](../../econometrics/reference.md#false-discovery-rate)).

*What a failed test shows:* the units differ at zero, which is evidence of sorting. It does not size the bias in the outcome. Nor is controlling for the trait a cure: that repairs only what was recorded, and a noisy record leaves at least $1-\lambda$ of the bias, where $\lambda$ is the [control's reliability](../reference.md#reliability-of-a-control) ([1.3](01-03-measurement-before-identification.md)). *What a passed test shows:* this check, with this many races, caught nothing. Hartman (2021) therefore proposes [turning the null around](../reference.md#equivalence-test-for-balance), to "the jump is large", so that small samples no longer pass by default.

**Whom it is about.** Each set of elections separately. An imbalance in one legislature is evidence about that legislature.

## The evidence

**The challenge.** Devin Caughey and Jasjeet Sekhon ("Elections and the Regression Discontinuity Design", 2011) compare districts that Democrats barely won and barely lost, [US House, 1942–2008](../reference.md#us-house-imbalance). *Assumption tested:* the two were alike beforehand. In the 85 races decided by less than half a point, the seat was already Democratic in 25 of 43 bare wins (58 percent) and 8 of 42 bare losses (19 percent): a gap of 39 points (standard error about 10, our arithmetic from their Table 2). Winners also had more money, more experience and better expert ratings. Nor, they argue, is this just a slope: the gap is 12 points among races within 2 points of zero, and *grows* as the window narrows to half a point.

The [choice of margin](../reference.md#which-margin-to-test) matters. The density of the *Democratic* margin does not jump, because each party's edge in the seats it already holds cancels the other's. The density of the *incumbent party's* margin does ($t$ above 4).

How would sorting happen? Not mainly in recounts, they argue: of 35 recounted races in a sample, three changed winner (each time to the incumbent). They point to effort up to and on Election Day, when the best-organized campaigns watch the vote come in and can still act. They do not reject the design in general.

**The wider search.** Andrew Eggers and four co-authors ("On the Validity of the Regression Discontinuity Design for Estimating Electoral Effects", 2015) ask the same question of 20 sets of elections in 10 countries: 41,124 races within 10 points, of which 4,212 within one. Does winning now "affect" who held the seat *before*? In the US House, 1946–2010, p runs from 0.00 to 0.07 across seven specifications, so they reproduce the imbalance. In the US House, 1880–1944, it runs from 0.36 to 1.00, and outside the United States no test of this question falls below 0.05. They judge chance the likeliest reason: twenty independent settings with nothing wrong give at least one p-value below 0.05 with probability $1-0.95^{20}=0.64$. A better explanation, they add, could change that view. *One limit,* which a footnote of theirs grants: in some specifications the House imbalance is far rarer than one in twenty (p below 0.001).

**The question about the test.** Brandon de la Cuesta and Kosuke Imai ("Misunderstandings About the Regression Discontinuity Design in the Study of Close Elections", 2016) say that much of this testing checks [the wrong assumption](../reference.md#continuity-and-local-randomization). The design needs average outcomes to be *continuous* at zero, not a lottery inside a window. Under continuity bare winners and losers may differ within any window, provided the difference shrinks to nothing at zero; a difference in means then mistakes a slope for a jump. On Caughey and Sekhon's data, this many of 25 traits jump after a false-discovery correction:

| Method | Within 2 points | Within half a point |
|---|---|---|
| Difference in means | 5 | 10 |
| A straight line on each side | 11 | 0 |
| Local linear, window chosen from the data | 2 | – |

They judge the evidence of sorting considerably weaker than it looked. *What can be answered:* two traits still jump, and a line fitted over a wider window can smooth over trouble that sits within half a point.

**The crux.** Could anyone place those races precisely? Caughey and Sekhon need organized campaigns to be able to, by watching the vote and reacting. Eggers and co-authors reply that a campaign would have to know its vote share to within a quarter of a point, when campaign staff in a 2012 survey missed theirs by 8 points on average; to them the postwar House is the one failure to be expected among twenty settings.

**What would move it.** A mechanism that leaves a trace. An imbalance that followed campaign money, or who runs the count, would embarrass the chance reading; its defenders already reply that such forces should act in US state races too, where nothing shows. Balance in House elections that neither study saw would embarrass the sorting reading; its defenders can reply that few races end that close, so a pass would say little for years.

## Picture

![Two histograms of a party's margin in half-point bins from minus 3 to plus 3. On the left the bars pass smoothly through zero. On the right the bar just below zero is short, the bar just above is tall, and the dark strong part of the bars is small on the losing side and large on the winning side](assets/02-02-fig1.svg)

Invented Akorin (Example 2), expected counts: a density test asks whether the step at zero is larger than chance; only a check on traits sees *which* races moved (the dark parts).

## Worked examples

**Example 1 (clean): is 41 of 64 too many?** In invented Faltremor, 64 races ended within half a point, and the Pebble party won 41 of them, 64 percent.

- *Normal test.* Under the null the mean is 32 and the standard deviation $\sqrt{64/4}=4$, so $z=(41-32)/4=2.25$ and p = 0.024.
- *Exact test.* $2\Pr(\text{Bin}(64,\tfrac12)\ge 41)=0.033$. With the [continuity correction](../../prob-stat-refresher/reference.md#continuity-correction) the normal gives 0.034, so the gap is nearly all that missing half-step.

At 5 percent we reject a smooth density. Yet 41 is the *smallest* count that rejects. If Pebble's true chance in such races were 0.60, a real and sizeable edge, 64 races would reveal it only 30 percent of the time, and 100 races 46 percent. So the test has [little power](../reference.md#power-of-a-density-test) ([defined here](../../prob-stat-refresher/reference.md#type-i-and-type-ii-error-power)), and a pass would have meant little.

**Example 2 (hard): recounts that run one way.** In invented Akorin the Turnstile party has 640 bare wins and 640 bare losses on election night. On each side a quarter of the races have a strong local organization, which is worth 0.4 on the outcome (the chance of winning next time) whoever holds the seat. Half of the strong bare losers get the result reversed. Nobody else does. Suppose also that winning itself does *nothing*.

- *The count.* 160 strong losers, of whom 80 move: 720 wins, 560 losses, a ratio of $9/7$.
- *The traits.* Strong races are $240/720=1/3$ of the wins and $80/560=1/7$ of the losses, a jump of $4/21=0.19$.
- *The bias.* $0.4\times 4/21=8/105=0.076$. The RD reports that winning adds 7.6 points to the chance of winning again. The truth is zero.
- *By Result 2:* $x=\tfrac14\times\tfrac12=\tfrac18$ gives $\tfrac{9/8}{7/8}=\tfrac97$ and $\tfrac{2(1/8)(3/4)}{63/64}=\tfrac{4}{21}$.

Would the count test catch it? Wins are now 56 percent of the window. With 64 such races the test rejects 13 percent of the time; with 400, 68 percent; with all 1,280, 99 percent. In a small study a pass is what we should *expect*, bias and all. And had some reversals run the other way, the count could have stayed level at any sample size while the strong share still jumped.

## Watch out

- **You might think a passed density test clears the design, but actually** it says that this many races showed no net movement. Ask how large a movement they could have missed.
- **You might think 58 against 19 percent is the size of the bias, but actually** it is an imbalance in one trait. The bias depends on what that trait, and whatever travels with it, is worth on the outcome.
- **You might think any difference between bare winners and losers breaks the design, but actually** a slope makes the two sides differ inside every window. The design fails only if something *jumps* at zero.
- **You might think the second study refuted the first, but actually** it reproduces the House imbalance. They disagree about its cause.

## One-liner

> Count the bare wins against the bare losses and compare what was fixed before the vote: a jump in either is evidence that someone can place close races, and the absence of one is only as reassuring as the number of races behind it.

## Problems

**P1 (🟢)** *(Formal.)* In one province of invented Akorin, 12 races ended within a tenth of a point, and the Turnstile party won 10 of them.

(a) Compute the exact two-sided p-value. (You need $\binom{12}{10}=66$, $\binom{12}{11}=12$, $\binom{12}{12}=1$ and $2^{12}=4096$.) Then compute $z$ and the normal p-value, using $\Phi(2.31)=0.9896$. How far off is the normal one, in which direction, and what does it leave out?

(b) In two sentences: what is this result evidence of, and what does it not tell you?

**P2 (🟡)** *(Formal (a) · Exegetical (b).)* Diagnose. From an **invented** appendix:

> "Our estimate compares towns the Pebble party barely won with towns it barely lost. In the 40 closest races Pebble won 23, which does not differ significantly from half (exact p = 0.43). There is therefore no sorting in Faltremor, and our estimate of what a Pebble mayor does to road spending is valid."

With 40 races the exact 5 percent test rejects at 27 or more wins, or at 13 or fewer. If Pebble's true chance of winning such a race were 0.60, the first would happen with probability 0.211 and the second with probability below 0.001.

(a) How often would this test have caught a true chance of 0.60? What does that do to "no sorting"? Two sentences.

(b) Suppose instead there had been 4,000 such races, split almost evenly. Does "valid" follow now? Name one check to add, on what data, and the pattern that would worry you. 80 words or fewer.

**P3 (🔴)** *(Formal.)* Close races are equally common on both sides of zero, and on each side a share $s$ is strong. A share $a$ of the strong bare losers is then turned into winners. Nobody else moves.

(a) With $x=sa$, show that the ratio of wins to losses is $R=(1+x)/(1-x)$ and that the strong share jumps at zero by $2x(1-s)/(1-x^2)$.

(b) You observe $R=1.25$ and know that $s=0.3$. Strength raises the chance of winning next time by 0.3, whoever wins now. Find $x$, the share $a$ of strong losers who were moved, and the bias in the RD estimate.

(c) Someone else sees the same $R=1.25$ and claims there is no bias at all. Describe who must have moved for them to be right, and say why the count cannot decide between you.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) Ten or more wins of 12: $66+12+1=79$ of the 4,096 equally likely outcomes. Doubling for the other tail,
$$p=\frac{2\times 79}{4096}=0.0386 .$$

Normal: the mean is 6 and the standard deviation $\sqrt{12/4}=\sqrt3$, so $z=4/\sqrt3=2.31$ and $p=2(1-0.9896)=0.021$.

The normal value is about half the right size. It treats the count as continuous and leaves out the half-step between 9 and 10: with the continuity correction $z=3.5/\sqrt3=2.02$ and p = 0.043, close to exact.

**Must hit, strict (a):**

- The tail includes 10, 11 *and* 12, and is doubled: 0.039.

- $z=2.31$, p = 0.021: too small, because a count moves in whole steps and the normal curve does not.

**Must hit, strict (b):**

- It is evidence against an even split, that is, against a density of Turnstile's margin that is smooth at zero, in this province.

- It does not measure the bias in any estimate of what winning does. (Also right: it does not say how the races were moved, or that anyone broke a rule.)

**Accept:** "the normal approximation is poor for 12 races", if the direction is right. In (b), a remark that the test takes the 12 races as independent.

**Wrong turns:** using only $\Pr(10)=66/4096$. Forgetting to double. Reading p as the probability that there was no sorting. Answering (b) with "Turnstile cheated": sorting is any route to the winning side.

**Model answer (b):** It is evidence that Turnstile's margin does not have a smooth density at zero in this province: a split this lopsided would be rare if each race were equally likely to fall either way. It does not say how the races came to fall that way, or by how much an estimate of the effect of winning is off.

---

**P2** *(Formal (a) · Exegetical (b))*

(a) Add the two tails: 0.211 plus less than 0.001 is about 0.21, one time in five.

**Must hit, strict (a):**

- The power against 0.60 is about 21 percent, so a true chance of 0.60 would have *passed* about four times in five.

- So failing to reject is not evidence of "no sorting". The honest sentence is "we could not have detected even a sizeable edge".

**Must hit, strict (b):**

- "Valid" still does not follow. The count says how many races Pebble won, not which kind of race.

- Add a check on something fixed before the election: which party held the town, past road spending, campaign money, the candidates' experience. Compare it at zero, with an RD on each trait and not only a difference in means.

- The worrying pattern is a *jump at zero* in such a trait, after allowing for the number of traits tested.

**Accept:** in (a), "the test has little power" with the number; the point that 23 of 40 is itself 57.5 percent, close to the 0.60 it cannot rule out. In (b), an equivalence test, whose null is that the jump is large, *in addition to* a check on traits; or a comparison with a pre-election forecast.

**Wrong turns:** "widen the window to get more races": away from zero the density slopes, so an uneven raw count no longer means sorting. Checking a trait measured *after* the election, which winning may have changed. Saying that the p-value of 0.43 is the probability that the design is sound.

**Model answer (a):** Only about 21 percent of the time. A pass is what we would see four times in five even if Pebble had a 60 percent chance in every close race, so it cannot support "no sorting".

**Model answer (b):** No. An even count shows no net movement; it does not show that the towns Pebble barely won were like those it barely lost. I would run the same regression discontinuity on road spending in the years *before* the election. A jump at zero would worry me, because the election cannot have caused it. I would repeat this for the party previously in office, and correct for testing several traits.

---

**P3** *(Formal)*

(a) Put a mass of 1 on each side of zero. The strong are $s$ on each side, and $sa=x$ of them move from the losing side to the winning side.

*After the move:* winners $1+x$, of whom $s+x$ are strong; losers $1-x$, of whom $s-x$ are strong. So $R=(1+x)/(1-x)$, and the jump in the strong share is
$$\frac{s+x}{1+x}-\frac{s-x}{1-x}=\frac{(s+x)(1-x)-(s-x)(1+x)}{1-x^2}=\frac{2x-2sx}{1-x^2}=\frac{2x(1-s)}{1-x^2}.$$

(b) Solve $R(1-x)=1+x$:
$$x=\frac{R-1}{R+1}=\frac{0.25}{2.25}=\frac19 ,\qquad a=\frac{x}{s}=\frac{1/9}{3/10}=\frac{10}{27}\approx 0.37 .$$

The jump is
$$\frac{2\cdot\frac19\cdot 0.7}{1-\frac1{81}}=\frac{0.15556}{0.98765}=0.1575 ,$$
and the bias is $0.3\times 0.1575=0.047$: the RD overstates the effect of winning by 4.7 points.

**Must hit, strict (a):**

- Movers are added to one side *and* taken from the other, in both the totals and the strong.

**Must hit, strict (b):**

- $x=1/9$, $a\approx 0.37$, jump $0.1575$, bias $0.047$.

**Must hit, strict (c):**

- The movers must have been no different from other bare losers: strong in the same proportion $s$ (or: moved regardless of strength). Then the strong share is $s$ on both sides, and the jump and the bias are zero.

- The count records only how many races moved on balance, not which ones. Both stories give 1.25.

- What decides is the trait itself, compared at zero.

**Accept:** in (c), "strength is worth nothing on the outcome" as another way to have no bias, if the answer adds that a count cannot show that either. Small rounding differences.

**Wrong turns:** using $R=1+x$, which forgets that the losers shrink (it gives $x=0.25$). Taking $x$ for the share of *strong* losers moved: that is $a$. In (c), answering "the test had too little power": here $R$ is taken as known.

**Model answer (c):** They are right if the races that moved were an ordinary mix, 30 percent strong like all the others. Then winners and losers are still 30 percent strong, and nothing that matters for the outcome jumps. My bias rests on an assumption, that only the strong move. The count cannot test it, because it registers the number of races that crossed zero and not their type.

</details>

## Flashback

**From Lesson [1.4](01-04-ideal-points-reading-ideology-from-votes.md) (Ideal points: reading ideology from votes):** *(Formal (a), (c) · Exegetical (b).)* An invented memo on the assembly of Induvane: "On whipped votes the averages of party A and party B lie 1.5 apart; on free votes, scaled separately, 2.4. So whips pull the parties together."

Two independents, pressed by no leader, score −0.1 and 0.4 on the whipped scale, −0.3 and 0.7 on the free one. Suppose leaders push every whipped vote by the same $s$, party A left and party B right, and nobody's views change. Ignore estimation error.

(a) On one common scale, what do whips do to the gap? Find $s$ and the share of the whipped gap that is pressure.

(b) "Both numbers come from the votes," says the author. Which part does not, and how did it mislead? One sentence.

(c) If leaders press on free votes too, the same way but less, is your share too high or too low, and why? One sentence.

<details>
<summary>Solution</summary>

(a) The independents are [bridging members](../reference.md#bridging-members). They lie $0.5$ apart on the whipped scale and $1.0$ on the free one, so a whipped unit is worth two free units. On the whipped scale the free gap is $2.4/2 = 1.2$.

Whips *widen* the gap, from $1.2$ to $1.5$. Each party is pushed by $s$, in opposite directions, so $2s = 0.3$ and $s = 0.15$. The share is $0.3/1.5 = 1/5$.

*Check on the free scale:* $3.0$ against $2.4$, $s = 0.3$, share again $1/5$.

**Must hit, strict (a):**

- The stretch comes from the independents. (The shift cancels in a gap.)

- The memo's sign is wrong: $1.2$ against $1.5$. The gap grows by $2s$, not $s$; the share is $1/5$.

**Must hit, strict (b):**

- The unit of each scale, which its scaler chose. A free-scale unit is only half as long, so the smaller gap got the bigger number.

**Must hit, strict (c):**

- Too low: the free gap already contains some pressure, and the subtraction misses that part.

**Accept:** $s = 0.3$ if the free scale is named. In (c), algebra: a push $s'$ on free votes leaves $2(s - s')$, not $2s$.

**Wrong turns:** $2.4 - 1.5 = 0.9$, which subtracts two units. In (b), "the votes are noisy": true, but not what turned the sign.

**Model answer (b):** Each scaler picked a unit, and the free scale's is half the length, so 2.4 of them is a shorter distance than 1.5 of the others.

**Model answer (c):** Too low, because free votes would then show views plus some pressure, and I would have counted that pressure as distance between views.

</details>

## Connections

- **Backward:** [2.1](02-01-the-close-election-rd.md) assumed that nothing else jumps at zero; this lesson tests it. The warning about controlling for a trait you measured badly is [1.3](01-03-measurement-before-identification.md)'s, and the habit of asking who chose the treatment, and what they knew, is [1.2](01-02-why-political-treatments-are-never-assigned.md)'s, carried to the last hour of a campaign.
- **Forward:** [2.3](02-03-do-parties-matter.md) meets a problem these checks miss, candidates who differ although their districts do not. [2.4](02-04-reading-an-rd-study.md) adds the donut, placebo cutoffs and ties settled by lot. [2.5](02-05-thresholds-that-are-not-two-party-elections.md) carries the count to towns whose official population sits just above a legal threshold. [6.4](06-04-what-filtering-does-to-a-literature.md) looks for a jump in another density, that of published test statistics.
- **Sideways:** the density test and balance are [`econometrics` 4.7](../../econometrics/lessons/04-07-regression-discontinuity.md)'s, where firms bunch below 50 employees; there the movement ran one way and the count was enough. Correcting for 25 traits is [`econometrics` 2.7](../../econometrics/lessons/02-07-multiple-testing-specification-search.md). In [`comparative-politics` 3.4](../../comparative-politics/lessons/03-04-hybrid-regimes.md) "manipulation" means what rulers do to elections, a different subject under the same word.
