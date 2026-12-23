# Empirical Political Economy · Lesson 5.1: Measuring corruption

> ⏱ ~15 min · Module 5: Corruption, institutions and economic shocks · Builds on: [1.3](01-03-measurement-before-identification.md), [4.6](04-06-measuring-what-nobody-admits.md), [`institutions-and-development` 5.1](../../institutions-and-development/lessons/05-01-corruption-as-an-equilibrium.md), [`comparative-politics` 2.1](../../comparative-politics/lessons/02-01-what-a-state-is-and-state-capacity.md) · Unlocks: [5.2](05-02-audits-transparency-and-electoral-punishment.md), [5.3](05-03-settler-mortality-as-an-estimation-problem.md)

## Why this matters

In several hundred Indonesian villages that had just built a road with public money, engineers dug holes in it and priced what they found. On average, roughly a fifth of the spending on the books was not in the road. Asked about the same road, 64 percent of villagers said corruption was not likely at all. Comparisons of corruption across countries rest mostly on the second kind of evidence, opinion. What can it support?

## The idea

Nobody counts corrupt acts: the people who know about them have reason to hide them. So every measure watches something nearby: expert opinion, missing money, what people say they paid, whom the courts convict. None hits the target, so the useful question is **what its error goes with**. An error that goes with nothing blurs or shrinks an estimate. An error that goes with income, or with how hard anyone looked, can invent a finding.

[`institutions-and-development` 5.1](../../institutions-and-development/lessons/05-01-corruption-as-an-equilibrium.md) explained why corruption persists and named the main measures; [1.3](01-03-measurement-before-identification.md) set out what error does to an estimate.

## The measure

