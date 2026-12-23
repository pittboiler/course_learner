# Institutions & Development · Lesson 5.6: The aid-effectiveness dispute

> ⏱ ~15 min · Module 5: Corruption, clientelism and unearned revenue · Builds on: [5.5](05-05-aid-as-unearned-revenue.md), [5.4](05-04-the-resource-curse-dispute.md), [1.4](01-04-colonial-origins-and-the-argument-about-it.md), [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md), [`econometrics` 3.8](../../econometrics/lessons/03-08-weak-instruments-and-late.md), [`history-of-debt` 5.5](../../history-of-debt/lessons/05-05-jubilee-2000-and-hipc.md) · Unlocks: [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md)

## Why this matters

Draw lots for who gets insecticide-treated bed nets in a malarial district, and fewer children die where the nets go. A 2018 Cochrane review pools five such trials and puts the fall in child deaths at 17 percent. Now compare whole countries that received much aid with countries that received little. For decades economists have struggled to show that the first group grew faster. In 1986 Paul Mosley called this the [micro-macro paradox](../reference.md#micro-macro-paradox). Is one of the two findings wrong? Not necessarily.

## The idea

Two kinds of study make two different comparisons. A [project evaluation](../reference.md#project-evaluation) compares people offered a programme with similar people who were not. A cross-country study compares economies that got more aid with economies that got less. The first sees one programme sharply and nothing else. The second sees the whole economy, but through the fog of why aid went where it did.

"Effective" is slippery too: better lives for participants, faster national growth and the donor's own aims are three different outcomes. [5.5](05-05-aid-as-unearned-revenue.md) asked what aid does to a government's incentives; here the question is what the evidence on results can bear. (The effects of the [2025 cuts](../reference.md#aid-cuts-2025) are too recent to judge.)

## The argument

Give every unit, a child or a country, two outcomes: one with aid, one without ([potential outcomes](../../econometrics/reference.md#potential-outcomes)). Compare the aided with the unaided, and as [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md) showed,

$$\text{observed gap} = \text{effect on the aided} + \text{selection bias},$$

where [selection bias](../../econometrics/reference.md#selection-bias) is the gap there would have been with no aid at all. A lottery makes it zero on average.

**P1.** A randomized trial identifies the average effect of one programme on the people offered it, or on the [compliers](../../econometrics/reference.md#complier) whom the offer moved to take it up. *[conceptual]* *In words:* the lottery vouches for this programme and these people. It is silent on [external validity](../reference.md#external-validity): whether the effect travels to another place, or to national scale.

**P2.** Many such trials find real gains for participants. *[empirical]* *In words:* some of what donors buy works for those who get it.

**P3.** Cross-country estimates of aid's effect on growth are small, conditional or fragile. *[empirical]* *In words:* the national signal is faint, and it moves with the data and the method.

**P4.** A cross-country comparison identifies aid's effect only if, given the controls, aid's allocation is unrelated to whatever else drives growth. *[identifying]* *In words:* the countries given more would otherwise have grown like the rest. But [donors do not draw lots](../reference.md#aid-allocation-is-not-random). Aid sent to countries in trouble looks worse than it is; aid sent to allies looks better or worse, depending on how the allies were doing. An instrument for aid needs [1.4](01-04-colonial-origins-and-the-argument-about-it.md)'s [exclusion restriction](../reference.md#exclusion-restriction).

**P5.** Project gains need not add up to national growth, since aid frees budgets and touches other sectors, and evaluated projects may not be typical. *[theoretical]* *In words:* the sum of good projects can be less than a better economy.

**∴ C.** [Both findings can be true](../reference.md#why-both-can-be-right), and neither alone settles whether *more* aid would raise growth. *In words:* they answer different questions.

Two [readings of the paradox](../reference.md#aid-effectiveness-dispute) accept all this and then part. The **measurement reading** leans on P4: a real national effect is there, hidden by noise, bad timing and selection. The **leakage reading** leans on P5: the gains are lost on the way, and better statistics will not bring them back. It denies that P4's problems could hide a large effect for decades. Mosley weighed both (data errors; switched government spending and side effects on the private sector) and found some evidence of the second kind in Kenya.

## The evidence

**[Burnside and Dollar](../reference.md#aid-policies-and-growth) (*American Economic Review*, 2000).** *Compared:* developing countries' growth, 1970–93, by aid received, quality of policy, and the two together. *Assumption:* given policy and controls, aid is unrelated to other causes of growth. (Where they instrument for aid, the assumption moves to the instruments.) *Finding:* aid raises growth where fiscal, monetary and trade policies are good and does little where they are poor, while policy barely affects who gets aid. Aid would therefore do more, they argue, if it were conditioned on good policy.

**[Easterly, Levine and Roodman](../reference.md#not-robust-to-more-data) (*AER*, 2004).** *Compared:* the same regression by the same method, on data rebuilt from the original sources with more countries and the years to 1997. *Finding:* the aid-times-policy result does not survive. Burnside and Dollar replied in the same issue, and their World Bank paper that March reports that in new data for the 1990s aid's effect does rise with the quality of institutions and policies. As of 2004, then, the conditional claim was contested, not established. Raghuram Rajan and Arvind Subramanian (*Review of Economics and Statistics*, 2008), correcting for where aid goes, then found little robust evidence of a link with growth in either direction, and none that better policy makes aid work better.

**[Clemens, Radelet, Bhavnani and Bazzi](../reference.md#timing-of-aid-effects) (*Economic Journal*, 2012).** *Compared:* the three most influential studies' own regressions, rerun with timing the authors think sensible and without instruments they think questionable. *Assumption:* whatever moved aid was not also about to move growth. *Finding:* increases in aid have on average been followed by increases in investment and growth. They think it most plausible that aid causes some growth: modest, varying greatly across recipients, and shrinking at high levels of aid.

**Why the two levels can part.** Four mechanisms, none visible to a project's evaluator:

- *[Fungibility](../reference.md#fungibility).* The government might have built the donor's clinic anyway. Then aid paid for whatever the freed money bought. (The same unseen counterfactual divides the sides on [debt relief](../../history-of-debt/reference.md#did-hipc-relief-raise-social-spending).)
- *Which projects get evaluated.* They are not a random sample of what aid buys ([`empirical-political-economy`](../../empirical-political-economy/syllabus.md) [6.4](../../empirical-political-economy/lessons/06-04-what-filtering-does-to-a-literature.md) takes up what publication filters out).
- *Aggregation.* A real gain can be too small, or too slow, to show in national growth.
- *Prices.* Large inflows can raise the real exchange rate and squeeze exporters. Comparing industries within countries, Rajan and Subramanian (*Journal of Development Economics*, 2011) report that aid slows the exportable ones.

**Easterly against Sachs.** This quarrel is over what to do.

*Jeffrey Sachs* (with co-authors, "Ending Africa's Poverty Trap", *Brookings Papers on Economic Activity*, 2004; "How Aid Can Work", *New York Review of Books*, December 2006) holds that the poorest are in a [poverty trap](../reference.md#poverty-trap): too poor to save, so too poor to grow, even when well governed. Cheap, proven technologies exist: better seed and fertilizer, bed nets, drugs, schools, clean water, roads. A [big push](../reference.md#big-push) that funds them together would lift productivity until people can earn and invest their own way out. His 2006 price for the poorest parts of Africa was about 75 billion dollars a year from all donors.

*William Easterly* (*The White Man's Burden*, 2006; "Reliving the 1950s", *Journal of Economic Growth*, 2006; a reply in the *New York Review*, January 2007) holds that poverty's roots are political: elites guarding their position, insecure property, a history of exploitation from outside. It is not a technical problem that experts can solve at a price. How to deliver nets, and get them used, is learned by trial and error, by people who answer for each step: "[Searchers](../reference.md#searchers-and-planners)", not "Planners". His tests of the trap reject zero growth among poor countries in most periods, tie long-run divergence to institutions more than to starting income, and find takeoffs rare and not associated with aid or investment.

*Where they agree:* both credit aid with some gains in health and education. *Where they split:* whether poverty is a trap that one planned push can break, whether outsiders can know the answers in advance, and who answers for failure.

**Which [channel](../reference.md#aid-modality)?** *Budget support* goes through the recipient's own budget: the government sets priorities and overheads are low, but the money is fully fungible, 5.5's [windfall](../reference.md#aid-windfall). *Projects* are easier to control and evaluate, but ring-fenced only as far as they are additional. This lesson does not choose.

**The crux.** For the paradox: are P4's problems big enough to hide a real national effect, or has the effect leaked away on P5's routes? For Easterly and Sachs: is there a trap, and can outsiders know the way out in advance?

**What would move it.** Budget-level evidence on how much aid is additional, beside well-timed macro estimates. If aid shown to be additional still leaves no trace in growth, that embarrasses the measurement reading; its defenders can reply that growth is noisy and slow. If well-timed estimates match what the projects imply, that embarrasses the leakage reading; its defenders can reply that Clemens and co-authors, who address timing, find only a modest effect.

Between Easterly and Sachs, one attempted test is the [Millennium Villages Project](../reference.md#millennium-villages-project), a package of Sachs's kind at ten African sites from 2005 to 2015. Its evaluation (*Lancet Global Health*, 2018; Sachs is a co-author) compares them with similar villages chosen afterwards, not by lot. It reports significant gains on 30 of 40 outcomes, largest in farming and health, but no significant effect on consumption poverty and a third of the targets met. One side can cite the gains, the other the rest. A lottery and a longer watch would tell more.

## What each study can see

```mermaid
flowchart LR
  W["Why aid went there<br/>(trouble, alliances)"] -.-> A["Aid"]
  W -.-> Y["National growth"]
  A ==>|project evaluation| G["Participants' gains"]
  G -->|aggregation| Y
  A -->|freed budget| O["Other spending"]
  O --> Y
  A -->|real exchange rate| X["Exporters"]
  X --> Y
```

A project evaluation measures the one thick arrow; a cross-country study measures every route from aid to growth at once, mixed with the dashed detour, which is not aid's effect.

## Worked examples

**Example 1 (clean): aid goes where things are bad.** Four invented economies. Aid adds one point of growth to each. Drought hits A and B, so aid goes there.

| Economy | Growth without aid | Growth with aid | Aided? |
|---|---|---|---|
| A | −1 | 0 | yes |
| B | 0 | 1 | yes |
| C | 3 | 4 | no |
| D | 2 | 3 | no |

The aided grow by $(0+1)/2 = 0.5$ on average and the unaided by $(3+2)/2 = 2.5$, so aid seems to *cost* two points. But the effect on the aided is $+1$, and the selection bias is $(-1+0)/2 - (3+2)/2 = -3$. Check: $1 - 3 = -2$.

Now pick two of the four by lot. Averaged over the six possible draws, the bias is zero. One draw can still mislead: the lot may fall on A and B. Trials cure that with thousands of children; countries are few, and get no lottery.

**Example 2 (hard): fifteen in the projects, four and a half in the economy.** A donor gives the government of Rhosgarth (invented) 100 for projects that each return 15 percent. The evaluations are right: the projects earn 15 a year. But the government would have funded 70 of the 100 itself, and it spends the freed 70 on consumption and rents. Only 30 is new investment, so aid adds $0.15 \times 30 = 4.5$ to national income: the project figure times the additional share, $0.3$ (one minus 5.5's [fungible share](../reference.md#fungible-share)).

**Where it stops.** Both numbers are right, and neither study can explain the other's. Suppose instead that every project was additional and exporters lost $10.5$: the national gain is again $15 - 10.5 = 4.5$. The totals cannot tell a freed budget from a squeezed exporter. That takes the government's own accounts, and a case for what it would have spent.

## Watch out

- **You might think a good trial shows that aid works, but actually** it shows that this programme worked for these people. Scale, transfer and the freed budget lie outside it.
- **You might think finding no robust effect on growth means finding that aid does nothing, but actually** it means the data could not show an effect either way.
- **You might think Easterly, Levine and Roodman showed that aid fails even under good policy, but actually** they showed that one result does not survive more data. That removes support for a claim without establishing the opposite.

## One-liner

> A project evaluation asks whether this programme helped these people and a growth regression asks whether aid enriched the country; both can be right, because gains can leak between the two and nobody hands out aid to countries by lot.

## Problems

**P1 (🟢)** *(Formal (a) · Exegetical (b).)* Five invented economies. A donor gives aid to its two strategic allies, V and W, and to nobody else. Aid adds half a point of growth to any economy that gets it.

| Economy | V | W | X | Y | Z |
|---|---|---|---|---|---|
| Growth without aid | 4 | 3 | 1 | 2 | 1.5 |

(a) Find the gap between the average growth of the aided and of the unaided, the effect on the aided, and the selection bias. Check that they add up.

(b) A colleague proposes "is an ally" as an instrument for aid. What two things must an instrument do, and which of them does this table show an alliance failing to do? 60 words or fewer.

**P2 (🟡)** *(Exegetical.)* Reconstruct Burnside and Dollar (2000). 150 words or fewer in all.

(a) Set out their case for conditioning aid on good policy as three or four numbered premises and a conclusion. Tag each premise *empirical* or *identifying*.

(b) What did Easterly, Levine and Roodman (2004) keep, what did they change, and which of your premises does their result undercut?

(c) Suppose every premise holds. What must donors be able to do for the recommendation to work, and which result of [5.5](05-05-aid-as-unearned-revenue.md) says it will be hard?

**P3 (🔴)** *(Formal (a) · Exegetical (b) · Evaluative (c).)* From an **invented** foundation memo by Pruddock:

> "In our randomized trial in Thorbaine, offering households free bed nets cut malaria by 0.12 episodes per child per year. So Sachs is right that enough money will end poverty anywhere, and a national push will deliver this result everywhere. Easterly's only objection is that aid never works."

The 0.12 is averaged over all children in households offered nets. Households with 60 percent of those children took them, and nobody in the comparison group had one.

(a) Assume the offer did nothing for households that declined it. Find the effect on children in the households that took nets. Then suppose a rollout gets a net over every child in Thorbaine, and that the trial's households are typical of the country. Find the average effect if children of the decliners would gain nothing from a net, and if they would gain as much as the takers' children.

(b) Correct the memo's account of Sachs and of Easterly. Two sentences on each at most.

(c) Does the trial support the national push? 100 words or fewer. Any verdict, if you say what the trial identifies, what it leaves unknown about the push, and what evidence would change your answer.

<details>
<summary>Solutions</summary>

**P1** *(Formal (a) · Exegetical (b))*

(a) With aid, V grows at 4.5 and W at 3.5, so the aided average is $(4.5+3.5)/2 = 4$. The unaided average is $(1+2+1.5)/3 = 1.5$. The gap is $4 - 1.5 = 2.5$.

The effect on the aided is $0.5$ for each, so $0.5$ on average.

The selection bias compares growth *without* aid: $(4+3)/2 - 1.5 = 3.5 - 1.5 = 2$.

Check: $0.5 + 2 = 2.5$.

**Must hit, strict (a):**

- The aided average uses growth *with* aid: the table gives growth without it.

- Selection bias compares the two groups on growth without aid.

- Gap 2.5, effect 0.5, bias 2, and the identity checked.

**Must hit, strict (b):**

- It must shift aid (relevance), and it must be connected to growth only through aid (the exclusion restriction, including independence from growth's other causes).

- Alliance passes the first here: every ally is aided and nobody else is. It fails the second: allies would have grown 2 points faster with no aid at all.

**Wrong turns:** (a) Reporting 3.5 for the aided, which leaves the aid out. Expecting a negative bias because Example 1's was negative: the sign depends on who gets aid. (b) Saying that the instrument is weak: here it predicts aid perfectly.

**Model answer (b):** It must move aid, and it must have no connection with growth except through aid. Alliance moves aid perfectly here. But the allies would have grown 2 points faster without any aid, so alliance is tied to growth by another route, and the estimate it gives is 2.5 again, five times the truth. (With real data the "without aid" row for V and W is never seen, so this has to be argued.)

---

**P2** *(Exegetical, strict)*

**Must hit, strict (a):**

- An empirical premise that aid goes with faster growth where fiscal, monetary and trade policies are good, and with little where they are poor.

- An identifying premise: given policy and the controls, or through the instruments, aid is unrelated to whatever else drives growth.

- An empirical premise that policy barely affects who gets aid now, which is why there is something to gain from reallocating it.

- The conclusion is about conditioning aid on policy, not about giving more or less of it.

**Must hit, strict (b):**

- Kept: the method and specification. Changed: the data, rebuilt with more countries and years, 1970–97.

- Undercut: the first premise, that aid's effect rises with policy. The others are not what the new data test.

**Must hit, strict (c):**

- Donors must hold back aid from governments with poor policy, and be expected to.

- [Conditionality's time inconsistency](../reference.md#conditionality-time-inconsistency): a donor who thinks aid helps the poor even under bad policy will pay anyway.

**Also accept:** a fourth premise that the pattern would survive the reallocation; it is needed, and it is a claim about [external validity](../reference.md#external-validity).

**Wrong turns:** (a) Leaving out the identifying premise, which turns a correlation into advice. (b) Saying that Easterly, Levine and Roodman showed aid to be useless under good policy, or that their comment closed the question: Burnside and Dollar replied. (c) "More money": the recommendation is about who gets it.

**Model answer:** (a) P1 *(empirical)*: across developing countries, 1970–93, aid went with faster growth where policy was good, and with little where it was poor. P2 *(identifying)*: given policy and controls, aid was unrelated to other causes of growth. P3 *(empirical)*: policy barely affects who gets aid. ∴ Aid would do more for growth if conditioned on good policy.

(b) They kept the method and rebuilt the data, adding countries and the years to 1997. The aid-times-policy result does not survive, which undercuts P1 without showing the opposite.

(c) They must be able to refuse governments with poor policy. 5.5's Result 3: a donor who values aid to the poor even without reform pays when the time comes, and recipients know it.

---

**P3** *(Formal (a) · Exegetical (b) · Evaluative (c))*

(a) The offer changed nothing for the 40 percent who declined, so the average is $0.6 \times e + 0.4 \times 0 = -0.12$, where $e$ is the effect on the takers' children:

$$e = \frac{-0.12}{0.6} = -0.20 \text{ episodes per child per year.}$$

National average, with a net over every child:

- if the decliners' children gain nothing: $0.6(-0.20) + 0.4(0) = -0.12$;
- if they gain as much as the takers' children: $0.6(-0.20) + 0.4(-0.20) = -0.20$.

**Must hit, strict (a):**

- Divide by take-up: $-0.20$ is the effect on compliers, and $-0.12$ the effect of the offer.

- The range $-0.12$ to $-0.20$ comes from people the trial never observed with a net.

**Must hit, strict (b):**

- Sachs: the claim is not that money suffices. It is that aid spent on specific, proven, low-cost technologies, together and at scale, can break a poverty trap, in the poorest places.

- Easterly: he does not say that aid never works; he grants progress in health and education and that some problems are fixable by aid. He objects to comprehensive plans by outsiders whom nobody holds to account, and he disputes the trap.

**Must hit, any verdict (c):**

- Say what the trial identifies: the effect of the offer, or of a net on takers, in these households.

- Name at least one thing it leaves unknown about the push: the decliners' children, delivery at national scale, or whether the government would have bought nets anyway.

- Say what evidence would change the answer.

- Keep the verdict to this programme: "aid works" and "aid fails" are both beyond the evidence.

**Also accept (c):** nets may protect neighbours as well, in which case a full rollout could do more than (a) allows.

**Wrong turns:** (a) Multiplying by 0.6 instead of dividing. (b) Swapping one caricature for another, such as "Easterly wants markets instead of nets". (c) Dismissing the trial because it cannot show growth: the push is about malaria. Reading fewer malaria episodes as proof that a poverty trap has been broken.

**Model answer (b):** Sachs argues that specific, proven and cheap technologies, delivered together and at scale, can break the trap that holds the poorest; the money is the means. Easterly grants that aid has helped health and education and can fix some specific problems. He denies that outside planners know the answers in advance, or that poverty is a trap one push can break.

**Model answer (c), one of several:** Yes, for malaria and with conditions. The trial shows that a net prevents about 0.2 episodes a year for a child whose household took one when offered. It says nothing about the children of decliners, or whether a ministry can deliver nets as carefully as a trial team, or whether Thorbaine would have bought them anyway. I would phase the rollout and compare districts reached early with districts reached late. If use falls away, or the health budget shrinks by what we give, my answer changes.

</details>

## Flashback

**From Lesson [5.4](05-04-the-resource-curse-dispute.md) (The resource-curse dispute):** *(Formal (a) · Exegetical (b).)* An invented study of autocracies in invented Sorrenvale and its neighbours (the same countries in both rows):

| | Years of autocracy | Ousted by rival autocrats | Became democracies |
|---|---|---|---|
| Little oil income | 400 | 24 | 12 |
| After a windfall | 500 | 10 | 15 |

Invented commentator A: "Oil regimes last longer, so oil keeps democracy out." B: "With oil, most endings bring democracy; without it, a third do. So oil brings democracy."

(a) For each row find the yearly chance of each ending, a regime's average life (one divided by the yearly chance that it ends) and the share of endings that bring democracy.

(b) In 80 words or fewer: correct A and B. At face value, does the table embarrass the claim that oil blocks democratization, or that it entrenches whichever autocrats control it? What must you assume to call the change oil's doing?

<details>
<summary>Solution</summary>

(a)

| | Ouster by rivals | Democracy | Any ending | Average life | Democratic share |
|---|---|---|---|---|---|
| Little oil | $24/400 = 0.06$ | $12/400 = 0.03$ | $0.09$ | $1/0.09 \approx 11.1$ years | $12/36 = 1/3$ |
| Windfall | $10/500 = 0.02$ | $15/500 = 0.03$ | $0.05$ | $1/0.05 = 20$ years | $15/25 = 0.6$ |

**Must hit, strict (b):**

- One fact answers both: the yearly chance of democracy is 3 percent in each row. Only ouster by rivals changed ([durability is not democratization](../reference.md#autocratic-durability-versus-democratization)).

- Embarrassed: the broad claim, that oil blocks democratization. The table fits the narrow one, that it entrenches the autocrats who control it.

- The assumption: nothing else that protects or topples regimes changed along with oil income. Comparing a country with itself removes only what does not change.

**Wrong turns:** comparing the counts, 15 against 12, without dividing by the years. Treating B's 60 percent as a chance per year. Carrying the answer over to real countries: these numbers are invented.

**Model answer (b):** Democracy's yearly chance is 3 percent in both rows. A is wrong because oil regimes last longer only by losing less often to rivals. B is wrong because the democratic share rises only as those ousters disappear from the total. At face value the table embarrasses the broad claim, that oil blocks democratization, and fits the narrow one. To credit oil, assume that nothing else affecting regimes' survival changed with the windfalls.

</details>

## Connections

- **Backward:** [5.5](05-05-aid-as-unearned-revenue.md) supplied the fungible share that opens the gap in Example 2, and the donor who cannot bring itself to withhold. [5.4](05-04-the-resource-curse-dispute.md) asked the same question of oil: what does the comparison hold fixed? The exclusion restriction is [1.4](01-04-colonial-origins-and-the-argument-about-it.md)'s.
- **Forward:** Module 5's boss problem sends you to advise a donor. [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md) returns to Easterly's diagnosis, that elites guard their position, and models why a reform that would raise income gets blocked.
- **Sideways:** the decomposition and the compliers are [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md) and [3.8](../../econometrics/lessons/03-08-weak-instruments-and-late.md); field experiments (there on turnout) and replication are [`empirical-political-economy`](../../empirical-political-economy/syllabus.md) [4.1](../../empirical-political-economy/lessons/04-01-turnout-field-experiments.md) and [6.5](../../empirical-political-economy/lessons/06-05-the-replication-and-pre-registration-turn.md). [`history-of-debt` 5.5](../../history-of-debt/lessons/05-05-jubilee-2000-and-hipc.md) meets the additionality question in debt relief. Whether aid is *owed* is not argued here: see the [duty of assistance](../../political-philosophy/reference.md#duty-of-assistance) in [`political-philosophy` 6.1](../../political-philosophy/lessons/06-01-global-justice-cosmopolitans-and-statists.md), and [aid and subsidiarity](../../catholic-social-teaching/reference.md#aid-and-subsidiarity) in [`catholic-social-teaching` 6.2](../../catholic-social-teaching/lessons/06-02-integral-human-development-and-the-international-order.md).
