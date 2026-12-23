# Institutions & Development · Lesson 6.1: Colonial legacies: what a boundary estimate identifies

> ⏱ ~15 min · Module 6: Persistence, culture and change · Builds on: [1.4](01-04-colonial-origins-and-the-argument-about-it.md), [1.1](01-01-what-an-institution-is-and-the-deep-determinants-claim.md), [`econometrics` 4.7](../../econometrics/lessons/04-07-regression-discontinuity.md), [`econometrics` 3.3](../../econometrics/lessons/03-03-regression-anatomy-good-and-bad-controls.md), [`comparative-politics` 2.3](../../comparative-politics/lessons/02-03-beyond-europe-tilly-in-africa-and-latin-america.md) · Unlocks: [6.2](06-02-the-slave-trade-trust-and-indirect-rule-separating-the-carriers.md), [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md)

## Why this matters

From 1573 Spain made some Andean villages send a seventh of their adult men, in rotation, to the silver mines of Potosí or the mercury mines of Huancavelica. Villages across a line on the map sent nobody. The duty ended in 1812. Yet in 2001, by one estimate, households inside the old line consumed about a quarter less than households outside it. What does that gap tell us, and what does it leave open?

## The idea

[1.4](01-04-colonial-origins-and-the-argument-about-it.md) compared countries, and its design worked only if old death rates reached today's incomes by a single path, through current institutions. A boundary design asks for less. It compares neighbouring places inside one territory and asks what a past treatment did *in total*, by whatever paths. That is a [persistence estimate](../reference.md#persistence-estimate): the effect today of a historical treatment. (In `econometrics`, [persistence](../../econometrics/reference.md#ar1-persistence) is something else, the coefficient tying one period to the last.) Several paths would sink 1.4's instrument; here they simply add up.

