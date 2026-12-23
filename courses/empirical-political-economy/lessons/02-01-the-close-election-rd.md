# Empirical Political Economy · Lesson 2.1: The close-election RD

> ⏱ ~15 min · Module 2: Close elections and the regression-discontinuity design · Builds on: [1.1](01-01-what-an-empirical-political-economy-paper-claims.md), [1.2](01-02-why-political-treatments-are-never-assigned.md), [`econometrics` 4.7](../../econometrics/lessons/04-07-regression-discontinuity.md), [`political-economy` 2.4](../../political-economy/lessons/02-04-valence-and-citizen-candidates.md) · Unlocks: [2.2](02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [2.3](02-03-do-parties-matter.md), [2.4](02-04-reading-an-rd-study.md), [2.5](02-05-thresholds-that-are-not-two-party-elections.md)

## Why this matters

In 2024 about 96 percent of the US House members who sought reelection won it. It is tempting to read that as what holding office is worth. But [a reelection rate is not an effect](../reference.md#reelection-rate-is-not-an-effect): those members were already the stronger candidates in the friendlier districts, and any who expected to lose could retire before the count. The question is what the same districts would have done next time had the other side won this time.

## The idea

Nobody assigns victories. Parties win where they were already strong ([selection into political treatment](../reference.md#selection-into-political-treatment), [1.2](01-02-why-political-treatments-are-never-assigned.md)), so their later success there says little about what winning did for them.

Now look only at the edge. A district the party won by half a point and one it lost by half a point can be much alike, yet one has the party in office for a full term and the other does not. Move along the scale of margins, from narrow losses to narrow wins. If the party's *next* result climbs smoothly and then jumps at zero, the jump is the work of winning, because winning is what switched on there.

This is the [regression discontinuity](../../econometrics/reference.md#regression-discontinuity) (RD) of [`econometrics` 4.7](../../econometrics/lessons/04-07-regression-discontinuity.md), which we use and do not re-derive. Treatment switches on when a running variable passes a cutoff; fit a line on each side, near the cutoff; the gap between the lines there is the effect, for units at the cutoff. What needs care is the politics: whose win, whose next result, and an effect of what.

## The design

**Estimand.** The effect on a party's result in a district at the next election, $Y$, of having narrowly won that district rather than narrowly lost it: $\tau=E[Y(1)-Y(0)\mid M=0]$. This is the party's [incumbency advantage](../reference.md#incumbency-advantage).

**Comparison.** The [close-election design](../reference.md#close-election-design) sets districts the party just won against districts it just lost. The running variable $M$ is the party's [margin of victory](../reference.md#margin-of-victory), its vote share minus its strongest rival's, and $D=1$ when $M>0$. (`econometrics` 4.7 writes $X$ for the running variable and $c$ for the cutoff; here $c=0$.)

**Identifying assumption.** $E[Y(1)\mid M=m]$ and $E[Y(0)\mid M=m]$ are continuous in $m$ at zero.

*In words:* average potential results change smoothly as the margin passes zero; nothing else about districts jumps exactly where winning does. As `econometrics` 4.7 says, that is weaker than calling close races coin tosses. [2.2](02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) argues over the difference.

**Result.** Fit $a_- + b_-M$ to races with $-h\le M<0$ and $a_+ + b_+M$ to races with $0<M\le h$, where $h$ is the bandwidth. The estimate is $\hat\tau=\hat a_+-\hat a_-$.

*In words:* compare where the two lines arrive at zero, not the raw averages of the two sides.

**What the jump bundles.** Everything that switches on with a win: the person (name, record, staff), the label (being the party in office), and what the office itself brings. The jump adds up these [personal and partisan parts](../reference.md#personal-and-partisan-advantage). (A win also changes who runs later, even which relatives do, as Pablo Querubín (2016) finds in the Philippines; so a jump two elections on is no longer the effect of this win alone.)

**Result (who runs again).** The [party's next result and the candidate's](../reference.md#party-level-and-candidate-level-outcomes) are different estimands. A party usually contests the district again; a beaten candidate often quits. Suppose winning raises the share of candidates who run again from $s_0$ to $s_1$, and nobody runs *only* after losing. Call those who would run either way *steady*, and those who run only after a win *drawn in*. Among candidates who did run, the winners' success rate minus the losers' is

$$\tau_{\text{steady}}+\frac{s_1-s_0}{s_1}\,\bigl(p_{\text{drawn}}-p_{\text{steady}}\bigr),$$

where $\tau_{\text{steady}}$ is the effect of winning on steady candidates, and the $p$'s are the two groups' success rates after a win.

*In words:* the comparison adds to the effect a term for *who else is now in the sample*. [Conditioning on running again](../reference.md#conditioning-on-running-again) selects on something winning changed, so continuity no longer helps: the mix of people jumps at zero. As Lee (below) notes, even a true experiment would be spoiled this way.

**What would falsify it.** A jump at zero in something settled before the election. The party's share at the *previous* election is the natural check.

**Whom it is about.** Districts where the margin was near zero, and there are few. Of 435 US House races, 6 had a margin under 1 point in 2024 and 11 in 2022; under 5 points, 37 in each year (margins as a share of all votes for candidates). The estimate is silent about safe seats.

## The evidence

**David Lee**, "Randomized Experiments from Non-random Selection in U.S. House Elections" (*Journal of Econometrics*, 2008). *Compared:* districts that Democrats barely won and barely lost, by the Democratic share of the vote at the next election, 1948–1998. *Assumption:* apart from who won, nothing about districts jumps at the line. *Estimate:* 0.077, that is 7.7 points of the vote (standard error 0.011; 6,558 district elections). It comes from a fourth-order curve fitted to all the races, not a line near zero, a choice [2.4](02-04-reading-an-rd-study.md) examines. *Check:* the same regression on the *previous* election's share finds a gap of only 0.002 (0.011).

*Critique.* This is the party's advantage, so it cannot say whether voters reward the member or the label; and a flexible curve lets landslides influence the height at zero. *Reply.* Lee chose the party on purpose: candidates drop out selectively, and a party's result is recorded whoever its nominee is. And on his data a local line gives 0.082 (0.008), in Andrew Gelman and Guido Imbens's re-analysis (*Journal of Business & Economic Statistics*, 2019), so the figure does not hang on the curve.

**Marko Klašnja and Rocío Titiunik**, "The Incumbency Curse" (*American Political Science Review*, 2017). *Compared:* Brazilian towns where the party holding the mayor's office barely kept it and barely lost it, 1996–2012, by whether that party won the next race (not running counts as not winning). *Assumption:* apart from who won, nothing about towns jumps at the line. *Estimate:* $-0.14$ from local lines, that is a chance of winning 14 points *lower* (robust, bias-corrected 95 percent interval from $-0.209$ to $-0.095$; 2,645 holds and 2,378 losses within 13.55 points of zero). For four single parties, in office before or not, the estimates run from $-0.03$ (interval from $-0.104$ to $0.036$) to $-0.20$. This is an [incumbency disadvantage](../reference.md#incumbency-disadvantage). Their explanation is weak parties plus term limits: a mayor who cannot run again has little reason to protect the label.

*Critique.* The close races identify the drop, not its cause: no election made parties weak or limits bind. *Reply.* The authors derive the pattern from a model and report negative effects in five other Latin American countries. That is support for the explanation, not identification of it.

Others ask related questions. Gelman and Gary King (1990) estimate, by regression, how much better a sitting legislator does than the same party's candidate for an open seat: a different estimand. Yogesh Uppal (2009) finds a disadvantage for *candidates* in Indian state elections.

**The crux.** What produces the jump: the person who holds the seat, or the label they hold it under? Close races alone cannot say, because both change at zero.

**What would move it.** Races where one changes and the other does not. Anthony Fowler and Andrew Hall (2014) combine close races with [term limits](../reference.md#term-limit-test) in US state legislatures; where the member may not return, only the label is left. They find a personal advantage, and a partisan one they cannot tell from zero. Robert Erikson and Titiunik (2015) show that the jump counts the personal part *twice*, since each side of the line has its own incumbent next time; they use seats that were open at the first election, where no sitting member's quality muddies the count. One answer to the term-limit comparison: a member who may not run again also behaves differently, which is the very point of the Brazilian explanation.

## Picture

![Six points of simulated data, three left of a vertical line at a margin of zero and three right of it, with a rising straight line fitted on each side; the left line reaches zero at 45.25, the right line at 52, and a bracket marks the gap of 6.75 points](assets/02-01-fig1.svg)

The effect is a height at one point, $M=0$, not the distance between two clouds (invented data, from Example 1).

## Worked examples

**Example 1 (clean): two lines and a gap.** In **invented** Dorimast, take the Causeway party's margin $M$ in points, group races into six equal-sized bins, and record Causeway's average share of the vote, in percent, at the *next* election in the same districts.

| Margin $M$ | $-5$ | $-3$ | $-1$ | $1$ | $3$ | $5$ |
|---|---|---|---|---|---|---|
| Next share | 41 | 44 | 44 | 54 | 53 | 58 |

*Left line.* Means: $M=-3$, share $43$. Slope: $\frac{(-2)(-2)+0(1)+2(1)}{4+0+4}=0.75$. Height at zero: $43+0.75\times3=45.25$.

*Right line.* Means: $M=3$, share $55$. Slope: $\frac{(-2)(-1)+0(-2)+2(3)}{8}=1$. Height at zero: $55-1\times3=52$.

*Jump.* $52-45.25=6.75$ points. *Check:* one regression of the share on $D$, $M$ and $D\times M$ gives 6.75 as the coefficient on $D$.

*Reading it.* Barely winning a Dorimast district raises Causeway's next share there by about 6.75 points, through member, label and office together. That holds for districts near a tie, not for Causeway's safe seats.

**Example 2 (hard): losers who do not come back.** In **invented** Zanimor, follow the Windmill party's *candidates* from 200 very close races, 100 barely won and 100 barely lost. Suppose rates are flat near zero, so that raw rates are the heights at zero, and set sampling error aside.

| | Run again | Win next time |
|---|---|---|
| 100 bare winners | 90 | 63 |
| 100 bare losers | 60 | 36 |

Counting not running as not winning, the gap is $0.63-0.36=0.27$. That is a sound estimate of a mixed thing: the effect of winning on *running and* winning.

A referee objects: "Restrict to those who ran again, so that you compare like with like." That gives $63/90-36/60=0.70-0.60=0.10$. But it does the opposite. If nobody runs only after losing, 60 of each 100 are steady, and the other 30 winners who ran were drawn in by winning.

What did winning do for the steady? (Lee, too, singles out this group, in a footnote.) Ask how many of the 63 victories are theirs. At most 60. At least $63-30=33$, if every drawn-in candidate won. So their success rate after a win lies between $33/60=0.55$ and $1$, against $0.60$ after a loss. The effect of winning on them lies between $-0.05$ and $+0.40$: [the bounds](../reference.md#bounds-for-candidates-who-run-either-way) do not even settle its sign.

*A world that shows it.* Let steady candidates win $0.56$ after a win and $0.60$ after a loss, so office *hurts* them by $0.04$, and let drawn-in candidates win $0.98$. All four counts come out as in the table (steady wins $33.6$, drawn-in $29.4$, total $63$), and the formula gives $-0.04+\frac{30}{90}(0.98-0.56)=+0.10$.

## Watch out

- **You might think** a 96 percent reelection rate measures the advantage of office, **but actually** it has no comparison group, and it leaves out members who saw defeat coming and retired.
- **You might think** Lee's 7.7 points is what a sitting *member* gains, **but actually** it is what the *party* gains, by member, label and office together.
- **You might think** restricting to candidates who run again makes the comparison fairer, **but actually** running again is a result of winning, so the restriction brings [selection bias](../../econometrics/reference.md#selection-bias) back in.
- **You might think** opposite signs in the US and Brazil show what weak parties do, **but actually** the difference in sign is a finding and the reason for it is an argument: the two countries differ in much else, and one outcome is a vote share, the other a win.

## One-liner

> A close-election jump is the effect of barely winning on the party's next result, in districts near a tie, by every path that a win opens; it does not say which path, and it breaks if you keep only those who came back.

## Problems

**P1 (🟢)** *(Formal.)* Read the estimate. In **invented** Dorimast, lines fitted to all races within 10 points give Causeway's chance of winning a district's *next* election as $0.38+0.6M$ for $M<0$ and $0.47+0.1M$ for $M>0$, where $M$ is its margin now, as a fraction ($0.05$ is five points).

(a) Compute the RD estimate, with its units.

(b) One sentence each: what is it the effect of, and on whose result? Which districts is it about? Is the slope $0.6$ an effect of anything?

**P2 (🟡)** *(Exegetical.)* Diagnose. An **invented** press note from Zanimor's assembly: "Voters know value when they see it. Of the members who sought another term this year, 94 percent won it. A newcomer in a two-way race starts with an even chance, fifty percent. Holding office is therefore worth 44 points: people watch their member at work, and they reward what they see."

In 150 words or fewer: (i) name the comparison the note actually makes; (ii) give two reasons why the 44 points is not the effect of holding office; (iii) describe the comparison that would answer the question, and say for whom its outcome must be recorded.

**P3 (🔴)** *(Formal.)* Derivation. In Dorimast's two-party races, look at seats that were *open* at the first election, so that next time every sitting member is a new one. Holding the seat then adds $w$ points to the vote share of the party that holds it, whoever runs. If its member runs again, that adds a further $g$ points. A share $r$ of members run again, whichever party won. Apart from these, a party's expected next share is smooth in its first margin.

(a) Show that the jump at zero in Causeway's next vote share is $2w+2rg$.

(b) In most districts $r=0.8$ and the jump is $7.0$ points. In districts whose members may serve only one term, it is $0.6$. Compute $w$ and $g$.

(c) In one or two sentences: which assumption lets you combine the two kinds of district, and why might it fail?

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) The left line reaches zero at $0.38$, the right line at $0.47$. The estimate is $0.47-0.38=0.09$: nine percentage points of winning chance.

(b) It is the effect of Causeway's barely winning a district now rather than barely losing it, on *Causeway's* chance of winning that district next time, whoever its candidate is. It is about districts with margins near zero. The slope is not an effect: it describes how districts with different margins differ.

**Must hit, strict (a):**

- The gap between the two intercepts, $0.09$, in percentage points of the chance of winning (not of vote share).

**Must hit, strict (b):**

- The treatment is a bare win against a bare loss; the result is the *party's*, not the member's.

- The population is districts near a tie.

- The slope compares different districts and has no causal reading here.

**Accept:** "the party's incumbency advantage at the threshold"; "9 points" with the outcome named.

**Wrong turns:** evaluating each line at the edge of the window, or averaging along it. "Members gain nine points." "Nine percent": $0.09/0.38$ is a rise of about 24 percent. Reading $0.6$ as the return to one more point of margin.

---

**P2** *(Exegetical)*

**Must hit, strict:**

- (i) Sitting members who ran again are compared with an *assumed* benchmark of 50 percent, not with any similar districts that the member's party lost.

- (ii) Two of these three. Members sit where their party, or they themselves, were already strong, so many would win without the advantages of office. Members who expect to lose retire, so 94 percent describes only those who chose to run. The 50 percent is no counterfactual: nothing says that these members, out of office, would have had an even chance in these districts.

- (iii) Districts barely won against districts barely lost, with the next result recorded for *every* such district (the party's result, whether or not the same candidate returns).

**Accept:** "selection into winning" and "selection into running" for (ii); for (iii), candidate-level outcomes, if not running is counted as not winning and the answer says so.

**Wrong turns:** "The sample is too small": size is not the trouble, and a larger assembly would repeat the error. Comparing members who ran again with losers who ran again. Disputing only the last clause (why voters reward members), which is a further claim about mechanism; the 44 points fails before it.

**Model answer:** (i) The note compares members who chose to run again with an assumed fifty-fifty newcomer. No district that a member's party lost appears anywhere. (ii) First, members hold seats where they or their party were already strong, so many would have won again without holding office. Second, members who foresaw defeat could retire, so the 94 percent is computed among the confident. (iii) Compare districts a party barely won with districts it barely lost, and take the jump at a margin of zero in that party's result at the next election. Record that result for every district, including those where the first candidate did not return, because running again is itself affected by winning.

---

**P3** *(Formal)*

(a) *Setup.* Let $v$ be Causeway's expected next share at a first margin of zero, before anyone's advantage is added. By smoothness, $v$ is the same just left and just right of zero.

*After a bare win* Causeway holds the seat. Its share gains $w$ for sure, and $g$ if the member runs, which happens with probability $r$. Expected share: $v+w+rg$.

*After a bare loss* the rival holds the seat, and the *rival's* share gains $w+rg$. With two parties, shares sum to 100, so Causeway's falls by the same amount: $v-w-rg$.

*Jump.* $(v+w+rg)-(v-w-rg)=2w+2rg$. ∎

(b) Where members may not run again, $r=0$ and the jump is $2w=0.6$, so $w=0.3$ points. Elsewhere $2(0.3)+2(0.8)g=7.0$, so $g=\frac{7.0-0.6}{1.6}=4.0$ points.

(c) The value of the label, $w$, must be the same in both kinds of district. It might fail because a member who cannot run again may do less for the party's name, or because the places that adopted limits differ.

**Must hit, strict:**

- (a) Each side of zero has its own incumbent, so the advantage enters once with a plus and once with a minus. The common $v$ comes from continuity.

- (b) $w=0.3$, $g=4.0$, in points of vote *share*.

- (c) Equal $w$ across the two kinds of district, with one reason it could differ.

**Accept:** in (c), "the districts are alike except for the limit".

**Wrong turns:** a jump of $w+rg$, which forgets that the loser's side faces an incumbent. In (b), forgetting $r$ and getting $g=3.2$. In (c), requiring equal $g$: the one-term districts have $r=0$, so $g$ never enters there. In (c), naming only continuity, which each jump needs separately but which does not let you subtract one from the other.

**Model answer (c):** Subtracting the two jumps isolates the personal part only if the label is worth the same $w$ in both kinds of district. A member who can never run again has less reason to protect the label, so $w$ may be lower there; then the subtraction credits part of the label's value to the person.

</details>

## Flashback

**From Lesson [1.3](01-03-measurement-before-identification.md) (Measurement before identification):** *(Formal (a), (b) · Exegetical (c).)* A polling firm asks equally many people in the East and the West of invented Grenumal whether they signed a petition against the president: 24 percent say yes in the East, 18 in the West. Nobody claims a signature falsely, but some signers say no. The firm reports: "We checked every respondent against the list of signatures. Four in ten signers, over both regions, had denied it. Dividing by 0.6, 40 percent signed in the East and 30 in the West: the East leads."

(a) Show that these figures fix the *sum* of the two true rates, and find it.

(b) Suppose the West in truth leads by 10 points. What share of signers said no in each region?

(c) Two sentences: why can dividing by 0.6 never change which region leads, and what should the firm compute from the same check?

<details>
<summary>Solution</summary>

(a) Take 100 respondents per region. Then $24+18=42$ admit signing, and they are $1-0.4=0.6$ of all signers. So there are $42/0.6=70$ signers, and the two true rates sum to 70 percent, however they are split.

(b) A sum of 70 and a lead of 10 give 40 in the West and 30 in the East. Hence $e_1=1-\tfrac{24}{30}=0.20$ in the East and $1-\tfrac{18}{40}=0.55$ in the West.

*Check:* $6+22=28$ signers deny it, and $28/70=0.4$, the firm's own figure. Its corrected rates are the true ones with the regions swapped.

**Must hit, strict (a), (b):**

- 70; 0.20 in the East, 0.55 in the West.

**Must hit, strict (c):**

- One factor for both regions stretches the gap and keeps its sign. It is right only if signers deny at the same rate in both.

- The denial rate *by region*, each report then divided by one minus its own.

**Accept:** in (c), reading each region's rate straight off the list of signatures.

**Wrong turns:** averaging 0.20 and 0.55 to get 0.375: the pooled rate weights each region by its signers. "A bigger sample": this error does not average out. "Errors in a yes/no answer only shrink a gap": that needs [equal rates](../reference.md#misclassified-binary-variable) in both groups.

**Model answer (c):** Dividing both reports by the same number stretches the gap but cannot turn it round, so the firm has assumed that signers are equally shy in both regions. It should compute the share of signers who denied it separately for East and West, and correct each report with its own region's share.

</details>

## Connections

- **Backward:** [1.1](01-01-what-an-empirical-political-economy-paper-claims.md) asked for the [estimand](../reference.md#estimand) first, and here "incumbency advantage" turned out to name three: the party's, the candidate's, and the sitting legislator's over a fellow partisan. [1.2](01-02-why-political-treatments-are-never-assigned.md)'s [question](../reference.md#who-chose-the-treatment), who chose the treatment, gets a hopeful answer near zero: nobody quite could.
- **Forward:** [2.2](02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) asks whether that hope holds, with a [density test](../reference.md#density-test-for-close-elections) and a dispute over [sorting](../reference.md#sorting-at-the-threshold). [2.3](02-03-do-parties-matter.md) puts policy on the vertical axis, [2.4](02-04-reading-an-rd-study.md) varies the [bandwidth](../reference.md#bandwidth-sensitivity), and [2.5](02-05-thresholds-that-are-not-two-party-elections.md) leaves elections for other thresholds. Term limits return as a treatment in [3.1](03-01-term-limits-and-accountability-tested.md).
- **Sideways:** in [`political-economy`](../../political-economy/lessons/02-04-valence-and-citizen-candidates.md) terms, the personal part is a [valence](../../political-economy/reference.md#valence) edge that comes with office, while voters who keep good members ([sanctioning and selection](../../political-economy/reference.md#sanctioning-and-selection)) make sitting members better on average before office adds anything. Keeping only those who run again is a [bad control](../../econometrics/reference.md#good-and-bad-controls). And [`political-institutions` 2.4](../../political-institutions/lessons/02-04-districts-and-electoral-reform.md) describes how districts are drawn and leaves what a win or a reform *causes* to this course.
