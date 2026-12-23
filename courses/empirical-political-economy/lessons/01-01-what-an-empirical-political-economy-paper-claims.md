# Empirical Political Economy · Lesson 1.1: What an empirical political-economy paper claims

> ⏱ ~15 min · Module 1: From a model to an estimate · Builds on: [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md), [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md), [`political-economy` 4.3](../../political-economy/lessons/04-03-lobbying-protection-for-sale.md), [`institutions-and-development` 6.1](../../institutions-and-development/lessons/06-01-colonial-legacies-what-a-boundary-estimate-identifies.md) · Unlocks: [1.2](01-02-why-political-treatments-are-never-assigned.md), [3.1](03-01-term-limits-and-accountability-tested.md), [5.2](05-02-audits-transparency-and-electoral-punishment.md)

## Why this matters

Suppose a newspaper reports that term limits breed waste: mayors in their last allowed term overpay contractors more than other mayors do. Is that a fact about those mayors, a forecast of what a new limit would do, or proof that politicians behave only while they fear voters? One table cannot be all three. This lesson separates the claims before the course picks up a single design.

## The idea

A model says what should change when something else changes. A dataset shows how some places differ from others. An empirical claim joins the two, and it has to say for whom, against what alternative, and on what outcome. That sentence is the [estimand](../reference.md#estimand): the quantity you would compute if you could see everything. The comparison in the data is only a stand-in for it, and a design is the argument that the stand-in is fair.

So write the estimand first and leave the mechanism for second. "Did the limit raise waste?" and "Did it do so because mayors stopped fearing voters?" are two claims, and they need different evidence.

Everything here rests on [potential outcomes](../../econometrics/reference.md#potential-outcomes) from [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md): each unit has an outcome with the treatment, $Y(1)$, and one without, $Y(0)$, and we only ever see one of them.

## The design

[`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md) predicts that a politician who [cannot run again](../../political-economy/reference.md#term-limits) takes more rent. Suppose we want to test that in invented Ambrelow, where mayors face a term limit.

**Estimand.** Fill four blanks. *Population:* Ambrelow's mayors now in a last term. *Treatment and contrast:* being barred from running again, against being allowed to, *for the same mayor*. *Outcome:* padding of contracts, in percent of contract value, over the term's last two years. *Target parameter:* the average of $Y(1)-Y(0)$ over that population, here the [effect on the treated](../../econometrics/reference.md#ate-att-and-atc) (ATT).

**Comparison.** The data line up something else: mayors in a last term against *other* mayors, who can run again. Mill's [method of difference](../../comparative-politics/reference.md#method-of-difference) is the same comparison with two units, and it owes the same debt, an argument for the missing outcome. (Synthetic control, in [3.2](03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), is one modern way to pay it.)

**Identifying assumption.** Without the bar, last-term mayors would on average have padded as much as the comparison mayors did. *In words:* the comparison group stands in for the outcome nobody saw. Why it often fails is [1.2](01-02-why-political-treatments-are-never-assigned.md)'s subject, [selection into political treatment](../reference.md#selection-into-political-treatment).

**Result.** A second assumption is easier to miss: one unit's treatment must leave the others alone ([SUTVA](../../econometrics/reference.md#sutva)). Politics keeps breaking it. Campaigns borrow volunteers from the next district; lobbyists move next door. This is [interference between units](../reference.md#interference-between-units). Let groups have $n$ members, $k$ of them treated at random ($1\le k\le n-1$), and let

$$Y_i=y_0+\tau D_i+\theta\,(\text{share of the other } n-1 \text{ members treated}).$$

A treated member sees $(k-1)/(n-1)$ of the others treated, an untreated one $k/(n-1)$. Subtract:

$$E[Y\mid D=1]-E[Y\mid D=0]=\tau-\frac{\theta}{n-1},\qquad \text{everyone treated against no one}=\tau+\theta .$$

*In words:* the trial compares neighbours inside a contaminated market, while the policy changes the whole market. The two can have opposite signs, and randomization does not repair that. (The formula assumes spillovers that are linear and stay inside known groups.)

Three relatives of the problem:

- **[Diffusion](../reference.md#diffusion-as-interference).** When the outcome is itself a reform, a neighbour's reform can make yours likelier, so your outcome depends on what was done elsewhere. That is interference, not confounding. A [common shock](../../comparative-politics/reference.md#diffusion-vs-common-shocks) moves places whatever their neighbours do, so look at places the shock reached and the neighbours did not ([`comparative-politics` 1.2](../../comparative-politics/lessons/01-02-case-selection-and-its-traps.md), [4.5](../../comparative-politics/lessons/04-05-waves-of-democratization.md)).
- **A rule that binds everyone at once** leaves no untreated unit, so only time or a model can supply the comparison.
- **A district map** is judged [against the maps a neutral rule would draw](../reference.md#simulated-map-contrast) ([`political-institutions` 2.4](../../political-institutions/lessons/02-04-districts-and-electoral-reform.md)). The missing outcome is simulated, so the argument moves to whether the rule is neutral.

**Total effect and mechanism.** The bar may raise padding because re-election no longer disciplines, or because last-term mayors are older and tired of the job. An estimate of the [total effect](../../institutions-and-development/reference.md#total-effect-and-carrier) adds up every path and does not choose between them. A mechanism claim needs [a further prediction that only one story makes](../reference.md#mechanism-test): say, that the rise disappears where voters could never see the contracts anyway.

**Two ways to test one model.** A [reduced-form test](../reference.md#reduced-form-and-structural-tests) checks the direction of a prediction: are organized industries better protected? A structural test estimates the model's own equation and recovers its parameters. Take *Protection for Sale*, and multiply [`political-economy` 4.3](../../political-economy/lessons/04-03-lobbying-protection-for-sale.md)'s [tariff formula](../../political-economy/reference.md#grossman-helpman-tariff) through by the import-demand elasticity $e$:

$$\frac{t}{1+t}\,e=c_1z+c_2Iz,\qquad c_1=\frac{-\alpha_L}{a+\alpha_L},\quad c_2=\frac{1}{a+\alpha_L}.$$

Here $t$ is the tariff, $z$ is domestic output over imports, $I$ is 1 for an organized industry and 0 otherwise, $\alpha_L$ is the share of the population in organized industries, and $a$ is the government's weight on welfare relative to contributions. Solving back, $\alpha_L=-c_1/c_2$ and $a=(1+c_1)/c_2$. The model demands $c_1<0<c_2$ and $c_1+c_2>0$. *In words:* more output per unit of imports means less protection for an unorganized industry and more for an organized one.

**What would falsify it.** For the identifying assumption: the same towns already padded more a term earlier, when their mayors could still run. For no interference: untreated units whose outcomes vary with how many neighbours are treated. For the structural model: $c_1\ge 0$, or an implied $\alpha_L$ outside 0 to 1, by more than sampling error allows.

**Whom it is about.** The population in the first blank, as the design delivers it: an estimate from last-term mayors describes last-term mayors. Regression can narrow the population without saying so. Peter Aronow and Cyrus Samii (2016) show that a multiple regression weights each unit by how much its treatment varies once the controls are accounted for, so a worldwide sample need not give a worldwide answer.

## The evidence

**The structural test: Goldberg and Maggi (1999).** Pinelopi Goldberg and Giovanni Maggi, "Protection for Sale: An Empirical Investigation" (*American Economic Review*), run [this test](../reference.md#protection-for-sale-test). *Compared:* 107 US industries in 1983, their coverage by nontariff barriers against $z$, organized and unorganized apart. *Assumption:* the industry traits that predict output and organization are unrelated to whatever else moves protection. *Estimate,* as reprinted by the critics below: $c_1=-0.0093$ (0.0040) and $c_2=0.0106$ (0.0053). Both signs are the model's, and they imply $\alpha_L\approx 0.88$ and $a\approx 93$. (The working paper's abstract puts $a$ at 50 to 88.) Handle $a$ with care: it is roughly one over a coefficient only two standard errors from zero. Across that coefficient's 95 percent interval, from 0.0002 to 0.021 (our arithmetic, with $c_1$ held at its estimate), $a$ falls from several thousand to 47.

*Critique.* Susumu Imai, Hajime Katayama and Kala Krishna, "Protection for Sale or Surge Protection?" (*European Economic Review*, 2009), simulate a world where nobody bids for protection: organized industries, and only they, can get a quota when imports surge. The standard regression still returns the predicted signs and a large $a$. Passing the test therefore does not single out the model. They also state their own limit: they did not test their alternative on real data and do not claim it does better.

**Three kinds of claim in one paper: Avis, Ferraz and Finan (2018).** *Compared,* in "Do Government Audits Reduce Corruption?" (*Journal of Political Economy*): Brazilian municipalities drawn for audit by lottery, those audited before against those never audited before. *Assumption:* the lottery. *Estimate* (2017 version, 983 audits): $-0.079$ (0.028) in log acts of corruption found, about 8 percent fewer. That total effect rests on the lottery. Interference is *measured*: another audited neighbour goes with 7.5 percent fewer acts where there is local AM radio, though across all municipalities the estimate is $-0.020$ (0.015). And the split by mechanism, 72 percent legal and other non-electoral costs, 28 percent electoral discipline, under 1 percent selection, comes from a structural model, not from the lottery. The audits themselves are [5.2](05-02-audits-transparency-and-electoral-punishment.md)'s.

**What better design cost.** In the [credibility revolution](../reference.md#credibility-revolution), as Joshua Angrist and Jörn-Steffen Pischke (2010) tell it, better research design did the work. Angus Deaton (2010) argues that effects without mechanisms teach little; Guido Imbens (2010), that a credible local answer beats none. Scott Ashworth, Christopher Berry and Ethan Bueno de Mesquita (2021) call theory and design complements. A design-first rule gives up questions with no usable comparison, and parameters like $a$.

**The crux.** Whether well-identified local effects add up to general knowledge without a model that says what carries over from one place to the next.

**What would move it.** Use local effects from several settings to predict an experiment in a new one, with a model and without. If the forecast without a model does as well, that embarrasses those who say effects alone teach little; they can answer that the settings happened to be alike. If structural models fail on data they were not fitted to, that embarrasses their users, who can answer that this model was wrong, not modelling.

## Picture

![Two panels on one scale of support from 47 to 52 percent. Left, what the trial compares: canvassed districts at 51 and uncanvassed districts at 48, a gap of plus 3. Right, what the policy does: 50 with no canvass anywhere and 49 with a canvass everywhere, a change of minus 1. A dashed line marks 50.](assets/01-01-fig1.svg)

Example 2's invented numbers: the trial's gap is +3, and the policy is worth −1.

## Worked examples

**Example 1 (clean): one table, four numbers.** Six invented Ambrelow towns; padding in percent of contract value. Suppose, for once, that we could see both columns.

| Town | Last term? | $Y(1)$ | $Y(0)$ | Effect | Seen |
|---|---|---|---|---|---|
| 1 | yes | 9 | 6 | 3 | 9 |
| 2 | yes | 8 | 6 | 2 | 8 |
| 3 | yes | 7 | 6 | 1 | 7 |
| 4 | no | 6 | 3 | 3 | 3 |
| 5 | no | 5 | 3 | 2 | 3 |
| 6 | no | 5 | 3 | 2 | 3 |

- *Gap in the data:* $8-3=5$.
- *ATT:* $(3+2+1)/3=2$.
- *Selection:* with no bar, towns 1 to 3 would have padded 6 and the rest 3, a difference of 3. So $5=2+3$.
- *ATE,* the average over all six: $13/6\approx 2.2$.

Which number answers which question? Lifting the bar for the mayors it now binds would cut padding by 2 points. Binding all six rather than none would raise it by 13/6. Neither is the headline 5. Had three towns been barred by lot, the gap would average exactly 13/6 over the 20 possible draws.

**Example 2 (hard): a clean trial with the wrong answer.** Invented Quandimo's media markets hold four districts each. In every market the Willow party canvasses two districts drawn by lot. Support is 50 percent with no canvass anywhere; a canvass adds $\tau=2$ points, but its volunteers come from the neighbouring districts, so $\theta=-3$.

- *Canvassed:* one of the other three is treated, so $50+2-3\cdot\tfrac13=51$.
- *Not canvassed:* two of the other three are, so $50-3\cdot\tfrac23=48$.
- *Trial:* $51-48=+3$, which is $\tau-\theta/(n-1)=2+1$.
- *Canvass everywhere:* $50+2-3=49$, worth $\tau+\theta=-1$.

The lottery is fair, the two groups are balanced, and a bigger trial would only return 3 more precisely. What would give it away is a market with no canvass at all: its districts sit at 50, not 48. Drawing whole markets by lot, all four districts or none, recovers −1, the [effect of treating everyone](../reference.md#effect-of-treating-everyone).

## Watch out

- **You might think the comparison is the estimand, but actually** "last-term mayors against other mayors" is what the data line up. The claim is about the same mayors, with the bar and without it.
- **You might think random assignment settles what a policy would do, but actually** it removes selection, not interference. A fair lottery can get the policy's sign wrong.
- **You might think the predicted signs confirm the model, but actually** they support every model that predicts those signs.

## One-liner

> Say whose outcome, under what against what, averaged over whom; then say what the data compare, and why that may stand in for the half nobody saw.

## Problems

**P1 (🟢)** *(Exegetical.)* A council leader in invented Ambrelow says: "Broadcasting council meetings makes councils behave better."

(a) Rewrite the sentence as an estimand for Ambrelow's towns. Fill the four blanks, one line each.

(b) Give one finding that would support the *total effect*, and one further finding that would support the *mechanism* "councillors fear being seen". One line each.

**P2 (🟡)** *(Exegetical (a), (c) · Formal (b).)* An invented abstract: "Every province of Quandimo was paired with a neighbour, and in each pair a lot decided which one would open a public register of lobbyists. A year later the registered provinces had 8 scandals per 100 contracts, their neighbours 12. Registers work, because officials fear exposure. A national register would cut scandals by 4 per 100 contracts. We note that some lobbying firms moved their business across the provincial border once a register opened."

(a) Name the assumption that fails. One line.

(b) Suppose every province lets equally many contracts and had 10 scandals per 100 before, and that a register prevents none of them: it only moves 2 per 100 to the paired neighbour. Show that this produces the abstract's two figures. What gap does the comparison report, and what would a national register do?

(c) Which of the abstract's claims would still be unsupported if no firm had moved? One line.

**P3 (🔴)** *(Formal (a), (b) · Exegetical (c).)* In invented Quandimo, $\frac{t}{1+t}e$ is regressed on $z$ and $Iz$ across industries, where $I=1$ for an industry with a registered lobby. The protection-for-sale model says the two coefficients are

$$c_1=\frac{-\alpha_L}{a+\alpha_L},\qquad c_2=\frac{1}{a+\alpha_L}.$$

Treat the coefficients as exact, with no sampling error.

(a) The first period gives $c_1=-0.02$ and $c_2=0.05$. Compute $\alpha_L$ and $a$.

(b) The second period gives $c_1=0.01$ and $c_2=0.03$. What does the formula now imply for $\alpha_L$, and what do you conclude about the model in that period?

(c) A colleague says the first period "shows that contributions buy tariffs". In two sentences, why doesn't it?

<details>
<summary>Solutions</summary>

**P1** *(Exegetical, strict)*

**Must hit, strict (a):**

- *Population:* a named group, such as all of Ambrelow's towns, or those that do not broadcast now.

- *Treatment and contrast:* broadcasting against not broadcasting, **for the same town**.

- *Outcome:* something recorded, with a unit and a date, in place of "behave better".

- *Target parameter:* an average of the difference over a stated group.

**Must hit, strict (b):**

- *Total effect:* the outcome improves where broadcasting was introduced in a way that makes the comparison fair (by lot, for example).

- *Mechanism:* a result that fear of being seen predicts and rival stories do not.

**Accept:** any sensible population, outcome and date. For the mechanism, a larger effect on items debated on camera than on items taken in closed session; no effect where the broadcast cannot be received; a larger effect the more people watch.

**Wrong turns:** giving "towns that broadcast against towns that do not" as the contrast: that is the comparison. Offering a bigger or more precise total effect as evidence for the mechanism.

**Model answer:** (a) *Population:* Ambrelow's towns that do not broadcast today. *Treatment and contrast:* broadcasting every meeting against broadcasting none, for the same town. *Outcome:* the share of contracts awarded without competing bids, in percent, in the second year. *Target parameter:* the average difference over those towns. (b) *Total:* towns drawn by lot to broadcast award fewer contracts without bids than towns not drawn. *Mechanism:* the fall appears for contracts debated on camera and not for those settled in closed session, which a general improvement in councils would not predict.

---

**P2** *(Exegetical (a), (c) · Formal (b))*

**Must hit, strict (a):**

- No interference (SUTVA): the unregistered province's outcome depends on its neighbour's register.

**Must hit, strict (b):**

- Registered: $10-2=8$. Neighbour: $10+2=12$. The comparison reports $8-12=-4$.

- National register: every province sends 2 away and receives 2, so $10-2+2=10$. The effect is 0.

- *Check with the lesson's formula:* pairs mean $n=2$, a province's own register gives $\tau=-2$ and its neighbour's gives $\theta=+2$. So $\tau-\theta/(n-1)=-4$ and $\tau+\theta=0$.

**Must hit, strict (c):**

- The mechanism, "because officials fear exposure". A total effect does not say why, and nothing in the abstract tests that story against another.

**Accept:** in (a), "spillovers", "displacement", "one unit's treatment reaches the other". In (b), the answer in words with the right arithmetic.

**Wrong turns:** "selection" or "omitted variables" in (a): a lot was drawn, so the pairs are comparable. In (b), halving the 4 to 2: 2 is what one register does to its own province, not what registers everywhere would do. In (c), "the national forecast": with no spillover, a lottery that covers every province does support it, up to sampling error.

**Model answer:** (a) No interference: scandals moved to the neighbours who serve as the comparison. (b) $10-2=8$ and $10+2=12$, a reported gap of $-4$; with registers everywhere each province sends 2 and receives 2, so the rate stays at 10 and the effect is 0. (c) That registers work *through fear of exposure*.

---

**P3** *(Formal (a), (b) · Exegetical (c))*

(a) Divide the two formulas: $c_1/c_2=-\alpha_L$, so $\alpha_L=0.02/0.05=0.4$.

From $c_2$: $a+\alpha_L=1/0.05=20$, so $a=20-0.4=19.6$. (Or $a=(1+c_1)/c_2=0.98/0.05=19.6$.)

*Check:* $-0.4/20=-0.02$ and $1/20=0.05$.

(b) $\alpha_L=-0.01/0.03=-1/3$. A share of the population cannot be negative, so no values of $a$ and $\alpha_L$ that the model allows produce these coefficients. The model is contradicted in that period. The trouble is the sign of $c_1$: the model says that more output per unit of imports *lowers* protection for unorganized industries, and here it raises it.

**Must hit, strict (a):**

- $\alpha_L=0.4$ and $a=19.6$.

**Must hit, strict (b):**

- $\alpha_L=-1/3$, which is impossible for a share, so the model fails here.

**Must hit, strict (c):**

- Another process could produce the same signs without any bidding, so the signs do not single out contributions.

**Accept:** in (b), "$c_1>0$ has the wrong sign" with the reason. In (c), the point that no contribution enters the regression, which only sorts industries by whether they have a lobby. Either point passes; the best answers make both.

**Wrong turns:** in (b), reading $-1/3$ as "a third of people lobby against protection", or reporting $a\approx 33.7$ as if the model still held. In (c), "correlation is not causation" with no rival process named.

**Model answer (c):** The same signs would appear if organized industries were simply better at getting a quota when imports surge, with no money changing hands. And the regression contains no contributions: it only records which industries have a registered lobby.

</details>

## Connections

- **Backward:** [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md) supplies potential outcomes and names SUTVA; this lesson says what breaks it in politics. [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md) and [4.3](../../political-economy/lessons/04-03-lobbying-protection-for-sale.md) supply the two predictions. [`institutions-and-development` 6.1](../../institutions-and-development/lessons/06-01-colonial-legacies-what-a-boundary-estimate-identifies.md) had already split a total effect from its carrier.
- **Forward:** [1.2](01-02-why-political-treatments-are-never-assigned.md) asks who chose the treatment, and [1.3](01-03-measurement-before-identification.md) whether the third blank was measured at all. [3.1](03-01-term-limits-and-accountability-tested.md) runs the [last-term test](../reference.md#term-limit-test) on real politicians; [3.3](03-03-staggered-adoption-and-the-political-reform-literature.md) shows what [copied adoption](../reference.md#copied-adoption) does to a comparison group; [5.2](05-02-audits-transparency-and-electoral-punishment.md) returns to the audits.
- **Sideways:** Interference is [Galton's problem](../../comparative-politics/reference.md#galtons-problem) in another vocabulary: cases that copy one another are not separate cases. A total effect against its mechanism is the quarrel between a difference-maker and a [mechanism](../../philosophy-of-science/reference.md#mechanisms) in [`philosophy-of-science` 4.2](../../philosophy-of-science/lessons/04-02-causal-explanation.md).
