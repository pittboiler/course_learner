# Comparative Politics · Lesson 1.3: Process tracing

> ⏱ ~15 min · Module 1: The comparative method · Builds on: [1.1](01-01-mills-methods-and-the-two-designs.md), [1.2](01-02-case-selection-and-its-traps.md), [`philosophical-method` 2.4](../../philosophical-method/lessons/02-04-weighing-evidence-in-odds-form.md), [`social-theory` 1.4](../../social-theory/lessons/01-04-testing-a-social-explanation.md), [`philosophy-of-science` 4.2](../../philosophy-of-science/lessons/04-02-causal-explanation.md) · Unlocks: [2.1](02-01-what-a-state-is-and-state-capacity.md)

## Why this matters

In "Silver Blaze", Inspector Gregory asks Sherlock Holmes what point he would draw attention to. "To the curious incident of the dog in the night-time." "The dog did nothing in the night-time." "That was the curious incident." Silence is evidence where noise was expected. [1.1](01-01-mills-methods-and-the-two-designs.md) and [1.2](01-02-case-selection-and-its-traps.md) compared cases; but the evidence that decides why one government enacted one reform usually sits inside that case, in a minute, a memo, or a gap where a record should be. This lesson is how to weigh it.

## The idea

A causal story about one case is a claim about a sequence: who knew what, when, what they decided and why. If true, it predicts a trail of observations inside the case; a rival predicts a different trail. [Process tracing](../reference.md#process-tracing) checks the trail. Its evidence is what David Collier, Henry Brady and Jason Seawright call [causal-process observations](../reference.md#causal-process-observation) (in Brady and Collier (eds.), *Rethinking Social Inquiry*, 2004): not one more row in a table of cases, but information about the process inside one. The chain traced is a mechanism in [`social-theory` 1.4](../../social-theory/lessons/01-04-testing-a-social-explanation.md)'s sense, steps through beliefs and actions ([card](../../social-theory/reference.md#mechanisms)), looser than [`philosophy-of-science` 4.2](../../philosophy-of-science/lessons/04-02-causal-explanation.md)'s organized entities and activities ([card](../../philosophy-of-science/reference.md#mechanisms)).

Items on a trail do not weigh the same. Some must be there if the story is true, so missing them hurts it badly; some could hardly be there unless it is true, so finding them helps a lot. [`philosophical-method` 2.4](../../philosophical-method/lessons/02-04-weighing-evidence-in-odds-form.md) built the scale: an item is worth its likelihood ratio ([the odds rule](../../philosophical-method/reference.md#the-odds-rule)). This lesson uses that rule, without re-deriving it, to sort a case study's evidence, then turns it on the boldest single-case claim: that a brief choice set a country's path for decades.

## Source

Arthur Conan Doyle, "Silver Blaze", *The Memoirs of Sherlock Holmes* (Project Gutenberg text). Holmes is explaining his reasoning to the missing racehorse's owner. The stable-boy had been drugged with powdered opium in his supper of curried mutton; Fitzroy Simpson, a stranger, had been seen near the stables that evening.

> By no possible supposition could this stranger, Fitzroy Simpson, have caused curry to be served in the trainer's family that night, and it is surely too monstrous a coincidence to suppose that he happened to come along with powdered opium upon the very night when a dish happened to be served which would disguise the flavour. That is unthinkable. Therefore Simpson becomes eliminated from the case … Before deciding that question I had grasped the significance of the silence of the dog, for one true inference invariably suggests others. The Simpson incident had shown me that a dog was kept in the stables, and yet, though some one had been in and had fetched out a horse, he had not barked enough to arouse the two lads in the loft. Obviously the midnight visitor was some one whom the dog knew well.

**Reading.** *The curry:* if the stranger were guilty, the household would have had to serve, that very night, the one dish that hides opium's taste, "too monstrous a coincidence". So $P(E \mid \text{Simpson})$ is tiny and $P(E \mid \text{household})$ is not. *The dog:* silence while a horse is led out is very probable if the visitor was known to the dog, much less so if a stranger came. The weight sits on "too monstrous a coincidence", "unthinkable", "eliminated" and "Obviously": Holmes talks as if each step were a deduction. An odds-form reader keeps the strength and drops the certainty, since a drugged or absent dog keeps $P(\text{silence} \mid \text{stranger})$ above zero. Collier uses this story as his running example ("Understanding Process Tracing", *PS*, 2011) and sorts the clues by hypothesis: the curry is a smoking gun for the hypothesis that the chain of events began in the trainer's household, and a hoop test that the hypothesis blaming Simpson fails, while the dog's silence is only a straw in the wind for the narrower claim that the trainer himself took the horse. The same clue sorts differently against a different hypothesis.

## The method

**The four tests.** Stephen Van Evera (*Guide to Methods for Students of Political Science*, 1997) sorts a predicted observation by [certainty and uniqueness](../reference.md#certainty-and-uniqueness). A prediction is *certain* if the hypothesis all but guarantees the observation, and *unique* if no rival predicts it, so that it is hardly expected unless the hypothesis is true. Crossing them:

| | Not unique | Unique |
|---|---|---|
| **Not certain** | [straw in the wind](../reference.md#straw-in-the-wind-test) | [smoking gun](../reference.md#smoking-gun-test) |
| **Certain** | [hoop](../reference.md#hoop-test) | [doubly decisive](../reference.md#doubly-decisive-test) |

Collier (2011), adapting Andrew Bennett's version of the grid, labels the cells by logic: passing a hoop test is necessary but not sufficient for affirming the causal inference, a smoking gun sufficient but not necessary, a doubly decisive test both, a straw in the wind neither. That is the limiting case of [necessary and sufficient conditions](../../philosophical-method/reference.md#necessary-and-sufficient-conditions); in practice the tests are probabilistic, and Collier warns that which test an item supplies depends on background knowledge and on how the hypothesis is worded.

**In odds form.** Bennett ("Process Tracing: A Bayesian Perspective", 2008) reads the tests as patterns of likelihood ratios ([tests in odds form](../reference.md#tests-in-odds-form)). In 2.4's notation ($H$ the hypothesis, $\neg H$ its rival, $E$ the evidence, $L = P(E \mid H)/P(E \mid \neg H)$, odds $a:b$ giving probability $\frac{a}{a+b}$):

- **Hoop:** $P(E \mid H)$ near 1, $P(E \mid \neg H)$ not small, so finding $E$ gives an $L$ only modestly above 1. Not finding it is governed by the [absence ratio](../reference.md#absence-ratio) $\frac{1 - P(E \mid H)}{1 - P(E \mid \neg H)}$, near 0: a failed hoop counts hard against $H$.
- **Smoking gun:** $P(E \mid \neg H)$ near 0, so finding $E$ gives a large $L$; not finding it moves belief little, since the gun was never likely to turn up.
- **Doubly decisive:** both; finding and missing each move belief a long way.
- **Straw in the wind:** neither; a ratio near 1 either way.

On 2.4's scale, $L$ from 3 to 10 is moderate, 10 to 30 strong. Items multiply only if independent ([cumulative case](../../philosophical-method/reference.md#cumulative-case)): two memos from one office citing one report are one item.

**The procedure:**

**Step 1.** State $H$ and at least one explicit rival, such that exactly one is true. *[conceptual]* *In words:* evidence only favours one story over another ([`philosophical-method` 2.1](../../philosophical-method/lessons/02-01-inference-to-the-best-explanation.md)).

**Step 2.** For each item you might seek, write down $P(E \mid H)$ and $P(E \mid \neg H)$ before looking. *[measurement]* *In words:* say what each story predicts before you know.

**Step 3.** Classify it: certain if $P(E \mid H)$ is near 1, unique if $P(E \mid \neg H)$ is near 0. *[conceptual]* *In words:* name the test.

**Step 4.** Compute $L$ for evidence found, or the absence ratio for evidence sought and not found. *[measurement]* *In words:* an empty search counts, if the record would have existed and survived.

**Step 5.** Multiply the independent items into the prior odds. *[measurement]* *In words:* each item counted once.

**Step 6.** Report the posterior and the item whose probabilities would most change it. *[conceptual]* *In words:* show which number the conclusion hangs on.

**Critical junctures.** The method's most ambitious use is the [critical juncture](../reference.md#critical-juncture): a short period when actors' choices are less constrained than usual and set an outcome that then lasts. Ruth Berins Collier and David Collier built a framework on it in *Shaping the Political Arena* (1991), on how Latin American states first incorporated the labour movement. Giovanni Capoccia and R. Daniel Kelemen ("The Study of Critical Junctures", *World Politics*, 2007) make contingency its defining feature, to be shown by counterfactual reasoning about the alternatives the choice closed off. A juncture claim has three parts: [antecedent conditions](../reference.md#antecedent-conditions), the choice, and the legacy. Process tracing must show that the legacy flowed from the choice and was not already fixed by the antecedents. Why legacies lock in is [`institutions-and-development`](../../institutions-and-development/syllabus.md) [6.4](../../institutions-and-development/lessons/06-04-path-dependence-and-critical-junctures.md)'s model of path dependence.

**The rival readings.** Gary King, Robert Keohane and Sidney Verba (*Designing Social Inquiry*, 1994) hold that one logic of inference governs qualitative and quantitative research; on their account, within-case evidence is valuable as further observable implications of a theory, judged like any other observations. Collier, Brady and Seawright reply that a causal-process observation is not an observation of that kind: its weight comes from how specifically it fits a step in a causal sequence, judged against knowledge of the case, so one document can outweigh many data points. Both sides can accept Steps 4 and 5. They divide over Step 2: where the two probabilities come from.

**The crux.** Whether the probabilities an analyst assigns to a within-case observation can be disciplined, by source criticism and base rates for documents of that kind, or are judgements that quietly encode the conclusion.

**What would move it.** Independent analysts given the same documents converging on the same classifications and probabilities; or conclusions confirmed or overturned when closed archives open. Defenders reply that writing the probabilities down exposes a disagreement so it can be argued; critics reply that it dresses the disagreement up as arithmetic.

## Four tests as a decision tree

```mermaid
flowchart TD
    A["Evidence E for hypothesis H"] --> B["If H were true,<br/>would E almost surely appear?"]
    B -->|yes| C["If H were false,<br/>would E almost never appear?"]
    B -->|no| D["If H were false,<br/>would E almost never appear?"]
    C -->|yes| T1["Doubly decisive<br/>found: large boost<br/>missing: large drop"]
    C -->|no| T2["Hoop<br/>found: small boost<br/>missing: large drop"]
    D -->|yes| T3["Smoking gun<br/>found: large boost<br/>missing: little change"]
    D -->|no| T4["Straw in the wind<br/>found: small boost<br/>missing: small drop"]
```

Two questions about two probabilities sort every piece of within-case evidence.

## Worked examples

**Example 1 (clean, invented): Gaspira's 1978 land reform.** $H$: the government enacted it to pre-empt a rural insurgency; rival: to meet a foreign lender's loan conditions. Prior odds $2:3$. The items come from different offices, so treat them as independent.

- *E1, hoop:* security-service assessments of 1976–77 rate rural unrest a threat; $0.90$ if $H$, $0.40$ if not. Found: $L = \frac{9}{4}$, odds $3:2$, probability $\frac{3}{5}$.
- *E2, smoking gun:* a security-committee minute tying the reform to the insurgency; $0.30$ (it might never be written or kept) against $0.02$. Found: $L = 15$, odds $45:2$, probability $\frac{45}{47} \approx 0.957$.
- *E3, straw:* government newspapers praising the reform's security benefits; $0.60$ against $0.40$. Found: $L = \frac{3}{2}$, odds $135:4$, probability $\frac{135}{139} \approx 0.971$.

Had the archive held no threat assessment, the absence ratio $\frac{0.10}{0.60} = \frac{1}{6}$ would take the prior to $1:9$, probability $0.10$. Passing the hoop multiplied the odds by $2.25$; failing would have divided them by 6.

**Example 2 (hard, invented): a memoir in Hollevar.** A reform's architect writes that he acted from security motives. Two historians start at $1:2$ on $H$ (security was the motive) and agree $P(E \mid H) = 0.60$. Historian A: memoirs claim statesmanlike motives whatever the real ones, $P(E \mid \neg H) = 0.30$, so $L = 2$ and she ends at $1:1$, probability $0.5$. Historian B: where this author's earlier books can be checked against archives, he has not dressed up his motives; $0.03$, $L = 20$, ending at $10:1$, probability $\frac{10}{11} \approx 0.909$. **Where the method stops:** at $P(E \mid \neg H)$. A says candour about lesser matters says little about the reform that defines his reputation; B says ignoring a checked record is [base-rate neglect](../../philosophical-method/reference.md#base-rate-neglect) in reverse. Source criticism (when the memoir was written, for whom, what it admits at its author's cost) bears on that number; arithmetic does not.

## Watch out

- **You might think a passed hoop test confirms $H$, but actually it only keeps $H$ in play.** Its ratio is modest; failure is what decides.
- **You might think a missing smoking gun counts heavily against $H$, but actually it barely moves belief** when the document was unlikely to exist or survive anyway.
- **You might think Holmes's "eliminated" is how process tracing ends, but actually the tests are probabilistic.** ("The dog that didn't bark" is a later gloss: Doyle's dog "did nothing".)
- **You might think any dramatic moment is a critical juncture, but actually the claim needs open alternatives** and an outcome the antecedents had not fixed.

## One-liner

> Within-case evidence is weighed by how expected it is if the story is true and if it is false; the four tests name the patterns, and the argument is usually about the second number.

## Problems

**P1 (🟢) *(Formal.)*** A historian argues that Hollevar's 1971 port nationalization (invented) was decided to cut off a rival faction's customs revenue ($H$), not to close a budget gap ($\neg H$). For each item, name the test and compute $L$ if the item is found. Treat a probability of 0.90 or more as near 1 and one of 0.05 or less as near 0. One line each.

(a) A cabinet paper on the faction's finances, dated before the decision: $P(E \mid H) = 0.95$, $P(E \mid \neg H) = 0.60$.

(b) A finance minister's diary entry naming the faction's revenue as the reason: $0.20$, $0.02$.

(c) The decree nationalizes only the three ports the faction controlled: $0.90$, $0.05$.

(d) The faction's own newspaper denounces the decree as aimed at it: $0.55$, $0.35$.

**P2 (🟡) *(Formal (a) · Exegetical (b).)*** A popular account says Hollevar's constitutional court, created in 1996 a few months before the ruling party lost an election, was set up by that party to protect itself out of office (invented). A historian starts at prior odds $3:1$ for the account. First, a complete search of the party's archive finds no record of its leaders discussing the court before the election; she judges such a record would exist and survive with probability $0.85$ if the account is true and $0.30$ if it is false. Second, she finds that two of the court's first five judges had been the party's lawyers: $0.50$ if the account is true, $0.40$ if not. Treat the two items as independent.

(a) Give the posterior odds and probability after the first item, and after both.

(b) In one sentence, say why the empty search moved her further than finding the record would have.

**P3 (🔴) *(Exegetical (a) · Evaluative (b).)*** Find the crux. Two invented scholars explain why Gaspira has had two-party competition since independence. Scholar A: the 1958 founding pact, in which the leaders of the two largest movements chose single-member districts and shared the transitional cabinet, was a critical juncture that locked two-party competition in. Scholar B: colonial-era district boundaries had already concentrated each movement's support in its own half of the country, so two-party competition was all but certain whatever the leaders chose.

(a) Name the premise they divide on. One line.

(b) Name two pieces of within-case evidence that would move it, classify each as one of the four tests (for which hypothesis), and say which scholar each would embarrass. 150 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

**Must hit, strict:**

- (a) Hoop: certain (0.95) but not unique (0.60); $L = \frac{0.95}{0.60} = \frac{19}{12} \approx 1.58$.

- (b) Smoking gun: unique (0.02) but not certain (0.20); $L = \frac{0.20}{0.02} = 10$.

- (c) Doubly decisive: certain (0.90) and unique (0.05); $L = \frac{0.90}{0.05} = 18$.

- (d) Straw in the wind: neither; $L = \frac{0.55}{0.35} = \frac{11}{7} \approx 1.57$.

**Wrong turns:** calling (a) strong evidence because $P(E \mid H)$ is high; a hoop passed is worth little ($L \approx 1.58$, almost exactly the straw's $1.57$). Calling (b) weak because the diary entry is unlikely even if $H$ is true: what makes it strong is that it is ten times less likely if $H$ is false. Subtracting the two probabilities instead of dividing.

**Model answer:** (a) hoop, $L = 19/12 \approx 1.58$. (b) smoking gun, $L = 10$. (c) doubly decisive, $L = 18$. (d) straw in the wind, $L = 11/7 \approx 1.57$.

---

**P2** *(Formal (a) · Exegetical (b))*

**Must hit, strict (a):**

- The first item is a hoop the account fails, so use the absence ratio: $\frac{1 - 0.85}{1 - 0.30} = \frac{0.15}{0.70} = \frac{3}{14}$. Odds $3 \times \frac{3}{14} = 9:14$, probability $\frac{9}{23} \approx 0.391$.

- The second item is found: $L = \frac{0.50}{0.40} = \frac{5}{4}$. Odds $\frac{9}{14} \times \frac{5}{4} = 45:56$, probability $\frac{45}{101} \approx 0.446$.

**Must hit, strict (b):**

- Because the account made the record nearly certain, its absence was far likelier if the account is false (0.70) than if true (0.15), so failing divides the odds by $\frac{14}{3} \approx 4.67$, while finding it would have multiplied them by only $\frac{17}{6} \approx 2.83$.

**Wrong turns:** using $L = \frac{0.85}{0.30}$ for an item that was *not* found; dividing the prior by $\frac{0.85}{0.30}$ instead of using the absence ratio; turning $9:14$ into $\frac{9}{14}$ as a probability; reading the result as "the account is refuted" when it is still at about 45 percent.

**Model answer:** (a) $3 \times \frac{3}{14} = 9:14$, about 0.391; then $\times \frac{5}{4}$ gives $45:56$, about 0.446. (b) The account all but required the record, so its absence was 14/3 times likelier if the account is false, whereas the record's presence would have been only 17/6 times likelier if true.

---

**P3** *(Exegetical (a) · Evaluative (b))*

**Must hit, strict (a):**

- Whether alternatives were genuinely open in 1958: whether the antecedent conditions (the colonial boundaries and the geography of support) left the party system's outcome to the leaders' choice, or had already fixed it.

**Accept (a):** "whether the outcome was contingent on the pact", provided it is clear that both scholars accept that the pact happened and that two-party competition followed.

**Must hit, any verdict (b):**

- Two items of evidence from inside Gaspira's case, each tied to a named hypothesis and classified by its two probabilities, not by how dramatic it sounds.

- At least one item bearing on whether an alternative was live in 1958 (Capoccia and Kelemen's counterfactual reasoning about the options the choice closed off) and at least one bearing on whether the antecedents already fixed the outcome.

- For each, which scholar it embarrasses, and why.

**Wrong turns:** (a) naming something both accept (that the pact happened, that competition is two-party). (b) Proposing a comparison with other countries: that is [1.1](01-01-mills-methods-and-the-two-designs.md)'s design, not within-case evidence. Classifying an item without saying which hypothesis it tests: the same document can be a hoop for one scholar and a straw for the other.

**Model answer (b), one of several:** First, the pact negotiators' minutes. A needs an open choice, so a seriously argued alternative, such as a draft with proportional representation, is very likely if A is right and still quite possible if the outcome was already fixed, since losing options get drafted too: a hoop test for A. If the minutes show no alternative was ever proposed, A fails it and is embarrassed. Second, the returns of the last colonial-era local elections before 1958. B needs those boundaries already to have produced a two-way split; if a third movement was winning districts, B fails its hoop and is embarrassed, while a two-way split everywhere keeps B in play without confirming it. A two-way split would also strengthen B against A only modestly, since A's pact could have hardened a split that already existed.

</details>

## Flashback

**From Lesson [1.1](01-01-mills-methods-and-the-two-designs.md) (Mill's methods and the two designs):** *(Apply to a case: Exegetical (a) · Evaluative (b).)* Invented. A survey team picks three countries as unlike as possible: Pyllora (rich, federal, presidential), Selvarra (poor, ruled by one party since independence) and Torvinth (middle-income, a parliamentary monarchy). In each, adults who read a daily newspaper are far likelier than other adults to name their own legislator, by about the same margin.

(a) Name the design in Przeworski and Teune's own form. What does the finding let them drop from the explanation? What would follow if Torvinth's readers did no better than its non-readers? One line each.

(b) Does the survey show that reading a newspaper makes people better informed? Use one of Mill's two objections as 1.1 states them, and the designs' defenders' reply. 100 words or fewer.

<details>
<summary>Solution</summary>

**Must hit, strict (a):**

- A [most-different systems design](../reference.md#most-different-systems-design) in Przeworski and Teune's own form: a relationship among individuals inside each country, checked across systems as unlike as possible.

- It holds alike in all three, so the systems' differences (income, federalism, one-party rule, monarchy) can be dropped from its explanation.

- Were Torvinth to break the pattern, they could not all be dropped: something about Torvinth must enter the explanation, and the design cannot say what, since Torvinth differs in many ways at once.

**Accept (a):** "MDSD" if what recurs is said to be a relationship inside each country, not one factor and one outcome shared by countries.

**Must hit, any verdict (b):**

- What the design controls: system-level rivals, by variety; not differences between readers and non-readers, who were found, not assigned.

- One objection applied: an unlisted difference (whatever made people readers, such as interest in politics, could also produce the knowledge); or plural causes (the gap could have a different cause in each country).

- The defenders' reply: control is a matter of degree; a relationship surviving very different systems is evidence for a tendency.

**Wrong turns:** (a) calling it most-similar because the relationship is alike in all three ("similar" and "different" describe the background). (b) Saying three unlike countries rule out every confounder, or that the design shows nothing.

**Model answer (b), one of several:** Not on its own. The systems' variety rules out system-level explanations of the gap, but readers and non-readers were found, not assigned, and differ in whatever made them readers. Interest in politics could produce both reading and knowledge, in every system: Mill's unlisted difference, moved from countries to persons. Defenders reply that control is a matter of degree, and a gap surviving three very different systems is evidence for a tendency. Readers and non-readers compared at equal interest and schooling would move me.

</details>

## Connections

- **Backward:** [1.1](01-01-mills-methods-and-the-two-designs.md) compared cases to see what varies with what, and [1.2](01-02-case-selection-and-its-traps.md) chose them; this lesson goes inside one. The odds rule, its notation and its scale are [`philosophical-method` 2.4](../../philosophical-method/lessons/02-04-weighing-evidence-in-odds-form.md)'s, and ranking rival explanations is its [2.1](../../philosophical-method/lessons/02-01-inference-to-the-best-explanation.md) ([card](../../philosophical-method/reference.md#inference-to-the-best-explanation)); what a mechanism is belongs to [`social-theory` 1.4](../../social-theory/lessons/01-04-testing-a-social-explanation.md) and [`philosophy-of-science` 4.2](../../philosophy-of-science/lessons/04-02-causal-explanation.md).
- **Forward:** [4.2](04-02-modernizations-hard-cases-india-singapore-and-the-gulf.md) runs structural and agency accounts of India's founding against within-case evidence, [4.3](04-03-structural-paths-classes-and-democracy.md) and [4.4](04-04-agency-and-pacts-the-transitions-paradigm.md) generalize them, and [6.1](06-01-social-revolutions-the-structural-account.md) traces 1789. [`institutions-and-development`](../../institutions-and-development/syllabus.md) [6.4](../../institutions-and-development/lessons/06-04-path-dependence-and-critical-junctures.md) models the lock-in a critical-juncture claim asserts (increasing returns, path dependence), and [`empirical-political-economy` 1.1](../../empirical-political-economy/lessons/01-01-what-an-empirical-political-economy-paper-claims.md) says what a comparison of two cases still owes before it can claim an effect.
- **Sideways:** hoop logic in theologians' clothes is [`apologetics-catholic-claims` 1.3](../../apologetics-catholic-claims/lessons/01-03-arguing-from-history-without-abusing-it.md)'s [argument from silence](../../apologetics-catholic-claims/reference.md#argument-from-silence): silence counts only where a record was expected and would survive. A failed hoop refutes only given its auxiliaries (that the record would have been kept), which is [`philosophy-of-science` 2.2](../../philosophy-of-science/lessons/02-02-duhem-quine-and-underdetermination.md)'s Duhem–Quine point. And [`history-of-debt` 3.1](../../history-of-debt/lessons/03-01-from-the-stop-of-the-exchequer-to-the-bank-of-england.md)'s P2, whether Charles II had a workable alternative to the Stop of the Exchequer, is a critical-juncture crux weighed with Treasury and Privy Council records.
