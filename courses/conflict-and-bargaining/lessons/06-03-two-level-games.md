# Conflict and Bargaining · Lesson 6.3: Two-level games

> ⏱ ~15 min · Module 6: Domestic politics and the international economy · Builds on: [1.2](01-02-private-information-and-the-risk-return-trade-off.md), [1.3](01-03-incentives-to-misrepresent.md), [`international-relations` 5.4](../../international-relations/lessons/05-04-the-politics-of-trade.md), [`political-economy` 3.5](../../political-economy/lessons/03-05-agenda-setters-and-veto-players.md) · Unlocks: [6.4](06-04-trade-agreements-as-repeated-games.md)

## Why this matters

"I would sign this tonight," says the envoy, "but my parliament would never pass it." That may be the strongest sentence in the room, a bluff, or the end of the talks. This lesson puts a price on it: what a hard parliament at home is worth abroad, when it is worth nothing, and why a treaty signed in good faith can still die at home.

## The idea

Robert Putnam ("Diplomacy and Domestic Politics: The Logic of Two-Level Games", *International Organization*, 1988) seats a negotiator at two tables. At Level I she bargains abroad. At Level II the result must be ratified at home. Her [win-set](../reference.md#win-set) is every Level I agreement that would win the necessary majority at home in a yes-or-no vote. [`international-relations` 5.4](../../international-relations/lessons/05-04-the-politics-of-trade.md) gave the lesson in words: a large win-set makes agreement likelier; a small one can win better terms, at the risk of none. Here the win-set becomes an interval, and both halves of that sentence get numbers.

You already have the engine. In [`political-economy` 3.5](../../political-economy/lessons/03-05-agenda-setters-and-veto-players.md)'s [setter model](../../political-economy/reference.md#setter-model), one side makes a single proposal and a voter compares it with the [reversion point](../../political-economy/reference.md#reversion-point), whatever happens if she says no. Put the foreign government in the setter's chair, the legislature in the voter's, and let the reversion point be "no agreement". One name trap: that lesson's [win-set](../../political-economy/reference.md#win-set) is what those who must agree prefer to the status quo, and Putnam's is what home would ratify. The two coincide when the reversion point is no agreement.

## The model

Putnam's article solves no formal model. The mechanism below is his and Schelling's; the reduced form is this course's own.

**Players and timing.** Ingravelle and Ustrovane (both invented) divide a pie of 1.

1. Ustrovane offers Ingravelle a share $x$, take it or leave it.
2. Ingravelle's executive signs or refuses.
3. If she signs, Ingravelle's legislature ratifies or rejects.

**Payoffs.** Each side wants a larger share. Without a ratified deal Ustrovane keeps $1-M$, so it will concede at most $M$. No deal is worth a share $e$ to Ingravelle's executive, so she is willing to sign if $x \ge e$. To the legislature no deal is worth $L$, so it ratifies if $x \ge L$. Anyone indifferent says yes.

**Information.** For now everyone knows $e$, $L$ and $M$, with $e < M$.

**Solving it.** Work backward. The vote passes only if $x \ge L$, and the executive signs only if $x \ge e$. So a deal must clear the [ratification constraint](../reference.md#ratification-constraint) $x \ge \max(e, L)$. Every extra slice costs Ustrovane, so it offers exactly that much, unless that is more than $M$.

**Result (known constraint).** The deal is $x = \max(e, L)$ if that is at most $M$. Otherwise there is no agreement. *In words:* whoever is harder to please at home sets the price, until the price is too high to pay.

As intervals, Ingravelle can deliver $[\max(e,L),\,1]$ and Ustrovane $[0,\,M]$. A deal needs an overlap, and the side making the offer takes the end of it that it likes.

**The paradox of weakness.** Take $e < L \le M$. Free to sign as she pleased, the executive would be offered $e$. Bound by her legislature, she gets $L$: exactly $L - e$ more, *because* she is not free to accept less. This is the [paradox of weakness](../reference.md#paradox-of-weakness) from Thomas Schelling's "An Essay on Bargaining" (in *The Strategy of Conflict*, 1960): losing freedom of action can raise what a bargainer gets. In [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md) a leader [ties her own hands](../reference.md#tying-hands); here somebody else has tied them.

**Two failures, two names.** If $L > M$ and everyone knows it, the intervals do not meet. That is [no overlap](../reference.md#no-overlap): nobody signs, and the outcome is *no agreement*. Putnam's [involuntary defection](../reference.md#involuntary-defection) is something else: an agent cannot deliver what she signed, because ratification failed. It needs a signed deal, so here it needs a signer who does not know $L$. (*Voluntary* defection, breaking a deal one could have kept, is [6.4](06-04-trade-agreements-as-repeated-games.md)'s subject.)

**Doubt about ratification.** Now suppose that when the deal is signed nobody knows $L$, the executive included. All believe it is uniform on $[\underline L, \overline L]$, with $\underline L < M$. If the vote passes, Ustrovane gains $M - x$ over no agreement; if it fails, nothing. So it maximizes

$$(M - x)\,\frac{x - \underline L}{\overline L - \underline L}.$$

This is [1.2](01-02-private-information-and-the-risk-return-trade-off.md)'s [risk-return trade-off](../reference.md#risk-return-trade-off): a meaner offer pays more if it survives, and survives less often. Setting the derivative to zero gives $M - x = x - \underline L$.

**Result (uncertain constraint).** Under [ratification uncertainty](../reference.md#ratification-uncertainty) the offer is

$$x^* = \frac{M + \underline L}{2},$$

or $\overline L$ if that is smaller, or $e$ if that is larger. The signed deal then fails at home with probability $\dfrac{\overline L - x^*}{\overline L - \underline L}$. *In words:* a foreign side that does not know your parliament may not pay enough to be sure of it.

**Is the constraint real?** The executive gains by pleading a hard parliament whether or not she has one, so her word alone is [cheap talk](../reference.md#cheap-talk-in-a-crisis) ([1.3](01-03-incentives-to-misrepresent.md)). Suppose Ustrovane believes with probability $r$ that a high threshold $L_H$ is real, and that otherwise the legislature passes whatever she signs. Offering $L_H$ gains it $M - L_H$ for sure. Offering $e$ gains it $M - e$ with probability $1 - r$. So [it pays for the constraint](../reference.md#is-the-constraint-real) only if

$$r \ \ge\ \frac{L_H - e}{M - e}.$$

With $e = 0.15$, $L_H = 0.4$ and $M = 0.7$ the cut-off is $5/11 \approx 0.455$. The more a hard parliament would win her, the more belief she needs. What raises $r$ is something the other side can check: a constitutional rule, a published count of votes.

**Comparative statics.** While failure is still possible, a keener Ustrovane (larger $M$) offers more and sees fewer deals fail. A legislature that is harder on average (both ends of the interval up by $t$) raises the offer by only $t/2$, so more deals fail. Once $\underline L$ passes $M$, nothing Ustrovane would offer can be ratified.

**Where the model runs out.**

- *Ustrovane holds the pen.* This assumption does the work. If Ingravelle made the single offer instead, she would ask for $M$ and get it whenever $L \le M$, and a hard legislature would win her nothing. Tied hands help a side that is being made an offer.
- *Only one side is tied, and waiting is free.* Ahmer Tarar ("International Bargaining with Two-Sided Domestic Constraints", *Journal of Conflict Resolution*, 2001) lets both sides be constrained. A highly constrained side gains against one with a low or medium constraint, but with incomplete information the advantage can reverse, and both can lose from delay.
- *Who is unsure matters.* Keisuke Iida ("When and How Do Domestic Constraints Matter?", in the same journal, 1993) finds that if only the foreign side is unsure of the constraint, ratification still succeeds; if the negotiators themselves are unsure, it can fail. Example 2 shows [the difference](../reference.md#who-knows-the-constraint).
- *The legislature is just a number.* Helen Milner and B. Peter Rosendorff ("Democratic Politics and International Trade Negotiations", also there, 1997) model [divided government](../reference.md#divided-government-in-negotiation). A hawkish legislature wins better terms only if it is not too hawkish; add elections and uncertainty, and divided government raises the risk of failed ratification and weakens the executive. Milner's *Interests, Institutions, and Information* (1997) argues that who holds which preferences, powers and information at home shapes cooperation more than relative gains or the fear of cheating do. That is a claim about the world, which this model does not test.

Thresholds are sometimes written down. A US treaty needs the Senate's consent, "[provided two thirds of the Senators present concur](../reference.md#treaty-two-thirds-rule)" (Constitution, Art. II, § 2). On 19 March 1920 the Treaty of Versailles won 49 votes to 35: a majority, and seven short of the 56 that two thirds of those voting required. A signed deal had failed at home.

## Picture

![Ingravelle's share of the pie plotted against its legislature's threshold. The line is flat at 0.15 until the threshold reaches 0.15, then climbs along the diagonal to 0.70, then drops to zero, marked no agreement. A dashed line at 0.15 shows what the executive would get without a legislature. Points mark thresholds of 0.1, 0.4 and 0.8, and a bracket at 0.4 shows a gain of 0.25.](assets/06-03-fig1.svg)

A harder legislature is worth more and more, up to the point where it is worth nothing.

## Worked examples

**Example 1 (clean).** Let $e = 0.15$ and $M = 0.7$, all known.

- $L = 0.1$: $\max(0.15, 0.1) = 0.15$. The executive is the harder to please, the vote changes nothing, and $x = 0.15$. Ustrovane keeps 0.85.
- $L = 0.4$: $x = 0.40 \le 0.7$. Ingravelle gains $0.40 - 0.15 = 0.25$ and Ustrovane, now on 0.60, loses the same. This is the paradox of weakness.
- $L = 0.8$: the vote needs 0.8 and Ustrovane stops at 0.7. No agreement; Ustrovane keeps $1 - 0.7 = 0.30$. Nothing was signed, so nobody defected.

**Example 2 (hard): who knows?** Same $e$ and $M$, but $L$ is uniform on $[0.2, 0.6]$. Three versions differ only in who learns $L$, and when. Measure each side's gain over no agreement: $x - 0.15$ for the executive, $0.7 - x$ for Ustrovane.

*(i) Nobody knows $L$ until the vote.* The offer is $x^* = (0.7 + 0.2)/2 = 0.45$. It passes with probability $0.25/0.4 = 0.625$. So 37.5 percent of the time a signed deal dies at home: involuntary defection. Average gains are $0.30 \times 0.625 \approx 0.188$ for the executive and $0.25 \times 0.625 \approx 0.156$ for Ustrovane.

*(ii) Only the executive learns $L$, before she signs.* Suppose she never signs what she knows will be voted down (a failed vote costs her something, however little). Ustrovane still gets a deal only when $x \ge L$, so its problem and its offer are unchanged. Now she refuses at the table whenever $L > 0.45$. Talks fail just as often, 37.5 percent of the time, but nothing signed ever fails. This is Iida's distinction: her knowledge moves the failure from the vote to the table without making it rarer.

*(iii) $L$ is published first.* Ustrovane offers exactly $L$, which never exceeds 0.7, and every deal passes. The average offer is 0.40. Average gains rise to 0.25 and 0.30.

At these numbers, doubt about one side's parliament costs *both* sides on average. The average hides a split, though. An executive whose legislature turns out soft ($L < 0.45$) did better in the dark, where she was offered 0.45. **Where it stops:** the model does not say who would pay to have $L$ published, or whether a published count would be believed.

## Watch out

- **You might think a hard parliament is always an asset abroad, but actually** it pays only while the two sides' intervals overlap and the other side believes in it. One step past $M$ it is worth nothing.
- **You might think every failed negotiation is an involuntary defection, but actually** a deal refused at the table was never made. The term is for a promise that was signed and could not be delivered.
- **You might think an executive who knows her own parliament makes agreement likelier, but actually** what matters for the offer is what the *other* side knows.
- **You might think "my parliament won't pass it" ties hands as in [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md), but actually** saying it costs nothing. The legislature's threshold does the tying, and only if it is real.

## One-liner

> A hard parliament is worth exactly what it stops you accepting, provided the other side believes in it and can still afford it.

## Problems

**P1 (🟢)** *(Formal.)* Use the lesson's game with $e = 0.25$ and $M = 0.75$, everything known, Ustrovane making the single offer. A player who is indifferent says yes.

(a) For $L = 0.2$, $0.5$ and $0.85$, find the outcome and what each side ends up with.

(b) Before the talks, someone proposes to abolish the legislature's vote. For which $L$ is Ingravelle's executive strictly against the idea? Is she ever strictly in favour? For which $L$ is Ustrovane strictly in favour?

**P2 (🟡)** *(Formal (a) · Exegetical (b).)* Okanteru, Ingravelle's envoy (**invented**), tells Ustrovane: "Speaking frankly, my parliament would vote down anything under half." Here $e = 0.1$ and $M = 0.8$. Ustrovane believes with probability $r$ that the parliament's threshold really is 0.5; otherwise the parliament passes whatever the executive signs. Ustrovane then makes one take-it-or-leave-it offer. Anyone indifferent says yes, and if two offers are equally good for Ustrovane it makes the larger.

(a) For which $r$ does Ustrovane offer 0.5?

(b) In 80 words or fewer: why should Okanteru's sentence, by itself, leave $r$ where it was? Name two things that could move it.

**P3 (🔴)** *(Formal (a), (c) · Exegetical (b).)* Let $e = 0.15$ and $M = 0.55$, with $L$ uniform on $[0.2, 0.4]$. Ustrovane makes the single offer. Ingravelle's executive never signs a deal she knows will be voted down.

(a) Nobody knows $L$ until the vote. Find Ustrovane's best offer and the probability that no deal comes into force.

(b) Now only the executive learns $L$, before she decides whether to sign, and Ustrovane knows that she does. One line each: does the offer change, how often do the talks fail, and is there involuntary defection?

(c) Now $L$ is published before Ustrovane makes its offer. Find each side's average gain over no agreement here and in (a): $x - 0.15$ for the executive and $0.55 - x$ for Ustrovane when a deal comes into force, 0 when none does. Who, on average, wants publication, and in one sentence, why does the other side not?

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) The deal is $\max(0.25, L)$ if that is at most 0.75.

- $L = 0.2$: $x = 0.25$. Ingravelle gets 0.25, Ustrovane 0.75. The vote does not bind.
- $L = 0.5$: $x = 0.5$. Each side gets 0.5.
- $L = 0.85$: $0.85 > 0.75$, so there is no agreement. Ustrovane keeps $1 - 0.75 = 0.25$; Ingravelle gets no share, and its executive values that outcome at $e = 0.25$.

(b) Without the vote the outcome is always $x = e = 0.25$, which is worth to her exactly what no deal is worth. Compare that with the outcome when the vote stands.

- $L \le 0.25$: the same offer either way. She is indifferent.
- $0.25 < L \le 0.75$: the vote earns her $L - 0.25$. She is strictly against abolishing it.
- $L > 0.75$: the vote blocks a deal, but the deal it blocks is one at 0.25, worth no more to her than no deal. She is indifferent.

So she is never strictly in favour. Ustrovane is strictly in favour whenever $L > 0.25$: it saves $L - 0.25$ when $L \le 0.75$, and moves from 0.25 to 0.75 when $L > 0.75$.

**Must hit, strict:**

- $x = 0.25$, $x = 0.5$, no agreement.

- The comparison in (b) is with $x = e$, not with some better deal she might have negotiated: the side making the offer leaves an unconstrained executive at her reservation value.

- Strictly against for $0.25 < L \le 0.75$; never strictly in favour; Ustrovane strictly in favour for all $L > 0.25$.

**Wrong turns:** calling $L = 0.85$ involuntary defection (nothing was signed); saying she would abolish the vote when it blocks a deal, which forgets that the deal it blocks would leave her with exactly $e$.

---

**P2** *(Formal (a) · Exegetical (b))*

(a) Only two offers can be best: 0.5, which passes for sure, and 0.1, which passes only if the constraint is not real. Anything between costs more than 0.1 and passes no more often.

Offering 0.5 gains $0.8 - 0.5 = 0.3$ over no agreement. Offering 0.1 gains $(0.8 - 0.1)(1 - r) = 0.7(1 - r)$. So it offers 0.5 when

$$0.3 \ge 0.7(1 - r) \quad\Longleftrightarrow\quad r \ge \frac{4}{7} \approx 0.571 .$$

Check against the formula: $\frac{0.5 - 0.1}{0.8 - 0.1} = \frac{4}{7}$.

**Must hit, strict (a):**

- Compare a sure gain of 0.3 with $0.7(1-r)$, both measured from no agreement, and get $r \ge 4/7$.

**Must hit, strict (b):**

- An executive with a pliant parliament would say exactly the same, because being believed raises her share from 0.1 to 0.5. A sentence both kinds would say carries no information.

- Two things that are costly to fake or open to checking. For example: a ratification rule written in law, a recorded vote or public resolution, a record of rejected agreements, a real penalty for Okanteru if the claim proves false.

**Wrong turns:** calling the sentence an audience cost (no public has been told anything, and backing down costs Okanteru nothing); answering that Okanteru must be lying. The claim may be true and still be uninformative.

**Model answer (b):** Okanteru would say this whether or not the parliament is hard, because if Ustrovane believes it the offer rises from 0.1 to 0.5. Words that both kinds of envoy would use cannot tell them apart, so $r$ stays where it was. What could move it is evidence Ustrovane can check: a published resolution in which a majority commits to reject anything below half, or a record of agreements this parliament has actually voted down.

---

**P3** *(Formal (a), (c) · Exegetical (b))*

(a) $x^* = \frac{0.55 + 0.2}{2} = 0.375$, which lies below $\overline L = 0.4$ and above $e = 0.15$. The deal passes with probability $\frac{0.375 - 0.2}{0.2} = 0.875$, so none comes into force with probability $0.125$.

(b) *Offer:* unchanged at 0.375, because Ustrovane still gets a deal exactly when $x \ge L$ and still does not know $L$.

*Failure:* still 12.5 percent of the time, now by her refusal to sign when $L > 0.375$.

*Involuntary defection:* none, since nothing signed is ever voted down. In (a) there was.

(c) *In (a).* Executive: $(0.375 - 0.15) \times 0.875 \approx 0.197$. Ustrovane: $(0.55 - 0.375) \times 0.875 \approx 0.153$.

*Published.* Every $L \le 0.4 < 0.55$, so Ustrovane offers $x = L$ and every deal passes. $L$ averages 0.3. Executive: $0.3 - 0.15 = 0.15$. Ustrovane: $0.55 - 0.3 = 0.25$.

Ustrovane wants publication and the executive, on average, does not: under doubt Ustrovane pays 0.375 even when a much lower offer would have passed, and publication ends that overpayment.

**Must hit, strict (a) and (c):**

- $0.375$ and $0.125$; then about 0.197 and 0.153 against 0.15 and 0.25.

- The reason in (c) is the end of the overpayment to soft legislatures. The smaller number of failures cannot be the reason, since that helps both sides.

**Must hit, strict (b):**

- The offer depends on what Ustrovane knows, so it does not move.

- Talks fail at the same rate but at the table, so there is no involuntary defection.

**Wrong turns:** "she knows, so the talks always succeed" (Ustrovane does not know, and she cannot credibly tell it); carrying over Example 2's conclusion that both sides gain from publication; averaging $x$ over deals that pass without multiplying by the chance that they do.

</details>

## Flashback

**From Lesson [6.1](06-01-the-democratic-peace-formally-what-an-opposition-reveals.md) (The democratic peace formally: what an opposition reveals):** *(Formal (a) · Exegetical (b).)* Invented Golmoria's government is resolved with probability $q = 0.2$. If resolved it always threatens Fenpell; if not, it sometimes bluffs. Its opposition knows which, supports real threats and opposes bluffs, and Fenpell reads the message rightly with probability $\theta = 0.8$. Fenpell then concedes (government 1, Fenpell 0) or stands firm. If it stands firm, a resolved government fights, which costs Fenpell $c_B = 2$; an unresolved one backs down (government $-a = -\frac23$, Fenpell 1). No threat gives the government 0 and leaves Fenpell its 1.

(a) Check that the opposition is legible, and find the bluffing rate. How likely is a threat to be real when Fenpell hears it supported? When it hears it opposed?

(b) With no opposition, how likely would a threat be to be real? This matches one of your answers in (a): why? Two sentences.

<details>
<summary>Solution</summary>

(a) Legible: a message is misread with probability $0.2 < \frac{a}{1+a} = 0.4$.

Without an opposition the bluffing rate is $\beta_0 = \frac{0.2 \times 2}{0.8} = \frac12$. With one it is $\beta = \frac12 \times \frac{0.2}{0.8} = \frac18$.

- *Heard as supported:* real with probability $0.2 \times 0.8 = 0.16$, a bluff with $0.8 \times \frac18 \times 0.2 = 0.02$. So it is real $\frac{0.16}{0.18} = \frac89$ of the time.

- *Heard as opposed:* real (and misread) with probability $0.2 \times 0.2 = 0.04$, a bluff with $0.8 \times \frac18 \times 0.8 = 0.08$. So it is real $\frac13$ of the time.

**Must hit, strict (a):**

- The factor is the odds $\frac{1-\theta}{\theta} = \frac14$; then Bayes' rule on each message, giving $\frac89$ and $\frac13$.

**Must hit, strict (b):**

- $\frac13$, the same as for an opposed threat: $\frac{0.2}{0.2 + 0.8 \times \frac12}$.

- In both cases Fenpell mixes, so it must be indifferent. A threat real with probability $r$ leaves it so when $1 - r = 2r$, that is $r = \frac{1}{1+c_B}$. The bluffing rate adjusts until this holds.

**Wrong turns:** taking an opposed threat for a sure bluff, though one in three is real; bringing $a$ into the belief (it sets how often Fenpell concedes, not what it believes); concluding that the opposition changes nothing, when bluffs have fallen by three quarters.

**Model answer (b):** One in three, as for an opposed threat. In both cases Fenpell sometimes concedes and sometimes stands firm, which it will do only if the two are equally good, and with $c_B = 2$ that takes a threat that is real exactly a third of the time.

</details>

## Connections

- **Backward:** the offer under doubt is [1.2](01-02-private-information-and-the-risk-return-trade-off.md)'s screening problem with a failed vote in place of a war, and the envoy's plea is [1.3](01-03-incentives-to-misrepresent.md)'s cheap talk. [6.1](06-01-the-democratic-peace-formally-what-an-opposition-reveals.md) asked what politics at home reveals to a foreign rival; here it sets the price.
- **Forward:** [6.4](06-04-trade-agreements-as-repeated-games.md) takes up voluntary defection, a deal its signer could keep and breaks; [6.5](06-05-escape-clauses-cooperation-under-noise.md) builds treaties that bend when politics at home turns against them.
- **Sideways:** the engine is [`political-economy` 3.5](../../political-economy/lessons/03-05-agenda-setters-and-veto-players.md)'s setter model, plus the doubt about the voter that the original leaves out; a legislature that must consent is one of its [veto players](../../political-economy/reference.md#veto-players). [`international-relations` 5.4](../../international-relations/lessons/05-04-the-politics-of-trade.md) covers who at home wants what from trade, [`political-institutions` 3.3](../../political-institutions/lessons/03-03-presidential-government.md) divided government as an institution. A ruler enriched by a cap on his own power is [`institutions-and-development` 1.3](../../institutions-and-development/lessons/01-03-the-commitment-problem.md)'s version of [tied hands](../../institutions-and-development/reference.md#tying-hands).
