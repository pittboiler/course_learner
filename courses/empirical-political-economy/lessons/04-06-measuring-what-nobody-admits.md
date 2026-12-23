# Empirical Political Economy · Lesson 4.6: Measuring what nobody admits

> ⏱ ~15 min · Module 4: Voters, campaigns and persuasion · Builds on: [1.3](01-03-measurement-before-identification.md), [4.2](04-02-sizing-and-clustering-an-experiment.md), [`institutions-and-development` 5.2](../../institutions-and-development/lessons/05-02-clientelism-and-vote-buying.md) · Unlocks: [4.7](04-07-vote-buying-in-the-field.md), [5.1](05-01-measuring-corruption.md)

## Why this matters

After Nicaragua's 2008 municipal elections, 2 percent of registered voters told a survey that they had been offered a gift or service for their vote. When the question was hidden inside a list, the answer was 24 percent (Ezequiel Gonzalez-Ocantos and coauthors, *American Journal of Political Science*, 2012; known here from the abstract). Which number is the measurement?

## The idea

People hide what might shame them or get them into trouble, so a survey about secrets counts confessions. The way out is to let a person answer truthfully without anyone learning what she said about the secret. Bury it among harmless items and ask only for a count, or let a coin that only she sees decide whether she answers at all. No single reply gives anyone away. The *average* still carries the secret, because we know how much cover we added and can subtract it.

