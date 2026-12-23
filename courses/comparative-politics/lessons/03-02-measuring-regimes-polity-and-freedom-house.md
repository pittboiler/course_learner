# Comparative Politics · Lesson 3.2: Measuring regimes: Polity and Freedom House

> ⏱ ~15 min · Module 3: Regimes and authoritarian rule · Builds on: [3.1](03-01-what-counts-as-a-democracy.md), [`international-relations` 3.2](../../international-relations/lessons/03-02-kants-peace-and-the-democratic-peace.md), [`political-institutions` 2.1](../../political-institutions/lessons/02-01-measuring-outcomes.md) · Unlocks: [3.3](03-03-regimes-of-the-world-and-the-alternation-rule.md), [4.1](04-01-modernization-theory.md), [4.8](04-08-explaining-and-measuring-backsliding.md)

## Why this matters

Polity5 codes Mexico in 1997 and Russia in 2000 identically: the same codes on all six components and the same score, +6, exactly where [`international-relations` 3.2](../../international-relations/lessons/03-02-kants-peace-and-the-democratic-peace.md)'s democratic-peace count starts calling a state a democracy. Freedom House rated the first 3 for political rights and 4 for civil liberties, the second 5 and 5 (1 is most free). Before a finding about democracy can be checked, someone must say what the number counted.

## The idea