**Target.** `institutions-and-development` meant one thing by corruption, an official selling a government good for a bribe. Here we need the wider sense, public office used for private gain, which adds embezzlement and grants that never arrive. Then choose: *amount or prevalence* (shillings lost, or officials involved), and *level or change*. A measure of one is not a measure of the others ([construct validity](../reference.md#construct-validity)).

**Instrument.** [The purpose picks among four](../reference.md#choosing-a-corruption-measure).

| Measure | Built from | Its error goes with | Good for |
|---|---|---|---|
| [perception index](../reference.md#perception-index) | expert and business opinion, averaged | whatever else shapes opinion: income, growth, scandals, press freedom | what decision-makers believe; broad comparisons, allowing for its margins |
| [missing expenditure](../reference.md#missing-expenditure), [expenditure tracking](../reference.md#expenditure-tracking-survey) | the books against an independent count | the benchmark: engineers' prices, normal losses, lost receipts | one programme, in money; differences between groups |
| [surveys of bribes paid](../reference.md#bribe-surveys) | people who paid | silence ([4.6](04-06-measuring-what-nobody-admits.md)); those who gave up are not asked | petty corruption, the price of a bribe |
| [convictions](../reference.md#convictions-as-enforcement) | courts | how hard anyone looked | enforcement |

*An index.* Transparency International's for 2025 (published 10 February 2026) scores 182 countries from 0 (highly corrupt) to 100 (very clean), averaging at least three of 13 sources. It reports how the public sector *looks* to experts and businesspeople. Each score has a 90 percent interval: Mexico, 27 (24.6 to 29.4), and Nigeria, 26 (23.6 to 28.4), hold different ranks and overlapping intervals. A rank also moves when *other* countries are added, dropped or rescored, so the producers point readers to the score.

*Missing expenditure.* Benjamin Olken's engineers took core samples to estimate each road's rock, sand and gravel, priced them at local suppliers, added wages, and set the total against the village's accounts. *Tracking* follows one grant from the treasury to the school door and records what arrives.

**Error model.** Let $C$ be true corruption, $G$ something else that judges notice, such as business activity, and $e$ noise. The index is $P = C + hG + e$, where higher means *more* corrupt (the published scale runs the other way). The number $h$ is the [halo](../reference.md#halo-in-a-perception): how much of $G$ leaks into the score. Take $C$, $G$ and $e$ to be unrelated, with variances $V_C$, $V_G$ and $V_e$. For the other three measures, the table's third column says what plays the part of $G$.

**Result.** Suppose the truth is $Y=\beta C+\gamma G+u$, with $u$ unrelated to the other three. In a large sample, regressing $Y$ on the index alone gives the slope

$$\frac{\beta V_C+h\,\gamma\,V_G}{V_C+h^2V_G+V_e}.$$

*In words:* the noise and the halo in the denominator shrink the answer; the halo in the numerator adds a piece that has nothing to do with corruption. (That piece is the omitted-variable bias of [`econometrics` 3.4](../../econometrics/lessons/03-04-omitted-variable-bias.md), with $G$ omitted.)

With $h=0$ this is [classical error](../../econometrics/reference.md#classical-measurement-error), and the slope only shrinks. With a halo it can shrink, grow or change sign, and if corruption does nothing at all ($\beta=0$) it takes the sign of $h\gamma$. Attenuation is the *optimistic* case. Holding $G$ fixed removes the halo and leaves $\beta V_C/(V_C+V_e)$, if you know what $G$ is and [measure it well](../reference.md#reliability-of-a-control). And if what the judges notice is the outcome itself, the leak [follows $Y$ by construction](../reference.md#error-that-moves-with-the-outcome).

**Result.** For missing expenditure the outcome is $\log(\text{reported cost})-\log(\text{engineers' estimate})$. If true costs are $k$ times the engineers' figure on every project, every gap is too large by $\log k$. The *level* is wrong, and the *difference* between two groups of projects is untouched. *In words:* trust the comparison before the level. (Olken says so of his own figures, whose level depends on normal building losses; he built four test roads to estimate those.) A pricing error that differs between the groups breaks this. The measure also counts waste as theft, and misses a kickback paid out of an honest price.

**Result.** If only the guilty are convicted, convictions per official equal the share who are corrupt times the share of the corrupt who are caught. *In words:* a rise can mean more corruption, more enforcement, or both. This is where [state capacity](../../comparative-politics/reference.md#state-capacity) becomes a [confounder](../reference.md#capacity-as-a-confounder). A weak state may leak more *and* catch less, so its court records look clean. If capacity also helps growth, an index that tracks capacity will go with growth whatever bribes do.

**Validation.** Check a measure against something counted another way in the same places, as Olken did.

## The evidence

**Villagers against engineers.** Olken ("Corruption Perceptions vs. Corruption Reality", *Journal of Public Economics*, 2009) [checks opinion against measurement](../reference.md#perceptions-against-measured-spending). *Compared:* what 3,691 villagers said about corruption in their village's road with the spending missing from that road (477 villages, mean log gap 0.237). *Assumption:* the engineers' figure is the better yardstick. *Estimate:* a log gap larger by 1 goes with a probability 0.109 (0.042) higher of answering anything but "none", refusals included (3,226 respondents, errors clustered by subdistrict; our 95 percent interval 0.027 to 0.191). The signal is real but faint: by his reckoning, a tenth more missing than average raises the probability by 0.3 of a percentage point, from 36 percent. Villagers notice inflated prices but not inflated quantities, and quantities are where most of the money was hidden.

The error also goes with something. From a village with no ethnic mix to the most mixed one, perceived corruption is higher by 0.65 to 1 standard deviation and missing spending *lower* by 0.73: the two measures give opposite signs. (He suggests that mixed villages trust less, so watch more, so lose less.)

*Critique.* Villagers are not the experts behind country indices, and a noisy yardstick would weaken any link. *Reply.* He checked the second point, using one half of each road's samples as an instrument for the other half: 0.109 becomes only 0.128 (0.044). The first point stays open.

**Uganda's school grants.** Ritva Reinikka and Jakob Svensson ("The Power of Information", World Bank working paper 3239, 2004; published 2011). *Compared:* one per-pupil grant (not the whole education budget), as owed to each school and as received. The average school got 23.9 percent in 1995 (229 schools; the median got nothing) and 81.8 percent in 2001 (217). (The 13 percent in `institutions-and-development` averages 1991–95.) In between, the government began publishing the transfers in newspapers. Schools with access to a newspaper gained 59.2 points, schools without 45.4: a difference of 13.8 (7.13), our 95 percent interval −0.2 to 27.8. *Assumption:* without the campaign, both groups would have gained alike. Before it, from 1991 to 1995, their gains differed by −5.48 (6.61).

*Critique.* Paul Hubbard (Center for Global Development, 2007) points out that free primary schooling, donor conditions, audits and fiscal reform came in the same years, and that the grant grew at least fourfold. On his figures, schools were owed about 8 billion shillings in 1995 and 38.9 billion in 2001, so about 6 billion went missing and then about 7: a fall of 12 percent after inflation. *Reply.* Whatever hit all schools alike is subtracted with the 45.4, and Hubbard accepts that information played a part. So [the share missing collapsed while the amount hardly moved](../reference.md#share-and-amount-missing). Both are true, of different targets.

**Across countries.** Reported experience of bribery predicts perception indices only weakly, and richer, more democratic countries look cleaner than experience alone would predict (Donchev and Ujhelyi, *Economics and Politics*, 2014). With income held fixed, most traits that predict perceived corruption do not predict reported bribery (Treisman's review, 2007). The World Bank indicators' builders (Kaufmann, Kraay and Mastruzzi, 2010) hold that comparisons remain meaningful even once the published margins are allowed for.

**The crux.** Is the part of a perception index that experience of bribery does not explain a bias, or information about large-scale corruption that ordinary people never meet?

**What would move it.** Expert scores collected blind to income and growth: if the unexplained part vanished, that would embarrass the indices' defenders, who could answer that blind scorers know less. Indices checked against audited losses in many countries: if the unexplained part tracked them, that would embarrass the critics, who could answer that somebody chose what to audit.

## Picture

![The slope on a perception index, plotted against the size of the halo, starts below zero but above the true value of minus 0.5, crosses zero at a halo of 0.5 and is positive beyond it](assets/05-01-fig1.svg)

One truth, $\beta=-0.5$, seen through judges who notice business activity more and more: the slope shrinks, vanishes, then reverses (Example 2's numbers).

## Worked examples

**Example 1 (clean): six roads.** Moskerane (invented) builds six roads and tells three, drawn by lot, that auditors will come. Costs are in thousands.

| Road | Reported | Engineers' estimate | Log gap | Missing, percent of reported |
|---|---|---|---|---|
| 1, no audit | 60 | 45 | 0.288 | 25 |
| 2, no audit | 90 | 60 | 0.405 | 33 |
| 3, no audit | 48 | 36 | 0.288 | 25 |
| 4, audit | 50 | 45 | 0.105 | 10 |
| 5, audit | 66 | 60 | 0.095 | 9 |
| 6, audit | 80 | 64 | 0.223 | 20 |

Road 1's log gap is $\log(60/45)=0.288$. It lies between the 15 missing as a share of the bill (25 percent) and as a share of the road (33 percent). The means are **0.327** without an audit and **0.141** with one, a difference of **−0.186**.

*Costs wrong everywhere.* Suppose everything really costs 10 percent more than the engineers assumed. Each gap falls by $\log 1.1=0.095$. The means become 0.232 and 0.046, and the difference is still −0.186.

*Costs wrong in one group.* Suppose only the unaudited roads are remote, and only there does building cost 10 percent more than assumed. The difference shrinks to −0.090: half the "effect" was a pricing error. (A lottery over many roads makes that unlikely. Six roads carry no statistical weight; this is arithmetic.)

**Example 2 (hard): an index that reverses the answer.** In Colundra's provinces (invented) corruption lowers investment, $\beta=-0.5$. Business activity raises it, $\gamma=1$. The two are unrelated and each has variance 1. Judges hear of bribes where there are firms to pay them, so $h=0.8$, with noise $V_e=0.36$. The slope on the index is

$$\frac{-0.5+0.8\times 1}{1+0.64+0.36}=\frac{0.3}{2}=+0.15 .$$

Corruption appears to *help* investment. With the same noise and no halo the slope would be $-0.5/1.36=-0.37$. Holding business activity fixed returns that same number: the right sign, still shrunk. If corruption did nothing at all, the index would show $0.8/2=+0.40$.

The index's correlation with true corruption is 0.71. That is no defence: what matters is what the rest of it goes with. (A simulation of 600,000 provinces returns 0.149, and −0.368 with activity held fixed.)

## Watch out

- You might think measurement error makes an estimate conservative, **but actually** that needs an error unrelated to everything else in the equation. A halo can inflate or reverse.
- You might think Olken showed that perceptions are worthless, **but actually** the link is positive. It is small, and answers also vary with education and gender.

## One-liner

> Before using a corruption measure, ask what its error goes with: noise shrinks an estimate, a halo can reverse it, and convictions count the catching as well as the crime.

## Problems

**P1 (🟢)** *(Exegetical.)* The auditor of Moskerane (invented) can pay for one measure per question. For each, choose from the table's four rows and name one thing your choice cannot show. One line each.

(i) Did a new rule reduce theft from the money for school meals?

(ii) Do foreign lenders think Moskerane's officials are honest?

(iii) What does a shop pay, on the side, to get a licence?

(iv) Is the new prosecution office doing anything?

**P2 (🟡)** *(Formal (a), (b) · Exegetical (c).)* In Colundra (invented) 4 percent of officials are corrupt, and 5 percent of the corrupt are convicted in a year. The next year an anticorruption office opens: 3 percent of officials are corrupt, and 15 percent of those are convicted. Nobody innocent is convicted.

(a) Compute convictions per 10,000 officials in each year. By what percentage does each of the two rates, conviction and corruption, change?

(b) An outsider sees only the two conviction rates, and knows that 4 percent were corrupt in the first year. What share of the corrupt must have been caught in the second year for "corruption did not change" to be true?

(c) A newspaper ranks Colundra's provinces by convictions per official and calls the province with fewest the cleanest. In North 2 percent of officials are corrupt and 20 percent of those are caught; in South, 6 percent and 4 percent. What does the ranking say, and which variable from [`comparative-politics` 2.1](../../comparative-politics/lessons/02-01-what-a-state-is-and-state-capacity.md) is hiding in it? 60 words or fewer.

**P3 (🔴)** *(Formal (a), (b) · Exegetical (c).)* Across Moskerane's districts, school completion is $Y=\beta C+\gamma G+u$, where $C$ is true corruption and $G$ is district income, unrelated to $C$ and to $u$. Experts see richer districts as cleaner, so their index of corruption is $P=C-0.5G+e$, with $e$ unrelated to everything else. The variances are $V_C=V_G=4$ and $V_e=1$; $\beta=-0.2$ and $\gamma=0.5$. The slope of $Y$ on $P$ alone is

$$\frac{\beta V_C+h\,\gamma\,V_G}{V_C+h^2V_G+V_e}.$$

(a) Compute it. Then compute it for an index with the same noise and no halo.

(b) What slope would the experts' index show if corruption had no effect at all?

(c) A minister's adviser (invented) proposes: "One expert errs, but many experts' errors cancel. Average the scores of thousands, and the slope will come close to the true $-0.2$." Each of them scores districts as $P$ does, with an independent $e$ of their own. Is the adviser right? What else must be done with the averaged score? 60 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Exegetical, strict)*

(i) Missing expenditure, or tracking the money to the kitchens, before and after the rule or with and without it. It covers one programme only, and waste looks like theft.

(ii) A perception index. It records beliefs, not acts.

(iii) A survey of payments, asked under cover. Shops that gave up on a licence are not in it.

(iv) Convictions, read beside the number of cases opened. They say nothing about how much corruption there is.

**Must hit, strict:**

- Each choice fits its purpose: money in one programme, beliefs, a price, enforcement.

- Each limit belongs to the measure chosen, and says what its error goes with or whom it leaves out.

**Accept:** a different choice with a reason that fits the purpose, such as a survey of cooks and head teachers for (i). As limits: engineers' or caterers' price errors for (i); respondents who will not admit a payment for (iii).

**Wrong turns:** a perception index for (i): one programme does not move an opinion about a whole country. Convictions for (i) or (iii): they rise when prosecutors work harder. Answering (ii) with an audit: lenders act on what they believe, so here the belief *is* the target.

---

**P2** *(Formal (a), (b) · Exegetical (c))*

(a) First year: $0.04\times 0.05=0.0020$, or 20 per 10,000. Second year: $0.03\times 0.15=0.0045$, or 45 per 10,000. Convictions rise by $45/20-1=125$ percent, while corruption falls by $1-3/4=25$ percent.

(b) With 4 percent still corrupt, $0.04\times x=0.0045$, so $x=0.1125$, or 11.25 percent.

**Must hit, strict (a), (b):**

- 20 and 45; up 125 percent, down 25 percent.

- 11.25 percent, found by holding the corrupt share at 4 percent.

**Must hit, strict (c):**

- The ranking puts South (24 per 10,000) ahead of North (40), although North has a third of South's corruption.

- The hidden variable is state capacity: here, the reach of the courts and the police.

**Accept:** "administrative" or "coercive" capacity, or "enforcement capacity" if tied to the state's ability to find and try offenders.

**Wrong turns:** reading 11.25 percent as an estimate of what happened: it is what would have to be true. Concluding that convictions are useless: they measure enforcement, and in (a) they show the office at work.

**Model answer (c):** North shows 40 convictions per 10,000 officials and South 24, so the paper calls South the cleaner province. South has three times North's share of corrupt officials. It catches fewer of them because its courts and police reach less far. That is state capacity, and it makes the more corrupt province look clean.

---

**P3** *(Formal (a), (b) · Exegetical (c))*

(a) Here $h=-0.5$. The numerator is $(-0.2)(4)+(-0.5)(0.5)(4)=-0.8-1=-1.8$. The denominator is $4+0.25\times 4+1=6$. The slope is $-1.8/6=-0.30$.

With no halo, $h=0$: $-0.8/(4+1)=-0.16$.

(b) With $\beta=0$ only the halo is left: $-1/6\approx-0.17$.

**Must hit, strict (a), (b):**

- $h$ enters with its sign, $-0.5$, and squared in the denominator.

- $-0.30$, $-0.16$ and $-1/6$.

**Must hit, strict (c):**

- No. Averaging cancels what differs between experts, $e$. All of them see richer districts as cleaner, so $-0.5G$ stays.

- The slope moves *away* from $-0.2$: the noise had been shrinking income's piece along with corruption's.

- The repair is to hold income fixed as well.

**Accept:** in (c), the numbers instead of the second point: with $V_e=0$ the slope is $-1.8/5=-0.36$, further out than $-0.30$. As the repair, experts who score without knowing which districts are rich. Extra credit for seeing that it takes both steps: with income held fixed, one noisy score gives $-0.16$ and the average gives $-0.2$.

**Wrong turns:** "less noise, so less error": that holds when noise is the only error. "The average is useless": with income held fixed it is the better score. In (b), reading the sign of $-0.30$ as evidence of an effect: the sign would be the same with none.

**Model answer (c):** No. Averaging cancels each expert's own noise, but all of them mark rich districts as clean, so income's effect on schooling stays in the score. With no noise left to dilute it, the slope steepens to $-0.36$, further from $-0.2$. The adviser must also hold income fixed; then the averaged score gives $-0.2$.

</details>

## Flashback

**From Lesson [4.6](04-06-measuring-what-nobody-admits.md) (Measuring what nobody admits):** *(Formal (a), (b) · Exegetical (c).)* In **invented** Appermond, 1,800 council clerks each roll a die that only they can see. On 1 to 4 they judge the statement "I have signed in for a day I did not work"; on 5 or 6, "I have never done so". Each says only "true" or "false", and 42 percent say "true".

(a) If everyone obeys the die and is truthful, what share have done it, and with what standard error?

(b) Suppose instead that one clerk in ten, guilty and innocent alike, ignored the die and said "false". What share have done it then? Would asking more clerks have repaired the answer in (a)?

(c) The clerks' union wants a coin: heads the first statement, tails the second. In 4.6 a coin worked, with heads for "say yes" and tails for "answer truthfully". What would the council learn here, and why the difference? 50 words or fewer.

<details>
<summary>Solution</summary>

(a) Let $s$ be the share who have done it. They say "true" on 1 to 4, the others on 5 or 6:

$$\hat\lambda=\tfrac23 s+\tfrac13(1-s)=\tfrac13+\tfrac13 s,\qquad \hat s=3(0.42)-1=0.26 .$$

*Standard error:* any error in $\hat\lambda$ is tripled, so $3\sqrt{0.42\times0.58/1800}=0.035$.

(b) The nine in ten who obeyed gave all the "trues", so $0.42/0.90=0.467$ of them said "true", and $s=3(0.467)-1=0.40$.

More clerks would shrink the 3.5 points of noise. The 14 points of bias would stay.

**Must hit, strict (a), (b):**

- Two routes to "true": 26 percent (3.5 points).

- 40 percent; a larger sample does not cure a bias.

**Must hit, strict (c):**

- Nothing: half say "true" whatever the truth.

- In 4.6 heads drew the same "yes" from everyone, so the share of yeses, $\tfrac12+\tfrac12 s$, still moved with $s$.

**Accept:** in (c), "a cover that hides each person completely hides the average too".

**Wrong turns:** in (a), 4.6's [formula](../reference.md#randomized-response) with $p=\tfrac23$ and $r=\tfrac13$, which gives 0.13: a 5 or 6 is no order to say "true", because the guilty say "false" there. In (b), adding ten points to the 26.

**Model answer (c):** Nothing. The guilty say "true" on heads and the innocent on tails, so about half say "true" however many are guilty. In 4.6 heads drew a "yes" from everyone, guilty or not. Only tails depended on the truth, so more guilt still meant more yeses.

</details>

## Connections

- **Backward:** [1.3](01-03-measurement-before-identification.md) showed what an error does when it follows the outcome; this lesson adds one that follows something else judges can see. [4.6](04-06-measuring-what-nobody-admits.md) supplies the covered questions ([social desirability](../reference.md#social-desirability-bias)) that a survey of bribes needs. Corruption as a price and an equilibrium is [`institutions-and-development` 5.1](../../institutions-and-development/lessons/05-01-corruption-as-an-equilibrium.md)'s, with its cards on [perception indices](../../institutions-and-development/reference.md#perception-index) and [audit-based measures](../../institutions-and-development/reference.md#audit-based-measure).
- **Forward:** [5.2](05-02-audits-transparency-and-electoral-punishment.md) uses missing expenditure as an *outcome*: roads and town halls [audited by lot](../reference.md#audit-lottery-design), and what voters do with the findings. [5.3](05-03-settler-mortality-as-an-estimation-problem.md) instruments for an expert rating, protection against expropriation. An instrument cures noise; it cures a halo only if it is unrelated to whatever else the raters noticed. [6.1](06-01-text-as-data-from-documents-to-a-validated-label.md) meets the same problem in a classifier's labels.
- **Sideways:** [`comparative-politics` 4.8](../../comparative-politics/lessons/04-08-explaining-and-measuring-backsliding.md) has the same quarrel over [experts' ratings and countable events](../../comparative-politics/reference.md#expert-coded-vs-event-based-measures), and its [latent capacity index](../../comparative-politics/reference.md#latent-capacity-index) averages many proxies, which removes noise but not a halo they share. The halo term is the bias of [`econometrics` 3.4](../../econometrics/lessons/03-04-omitted-variable-bias.md) under another name.
