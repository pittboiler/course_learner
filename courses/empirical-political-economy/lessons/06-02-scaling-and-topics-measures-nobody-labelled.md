# Empirical Political Economy · Lesson 6.2: Scaling and topics: measures nobody labelled

> ⏱ ~15 min · Module 6: Measurement at scale, and the credibility of the literature · Builds on: [6.1](06-01-text-as-data-from-documents-to-a-validated-label.md), [1.4](01-04-ideal-points-reading-ideology-from-votes.md), [`political-economy` 1.4](../../political-economy/lessons/01-04-persuasion-and-the-media.md), [`statistical-learning` 6.3](../../statistical-learning/lessons/06-03-mixture-models-and-em.md) · Unlocks: [6.3](06-03-measuring-polarization.md)

## Why this matters

In [6.1](06-01-text-as-data-from-documents-to-a-validated-label.md) somebody first said what to look for. Here nobody does: a program is handed a pile of speeches and returns a line with every speaker on it, or a list of topics. Run one on the speeches of Ireland's parliament, and the main line does not run from left to right. It runs from government to opposition. The program did its job. What did it measure?

## The idea

Texts that use words at similar rates go close together; texts that don't go far apart. That is all a scaling program knows. Tell it where a few texts stand, and it places the others by resemblance. Tell it nothing, and it finds the line that best separates their word use, and hands it over without a name. A topic model finds words that keep company; you say what the company is about.

[1.4](01-04-ideal-points-reading-ideology-from-votes.md) placed legislators by their votes, and found that the line's zero, unit and direction are chosen, not found. The same holds for words, with a new trouble: a vote is at least about a bill, but a word can give away ideology, office, dialect or the year.

## The measure

