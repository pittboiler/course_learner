# Comparative Politics · Lesson 3.3: Regimes of the World and the alternation rule

> ⏱ ~15 min · Module 3: Regimes and authoritarian rule · Builds on: [3.1](03-01-what-counts-as-a-democracy.md), [3.2](03-02-measuring-regimes-polity-and-freedom-house.md), [`political-institutions` 2.1](../../political-institutions/lessons/02-01-measuring-outcomes.md), [`political-institutions` 4.4](../../political-institutions/lessons/04-04-party-systems.md), [`econometrics` 3.5](../../econometrics/lessons/03-05-measurement-error-and-simultaneity.md) · Unlocks: [3.4](03-04-hybrid-regimes.md), [4.2](04-02-modernizations-hard-cases-india-singapore-and-the-gulf.md), [4.8](04-08-explaining-and-measuring-backsliding.md)

## Why this matters

On 30 October 2024 the Botswana Democratic Party, in office since independence in 1966, lost a general election for the first time, and President Masisi conceded. One family of democracy measures had waited 58 years for that, on the view that until a ruling party loses and leaves, nobody can tell a popular government from one that holds only elections it is sure to win. Other measures had called Botswana a democracy all along.

## The idea

[3.2](03-02-measuring-regimes-polity-and-freedom-house.md) built two indices from scored components. This lesson adds three that differ in how much they judge. [V-Dem](../reference.md#v-dem) has country experts rate each country-year, models the ratings into continuous scores, and [Regimes of the World](../reference.md#regimes-of-the-world) cuts the scores into four categories. The [Democracy–Dictatorship](../reference.md#democracy-dictatorship-dd) coding (DD) judges nothing it cannot observe: elected offices, competing parties, and whether a ruling party has ever lost and left. [Boix, Miller and Rosato](../reference.md#boix-miller-rosato) (BMR) keep DD's yes-or-no answer but let a coder judge whether elections were free and fair.

As with [`political-institutions` 2.1](../../political-institutions/lessons/02-01-measuring-outcomes.md)'s two disproportionality indices, which rank the same regions in opposite orders without either erring, regime codings part company for reasons of design: [what each counts, how it aggregates, where it cuts](../reference.md#why-codings-diverge).

## Source

A data excerpt (no public-domain text states these rules), from the course's coding file: Polity5 (p5v2018); Freedom House by year covered (PR/CL ratings, 1 best); V-Dem v16 Regimes of the World with the EDI point estimate; DD (version 1, data 1946–2008); BMR (version 4.0, data 1800–2020). A dash means outside the data's years.

| Case-year | Polity5 | Freedom House | V-Dem v16 RoW (EDI) | DD | BMR |
|---|---|---|---|---|---|
| Botswana 2008 | +8 | Free (2/2) | liberal democracy (0.715) | 0 (type2) | 1 |
| Hungary 2018 | +10 | Partly Free (3/3) | electoral autocracy (0.481) | — | 1 |
| India 2016 | +9 | Free (2/3) | electoral democracy (0.524) | — | 1 |
| India 2017 | +9 | Free (2/3) | electoral autocracy (0.488) | — | 1 |
| United States 2025 | — | *FIW 2026*: 81, Free | electoral democracy, "ED+" (0.735) | — | — |

**Reading.** Botswana is the only row where the two dichotomies disagree, and they disagree on one rule: DD's alternation requirement. Hungary 2018 and India 2017 sit just under V-Dem's 0.5 line on the EDI while Polity, BMR and (for India) Freedom House code democracies; India's slide from 0.524 to 0.488 changed only the V-Dem column. The weight sits on the cut-points: near a line, a small move flips the category. Event-rule defenders read this as a case against judged thresholds; judgment defenders read Botswana's DD zero as a case against event rules. Hungary's governing coalition lost the election of 12 April 2026, which no index has yet coded.

## The measure

**V-Dem** (dataset v16, published March 2026, data to 2025) rests on country experts, usually five or more per question, rating each country-year on ordinal scales; a Bayesian measurement model pools the ratings, allowing for experts who read scales differently, into point estimates with uncertainty intervals (codebook v16; it strongly advises against point estimates from three or fewer experts). Three indices, each from 0 to 1:

- the [Electoral Democracy Index](../reference.md#electoral-democracy-index) (EDI) measures Dahl's [polyarchy](../reference.md#polyarchy) ([3.1](03-01-what-counts-as-a-democracy.md)): five components combined half as a weighted average and half as a product, so one weak component drags it down;
- the [Liberal Component Index](../reference.md#liberal-component-index) (LCI) averages equality before the law and individual liberty with judicial and legislative constraints on the executive;
- the [Liberal Democracy Index](../reference.md#liberal-democracy-index) (LDI), the headline score, combines them, partly by multiplying. With $E$ the EDI and $L$ the LCI, $\mathrm{LDI} = 0.25E^{1.585} + 0.25L + 0.5E^{1.585}L$.

**Regimes of the World** (Anna Lührmann, Marcus Tannenberg and Staffan Lindberg, *Politics and Governance*, 2018; codebook v16, section 5.1.1):

1. If the chief executive or the legislature is not chosen in multiparty elections: **closed autocracy**. *[measurement]* *In words:* no contested vote for the rulers.
2. Otherwise, if the multiparty-elections and free-and-fair-elections indicators (0–4 expert scales) both exceed 2 and the EDI exceeds 0.5: **electoral democracy**. *[measurement]* *In words:* fair competition plus enough of Dahl's guarantees.
3. If, in addition, the LCI exceeds 0.8 and transparent law enforcement and access to justice for men and for women all exceed 3: **liberal democracy**. *[measurement]* *In words:* the liberal line is on the liberal component, not the LDI.
4. Multiparty elections but failing step 2: **electoral autocracy**. *[measurement]* *In words:* elections held, not to the democratic standard.

The *Democracy Report 2026* marks "+" or "−" where an uncertainty interval crosses a line ([grey-zone codings](../reference.md#grey-zone-codings)); RoW is not endorsed by V-Dem's steering committee, and four of its principal investigators call the breakpoints arbitrary. On v16, 2025 ended with 87 democracies (31 liberal, 56 electoral) and 92 autocracies (57 electoral, 35 closed). V-Dem's "electoral autocracy" is a coding category; Schedler's [electoral authoritarianism](../reference.md#electoral-authoritarianism) is [3.4](03-04-hybrid-regimes.md)'s concept.

**The alternation rule.** José Antonio Cheibub, Jennifer Gandhi and James Raymond Vreeland ("Democracy and Dictatorship Revisited", *Public Choice*, 2010) call a regime democratic only if it has an elected chief executive, an elected legislature, more than one competing party, and an [alternation](../reference.md#alternation-rule) in power under electoral rules identical to those that brought the incumbent to office. Their case for rule 4:

**P1.** A democracy is a regime whose incumbents can lose elections and then leave ([3.1](03-01-what-counts-as-a-democracy.md)'s [minimalist definition](../reference.md#minimalist-definition-of-democracy)). *[conceptual]* *In words:* losing must be possible.

**P2.** A popular government that would leave if beaten and one that holds elections only because it will not be beaten leave the same record: repeated victories. *[conceptual]* *In words:* results cannot separate them.

**P3.** Judging fairness to separate them would make the coding subjective and irreproducible. *[measurement]* *In words:* judgment costs replicability.

**P4.** A loss followed by a handover shows that the incumbent would leave. *[empirical]* *In words:* only the event settles it.

**∴ C.** Code democracy only after an alternation under the same rules, flagging regimes that fail rule 4 alone (the variable type2) so users can recode them. *In words:* err toward "dictatorship", visibly.

Under the [back-dating rule](../reference.md#back-dating-rule), once an opposition wins under unchanged rules, earlier governments are recoded democratic back to the last change in who votes, how votes are counted or who counts them. Mexico is dated from 2000 because a 1996 accord ended the ruling PRI's control of the Federal Electoral Institute; Japan is coded a democracy throughout because the Liberal Democratic Party, governing since 1955, lost in 1993 and left. The rule makes `political-institutions`' test of a [dominant party](../../political-institutions/reference.md#dominant-party-system) rather than a hegemonic one (could the opposition win and take office?) an observable event.

**The rival.** Carles Boix, Michael Miller and Sebastian Rosato ("A Complete Data Set of Political Regimes, 1800–2007", *Comparative Political Studies*, 2013; data version 4.0, to 2020) keep P1 and the dichotomy but **deny P3**:

**B3.** Free and fair elections can be judged from the record without waiting for a loss: no fraud, no abuse of power that leaves the opposition no real chance. *[measurement]* *In words:* check the contest, not only its result.

**B4.** Turnover is strong evidence but "neither necessary nor sufficient": Sweden from 1933 to 1976 and South Africa after 1994 qualify without one, and competitive-authoritarian regimes can produce one. *[empirical]* *In words:* losing is a clue, not a test.

**∴ C′.** A democracy has an executive elected and responsible to voters or a legislature, a legislature chosen in free and fair elections, and a majority of adult men voting. *In words:* judge the contest directly.

**Why codings diverge.** DD counts an event; BMR, V-Dem and Freedom House count judged attributes; Polity counts rules, not liberties (3.2). DD and BMR aggregate by necessary conditions, Polity by adding, the EDI half by multiplying. [Versions](../reference.md#version-dependence) move codings too: v16 dates India's electoral autocracy from 2017, earlier releases later. For 2025, V-Dem v16 moved the US to electoral democracy because its LCI fell to 0.754, under 0.8, while *Freedom in the World 2026* kept it Free (81; ratings averaging 2.0, inside a Free band of 1.0 to 2.5). Bangladesh, run through 2025 by an unelected interim government, fails RoW's first step (closed autocracy) yet averages 4.5 on Freedom House's ratings (Partly Free, 44). And used as a regressor, a dichotomy's errors are misclassifications, DD's one-directional by design: error that [`econometrics` 3.5](../../econometrics/lessons/03-05-measurement-error-and-simultaneity.md)'s [attenuation result](../../econometrics/reference.md#classical-measurement-error) for classical noise does not cover (if the errors are unrelated to the outcome, the coefficient still shrinks, by a different factor).

**The crux.** Whether an observable event, an incumbent losing and leaving, should be a necessary condition of democracy (reproducible, but blind to how fair the losing was and hostage to the future) or one piece of evidence a coder weighs with judgments of fairness.

**What would move it.** Cases where event and judgment part company: Botswana (no alternation for 58 years, then one in 2024); Japan and Sweden (dominance credited by DD only after a later turnover); turnovers in elections coders judge unfair, which DD counts and BMR need not. The event side replies that its error is cautious, flagged and undoable with type2; the judgment side, that a rule unable to code its own authors' best example for four decades pays too much for reproducibility.

## Coding a regime as a flowchart

```mermaid
flowchart TD
  A["Executive and legislature chosen<br/>in multiparty elections?"] -->|no| CA["Closed autocracy"]
  A -->|yes| B["Election indicators above 2<br/>and EDI above 0.5?"]
  B -->|no| EA["Electoral autocracy"]
  B -->|yes| C["LCI above 0.8 and three<br/>rule-of-law indicators above 3?"]
  C -->|no| ED["Electoral democracy"]
  C -->|yes| LD["Liberal democracy"]
  B -.-> DD["DD asks instead: has an incumbent<br/>lost and left under the same rules?"]
```

*Each question is a necessary condition; the first one a country-year fails decides its category.*

## Worked examples

**Example 1 (clean): Uskaria 2010, invented.** Multiparty elections 3.4, free and fair 3.0, EDI 0.71, LCI 0.84, transparent law enforcement 3.3, access to justice 3.4 for men and 3.2 for women. Step 1: rulers chosen in multiparty elections. Step 2: 3.4 and 3.0 exceed 2, 0.71 exceeds 0.5. Step 3: 0.84 exceeds 0.8 and all three indicators exceed 3: **liberal democracy**. The LDI formula gives about 0.60, so a reader drawing the line at "LDI above 0.8" would wrongly say electoral democracy. The party that governed from 1990 lost the 2005 election and handed over office under the same law: all four DD rules hold, **democracy**. Free and fair elections, a president answerable to voters, universal suffrage: BMR **democracy**. Nothing sits near a line and the event has happened.

**Example 2 (hard): Botswana, real.** DD: 0 with type2 = 1 in every year 1966–2008. BMR: 1 in every year 1966–2020. V-Dem v16: electoral democracy from 1967, liberal 1999–2020, electoral from 2021. Freedom House: Free in every edition since 1974. DD's zero is no finding of unfairness: its authors call Botswana their best example of a case the rules cannot settle ([the Botswana problem](../reference.md#botswana-problem)). With the 2024 handover rule 4 holds, so the rule implies democracy back to the last change in the broad electoral rules. Here it stops. Section 65A of the constitution, inserted in 1997, hands the conduct of elections to an Independent Electoral Commission whose first members were due by 31 January 1999. If that changed who counts the votes, democracy runs back only to the first government elected under the commission; if not, to 1966. A coder must decide, and no DD recoding after 2008 has been published. The event side calls this the rule working in plain view; the judgment side, four decades of avoidable error.

## Watch out

- **You might think** RoW's liberal democracy means an LDI above 0.8, **but actually** the line is on the LCI; the LDI multiplies in the EDI and runs lower (Botswana 2008: liberal democracy, LDI 0.617).
- **You might think** DD's "dictatorship" says Botswana's elections were unfair, **but actually** DD judges no fairness: type2 marks a case that failed only the alternation rule.
- **You might think** a category is the regime itself, **but actually** it is a cut through an estimate: India's 2017 change is a 0.036 move across a line, and later events (DD) or versions (V-Dem) can recode past years.

## One-liner

> Regimes of the World cuts expert-judged scores into four categories (the liberal line on the LCI, not the LDI), DD calls nothing democratic until an incumbent has lost and left, BMR judges fairness directly, and they diverge on what they count, how they aggregate and where they cut.

## Problems

**P1 (🟢) *(Formal.)*** Invented. Code three country-years of Velsora under Regimes of the World from these V-Dem-style point estimates, naming the condition that decides each. One line each.

(a) Multiparty elections 2.4, free and fair elections 2.3, EDI 0.49.

(b) Multiparty elections 3.6, free and fair elections 3.3, EDI 0.81, LCI 0.86, transparent law enforcement 3.5, access to justice 3.4 for men and 2.8 for women.

(c) The president appoints the legislature, and no multiparty election chooses the president.

**P2 (🟡) *(Formal (a)–(b) · Exegetical (c).)*** Invented. Uskaria (Example 1) has had the same electoral law since 1990: who votes, how votes are counted and who counts them have not changed. Its president is elected, all adults vote, and observers judged every election free and fair. The ruling party won in 1990, 1995 and 2000, lost in 2005, and handed over office.

(a) Code Uskaria's years 1990–2004 under DD as a coder working in 2004 and as a coder working in 2010 (give type2 where it applies), and under BMR. One line each.

(b) Suppose instead that in 1998 Uskaria had moved the count from a ministry to an independent commission, nothing else changing. From which year would a coder in 2010 code it a democracy under DD, and how are the earlier years coded? One line.

(c) In two sentences, say what (a) and (b) show about DD codings of the past.

**P3 (🔴) *(Exegetical (a) · Evaluative (b).)***

(a) For South Africa in 1994–2008, DD codes dictatorship with type2 = 1 and BMR codes democracy. Name the single rule or criterion behind each coding. One line each.

(b) An invented study compares public-goods provision in democracies where one party has won every national election for twenty years or more with democracies where office alternates. It needs a variable deciding which country-years count as democracies. Choose DD, BMR or Regimes of the World, name the kind of case your choice is most likely to misclassify for this question, and say how that would bias the comparison. 150 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

**Must hit, strict:**

- (a) **Electoral autocracy**: both election indicators exceed 2, but the EDI of 0.49 does not exceed 0.5, so step 2 fails.
- (b) **Electoral democracy**: step 2 passes (3.6, 3.3, 0.81) and the LCI of 0.86 clears 0.8, but access to justice for women, 2.8, does not exceed 3.
- (c) **Closed autocracy**: neither the legislature nor the president is chosen in multiparty elections (step 1).

**Wrong turns:** calling (a) an electoral democracy because both election indicators pass (every condition in step 2 is necessary); calling (b) a liberal democracy because the LCI clears 0.8 (the three rule-of-law indicators are necessary too); computing an LDI for (b) and drawing the line on it.

**Model answer:** (a) Electoral autocracy: EDI 0.49 is not above 0.5. (b) Electoral democracy: women's access to justice, 2.8, is not above 3. (c) Closed autocracy: no multiparty election chooses the legislature or the president.

---

**P2** *(Formal (a)–(b) · Exegetical (c))*

**Must hit, strict (a):**

- Coder in 2004: 1990–2004 **dictatorship**, type2 = 1 (rules 1–3 hold; no alternation yet).
- Coder in 2010: 1990–2004 **democracy**: the 2005 loss came under the rules that elected every earlier government, so back-dating reaches 1990.
- BMR: **democracy** 1990–2004 (elected, responsible executive; free and fair elections; universal suffrage); no turnover is needed.

**Must hit, strict (b):**

- Democracy from **2000**, the first government elected under the post-1998 rules; 1990–1999 stay dictatorship with type2 = 1, as Mexico's years before 2000 do.

**Must hit, strict (c):**

- A DD coding of a past year depends on events after it: the same years flip with the 2005 result.
- How far a recoding reaches depends on when the electoral rules last changed, so the dataset's vintage, and its coder's reading of what counts as a rule change, matter.

**Wrong turns:** back-dating across the 1998 change to 1990 in (b); coding 1998–1999 democratic in (b) because the new rules were already in force (that government was elected under the old ones); making BMR wait for 2005.

**Model answer (c):** The same country-years are a dictatorship to a DD coder in 2004 and a democracy to one in 2010, because the rule reads the past through a later event. How far back the recoding reaches is set by the last change in the electoral rules, so a DD coding is only as settled as the next election and the coder's dating of rule changes.

---

**P3** *(Exegetical (a) · Evaluative (b))*

**Must hit, strict (a):**

- DD: rule 4, the alternation rule. No incumbent lost and left under the post-1994 rules in 1994–2008, so South Africa fails rule 4 alone (type2 = 1).
- BMR: criterion 2, free and fair elections, judged from the record; turnover is "neither necessary nor sufficient", so none is required.

**Must hit, any verdict (b):**

- A choice, and the kind of case it misclassifies for this question.
- If DD: it codes every never-defeated ruling party as a dictatorship, so the long-ruling group contains only parties that later lost (as Japan's did in 1993): the sample is selected on a later event; recoding type2 brings back the judgment DD avoids.
- If BMR or RoW: coders may code quietly manipulated hegemonic regimes as democracies, or let long dominance itself lower their fairness ratings, so the regime variable partly reflects the comparison it is meant to set up.
- Say how the comparison moves: which group gains or loses which cases, and in which direction that pushes the difference (or that the direction is unknown).

**Wrong turns:** declaring one coding correct in general; naming a misclassification without saying which group it contaminates; forgetting that type2 lets a user recode DD.

**Model answer (b), one of several:** BMR. DD as published codes a ruling party that has never lost as a dictatorship, so the long-ruling group would hold only parties that later lost office, a sample chosen on a future event; recoding type2 brings back the judgment DD was built to avoid. BMR keeps long-ruling parties unless the record shows fraud, or coups or abuse of power that could explain the long hold; abuse counts against fairness only if it leaves the opposition no real chance. Its likely error is the regime that manipulates quietly, through patronage and an uneven playing field rather than visible fraud, coded a democracy. Those cases land in the long-ruling group. If their manipulation runs through targeted spending instead of public goods, they pull that group's average down and overstate any advantage of alternation. A robustness check would drop cases V-Dem marks as grey-zone.

</details>

## Flashback

**From Lesson [3.1](03-01-what-counts-as-a-democracy.md) (What counts as a democracy):** *(Diagnose: Exegetical (a) · Evaluative (b).)* Invented. Osgrave has free multiparty elections with universal suffrage, three handovers after defeats, a free press and civilian control of army and budget. But in two northern provinces police and courts serve the big landowners: tenants who sue them lose, and evictions ignore the law. Northern ballots are secret and fairly counted. Three invented labels:

> X: "An electoral regime; leave it there."
>
> Y: "A democratic regime but not a democratic state."
>
> Z: "Not a democracy: democracy requires the rule of law throughout the territory."

(a) Name each move in 3.1's terms, and say whether it counts Osgrave a democratic regime. One line each.

(b) Y assumes the northern deficit leaves the contest untouched. Does it? 100 words or fewer, any verdict.

<details>
<summary>Solution</summary>

**Must hit, strict (a):**

- X: Sartori's remedy, climbing the [ladder of abstraction](../reference.md#ladder-of-abstraction) to "regime": fewer attributes, more cases, less said. Neither grants nor denies a democratic regime.

- Y: Collier and Levitsky's [shifting the overarching concept](../reference.md#democracy-with-adjectives), from regime to state. Grants a democratic regime in full and raises the standard for the state.

- Z: precising the definition: territorial rule of law becomes a defining attribute, so Osgrave falls out. Denies it, at the cost of a new baseline for every case.

**Accept (a):** for Z, "a thick or liberal definition" if the attribute is said to be added so that the case falls out.

**Must hit, any verdict (b):**

- The thin side: the ballot, the count and three handovers pass; the courts' bias is a variable that travels with elections.

- The thick side: organizing and standing are parts of the contest, which tenants at a landowner's mercy may not dare.

- The observation that would decide it.

**Wrong turns:** reading "electoral regime" as the diminished subtype "electoral democracy" (a subtype keeps the word; X drops it); calling Y a diminished subtype (no adjective; the regime is granted); calling Z [conceptual stretching](../reference.md#conceptual-stretching) (Z narrows the concept; stretching loosens it).

**Model answer (b), one of several:** Not obviously. The ballot, the count and three handovers pass the thin rule, which treats the courts' bias as a separate variable. But the thick position counts organizing as part of the contest, and tenants who lose every suit and can be evicted at will may vote in secret yet never unionize, campaign or stand against a landowner's candidate. I would check whether northern tenants organize and field candidates: if they do, Y's split holds; if not, the deficit reaches the contest.

</details>

## Connections

- **Backward:** DD's fourth rule operationalizes [3.1](03-01-what-counts-as-a-democracy.md)'s minimalist definition; [3.2](03-02-measuring-regimes-polity-and-freedom-house.md) supplied the Polity and Freedom House columns and the dispute over [continuous vs categorical measures](../reference.md#continuous-vs-categorical-measures); [`political-institutions` 2.1](../../political-institutions/lessons/02-01-measuring-outcomes.md) showed two indices disagreeing by design, and its [4.4](../../political-institutions/lessons/04-04-party-systems.md) and [5.2](../../political-institutions/lessons/05-02-decentralization-in-practice.md) drew the dominant-versus-hegemonic line that the alternation rule turns into an event.
- **Forward:** [3.4](03-04-hybrid-regimes.md) asks what V-Dem's electoral autocracies are, through Schedler and through Levitsky and Way; [4.2](04-02-modernizations-hard-cases-india-singapore-and-the-gulf.md) runs India and Singapore through these codings; [4.8](04-08-explaining-and-measuring-backsliding.md) takes up whether expert-coded indices overstate recent decline. [`empirical-political-economy`](../../empirical-political-economy/syllabus.md) [1.3](../../empirical-political-economy/lessons/01-03-measurement-before-identification.md) treats a democracy index as a measurement problem for estimation (construct validity).
- **Sideways:** CGV's two regimes with one record are a failure of [identification](../../econometrics/reference.md#identification) in `econometrics`' sense: no amount of data on results separates them. DD's choice to accept false negatives (type2) rather than false positives is the trade-off of [Type I and Type II error](../../prob-stat-refresher/reference.md#type-i-and-type-ii-error-power) in `prob-stat-refresher`, made once for a whole dataset. And a misclassified dichotomy used as a regressor is the non-classical error of [`econometrics` 3.5](../../econometrics/lessons/03-05-measurement-error-and-simultaneity.md).
