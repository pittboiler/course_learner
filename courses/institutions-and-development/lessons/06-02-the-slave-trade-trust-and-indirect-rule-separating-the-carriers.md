# Institutions & Development · Lesson 6.2: The slave trade, trust and indirect rule: separating the carriers

> ⏱ ~15 min · Module 6: Persistence, culture and change · Builds on: [6.1](06-01-colonial-legacies-what-a-boundary-estimate-identifies.md), [1.4](01-04-colonial-origins-and-the-argument-about-it.md), [`econometrics` 3.6](../../econometrics/lessons/03-06-instrumental-variables.md), [`econometrics` 3.3](../../econometrics/lessons/03-03-regression-anatomy-good-and-bad-controls.md), [`social-theory` 6.4](../../social-theory/lessons/06-04-social-capital-on-trial.md), [`comparative-politics` 2.3](../../comparative-politics/lessons/02-03-beyond-europe-tilly-in-africa-and-latin-america.md) · Unlocks: [6.3](06-03-culture-or-institutions.md), [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md)

## Why this matters

In the 1840s the missionary Sigismund Koelle asked 144 former slaves in Freetown, Sierra Leone, how they had been taken. Most had been kidnapped or captured in war; almost 20 percent had been sold by relatives or friends. In 2005 a survey asked people in 17 African countries how far they trust their relatives and neighbours; those whose ancestral group lost more people to the slave trades trust them less. What crossed that century: wariness taught by parents to children, or weak courts and councils that make wariness sensible?

## The idea