An index turns a definition of a [regime](../reference.md#regime) type ([3.1](03-01-what-counts-as-a-democracy.md)) into three decisions, the checklist Munck and Verkuilen ("Conceptualizing and Measuring Democracy", 2002) made standard: which components to score, how to combine them (the [aggregation rule](../reference.md#aggregation-rule)), and where, if anywhere, to cut the result into categories. Indices disagree when they count, add or cut differently, as [`political-institutions` 2.1](../../political-institutions/lessons/02-01-measuring-outcomes.md)'s two disproportionality indices did, neither by mistake.

This lesson takes two long-running additive indices: [Polity5](../reference.md#polity5), scoring how executives are chosen and constrained, and Freedom House's [*Freedom in the World*](../reference.md#freedom-in-the-world), scoring rights and liberties. [3.3](03-03-regimes-of-the-world-and-the-alternation-rule.md) adds V-Dem and the dichotomies.

## Source

A data excerpt: Polity5 (p5v2018) and Freedom House ratings from the edition covering each year; the 2025 rows are *Freedom in the World 2026* scores.

| Case-year | Polity5: DEMOC / AUTOC = POLITY | Freedom House edition: PR / CL rating → status |
|---|---|---|
| Mexico 1990 | 2 / 2 = 0 | 1990-91: 4 / 4 → Partly Free |
| Mexico 1997 | 6 / 0 = +6 | 1997-98: 3 / 4 → Partly Free |
| Mexico 2000 | 8 / 0 = +8 | 2000-01: 2 / 3 → Free |
| Russia 2000 | 6 / 0 = +6 | 2000-01: 5 / 5 → Partly Free |
| Russia 2008 | 5 / 1 = +4 | 2009: 6 / 5 → Not Free |
| Singapore 2018 | 2 / 4 = −2 | 2019: 4 / 4 → Partly Free |
| Mexico 2025 | none (Polity5 ends in 2018) | 2026: PR 26 (electoral process 9), CL 32, total 58 → Partly Free |
| Russia 2025 | none | 2026: PR 4 (electoral process 0), CL 8, total 12 → Not Free |

**Reading.** Polity's column is a difference of two additive scales; Freedom House's is two ratings averaged into a status. The +6 rows carry the weight: Polity cannot tell Mexico 1997 from Russia 2000; Freedom House rates Russia lower on both scales, including the civil liberties (press, association, courts) that Polity leaves out. Mexico 1990's 0 is two democracy points cancelling two autocracy points. Russia 2008 is in Polity's middle band but Not Free; the 2025 rows have scores and status, no Polity. A graded reader sees a trajectory, Mexico's 0, +6, +8; a categorical reader sees one score covering two different regimes, and a cut at +6 doing all the work.

## The measure

**Polity5** (Monty Marshall and Ted Robert Gurr, *Polity5 Dataset Users' Manual*, v2018, dated 23 April 2020; independent states of at least 500,000 people, 1800–2018; not Aristotle's [polity](../../history-of-political-thought/reference.md#polity-and-the-middle-class)):

**M1.** Coders place each country-year on six components: regulation, competitiveness and openness of executive recruitment; constraints on the executive; regulation and competitiveness of participation. *[measurement]* *In words:* Polity sees the rules for getting and limiting executive power.

**M2.** [DEMOC](../reference.md#democ-and-autoc), 0–10, adds: competitive recruitment (election +2, transitional +1); open recruitment (+1, only if recruitment is competitive or transitional); executive constraints (up to +4); competitive participation (up to +3). *[measurement]* *In words:* constraints are worth up to 4 of 10 points and franchise breadth is not a component, as [`international-relations` 3.2](../../international-relations/lessons/03-02-kants-peace-and-the-democratic-peace.md) states.

**M3.** AUTOC, 0–10, adds: recruitment by selection, not election (+2); closed recruitment (+1, only under selection); an unconstrained executive (up to +3); restricted or sectarian participation (up to +2); repressed or suppressed competition (up to +2). *[measurement]* *In words:* the scales share no categories, so a regime can score on both.

**M4.** POLITY = DEMOC − AUTOC, from −10 to +10. *[measurement]* *In words:* one number; the manual calls its middle "somewhat muddled", since different mixes give the same score.

**M5.** Special codes replace the score: −66 foreign interruption, −77 interregnum (central authority collapsed), −88 transition. The derived [POLITY2](../reference.md#polity2-and-special-codes) treats −66 as missing, sets −77 to 0, and spreads a −88 spell in equal steps between the scores either side. *[measurement]* *In words:* some values were never observed.

**M6.** The project's web page offers a "suggested" [three-band categorization](../reference.md#polity-bands): autocracy −10 to −6, [anocracy](../reference.md#anocracy) −5 to +5 plus the special codes, democracy +6 to +10. The manual draws other lines: its regime-transition variable (REGTRANS) calls +1 to +6 "partial democracy", +7 to +10 "full democracy", and zero or below autocracy. *[measurement]* *In words:* the familiar ±6 is the project's convention, not the manual's rule.

The manual counts civil liberties among democracy's three essential elements, then says it does not code them.

**Freedom House, *Freedom in the World 2026*** (covering 1 January to 31 December 2025):

**F1.** Analysts score 25 indicators 0–4: ten on political rights (three on the electoral process, worth up to 12) and fifteen on civil liberties (expression, association, rule of law, personal autonomy). PR runs 0–40 (a discretionary question can push it below zero), CL 0–60, total 0–100. *[measurement]* *In words:* rights are 40 points, liberties 60.

**F2.** Each total converts to a [rating](../reference.md#fh-ratings-and-status) by fixed bands, 1 most free. PR: 36–40 is 1, 30–35 is 2, 24–29 is 3, 18–23 is 4, 12–17 is 5, 6–11 is 6, 5 or less is 7. CL: 53–60 is 1, 44–52 is 2, 35–43 is 3, 26–34 is 4, 17–25 is 5, 8–16 is 6, 0–7 is 7. *[measurement]* *In words:* each scale is banded separately.

**F3.** The average of the two ratings gives the status: 1.0–2.5 Free, 3.0–5.0 Partly Free, 5.5–7.0 Not Free. Since the 2020 edition the ratings are not presented as findings; the formula is unchanged and they remain in the raw data. *[measurement]* *In words:* status is read off the two ratings, not off the total.

**F4.** [Electoral democracy](../reference.md#fh-electoral-democracy) (since the 2018 edition) needs electoral process at least 7 of 12, PR at least 20 and CL at least 30; it is not, Freedom House warns, liberal democracy. Here the thresholds are computed; no Freedom House list is cited. *[measurement]* *In words:* a floor for elections, separate from status.

The 2026 edition rated 88 of 195 countries Free, 48 Partly Free and 59 Not Free, and reported global freedom's 20th consecutive year of decline; each edition describes the year before its title ([edition year vs data year](../reference.md#edition-year-vs-data-year)).

**Degree or kind?** [Continuous vs categorical](../reference.md#continuous-vs-categorical-measures) measures. *Graded:* the Polity manual (democracy as a variable, no necessary condition) and Zachary Elkins ("Gradations of Democracy?", 2000).

**P1.** Democracy's components each vary by degree. *[conceptual]* *In words:* regimes are more or less democratic, not only in or out.

**P2.** A score keeps that variation; a dichotomy discards it and can miss relationships a graded measure reveals (Elkins). *[measurement]* *In words:* cutting loses information.

**P3.** A cut suited to a question can be laid on a score afterwards; degrees cannot be recovered from a dichotomy. *[measurement]* *In words:* keep the score, cut late.

**∴ C.** Measure degrees; treat any cut as a convention chosen per question. *In words:* the number is primary, the label a tool.

*Categorical:* Cheibub, Gandhi and Vreeland ("Democracy and Dictatorship Revisited", 2010) and Boix, Miller and Rosato (2013), both coded in [3.3](03-03-regimes-of-the-world-and-the-alternation-rule.md).

**P1′.** Regimes come in kinds, fixed by necessary conditions that work only together (rulers chosen in contested elections; for Boix, Miller and Rosato, also a broad franchise). *[conceptual]* *In words:* a regime without contested elections is not a little democratic.

**P2′.** Adding lets a surplus on one component offset a deficit on another, so one middle score covers many regimes. *[measurement]* *In words:* the middle names no definite thing.

**P3′.** Cuts on such a score (at 5, 6 or 7) are arbitrary; published studies use many, rarely saying why. *[measurement]* *In words:* the line is a choice, not a finding.

**∴ C′.** Classify by explicit necessary conditions; grade only within a kind. *In words:* first decide which regimes are democracies, then ask how democratic.

The categorical side denies P1; the graded side denies P1′. Collier and Adcock ("Democracy and Dichotomies", 1999) call the choice pragmatic, fitted to the question.

**The crux.** Whether democracy is a property every regime has in some degree, so any cut is a convention picked for a purpose, or a kind of regime, so the middle of an additive scale is an artifact of adding.

**What would move it.** First, do findings survive moving the cut? Rerun `international-relations` 3.2's [dyadic finding](../../international-relations/reference.md#democratic-peace-finding) (Polity 6 or more for both states) at +7, the manual's "full democracy", or on Freedom House's Free. Second, do middle-band cases behave like one kind? The manual's warning about its muddled middle is the categorical side's best evidence; graded defenders reply that the fault is collapsing DEMOC and AUTOC into one number, not degrees, and the manual advises testing them separately.

## Freedom House's status grid

![Seven by seven grid of political rights ratings against civil liberties ratings, each cell shaded by status, Saltmark's cell outlined](assets/03-02-fig1.svg)

*Status is read from the two ratings' average, cell by cell, so it is not a single cut on the 0–100 total.*

## Worked examples

**Example 1 (clean case): Saltmark.** Invented. Its president wins open, competitive elections; courts and legislature check him, short of parity; parties form along one religious divide. Freedom House finds clean elections, a harassed press and slow courts.

- *Polity components:* recruitment competitiveness 3 (election), openness 4 (open), executive constraints 6, regulation of participation 3 (sectarian), competitiveness of participation 4 (transitional).
- *DEMOC* $= 2 + 1 + 3 + 2 = 8$; *AUTOC* $= 1$ (sectarian regulation); *POLITY* $= 8 - 1 = +7$: democracy on the web bands, "full democracy" in REGTRANS.
- *Freedom House:* PR 26 (electoral process 8), CL 41. Ratings 3 (24–29) and 3 (35–43), average 3.0: **Partly Free**. Yet electoral process $8 \ge 7$, PR $26 \ge 20$ and CL $41 \ge 30$: it meets the electoral-democracy thresholds.

Polity saw strong recruitment, constraint and competition; Freedom House's civil liberties, 60 of 100 points, saw the press and courts, which Polity does not code.

**Example 2 (hard case): Mexico 1997.** Real (p5v2018): recruitment competitiveness 2 (transitional), openness 4, executive constraints 5 (substantial limitations), regulation of participation 2, competitiveness of participation 4 (transitional). DEMOC $= 1 + 1 + 2 + 2 = 6$, AUTOC $= 0$, POLITY $= +6$. The arithmetic is determinate; the label is not: democracy on the web bands (on the line); "partial democracy" in REGTRANS; Partly Free for Freedom House (edition 1997-98: ratings 3 and 4, average 3.5); a democracy under `international-relations` 3.2's threshold.

In 1990 Mexico scored 0 from DEMOC 2 and AUTOC 2: recruitment coded "selection" earned 2 autocracy points, executive constraints and factional competition one democracy point each. POLITY2 gives the same 0 to an interregnum, with no central authority. And a −88 spell is interpolated: the manual's example runs −7, three transition years, +5, and POLITY2 writes −4, −1, +2 for years nobody scored.

*Where it stops.* Each rule fixes a number; none fixes a kind. The graded side says the information is the sequence, 0 in 1990, +6 in 1997, +8 in 2000. The categorical side says nothing at +6 marks a change of kind: whether Mexico 1997 is "a democracy" or "partial" depends on a line someone drew, to be chosen, with a reason, before looking.

## Watch out

- **You might think** a higher Freedom House rating means more freedom, **but actually** ratings run from 1 (most free) to 7, and *Freedom in the World 2026* describes 2025.
- **You might think** "Free" is a cut on the 100-point total, **but actually** status comes from the two ratings' average, so equal totals can land in different statuses.
- **You might think** the anocracy band marks unstable regimes, **but actually** it is a band of scores, −5 to +5; whether its regimes are less durable is an empirical claim to test.

## One-liner

> Polity5 subtracts autocracy points from democracy points scored on how executives are chosen and checked, Freedom House averages two ratings of rights and liberties into a status, and neither rule says whether democracy is a degree or a kind.

## Problems

**P1 (🟢) *(Formal.)*** Invented. One country-year in Tirrova. Polity components: competitiveness of executive recruitment 2 (transitional), openness 4 (open), executive constraints 3 (slight to moderate limitations), regulation of participation 3 (sectarian), competitiveness of participation 3 (factional). Freedom House: PR 21 (electoral process 6), CL 36. One line each:

(a) DEMOC, AUTOC and POLITY.

(b) Its category on the Polity project's web bands and in the manual's REGTRANS wording.

(c) Its two Freedom House ratings, their average and its status.

(d) Whether it meets Freedom House's electoral-democracy thresholds, and which threshold decides.

**P2 (🟡) *(Formal (a) · Exegetical (b).)*** Invented. In a later edition Saltmark scores PR 24, CL 44, and Tirrova PR 23, CL 45.

(a) Give each country's total, two ratings, average and status. One line each.

(b) In two sentences, say why Freedom House's status is not a cut on the 0–100 total.

**P3 (🔴) *(Exegetical (a) · Evaluative (b).)*** Use the six rows of the Source table that carry both a Polity5 score and a Freedom House rating.

(a) List the country-years counted as democracies under [`international-relations` 3.2](../../international-relations/lessons/03-02-kants-peace-and-the-democratic-peace.md)'s cut (Polity5 6 or more); then those counted under Freedom House "Free"; then those whose classification flips between the two. One line each.

(b) A researcher re-running a democratic-peace test must adopt one of these two cuts as the definition of democracy. Choose one and say what the choice costs. 150 words or fewer; any choice.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) DEMOC: transitional recruitment +1; open recruitment +1 (allowed, because recruitment is transitional); constraints at 3 earn nothing (DEMOC starts paying at 4); factional participation +1. DEMOC $= 3$. AUTOC: recruitment is not "selection", so 0 for recruitment and openness; constraints at 3 +1; sectarian regulation +1; factional competition 0. AUTOC $= 2$. POLITY $= 3 - 2 = +1$.

(b) Anocracy on the web bands (−5 to +5); "partial democracy" in REGTRANS's wording (+1 to +6).

(c) PR 21 is in 18–23, rating 4; CL 36 is in 35–43, rating 3; average 3.5: Partly Free.

(d) It fails, on the electoral process alone: 6 is below 7, while PR $21 \ge 20$ and CL $36 \ge 30$ pass.

**Must hit, strict:**

- DEMOC 3, AUTOC 2, POLITY +1.
- Anocracy (web bands) and partial democracy (REGTRANS), each attributed to its source.
- Ratings 4 and 3, average 3.5, Partly Free.
- Fails the electoral-democracy test because the electoral process scores 6 of 12.

**Wrong turns:** giving open recruitment an autocracy point (that applies only under selection); giving constraints at 3 a democracy point instead of an autocracy point; calling the ±6 bands the manual's; passing the electoral-democracy test because PR and CL clear their thresholds.

---

**P2** *(Formal (a) · Exegetical (b))*

(a) Saltmark: $24 + 44 = 68$; ratings 3 and 2; average 2.5: **Free**. Tirrova: $23 + 45 = 68$; ratings 4 and 2; average 3.0: **Partly Free**.

**Must hit, strict (b):**

- Each sub-score is banded into its own 1–7 rating, and status comes from the average of the two ratings, not from adding scores.
- So the same total can split differently across the two scales: Saltmark's PR 24 is the bottom of rating 3, Tirrova's 23 the top of rating 4, and one point moved across that band edge changes the status while the total stays 68.

**Wrong turns:** "Free means 70 or more" (there is no cut on the total); averaging the two scores instead of the two ratings.

**Model answer:** Freedom House bands political rights and civil liberties separately into 1–7 ratings and assigns status from the average of those ratings, so the total never enters the rule. Saltmark and Tirrova both total 68, but Tirrova's PR of 23 falls one point below the band edge at 24, giving it rating 4 and an average of 3.0, Partly Free, against Saltmark's 2.5, Free.

---

**P3** *(Exegetical (a) · Evaluative (b))*

**Must hit, strict (a):**

- Polity5 6 or more: Mexico 1997, Mexico 2000, Russia 2000.
- Freedom House Free: Mexico 2000 only.
- Flips: Mexico 1997 and Russia 2000 (democracies by the Polity cut, not by Free). Mexico 1990, Russia 2008 and Singapore 2018 are non-democracies under both.

**Must hit, any verdict (b):**

- Name the flipped cases and say the choice of cut, not the evidence, decides them.
- Name one cost of the cut chosen and one of the cut rejected. Polity 6 or more: it counts regimes whose civil liberties Freedom House rates poorly (Russia 2000), the ±6 line is the project's convention, and Polity5 stops in 2018. Freedom House Free: its civil-liberties scale brings press, courts and association into the definition, so a peace among "Free" states may reflect liberties rather than elections; and its series begins only with the first edition, published in 1973, so it cannot cover the nineteenth century.
- Say what would change the answer: whether the result survives under the other cut.

**Wrong turns:** treating either cut as the true line; listing Mexico 2025 or Russia 2025 (no Polity5 score exists after 2018); explaining why the two indices disagree instead of what the choice costs.

**Model answer (b), one of several:** I would take Polity5 6 or more for both states, because the dyadic data `international-relations` 3.2 cites run from 1885 and only Polity covers those years; Freedom House starts in the 1970s. The cost is that it counts Mexico 1997 and Russia 2000 as democracies, regimes Freedom House rated Partly Free with Russia's civil liberties at 5, so any dyad including such years is a jointly democratic pair only by the Polity cut. A peace finding would then rest partly on regimes with contested executives but weak liberties. Freedom House's Free would drop those two years but would cover only recent decades and would build liberties into the definition. I would report the post-1972 result under both cuts; if it held under only one, the finding would depend on the line.

</details>

## Flashback

**From Lesson [2.4](02-04-weak-fragile-and-failed-states.md) (Weak, fragile and failed states):** *(Diagnose: Exegetical (a) · Evaluative (b).)* Invented. A donor agency's memo: "After Pelloria's 2025 election, which observers judged free, its FSI-style total fell by 2.5 points, 1.8 of them on State Legitimacy. Tax receipts held at 9 percent of GDP. No ministry yet has an office in the two upland provinces, where a mining company and clan councils settle disputes and run the clinics. Pelloria's state has extended its reach."

(a) What does the fall show, and what does it not show? What is Risse's term for the uplands? One line each.

(b) Should a fragility index score legitimacy at all? Give the case for, the case against, and one check of how much it matters. 100 words or fewer; any verdict.

<details>
<summary>Solution</summary>

**Must hit, strict (a):**

- It shows less measured pressure, most of it (1.8 of 2.5 points) on State Legitimacy, which looks at how representative and open the government is: the election moved the regime, which the [composite](../reference.md#fragile-states-index) folds into the state.

- It does not show more reach ([infrastructural power](../reference.md#infrastructural-power)): on the memo's own evidence the tax ratio is unchanged and no ministry operates in the uplands.

- An [area of limited statehood](../reference.md#areas-of-limited-statehood): central authorities cannot implement and enforce decisions there, and non-state actors supply governance.

**Must hit, any verdict (b):**

- For: 2.4's benchmark is a *successful* claim to the monopoly of *legitimate* violence, so whether the claim is believed belongs to stateness; lost confidence also surfaces as protest, a pressure.

- Against: the indicator rewards representative, open government, a feature of the regime, while legitimacy in 2.1's sense is belief, which can rest on other grounds; folded in, it builds part of any correlation with a regime index into the measure.

- A check: recompute without State Legitimacy, or set the total beside capacity proxies (2.1's tax ratio), and see whether rankings and trends move.

**Wrong turns:** (a) reading any fall in the total as more capacity; taking State Legitimacy for a capacity indicator. (b) Saying legitimacy has nothing to do with the state; treating legitimacy and democracy as one thing.

**Model answer (b), one of several:** Score it, but report it apart. 2.4's benchmark state is a successful claim to legitimate violence, so a government whose claim is not believed is weaker in that sense. But the indicator rewards representative and open government, which is the regime; a closed government can be believed in on other grounds. Folded into one total, it lets Pelloria's election pass for reach. I would recompute the total without the indicator and see whether the trend survives.

</details>

## Connections

- **Backward:** [3.1](03-01-what-counts-as-a-democracy.md) supplied the definitions an index operationalizes, including the [polyarchy](../reference.md#polyarchy) whose two dimensions both indices partly score; [`international-relations` 3.2](../../international-relations/lessons/03-02-kants-peace-and-the-democratic-peace.md) used Polity5 6 or more for its [democratic-peace finding](../../international-relations/reference.md#democratic-peace-finding), which this lesson places as one cut among several; [`political-institutions` 2.1](../../political-institutions/lessons/02-01-measuring-outcomes.md) showed two indices of one table disagreeing through their weighting ([Gallagher index](../../political-institutions/reference.md#gallagher-index)).
- **Forward:** [3.3](03-03-regimes-of-the-world-and-the-alternation-rule.md) adds V-Dem's [Regimes of the World](../reference.md#regimes-of-the-world) and the [alternation rule](../reference.md#alternation-rule), then asks why four codings of one country-year diverge; [3.4](03-04-hybrid-regimes.md)'s hybrid regimes are where the indices' middle ranges matter most; [4.1](04-01-modernization-theory.md) uses these scores as modernization theory's outcome, and [4.8](04-08-explaining-and-measuring-backsliding.md) asks whether they register backsliding.
- **Sideways:** what an index's error does to an estimate, and whether a democracy score measures the concept at all (construct validity), is [`empirical-political-economy`](../../empirical-political-economy/syllabus.md) [1.3](../../empirical-political-economy/lessons/01-03-measurement-before-identification.md)'s question, which cites this lesson. Whether the democracy these indices score is worth having is [`political-philosophy` 5.1](../../political-philosophy/lessons/05-01-why-democracy.md)'s question, and Aristotle's regime grid, which no procedural index reproduces, is [`history-of-political-thought` 1.4](../../history-of-political-thought/lessons/01-04-aristotle-constitutions-citizens-and-the-polity.md)'s.
