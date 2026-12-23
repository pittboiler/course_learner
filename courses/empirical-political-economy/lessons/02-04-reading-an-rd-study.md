# Empirical Political Economy · Lesson 2.4: Reading an RD study

> ⏱ ~15 min · Module 2: Close elections and the regression-discontinuity design · Builds on: [2.1](02-01-the-close-election-rd.md), [2.2](02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md), [`econometrics` 4.7](../../econometrics/lessons/04-07-regression-discontinuity.md), [`econometrics` 2.7](../../econometrics/lessons/02-07-multiple-testing-specification-search.md), [`institutions-and-development` 6.1](../../institutions-and-development/lessons/06-01-colonial-legacies-what-a-boundary-estimate-identifies.md) · Unlocks: [2.5](02-05-thresholds-that-are-not-two-party-elections.md), [3.1](03-01-term-limits-and-accountability-tested.md), [6.4](06-04-what-filtering-does-to-a-literature.md)

## Why this matters

In 28 US states, a tied race for the state legislature is settled by drawing lots or something similar (National Conference of State Legislatures, page read in December 2026). A lottery at a margin of exactly zero is the experiment that a [close-election design](../reference.md#close-election-design) imitates. Where ties are common, we can run the usual regression and then look up the answer. When five researchers did so with Finnish council elections, the textbook estimate announced an advantage that the lottery did not show.

## The idea

An RD paper rarely prints one number. It prints a table: a wide window and a narrow one, straight lines and curves, corrected and uncorrected. Every row aims at *one* quantity, the jump at zero. Rows differ in how much they lean on races far from zero to guess what happens there.

Far races are tempting: there are many of them, so they make an estimate look precise. They are also least like a tie. [`econometrics` 4.7](../../econometrics/lessons/04-07-regression-discontinuity.md) derived the [trade](../../econometrics/reference.md#bandwidth-and-the-rd-bias-variance-trade): a narrower window cuts bias and costs precision. Here we use it to read other people's tables.

## The design

**Estimand.** The effect of narrowly winning on the outcome, for a race at margin $M=0$. It is the same in every row: changing the bandwidth $h$ changes how well the number is approximated, not what it is.

**Comparison.** Rows of a table: the window $h$, the order of the curve on each side, and whether the interval is corrected for bias. ("Global" means a polynomial fitted to all margins, landslides included.)

**Identifying assumption.** Average potential outcomes are smooth at zero ([2.1](02-01-the-close-election-rd.md)). *In words:* nothing but winning changes abruptly there. No row repairs a failure of this.

**Result.** With a straight line on each side, bias grows like $h^2$ and the standard error shrinks like $1/\sqrt h$. At the window that minimizes mean squared error, bias is, to leading order, exactly [half a standard error](../reference.md#bias-at-the-optimal-bandwidth). The usual interval, the estimate plus or minus 1.96 standard errors, then covers the truth 92 percent of the time, not 95 (Example 2). *In words:* the window that is best for the estimate is too wide for its interval. A [robust bias-corrected interval](../reference.md#robust-bias-corrected-interval) (Calonico, Cattaneo and Titiunik, 2014) subtracts an estimate of the bias, then widens the standard error because the bias had to be estimated. "Robust" here is about bias, not [heteroskedasticity](../../econometrics/reference.md#heteroskedasticity).

**What a curve costs.** Why not let the line bend? Because a [flexible fit can absorb a real jump](../reference.md#flexible-fit-absorbs-a-jump): it can climb steeply near zero and call the jump a slope. The price is noise at the edge. With margins spread evenly over the window, going from a line to a quadratic multiplies the standard error at zero by 1.5, and to a cubic by 2. You have met such a table, and its author's warning: with a flexible function of longitude and latitude, [Dell's](../../institutions-and-development/reference.md#dell-mita-estimate) consumption gap stays about as large but loses significance. The opposite worry, a smooth trend passing for a jump, is the [critique](../../institutions-and-development/reference.md#spatial-noise-critique) of her design. A *global* polynomial adds a second problem. It is a [weighted average of all outcomes](../reference.md#global-polynomial-weights), and landslides can get large, even negative, weights.

**What would falsify it.** Two kinds of trouble, two kinds of check.

- *Is the fit wrong?* Rerun it at a [placebo cutoff](../reference.md#placebo-cutoff), a margin where nobody's status changes. A jump there was made by a bend, or by chance.
- *Is the comparison wrong?* Rerun it on a [placebo outcome](../reference.md#placebo-outcome), something settled before the vote ([2.2](02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md)'s balance checks). Or cut a [donut](../reference.md#donut-rd): drop the races closest to zero, where recounts and litigation bite, and see whether the estimate survives.

**Whom it is about.** [Tied races](../reference.md#effect-at-a-tied-race), at every window. A wide window borrows landslides to estimate the effect *at a tie*. What winning does for a landslide winner is not in the data, and no bandwidth puts it there.

**[How to read the table](../reference.md#how-to-read-an-rd-table)**, in five questions:

1. What jumps, and for whom?
2. How many races lie *inside the window*?
3. Does [halving the window](../reference.md#bandwidth-sensitivity) move the estimate by more than noise? The two rows share races, so if the wide fit is right the change has a standard error of about $\sqrt{s_{\text{narrow}}^2-s_{\text{wide}}^2}$, by the logic of the [Hausman test](../../econometrics/reference.md#hausman-test).
4. Does anything jump that should not?
5. Who chose the window, and does the interval allow for bias?

A specification curve ([`econometrics` 2.7](../../econometrics/lessons/02-07-multiple-testing-specification-search.md)), every defensible window and order, sorted, shows how much the author's choice mattered. It cannot show that the design is valid: all its rows share one assumption.

## The evidence

**Finland: a table with an answer key.** Ari Hyytinen and coauthors ("When Does Regression Discontinuity Design Work?", *Quantitative Economics*, 2018) study council elections with open party lists. Candidates who tie for their party's last seat are separated by lot, which gives a [benchmark at the cutoff](../reference.md#lottery-benchmark). *Compared:* 1,351 candidates in such ties, 1996–2008, lucky against unlucky; then narrow winners against narrow losers by ordinary RD, from 198,121 candidates. *Assumption:* fair lots for the first, smoothness at zero for the second. *Outcome:* elected next time, 0 or 1, so 0.01 is one percentage point.

The lottery says 0.004 (95 percent interval from −0.044 to 0.053). Local lines at two automatically chosen windows say 0.039 (0.011 to 0.068) and 0.052 (0.028 to 0.077). At half those windows the estimates fall to 0.008 and 0.025, and both intervals cover zero. Bias correction gives 0.030 (−0.003 to 0.063) and 0.046 (0.020 to 0.071): the second *still rejects zero*. The count of candidates and, on the whole, the balance checks looked fine. The placebo cutoffs did not: they cast doubt on straight lines at just these windows. The authors' diagnosis is that the outcome bends inside them.

*Critique.* The lottery is noisy too. Its interval contains 0.039, and the two do not differ at the 5 percent level (p = 0.23); 0.052 differs from it only at the 10 percent level. *Reply.* The conclusions still differ: with the lottery as the yardstick, the usual regression would have announced an advantage that the lottery does not show. By our arithmetic, the 0.039 has a standard error of about 0.0145 and sits 2.4 of them from the lottery's estimate, where a well-chosen window should leave a bias of about half of one. And corrected intervals do cover zero once the bias is estimated in an equally narrow window. *For whom:* the last candidate seated from a party's list, in small councils. It says nothing about the US House.

**Lee's House races, six polynomials.** Andrew Gelman and Guido Imbens ("Why High-Order Polynomials Should Not Be Used in Regression Discontinuity Designs", *Journal of Business & Economic Statistics*, 2019) refit [2.1](02-01-the-close-election-rd.md)'s data (US House, 1948–1998, 6,558 races; outcome, the Democratic share next time). Global polynomials of order one to six put the jump anywhere from 0.043 (standard error 0.013) to 0.118 (0.006), up and down as the order rises. A local line gives 0.082 (0.008), a local quadratic 0.070 (0.011). *Critique.* That is one dataset; the trouble needs stretches of margin with few races, or an outcome that bends in the wrong place; and the authors say themselves that their arguments are not formal results. *Reply.* The output cannot tell you which order is right; a window can at least be argued about.

**The published record.** Drew Stommes, P. M. Aronow and Fredrik Sävje (*Research & Politics*, 2023) collect 45 RD studies from three leading political science journals, 2009–2018. Main results land [just above](../reference.md#bunching-in-published-rd-studies) $t=1.96$ far more often than just below, 14 against 5 in their widest comparison. Of the 64 analyses they could rerun, 22 percent had the customary 80 percent power to detect an effect of 0.2 standard deviations. They suspect small samples and selective publication ([6.4](06-04-what-filtering-does-to-a-literature.md)) more than authors shopping for a window.

**The crux.** When a narrow window and a wide one disagree, is the narrow one less biased, or merely noisier?

**What would move it.** A benchmark at the cutoff; more races near zero; a bound on how sharply the outcome can bend, argued before looking. A lottery that sided with the wide window would embarrass anyone who always trusts the narrow one. Finland's sided with the narrow, and a second test agrees: among 463 tied candidates in Colombian local elections (2003–2015), the lottery gives −0.030 (−0.097 to 0.037) for being elected next time, straight lines at an automatic window 0.052 (0.034 to 0.069) (Leandro de Magalhães and coauthors, *Political Analysis*, 2025). For *running* again, an outcome that hardly bends near zero, the two roughly match. The fair reply: both lotteries are noisy, and both concern the last seats on party lists.

## Picture

![Seven estimates of the effect of winning a Finnish council seat on being elected next time, with intervals: the lottery near zero, two conventional estimates clearly above zero, the same two at half the window near zero, and two bias-corrected ones in between](assets/02-04-fig1.svg)

One estimand, seven answers, one of them from an experiment; the shaded band is the lottery's own interval (redrawn from selected estimates in Hyytinen and coauthors, 2018, Tables 2–4).

## Worked examples

**Example 1 (clean): a table where the truth is known.** Hestimor is invented and its data are simulated: 3,000 races, a planted jump of 0.080, and a little curvature that differs across zero (−0.3 below, 0.5 above). Local lines:

| Window $h$ | 0.05 | 0.10 | 0.20 | 0.40 |
|---|---|---|---|---|
| Races inside | 237 | 514 | 1,050 | 1,946 |
| Estimate | 0.094 | 0.108 | 0.064 | 0.050 |
| Standard error | 0.036 | 0.026 | 0.018 | 0.013 |
| Bias built in, $-0.8h^2/6$ | 0.000 | −0.001 | −0.005 | −0.021 |

(The last row is `econometrics` 4.7's formula.) *Which rows miss?* The first three lie about one standard error or less from 0.080. The last has the most races and the smallest standard error, and its interval, 0.024 to 0.076, excludes the truth.

*Would question 3 have warned us?* From 0.40 to 0.20 the estimate moves by 0.014, and that change has a standard error of $\sqrt{0.018^2-0.013^2}\approx0.012$: no alarm, though the wide row is biased. From 0.20 to 0.10 it moves by 0.044, more than twice its noise of 0.019: an alarm, though the bias in both rows is tiny. Neither a quiet check nor a loud one is proof.

*And a polynomial through every race?* At order five, the most lopsided win in the data counts as −8.6 average races in the estimate of what happens at a tie. In a local line with $h=0.10$ it counts as zero.

**Example 2 (hard): what "optimal" leaves behind.** Write the leading bias as $Bh^2$ and the variance as $V/h$. Mean squared error is $B^2h^4+V/h$. Setting its derivative to zero gives a balance that [`statistical-learning` 6.4](../../statistical-learning/lessons/06-04-density-estimation.md) found for a density in one dimension:

$$4B^2h^3=\frac{V}{h^2}\quad\Longrightarrow\quad B^2h^4=\frac14\cdot\frac Vh .$$

Squared bias is a quarter of the variance, so the estimate is centred half a standard error off, whatever $V$ and (nonzero) $B$ are. With $\Phi$ the standard normal distribution function, the interval covers with probability

$$\Phi(1.96-0.5)-\Phi(-1.96-0.5)=0.921 .$$

Now halve the window. Bias falls to a quarter, the standard error rises by $\sqrt2$, their ratio drops to $0.088$, and coverage is $0.949$. The price is an interval 41 percent longer. (In 6,000 simulated studies at each window, coverage was 0.92 and 0.95.)

*Where it strains.* This helps explain why halving the window moved the Finnish estimates toward the lottery's. But half a standard error is not 2.4. The rest is noise in the lottery, or more bend than the automatic rule allowed for; the table cannot say which.

## Watch out

- **You might think** an insignificant narrow row means no effect, **but actually** its interval is wide. Read what it rules out.
- **You might think** "robust" means the result is safe, **but actually** it allows for a bend in the fit. Sorting at zero sits inside every window, so a flat, corrected table can still be wrong.

## One-liner

> Every row of an RD table aims at the same tied race; the wide rows are precise because they borrow from landslides, so ask what the interval leaves out, what moves when the window halves, and what jumps that should not.

## Problems

**P1 (🟢)** *(Formal: read the estimate.)* An **invented** study of council elections in Arbosel estimates the effect of narrowly winning on a party's next vote share, with a straight line on each side of zero. With a window of 15 points it reports 0.060 (standard error 0.020; 940 races). With 7.5 points it reports −0.012 (0.031; 455 races).

(a) Give both 95 percent intervals. Then compute the change between the rows and the standard error of that change, as in question 3 of the reading list.

(b) In two sentences: what may a careful reader conclude, and what not?

**P2 (🟡)** *(Exegetical: diagnose.)* From another **invented** Arbosel study, of who wins a council seat (0 or 1):

> "A party that narrowly wins a seat is 6.4 percentage points more likely to win it again next time. The effect is significant at the 1 percent level and survives controls for turnout, region and income. Three further regressions, reported in the appendix, do not alter this conclusion."

All four regressions fit a straight line on each side of a cutoff, within 20 points of it.

| Row | Outcome | Cutoff | Estimate (standard error) |
|---|---|---|---|
| 1 | Wins the next election | 0 | 0.064 (0.021) |
| 2 | Wins the next election | −25 | 0.052 (0.019) |
| 3 | Wins the next election | +25 | −0.048 (0.021) |
| 4 | Won the previous election | 0 | 0.055 (0.018) |

(a) One line each: what does row 2, row 3 and row 4 show?

(b) Which row speaks against the claim that narrow winners and narrow losers were alike to begin with? Why can the controls not answer it?

(c) Rows 2 and 3 suggest a second reading of row 4. What is it, and which further regression would tell the two readings apart? 80 words or fewer.

**P3 (🔴)** *(Formal: estimator algebra.)* Start from Example 2. An author *doubles* the optimal window, "for precision".

(a) By what factors do the bias and the standard error change, and what is their new ratio?

(b) Find the coverage of the nominal 95 percent interval. ($\Phi(-0.87)=0.192$; treat $\Phi(-4.79)$ as zero.)

(c) Explain to the author, in 60 words or fewer, why the shorter interval is worse news.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) *Wide window:* $0.060 \pm 1.96\times0.020$, from **0.021 to 0.099**.

*Narrow window:* $-0.012 \pm 1.96\times0.031$, from **−0.073 to 0.049**.

*Change:* $-0.012-0.060=-0.072$. *Its standard error, if the wide fit is right:* $\sqrt{0.031^2-0.020^2}=\sqrt{0.000561}=0.024$. The change is about **3 times** its noise.

**Must hit, strict (a):**

- Both intervals; the change of 0.072; the *difference* of the squared standard errors under the root.

**Must hit, strict (b):**

- *May conclude:* the 0.060 depends on races between 7.5 and 15 points from zero, where a bend in the outcome can pass for a jump.

- *May not conclude:* that winning has no effect. The narrow interval still allows anything up to 0.049.

**Accept:** "the wide row is probably biased", if it is tied to the size of the change and not to the loss of significance alone. "The estimate is not robust to the window", if it says why that matters.

**Wrong turns:** "The effect is zero." "The wide row wins because it is significant, and it has twice the races." "The intervals overlap, so the rows agree": every race in the narrow row is also in the wide one, so shared noise cancels in the change. Adding the squares ($\sqrt{0.031^2+0.020^2}=0.037$) treats them as separate samples.

**Model answer (b):** The estimate leans on races 7.5 to 15 points from zero, and it moves by more than chance would explain when they are dropped, so the significant row should not be read as the jump at a tie. The narrow row does not show that winning is worth nothing: it is less biased but noisy, and it is compatible with an effect of almost 5 points.

---

**P2** *(Exegetical, strict)*

**Must hit, strict (a):**

- Row 2: a "jump" ($z=2.7$) at a margin where nobody's status changes. This regression can manufacture jumps.

- Row 3: the same, with the opposite sign ($z=-2.3$). Together: the outcome bends more than straight lines over 20 points allow.

- Row 4: something settled *before* the election jumps at zero ($z=3.1$), by almost as much as the reported effect.

**Must hit, strict (b):**

- Row 4. It is a placebo outcome: winning today cannot change who won last time, so the two sides look different before the "treatment".

- Controls adjust only for what is measured, and only in the form the author gave them. Turnout, region and income do not include the party's past strength, and a jump in one thing that matters makes a jump in unmeasured ones more likely.

**Must hit, strict (c):**

- The second reading: row 4 may be another manufactured jump, from the same bend, and not sorting.

- The test: rerun **row 4** at narrower windows, or with a bias-corrected interval. A jump that fades was a bend; one that stays is a real difference between the two sides.

**Accept:** in (c), a quadratic within the window in place of a narrower one, or a donut or density test *in addition*. In (b), "row 4 shows sorting", provided (c) then reopens it.

**Wrong turns:** "The placebo cutoffs prove there is no effect": they show that this fit cannot be trusted, which leaves the effect unknown. "Row 3 is negative, so it cancels row 2." Asking for more controls. Rerunning only row 1: if it survives a narrow window, row 4 is still unexplained.

**Model answer (c):** The lines misfit by about 0.05 where nothing happens, so row 4's 0.055 may be the same misfit, not a real difference between narrow winners and losers. I would rerun row 4 at 10 and 5 points, with bias-corrected intervals. If it fades, the comparison may be sound and row 1 needs the same treatment. If it stays, the two sides differed beforehand, and no window rescues row 1.

---

**P3** *(Formal)*

(a) Bias is $Bh^2$, so doubling $h$ multiplies it by **4**. The standard error is $\sqrt{V/h}$, so it is divided by $\sqrt2$ (multiplied by **0.707**). The ratio was $\tfrac12$ and becomes

$$\tfrac12\times4\times\sqrt2=2\sqrt2=2.83 .$$

(b) The estimate is centred 2.83 standard errors from the truth, so coverage is

$$\Phi(1.96-2.83)-\Phi(-1.96-2.83)=\Phi(-0.87)-\Phi(-4.79)\approx0.19 .$$

(c) The interval is 29 percent shorter, but it is centred on the wrong number.

**Must hit, strict:**

- (a) Factors 4 and $1/\sqrt2$; ratio 2.83.

- (b) About 0.19.

- (c) The standard error measures noise only. Bias has grown relative to it, so the short interval misses the truth about four times in five.

**Accept:** in (c), any wording that separates noise from bias and uses (b). The general rule: at $\lambda$ times the optimal window the ratio is $\lambda^{5/2}/2$.

**Wrong turns:** multiplying the standard error by $1/2$ (it goes with $1/\sqrt h$). Using $\Phi(1.96)-\Phi(-1.96)$ with a smaller standard error, which gives 95 percent again and hides the point. "Shorter is better, since the estimate barely moves": on average it moves by three times the old bias.

**Model answer (c):** Your standard error counts noise, not bias. Doubling the window cut the noise by 29 percent and quadrupled the bias, which is now almost three standard errors. So the interval is short and centred on the wrong number. It would miss the true effect about four times in five while claiming to miss once in twenty.

</details>

## Flashback

**From Lesson [2.2](02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) (Does the design hold? Sorting and the manipulation debate):** *(Formal (a) · Exegetical (b).)* In invented Kalumend, party A has 80 bare wins (32 in rural seats) and 64 bare losses (16 rural). A study comparing the two reports that narrowly winning adds 5 percentage points to A's chance of winning next time. Suppose the two groups were equally large on election night, with equally many rural seats; recounts then turned some losses into wins, never the reverse. A is 20 points less likely to win a rural seat next time, whoever holds it now. Nothing else differs.

(a) How many results were reversed, and how many of those were rural? Compute the bias and the true effect of winning.

(b) An invented referee: "80 of 144 passes the exact test (p = 0.21), so nobody sorted. If anyone had, the estimate would be too high." Answer each claim in one sentence.

<details>
<summary>Solution</summary>

(a) *Reversals.* Each one adds a win and removes a loss, so it changes the difference by 2. All seats: $(80-64)/2=8$. Rural seats: $(32-16)/2=8$. Every reversed result was rural.

*Bias.* Rural seats are $32/80=0.40$ of the wins and $16/64=0.25$ of the losses, a jump of $0.15$. The bias is $-0.20\times0.15=-0.03$.

*Effect of winning.* $0.05-(-0.03)=0.08$, or 8 points.

*Check with 2.2's [formula](../reference.md#one-way-sorting-bias).* Election night was 72 against 72, with 24 rural seats on each side, so $s=\tfrac13$ and $x=\tfrac{8}{72}=\tfrac19$. The jump is $\dfrac{2\cdot\frac19\cdot\frac23}{1-\frac1{81}}=0.15$.

**Must hit, strict (a):**

- 8 reversed, all 8 rural; bias $-3$ points; effect 8 points.

**Must hit, strict (b):**

- A pass says only that this many races did not reveal net movement; here 8 results moved.

- The sign of the bias depends on what the movers carry. These carried a handicap, so the estimate is too low.

**Accept:** in (b), "the test has [little power](../reference.md#power-of-a-density-test)" (against a true chance of 80/144 it rejects about 23 percent of the time).

**Wrong turns:** reading the gap of 16 as 16 reversals. Answering $5-3=2$ points, as if sorting always flattered the winner.

**Model answer (b):** Eight results were reversed and the test still passed, so with 144 races a pass cannot show that nobody sorted. The reversed seats are ones A tends to lose next time, so moving them lowers the winners' average and raises the losers', and the estimate is 3 points too low.

</details>

## Connections

- **Backward:** [2.1](02-01-the-close-election-rd.md) built the estimate and [2.2](02-02-does-the-design-hold-sorting-and-the-manipulation-debate.md) asked whether the two sides of zero are alike. This lesson read what gets printed. Its placebo outcomes are 2.2's [balance checks](../reference.md#balance-on-predetermined-traits); its half a standard error is the [bandwidth trade](../../econometrics/reference.md#bandwidth-and-the-rd-bias-variance-trade) of [`econometrics` 4.7](../../econometrics/lessons/04-07-regression-discontinuity.md) carried one step further.
- **Forward:** [2.5](02-05-thresholds-that-are-not-two-party-elections.md) takes the five questions to population thresholds, where one estimate halves when the window changes. [3.1](03-01-term-limits-and-accountability-tested.md) leaves RD, but keeps the habit of asking what a comparison is precise *about*. [6.4](06-04-what-filtering-does-to-a-literature.md) works out what bunching just past 1.96 does to a published average.
- **Sideways:** [`institutions-and-development` 6.1](../../institutions-and-development/lessons/06-01-colonial-legacies-what-a-boundary-estimate-identifies.md) sent its tables here: Dell's flexible function of longitude and latitude is question 5, and Kelly's simulated noise is a placebo test. The specification curve is [`econometrics` 2.7](../../econometrics/lessons/02-07-multiple-testing-specification-search.md)'s. And a window is a smoother: [`statistical-learning` 6.4](../../statistical-learning/lessons/06-04-density-estimation.md) sets a bandwidth by the same balance, where the aim is a good fit and nobody reads off an interval.