Cover is noise, and noise has to be paid for in respondents. So ask three things of each method: what it recovers, what it assumes, what it costs. The vote-buying [exchange](../../institutions-and-development/reference.md#clientelist-exchange) itself is [`institutions-and-development` 5.2](../../institutions-and-development/lessons/05-02-clientelism-and-vote-buying.md)'s subject. Here we only count it.

## The measure

**Target.** A prevalence $s$: the share of a population of whom something is true. Fix the verb first. Being *offered* money, *taking* it and *voting* for it are three targets, and being paid just to [turn out](../../institutions-and-development/reference.md#vote-buying-and-turnout-buying) is a fourth.

**Instrument.** Four are in use:

- a *direct question*;
- a [list experiment](../reference.md#list-experiment): a random half counts how many of $J$ harmless items are true of them, the other half counts the same items plus the sensitive one, and nobody says which;
- [randomized response](../reference.md#randomized-response): a private coin or die tells the respondent whether to answer truthfully or give a set reply;
- an [endorsement experiment](../reference.md#endorsement-experiment), which never mentions the secret (below).

**Error model.** The direct question suffers from [social-desirability bias](../reference.md#social-desirability-bias). Of the people concerned a share $\ell$ deny it, while hardly anyone confesses falsely, so it reports $s(1-\ell)$. In the terms of [1.3](01-03-measurement-before-identification.md)'s [two error rates](../reference.md#misclassified-binary-variable), $e_1=\ell$ and $e_0\approx 0$. This is not [classical error](../../econometrics/reference.md#classical-measurement-error): it runs one way, and more interviews only make the wrong number more precise. Others refuse to answer.

**Result.** *The list.* Write $\bar Y$ for a group's mean count, $V$ for its variance and $n$ for its size. Then

$$\hat s=\bar Y_{\text{long}}-\bar Y_{\text{short}},\qquad \text{s.e.}=\sqrt{\frac{V_{\text{long}}}{n_{\text{long}}}+\frac{V_{\text{short}}}{n_{\text{short}}}} .$$

*In words:* the groups were made alike by lot, so the longer list can average more only because of the people for whom the extra item is true.

This takes random assignment and two assumptions more (Graeme Blair and Kosuke Imai, *Political Analysis*, 2012; an ancestor is D. Raghavarao and W. T. Federer's block totals, 1979):

- *No [list design effect](../reference.md#list-design-effect).* Adding the item does not change how the harmless ones are answered. (No relation to [4.2](04-02-sizing-and-clustering-an-experiment.md)'s [design effect](../reference.md#design-effect-applied), which is about clusters.)
- *No lies inside the list.* These are likeliest at [the two ends](../reference.md#floor-and-ceiling-effects). If no harmless item is true of her, "one" may feel like a confession, and she says "none": a **floor** effect. If all of them are, the full count *is* a confession, and she says one fewer: a **ceiling** effect. Both push $\hat s$ down.

**Result.** *Randomized response.* The device says "answer truthfully" with probability $p$, "say yes, whatever the truth" with probability $r$, and otherwise "say no". If a share $\hat\lambda$ of $n$ people say yes,

$$\hat s=\frac{\hat\lambda-r}{p},\qquad \text{s.e.}=\frac1p\sqrt{\frac{\hat\lambda(1-\hat\lambda)}{n}} .$$

*In words:* take away the yeses the device ordered, then scale up for those who never got to speak for themselves. It assumes that people obey the device. ($p$ is no p-value here, and $\lambda$ is not 1.3's reliability. Stanley Warner's original, in 1965, randomized which of two opposite questions was answered.)

*Endorsement experiments* aim at another target. Everyone rates a policy; a random half first hears that some group backs it. The difference measures *support* for the group, on a rating scale. It does not count how many people did something, and turning it into a share takes a statistical model (Will Bullock, Imai and Jacob Shapiro, 2011).

**[The price](../reference.md#price-of-indirect-questions).** With $N$ people split evenly, a list has variance $2(V_{\text{long}}+V_{\text{short}})/N$; a direct question has at most $1/(4N)$. For a typical list and a trait held by half the population, the ratio is about 14 (Blair, Coppock and Moor, below). So judge by total error, $\sqrt{\text{bias}^2+\text{variance}}$. The direct question is precise about the wrong number, the list vague about the right one, and in a small survey the wrong number can be closer.

**When the two disagree.** A list figure *above* the direct one is evidence of concealment, if the gap is large for its standard error and the list passes the test below. A list figure *close to* it is weak evidence of honesty, since lists leave bias behind too. A list figure *below* it, for something people hide, points at the list, or at noise. Report both.

**Validation.** Now and then the truth is on record. Otherwise test the list from inside, for [impossible counts](../reference.md#impossible-counts-test). One more item raises a person's count by 0 or 1. So "at most $y$" cannot be commoner on the long list than on the short one, nor rarer than "at most $y-1$" on the short one. A breach too large for chance means a list design effect. A pass proves little: small samples hide breaches, and so do shifts that cancel.

## The evidence

**A vote whose total is known.** Bryn Rosenfeld, Imai and Shapiro (*American Journal of Political Science*, 2016) [telephoned 2,655 people](../reference.md#mississippi-validation) recorded as having voted in Mississippi in November 2011, and asked how they had voted on a constitutional amendment on abortion. *Compared:* each method's answer with the official count in the same 19 counties, 65.3 percent "no". *Assumption:* the voters reached by phone voted like the rest. Errors are in percentage points, averaged over counties (Figure 4, unweighted); the typical miss is the root mean squared error.

| Method | People asked | Average error | Typical miss |
|---|---|---|---|
| Direct question | 2,655 | −24.9 | 25.5 |
| List | 1,352 | −18.0 | 19.5 |
| Endorsement | 1,841 | +2.8 | 10.7 |
| Randomized response | 943 | +1.5 | 6.7 |

You can rebuild two rows, pooled over counties, from Table 1. *Randomized response:* heads meant "say yes", so $p=r=\tfrac12$. Of those who answered, 68.5 percent said yes, so $(0.685-0.5)/0.5=37$ percent voted yes and 63 no. *List:* the means were 2.106 and 1.544, so 56 percent voted yes and 44 no (95 percent interval for "no", 31 to 57).

*Critique.* One vote, one state, in counties picked because "no" did better there than the vote for governor predicted. On the direct question 19 percent gave no answer and are left out, so its error mixes silence with lying. Randomized response got no answer from 13 percent, and 65 percent of those who answered a check question claimed heads. If the extra heads came from people who never tossed, the estimate drops to 54.9 percent (51.5 to 58.3). And the list *failed its own test*: 5 percent of the long-list group said "five" while 2 percent of the short-list group said "four", and nobody gets to five without four ($p=0.003$ for the authors' test). *Reply.* Known truths are rare, and even 54.9 is nearer to 65.3 than the direct question's 40.

**264 pairs of questions.** Graeme Blair, Alexander Coppock and Margaret Moor (*American Political Science Review*, 2020) [collect them](../reference.md#list-and-direct-answers-compared) from 92 papers. *Compared:* the direct answer minus the list answer. *Assumption:* the list is right. Where people are expected to hide something, the direct answer is lower by 4 points on average (standard error 1; 196 studies). For vote-buying it is lower by 8 (95 percent credible interval 3 to 13; 19 studies), with single studies from 24 lower to 5 higher, so Nicaragua's 22 is near the extreme. Many lists were too small. With 1,000 respondents a bias must exceed 16 points to be found with power 0.8, and in 98 of the 264 studies the direct question was probably closer to the truth. *Critique.* The list serves as the truth, and Mississippi shows one that was not. *Reply.* Of the 166 lists they could test for impossible counts, 160 passed (though failed lists, they warn, may go unpublished). The authors do not read a small average as proof of honesty. They ask researchers to say first whom the respondent fears.

**The crux.** Is a list experiment good enough to judge a direct question by? If so, the small average gaps mean that concealment is usually modest. If not, they mean only that two flawed questions tend to agree.

**What would move it.** More answers that can be looked up. A list that passed its internal test and still missed a known total would embarrass those who use lists as the yardstick; for now they can say that Mississippi's list failed the test. A run of lists that passed *and* hit would embarrass the doubters, who could say that what is on record is not what people hide hardest.

## Picture

![Two bar charts of answers to a short and a long list with the mean of each marked; the long list's mean lies 0.18 further right](assets/04-06-fig1.svg)

Example 1's two lists, drawn with the extra item true of 18 percent at every count: it moves those people one step right.

## Worked examples

**Example 1 (clean): a gap, and its price.** In Istermoy (invented), 1,000 people count three harmless items: 16, 42, 36 and 6 percent answer 0, 1, 2 and 3. Another 1,000 count the same three plus "someone offered me money or goods for my vote". A third 1,000 are asked directly, and 7 percent say yes.

- *Short list:* the mean is $0.42+2(0.36)+3(0.06)=1.32$, the variance $0.42+4(0.36)+9(0.06)-1.32^2=0.66$.
- *Long list:* mean 1.50, variance 0.81. So $\hat s=0.18$, with standard error $\sqrt{(0.81+0.66)/1000}=0.038$.
- *Direct:* 0.07, with standard error $\sqrt{0.07(0.93)/1000}=0.008$.
- *The gap:* 11 points, with standard error $\sqrt{0.038^2+0.008^2}=0.039$. By [4.2](04-02-sizing-and-clustering-an-experiment.md)'s [2.8 rule](../reference.md#minimum-detectable-effect), this survey could only just have found it.
- *The price:* with $N$ people the list's variance is $2(1.47)/N=2.94/N$ and the direct question's $0.065/N$. To match its precision the list needs 45 times as many people. (More than 14, because a rare yes is cheap to measure directly.)

**Example 2 (hard): a zero that is not a zero.** Celumbar (invented) uses the same short list, with 2,000 people per list. The long list comes back 20, 40, 30, 8 and 2 percent for 0 to 4. Its mean is again 1.32, so $\hat s=0$ (standard error 2.8 points). Yet 5 percent said yes when asked directly.

The mean cannot settle it: 5 points is under two standard errors. Look at the counts instead.

| At most … (percent) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Short list | 16 | 58 | 94 | 100 |
| Long list | 20 | 60 | 90 | 98 |

An extra item can turn a 0 into a 1, never a 1 into a 0. But 4 points *more* people say "none" to the long list, 3.3 standard errors ($\sqrt{0.16(0.84)/2000+0.20(0.80)/2000}=0.012$). The "at most 1" column leans the same way. Barring a freak draw, some of those given the longer list answered the *harmless* items differently. The list did not find zero. It broke, and its $\hat s$ measures nothing.

## Watch out

- You might think a quarter of Nicaragua's voters sold their votes, **but actually** the item was about being *offered* something.
- You might think an indirect answer is the true one, **but actually** it swaps a known kind of bias for noise and new assumptions. Mississippi's list, which failed its own test, still missed by 18 points.
- You might think a yes under randomized response reveals nothing, **but actually** it raises the odds (Problem 1). It is grounds for suspicion, not proof.
- You might think an endorsement effect is the share who support the group, **but actually** it is a shift on a rating scale.

## One-liner

> Hide the question and the average can still tell you what no single answer admits, but you pay in respondents, and the cover itself has to be checked.

## Problems

**P1 (🟢)** *(Formal.)* In invented Istermoy, each of 1,200 people rolls a die that only they can see. On a 1 they must say "yes", on a 6 they must say "no", and on 2 to 5 they answer truthfully whether they took a gift from a candidate. In all, 30 percent say yes. Assume that everyone obeys the die.

(a) Compute the estimated share who took a gift and its standard error.

(b) Suppose all 1,200 had been asked directly and had told the truth. Compute the standard error then. How many times larger is the variance in (a)?

(c) One respondent says yes. How likely is it that she took a gift?

**P2 (🟡)** *(Formal (a), (b) · Exegetical (c).)* From an **invented** memo by the licensing office of Celumbar:

> "We hid the item 'I paid an official to speed up a permit' among three things most people here have never done: join a party, sign a petition, speak at a public meeting. Next to items so uncommon, nobody could feel singled out. The two lists differ by 24 points. Since no one had to say which items were true, 24 percent is the true figure."

On the short list 40, 40, 15 and 5 percent answer 0, 1, 2 and 3. Suppose that in truth 30 percent paid, whatever their other answers, and that half of the payers for whom no other item is true say "none" instead of "one". Everyone else is truthful.

(a) Show that the lists will differ by 24 points. What would they show with Example 1's short list (16, 42, 36 and 6 percent), if people behaved in the same way?

(b) What share says "none" on the office's long list? Does the test for impossible counts catch the lie?

(c) Correct the memo's two claims, about uncommon items and about the true figure, and say how the harmless items should be chosen. 80 words or fewer.

**P3 (🔴)** *(Formal (a), (b) · Evaluative (c).)* Suppose 18 percent of a population was offered money, and a third of those people deny it when asked directly. A list experiment, split evenly, would be unbiased, with variances 0.81 (long) and 0.66 (short). Judge a method by its total error, $\sqrt{\text{bias}^2+\text{variance}}$.

(a) Compare a direct question put to $n$ people with a list experiment on $n$ people in all, for $n=400$ and $n=1{,}600$.

(b) At what $n$ do the two tie?

(c) A survey can afford 700 interviews and wants to know how common such offers are. Which method should it use? Any verdict, in 120 words or fewer, if you say what must be believed to reach it and what evidence would change your mind.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) Here $p=4/6$ and $r=1/6$, so

$$\hat s=\frac{0.30-1/6}{2/3}=\frac{0.1333}{0.6667}=0.20 .$$

The standard error is $\dfrac{1}{2/3}\sqrt{\dfrac{0.30\times 0.70}{1200}}=1.5\times 0.0132=0.020$. So 20 percent, with a standard error of 2.0 points.

(b) $\sqrt{0.20\times 0.80/1200}=0.0115$, or 1.2 points. The ratio of variances is $1.5^2\times 0.21/0.16=2.95$: the die costs nearly three times the sample.

(c) A person who took a gift says yes on 1 to 5, with probability $5/6$. By [Bayes' theorem](../../prob-stat-refresher/reference.md#bayes-theorem),

$$\Pr(\text{took}\mid\text{yes})=\frac{0.20\times 5/6}{0.30}=\frac{0.1667}{0.30}=0.56 .$$

**Must hit, strict:**

- (a) Subtract the forced yeses ($1/6$) first, then divide by the probability of answering truthfully ($2/3$), in the estimate and in the standard error.

- (b) The truthful benchmark uses $0.20$, not the $0.30$ who said yes.

- (c) Two routes lead a gift-taker to a yes: the die orders it, or she answers truthfully.

**Accept:** a ratio of 3 from rounded standard errors. In (c), a count: of 360 yeses, 200 come from people who took a gift.

**Wrong turns:** (a) dividing by $5/6$, the chance that the die allows a yes. (c) Answering 20 percent, as if a yes told you nothing: it raises the odds from 1 in 5 to better than even. That is suspicion, not proof, which is the protection the method offers.

---

**P2** *(Formal (a), (b) · Exegetical (c))*

(a) Without lies the lists would differ by 30 points. The lie takes one away from the count of $\tfrac12\times 0.40\times 0.30=0.06$ of the people. So the difference is $0.30-0.06=0.24$. (In means: 0.85 on the short list, 1.09 on the long one.)

With Example 1's list the loss is $\tfrac12\times 0.16\times 0.30=0.024$, and the lists differ by 27.6 points.

(b) "None" on the long list comes from those with no harmless item who did not pay, $0.40\times 0.70=0.28$, and from the liars, $0.06$. That is $0.34$.

On the short list it is $0.40$. Since $0.34<0.40$, nothing impossible has happened, and the test does not catch the lie.

**Must hit, strict (a), (b):**

- The loss is a product of three shares: at zero, paid, and lies.

- $0.24$ and $0.276$; $0.34$ against $0.40$; the test passes.

**Must hit, strict (c):**

- Uncommon items do the opposite of protecting: they put 40 percent of people at zero, where a payer's truthful "one" gives her away.

- The difference in means is the true share only if nobody lies inside the list and the added item leaves the other answers alone. Not having to say which items are true does not guarantee either.

- Choose items so that few people sit at zero *or* at the top: mix common items with rare ones.

**Accept:** in (c), "a floor effect" for the first point if it is explained. As extra credit, items that seldom go together, which also cuts the variance.

**Wrong turns:** proposing three *common* items, which only moves the danger from the floor to the ceiling. Reading the passed test as proof: it looks for a list design effect, and lies that lower a count by one leave no impossible pattern.

**Model answer (c):** Uncommon items expose people. Forty percent have none of the three, so for a payer among them "one" is a confession, and some will say "none". The lists therefore differ by less than the true share. A count hides *which* items are true, but the difference equals the true share only if nobody lies and the new item does not disturb the other answers. Mix common and rare items, so that few people have none or all.

---

**P3** *(Formal (a), (b) · Evaluative (c))*

(a) *Direct.* It reports $\tfrac23\times 0.18=0.12$, a bias of $-0.06$. Its variance is $0.12\times 0.88/n=0.1056/n$.

*List.* No bias. With $n/2$ people per list the variance is $2(0.81+0.66)/n=2.94/n$.

| $n$ | Direct question | List |
|---|---|---|
| 400 | $\sqrt{0.0036+0.000264}=0.062$ | $\sqrt{0.00735}=0.086$ |
| 1,600 | $\sqrt{0.0036+0.000066}=0.061$ | $\sqrt{0.0018375}=0.043$ |

At 400 the direct question is closer to the truth on average, at 1,600 the list.

(b) They tie when $0.0036+0.1056/n=2.94/n$, so $n=(2.94-0.1056)/0.0036\approx 787$.

**Must hit, strict (a), (b):**

- Variance $2(V_{\text{long}}+V_{\text{short}})/n$: each list gets half the people.

- The direct question's variance uses the reported share, $0.12$, and its bias does not shrink with $n$.

- 6.2 and 6.1 points against 8.6 and 4.3; a tie near 787.

**Must hit, any verdict (c):**

- Compare 700 with the tie, not with "large enough" in general.

- Say that the tie rests on the share who deny, which nobody knows before the survey. If half deny, the bias is $-0.09$ and the tie falls to $(2.94-0.0819)/0.0081\approx 353$.

- State the assumption on the other side: that the list itself is unbiased (no list design effect, nobody lying inside it).

- Name evidence that would change the answer: a check against records, a pilot, or earlier surveys that asked both ways in a similar place.

**Accept:** a split design that asks some directly and some by list, if it admits that both figures get noisier. A case that starts from the direct figure's direction: it is too low, so it can serve as a lower bound.

**Wrong turns:** "the list, because it is unbiased": at 700 its total error is 6.5 points against 6.1. "The direct question, because it is more precise": precision is not closeness.

**Model answer (c), one of several:** The direct question, narrowly. If a third deny, the methods tie near 787 interviews, so at 700 the direct question's total error is 6.1 points and the list's 6.5. But the third is a guess about the very thing we lack. If half deny, the tie falls to about 353 and the list wins clearly, provided that nobody lies inside it. I would report the direct figure as a likely lower bound. A pilot, or a survey from a similar place that asked both ways, could change my mind: a large gap there, from a list that passed its own test, would send me to the list.

</details>

## Flashback

**From Lesson [4.4](04-04-information-and-persuasion-experiments.md) (Information and persuasion experiments):** *(Formal (a) · Exegetical (b).)* Four districts of **invented** Ustumar each tested, by lot, one text message: "Seven of the ten clinics promised to your district are open." Effects on the governing party's vote, in points:

| | Capital | Hills | Coast | Islands |
|---|---|---|---|---|
| Estimate | 0.5 | 4 | 3 | 5 |
| Standard error | 0.5 | 1 | 1 | 1 |

(a) Pool them by inverse variance, with a 95 percent interval. Do the districts agree? Then count them equally.

(b) The ministry: "Weighting by precision is best. So wherever we send this message, we can expect 1.3 to 2.7 points." In 90 words or fewer: what in (a) speaks against this, why might one message work so differently, and how should the next trial test that?

<details>
<summary>Solution</summary>

(a) *Weights* $1/s_k^2$: 4, 1, 1, 1, which sum to 7. *Pool:* $(4\times0.5+4+3+5)/7=14/7=\mathbf{2.0}$, with standard error $1/\sqrt7=0.38$ and interval 1.3 to 2.7.

*Agreement:* $4(1.5)^2+2^2+1^2+3^2=\mathbf{23}$, where a shared effect would give about 3. They do not agree.

*Equal count:* $12.5/4=\mathbf{3.1}$, with standard error $\sqrt{0.25+3}/4=0.45$.

**Must hit, strict (a):**

- 2.0 (0.38), 1.3 to 2.7; 23 against 3; 3.1.

**Must hit, strict (b):**

- The interval is for a [precision-weighted average](../reference.md#inverse-variance-pooling), four sevenths of it the capital. It is no forecast for a district: no district's estimate lies inside it.

- What counts is the news [relative to the prior](../reference.md#good-news-bad-news-relative-to-priors): where voters already expected about seven, the message told them little.

- Ask what voters expect *before* sending, and fix the split in advance.

**Accept:** surer voters in the capital (a smaller $w$), or fewer who read the message, if the test proposed measures that.

**Wrong turns:** weights $1/s_k$, which give 2.6. "Expect 3.1 instead": the same mistake with another average. "It fails in the capital": that interval reaches 1.5. Dropping the capital as an outlier: it is the most precise trial.

**Model answer (b):** Precision weighting is best if there is one effect to find, and 23 against 3 says there is not. The 2.0 leans on the capital, and no district's own estimate lies between 1.3 and 2.7. Perhaps voters in the capital already expected seven clinics, while the others expected fewer and got good news. Next time, ask voters what they expect before the message goes out, and plan to compare, inside each district, its effect on those who expected fewer than seven with its effect on the rest.

</details>

## Connections

- **Backward:** [1.3](01-03-measurement-before-identification.md) said what a one-way error in a yes/no answer does to a comparison; here the question is built to avoid the error. [4.2](04-02-sizing-and-clustering-an-experiment.md) said what a standard error costs, and here the cost buys cover. The exchange being counted is modelled in [`institutions-and-development` 5.2](../../institutions-and-development/lessons/05-02-clientelism-and-vote-buying.md).
- **Forward:** [4.7](04-07-vote-buying-in-the-field.md) reads campaigns against vote-buying, whose survey outcomes inherit every problem in this lesson. [5.1](05-01-measuring-corruption.md) lists bribe surveys beside audits and expert ratings. [6.1](06-01-text-as-data-from-documents-to-a-validated-label.md) meets the two error rates again, in a classifier's labels.
- **Sideways:** total error is the [bias-variance decomposition](../../statistical-learning/reference.md#bias-variance-decomposition) of [`statistical-learning` 1.2](../../statistical-learning/lessons/01-02-the-bias-variance-decomposition.md): a direct question is a biased, low-variance estimator that wins in small samples. What a yes reveals is the updating of [`prob-stat-refresher` 1.2](../../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md).