The price is that the estimate does not say which path mattered. What brought the effect forward, the [carrier](../reference.md#the-carrier-question) of [1.5](01-05-reversal-of-fortune-and-the-rival-deep-determinants.md), is a second claim, needing its own evidence. 1.5 wished for a border between two sets of rules with the same people on each side. The Andean line is not quite that. It holds geography nearly fixed, but its rule died two centuries ago, time enough for land, schools and beliefs to diverge.

**The design in words.** A [boundary design](../reference.md#boundary-discontinuity-design) is a [regression discontinuity](../../econometrics/reference.md#regression-discontinuity). In [`econometrics` 4.7](../../econometrics/lessons/04-07-regression-discontinuity.md), units are treated when a running variable $X_i$ passes a cutoff $c$, and the jump $\tau$ in outcomes at $c$ is the effect. Here $X_i$ is a location, with two coordinates, and the cutoff is a line. Whatever varies smoothly across the line cannot produce a jump. But drawing a line does not rule out three things:

- **[Compound treatment](../reference.md#compound-treatment):** something else changes at the same line, such as a river, a ridge or a later provincial border.
- **Sorting:** people move across it.
- **Spillovers:** what happens on one side changes the other, so "outside" is not untouched.

## The argument

Melissa Dell, "The Persistent Effects of Peru's Mining *Mita*" (*Econometrica*, 2010), reconstructed:

**P1.** From 1573 to 1812 the [mita](../reference.md#the-mita) drew forced mining labour from over 200 communities in Peru and Bolivia; at the edge of its catchment the duty fell from one man in seven to none. *[historical]* *In words:* the treatment switches off at a line.

**P2.** Along the stretch of line she studies, everything else that shapes living standards varies smoothly. *[identifying]* *In words:* the mita is the only thing that jumps.

**P3.** Inside the line, household consumption is around 25 percent lower and stunting among children around 6 percentage points more common. *[empirical]* *In words:* outcomes jump where the duty did.

**∴ C1.** Having been subject to the mita lowers living standards today, near that stretch. *In words:* the past still costs something here, by some path.

**P4.** Mita districts historically had fewer large landowners and less schooling; today they have poorer road links and more subsistence farming. *[empirical]* *In words:* possible carriers jump at the line too.

**P5.** Those differences, and no others that arose at the line, produce the gap. *[identifying]* *In words:* these are the paths, not just companions.

**∴ C2.** The effect persisted through land tenure and public goods.

C1 rests on P1–P3. C2 needs P4 and P5 as well, and the jump itself is silent on P5: that is the gap between a [total effect and a carrier](../reference.md#total-effect-and-carrier) (or between a difference-maker and a [mechanism](../../philosophy-of-science/reference.md#mechanisms), in [`philosophy-of-science` 4.2](../../philosophy-of-science/lessons/04-02-causal-explanation.md)'s terms). So there are two rivals. One denies P2: living standards drift across any map, and drift can pass for a jump. The other grants C1 and denies P5.

**The carriers.** Nathan Nunn's survey ("The Importance of History for Economic Development", *Annual Review of Economics*, 2009) names the channels most often examined as institutions, culture, knowledge and technology, and movements between multiple equilibria. This course's [list](../reference.md#carriers-of-persistence) follows it: **institutions**; **culture** (beliefs and norms); **capital** (physical and human, with knowledge and technology); and **self-reinforcing equilibria**, arrangements each person keeps because others do ([6.4](06-04-path-dependence-and-critical-junctures.md)).

**The [carrier-control trap](../reference.md#carrier-control-trap).** Why not add today's roads as a control, and call what is left the effect "net of roads"? First, that deletes a path, so what is left is no longer the mita's effect: a mediator is a [bad control](../../econometrics/reference.md#good-and-bad-controls). Second, it spoils the comparison. An inside district with as many roads as an outside one got them *despite* the mita, so it is probably unusual in other ways, perhaps better led. The line made the two sides alike; matching on roads makes them unlike again.

## The evidence

**[Dell](../reference.md#dell-mita-estimate) (2010).** *Compared:* households in districts within 100, 75 and 50 km of the line, using a 2001 survey, and the heights of schoolchildren. *Assumption:* P2, which she protects by choosing the stretch. Elsewhere the line follows the Andean escarpment, where altitude and ethnicity jump too. On her stretch altitude, ethnicity and the tribute rates of 1572 do not, though slopes are a little gentler inside. *Finding:* P3. *For whom:* districts near this stretch, not Peru; it is a [local estimate](../reference.md#local-estimate). *Sorting:* seventeenth-century records suggest that people fled mita districts for exempt ones, and she allows that this may be part of the effect. *Carriers:* she documents P4 and offers the link as a hypothesis. The crown restricted large estates in mita districts, to save labour for the mines; when communal tenure there was later abolished, peasants got no secure title. Outside, landlords had title, and the connections to get roads built.

**Same line, another carrier.** César Huaroto and Francisco Gallego (working paper, Pontificia Universidad Católica de Chile, 2023) apply the design to social unrest, and find more of it in mita districts since the late eighteenth century. Their carrier is at least partly culture: residents identify more with indigenous groups and institutions, and migrate less. For recent years they find no gap in road density or school numbers.

**The [spatial-noise critique](../reference.md#spatial-noise-critique).** Neighbouring places resemble each other, so even noise forms patches that look like effects. Morgan Kelly (working paper, 2019) replaced consumption at Dell's locations with such noise, and the mita "explained" it at the 5 percent level in a third to over half of simulations. Timothy Conley and Kelly (*Journal of International Economics*, 2025) added a simple trend in longitude and latitude to one of Dell's consumption regressions: the $p$-value rose from 0.001 to 0.321. That does not show there is no effect, they stress, only that these data cannot tell it from a trend. No published reply by Dell was found as of December 2026, but her article anticipates part of the point: with a flexible function of longitude and latitude, the consumption gap is about as large but not statistically significant. She blames a survey that reached about a quarter of the districts, warns that a very flexible function can absorb a real jump, and points to stunting, measured in about four times as many districts, where eleven of her twelve estimates are significant (at the 10 percent level or better). (Reading such tables: [`empirical-political-economy`](../../empirical-political-economy/syllabus.md) [2.4](../../empirical-political-economy/lessons/02-04-reading-an-rd-study.md).)

**[Landlords and cultivators](../reference.md#landlord-and-cultivator-districts) in India.** Abhijit Banerjee and Lakshmi Iyer ("History, Institutions, and Economic Performance", *American Economic Review*, 2005). *Compared:* districts where the British vested rights in land in landlords with districts where they dealt with cultivators or villages. *Finding:* after independence, wheat yields are 23 percent higher and infant mortality 40 percent lower in non-landlord districts. *What assigned the system:* less a line than a timetable. Areas taken over between 1820 and 1856 mostly got non-landlord systems, because by then Thomas Munro had won that argument for Madras and opinion in Britain had shifted. *Assumption:* apart from the length of British rule, which they control for, falling in that window affects a district today only through its land system. In a border version, 35 districts in which every landlord district touches a non-landlord one, yields differ by about as much. *Carrier:* their data, they say, cannot identify it exactly; probably policy, since states with more landlord districts spent less on development.

**The crux.** P2. Is the gap at the line the treatment's work, or the work of smooth trends and compound treatments that the comparison cannot separate from it?

**What would move it.** Outcomes from independent data that jump at the same line even under flexible trends, and traits from before 1573 that do not, would embarrass the critics; Dell offers stunting and the 1572 tributes in this spirit. Placebo lines, drawn where no mita ran, that jump as often as the real one would embarrass her; Kelly's simulations are an argument that they might. Establishing a *carrier* is a separate question: it must jump at the line, and account for the gap in a way that avoids the trap above.

## One jump, many paths

```mermaid
flowchart LR
  M["Mita<br/>1573 to 1812"] --> I["Institutions<br/>land tenure"]
  M --> K["Capital<br/>schools and roads"]
  M --> B["Culture<br/>beliefs and norms"]
  M --> E["Self-reinforcing<br/>equilibria"]
  I --> Y["Consumption<br/>today"]
  K --> Y
  B --> Y
  E --> Y
  M -.->|boundary estimate is the sum of all paths| Y
```

The jump at the line measures the dashed arrow, near the line; how it divides among the solid ones is a separate question.

## Worked examples

**Example 1 (clean): what Dell's number licenses.** Kelly quotes the gap as 28 percent; Dell says around 25. The regression he re-runs has the *logarithm* of consumption as its outcome and a coefficient of $-0.277$, so consumption inside the line is $e^{-0.277} = 0.758$ of its level outside: 24 percent lower. "28" reads log points as percent. Now test three sentences, granting P2.

1. "Near this stretch, the mita lowers consumption today by about a quarter." *Licensed:* a local total effect.
2. "Without the mita, Peru would be a quarter richer." *Not licensed:* the estimate describes districts near one stretch of the line.
3. "Insecure land title costs these districts a quarter of their consumption." *Not licensed:* this gives the total to one carrier. Schools, roads and beliefs changed at the same line.

**Example 2 (hard): Banerjee and Iyer under strain.** *Who was treated?* Vegard Iversen, Richard Palmer-Jones and Kunal Sen (*Journal of Development Studies*, 2013) return to the colonial documents and argue that the Central Provinces, coded as landlord, had a mixed system. With their classification they find no evidence that landlord districts did worse in agriculture after independence. (Their claim is about agriculture, not health or schooling; no published reply was found.) An estimate is only as good as its record of the treatment.

*When did it appear?* Banerjee and Iyer find no sign that landlord districts lagged in the colonial period. The yield gap widens after 1965, when the state began investing heavily in the countryside. So what persisted was not low yields but something that mattered once there were opportunities to miss, and the size of the estimate depends on when you look.

*Through what?* They add state development spending as a control. The gap in the spread of high-yielding rice falls from 7.9 to 0.7 percent of the rice area; the gap in fertilizer use does not shrink. Spending fits as a carrier for seeds, but this is the carrier-control trap: states that spent more may differ in other ways.

**Where it stops.** Even with every district coded correctly, the design cannot say whether landlord districts lag because of tenure rules, the class conflict they left behind, or the spending that followed.

## Watch out

- **You might think the 25 percent is the cost of bad land law, but actually** it is the total effect of a labour draft, by every path. Naming a carrier takes further evidence.
- **You might think losing significance means the effect is zero, but actually** it means these data cannot separate it from a trend. Kelly does not claim to have refuted Dell.
- **You might think persistence means the old rule survived, but actually** the mita has been gone since 1812. An effect can outlive its cause, and that is not yet [path dependence](06-04-path-dependence-and-critical-junctures.md).

## One-liner

> A boundary estimate says how much the past still costs near the line, by all paths together; which path carried it is a second claim, and the jump cannot make it for you.

## Problems

**P1 (🟢)** *(Exegetical.)* In **invented** Cavendrel, a colonial government forced villages inside a zone to grow cotton from 1890 to 1930. The zone's edge followed a river. An invented study by Sackwell compares villages within 20 km of the river on either side and finds school enrolment today 8 points lower inside.

(a) In one sentence: what does the 8 points measure, and for which villages, if the design is sound?

(b) For each fact, one line: does it threaten that reading, and under what name?

- (i) Each spring the river floods the fields on the inside bank only.
- (ii) Rainfall declines steadily from west to east across the whole area.
- (iii) In 1952 the river also became the border between two provinces, each running its own schools.
- (iv) After 1930 many better-off families left the inside bank and settled across the river.

**P2 (🟡)** *(Formal (a) · Exegetical (b).)* In **invented** Dosmara, let $D = 1$ inside a former colonial zone and $D = 0$ outside; near the edge, $D$ is as good as random. Being inside lowers road density $M$ by 4 km per 100 square km. Log consumption is

$$\ln Y = k - 0.10\,D + 0.02\,M + \text{noise},$$

with $k$ a constant.

(a) Find the total effect of $D$ on log consumption, and the share of it that runs through roads.

(b) A researcher regresses $\ln Y$ on $D$ and $M$, gets some coefficient on $D$, and calls it "the effect of the zone net of roads". When is that right? Now suppose local initiative, which nobody recorded, raises both road density and consumption. Is the coefficient on $D$ still $-0.10$, or does it move, and which way? Does the total effect in (a) change? Three sentences.

**P3 (🔴)** *(Exegetical (a) · Evaluative (b).)* Find the crux.

(a) Name the premise of Dell's argument that Conley and Kelly's trend check targets. Then, one sentence each: what does Dell's design claim, and what do Conley and Kelly say their result does and does not show?

(b) In 150 words or fewer: what evidence would move you, and in which direction?

<details>
<summary>Solutions</summary>

**P1** *(Exegetical, strict)*

**Must hit, strict (a):**

- The **total** effect of having been inside the forced-cotton zone, by every path together.

- For villages **near the river**, not for Cavendrel as a whole or for villages deep inside the zone.

**Must hit, strict (b):**

- (i) Yes: a **compound treatment**. The floods change at the same line, so soil and transport could produce the gap without the zone.

- (ii) No. A smooth trend cannot make a jump at the river, provided the comparison allows for it.

- (iii) Yes: a **compound treatment** again, and a serious one here, since the outcome is schooling and the provinces run the schools.

- (iv) Yes: **sorting**. The gap may reflect who lives on each bank and not what the zone did to those who stayed. If the zone caused the moves, they are one path of its effect on the *places*, but not evidence of harm to the *people* who were there.

**Wrong turns:** answering (a) with a channel ("the effect of poor schools"). Calling (ii) a confounder because rainfall matters for incomes: what counts is whether it *jumps*. Treating (iii) as a carrier: the provincial border was drawn along the river, and nothing says the zone put it there.

**Also accept:** in (ii), the warning that a smooth trend can be *mistaken* for a jump if the comparison ignores it, which is Kelly's worry.

**Model answer:** (a) The total effect today, by every path, of having been inside the zone, for villages near the river. (b) (i) Threat, compound treatment: floods change at the same line. (ii) No threat: it varies smoothly, so it cannot create a jump. (iii) Threat, compound treatment: school administration changes at the river too. (iv) Threat, sorting: the gap may be about who left; at best it is an effect on places, not on people.

---

**P2** *(Formal (a) · Exegetical (b))*

(a) *Setup.* $D$ reaches $\ln Y$ by two paths: directly, $-0.10$; and through roads, where $D$ changes $M$ by $-4$ and each unit of $M$ is worth $0.02$.

*Through roads:* $-4 \times 0.02 = -0.08$.

*Total:* $-0.10 - 0.08 = -0.18$, so consumption inside is $e^{-0.18} = 0.835$ of its level outside.

*Share through roads:* $0.08/0.18 = 0.444$, or 44 percent.

*Check:* substitute $M = m_0 - 4D$: $\ln Y = (k + 0.02\,m_0) - 0.18\,D$.

**Must hit, strict (a):**

- The two paths add: total $-0.18$.

- Share through roads 44 percent (as a share of the log effect).

**Must hit, strict (b):**

- It is right only if nothing unrecorded drives both roads and consumption once $D$ is given.

- With unrecorded initiative, the coefficient moves **toward zero** (less negative than $-0.10$).

- The total effect stays $-0.18$, because $D$ is still as good as random and nothing is being held equal that $D$ itself changed.

**Wrong turns:** saying that the total is also biased, since "a confounder is a confounder": initiative is unrelated to $D$. It confounds roads and consumption, not the zone and consumption. Saying the coefficient becomes more negative.

**Why it moves toward zero.** Compare an inside and an outside district with equal roads. The zone cost the inside one 4 km, so it must have made them up somehow, and more initiative is one likely way. That initiative also raises its consumption, which hides part of the zone's direct harm. *Illustration:* let initiative have variance 1 and add 2 km of road and 0.05 of log consumption per unit, and let other road variation have variance 4. Then each extra kilometre of road signals $2/(2^2 + 4) = 0.25$ units of initiative; making up 4 km signals one unit, worth $0.05$; and the coefficient on $D$ is $-0.10 + 0.05 = -0.05$. The researcher would credit roads with $0.13/0.18 = 72$ percent of the effect instead of 44. (This is [`econometrics` 3.3](../../econometrics/lessons/03-03-regression-anatomy-good-and-bad-controls.md)'s bad control twice over: a mediator, and also a common result of $D$ and initiative.)

**Model answer (b):** It is right only if, given $D$, nothing unrecorded drives both roads and consumption. With unrecorded initiative the coefficient moves toward zero, because an inside district with as many roads as an outside one probably has more initiative, and that props up its consumption. The total effect stays at $-0.18$, since initiative is unrelated to being inside the zone.

---

**P3** *(Exegetical (a) · Evaluative (b))*

**Must hit, strict (a):**

- The premise is P2, continuity: along her stretch of the line, nothing but the mita jumps.

- Dell: households just inside consume around 25 percent less today, and since only the mita jumps there, the gap is its long-run effect.

- Conley and Kelly: once a simple trend in longitude and latitude is added, the gap in that regression can no longer be told apart from a trend ($p$ rises from 0.001 to 0.321). It does **not** show that the mita had no effect.

**Must hit, any verdict (b):**

- Name at least one piece of evidence about P2 itself, such as independent outcomes at the same line, traits from before 1573, or placebo lines.

- Say which result would embarrass which side.

- Apply the same standard in both directions: say what would count *against* the view you lean to.

**Wrong turns:** "Kelly refuted Dell." "The 25 percent is the effect of land law": that is C2, and the trend check does not address it. Giving 28 or 30 percent as Dell's own headline. In (b), offering evidence about carriers, such as road maps, which leaves P2 untouched.

**Model answer (a):** The target is P2, that nothing but the mita jumps at the line. Dell claims that households just inside consume around 25 percent less because their districts were once subject to it. Conley and Kelly say that, with a simple spatial trend added, these data cannot distinguish that gap from a trend, which is not evidence that the effect is absent.

**Model answer (b), one of several:** I would look first at outcomes measured in many more districts than the 2001 survey reached, with a flexible trend included. A gap that still jumps at the line, and only there, would move me toward Dell; stunting is a start. Next, placebo lines: draw many lines of similar length through nearby districts where no mita boundary ran, and run the same regression. If the real line's gap is larger than nearly all of theirs, a trend is an unlikely source. If ordinary lines produce gaps as large, I would move toward Conley and Kelly, and say that the 25 percent is not established, though not that it is false. Finally, a trait from before 1573 that jumped at the line and could itself lower consumption would count against Dell, whatever later data showed.

</details>

## Flashback

**From Lesson [5.5](05-05-aid-as-unearned-revenue.md) (Aid as unearned revenue):** *(Formal (a) · Exegetical (b).)* Two donors each promise aid to the ruler of invented Trebizane if he publishes his army's payroll. He values aid at 0.6 a unit; publishing costs him 27. A unit of aid costs its donor 1 and is worth $w_R$ to it if he has published, $w_N$ if not. The large donor promises 80 ($w_R = 1.5$, $w_N = 1.2$), the small one 40 ($w_R = 1.2$, $w_N = 0.7$). He moves first; each donor sees his choice, then pays or withholds. All this is common knowledge.

(a) Find the subgame-perfect outcome and his payoff. What promise from the small donor, all else equal, would make him publish?

(b) An invented columnist: "The large donor was fooled. A donor who cared more about the poor would have got that payroll." Answer each sentence from the game, in 60 words or fewer.

<details>
<summary>Solution</summary>

(a) *Last movers first.* If he has not published, paying brings the large donor $0.2 \times 80 = 16$, so it pays, and the small one $-0.3 \times 40 = -12$, so it withholds. If he has, both gain by paying ($0.5 \times 80 = 40$ and $0.2 \times 40 = 8$).

*The ruler.* Publishing gives $0.6 \times 120 - 27 = 45$; not publishing gives $0.6 \times 80 = 48$. He does not publish, only the large donor pays, and he gets 48.

*The small donor's promise.* The large donor's 80 comes either way, so only the small donor's $A$ counts: $0.6A > 27$, that is, $A > 45$ (at 45 he is indifferent).

**Must hit, strict (a):**

- Not published, 48; $A > 45$. Only aid that would really be withheld weighs against the 27.

**Must hit, strict (b):**

- Not fooled: it foresees his choice and still gains 16 by paying.

- Caring more raises $w_N$ further above 1, so the threat is emptier still. What works is a decision-maker with $w_N' < 1 < w_R'$ ([delegation to a tougher agency](../reference.md#delegation-to-a-tougher-agency)).

**Wrong turns:** in (a), setting all 120 of promised aid (worth 72) against the 27. In (b), "any tougher donor would do": one with $w_R' < 1$ never pays, which leaves only the small donor's 24 to set against the 27.

**Model answer (b):** It was not fooled: it knew he would not publish, and paying still gained it 16. Caring more would raise $w_N$, already above 1, and make withholding less believable. The payroll needs a decision-maker who values aid at less than its cost when he has not published, and at more when he has.

</details>

## Connections

- **Backward:** [1.4](01-04-colonial-origins-and-the-argument-about-it.md) needed the colonial past to act through one path, [current institutions](../reference.md#current-vs-colonial-institutions), and its [exclusion restriction](../reference.md#exclusion-restriction) forbade the rest; a boundary estimate allows every path and so names none. The mita is a case of its [extractive institutions](../reference.md#extractive-and-inclusive-institutions), and of 1.5's [coerced labour](../reference.md#coerced-labour-as-an-extractive-institution).
- **Forward:** [6.2](06-02-the-slave-trade-trust-and-indirect-rule-separating-the-carriers.md) turns to designs that try to separate the carriers, [6.3](06-03-culture-or-institutions.md) sets culture against institutions, and [6.4](06-04-path-dependence-and-critical-junctures.md) models the self-reinforcing kind. [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md) asks why nobody undoes a bad inheritance.
- **Sideways:** [`empirical-political-economy`](../../empirical-political-economy/syllabus.md) [1.1](../../empirical-political-economy/lessons/01-01-what-an-empirical-political-economy-paper-claims.md) builds the habit used here, estimand first and mechanism second, and its [2.4](../../empirical-political-economy/lessons/02-04-reading-an-rd-study.md) reads such tables. [`comparative-politics` 2.3](../../comparative-politics/lessons/02-03-beyond-europe-tilly-in-africa-and-latin-america.md) tells the history of colonial [inherited borders](../../comparative-politics/reference.md#inherited-borders) without an estimate. Putnam's claim that civic life in Italy persisted for centuries ([`social-theory` 6.3](../../social-theory/lessons/06-03-social-capital-coleman-and-putnam.md)) is a persistence claim that names its carrier from the start.
