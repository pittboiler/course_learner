# Empirical Political Economy · Lesson 6.1: Text as data: from documents to a validated label

> ⏱ ~15 min · Module 6: Measurement at scale, and the credibility of the literature · Builds on: [1.3](01-03-measurement-before-identification.md), [`machine-learning` 3.1](../../machine-learning/lessons/03-01-naive-bayes.md), [`machine-learning` 4.2](../../machine-learning/lessons/04-02-classification-metrics.md), [`econometrics` 3.5](../../econometrics/lessons/03-05-measurement-error-and-simultaneity.md) · Unlocks: [6.2](06-02-scaling-and-topics-measures-nobody-labelled.md), [6.3](06-03-measuring-polarization.md)

## Why this matters

A model reads 4,000 campaign leaflets and marks those that promise public works. It is right 87 times in 100. One party, it finds, makes the promise 12 points more often than its rival. In truth both make it equally often. (Invented leaflets: see Example 2.) The study reported how often the model was wrong, but not *about whom*.

## The idea

Nobody has time to read 4,000 leaflets, so something cheaper does: a word list, a classifier, a language model. Its label is what a survey answer was in [1.3](01-03-measurement-before-identification.md): a report, sometimes wrong. It then becomes the *outcome* of a comparison, say one party against another. If the cheap reader errs equally often on both sides, the difference it reports is too small. If it errs more on one side, it can report a difference that is not there.

[`machine-learning` 3.1](../../machine-learning/lessons/03-01-naive-bayes.md) built a classifier for words and [4.2](../../machine-learning/lessons/04-02-classification-metrics.md) scored it. Here is what they left: a good score for the classifier is not yet a good estimate for the study. A few hundred documents, drawn at random and read by people, close the gap.

## The measure

**Target.** A property on which two careful readers would agree: "the leaflet promises to build or repair something local", not "the leaflet is populist". The later design uses the share of documents with it, or a difference in shares between groups.

**Instrument.** Three steps.