**Target.** Either a *position* on a dimension you care about, such as economic left and right, or a *summary* of what a collection is about. The danger is the same: the method returns something whether or not it is your target ([construct validity](../reference.md#construct-validity) again).

**Instrument.** Four tools, all starting from 6.1's [table of texts by words](../reference.md#document-term-matrix).

*[Reference texts](../reference.md#reference-text-scaling)* (Wordscores). Take a few texts whose positions experts have given. Score each word by the average of those positions, weighted by how heavily each reference uses it. Score a new text by the average of its words.

*[Word frequencies](../reference.md#word-frequency-scaling)* (Wordfish). No references. The count of word $j$ in text $i$ is [Poisson](../../prob-stat-refresher/lessons/02-02-discrete-distributions.md) with mean

$$\exp(a_i+\psi_j+b_j x_i).$$

Here $a_i$ allows for long texts and $\psi_j$ for common words, $x_i$ is the text's position, and $b_j$ is how sharply word $j$ separates texts at different positions. This is 1.4's model with words in place of votes. (Its authors, Slapin and Proksch, write $\alpha_i,\beta_j,\omega_i$ for our $a_i,b_j,x_i$.)

*[Partisan phrases](../reference.md#media-slant-index)* (media slant). Take phrases that Republican and Democratic members of Congress use at different rates, and record how each one's use varies with how Republican the member's district is. Then ask of a newspaper that uses them: if it were a member of Congress, how Republican would its district be?

*[Topics](../reference.md#topic-model)*. (Blei, Ng and Jordan, 2003.) A topic is a list of word probabilities. Each document mixes several topics; each *word* comes from one. (A [mixture model](../../statistical-learning/reference.md#gaussian-mixture-model) would give each *document* one. P2 shows the cost.)

**Error model.** Given a text's position, its words are drawn independently. Real speech repeats itself, so standard errors built on this are too small.

**Result.** *[Shared words pull every text inward](../reference.md#raw-score-bunching).* Reference $r$ has position $A_r$. $F_{ij}$ is the share of text $i$'s words that are word $j$, and $P_{rj}$ is reference $r$'s rate for word $j$ divided by the sum of all the references' rates. The word's score is $\sum_r P_{rj}A_r$, so the text's raw score is

$$R_i=\sum_j F_{ij}\sum_r P_{rj}A_r=\sum_r O_{ir}A_r,\qquad O_{ir}=\sum_j F_{ij}P_{rj}\ge 0,\quad \sum_r O_{ir}=1 .$$

It is a weighted average of the references' positions. Score the most extreme reference by its own words: if it shares any word with a reference placed elsewhere, some weight falls there, and it misses its own position. *In words:* words that everyone uses score near the middle and drag every text there. Raw scores carry order and relative spacing; someone has to [stretch the scale back](../reference.md#rescaling-text-scores), and Example 1 shows two ways that disagree.

**Result.** *[Nothing in the counts names the line](../reference.md#naming-the-dimension).* Pick any $p$ and any $q\neq 0$. Replace every $x_i$ by $p+qx_i$, every $b_j$ by $b_j/q$ and every $\psi_j$ by $\psi_j-b_jp/q$. Every expected count is unchanged, just as in [1.4](../reference.md#scale-identification): origin, unit and direction are chosen. (The slopes float too: add a constant to every $b_j$ and the $a_i$ absorb it.) And the line found is the one that best separates word use, whatever that is. *In words:* the program can put texts in order; only the analyst can say what the order is of.

**Validation.** There are no labels for [6.1's checks](../reference.md#label-validation). *Against something independent:* experts, votes, surveys. *Against a rival reading:* does the line follow office, year or language better than ideology? *For topics:* [name a topic](../reference.md#naming-topics) from a random sample of the documents high on it, not from its top words. The [number of topics](../reference.md#number-of-topics) is your input, so report whether your conclusion moves with more or fewer. Fit will not choose for you: models that predict unseen text better may give topics that people find less meaningful (Chang and co-authors, 2009).

## The evidence

**Study 1: manifestos nobody read.** Michael Laver, Kenneth Benoit and John Garry (2003). *Compared:* the words of three British manifestos of 1997 with those of the same parties' 1992 manifestos, placed by experts on economic policy: Labour 5.35, Liberal Democrats 8.21, Conservatives 17.21 (higher is further right). *Assumption:* the words mean in 1997 what they meant in 1992. *Estimates* (Table 2), beside a separate expert survey of 1997:

| | Raw score | Rescaled (s.e.) | Experts, 1997 |
|---|---|---|---|
| Liberal Democrats | 10.22 | 5.00 (0.36) | 5.77 |
| Labour | 10.40 | 9.17 (0.35) | 10.30 |
| Conservatives | 10.74 | 17.18 (0.33) | 15.05 |

The words put Labour to the right of the Liberal Democrats, as the new experts did and the old ones had not. The raw column is the first Result in real data: the references span 12 points, the new texts half a point. *Critique:* where rescaled texts land depends on which are scored together (Martin and Vanberg, 2008), and the method states no model of how words are produced; it works where it happens to approximate one (Lowe, 2008). *In its defence:* the order survives any stretch, and it matches experts who had never seen the scores. (The spacing matches less well: words put Labour a third of the way from the Liberal Democrats to the Conservatives, experts half.)

**Study 2: readers or owners?** Matthew Gentzkow and Jesse Shapiro (2010) measure the slant of 433 US daily newspapers in 2005 (74 percent of circulation in 2001). *Compared:* papers in more and less Republican markets, and papers with one owner in different markets. *Assumption:* papers did not make their markets' politics. *Estimates* (Table III, 429 papers): slant rises by **0.146 (0.015)** per unit of the market's Republican vote share, or about 0.015 for ten points. Among papers with the same owner it is 0.160 (0.019). With church attendance as an [instrument](../../econometrics/reference.md#instrumental-variable) for the market's politics, valid if churchgoing touches slant in no other way, it is 0.161 (0.061; 421 papers). Within states, readers' politics account for **22 percent (4.1)** of the variance in slant and owners for **4 (4.6)** (Table IV). The two differ significantly, but our 95 percent interval for owners runs up to 13.

*Critique:* by the authors' own benchmark, about 63 percent of the variation in measured slant is noise. And slant is relative language, not accuracy: two papers can use the same phrases and cover different stories. *Reply:* noise in the outcome blurs the fit, not the slope, and shrinks both shares alike. [`political-economy` 1.4](../../political-economy/lessons/01-04-persuasion-and-the-media.md) left open whether [slant](../../political-economy/reference.md#media-slant) follows readers or owners. For US dailies in 2005, these estimates put readers well ahead.

**One family of methods, three axes.** On German manifestos of 1990–2005, the economic scale tracks other left–right measures: correlations of .81 to .98, each over only 5 to 15 manifestos (Slapin and Proksch, 2008). In European Parliament speeches the main line follows European integration and national divisions, not left against right (Proksch and Slapin, 2010). In the Irish Dáil it is [government against opposition](../reference.md#government-opposition-dimension) (Lauderdale and Herzog, 2016).

**The crux.** For slant: do papers write like their readers because readers buy what they agree with, or because years of reading made them agree? Comparing markets cannot say; the case leans on the instrument. For scaling, nobody disputes the second Result; the argument is over the label in each application.

**What would move it.** Markets whose politics shift for reasons outside the news: if their papers do not follow, that embarrasses the reader-led account, which can reply that papers adjust slowly. Papers that change owner in an unchanged market: if slant follows the owner, that embarrasses it too, though owners choose what to buy.

## Picture

![Three scales from 0 to 10. References at 0, 5 and 10 slant inward to raw scores of 3.75, 5 and 6.25, with texts A at 4.25 and B at 5.75. Stretched, the references return and A is at 2, B at 8](assets/06-02-fig1.svg)

*Example 1: shared words pull every text inward; the stretch by anchors puts the references back.*

## Worked examples

**Example 1 (clean): score, then stretch.** In invented Ompera, experts place three manifestos at 0, 5 and 10 on public spending (0 spends most). Each text has 100 counted words.

| | grants | schools | savings | Assigned | Raw score |
|---|---|---|---|---|---|
| Reference 1 | 60 | 30 | 10 | 0 | 3.75 |
| Reference 2 | 30 | 40 | 30 | 5 | 5 |
| Reference 3 | 10 | 30 | 60 | 10 | 6.25 |
| New text A | 50 | 30 | 20 | | 4.25 |
| New text B | 20 | 30 | 50 | | 5.75 |

*Words.* "Grants" scores $0.6(0)+0.3(5)+0.1(10)=2.5$; likewise "schools" scores 5 and "savings" 7.5.

*Texts.* A scores $0.5(2.5)+0.3(5)+0.2(7.5)=4.25$. A centrist? No: the text at 0 itself scores 3.75.

*Stretch by anchors.* Send 3.75 back to 0 and 6.25 back to 10: distances are multiplied by 4. A lands at **2** and B at **8**.

*Stretch by spread* (Study 1's rule). Give the new texts the references' standard deviation, 5, around their own mean. A lands at 1.46 and B at 8.54. Now add a third text C (40, 30, 30), with a raw score of 4.75. A moves to **0.55** and B to **10.37**, off the scale, though neither changed a word. Under the anchors A and B stay put, and C is at 4.

**Example 2 (hard): a line, but of what?** Four parties in invented Dunimar, 100 counted words each.

| Party | delivered | failed | wages | enterprise | Fitted position |
|---|---|---|---|---|---|
| K: left, in government | 40 | 10 | 30 | 20 | +1 |
| L: right, in government | 40 | 10 | 20 | 30 | +1 |
| M: left, in opposition | 10 | 40 | 30 | 20 | −1 |
| N: right, in opposition | 10 | 40 | 20 | 30 | −1 |

K and L differ on "wages" by a ratio of 1.5, K and M on "delivered" by a ratio of 4. The word-frequency model puts its line where the difference is larger. (Our choices: mean 0, standard deviation 1, government on the plus side, slopes that average zero.) The line matches office perfectly and left against right not at all. "Delivered" gets a slope of +0.69, "failed" −0.69, the economic words 0.

Refit with the economic words alone, and the line is left against right: K and M at −1, L and N at +1. In the full table that is a second dimension, with 8 percent of the variation in log counts.

**Where it stops.** The program did nothing wrong. The words, or debates, that go in decide what the axis can be, so argue for that choice before you see the line.

## Watch out

- **You might think a raw score near the middle marks a moderate, but actually** extreme texts score near the middle too.
- **You might think the first dimension is ideology, but actually** it is whatever best separates word use, which may be office, country or year.
- **You might think a topic's top words are its name, but actually** the name is your interpretation, and needs documents behind it.

## One-liner

> Word counts put texts in order; the zero, the unit, the direction and above all the name of that order come from the analyst.

## Problems

**P1 (🟢)** *(Formal (a), (b) · Exegetical (c).)* Read the estimate. In invented Ompera, a regression across newspapers finds that readers' politics explain 24 percent of the variance in a slant index. A validation study puts 40 percent of the index's variance down to real slant. The rest is noise, unrelated to readers or owners.

(a) What share of the variance in *real* slant do readers' politics explain?

(b) Does the noise in the index bias the slope of slant on readers' politics? What would noise in the measure of *readers' politics* do to that slope? One line each.

(c) A columnist writes: "Readers explain 24 percent, so the other 76 percent is the owners." Reply in two sentences or fewer.

**P2 (🟡)** *(Formal (a), (b) · Exegetical (c).)* Two topics have these word probabilities:

| | river | levee | pupil | teacher |
|---|---|---|---|---|
| Topic 1 | 0.50 | 0.40 | 0.05 | 0.05 |
| Topic 2 | 0.05 | 0.05 | 0.50 | 0.40 |

An invented council minute from Ompera contains these words 5, 4, 5 and 4 times.

(a) A document draws half its words from topic 1 and half from topic 2. What share of its words do you expect each of the four to be?

(b) Treat the 18 words as independent draws. How many times likelier is this minute under that half-and-half mixture than if every word came from topic 1? Than if every word came from topic 2? A power of $e$ or a rough number will do.

(c) A third topic's most probable words are "item", "minute", "motion", "page" and "agenda". An analyst names it "democratic deliberation". What should the analyst do before naming it, and what do you expect them to find? 70 words or fewer.

**P3 (🔴)** *(Formal (a) · Exegetical (b), (c), (d).)* Diagnose. The speeches of Dunimar's four parties in two years are scaled together. Experts call K and M left, L and N right.

| Party | 2019 | | 2023 | |
|---|---|---|---|---|
| K | +0.8 | in government | −1.0 | in opposition |
| L | +1.0 | in government | +1.0 | in government |
| M | −1.0 | in opposition | +0.8 | in government |
| N | −0.8 | in opposition | −0.8 | in opposition |

From an **invented** newspaper: "Software that reads every speech has found a historic left turn by K and an equally historic right turn by M."

(a) Compute the average position of parties in office and of parties out of office, over both years. Then do the same for left parties and right parties.

(b) What does the axis measure? One sentence.

(c) Which two parties carry the case for your answer to (b), and what do they rule out that a table for 2019 alone could not? 60 words or fewer.

(d) Name one analysis that could show the newspaper to be right after all. 40 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Formal (a), (b) · Exegetical (c))*

(a) Let the index have variance 1. Readers explain 0.24 of it, and only 0.40 of it is real slant. The noise is unrelated to readers, so all of the 0.24 lies in the real part:

$$\frac{0.24}{0.40}=0.60 .$$

(b) No. Noise in the outcome that is unrelated to the regressor leaves the slope alone and widens its standard error. Noise in the measure of readers' politics would shrink the slope toward zero.

**Must hit, strict (a):**

- Divide the explained variance by the *real* variance: 60 percent.

**Must hit, strict (b):**

- Outcome: no bias, less precision. Regressor: shrinkage by its reliability.

**Must hit, strict (c):**

- Of the 76 points, 60 are noise that nobody explains.

- Owners cannot be read off as what is left over. They have to be measured, for instance by comparing papers that share an owner.

**Accept:** in (c), "at most 16 points", if the answer adds that these 16 may have other sources than owners.

**Wrong turns:** (a) $0.24\times 0.40 = 0.096$, which shrinks a figure that the noise has already shrunk. (b) "Noise always pulls toward zero": that is noise in the regressor.

**Model answer (c):** Sixty of those 76 points are noise in the index, and the remaining 16 could come from editors, cities or anything else besides readers. What owners explain has to be measured, not inferred from what is left.

*With the US figures:* Study 2's simple regression on readers' politics explains 19 percent of the variance in slant, and the authors' benchmark for real slant is 37 percent, so the share is about half.

---

**P2** *(Formal (a), (b) · Exegetical (c))*

(a) Average the two rows: river $0.275$, levee $0.225$, pupil $0.275$, teacher $0.225$.

(b) The minute has five river–pupil pairs and four levee–teacher pairs.

- One river and one pupil: $0.275^2 = 0.0756$ under the mixture, $0.50\times 0.05 = 0.025$ under either single topic. Ratio $3.025$.

- One levee and one teacher: $0.225^2 = 0.0506$ against $0.40\times 0.05 = 0.02$. Ratio $2.53$.

$$3.025^5\times 2.531^4 = e^{9.25}\approx 10{,}400 .$$

By symmetry the answer is the same against topic 1 and against topic 2.

**Must hit, strict (a), (b):**

- The mixture averages the *word probabilities*, word by word.

- About 10,400 (or $e^{9.25}$), for each topic.

**Must hit, strict (c):**

- Read a random sample of the documents that score high on the topic, not only its top words.

- Expect the furniture of minutes, present whatever is being debated.

**Accept:** in (b), any answer from 10,000 to 11,000. In (c), a second reader who names the topic without seeing the first name, or a check on whether the topic varies with anything the study cares about.

**Wrong turns:** assigning the minute to one topic because "it must be about something". In (b), averaging the two *likelihoods*, which gives a ratio of 1: that is the model with one topic per document. It would be split 50–50 here, but that means "I cannot tell which", not "both". In (c), rejecting the name because the words are dull: the documents decide, not the words.

**Model answer (c):** Read a random sample of minutes that score high on the topic, and have a second person name it without seeing the first name. I expect the vocabulary of any minutes, whatever the council discussed. If heavy use of it does not go with more debate, "deliberation" is the analyst's hope and not a finding. "Procedure" would be a safer name.

---

**P3** *(Formal (a) · Exegetical (b), (c), (d))*

(a) In office: K and L in 2019, L and M in 2023.

$$\frac{0.8+1.0+1.0+0.8}{4}=+0.9,\qquad \text{out of office: }\ \frac{-1.0-0.8-1.0-0.8}{4}=-0.9 .$$

Right (L and N): $\dfrac{1.0+1.0-0.8-0.8}{4}=+0.1$. Left (K and M): $\dfrac{0.8-1.0-1.0+0.8}{4}=-0.1$.

Office separates the parties by 1.8, ideology by 0.2.

**Must hit, strict (a):**

- $+0.9$ and $-0.9$; $+0.1$ and $-0.1$. K and M each count once in office and once out.

**Must hit, strict (b):**

- Government against opposition.

- (Worth adding: on the newspaper's reading, K stood beside right-wing L in 2019, although experts call K left.)

**Must hit, strict (c):**

- K and M, the two that changed office. They moved by $-1.8$ and $+1.8$, while L and N, which did not, moved by 0.

- In 2019 alone, K and L might sit together because of some *other lasting trait* they share: region, age, a common house style. A lasting trait cannot move K when it loses office.

**Must hit, strict (d):**

- Evidence on ideology in *both* years that does not depend on who governs, such as expert placements.

**Accept:** in (d), rescaling both years with economic vocabulary only, chosen before looking; votes, if the answer sees that ordinary votes also follow who governs ([1.4](01-04-ideal-points-reading-ideology-from-votes.md)'s pressure) and asks for free ones. In (c), "it is a [difference-in-differences](../../econometrics/reference.md#difference-in-differences) with switchers".

**Wrong turns:** "The software got the direction backwards": flip every sign, and K and M still move while L and N stay. For (c), "2019 alone could not tell office from left and right": it could, since K and L differ in ideology and sit together. For (d), subtracting the usual effect of office from K and M: with only these two switchers, that assumes what is to be tested.

**Model answer (c):** K and M. Each changed office and moved 1.8 toward the side of its new role, while L and N kept their roles and did not move. In 2019 alone, K and L might have shared some lasting trait, such as an old party's style. A lasting trait would not have moved K in 2023.

**Model answer (d):** Have experts place K and M on economic policy from their programmes, in 2019 and again in 2023. If K moved left and M right there too, the case no longer rests on who was defending the government.

</details>

## Flashback

**From Lesson [5.6](05-06-what-economic-shocks-do-to-votes.md) (What economic shocks do to votes):** *(Formal (a), (b) · Exegetical (c).)* In **invented** Brackendine only parties A and B stand. An import surge hits some districts. Two studies compare them with the rest, in changes, over the same four elections: three with party A in office, one with B. On average over the four, the surge moved *party A's* share by 0 points (study 1) and the share of *the party in office* by −3 (study 2). As in the lesson, it moves A's share by $a-p$ with A in office and by $a+p$ with B. Ignore sampling error.

(a) Find $a$ and $p$.

(b) What would each study have reported had each party held office twice?

(c) A newspaper: "The surge did nothing for party A. Blame cost whoever governed 3 points." Correct each sentence and say what misled it, in 60 words or fewer.

<details>
<summary>Solution</summary>

(a) *Study 1:* $\tfrac14\,[3(a-p)+(a+p)]=a-\tfrac12p=0$.

*Study 2:* with B in office, B's share moves by the opposite of A's, $-(a+p)$. So $\tfrac14\,[3(a-p)-(a+p)]=\tfrac12a-p=-3$.

The first gives $a=\tfrac12p$; then $-\tfrac34p=-3$, so $p=\mathbf{4}$ and $a=\mathbf{2}$.

*Check:* A's share moves by −2, −2, −2 and +6, average 0; the governing party's by −2, −2, −2 and −6, average −3.

(b) *Study 1:* $\tfrac14\,[2(a-p)+2(a+p)]=a=\mathbf{2}$. *Study 2:* $\tfrac14\,[2(a-p)-2(a+p)]=-p=\mathbf{-4}$.

**Must hit, strict (a), (b):**

- $a=2$, $p=4$; then 2 and −4. The sign turns for B's share.

**Must hit, strict (c):**

- A gained 2 points [whoever governed](../reference.md#punishment-or-realignment). Blame cost 4 points, not 3.

- What misled it: who held office when. A governed at three of the four elections, so blame hid its gain in study 1, and its gain softened the blame in study 2.

**Wrong turns:** putting 0 and −3 into the lesson's half sum and half difference ($a=-1.5$, $p=1.5$). Those need A's share with A in office and with A out; here each number already mixes the two. In (b), "nothing changes, since the voters are the same": the voters are, the averages are not.

**Model answer (c):** Party A gained 2 points for good, and blame cost whoever governed 4. A held office at three of the four elections, so blame cancelled its gain in the first average, while its gain hid part of the blame in the second. Both numbers describe the calendar of office as well as the voters.

</details>

## Connections

- **Backward:** [1.4](01-04-ideal-points-reading-ideology-from-votes.md) met the free shift, stretch and flip with votes, and [6.1](06-01-text-as-data-from-documents-to-a-validated-label.md) checked labels that somebody had defined; here the definition itself comes last. [4.5](04-05-media-and-persuasion.md) followed media to votes, and Study 2 runs the other way.
- **Forward:** [6.3](06-03-measuring-polarization.md) uses language as one measure of how far apart parties are, and asks how different two groups would look by luck alone.
- **Sideways:** [`political-economy` 1.4](../../political-economy/lessons/01-04-persuasion-and-the-media.md) modelled slant that readers demand, and [4.4](../../political-economy/lessons/04-04-regulatory-capture.md) slant that a government buys ([media capture](../../political-economy/reference.md#media-capture)). Gentzkow and Shapiro's comparison of readers with owners is the identification that the first left to this course. Topics come out as numbered lists for the reason that mixture components do: [label switching](../../statistical-learning/reference.md#label-switching) in [`statistical-learning` 6.3](../../statistical-learning/lessons/06-03-mixture-models-and-em.md). And a first dimension that nobody named is a first [principal component](../../statistical-learning/lessons/06-01-principal-component-analysis.md) with a Poisson model behind it.
