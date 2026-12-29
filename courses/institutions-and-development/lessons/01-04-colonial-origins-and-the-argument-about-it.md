# Institutions & Development · Lesson 1.4: Colonial origins, and the argument about it

> ⏱ ~15 min · Module 1: Institutions as a cause · Builds on: [1.1](01-01-what-an-institution-is-and-the-deep-determinants-claim.md), [1.3](01-03-the-commitment-problem.md), [`econometrics` 3.6](../../econometrics/lessons/03-06-instrumental-variables.md), [`econometrics` 3.8](../../econometrics/lessons/03-08-weak-instruments-and-late.md), [`comparative-politics` 2.1](../../comparative-politics/lessons/02-01-what-a-state-is-and-state-capacity.md) · Unlocks: [1.5](01-05-reversal-of-fortune-and-the-rival-deep-determinants.md), [6.1](06-01-colonial-legacies-what-a-boundary-estimate-identifies.md)

## Why this matters

The Pilgrims weighed Guyana against North America and chose North America, because Europeans died too fast in Guyana (the story is the historian Alfred Crosby's). Repeat that choice across an empire and you have a theory. Where Europeans could live, they came in numbers and built rules to protect themselves; where they expected to die, a few came and built rules for taking. If those rules lasted, death rates among soldiers two centuries ago can tell us whether secure property makes countries rich today. Whether they really can is still disputed.

## The idea

Rich countries can afford good institutions, so the correlation between the two proves little ([1.1](01-01-what-an-institution-is-and-the-deep-determinants-claim.md)). Daron Acemoglu, Simon Johnson and James Robinson (AJR), in "The Colonial Origins of Comparative Development: An Empirical Investigation" (*American Economic Review*, December 2001), looked for differences in institutions that today's income could not have caused. They found them in [colonization strategies](../reference.md#colonization-strategies): the "extractive state", which moved a colony's resources to the colonizer, against what settlers built for themselves in Crosby's ["Neo-Europes"](../reference.md#neo-europes).

Later work, including Acemoglu and Robinson's *Why Nations Fail* (2012), names the pair [extractive and inclusive institutions](../reference.md#extractive-and-inclusive-institutions). **Inclusive** institutions give broad groups secure property, constrain rulers and leave entry open. **Extractive** ones are designed to transfer resources from the many to a few (the paradigm, [coerced labour](../reference.md#coerced-labour-as-an-extractive-institution), comes in [1.5](01-05-reversal-of-fortune-and-the-rival-deep-determinants.md)). They are not [extractive capacity](../../comparative-politics/reference.md#extractive-capacity), a state's *ability* to raise revenue: a capable state can run either kind.

The proposed [causal chain](../reference.md#the-colonial-origins-causal-chain) has six links: settler mortality → European settlement → colonial institutions → institutions at independence → current institutions → income today. Mortality is the [instrument](../../econometrics/reference.md#instrumental-variable), and what it instruments is the fifth link, **current** institutions, measured by [protection against expropriation](../reference.md#protection-against-expropriation): a 0–10 index of assessed risk, averaged over 1985–95, and far narrower than 1.1's [institution](../reference.md#institution). Early institutions are the link that persisted, not the treatment.

## Source

| Country | Settler mortality | Protection, 1985–95 | Log income per head, 1995 |
|---|---|---|---|
| Australia | 8.55 | 9.32 | 9.90 |
| United States | 15 | 10.00 | 10.22 |
| Chile | 68.9 | 7.82 | 9.34 |
| Bolivia | 71 | 5.64 | 7.93 |
| Brazil | 71 | 7.91 | 8.73 |
| Mexico | 71 | 7.50 | 8.94 |
| Peru | 71 | 5.77 | 8.40 |
| Nigeria | 2,004 | 5.55 | 6.81 |
| Mali | 2,940 | 4.00 | 6.57 |

Nine of the 64 countries in AJR's Appendix Table A2. Mortality is deaths a year in a force kept at 1,000 soldiers, the dead being replaced, so it can exceed 1,000. Income is at purchasing-power parity.

## The argument

The design starts from a correlation the table shows: where settlers died faster, countries are poorer today. The premises say why.

**P1.** European colonization ran from settlement to extraction, with different institutions at each end. *[historical]* *In words:* not every colony was built for the same purpose.

**P2.** Where Europeans faced higher mortality, fewer settled. *[empirical]* *In words:* people avoid places where they expect to die.

**P3.** Settlement shaped early institutions: settlers demanded protections like those at home, and where few settled, little checked the colonial state. *[historical]* *In words:* who came decided which rules were built.

**P4.** Early institutions [persisted](../reference.md#persistence-of-early-institutions) after independence, so old mortality predicts current protection. *[empirical]* *In words:* the rules outlived the empire. This is the [first stage](../reference.md#first-stage-and-relevance), and you can look at it: mortality alone accounts for over a quarter of the variation.

**P5.** Given the controls, settler mortality more than a century ago affects income today only through current institutions. *[identifying]* *In words:* the old death rates have no other road to today's incomes. This is the [exclusion restriction](../reference.md#exclusion-restriction).

**∴ C.** Differences in current institutions cause large differences in income per head across former colonies. *In words:* move protection, and in the long run income follows.

**What the [instrument](../reference.md#settler-mortality-instrument) must satisfy.** Relevance (P4) is testable. P5 is not, and it has [two halves](../reference.md#two-halves-of-exclusion), which [`econometrics` 3.8](../../econometrics/lessons/03-08-weak-instruments-and-late.md) lists separately. *Independence:* mortality is unrelated to the other causes of today's income. *Exclusion proper:* mortality opens no route to income except through current institutions. The worries compound. An exclusion violation biases the estimate by $\eta/\pi_1$, the forbidden effect $\eta$ divided by the first-stage slope $\pi_1$ ([`econometrics`: weak instrument](../../econometrics/reference.md#weak-instrument)), so a weak first stage magnifies any forbidden route.

**What each critic would have to establish.**

- *The data* (David Albouy, 2012): that the mortality series cannot carry the first stage. The hypothesis would then be untested by this design, not false.
- *[Human capital](../reference.md#human-capital-alternative)* (Edward Glaeser, Rafael La Porta, Florencio Lopez-de-Silanes and Andrei Shleifer, 2004): that settlers brought skills as well as rules, and that skills raise income with institutions held fixed.
- *[Geography](../reference.md#geography-hypothesis)* (Jeffrey Sachs, 2003): that disease lowers income directly, with institutions held fixed. (As a further route from the old environment, that breaks exclusion proper; as a shared cause of old deaths and present poverty, independence.) AJR name this worry themselves, and answer that malaria and yellow fever, the main killers of Europeans, had limited effect on local adults with acquired immunity. [1.5](01-05-reversal-of-fortune-and-the-rival-deep-determinants.md) gives both rivals at full strength.
- *The treatment* ([current against colonial institutions](../reference.md#current-vs-colonial-institutions)): that colonial institutions affect income on their own. The 2024 prize committee notes that the estimate would then credit their effect to current ones, and so probably run too high.

## The evidence

**AJR's estimate (2001).** *Compared:* 64 former colonies, those deadlier to Europeans against those less deadly, on protection and on income. *Assumption:* P5, that old deaths reach today's incomes only through current institutions. *Finding:* the [headline estimate](../reference.md#the-headline-estimate) is 0.94 (standard error 0.16): if P5 holds, one more point of protection raises log income by 0.94. *For whom:* former European colonies, over the long run, and only the differences in protection that colonial mortality produced. AJR report that it survives controls for latitude, current disease, religion and colonial power, and dropping Africa. Their overidentification tests find no sign of another route, though such tests only ask whether instruments agree ([`econometrics` 3.7](../../econometrics/lessons/03-07-two-stage-least-squares.md)). The 2024 economics prize honoured AJR "for studies of how institutions are formed and affect prosperity", which is broader than this paper. Its committee advises caution about the estimate itself, while judging the evidence strong that colonial institutions were a key mechanism. A prize is not a test of an instrument.

**[Albouy's challenge](../reference.md#albouys-critique) (2012).** *Compared:* AJR's own regressions, with doubtful mortality rates revised, flagged or dropped. *Finding:* 36 of the 64 countries carry a rate assigned from another country. The evidence for these, he says, is often mistaken or conflicting, and rates for labourers, bishops and soldiers, often on campaign, are combined in a way that favours the hypothesis. Handle this, he argues, and mortality no longer predicts protection robustly; in the 2006 working-paper version, each of the three checks alone weakens it markedly. Countries sharing a rate also share its error, so he clusters the standard errors. With so weak a first stage, correctly computed (Anderson–Rubin) confidence regions are often unbounded: the data do not pin the effect down. That, the 2006 version says, leaves AJR's hypotheses neither accepted nor rejected.

**[AJR's reply](../reference.md#ajrs-reply) (2012).** They answer that Albouy discards all of Latin America and much of Africa, almost 60 percent of the sample, although European deaths there are well documented; that his campaign indicator is at odds with the historical record and inconsistently coded, so that modest corrections undo his result; and that limiting extreme rates, a concern they share, strengthens their results. (In 2001 they had reported that clustering changed the standard errors little.)

**Third parties.** Raphael Auer (Swiss National Bank working paper, 2007) predicts mortality from a geographic model of disease and finds that it predicts institutions with either side's series. The prize committee finds that both relationships, mortality with income and with protection, survive capping mortality at 250 per 1,000, and that the second is considerably weaker within Africa.

**The crux.** Which mortality numbers deserve to count: do rates borrowed across borders, and drawn from soldiers, labourers and bishops, measure the disease environment settlers expected? That is a question about data quality, not theory. (The human-capital and geography rivals divide from AJR elsewhere, over the missing routes.)

**What would move it.** Independent, comparable death records for the countries with borrowed rates: a close match would embarrass Albouy, a scatter AJR. AJR hold that good records already exist; Albouy doubts the sources can yield them. Auer's strategy sidesteps the records, but an instrument built from geography invites the geography objection. Designs inside one colonial territory hold geography nearly fixed ([6.1](06-01-colonial-legacies-what-a-boundary-estimate-identifies.md)). The design in depth is [`empirical-political-economy`](../../empirical-political-economy/syllabus.md) [5.3](../../empirical-political-economy/lessons/05-03-settler-mortality-as-an-estimation-problem.md)'s.

## The arrows that must be missing

```mermaid
flowchart TD
  M["Settler mortality"] --> S["European settlement"]
  S --> E["Colonial institutions"]
  E --> I["Institutions at independence"]
  I --> C["Current institutions"]
  C --> Y["Income today"]
  M -.->|exclusion| D["Disease today"]
  D -.-> Y
  S -.->|exclusion| H["Human capital"]
  H -.-> Y
  E -.->|exclusion| Y
```

Solid arrows are AJR's claim, and Albouy's challenge is to the solid path from mortality down to current institutions; the dashed arrows are routes the exclusion restriction says do not exist.

## Worked examples

**Example 1 (clean): reading the headline number.** AJR put 0.94 to work on Nigeria and Chile, two countries they call typical because both sit close to the regression line.

1. Their protection scores differ by 2.24 points in the paper's text (its appendix table gives 2.27).
2. The paper converts that into 206 log points, or 2.06 in natural logs (its printed figure; the rounded inputs give slightly more).
3. $e^{2.06} \approx 7.8$, which the paper reports as approximately seven-fold.
4. In fact Chile was over 11 times as rich.

What does 0.94 compare? Countries whose assessed protection differs *because* their colonial mortality differed. And AJR call seven-fold an upper bound: part of the 2.24 may be measurement error, in which case the true gap in protection is smaller. So read it as: if P1–P5 hold, a difference in institutions as large as this pair's can account for a large income gap, at most about seven-fold.

**Example 2 (hard): one number, eight countries.** In AJR's own table, 64 countries carry only 36 distinct mortality rates (a different 36 from the assigned countries). One of them, 71 per 1,000, belongs to eight countries: Bolivia, Brazil, Colombia, Ecuador, Guatemala, Mexico, Peru and Uruguay. It is a Mexican rate for 1862–63 (from a campaign, says Albouy), which AJR used to scale up the death rates of bishops elsewhere in Latin America. By Albouy's 2006 count, only 28 of the 64 supply their own rate.

Protection among the eight runs from 5.14 (Guatemala) to 7.91 (Brazil). That spread, 2.77, is wider than the Nigeria–Chile gap. Yet with mortality as the only predictor, the first stage must give all eight the same predicted protection. The estimate learns nothing from differences among them, only from differences *between* rates.

Is that fatal? It depends on what kind of error sharing brings.

- *Noise.* If borrowed rates miss the truth at random, the first stage weakens and intervals widen, but the estimate stays consistent, as AJR point out.
- *Leaning.* If higher rates tended to go to countries that are poor for other reasons, assigned mortality tracks income without disease doing the work, and independence fails. Albouy says the combination favours the hypothesis; AJR say the records support their choices.

**Where it stops.** The table shows that rates are shared. It cannot show whether the sharing leans; only the records behind each rate can.

## Watch out

- **You might think settler mortality is an instrument for early institutions, but actually** it instruments current protection, 1985–95. That is why a colonial rule that raises or lowers income by some other route counts against the design, not for it.
- **You might think Albouy showed that institutions do not matter, but actually** he argues that this instrument cannot tell us.
- **You might think controlling for disease today closes the geography route, but actually** a control closes only the route you measured; exclusion is a claim about all of them.

## One-liner

> Settler mortality identifies the effect of current institutions only if the old death rates are good enough to predict today's protection and have no other road to today's incomes: the first is fought with records, the second with arguments.

## Problems

**P1 (🟢)** *(Exegetical.)* Six features of Elmbrae, an **invented** colony. Classify each as inclusive or extractive and name the feature that decides it, one line each. Where an institution is inclusive for some people only, say for whom. One of the six also scores high on `comparative-politics`'s [extractive capacity](../../comparative-politics/reference.md#extractive-capacity): say which, and why that does not settle its classification.

(a) Small freeholds are granted to anyone who clears the land, with title registered and enforced by local courts.

(b) A crown monopoly buys every export crop at a price the governor sets.

(c) Each year native villages must send men, by force if necessary, to work the silver mines.

(d) An assembly elected by the settlers must consent to any new tax on them.

(e) A large, efficient revenue office collects a third of the native population's harvest; those who pay have no say in how it is spent.

(f) A militia keeps the roads safe, and its officers may seize any merchant's goods.

**P2 (🟡)** *(Exegetical.)* From an **invented** note by Lorimand, a consultant to the government of Lisgavia, an invented former colony:

> "Acemoglu, Johnson and Robinson estimated that each point of protection against expropriation raises log income by 0.94. Our new property-rights statute will raise Lisgavia's score by two points. Income should therefore be about 6.5 times higher within a decade."

The arithmetic is right: $e^{0.94 \times 2} = e^{1.88} \approx 6.55$. Name three distinct reasons the inference still fails, each tied to what the estimate compares, what the index measures, or what is claimed for the number. 150 words or fewer.

**P3 (🔴)** *(Exegetical (a) · Evaluative (b), (c).)* Steelman and reply. A critic says: "Settler mortality shaped a whole colonial package, and today's institutions are only one thing that came out of it. So 0.94 is the effect of the package, and it overstates what improving today's institutions alone would buy." Answer each part in 80 words or fewer.

(a) State the critique at its strongest: which assumption it targets, what the treatment is and when it is measured, and which way it says the estimate errs.

(b) Give the strongest reply open to AJR.

(c) What evidence would separate the two readings?

<details>
<summary>Solutions</summary>

**P1** *(Exegetical, strict)*

**Must hit, strict:**

- (a) Inclusive: secure property, open to anyone who clears land.

- (b) Extractive: a monopoly buyer sets the price and takes the growers' surplus for the crown.

- (c) Extractive: coerced labour, a transfer from the many to the mine's owners.

- (d) Inclusive, **for the settlers only**: a constraint on the ruler's power to tax, held by one group.

- (e) Extractive: revenue taken from people with no control over its use. This is the one with high extractive *capacity*, which says how much the state can collect, not who is protected or who benefits.

- (f) Extractive: nothing constrains the officers who hold the force, so no merchant's property is secure.

**Wrong turns:** calling (e) inclusive because the office is efficient: capacity is not inclusiveness. Calling (d) inclusive without asking for whom. Calling (f) inclusive because it keeps order: safety from bandits is not safety from the militia, which is [1.3](01-03-the-commitment-problem.md)'s [commitment problem](../reference.md#commitment-problem) in miniature.

**Model answer:** (a) Inclusive: open entry and enforced title. (b) Extractive: a price-setting monopoly. (c) Extractive: forced labour. (d) Inclusive for settlers only: consent to taxation. (e) Extractive, though high in capacity: it collects well from people it does not answer to. (f) Extractive: officers can seize at will.

---

**P2** *(Exegetical, strict)*

**Must hit, strict:** any three of these, each stated as a reason the *inference* fails.

- **The variation.** The estimate comes from differences that colonial mortality produced between countries. The difference a statute makes need not have the same effect ([`econometrics`: LATE](../../econometrics/reference.md#late)).

- **The measure.** The index records the assessed risk of expropriation in practice, not the law on the books. A statute may leave it where it was ([de jure and de facto power](../reference.md#de-jure-and-de-facto-power), [2.4](02-04-de-jure-and-de-facto-power.md)).

- **The horizon.** The comparison is between countries long after colonization, and AJR's own illustration is about the long run; neither says anything about one decade.

- **The upper bound.** AJR call their own seven-fold illustration an upper bound, because of measurement error in the index.

- **The direction of bias.** If colonial institutions also act on income directly, the estimate for current ones is probably too high, as the prize committee notes.

- **The dispute.** The number is contested: Albouy on the mortality data; the human-capital and geography rivals on other routes to income.

**Also accept:** AJR themselves say their results do not show what concrete steps would improve institutions.

**Wrong turns:** attacking the arithmetic, which is right. Giving one reason three times ("it is only a correlation" in three wordings). Saying that AJR's result has been refuted. Saying that AJR draw no lesson for reform: they do expect large gains from better institutions, but in the long run, and without saying which steps would bring them.

**Model answer:** First, the 0.94 compares countries whose protection differs because Europeans died at different rates there centuries ago. A new statute is a different source of variation, and nothing guarantees it the same effect. Second, the index scores the assessed risk of expropriation in practice. A law can pass while officials and investors behave as before, so "two points" is a hope, not an effect of the statute. Third, the comparison describes where countries ended up after very long divergence; it does not say how fast income responds, so "within a decade" is the consultant's addition. AJR also treat their own seven-fold figure as an upper bound.

---

**P3** *(Exegetical (a) · Evaluative (b), (c))*

**Must hit, strict (a):**

- The target is the exclusion restriction.

- The treatment is *current* institutions, measured in 1985–95, so anything colonial that reaches income without passing through them is a second route.

- The direction: the package's effect is credited to today's institutions, so the estimate is too high.

**Must hit, any verdict (b):**

- State what AJR's claim needs: that early institutions matter *by* shaping current ones, so persistence is the mechanism and not a rival to it.

- Give at least one support they can point to: the estimate changes little with controls for several other channels; their overidentification tests find no sign of another route; they already present seven-fold as an upper bound; the index stands in for a broad cluster of institutions, so the claim was never about one reform.

- Say what the reply leaves open: a control or a broad reading narrows the second routes without proving there are none.

**Must hit, any verdict (c):**

- Name variation that moves current institutions while the colonial package stays fixed, or the reverse, and say what each side then expects.

**Wrong turns:** (a) targeting the first stage: the critic grants that mortality predicts protection. Saying only that "correlation is not causation". (b) Replying that the first stage is strong, which answers a different question. (c) Asking for "more data" of the same kind: a bigger cross-section of colonies has the same package problem.

**Model answer (a):** The critique targets the exclusion restriction. The treatment is protection against expropriation in 1985–95. But settler mortality also shaped colonial rules, settlement and whatever came with them, and any of these may have raised income along a route that does not run through current institutions. The instrument cannot separate the routes, so it credits them all to current protection. The estimate then exceeds what improving today's institutions alone would do.

**Model answer (b), one of several:** Persistence is the claim, not a leak in it: colonial rules matter today because they became today's rules. For the critic to be right, a large part of the package must act while bypassing current institutions altogether, yet the estimate changes little when other channels are controlled for. The index stands for a cluster of institutions, not one reform, and AJR call their own seven-fold figure an upper bound. This narrows the routes; it does not close them.

**Model answer (c), one of several:** Cases where current institutions changed sharply after independence for reasons unrelated to the colonial package. If income follows the new institutions, AJR gain; if it goes on tracking the colonial past, the critic does. The mirror image is a comparison inside one former colony, where the package is shared and local institutions differ ([6.1](06-01-colonial-legacies-what-a-boundary-estimate-identifies.md)). Neither is clean: whatever caused the later change may itself affect income.

</details>

## Flashback

**From Lesson [1.2](01-02-the-predatory-state-rulers-bandits-and-property-rights.md) (The predatory state: rulers, bandits and property rights):** *(Formal (a) · Exegetical (b).)* The ruler of invented Chardrune owns no share of his producers' surplus. He announces tax rates and spending $G$ on order, is held to both, and keeps the revenue less $G$. Each producer (total mass 1) then chooses effort $x$ at cost $x^2/2$ and makes $(1+\sqrt G)\,x$. Merchants, four fifths of the producers, leave if taxed above $1/4$, whatever the order. Farmers, one fifth, cannot leave. The two groups may be taxed at different rates.

(a) Find both rates, $G$ and the ruler's net revenue.

(b) An invented chronicler: "The king goes easy on merchants because he loves trade, and farmers pay a higher rate to make up for it." In 80 words or fewer, correct both halves and say what the merchants' freedom to leave does cost the farmers.

<details>
<summary>Solution</summary>

(a) A producer taxed at $t$ chooses $x = (1-t)A$, with $A = 1+\sqrt G$, and yields $t(1-t)A^2$. So each group's rate can be set on its own, whatever $G$ is.

- Farmers: $t(1-t)$ peaks at $t = 1/2$, where it is $1/4$.
- Merchants: the limit binds, so $t = 1/4$, where it is $3/16$.

Gross revenue is $\left(\tfrac45\cdot\tfrac{3}{16} + \tfrac15\cdot\tfrac14\right)A^2 = \tfrac15 A^2$. Maximizing $\tfrac15(1+\sqrt G)^2 - G$ gives $\tfrac15(1+\sqrt G) = \sqrt G$, so $\sqrt G = \tfrac14$ and $G = \tfrac1{16}$. Then $A = \tfrac54$, and net revenue is $\tfrac{5}{16} - \tfrac1{16} = \tfrac14$.

**Must hit, strict (a):**

- Rates of $1/4$ and $1/2$, set group by group; $G = 1/16$; net revenue $1/4$.

**Must hit, strict (b):**

- Merchants pay less because they can leave. This is North's [discriminating monopolist](../reference.md#neoclassical-theory-of-the-state).

- The farmers' rate is $1/2$ whether or not merchants can leave: it is already at the revenue peak.

- The cost is thinner order. If nobody could leave, $G$ would be $1/9$. (Bonus: each farmer's surplus falls from $2/9 \approx 0.222$ to $25/128 \approx 0.195$.)

**Wrong turns:** setting one common rate. Leaving $G = 1/9$, which is right only when he takes $1/4$ of $A^2$ from everyone.

**Model answer (b):** Merchants pay less because they can leave, not because the king loves trade. Farmers are not making up the difference: their rate is one half either way, since that is where revenue from them peaks, and a higher rate would raise less. What they lose is order. The king now keeps a smaller share of what roads and courts yield, so he builds less, and farmers, who cannot leave, produce and keep less.

</details>

## Connections

- **Backward:** [1.1](01-01-what-an-institution-is-and-the-deep-determinants-claim.md) stated the deep-determinants claim and its rivals; this lesson examines one attempt to test it. [1.3](01-03-the-commitment-problem.md) explains why protection against expropriation is the thing to measure: investment waits on a ruler who cannot take the proceeds. The instrument, its two conditions and the unbounded confidence set are [`econometrics` 3.6](../../econometrics/lessons/03-06-instrumental-variables.md) and [3.8](../../econometrics/lessons/03-08-weak-instruments-and-late.md).
- **Forward:** [1.5](01-05-reversal-of-fortune-and-the-rival-deep-determinants.md) gives AJR's second piece of evidence, the [reversal of fortune](../reference.md#reversal-of-fortune), and the human-capital and [geography](../reference.md#geography-hypothesis) rivals at full strength. [2.4](02-04-de-jure-and-de-facto-power.md) separates rules on paper from power in practice. [6.1](06-01-colonial-legacies-what-a-boundary-estimate-identifies.md) moves the colonial question inside a single territory.
- **Sideways:** [`empirical-political-economy`](../../empirical-political-economy/syllabus.md) [5.3](../../empirical-political-economy/lessons/05-03-settler-mortality-as-an-estimation-problem.md) works through the design and the data dispute as an estimation problem. [`comparative-politics` 4.1](../../comparative-politics/lessons/04-01-modernization-theory.md) meets the same authors arguing that history drives both income and democracy: the same move, with a different outcome on the left-hand side. Four colonies seen from the ground, Spanish, French, Dutch and Quaker, are compared in [`american-history-1` 1.4](../../american-history-1/lessons/01-04-four-other-doors.md).