*Documents become counts.* One row per document, one column per word: the [document-term matrix](../reference.md#document-term-matrix). Word order is thrown away. Three invented leaflets:

- A: "We will repair the road and the bridge"
- B: "Roads repaired, bridges rebuilt"
- C: "The party will repair its image"

*The counts are cleaned.* Drop very common words, the [stopwords](../reference.md#stopwords-and-stemming) (we, will, the, and, its). As typed, A and B now share no word, though they make the same promise; A and C share "repair". Score likeness by the cosine of two rows, 0 for no shared word and 1 for the same proportions: A–B gets 0, A–C .33. Now cut endings (stemming), so that "roads" counts as "road", and A–B jumps to .87, with A–C still at .33:

| | repair | road | bridge | rebuilt | party | image |
|---|---|---|---|---|---|---|
| A | 1 | 1 | 1 | 0 | 0 | 0 |
| B | 1 | 1 | 1 | 1 | 0 | 0 |
| C | 1 | 0 | 0 | 0 | 1 | 1 |
| *weight* | 0 | .41 | .41 | 1.10 | 1.10 | 1.10 |

The last row is [tf-idf weighting](../reference.md#tf-idf-weighting) (one variant): multiply each count by $\ln(N/N_w)$, for $N$ documents, $N_w$ of them with the word. "Repair" is in all three, so it gets $\ln 1=0$, and A and C now share nothing. The leaflets never changed. Denny and Spirling (2018) show such choices changing what real models find.

*Counts become labels.* By a word list (a [dictionary](../reference.md#dictionary-method)); by a classifier [trained on hand-labelled documents](../reference.md#supervised-text-classification), such as naive Bayes or [logistic regression](../../statistical-learning/lessons/02-02-logistic-regression-and-classification.md); or by a [language model](../reference.md#language-model-annotation) given written instructions. A list that flags "repair" finds A, misses B as typed, and wrongly flags C. The others err less crudely, but all three are cheap readers who make mistakes.

**Error model.** Two rates, as for any [yes/no variable](../reference.md#misclassified-binary-variable). A share $e_0$ of the true noes is labelled yes (false alarms), and a share $e_1$ of the true yeses is labelled no (misses). They are $a_0$ and $a_1$ in [`econometrics` 3.5](../../econometrics/lessons/03-05-measurement-error-and-simultaneity.md); [recall](../../machine-learning/reference.md#recall) is $1-e_1$.

**Result.** *[Label error](../reference.md#label-error-in-regression).* If a share $p$ of documents truly has the property, the expected labelled share $q$ is the true yeses kept plus the false alarms:

$$q=p\,(1-e_1)+(1-p)\,e_0=e_0+(1-e_0-e_1)\,p .$$

Compare two groups, $J$ and $K$. If both have the same error rates, $e_0$ cancels:

$$q_J-q_K=(1-e_0-e_1)(p_J-p_K).$$

*In words:* equal mistakes shrink a difference and, as long as $e_0+e_1<1$, keep its sign. They cannot invent one.

If the error rates differ, take two groups with the *same* truth $p$:

$$q_J-q_K=p\,(e_{1K}-e_{1J})+(1-p)\,(e_{0J}-e_{0K}).$$

*In words:* the group whose yeses are missed more often looks as if it says the thing less, and none of the gap is real. Where the truth differs too, a term like this joins the shrunken gap: unequal mistakes can create a difference, hide one or reverse one.

This is the algebra behind two rows of [1.3](01-03-measurement-before-identification.md)'s table, for a label used as the *outcome*. A mislabelled *regressor* whose mistakes ignore the outcome shrinks a slope by [another factor](../../econometrics/reference.md#classical-measurement-error).

**Validation.** [Four checks](../reference.md#label-validation), in order.

1. *Do people agree?* Of 100 leaflets, two coders both say yes to 24, both say no to 64, and split on 12, six each way: agreement $p_o=.88$. But each says yes 30 percent of the time, so labels dealt at random would agree $p_e=.3^2+.7^2=.58$ of the time. [Cohen's kappa](../reference.md#intercoder-agreement), $\kappa=(p_o-p_e)/(1-p_e)=.30/.42=.71$, is the agreement beyond chance. If trained people cannot agree, there is nothing to check a machine against.
2. *Does the machine agree with people* on documents it was [neither trained nor tuned on](../../machine-learning/reference.md#splits-leaks-and-selection)? Report $e_0$, $e_1$ and [precision](../../machine-learning/reference.md#precision), not accuracy alone.
3. *Are the error rates the same* in the groups the design will compare?
4. *[Carry the hand codes into the estimate](../reference.md#hand-coded-correction).* In each group, draw documents at random and hand-code them. Then

$$\hat p=\underbrace{\bar M_{\text{all}}}_{\text{machine, every document}}+\underbrace{\bar H_{\text{sample}}-\bar M_{\text{sample}}}_{\text{hand minus machine, in the sample}} .$$

*In words:* let the machine read everything, then add back its average mistake. A random sample estimates that mistake, $p-q$, whatever the error rates; all it needs is hand codes fit to be the standard.

A language model gets the same checks and one more: name the model, version and date, and keep the instructions, since the same name may not be the same instrument next year. (The *American Journal of Political Science*, in a policy revised in August 2026, also asks how far a person checked the output.) And validation does not carry over: each new problem needs its own (Grimmer and Stewart, 2013).

Even then, measurement is not identification. A perfect label on every speech is a column of data. *Why* it differs between places is a question for Modules 2 to 5.

## The evidence

**Study 1: is the cheap reader any good?** Gilardi, Alizadeh and Kubli (*PNAS*, 2023). *Compared:* labels from one commercial model (gpt-3.5-turbo, spring 2023), given the instructions written for research assistants, with labels from crowd workers, on 6,183 English tweets and news articles in four sets. *Assumption:* where two trained annotators agree, they are right. *Estimates* (percent of labels agreeing; no standard errors in the text): the model beat the crowd by about 25 points on average. On whether a text was relevant, it matched the annotators 70, 81, 83 and 59 percent of the time. Two runs of the model agreed 91 percent of the time (97 at a less random setting), two trained annotators 79, two crowd workers 56.

*Critique.* The trained annotators are the yardstick, so the model cannot be shown to beat them, and texts on which they split were left out of the accuracy score. The 91 and 97 show consistency, and so does a ruler two centimetres short. *Reply:* the claim is against crowd workers, whom the field already used, and there texts, instructions and yardstick were the same.

**Study 2: is 90 percent enough?** Egami, Hinck, Stewart and Wei (*NeurIPS*, 2023). *Compared:* in a simulation of 5,000 documents, a regression on imperfect labels with the same regression on true ones. *Estimate:* with labels 90 percent accurate, intervals meant to cover the truth 95 percent of the time covered it 40 percent of the time. Each label was flipped with probability .10 whatever the document, so even *equal* mistakes did this: a narrow interval around a shrunken number. Their remedy, check 4 extended to regressions, restored valid intervals. *Assumption:* every document had a known, nonzero chance of being hand-coded.

*Critique.* The 40 belongs to one invented design; it is no law. *Reply:* the finding is the remedy, and it held on 18 real data sets. (A preprint by Baumann and co-authors, 2025, adds that the choice of model and instructions can by itself change a conclusion.)

*In use.* King, Pan and Roberts (2013) gathered posts from nearly 1,400 Chinese social media services before censors could remove them. Posts tied to collective action were likelier to be removed, whatever their view; criticism of the state was not. The label came first; the finding came from a comparison.

**The crux.** Is there an accuracy above which a cheap label may be used as if it were the truth? Ziems and co-authors (2023, as Egami and co-authors quote them) suggest that 70 percent may do for some lower-stakes or aggregate work. The other side says no figure will do: accuracy does not show whether mistakes follow the groups compared, and even equal ones spoil the size.

**What would move it.** Error rates from random hand-coded samples *within each group*. If they usually proved small and equal, the strict side would look fussy, though it could answer that only hand codes showed it. If they often differ, the threshold fails, except perhaps for rough description. One thing no sample settles: where experts split on "populist", a model that matches one school is not thereby [valid](../reference.md#construct-validity).

## Picture

![Four bars. Hayloft: true share 40 percent, labelled share 39 percent. Cobblestone: true share 40 percent, labelled share 27 percent, with 16 percent of leaflets missed and 3 percent false alarms](assets/06-01-fig1.svg)

Example 2: the true shares are level; the labelled gap is made entirely of Cobblestone's extra misses.

## Worked examples

**Example 1 (clean): reading a validation table.** In invented Veskarel, 200 leaflets drawn at random are hand-coded for "promises public works" and labelled by a classifier that never saw them.

| | labelled yes | labelled no | total |
|---|---|---|---|
| hand code yes | 45 | 15 | 60 |
| hand code no | 7 | 133 | 140 |

- *Accuracy:* $178/200=.89$. Always answering "no" would score .70.
- *Error rates:* $e_0=7/140=.05$ and $e_1=15/60=.25$. Precision is $45/52=.87$.
- *Kappa:* $p_e=.26\times.30+.74\times.70=.596$, so $\kappa=.294/.404=.73$, close to the human coders' .71.
- *Share:* labelled $52/200=.26$, hand-coded .30. The Result agrees: $.05+.70\times.30=.26$.

If these rates hold in two years, a true change of 10 points will show as 7. So "11 percent wrong" does not mean "off by at most 11 percent": the change has lost 30 percent of its size.

**Example 2 (hard): a gap made of mistakes.** The classifier learned mostly from leaflets of the Hayloft party. The Cobblestone party writes "we will see to the lane by the mill" and never says "public works". Each party makes the promise in 40 percent of its 2,000 leaflets.

| | $e_0$ | $e_1$ | accuracy | labelled share |
|---|---|---|---|---|
| Hayloft | .05 | .10 | .93 | $.05+.85\times.40=.39$ |
| Cobblestone | .05 | .40 | .81 | $.05+.55\times.40=.27$ |

The labelled gap is **.12**, all of it $.40\times(.40-.10)$: misses. Its standard error is .015, so $t\approx 8$. Overall accuracy, .87, gives no hint.

Now hand-code 200 random leaflets from each party. Hand minus machine averages $.40\times.10-.60\times.05=+.01$ for Hayloft and $.40\times.40-.60\times.05=+.13$ for Cobblestone. The corrected shares are .40 and .40, and the gap is **0** (standard error .037). Hand codes alone give .049, and would need about 360 leaflets per party to match it: the cheap labels earn their keep as a helper, not as the measure.

*Where it stops.* The corrected interval reaches about 7 points either way. It rules out the 12-point gap; it does not show that the parties are equal.

## Watch out

- **You might think a bigger corpus washes out labelling mistakes, but actually** it narrows the interval around the wrong number.
- **You might think a model that repeats itself can be trusted, but actually** [stability](../reference.md#prompt-stability) is necessary, not sufficient (Barrie, Palaiologou and Törnberg, 2026): it can repeat a mistake.
- **You might think text shows what politicians believe, but actually** it records what they said to that audience.

## One-liner

> A cheap label is a reader who makes mistakes: spread evenly they shrink a difference, spread unevenly they can invent one, and a random hand-coded sample both shows which you have and puts it right.

## Problems

**P1 (🟢)** *(Formal: predict the direction.)* In invented Dorvaline, 40 percent of ministers' speeches and 20 percent of backbenchers' speeches truly blame a foreign government. A labeller has $e_0=.10$ and $e_1=.15$ for both groups. Find the two labelled shares and the labelled gap. What fraction of the true gap survives, and why can the sign not flip here? Two sentences for the last part.

**P2 (🟡)** *(Formal (a) · Exegetical (b).)* From an **invented** methods note by a research office in Dorvaline:

> "We compare how often government and opposition members admit a policy failure. To test our language model we hand-coded 400 speeches drawn at random; 40 of them truly admit a failure. The model found 16 of the 40 and wrongly flagged 12 of the other 360. It is therefore 91 percent accurate, and two separate runs of it agree 98 percent of the time. The measure is validated."

(a) Compute the model's recall, its precision, and the accuracy of a labeller that answers "no" to every speech.

(b) In 100 words or fewer: say what the 91 does and does not show, say the same of the 98, and name one check the note's own comparison needs and lacks.

**P3 (🔴)** *(Formal (a), (b) · Exegetical (c).)* Do mayors in Dorvaline's towns admit failure more often where there is a local newspaper? Documents from newspaper towns are long transcripts, on which a labeller has $e_0=.15$ and $e_1=.10$. Documents from other towns are short minutes, on which it has $e_0=.05$ and $e_1=.30$. Suppose the true share is .25 in both kinds of town.

(a) Find the labelled gap in a large sample.

(b) To save money, a colleague hand-checks only the documents the labeller flagged, and deletes the false alarms. What gap is left, and why is it not zero?

(c) You can afford to hand-code 400 documents. Say which ones, what you would do with the codes, and why this works whatever the error rates are. 80 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

Here $1-e_0-e_1=1-.10-.15=.75$.

Ministers: $.10+.75\times.40=.40$.

Backbenchers: $.10+.75\times.20=.25$.

The labelled gap is $.40-.25=.15$ against a true gap of $.20$, so three quarters of it survives, which is $1-e_0-e_1$.

The error rates are the same in both groups, so the false alarms $e_0$ cancel and the true gap is multiplied by one number, $.75$. That number is positive, and it would be negative only if $e_0+e_1>1$.

**Must hit:**

- .40, .25, a gap of .15, three quarters.

- The same multiplier applies to both groups, and it is positive because the two error rates sum to less than one.

**Accept:** counting per 100 speeches: ministers $40\times.85+60\times.10=40$, backbenchers $20\times.85+80\times.10=25$.

**Wrong turns:** taking the ministers' labelled 40 percent, which equals the truth, as proof that ministers are labelled without error. It is a coincidence: 6 true yeses in 100 are missed and 6 false alarms replace them. Also: multiplying the shares, and not only the gap, by .75, which forgets $e_0$.

---

**P2** *(Formal (a) · Exegetical (b))*

(a) Recall: $16/40=.40$.

Precision: $16/(16+12)=16/28=.57$.

Always "no": right on the 360 speeches that admit nothing, so $360/400=.90$.

(The note's own figure checks: $(16+348)/400=.91$.)

**Must hit, strict (a):**

- .40, .57 and .90.

**Must hit, strict (b):**

- The 91 is one point better than a labeller that reads nothing, because failure is rarely admitted. It does not show that the model finds the admissions: it misses 60 percent of them.

- The 98 shows consistency. It does not show that the labels are right, since the same mistakes can be made twice.

- The missing check: the error rates *separately for government and opposition* members, the two groups compared.

**Accept:** as the missing check, agreement between two human coders, if the answer says that the hand codes are the standard and nobody has tested them. Also "kappa", if it is computed or explained: here $\kappa=.42$.

**Wrong turns:** "91 percent is high enough". Asking for more runs of the model, or for a bigger corpus: neither says anything about mistakes that follow party lines.

**Model answer (b):** Ninety-one percent sounds high, but answering "no" every time scores 90, because only one speech in ten admits a failure. The model misses 24 of the 40 that do. Ninety-eight percent says that the model repeats itself, mistakes included; it is not a comparison with the hand codes. The note compares government with opposition members, so it needs the miss rate and the false-alarm rate for each group. If admissions by one side are missed more often, the comparison will show a gap that nobody's behaviour produced.

---

**P3** *(Formal (a), (b) · Exegetical (c))*

(a) Newspaper towns: $.15+(1-.15-.10)\times.25=.15+.1875=.3375$.

Other towns: $.05+(1-.05-.30)\times.25=.05+.1625=.2125$.

Labelled gap: $.3375-.2125=.125$, with no true gap at all.

(b) Deleting the false alarms leaves the true yeses that were flagged: $.25\times.90=.225$ and $.25\times.70=.175$. The gap is $.05$, still false.

Looking only at flagged documents finds false alarms. It can never find a miss, because a missed document was not flagged, and misses are three times as common in the short minutes ($.30$ against $.10$).

**Must hit, strict (a), (b):**

- .125, then .05.

- The unflagged documents hold the misses, and the two kinds of town are missed at different rates.

**Must hit, strict (c):**

- A random sample *within each* kind of town, for example 200 and 200, that includes unflagged documents.

- In each kind of town, add the sample's average of hand minus machine to the machine's share over all documents.

- Why it works: a random sample shows the average mistake of the whole group, misses and false alarms together, so nothing has to be assumed about either rate.

**Accept:** unequal sample sizes, or oversampling some documents, if every document has a known chance above zero of being chosen and the answer weights by it. Also using the hand codes alone, if the answer notes that this is valid and, with these error rates, less precise.

**Wrong turns:** coding the documents the model is least sure of, without weights: those are not typical mistakes. Coding 400 documents from one kind of town. Using the 400 to train a better labeller and stopping there: the new one makes mistakes too, and nobody has measured them.

**Model answer (c):** Draw 200 documents at random from newspaper towns and 200 from the others, flagged or not, and hand-code them. In each group take the average of hand code minus machine label, and add it to the machine's share for all that group's documents. Then compare the groups. Since the documents were drawn at random, that average estimates the group's whole error, whatever mix of misses and false alarms produced it.

</details>

## Flashback

**From Lesson [5.5](05-05-trade-shocks-building-a-shift-share-exposure.md) (Trade shocks: building a shift-share exposure):** *(Formal (a) · Exegetical (b), (c).)* **Invented** abstract, on Blandermoy:

> "Do jobs abroad lower turnout at home? For each of 2,400 towns we multiply the share of its workers in each of 101 foreign regions in 1990 by job growth there since, and add up. More exposed towns lost more turnout (*t* = −9). No town of ours can move a foreign labour market, so 101 independent shocks make this as good as a lottery."

Jobs grew in all 101 regions. One, a port just over the border, had half of all the workers abroad; the other 100 shared the rest equally.

(a) Shocks with weights $w_k$ count as $1/\sum_k w_k^2$ equal ones. With $w_k$ as region $k$'s share of the workers abroad, how many is that? How many if the port is left out?

(b) Which of 5.5's two accounts can the study rest on with the port in, and which without it? What should each version show? 70 words or fewer.

(c) Which control is missing, and what goes wrong without it? 40 words or fewer.

<details>
<summary>Solution</summary>

(a) *With the port:* $0.5^2+100\times0.005^2=0.2525$, and $1/0.2525=3.96$, about **four**.

*Without it:* each of the 100 has a hundredth of what is left, so $1/(100\times0.01^2)=$ **100**.

**Must hit, strict (a):**

- 3.96, then 100.

**Must hit, strict (b):**

- Port in: the [shares](../reference.md#exogenous-shares), checked by earlier turnout trends in towns with many workers at the port.

- Port out: the [shocks](../reference.md#exogenous-shocks), checked by whether fast- and slow-growing regions looked alike beforehand.

**Must hit, strict (c):**

- The [share of workers abroad at all](../reference.md#share-sum-control). Jobs grew everywhere, so a town scores high just for having many workers away, and such towns may lose turnout anyway.

**Accept:** in (b), shares for both versions, with the check.

**Wrong turns:** counting 2,400 towns, or 101 shocks, as the evidence behind the *t*. "Set abroad, so random": that shows only that the towns did not cause the shocks. In (a), keeping 0.005 once the port is gone, which gives 400 shocks from 100 regions.

**Model answer (b):** With the port in, one region carries half the weight, so luck cannot average out. The study must rest on the shares, and show that towns with many workers at the port had moved like the rest before. Without it, a hundred equal shocks could support the other account, if regions where jobs later grew fast looked like the slow ones beforehand.

**Model answer (c):** The share of a town's workers who were abroad. Without it, towns that many had left count as exposed wherever people went, and whatever else lowers turnout in such towns is blamed on jobs abroad.

</details>

## Connections

- **Backward:** [1.3](01-03-measurement-before-identification.md) asked what a classifier's mistakes do to a later comparison. The answer: if they are the same in every group they cost size, and if they differ they can cost the sign. The remedy starts where it did for survey answers: validate by group.
- **Forward:** [6.2](06-02-scaling-and-topics-measures-nobody-labelled.md) starts from the same table of word counts but has no hand labels, so the machine chooses the dimension and somebody has to say what it is. [6.3](06-03-measuring-polarization.md) uses language as one sign of polarization among several, and there too the measure comes before any claim about causes.
- **Sideways:** [`machine-learning` 4.2](../../machine-learning/lessons/04-02-classification-metrics.md) shows that precision falls as the thing sought gets rarer, so a precision measured on one collection does not carry over to another. The hand-coded correction uses only what an [experiment](04-01-turnout-field-experiments.md) uses: chance decides which units are examined, so what is seen speaks for what is not. Whether a language model *understands* the leaflet is a question for [`philosophy-of-mind` 6.3](../../philosophy-of-mind/lessons/06-03-do-language-models-understand.md); the four checks work either way.
