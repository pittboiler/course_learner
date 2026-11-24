# Philosophy of Law · Lesson 5.1: The consequentialist case

> ⏱ ~15 min · Module 5: Punishment · Builds on: [4.2](04-02-civil-disobedience-and-the-laws-response.md), [`ethics` 1.3](../../ethics/lessons/01-03-justice-and-the-separateness-of-persons.md), [`decision-theory` 1.2](../../decision-theory/lessons/01-02-from-expected-value-to-expected-utility.md) · Unlocks: [5.2](05-02-retributivism.md), [5.3](05-03-mixed-and-expressive-theories.md)

## Why this matters

A city council wants fewer cars left all day in its two-hour bays. It can hire wardens or raise the fine; a court sentencing a fraudster faces the same choice between catching more and hitting harder. [4.2](04-02-civil-disobedience-and-the-laws-response.md) asked how the law should answer those who break it on principle. Module 5 asks why it may punish anyone at all, and this lesson gives the oldest modern answer: because punishing prevents more harm than it does.

## The idea

First, what is being justified. H. L. A. Hart ("Prolegomenon to the Principles of Punishment", 1959; ch. 1 of *Punishment and Responsibility*, 1968), following Benn and Flew, defines the [standard case of punishment](../reference.md#definition-of-punishment) by five elements: (i) pain or some other consequence normally found unpleasant, (ii) for an offence against legal rules, (iii) of an actual or supposed offender for his offence, (iv) intentionally administered by people other than the offender, (v) imposed by an authority that the legal system offended against constitutes. Punishing an offender's family, or a stranger, is a secondary case, listed to block the [definitional stop](../reference.md#definitional-stop): meeting the question why, if it pays, we should not punish the innocent with the reply that by definition that would not be punishment. The question is what we may do to people, and no definition settles it.

The [consequentialist theory](../reference.md#consequentialist-theory-of-punishment) treats punishment as a surgeon treats an operation, a harm permitted only for the harm it prevents, and wrong where there is no disease, where it cannot cure, where it hurts more than the disease, or where a cheaper cure exists. Jeremy Bentham made these the four [cases unmeet for punishment](../reference.md#cases-unmeet-for-punishment) (*An Introduction to the Principles of Morals and Legislation*, 1789; quoted from the 1823 edition), on [`ethics` 1.1](../../ethics/lessons/01-01-classical-utilitarianism.md)'s principle of utility. What may be made a crime at all (the harm principle, legal moralism) is a prior question, belonging to [`political-philosophy` 3.2](../../political-philosophy/lessons/03-02-mills-harm-principle.md)–[3.3](../../political-philosophy/lessons/03-03-paternalism-and-legal-moralism.md); Module 5 asks only why, and how much, to punish what is already a crime.

## Source

Bentham, *Introduction*, ch. XIII §1, paragraph II, and his note to it (1823 edition, vol. II; spelling as printed):

> But all punishment is mischief: all punishment in itself is evil. Upon the principle of utility, if it ought at all to be admitted, it ought only to be admitted in as far as it promises to exclude some greater evil.

> The immediate principal end of punishment is to controul action. This action is either that of the offender, or of others: that of the offender it controuls by its influence, either on his will, in which case it is said to operate in the way of reformation; or on his physical power, in which case it is said to operate by disablement: that of others it can influence no otherwise than by its influence over their wills; in which case it is said to operate in the way of example.

**Reading.** The first sentence puts the burden of proof on punishment. "Only ... in as far as" caps the *amount* as well as the occasion, and "promises" makes the test an expectation about the future. The note names three channels: [general deterrence](../reference.md#general-and-special-deterrence) ("example"), [incapacitation](../reference.md#incapacitation) ("disablement"), and "reformation", meaning any influence on the offender's own will, which covers both special deterrence (fear of a second dose) and [rehabilitation](../reference.md#rehabilitation) (no longer wanting to offend).

## The argument

**The consequentialist case** (Bentham, chs. XIII–XIV, reconstructed).

**P1.** Punishment is in itself an evil, to the punished, their dependants and the public. *In words:* every sentence starts in the red.

**P2.** An evil is justified only if, and only as far as, it is expected to prevent a greater evil that nothing cheaper would prevent. *In words:* the harm must buy more than it costs, at the best price.

**P3.** Punishment prevents crime through example, reformation and disablement. *In words:* it scares others, changes the offender, or stops him.

**P4.** For some offences and amounts, the evil prevented exceeds the evil inflicted, and nothing cheaper works. *In words:* sometimes the ledger is positive, which is an empirical claim.

**∴ C.** Punishment is justified for those offences, in those amounts, and nowhere else. *In words:* punish where, and as much as, it pays.

P2 fails in four ways (ch. XIII §1). Punishment is *groundless* where there is no mischief to prevent (the victim consented; the act averted a calamity); *inefficacious* where it cannot act on the will (a law never published, infancy, insanity, compulsion); *unprofitable* where its own evil outweighs the offence's; and *needless* where instruction or another cheaper means would do. Chapter XIV's [rules of proportion](../reference.md#benthams-rules-of-proportion) set the amount: Rule 1, the punishment's value must outweigh the offence's profit; Rule 3, of two competing offences the greater must be punished enough that the offender prefers the less; Rule 5, never more than the rules require; Rule 7, "Want of certainty must be made up in magnitude".

**The formal core.** Gary Becker ("Crime and Punishment: An Economic Approach", 1968) put Rules 1 and 7 into decision theory. An offender gains $G$; he is caught with probability $p$ and then fined $F$. Assume he is risk neutral: his utility is linear in money, so he ranks gambles by expected value ([`grad-micro` 2.5](../../grad-micro/lessons/02-05-choice-under-uncertainty.md); $\mathrm{EV}$ as in [`decision-theory` 1.2](../../decision-theory/lessons/01-02-from-expected-value-to-expected-utility.md)). Then

$$\mathrm{EV}(\text{offend}) = G - pF, \qquad \mathrm{EV}(\text{refrain}) = 0,$$

and $pF$ is the [expected sanction](../reference.md#expected-sanction). By the course convention he **refrains when indifferent**, so he is deterred if and only if $pF \ge G$, and the smallest deterring fine is $F^{*} = G/p$. *In words:* the expected sanction must match the gain, so halving the chance of capture doubles the fine needed (Rule 7). For two offences with the same $p$, an offender set on offending prefers the lesser (gain $G_1$, fine $F_1$) to the greater ($G_2 > G_1$, fine $F_2$) only if $G_2 - pF_2 \le G_1 - pF_1$, that is $F_2 \ge F_1 + (G_2 - G_1)/p$. *In words:* [marginal deterrence](../reference.md#marginal-deterrence) is Rule 3 in symbols.

Becker drew the policy himself: fines are transfers while prisons use up resources, so use fines whenever feasible; and with risk-neutral offenders, cutting $p$ while raising $F$ to hold $pF$ fixed keeps deterrence and saves on police and courts. The limits: attitudes to risk (Becker read the evidence that capture deters more than severity as showing offenders risk-preferring), ability to pay, room for marginal deterrence, and proportionality. His is the library's one model of the economics of crime; its other law and economics is [`philosophy-of-debt` 1.4](../../philosophy-of-debt/lessons/01-04-contract-debt-and-the-duty-to-repay.md), [3.3](../../philosophy-of-debt/lessons/03-03-what-may-be-pledged.md) and [`grad-micro` 6.3](../../grad-micro/lessons/06-03-externalities-coase-theorem.md).

**The innocent, at the level of institutions.** C seems to license framing a drifter to stop a riot ([`ethics` 1.3](../../ethics/lessons/01-03-justice-and-the-separateness-of-persons.md)'s act-level case). John Rawls, "[Two Concepts of Rules](../reference.md#two-concepts-of-rules)" (1955), separates justifying a practice from justifying a particular action falling under it: the judge looks to the past (did this man break the law?), the legislator to the future (does the practice serve society?). He imagines [telishment](../reference.md#telishment): officials (say, senior judges consulting the police chief, the justice minister and a legislative committee) may arrange the conviction of an innocent man when they judge it best for society, but only amid a wave of offences like the one charged. Reconstructed:

**P5.** Utility judges practices, and a practice's rules decide its cases. *In words:* the judge may not redo the sum.

**P6.** Telishment works only by passing off each innocent as guilty, at the discretion of officials. *In words:* it is a practice of organized deception.

**P7.** Such a practice costs more than it yields: nothing checks the officials, and once it is known no one can tell whether a convicted man was punished or telished, and everyone fears it. *In words:* the institution would be a disaster.

**∴ C2.** Utilitarianism, applied to practices, rejects telishment, and rules no official may override protect the innocent. *In words:* evaluate at the right level and the theory is saved.

Rawls avoids the definitional stop: he names the practice and argues against it on its merits. His is a rule utilitarianism of practices as publicly followed, not Hooker's internalized code, and Hare's two levels protect the innocent the same way, by firm intuitive rules (both in [`ethics` 1.5](../../ethics/lessons/01-05-modern-consequentialism.md)).

**Where the argument is weakest.** P7, an empirical forecast carrying a moral conclusion. The strongest objection (from McCloskey to Duff and Primoratz, as the SEP's "Legal Punishment" reports the line) is that it makes the wrong of convicting the innocent depend on the facts: add caps and audits until the costs fall below the benefits, and the theory must accept telishment, though the person convicted is wronged however the ledger comes out. The strongest reply: a theory of institutions is built for real officials and publics, no telishment survives them, and a constraint that holds in every system we could build is not weak. The critic concedes that the utilitarian gets every realistic case right; the utilitarian concedes that the verdict would change if the forecast did.

## The picture

![Fine against detection probability: the curves F equals 18 over p and 24 over p, the region above the first shaded](assets/05-01-fig1.svg)

Every point on or above a curve deters that offence; Example 1's fine of 150 sits on the overstay curve but below the disabled-bay curve, which is Rule 3's problem.

## Worked examples

**Example 1 (clean case: Briony Dimmock's parking schedule).** Briony Dimmock (invented) chairs an invented city council's transport committee. Leaving a car all day in a two-hour bay saves a commuter 18 dollars of garage fees; an overstaying car is caught on a given day with probability 0.12; the fine is 60 dollars.

- The expected sanction is $0.12 \times 60 = 7.2$ dollars, so overstaying nets 10.80 dollars a day in expectation; the smallest deterring fine is $18/0.12 = 150$ dollars.

- Doubling patrols ($p = 0.24$) halves the threshold to 75 dollars; the old fine still falls short (expected sanction 14.40 dollars). The fine is the cheap lever; patrols cost wages.

- A disabled bay by the station saves 24 dollars. Fine both offences 150 dollars, and the commuter is indifferent about overstaying (so he refrains) but nets 6 dollars from the disabled bay: equal fines steer him into the worse offence. Rule 3 needs at least $150 + (24 - 18)/0.12 = 200$ dollars, here also that bay's own threshold.

**Example 2 (hard case: the rare, rich fraud).** An invented insider fraud yields 2,000,000 dollars and is detected with probability 0.004. The threshold is $2{,}000{,}000/0.004 = 500{,}000{,}000$ dollars, a hundred times the 5,000,000 dollars a typical offender owns. A fine capped at his wealth carries an expected sanction of $0.004 \times 5{,}000{,}000 = 20{,}000$ dollars, so the fraud still nets 1,980,000 dollars in expectation; fines alone deter only if $p \ge 2{,}000{,}000/5{,}000{,}000 = 0.4$, a hundredfold rise in enforcement.

*Where the model stops.* It says what would deter, not what may be done. The remaining lever is prison, at a term that would dwarf any sentence for fraud, and Becker's caveats bite: prison is no transfer, and an offender more moved by $p$ than by $F$ responds less to a giant sanction than the linear model predicts. Bentham must weigh the evil of a decades-long term against the harm such frauds do, which the offender's $G$ does not measure; the retributivist instead caps the sentence at what the fraud deserves ([proportionality](../reference.md#proportionality), [5.2](05-02-retributivism.md)).

## Watch out

- **You might think** the innocent are safe because punishing them would by definition not be punishment, **but actually** that is the definitional stop; the objection is about what we may do to people, under any name.

- **You might think** justifying the practice of punishment justifies each sentence directly, **but actually** on Rawls's view the practice answers to utility and the sentence to the practice's rules.

- **You might think** a tiny chance of a huge fine equals a large chance of a modest one, **but actually** that holds only for a risk-neutral offender who can pay.

- **You might think** evidence that deterrence fails refutes consequentialism, **but actually** incapacitation and rehabilitation are further channels, and whether each works is an empirical question ([`econometrics` 3.8](../../econometrics/lessons/03-08-weak-instruments-and-late.md) on police and crime; the [`social-theory` 2.1](../../social-theory/lessons/02-01-historical-materialism.md) Flashback's fine that raised lateness).

## One-liner

> Punishment is an evil permitted only as far as it prevents a greater one: the expected sanction must match the gain, and the innocent are protected by a practice whose justification is a forecast.

## Problems

**P1 (🟢)** *(Formal model: Formal (a)–(c) · Exegetical (d).)* In an invented polity's marine park, a charter-boat operator can anchor on a reef (offence A, saving 900 dollars of mooring fees a season) or anchor on the reef and also pump bilge water there (offence B, gain 1,500 dollars a season, the more harmful). Rangers detect either with probability 0.3 a season, and each is fined 2,000 dollars. Treat the operator as risk neutral, as refraining when indifferent between offending and not, and as choosing the less harmful offence when indifferent between the two. Show the computation in (a)–(c).

(a) Is he deterred from A? What is the smallest fine that deters A?

(b) With both fines at 2,000 dollars, what does he do, and what does he expect to net?

(c) Keeping A's fine at 2,000 dollars, find the smallest fine for B at which he prefers A to B, and the smallest fine that deters B outright.

(d) Which assumption makes these thresholds valid, and in which direction would they move for a risk-averse operator? One sentence.

**P2 (🟡)** *(Apply: Exegetical.)* Four proposals are put to an invented legislature. For each, name the case unmeet for punishment in Bentham's chapter XIII it falls under (groundless, inefficacious, unprofitable, needless) and the feature of the proposal that puts it there. One line each.

> (i) Punish householders who pull down a neighbour's wooden fence to stop a fire spreading to the street.
>
> (ii) Fine drivers for exceeding a speed limit that the ministry adopted last year but never posted or published.
>
> (iii) Imprison all 30,000 farmers who blocked roads for one day in protest at a fuel tax.
>
> (iv) Jail the author of a widely read pamphlet urging that paying taxes is a sin, though officials find that readers drop the view once shown the case against it.

**P3 (🔴)** *(Apply to a hard case: Evaluative.)* Hamish Eastlake (invented, written for this problem) is justice commissioner of an invented town where a wave of car arsons has run for months. He proposes a statute, published in full: when such a wave persists and no culprit is found, a panel of three senior judges, sitting in private, may convict a person they believe innocent but whom the public believes guilty; the panel may act at most once a decade, and a sealed audit board reviews each use after thirty years. Eastlake says publication answers Rawls's worry about deception, and the cap and the audit answer his worry about unchecked officials. Does Rawls's practice defence still defeat telishment in Eastlake's version? Any verdict; 150 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Formal (a)–(c) · Exegetical (d).)*

(a) The expected sanction is $0.3 \times 2{,}000 = 600$, so $\mathrm{EV}(\text{A}) = 900 - 600 = 300 > 0$: not deterred. The smallest deterring fine is $F_A^{*} = 900/0.3 = 3{,}000$ dollars.

(b) $\mathrm{EV}(\text{B}) = 1{,}500 - 600 = 900$. His options are worth 0 (refrain), 300 (A) and 900 (B), so he commits B and expects to net 900 dollars a season.

(c) He prefers A to B when $1{,}500 - 0.3F_B \le 300$, that is $F_B \ge 1{,}200/0.3 = 4{,}000$ dollars (equivalently $2{,}000 + 600/0.3$); at 4,000 both offences net 300 and the tie goes to the less harmful A. B is deterred outright when $0.3F_B \ge 1{,}500$, that is $F_B \ge 5{,}000$ dollars.

(d) Risk neutrality, that is utility linear in money, so he ranks the gamble by its expected value (and he can pay the fine); a risk-averse operator values the gamble below its expected value, so every threshold falls.

**Must hit, strict:**

- (a) the expected sanction $pF = 600$ compared with the gain; threshold $G/p = 3{,}000$.

- (b) all three options compared, including refraining; B chosen, net 900.

- (c) the marginal condition $G_B - pF_B \le G_A - pF_A$ solved to 4,000, and the separate outright condition $pF_B \ge G_B$ solved to 5,000.

- (d) risk neutrality named (linear utility, ranking by expected value); thresholds lower under risk aversion.

**Accept:** noting that with A's fine raised to its threshold of 3,000, the marginal bound for B becomes $3{,}000 + 2{,}000 = 5{,}000$, which coincides with B's own threshold. Adding ability to pay as a second assumption in (d).

**Wrong turns:** answering (c) with 5,000 alone, which runs the outright and the marginal conditions together; comparing B with A but not with refraining in (b); saying risk aversion raises the thresholds (a risk-averse operator is deterred sooner: with square-root utility and wealth 10,000 dollars, the verify script finds A deterred from a fine of about 2,849 dollars).

---

**P2** *(Exegetical.)*

**Must hit, strict:**

- (i) Groundless: the mischief was outweighed, since pulling down the fence was a precaution against instant calamity (ch. XIII §2). Not needless: there is no mischief to prevent at all.

- (ii) Inefficacious: the penal provision was never conveyed to the notice of those it is meant to restrain, so it cannot act on their wills (§3, Bentham's promulgation case).

- (iii) Unprofitable: the multitude of delinquents at one juncture swells the evil of punishment (the dread and suffering of 30,000 offenders and the pain of their families) beyond the mischief of a one-day blockade (§4). Accept also the displeasure of the people, Bentham's next sub-case.

- (iv) Needless: the mischief can be prevented at a cheaper rate, by instruction, which is Bentham's own example of disseminating pernicious principles (§5).

**Wrong turns:** calling (i) needless or unprofitable, as if the act were a mischief that punishment would overpay to prevent; calling (iv) groundless (Bentham treats spreading such principles as a mischief, which instruction prevents more cheaply); calling (ii) groundless, when the speeding may be harmful and the defect is that the law cannot reach the will.

**Model answer:** (i) Groundless: no mischief on the whole, since the act prevented a calamity. (ii) Inefficacious: an unpublished law cannot act on the will. (iii) Unprofitable: so many offenders at once make the punishment's evil exceed the offence's. (iv) Needless: instruction stops the mischief more cheaply.

---

**P3** *(Evaluative.)*

**Must hit, any verdict:**

- State Rawls's defence precisely: the practice, not the case, is judged by utility; telishment is a practice, and as a practice it fails because of its costs (P5–P7).

- Run it on Eastlake's version: say which of Rawls's costs the design removes (secret rules; unbounded discretion) and which survive (publication makes every arson conviction doubtful, a once-a-decade power still has to be guarded, the panel still lies to the public in each use).

- Name the premise doing the work, the empirical forecast P7, and say whether the contingency objection reaches it: if the cap shrinks the costs enough, the theory must accept the practice.

- Say whether the objection generalizes: any consequentialist defence of a constraint at the level of rules inherits it.

**Wrong turns:** answering with the definitional stop ("it would not be punishment"); treating the case as the act-level sheriff of `ethics` 1.3, when Eastlake proposes a statute; asserting that the panel will be abused without saying why a utilitarian legislator should expect it.

**Model answer, one of several:** Rawls judges punishment as a practice by its effects and argues that telishment fails because it needs deception or unchecked officials. Eastlake's statute removes the secrecy of the rule, but not of its use: once it is published, every arson conviction may be a telishment, so the public's confidence that the convicted are guilty, which is what deterrence runs on, falls across all cases, not once a decade. The cap also makes each use more tempting, since the panel acts only when pressure is greatest, and an audit after thirty years corrects nothing in time. So the defence still works, but only as a forecast. A critic can grant every cost and still object that the person convicted is wronged even if the ledger came out positive; on that view Rawls protects the innocent for the wrong reason, and the reply generalizes to every rule-level consequentialism.

</details>

## Flashback

**From Lesson [4.2](04-02-civil-disobedience-and-the-laws-response.md) (Civil disobedience and the law's response):** *(Apply to a hard case: Exegetical (a)–(b).)* Invented, written for this problem. An invented city validly bans handing out food in its central square. During a freeze, a volunteers' night kitchen announces that it will defy the ban in protest, serves hot meals in the square to people sleeping rough, and waits to be arrested. A second group, protesting the same ban, climbs the railway station's roof to hang a banner, waits for the police, and is charged with trespass. Both plead the [necessity defence](../reference.md#necessity-defense) before a court that follows *United States v. Schoon* (9th Cir. 1991), which says: "we cannot say that this legal alternative [lawful political activity] will always exist in cases of direct civil disobedience, where protestors act to avert a concrete harm flowing from the operation of the targeted law or policy."

(a) Is each act [direct or indirect](../reference.md#direct-and-indirect-civil-disobedience) civil disobedience, and does *Schoon*'s holding bar its plea? One line each.

(b) Run *Schoon*'s three reasons on the kitchen's plea, and say whether the quoted sentence is holding or dictum. One line each.

<details>
<summary>Solution</summary>

**Must hit, strict (a):**

- The kitchen: direct (it breaks the very ban it protests); *Schoon*'s holding covers only indirect civil disobedience, so it does not bar the plea.

- The banner group: indirect (it breaks the trespass law, not the ban it protests); the holding bars its plea as a matter of law.

**Must hit, strict (b):**

- Harm: the kitchen targets the cold and hunger of particular people that night, a concrete harm, not the ban's existence, which as a valid law is no legally cognizable harm.

- Causation: the meals relieve that harm themselves, with no further choice by the council.

- Alternatives: lawful lobbying could feed no one that night.

- Dictum, not holding: *Schoon* decided an indirect case, so the kitchen's plea is left to the defence's elements at trial (the opinion lists four: a choice of the lesser evil, imminent harm, a direct causal relationship, no legal alternative).

**Wrong turns:** calling the banner direct because it protests the same ban (what decides is which law is broken, or whose execution is blocked); reading *Schoon* as barring every protester's plea; concluding that the kitchen's plea succeeds (whether it could have fed the same people lawfully just outside the square may decide it).

**Model answer:** (a) The kitchen's act is direct, so *Schoon*'s holding does not reach it; the banner is indirect, so the holding bars its plea. (b) The kitchen targets a concrete harm, not a valid law's existence; its meals avert that harm without the council's further choice; no lobbying could feed anyone that night. The quoted sentence is dictum, not holding, so the plea goes to trial on the defence's elements.

</details>

## Connections

- **Backward:** [4.1](04-01-is-there-an-obligation-to-obey-the-law.md) and [4.2](04-02-civil-disobedience-and-the-laws-response.md) asked whether people owe the law obedience and how the law should respond when they refuse; this lesson asks what justifies the response in general. The act-level innocent is [`ethics` 1.3](../../ethics/lessons/01-03-justice-and-the-separateness-of-persons.md), rule consequentialism [`ethics` 1.5](../../ethics/lessons/01-05-modern-consequentialism.md), and Bentham's utility [`ethics` 1.1](../../ethics/lessons/01-01-classical-utilitarianism.md).

- **Forward:** [5.2](05-02-retributivism.md) makes desert the ground and the ceiling that Example 2 needed; [5.3](05-03-mixed-and-expressive-theories.md) takes Hart's split between why we punish and whom and how much, and Feinberg's line between a penalty and a punishment; [5.4](05-04-mercy-abolition-and-the-death-penalty.md) runs every theory on mercy and capital punishment.

- **Sideways:** the expected sanction is expected value from [`decision-theory` 1.2](../../decision-theory/lessons/01-02-from-expected-value-to-expected-utility.md), with risk neutrality as linear utility from [`grad-micro` 2.5](../../grad-micro/lessons/02-05-choice-under-uncertainty.md); detection and fines in repeated games, including a fine too large to be credible, are [`political-economy` 3.3](../../political-economy/lessons/03-03-the-commons-and-common-pool-resources.md) and [3.5](../../political-economy/lessons/03-05-agenda-setters-and-veto-players.md); Rawls's practice view of promising is [`philosophy-of-debt` 1.3](../../philosophy-of-debt/lessons/01-03-promising-after-hume.md); what may be made a crime is [`political-philosophy` 3.2](../../political-philosophy/lessons/03-02-mills-harm-principle.md)–[3.3](../../political-philosophy/lessons/03-03-paternalism-and-legal-moralism.md).
