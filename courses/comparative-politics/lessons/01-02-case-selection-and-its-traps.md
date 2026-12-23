# Comparative Politics · Lesson 1.2: Case selection and its traps

> ⏱ ~15 min · Module 1: The comparative method · Builds on: [1.1](01-01-mills-methods-and-the-two-designs.md), [`social-theory` 1.4](../../social-theory/lessons/01-04-testing-a-social-explanation.md), [`econometrics` 4.6](../../econometrics/lessons/04-06-synthetic-control.md) · Unlocks: [1.3](01-03-process-tracing.md)

## Why this matters

On 13 November 1888 Edward Tylor read a paper to the Anthropological Institute built on tables of the marriage customs of "between three and four hundred peoples", sorted to see which customs travelled together. Francis Galton, in the chair, praised the paper and asked one question: how many of those peoples were separate observations, and how many had copied the same original? A comparison can be decided before any evidence is read: by which cases go in, and whether they are really separate.

## The idea

[`social-theory` 1.4](../../social-theory/lessons/01-04-testing-a-social-explanation.md) named the commonest trap, [choosing cases by their outcome](../../social-theory/reference.md#selection), and its fix: include cases where the outcome did not happen. This lesson goes further: why choosing by outcome fails for most claims but suits one kind; which cases say most about a theory; how to narrow a theory honestly; and what to do when cases are not separate observations.

"Selection" has three senses in this library: units sorting themselves into the cause ([`econometrics`: selection bias](../../econometrics/reference.md#selection-bias)), states choosing winnable wars ([`international-relations` 3.3](../../international-relations/lessons/03-03-explaining-the-democratic-peace.md)), and the researcher choosing cases by outcome. Here it means the third.

## Source

Francis Galton, remarks in the discussion of E. B. Tylor, "On a Method of Investigating the Development of Institutions; applied to Laws of Marriage and Descent", *Journal of the Anthropological Institute of Great Britain and Ireland* 18 (1889), p. 270. This is reported speech, the Journal's third-person record of Galton's remarks:

> Dr. Tylor's memoir dealt both with a method and with conclusions; it was of the method only that he (Mr. Galton) would now speak. It consisted in ascertaining the degree in which the concurrence of certain customs was exceptionally frequent. ... It was extremely desirable for the sake of those who may wish to study the evidence for Dr. Tylor's conclusions, that full information should be given as to the degree in which the customs of the tribes and races which are compared together are independent. It might be, that some of the tribes had derived them from a common source, so that they were duplicate copies of the same original. Certainly, in such an investigation as this, each of the observations ought, in the language of statisticians, to be carefully "weighted."

**Reading.** Galton accepts the method, an early cross-tabulation counting customs that occur together more often than chance allows (Tylor's "adhesions"), and raises one objection: the observations may not be independent. The weight falls on "independent", "common source" and "duplicate copies": if one people learned a custom from another, the table counts one event twice. "Weighted" carries the remedy, which is statistical, not a ban on comparing. Tylor replied (p. 272) that the difficulty was ever present, and that over the whole world correspondences due to historical connection would tend to offset one another. The two readings that still divide comparativists start here: a diffusionist reads co-occurrence as borrowing, so there are fewer independent cases than were counted; Tylor's side reads it as independent invention under common causes, evidence of a law. The count alone cannot tell them apart.

## The method

**Choosing by outcome.** Barbara Geddes, "How the Cases You Choose Affect the Answers You Get" (*Political Analysis*, 1990), sharpened the warning twice: cases that share an outcome cannot show that the supposed cause is rarer where the outcome is absent, and cutting a sample on the outcome distorts the relationship in the cases kept. [Selection on the dependent variable](../reference.md#selection-on-the-dependent-variable), reconstructed:

**P1.** "X raises the chance of Y" is a claim about a difference between cases with X and cases without it. *[conceptual]* *In words:* it compares how often Y follows X with how often Y happens without X.

**P2.** A sample of Y-cases shows how often X accompanies Y, not how often Y follows X. *[conceptual]* *In words:* among protests you can count closures, not the closures that passed quietly; it is 1.1's [method of agreement](../reference.md#method-of-agreement) with nothing to disagree with.

**P3.** Cutting a sample on Y compresses Y's range and biases the estimated X–Y slope, in the standard linear set-up toward zero. *[measurement]* *In words:* the cases kept cleared the bar whatever their X ([truncation on the outcome](../reference.md#truncation-on-the-outcome); picture below).

**∴ C.** A probability-raising claim cannot be tested on cases chosen for their outcome. *In words:* to show X matters, you need cases where Y did not happen.

The rival is the [necessary-condition claim](../reference.md#necessary-condition-claims). "No Y without X" is about Y-cases only, so P1 is false of it, and one Y-case without X refutes it. Douglas Dion (*Comparative Politics*, 1998) defended choosing cases on the outcome for such claims; Braumoeller and Goertz (*American Journal of Political Science*, 2000) set out how to test them. Positive cases are also where mechanisms are traced ([1.3](01-03-process-tracing.md)).

**Kinds of case.** Seawright and Gerring (*Political Research Quarterly*, 2008) list typical and deviant cases among their techniques; Eckstein's 1975 chapter in the *Handbook of Political Science* described the [crucial case](../reference.md#crucial-case), one that must fit if the theory is true, with most- and least-likely cases as its practical stand-ins.

| Kind | Chosen because | What it can show |
|---|---|---|
| [Typical](../reference.md#typical-case) | it fits the cross-case pattern | how the mechanism runs where the pattern holds |
| [Deviant](../reference.md#deviant-case) | its outcome breaks the pattern | an omitted cause or a scope condition; it does not refute a tendency |
| [Most-likely](../reference.md#most-likely-case) | the theory's conditions are strongest and rivals predict the same | a fit adds little; a miss hurts badly |
| [Least-likely](../reference.md#least-likely-case) | the theory's conditions are weak or rivals predict the opposite | a fit helps a lot; a miss adds little |

Robert Michels chose a least-likely case on purpose (*Political Parties*, Paul translation, 1915, ch. I, p. 11): parties founded against oligarchy were where it should least appear, so studying them was "most valuable and most decisive in its results". In [1.3](01-03-process-tracing.md)'s terms, a most-likely case works like a hoop test and a least-likely case like a smoking gun.

**Scope conditions.** When a deviant case breaks a theory, one honest reply is [`philosophical-method` 4.1](../../philosophical-method/lessons/04-01-objections-and-replies.md)'s [concede and restrict](../../philosophical-method/reference.md#concede-and-restrict). A [scope condition](../reference.md#scope-conditions) is legitimate when some possible case could still violate it and it has a reason beyond the case that prompted it (would you have drawn it before the objection; does it do work elsewhere?). Otherwise it is ad hoc. Its price is the territory given up.

**Not separate cases.** [Galton's problem](../reference.md#galtons-problem): cases are not independent when an institution spreads by borrowing, descends from a common origin, or answers a common shock. The label postdates Galton: it was in print by 1961, in Raoul Naroll's "Two Solutions to Galton's Problem". [Diffusion and a common shock](../reference.md#diffusion-and-common-shocks) produce the same cluster; timing and contact (who moved first, who was in touch with whom) tell them apart, if anything does. Large-N work meets the same problem as a breach of [SUTVA's "no interference"](../../econometrics/reference.md#sutva). Diffusion returns in [4.5](04-05-waves-of-democratization.md).

**When large-N or synthetic control does better.** For a probabilistic claim over a population that can be listed, a dataset with the non-cases beats any hand-picked set. With one treated unit, [synthetic control](../../econometrics/reference.md#synthetic-control) ([`econometrics` 4.6](../../econometrics/lessons/04-06-synthetic-control.md)) builds the comparison as a weighted average of donors fitted on the years before. Abadie and Gardeazabal applied it to conflict in the Basque Country (*American Economic Review*, 2003), and Abadie, Diamond and Hainmueller to German reunification (*American Journal of Political Science*, 2015). It has its own small-N floor: with 12 comparison countries the smallest placebo $p$-value is $1/13$.

**The crux.** Whether the claim under test says X raises the probability of Y (then the cases must vary on Y) or says Y never occurs without X (then Y-cases test it).

**What would move it.** How the theory's authors state it. Restated as a necessary condition, a theory gains a clean test on positive cases but stops saying how often X occurs without Y; and a necessary condition present almost everywhere is true but empty, which only non-Y cases reveal. Defenders of probabilistic claims reply that few social causes are strictly necessary, so the restatement is usually false; their rivals, that a theory should be tested in the form its authors gave it.

## What selecting on the outcome does

![Invented scatter of 24 cases with a dashed cutoff on the outcome; the fitted line through all cases is steeper than the line through the 13 cases above the cutoff](assets/01-02-fig1.svg)

*Invented data: the same 24 cases, fitted twice. Keeping only the cases above the cutoff on the outcome hides most of the relationship they were meant to test.*

## Worked examples

**Example 1 (clean, invented): Ellaria's protests.** A researcher studies the 5 of Ellaria's 20 provinces that had mass protests in 2019–2023 and finds that all 5 had a large factory closure the year before: closures, she concludes, spark protest. The full invented table:

| | Protest | No protest | Total |
|---|---|---|---|
| Closure | 5 | 10 | 15 |
| No closure | 0 | 5 | 5 |

Protest followed 5 of 15 closures, a rate of $1/3$, and none of the 5 non-closures. Closures did raise the chance of protest, but her design could not have shown it: her five cases would look identical if every province had had a closure, which would then explain nothing. Only the 15 quiet provinces show closure is rarer where protest is absent (10 of 15, against 5 of 5), and that "every protest followed a closure" overstates the link: 10 of 15 closures produced no protest. Her cases suited a narrower claim, that protest needs a closure: one protest province without one would have refuted it.

**Example 2 (hard, real): the 2025 "Gen Z" protests.** In 2025 youth-led protests grouped under a "Gen Z" label ran in Kenya (25 June), Indonesia (late August), Nepal (from 8 September, after a ban on social-media platforms; the prime minister resigned on 9 September), Morocco (from late September, as GenZ 212), Madagascar (from 25 September; a military takeover followed in October) and Peru (protests over a pension law; Congress removed President Boluarte on 10 October). The EIU's Democracy Index 2025 names "Gen Z" uprisings across Asia and Sub-Saharan Africa. Six cases of one cause, or one case of diffusion?

Three readings fit. *Diffusion:* symbols and tactics were borrowed. A pirate flag from the Japanese comic *One Piece*, raised in Indonesia in August and Nepal in September, became in adapted form the emblem of Madagascar's movement (Al Jazeera, 14 October 2025), and AP reported that Madagascar's protesters cited Nepal as an inspiration. Then the six are nearer one case counted six times. *Common shock:* a shared condition reached many countries at once, and each answered it. *Independent responses:* each movement began from its own local occasion, and the label is the observers'. Even the membership is unsettled: lists differ by outlet.

**Where it stops.** Counting cannot separate the three. Timing and contact help (citations of earlier movements, shared organizers and copied texts favour diffusion; onset tracking a shock rather than the network favours a common shock), but each is within-case evidence ([1.3](01-03-process-tracing.md)), and the flag cuts both ways: it proves contact, not that the protest needed it. Diffusionists answer that a borrowed repertoire lowers the cost of protest; the local-grievance side, that an emblem decorates a protest it did not cause.

## Watch out

- **You might think adding a few negative cases cures selection on the outcome, but actually they must be chosen without regard to X.** Hand-picked quiet cases that lack X rebuild the bias from the other side.
- **You might think a deviant case refutes a theory, but actually it refutes only a deterministic one.** Against a tendency it is a pointer to an omitted cause or a scope condition.
- **You might think a least-likely case that fits proves a theory, but actually it is strong evidence, not proof.** Michels called his result "a conclusive proof"; his parties may have shared another feature that bred oligarchy.
- **You might think Galton's problem is a small-sample problem, but actually it bites at any size.** Three hundred peoples who copied ten originals carry the evidence of nearer ten.

## One-liner

> Cases can settle the answer before you look: match them to the claim's form, know what each kind can show, narrow theories only in ways a case could still break, and ask whether your cases copied one another.

## Problems

**P1 (🟢) *(Exegetical.)*** Apply to a hard case. An invented theory: *armies recruited by nationwide conscription stage coups less often than volunteer armies, because conscripts drawn from every region will not follow their officers against the government.* An invented rival: *coups follow deep economic crises, whatever the army.* For each invented case, name its kind (typical, deviant, most-likely or least-likely, for the conscription theory) and say what a fit or a miss there does to the theory. One line each.

(a) In a 40-country dataset covering 1960–2000, most conscript armies never staged a coup. Ellaria had a conscript army and no coup in those years, and on income and crisis history it sits near the dataset's average.

(b) Farrowen has had a conscript army for fifty years and had a coup in 1981, a year with no economic crisis; nothing else in the dataset predicted it.

(c) Chosen before its record is checked: Ellaria in 2010–2020, outside the dataset, with universal conscription, conscripts serving in mixed-region units, steady growth and no crisis.

(d) Chosen before its record is checked: Farrowen in 2015–2020, with a conscript army in mixed-region units and an output fall of a fifth in 2016.

**P2 (🟡) *(Exegetical (a) · Evaluative (b).)*** An invented theory: *presidents who win more than 60 percent of the vote in their first election go on to extend their term limits.* Farrowen's president won 64 percent in 2008; his party held 38 percent of the seats in parliament, which can amend the constitution only by a two-thirds vote; he left office in 2018 after two terms.

(a) State a scope condition that absorbs Farrowen and could still be violated by a describable case. One line.

(b) Is your restriction ad hoc? Apply [`philosophical-method` 4.1](../../philosophical-method/lessons/04-01-objections-and-replies.md)'s test and name what the theory gives up. 150 words or fewer.

**P3 (🔴) *(Exegetical (a) · Evaluative (b).)*** An invented cross-national dataset tests the theory that *governments adopt presidential term limits after an opposition party first wins power*. It counts Ellaria's and Farrowen's term-limit amendments as two independent confirmations: each followed a first opposition victory. The two countries share a border and a language, adopted their amendments 18 months apart, and drafted them with the same team of foreign advisers, sent by a donor that had made aid conditional on "governance reform" the year before Ellaria's amendment.

(a) Name the problem, and give three explanations of the pair of adoptions. One line each.

(b) Propose a check that separates diffusion from a common shock, and name the ambiguity it leaves. 150 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Exegetical, strict)*

**Must hit, strict:**

- (a) Typical: it sits on the pattern. A fit adds little new support; it is the place to trace how conscription works where it seems to.

- (b) Deviant: a surprise given the pattern. It does not refute a claim about how often coups happen; it points to an omitted cause (say, officers drawn from one region) or a scope condition.

- (c) Most-likely: the theory's conditions are at their strongest and the rival also predicts no coup. No coup adds little; a coup would hurt the theory badly.

- (d) Least-likely: the rival predicts a coup after the 2016 crisis, while the theory predicts none. No coup would support the theory strongly; a coup would count only weakly against it, since the rival explains it.

**Wrong turns:** calling (d) most-likely because conscription is present: what makes a case hard is that rivals predict the opposite. Calling (b) a refutation: the theory is stated as "less often". Reading (c) as strong support if it fits: everyone predicted that.

**Model answer:** (a) Typical; a fit confirms little but shows the mechanism. (b) Deviant; look for an omitted cause or a scope condition, not a refutation. (c) Most-likely; a fit adds little, a coup would hurt badly. (d) Least-likely; no coup would help a lot, a coup adds little against the theory.

---

**P2** *(Exegetical (a) · Evaluative (b))*

**Must hit, strict (a):**

- A condition that excludes Farrowen and that a describable case could violate, for example: "the theory holds only where the president's party controls enough seats to amend the constitution". It fails if a landslide winner with such a majority leaves on time.

**Accept:** other conditions with the same property (only where term limits can be changed by ordinary statute; only where the president's party or coalition holds two-thirds of the seats), if the stem's facts put Farrowen outside them.

**Model answer (a):** The theory holds only where the president's party controls the two-thirds majority needed to amend the constitution; a landslide winner with such a majority who leaves on time would break it.

**Must hit, any verdict (b):**

- Apply the test: would the line have been drawn before Farrowen, and does it do work elsewhere (does it sort other landslide winners correctly)?

- Name the price: the theory now covers fewer presidents, and the explanatory work may shift from vote share to seat control.

- Say what would show the restriction is ad hoc: a condition shaped to fit only this case, or one no case could break.

**Wrong turns:** "the theory holds except in Farrowen" or "except where the president chooses to leave": both make the theory unfalsifiable. Treating one case as refuting a claim about most landslide winners.

**Model answer (b), one of several:** Not ad hoc, by PM 4.1's test. Extending a term limit means amending the constitution, so the seat condition follows from how extensions are done and could have been stated before Farrowen. It also does work elsewhere: it predicts that landslide winners without amending majorities leave on time. But the price is real. If every extender also held two-thirds of the seats, vote share may be doing nothing, and the honest restatement is about seats, not votes. That is a narrower and different theory.

---

**P3** *(Exegetical (a) · Evaluative (b))*

**Must hit, strict (a):**

- Galton's problem: the two adoptions may not be independent observations.

- Diffusion: Farrowen copied Ellaria (shared border, language and advisers).

- Common shock: both answered the donor's aid condition.

- Independent adoption: each followed its own first opposition victory, as the theory says, and the timing is coincidence. Only on this reading are they two confirmations.

**Model answer (a):** Galton's problem. Diffusion: Farrowen copied Ellaria's amendment through shared border, language and advisers. Common shock: both answered the donor's aid condition. Independent adoption: each followed its own first opposition victory, and the 18 months are coincidence.

**Must hit, any verdict (b):**

- A check using timing or contact, for example: did aid recipients with no tie to Ellaria adopt at the same time (common shock), or only Ellaria's neighbours and partners (diffusion)? Or compare the texts: does Farrowen's amendment copy Ellaria's wording or the donor's template?

- The ambiguity: the advisers are a channel for both mechanisms, the donor's template may itself have travelled through Ellaria, and both mechanisms can act at once.

**Wrong turns:** treating the 18-month gap as proof of diffusion (a shock can reach two countries at different speeds). Answering "add more countries": more cases that share the same donor do not remove the dependence.

**Model answer (b), one of several:** Compare Ellaria and Farrowen with other recipients of the same aid condition that share neither border, language nor advisers. If they adopted term limits in the same window, the donor's condition looks like the common shock; if only countries tied to Ellaria did, diffusion gains. Then check the drafts: wording copied from Ellaria's text points to borrowing, wording from the donor's template to the shock. What it cannot settle: the shared advisers carried both, so a template could have come through Ellaria, and a shock can start a change that contact then shapes. The check also cannot say whether either adoption confirms the theory.

</details>

## Connections

- **Backward:** [1.1](01-01-mills-methods-and-the-two-designs.md) built its two designs on cases already chosen; this lesson asks how they are chosen. [`social-theory` 1.4](../../social-theory/lessons/01-04-testing-a-social-explanation.md) named [selection](../../social-theory/reference.md#selection) and the cure of negative cases; scope conditions are [`philosophical-method` 4.1](../../philosophical-method/lessons/04-01-objections-and-replies.md)'s concede-and-restrict, and a rival nobody generated is its 2.1's [best of a bad lot](../../philosophical-method/reference.md#best-of-a-bad-lot).
- **Forward:** [1.3](01-03-process-tracing.md) makes the likelihood talk exact (hoop tests, smoking guns) and traces mechanisms inside positive cases; [4.5](04-05-waves-of-democratization.md) meets Galton's problem in waves of democratization, where diffusion and common shocks compete again; [3.7](03-07-how-dictators-survive-parties-legislatures-and-elections.md) reads Michels.
- **Sideways:** selection bias as a term in a decomposition is [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md), and synthetic control is its [4.6](../../econometrics/lessons/04-06-synthetic-control.md); IR's [selection into winnable wars](../../international-relations/reference.md#selection-into-winnable-wars) ([`international-relations` 3.3](../../international-relations/lessons/03-03-explaining-the-democratic-peace.md)) is states selecting, not researchers. The identification sequel, which asks who chose the treatment rather than who chose the cases, is [`empirical-political-economy` 1.2](../../empirical-political-economy/lessons/01-02-why-political-treatments-are-never-assigned.md), and the resource curse's cross-national tests are [`institutions-and-development`](../../institutions-and-development/syllabus.md) [5.4](../../institutions-and-development/lessons/05-04-the-resource-curse-dispute.md)'s.