[1.5](01-05-reversal-of-fortune-and-the-rival-deep-determinants.md) set out rival [carriers](../reference.md#the-carrier-question) of the past, and [6.1](06-01-colonial-legacies-what-a-boundary-estimate-identifies.md) showed that even a clean persistence estimate does not choose among them: it is a [total effect](../reference.md#total-effect-and-carrier). This lesson reads studies that try to choose. The trick for [separating carriers](../reference.md#separating-carriers) is to find variation that moves one carrier while another stays put. Two natural sources:

- **Movers** take their upbringing with them and leave their old surroundings behind.
- **Partitioned groups** share an upbringing but live under different states.

The alternative is a **mediator design**: measure the suspected channel and control for it. It is easier, with a trap.

"Trust" here means trust in *particular* others (P3 lists them), not the generalized trust in strangers of [`social-theory` 6.4](../../social-theory/lessons/06-04-social-capital-on-trial.md).

## The argument

Nathan Nunn and Leonard Wantchekon, "The Slave Trade and the Origins of Mistrust in Africa" (*American Economic Review*, 2011), [reconstructed](../reference.md#slave-trade-and-mistrust):

**P1.** The transatlantic and Indian Ocean slave trades took people from African ethnic groups at very different rates. *[historical]* *In words:* some groups were raided heavily, some hardly at all.

**P2.** How far a group lived from the coast affects its descendants' trust today only through the slave trades. *[identifying]* *In words:* The regions they study, they argue, had no overseas trade before, so nearness to the sea mattered only by exposing people to capture.

**P3.** People from more heavily raided groups trust relatives, neighbours, their own group, other groups and the local council less. *[empirical]* *In words:* the past shows up in the survey.

**∴ C1.** The slave trades lowered trust.

**P4.** When people move, their beliefs and norms go with them and their surroundings stay behind; and movers' trust has no other link to where they came from or went. *[identifying]* *In words:* among movers, ancestry measures what travels and address measures what stays.

**P5.** With both [exposures](../reference.md#ethnicity-and-location-exposure) in one regression, the person's group's and the present home's, both go with lower trust, the group's counting roughly two to four times as much. *[empirical]* *In words:* whose descendant you are predicts more than where you live.

**∴ C2.** Most of the effect on trust runs through what is *internal* to people: norms, beliefs, values.

"Internal" and "external" are the authors' terms: roughly this course's *culture*, against *institutions* plus how trustworthy the neighbours are.

**The rival,** which Nunn and Wantchekon state themselves: the trades wrecked legal and political institutions; where cheating goes unpunished, people cheat, and distrust is simply accurate. It can accept C1. To resist C2 it must deny P4: more than beliefs travels with an ethnic identity, for instance chiefs, kin obligations and customary courts that still reach the migrant.

## The evidence

**[Nunn's slave exports](../reference.md#slave-trades-and-development)** (Nathan Nunn, *Quarterly Journal of Economics*, 2008). *Compared:* 52 African countries, by people exported from 1400 to 1900 relative to land area, estimated from shipping records and documents naming captives' ethnicity. *Finding:* the more taken, the lower income today. Did poor places sell people and stay poor? Nunn finds the opposite: denser, more prosperous areas exported more. *Assumption:* the [distance](../reference.md#distance-to-demand-instruments) from each country to the nearest markets of the four trades (Atlantic, Indian Ocean, trans-Saharan, Red Sea) affects income today only through the numbers taken. That [exclusion restriction](../reference.md#exclusion-restriction) is defended by history: plantations stood where sugar grew and mines where the ore was, not where Africa was near. The same distances [do not predict income outside Africa](../reference.md#outside-the-region-falsification). *Carrier:* the data fit weakened states and splintered ethnic groups, but 52 countries, Nunn says, cannot pin the channels down.

**Nunn and Wantchekon, C1.** *Compared:* respondents in the same country, by how many people were taken from their ethnic group relative to its land. Perhaps less trusting groups sold more people ([reverse causation](../../social-theory/reference.md#reverse-causation)). Three replies: controls for colonial rule and for precolonial prosperity and politics change little; [hidden differences](../reference.md#selection-on-unobservables-bound) would have to matter 2.6 to 11.5 times as much as the measured ones to explain the result away; and distance from the coast goes with more trust in Africa but not in samples from elsewhere, as P2 requires.

**Nunn and Wantchekon, C2.** Three tests. Controlling for how respondents rate their local council cuts the effect on trust in it by just under half. Controlling for how heavily *other* groups nearby were raided barely changes the effect on trust in them. The third is P4 and P5 (Example 1). The authors flag its limit: [only movers identify the split](../reference.md#movers-identify-the-split). They are 45 percent of the sample, more urban, with fewer of their own group around them, so the result may not describe stayers.

**The trap in the first test.** Reading "just under half" as the council's share assumes that ratings of the council are not themselves produced by inherited mistrust. If a wary person marks down the same council, the control also removes part of the cultural channel: a mediator as [bad control](../../econometrics/reference.md#good-and-bad-controls), 6.1's [carrier-control trap](../reference.md#carrier-control-trap). (The caution is this lesson's, not a published critique.) Movers avoid it at the price of P4.

**[Indirect rule](../reference.md#indirect-rule) and the third carrier.** Lakshmi Iyer (*Review of Economics and Statistics*, 2010) compares Indian areas the British ruled directly with those left to princes. The British chose what to annex, so she uses the Doctrine of Lapse: in 1848–56 the governor-general annexed states whose ruler died without a natural heir. *Assumption:* an heirless death in those years matters later only by bringing direct rule. *Finding:* after independence, directly ruled areas had fewer schools, health centres and roads. The *cause* is institutional; is the carrier? Probably not postcolonial institutions, she argues: after 1947 all these areas were governed alike, and the gap narrowed. She points to the quality of colonial-era government. What that left, on this lesson's reading, is **capital**, things built or not built. A split between "culture" and "institutions" drops capital into one bin or the other: the clinic stays with the place, the schooling leaves with the person.

**[Partitioned groups](../reference.md#partitioned-ethnic-groups).** Stelios Michalopoulos and Elias Papaioannou (*Quarterly Journal of Economics*, 2014) use the borders that split more than 200 African ethnic groups between countries. *Compared:* the two sides of a border within one group's homeland. *Assumption:* the sides are alike in land and culture. *Finding:* on average, differences in national institutions do not explain differences in development, measured by night light seen from satellites; near the capitals they do. They connect this to states unable to [broadcast power](../../comparative-politics/reference.md#broadcasting-power) into the hinterland, Herbst's theme in [`comparative-politics` 2.3](../../comparative-politics/lessons/02-03-beyond-europe-tilly-in-africa-and-latin-america.md). Chiefs and custom span the border, so the design is silent about them.

**The [spatial critique](../reference.md#spatial-noise-critique).** Timothy Conley and Morgan Kelly (*Journal of International Economics*, 2025) ask 6.1's question of the basic regressions. Adding a simple spatial trend weakens Nunn's result (nominal p-value from 0.003 to 0.022) and leaves Nunn and Wantchekon's intact (below 0.001 both times). With spatial controls and a few large clusters, neither is significant (p-values 0.24 and 0.58); only 2 of their 30 studies are, at the 5 percent level. By their own account, that means the data cannot tell effect from spatial pattern, not that there is no effect. No reply was found by December 2026.

**The crux.** P4: whether ancestry, among movers, isolates what a person carries from what a place imposes. Are movers comparable, and does nothing institutional travel with an ethnic identity?

**What would move it.** *(i)* Descendants of people who left the ethnic institutions behind altogether. If they still distrust in proportion to their ancestors' exposure, the rival is embarrassed; if the gap fades, C2 is. That is the [epidemiological approach](../reference.md#epidemiological-approach) of [6.3](06-03-culture-or-institutions.md). *(ii)* The same people's trust before and after a move. *(iii)* Partitioned groups compared on trust instead of light. Nunn and Wantchekon already grant the rival a part: their external channel is real, only smaller.

## Two paths from one past

```mermaid
flowchart LR
  A["Raids on the<br/>person's ancestral group"] --> N["Norms and beliefs<br/>travel with the person"]
  L["Raids on the place<br/>where the person lives now"] --> I["Institutions and neighbours<br/>stay with the place"]
  N --> T["Trust today"]
  I --> T
  M["Movers: 45 percent<br/>of the sample"] -.-> A
  M -.-> L
  A -.->|if the rival is right| I
```

On ancestral land the two raid boxes hold the same number, so only movers can tell the paths apart; the rival adds the labelled arrow.

## Worked examples

**Example 1 (clean): trust in neighbours.** Nunn and Wantchekon score trust from 0 to 3. From the paper's Table 10 and text:

| Regression | Group's exposure | Place's exposure |
|---|---|---|
| Group only | −0.204 | – |
| Both | −0.182 | −0.045 |

1. *Ratio:* $0.182/0.045 = 4.0$. Among movers, the ancestors' exposure counts about four times the present home's.
2. *Fall:* $(0.204-0.182)/0.204 = 10.8$ percent of the group coefficient goes when place is added.
3. *Rules out,* if P4 holds: a purely place-bound carrier, under which the group coefficient would be zero. *Does not rule out:* institutions that travel with the group.

Neighbours are the strongest case. Over the five questions the ratio runs from 1.9 (other ethnic groups) to 4.0, the fall from 11 to 26 percent (local council). (Computed from the printed coefficients. The paper's prose says "at least twice" and "10–15 percent": quote the column, not the summary.) Nor is the fall "the place's share": its size depends on how closely the two exposures move together (Problem 1).

**Example 2 (hard): the Congo concessions.** Between 1892 and 1906 two companies held rubber concessions in the north of the Congo Free State, Leopold II's personal colony. They enforced quotas through village chiefs and extreme violence; chiefs who refused were killed and replaced. The borders followed rivers and their basins, drawn when little was known of the interior. Sara Lowes and Eduardo Montero (*Quarterly Journal of Economics*, 2021) use a border and movers together.

- *At the border:* people inside have less schooling and wealth and worse health than those just outside.
- *Among movers:* 520 people in Gemena, a town founded after the concessions ended, are compared by ancestral village. Chiefs in villages inside are 35 percentage points less likely to be elected, more often hereditary, and provide fewer public goods. Yet people whose families come from inside are *more* trusting, feel closer to others and favour sharing income more.

The authors had expected *less* trust. They read the result as [institutions and culture acting as substitutes](../reference.md#institutions-and-culture-as-substitutes): where chiefs failed people, people leaned on each other.

*What carries the poverty?* Among first-generation migrants, those from inside have markedly less schooling and income. From the second generation on, that gap closes while the norms remain. On this evidence the norms travelled and the disadvantage did not, which points to place.

*Where it stops.* The authors grant that selective migration is hard to rule out in Gemena. The trust gap is statistically clear with villages up to 100 km from the border, but not in the narrower band. And no single law links violence to trust: Lowes and Montero list, among the conditions for their result, that the violence came mostly from outsiders; almost a fifth of Koelle's captives were sold by relatives or friends.

## Watch out

- **You might think Nunn and Wantchekon show that institutions do not matter, but actually** the place's exposure goes with lower trust in all five regressions. Their claim is about the larger share.
- **You might think more trust means more development, but actually** in the Congo study the more trusting side is the poorer one.
- **You might think "indirect rule" is one treatment, but actually** Iyer's princes ran their own states and could be deposed for misrule; the concessions' chiefs answered to a rubber company.

## One-liner

> To name what carried the past, find people who left one carrier behind: what still differs among them travelled, and what closes had stayed with the place.

## Problems

**P1 (🟢)** *(Formal (a) · Exegetical (b).)* An **invented** study by R. Underhay surveys invented Embrith, where some people live on their group's ancestral land and others have moved. Two exposures to a past raiding era are measured, that of the person's group and that of the place where the person lives now. Both are standardized (mean 0, variance 1), and their correlation is 0.75. With no other controls, regressing trust on the group's exposure alone gives a coefficient of −0.12. With both exposures the coefficients are −0.09 (group) and −0.04 (place).

(a) Find the percentage fall in the group's coefficient when place is added, and the ratio of group to place in the second regression. Show that the drop in the group's coefficient, 0.03, equals the place coefficient times the correlation (in size). What would the drop have been with the same two coefficients and a correlation of zero?

(b) One line each. Whose average effect does the second regression estimate, and what must be true of those people? In invented Jethmara everyone lives on ancestral land: why can the second regression not be run there?

**P2 (🟡)** *(Exegetical.)* Three designs from the lesson: (i) Nunn's distance instruments; (ii) Nunn and Wantchekon's regression with both exposures; (iii) Michalopoulos and Papaioannou's partitioned groups. One line each: what does the design hold fixed, what does it vary, and which carrier, if any, can it speak to?

**P3 (🔴)** *(Exegetical (a) · Evaluative (b).)* Nunn's distances again.

(a) In one sentence, state the exclusion restriction for his distance instruments. In one more, give the logic of checking the same distances *outside* Africa.

(b) In 150 words or fewer, give the strongest objection you can find to the exclusion restriction, naming a specific alternative route from distance to today's income; then the best reply on Nunn's behalf; then one finding that would embarrass that reply.

<details>
<summary>Solutions</summary>

**P1** *(Formal (a) · Exegetical (b))*

(a) *Fall.* $(0.12-0.09)/0.12 = 0.25$, so 25 percent.

*Ratio.* $0.09/0.04 = 2.25$.

*Why the coefficient drops.* Write trust as $T = -0.09\,G - 0.04\,L + e$, where $G$ is the group's exposure, $L$ the place's, and $e$ is unrelated to both. Regress $T$ on $G$ alone. Since $\operatorname{Var}(G)=\operatorname{Var}(L)=1$ and $\operatorname{Cov}(G,L)=0.75$, the coefficient is

$$\frac{\operatorname{Cov}(G,T)}{\operatorname{Var}(G)} = -0.09 + (-0.04)(0.75) = -0.09 - 0.03 = -0.12.$$

The extra $-0.03$ is the place's effect, picked up by $G$ because the two go together: [`econometrics`: omitted-variable bias](../../econometrics/reference.md#omitted-variable-bias). Adding $L$ removes it.

*Correlation zero.* $-0.04 \times 0 = 0$: no drop at all, although place matters exactly as much as before.

(b) *Whose effect:* movers', the people living away from their group's land, because only for them do the two exposures differ; and their trust must have no other link to either exposure, so that who moved, and where to, does not depend on trust.

*Jethmara:* the two exposures are the same number for everyone, so no comparison separates them; only their combined effect can be estimated.

**Must hit, strict (a):**

- 25 percent and 2.25.

- $(-0.04)(0.75) = -0.03$, tied to the difference between $-0.12$ and $-0.09$.

- With zero correlation the drop is zero. So the size of the drop is not a measure of how much place matters.

**Must hit, strict (b):**

- Movers, and no other link between their trust and the two exposures (no selection on trust into moving, or into where one moves).

- In Jethmara the exposures coincide (perfect collinearity).

**Wrong turns:** reading 25 percent as "place explains a quarter of the effect". Saying the second regression describes everyone in Embrith. Saying Jethmara's problem is a small sample: a larger one would not help.

**Model answer (b):** Movers'; it requires that their trust be unrelated to the two exposures except through ancestry's and place's own effects. In Jethmara group and place exposure are identical, so the regression has nothing with which to tell them apart.

---

**P2** *(Exegetical, strict)*

**Must hit, strict:**

- (i) Holds no carrier fixed. It varies how many people were taken, through distance to the markets, which is meant to be unrelated to everything else about the country. It speaks to the total effect only. (Weakened states and ethnic fragmentation are Nunn's further suggestions, not products of the instrument.)

- (ii) Holds the present place's exposure fixed and varies the ancestors' (and the reverse). It speaks to internal carriers (norms, beliefs) against place-bound ones (institutions, neighbours), among movers only.

- (iii) Holds the ethnic group fixed, and with it the homeland's land and the group's culture. It varies national institutions. It speaks to national institutions only, not to chiefs, custom or other institutions the group has on both sides.

**Wrong turns:** crediting (i) with an institutional finding because Nunn discusses weak states. Saying (iii) shows that institutions do not matter: it concerns *national* institutions, on average, and light. Saying (ii) holds "institutions" fixed: it holds the present place's fixed, and anything institutional that travels with the group is counted as internal.

**Model answer:** (i) Fixes no carrier; varies exports through distance to demand; total effect only. (ii) Fixes the place's exposure, varies the ancestors'; internal against place-bound carriers, for movers. (iii) Fixes group, land and culture; varies the national state; national institutions only.

---

**P3** *(Exegetical (a) · Evaluative (b))*

**Must hit, strict (a):**

- *Exclusion:* a country's distance to the places where captives were demanded affects its income today only through the number of people taken from it.

- *Outside Africa:* none of these four trades took people from there, so if the distances worked by some other route (remoteness from the world's markets, say) they should predict income there too; Nunn finds no clear relation.

**Must hit, any verdict (b):**

- A specific route, not "there may be other factors". For example: the distances also measure how far a country is from the Atlantic economy that later colonial trade and investment followed; or they pick up coastal climate and disease.

- A reply that uses the design's own evidence: the check outside Africa, the direction the alternative route would push, or the history of where demand arose.

- A finding that would embarrass the reply.

**Wrong turns:** objecting that distance is a weak predictor of exports: that is about the first stage, not exclusion. Objecting that poor countries chose to export people: distance was not chosen, and Nunn's own evidence on selection points the other way. Treating the check outside Africa as proof: it can only catch routes that also operate elsewhere.

**Model answer (b), one of several:** *Objection.* The distances measure more than exposure to slavers. Colonial railways, export crops and missions may also have followed nearness to the Atlantic, with effects that need not appear outside Africa, so the falsification test would miss them. *Reply.* Consider the direction. Within Africa, being *farther* from the slave markets goes with *higher* income today. If nearness to the Atlantic brought trade and investment, it should have made near countries richer. That route would hide the damage, not create it. And history says demand was placed by sugar, tobacco and mines, not by conditions in Africa. *What would embarrass the reply:* a colonial-era policy that fell most heavily on the countries nearest the markets, lowered their income, and, once accounted for, left the distances with nothing to explain; or the distances predicting low income among African places from which few people were taken.

</details>

## Flashback

**From Lesson [5.6](05-06-the-aid-effectiveness-dispute.md) (The aid-effectiveness dispute):** *(Formal (a) · Exegetical (b).)* All invented. Sound evaluations show that Strathmoy's aid projects return 15 percent a year. So aid worth 1 percent of a recipient's income should add 0.15 points to a year's growth, if all of it is additional. A cross-country study finds 0.03 points, standard error 0.10. A later, far larger one finds 0.03 again, standard error 0.02.

(a) Give each study's interval, two standard errors either way. Which of them contain 0, and which 0.15? If 0.03 is the true effect and fungibility the only leak, what share of the aid is additional? If nothing leaks, how large is the selection bias?

(b) A critic said of the first study: "Aid does nothing for growth." Correct that in one sentence. Then, in 60 words or fewer: which reading of the micro-macro paradox does the second study embarrass, and what defence is left to it?

<details>
<summary>Solution</summary>

(a) *First study:* $0.03 \pm 0.20$, from $-0.17$ to $0.23$. It contains 0 and 0.15. *Second:* $0.03 \pm 0.04$, from $-0.01$ to $0.07$. It contains 0 but not 0.15.

*Fungibility only:* $0.15 \times \text{share} = 0.03$, so the share is $0.2$. *No leak:* $0.03 = 0.15 + \text{bias}$, so the bias is $-0.12$.

**Must hit, strict (a):**

- Both intervals; only the second rules out 0.15.

- $0.2$ and $-0.12$: two different worlds, one estimate.

**Must hit, strict (b):**

- The first study could not tell no effect from the projects' full effect.

- The second embarrasses the measurement reading: a large effect hidden by noise should have shown once the noise had shrunk.

- The defence left is selection (or bad timing). [Aid is not handed out by lot](../reference.md#aid-allocation-is-not-random), and a larger sample does not change that.

**Wrong turns:** saying that the second study proves leakage, when a bias of $-0.12$ gives the same 0.03. Reading "contains 0" as "is 0". Concluding that the evaluations were wrong: they answer [another question](../reference.md#why-both-can-be-right).

**Model answer (b):** The first study was too noisy to tell no effect from everything the projects promise. The second embarrasses the measurement reading: if noise had been hiding a large effect, shrinking the noise should have revealed it. That reading can still blame selection. If aid goes to countries already in trouble, the estimate is too low, and a larger sample only repeats the same error more precisely.

</details>

## Connections

- **Backward:** [6.1](06-01-colonial-legacies-what-a-boundary-estimate-identifies.md) explained why a boundary estimate is a total effect and listed the [carriers](../reference.md#carriers-of-persistence); this lesson adds designs that try to tell them apart. The exclusion restrictions are read as in [1.4](01-04-colonial-origins-and-the-argument-about-it.md), and [1.5](01-05-reversal-of-fortune-and-the-rival-deep-determinants.md)'s contrast between places and peoples is the movers' idea at the scale of whole countries.
- **Forward:** Nunn and Wantchekon's movers stay within Africa and may take ethnic institutions along; [6.3](06-03-culture-or-institutions.md) follows emigrants who leave the origin's institutions behind entirely, and asks what made the culture they carry. [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md) asks why institutions like the concessions' chiefs last.
- **Sideways:** the instruments are [`econometrics` 3.6](../../econometrics/lessons/03-06-instrumental-variables.md)'s and the mediator trap is its [3.3](../../econometrics/lessons/03-03-regression-anatomy-good-and-bad-controls.md)'s. [`social-theory` 6.4](../../social-theory/lessons/06-04-social-capital-on-trial.md) tries trust as a cause of growth, where this lesson asks what caused trust. The borders that Michalopoulos and Papaioannou use are the [inherited borders](../../comparative-politics/reference.md#inherited-borders) of [`comparative-politics` 2.3](../../comparative-politics/lessons/02-03-beyond-europe-tilly-in-africa-and-latin-america.md), there a guarantee to rulers, here a natural experiment. The same trade seen from the British ledger is [`economic-history` 3.2](../../economic-history/lessons/03-02-slavery-and-the-atlantic-economy.md). How rubber was collected in Leopold's Congo, and how it was exposed, is told in [`road-to-1914` 3.2](../../road-to-1914/lessons/03-02-red-rubber.md).
