# Conflict and Bargaining · Lesson 6.5: Escape clauses: cooperation under noise

> ⏱ ~15 min · Module 6: Domestic politics and the international economy · Builds on: [6.4](06-04-trade-agreements-as-repeated-games.md), [`political-economy` 3.3](../../political-economy/lessons/03-03-the-commons-and-common-pool-resources.md), [`prob-stat-refresher` 1.2](../../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md) · Unlocks: [6.6](06-06-interdependence-and-conflict.md)

## Why this matters

One autumn, trade between Jaldrune and Vadrimont (both invented) falls by a third. Perhaps Vadrimont has slowed its customs checks to a crawl, which nobody outside can see. Perhaps people simply bought less. Their treaty lets Jaldrune answer a hidden barrier with tariffs, but Jaldrune cannot tell which it was. A treaty that forgives nothing dies of the first misunderstanding; one that forgives everything deters nobody. How much should it forgive?

## The idea

In [6.4](06-04-trade-agreements-as-repeated-games.md) every tariff was seen, so a strong enough threat was never carried out and cost nothing. [`political-economy` 3.3](../../political-economy/lessons/03-03-the-commons-and-common-pool-resources.md) warned that this changes once a violation can be misperceived. If trade figures sometimes look like cheating when nobody has cheated, punishments sometimes fall on the innocent, and the best treaty punishes as little as deterrence allows.

There is a second reason for mercy. Now and then a government is hit by a crisis at home and really cannot keep its market open. A treaty with no exit is then broken; a treaty that sells an exit can survive. That priced exit is an [escape clause](../reference.md#escape-clause).

## The model

**Players and timing.** Jaldrune and Vadrimont are [6.4](06-04-trade-agreements-as-repeated-games.md)'s two large countries. In every period, for ever, each opens its market or shuts it (by a tariff or a hidden barrier), both at once. Both discount at $\delta$ per period, and a country that is indifferent keeps the agreement.

**Payoffs.** Per period, to each: 7 if both are open, 5 if both are shut. A country that shuts alone gets 12, and the other gets 1.

**Information.** Neither sees the other's choice ([imperfect monitoring](../reference.md#imperfect-monitoring)). At the end of a period both see one public signal, say the volume of trade. The news is bad with probability $f$ if both were open, a *false alarm*, and with probability $h > f$ if one of them cheated ([false alarms and detection](../reference.md#false-alarm-and-detection)). The payoffs above are averages over the news: a country's own receipts tell it nothing more. ([`political-economy` 3.3](../../political-economy/lessons/03-03-the-commons-and-common-pool-resources.md)'s P2 is the case $f = 0$, $h < 1$: some cheats escape, but no innocent is punished.)

**The rule.** After bad news, $T$ periods of tariffs on both sides, as under [6.4](06-04-trade-agreements-as-repeated-games.md)'s [cap](../reference.md#capped-retaliation); then free trade again. The logic is Edward Green and Robert Porter's, for a cartel whose members see only a noisy price ("Noncooperative Collusion under Imperfect Price Information", *Econometrica*, 1984).

**Solving it.** Let $V$ be the discounted value of the agreement in a period that starts with open markets, and $V^P$ its value when a trade war has just begun:

$$V = 7 + \delta\big[(1-f)V + fV^P\big], \qquad V^P = 5\,\frac{1-\delta^T}{1-\delta} + \delta^T V .$$

Let $W = V - \frac{5}{1-\delta}$ be what the agreement is worth over tariffs for ever. The second equation gives $V - V^P = (1-\delta^T)\,W$: a war of $T$ periods destroys that fraction of it. Substitute and solve:

$$W = \frac{7-5}{1-\delta+\delta f(1-\delta^T)} .$$

Cheating once gains $12 - 7 = 5$ now and raises the chance of war from $f$ to $h$. So it does not pay if and only if $5 \le \delta(h-f)(V - V^P)$.

**Result 1.** Nobody cheats if and only if

$$\frac{12-7}{7-5} \;\le\; \frac{\delta\,(h-f)\,(1-\delta^T)}{1-\delta+\delta f(1-\delta^T)} .$$

*In words:* what deters is not the punishment but the *difference* that cheating makes to its likelihood. On the left is 6.4's [punishment ratio](../reference.md#punishment-ratio), here 2.5. With $f = 0$ and $h = 1$ the right side is 6.4's sum $\delta + \dots + \delta^T$. (Checking one deviation at a time is enough, by [`grad-game-theory` 3.3](../../grad-game-theory/lessons/03-03-repeated-games-finite-infinite.md), and nobody gains by opening alone during a war.)

Now notice who is punished: nobody who did anything. In this equilibrium neither side ever cheats, and both know it. The prior on cheating is zero, and no evidence moves a prior of zero ([Bayes' theorem](../../prob-stat-refresher/reference.md#bayes-theorem)). They go to trade war anyway, because if bad news were forgiven, cheating would pay. Punishment follows bad *news*, not proven guilt ([punishing the innocent](../reference.md#punishing-the-innocent)).

**Result 2.** The right side of Result 1 rises with $T$, so if any length deters, every longer one does too. But the average payoff per period,

$$(1-\delta)V = 5 + \frac{2(1-\delta)}{1-\delta+\delta f(1-\delta^T)},$$

falls with $T$. So the best rule of this kind uses the [shortest punishment that deters](../reference.md#shortest-effective-punishment). *In words:* with noise, severity is a cost paid by the honest. Without noise grim trigger costs nothing, because it is never used; with noise it is the worst choice that works.

**Comparative statics.**

- *Worse signals mean longer wars.* At $\delta = 0.95$ and $h = 0.9$ the best $T$ is 4, 6, 9 and 21 for $f = 0.05$, $0.10$, $0.15$ and $0.20$; at $0.25$ not even permanent tariffs deter.
- *Patience does not make up for bad evidence.* The right side is always below $h/f - 1$. So cheating must make bad news more than 3.5 times as likely as honesty does.
- *Clear signals are worth paying for.* Cutting $f$ from 0.10 to 0.05 raises the average payoff from 6.33 to 6.70. A secretariat that publishes who raised what can earn its keep without punishing anyone: a regime's [information function](../../international-relations/reference.md#regime-functions).

**A shock at home.** Set the noise aside: tariffs are seen, and a breach is answered by tariffs for ever. In each period, with probability $\pi$, one of the two (each equally likely) is hit by a political shock, seen by both, that makes keeping its market open cost it an extra $\sigma$. Under the escape clause a country may shut its market for one period, no questions asked, if it pays the other $m$.

**Result 3.**

- *Escape is worth having if and only if $\sigma > 1$.* In a shock period the two together get $14 - \sigma$ if the market stays open and $12 + 1 = 13$ if it shuts. The payment only moves money between them, so $m$ is irrelevant here ([when escape is efficient](../reference.md#escape-is-efficient-when)).
- *It is used in shocks and only in shocks if and only if $5 \le m < 5 + \sigma$.* Shutting gains 5 in a calm period and $5 + \sigma$ in a shock ([honest-use band](../reference.md#honest-use-band)).
- *The bill is paid if and only if $m \le \frac{\delta}{1-\delta}(\bar u - 5)$,* where $\bar u$ is the average payoff under the treaty. Refusing to pay saves $m$ and loses the agreement.

*In words:* too cheap and the exit is abused, too dear and it is no exit, and no bill is paid that costs more than the agreement is worth.

One payment stands out. At $m = 6$ the partner, who loses $7 - 1 = 6$, is made whole, and the country hit leaves exactly when $\sigma > 1$: when leaving is best for the two together. Law and economics calls this [efficient breach](../../philosophy-of-debt/reference.md#efficient-breach).

B. Peter Rosendorff and Helen Milner ("The Optimal Design of International Trade Institutions: Uncertainty and Escape", *International Organization*, 2001) argue that under political uncertainty an escape clause makes agreements easier to reach and longer lasting, if using it carries a cost agreed beforehand, neither trivial nor prohibitive, and the institution verifies payment. (The band above is ours, not theirs.)

**Where the model runs out.** *The standard of proof.* Result 2 takes $f$ and $h$ as given. If news came in degrees, the treaty could choose how bad it must be before it counts, and a long war after near-certain proof can beat a short one after a rumour.

*Who says there was a shock?* Here both see it, so a treaty could simply refuse false claims. If only the country hit knows, the price must do all the sorting: hence its lower limit. The WTO's [Agreement on Safeguards](../reference.md#wto-safeguards) uses both devices: a published finding that rising imports cause or threaten serious injury to a domestic industry (Arts. 2–4), and a price (agreed compensation, or equivalent concessions suspended by the exporters, Art. 8). But there is no suspension for the first three years if the safeguard follows an absolute rise in imports and conforms to the Agreement (Art. 8.3). The United States put safeguard tariffs on steel in March 2002; the Appellate Body found them inconsistent with WTO rules on 10 November 2003; a proclamation ended them on 4 December 2003, citing changed economic circumstances. The dates fit both an honest temporary exit and [6.4](06-04-trade-agreements-as-repeated-games.md)'s government that withdraws before the bill arrives.

*Is light enforcement wisdom or shallowness?* George Downs and David Rocke (*Optimal Imperfection?*, 1995) read weak enforcement in the GATT as a way to cope with demands for protection that come and go unpredictably. But Downs, Rocke and Peter Barsoom ("Is the Good News about Compliance Good News about Cooperation?", *International Organization*, 1996) argue that high compliance with little enforcement often shows only that a treaty asked for little: [deeper cooperation](../reference.md#depth-and-compliance) raises the gain from cheating, and would need more punishment, not less. The model has room for both.

## Picture

![Average payoff per period against the length of the trade war, from 1 to 12 periods. The dots fall steadily from 6.91 to 6.39. Those for one, two and three periods are hollow, because cheating pays there; the rest are filled. The dot at four periods, 6.70, is circled as the best. A dashed line at 6.03 marks tariffs for ever.](assets/06-05-fig1.svg)

*Every extra period of tariffs costs both sides, so stop at the first length that works ($\delta = 0.95$, $h = 0.9$, $f = 0.05$).*

## Worked examples

**Example 1 (clean): how long a trade war?** Take $\delta = 0.95$, $h = 0.9$, $f = 0.05$. The right side of Result 1 must reach 2.5.

- $T = 3$: $1 - \delta^3 = 0.1426$, so $\dfrac{0.95 \times 0.85 \times 0.1426}{0.05 + 0.0475 \times 0.1426} = \dfrac{0.1152}{0.0568} = 2.03$. Cheating pays.
- $T = 4$: $1 - \delta^4 = 0.1855$, so $\dfrac{0.1498}{0.0588} = 2.55$. Nobody cheats.

So $T = 4$, and the average payoff is $5 + 0.1/0.0588 = 6.70$, against 6.03 under permanent tariffs. On average a false alarm comes after 20 open periods, and 4 of war follow. Nobody ever cheats, yet one period in six is spent in a trade war.

With $f = 0.10$ the best length is 6 (the right side is 2.40 at $T = 5$, 2.68 at $T = 6$), the average payoff 6.33, and 6 periods in 16 go to war.

**Example 2 (hard): a priced exit.** No noise; $\sigma = 4$, $\pi = 0.2$, $m = 6$. The honest-use band is $5 \le m < 9$.

- *No exit.* Each country bears half the shocks: $\bar u = 7 - 0.2 \times \frac{4}{2} = 6.6$. Staying open through one gives up $5 + 4 = 9$ now to protect $6.6 - 5 = 1.6$ a period, so it needs $\delta \ge 9/10.6 \approx 0.849$.
- *With the clause.* Payments cancel on average, and each shock costs the two together 1, so $\bar u = 7 - 0.2 \times \frac{1}{2} = 6.9$. Paying 6 to protect 1.9 a period needs $\delta \ge 6/7.9 \approx 0.759$.

The clause pays more and asks for less patience. Now misprice it. At $m = 3$ shutting is better in every period, whatever the other does ($12 - 3 > 7$, and $5 > 1 + 3$). Both use the clause always, the payments cancel, and the agreement is a tariff war with invoices. At $m = 10$ nobody uses it.

Here the model stops. It counts a payment of 6 the same in a crisis as in calm, but a government that cannot afford an open market may be unable to afford the bill.

## Watch out

- **You might think** a trade war proves that someone cheated, but actually in this equilibrium every war is a false alarm. The signal's job is to deter, not to convict.
- **You might think** $h = 0.9$ means that bad news is 90 percent likely to be cheating, but actually $h$ is the chance of bad news *given* cheating.
- **You might think** a gentler treaty is always better, but actually below the shortest effective length cheating pays, and the picture's hollow dots are never earned.

## One-liner

> When evidence is noisy the innocent pay for every punishment, so punish as briefly as deterrence allows; and when a government sometimes cannot keep its word, sell it an exit, too dear for calm times and cheap enough for a crisis.

## Problems

**P1 (🟢)** *(Formal.)* Jaldrune and Vadrimont sign a new treaty on farm goods. Per period, each gets 8 if both markets are open and 5 if both are shut; a country that shuts alone gets 13 and the other 2. Barriers are hidden. News at the end of a period is bad with probability $f = 0.05$ if both were open and $h = 0.95$ if one cheated. After bad news both raise tariffs for $T$ periods, then reopen. The discount factor is $\delta = 0.9$. Nobody cheats if and only if

$$\frac{13-8}{8-5} \;\le\; \frac{\delta(h-f)(1-\delta^T)}{1-\delta+\delta f(1-\delta^T)} .$$

(a) Find the shortest punishment that deters.

(b) The average payoff per period is $5 + \dfrac{3(1-\delta)}{1-\delta+\delta f(1-\delta^T)}$. Compute it at the length you found, and for tariffs that last for ever. Which treaty should they sign?

**P2 (🟡)** *(Exegetical.)* An **invented**, unsigned op-ed from a Jaldrune newspaper:

> "[1] An escape clause is a hole in the hull. [2] A partner who raises a tariff has broken its word, and we can always see when it does. [3] So the safest treaty has no exits and punishes every breach for ever."

The conclusion [3] needs two assumptions, one of them stated and one silent. Name both, and say what goes wrong with the treaty in [3] when each fails. 100 words or fewer.

**P3 (🔴)** *(Formal (a) · Exegetical (b).)* Payoffs are those of P1, but now every tariff is seen. In some periods one country is hit by a political shock, seen by both, that makes keeping its market open cost it an extra 2.5 in that period. An escape clause lets a country shut its market for one period if it pays the other $m$. Assume that the payment is always made, that the other market stays open, and that an indifferent country keeps its own market open.

(a) For which payments is the clause used when, and only when, there is a shock? Is escape then good for the two countries together, and does the answer depend on $m$?

(b) Suppose instead that the agreement lets the country hit raise its tariff *without paying* for three years, provided it shows serious injury to its industry from an absolute rise in imports. What has replaced the payment, and what must be true of the replacement for the clause to work? 80 words or fewer.

<details>
<summary>Solutions</summary>

**P1** *(Formal.)*

(a) The left side is $5/3 \approx 1.667$. The numerator's constant is $0.9 \times 0.90 = 0.81$, and the denominator is $0.1 + 0.045(1-\delta^T)$.

- $T = 1$: $1 - \delta = 0.1$, so $0.081/0.1045 = 0.78$. Too small.
- $T = 2$: $1 - \delta^2 = 0.19$, so $0.1539/0.10855 = 1.42$. Too small.
- $T = 3$: $1 - \delta^3 = 0.271$, so $0.21951/0.112195 = 1.96$. Enough.

The shortest punishment that deters lasts **three periods**.

(b) At $T = 3$: $5 + 0.3/0.112195 = 7.67$. For ever ($\delta^T \to 0$): $5 + 0.3/0.145 = 7.07$. Both treaties deter, since the right side rises with $T$. They should sign the three-period one, which is worth 0.6 a period more to each.

**Must hit, strict:**

- The test is the first $T$ at which the right side reaches $5/3$, not the $T$ that makes it largest.
- Both treaties stop cheating, so the only difference between them is how much open trade is lost to false alarms.

**Wrong turns:** Using $h = 0.95$ where $h - f = 0.90$ belongs: bad news comes 5 percent of the time anyway, and only the difference deters. Choosing the permanent punishment "to be safe": cheating is already deterred at three periods, so extra severity buys nothing and is paid for after every false alarm.

---

**P2** *(Exegetical.)*

**Must hit, strict:**

- The stated assumption is in [2]: breaches are always seen (perfect signals). If honest trade sometimes looks like cheating, a punishment that lasts for ever is set off sooner or later although nobody cheated. The shortest punishment that deters pays more.
- The silent assumption: no government ever faces a shock so large that it would rather break the treaty than keep its market open. If one does, a treaty with no exit is broken outright at that shock, and punishment for ever ends it. A priced exit is used, paid for, and the treaty goes on.

**Accept also:** [1] is right about a *free* or underpriced exit, which would be used in calm periods too. That is an argument for a price, not for no clause.

**Wrong turns:** "Forgiveness is kinder" or "friends should trust each other": the argument is about payoffs, and holds for two countries that care only for themselves. Saying that permanent punishment fails to deter: it deters if any length does. Its fault is what it costs when nobody has cheated.

**Model answer:** First, [2] assumes perfect signals. If trade sometimes falls for innocent reasons, some false alarm will set off the permanent punishment, and the treaty ends though nobody cheated; a short punishment that still deters pays both more. Second, the op-ed silently assumes that no government ever meets a crisis in which keeping its market open costs more than losing the treaty. When one does, a treaty without exits is simply broken, and for good. A priced exit would have been used, paid for, and closed again. Only a free exit is a hole in the hull.

---

**P3** *(Formal (a) · Exegetical (b).)*

(a) A country that uses the clause gets $13 - m$ in that period. In a calm period staying open pays 8, so it does not use the clause if and only if $13 - m \le 8$, that is $m \ge 5$. In a shock staying open pays $8 - 2.5 = 5.5$, so it uses the clause if and only if $13 - m > 5.5$, that is $m < 7.5$. The clause is used when, and only when, there is a shock if and only if

$$5 \le m < 7.5 .$$

*Together.* In a shock period the two get $16 - 2.5 = 13.5$ if the market stays open, and $(13 - m) + (2 + m) = 15$ if it shuts. Escape is better for the two by 1.5. The payment cancels, so the answer does not depend on $m$. The size of $m$ decides only *when* the clause is used.

**Must hit, strict (a):**

- Two separate comparisons, calm and shock, each giving one end of the band.
- The payment is a transfer: it drops out of the joint total.

**Must hit, strict (b):**

- What replaces the price is a *test*: the finding of serious injury from an absolute rise in imports.
- The test must do the price's job, telling true shocks from false claims. So it must be hard to pass, or costly to fake, without a real shock, for instance because someone other than the claimant reviews it.
- If it cannot do that, what is left is an exit at a price of zero, below the lower limit of 5, and the clause will be used in calm periods too.

**Wrong turns:** In (a), subtracting $m$ from the joint total. In (b), concluding that a free exit must always be abused: the price is not the only way to sort. Or concluding that no payment means no obligation: the rule asks for a different proof of need, not for none.

**Model answer (b):** A test has replaced the price: instead of paying, the country must show that rising imports seriously injure its industry. That works only if the test sorts real shocks from false claims as a payment would. The finding must be hard to produce without a real shock, for instance because someone else reviews it. If a government can write its own finding, the exit costs nothing, below the lower limit of 5, and will be used in calm periods too.

</details>

## Flashback

**From Lesson [6.3](06-03-two-level-games.md) (Two-level games):** *(Formal (a) · Exegetical (b).)* Invented Lordrith and Halskarn divide a pie of 1. First Lordrith passes a public law: no agreement giving it a share below $L$ can be ratified. Halskarn then offers a share $x$, take it or leave it, and Lordrith's executive signs or refuses. Ending without a deal is worth a share $e = 0.05$ to her and $1 - M$ to Halskarn, which therefore concedes at most $M$. Halskarn knows $M$; when the law is passed, Lordrith knows only that $M$ is uniform on $[0.25, 0.85]$. Anyone indifferent says yes.

(a) Which $L$ gives the executive the largest average gain over no deal? How often will there then be no deal?

(b) Suppose $M$ turns out to be 0.4. Is the failure an involuntary defection? Compared with having no law at all, who has lost by it, and how much? One line each.

<details>
<summary>Solution</summary>

(a) Once $L > e$ is law, Halskarn offers exactly $L$ if $L \le M$, and otherwise there is no deal. Below $L = 0.25$ a deal is certain, so raising $L$ is pure gain. From there on the average gain is

$$(L - 0.05)\,\Pr(M \ge L) = (L - 0.05)\,\frac{0.85 - L}{0.6}.$$

The derivative is zero when $0.85 - L = L - 0.05$, so $L = 0.45$. There is no deal when $M < 0.45$, with probability $\frac{0.45 - 0.25}{0.6} = \frac13$. The average gain is $0.40 \times \frac23 \approx 0.27$.

**Must hit, strict (a):**

- $L = 0.45$ and $\frac13$. The [law sets the price](../reference.md#ratification-constraint), so a higher $L$ earns more if Halskarn can afford it, and is affordable less often.

**Must hit, strict (b):**

- No. Nothing was signed: $0.45 > 0.4$ is [no overlap](../reference.md#no-overlap).

- Halskarn has lost 0.35. Without the law it would have offered 0.05 and kept 0.95; now it keeps 0.6.

- The executive has lost nothing: that offer of 0.05 was worth no more to her than no deal.

**Wrong turns:** taking the lesson's $x^* = \frac{M + \underline L}{2}$ and putting in 0.85 and 0.25, which gives 0.55. That is the offer of a foreign side unsure of the *legislature*; here the legislature's side is unsure of the foreigner. Saying "the harder the better": at $L = 0.85$ there is almost never a deal.

**Model answer (b):** It is no agreement, not an involuntary defection, because nobody signed. Halskarn has lost $0.95 - 0.60 = 0.35$. The executive has lost nothing, since without the law she would have been offered exactly what no deal is worth to her.

</details>

## Connections

- **Backward:** [6.4](06-04-trade-agreements-as-repeated-games.md) capped the punishment and assumed that everyone sees who cheated; this lesson drops that and finds a reason to want the cap. [`political-economy` 3.3](../../political-economy/lessons/03-03-the-commons-and-common-pool-resources.md) let cheating go unseen and named misperceived violations as the case it left out, and [`grad-game-theory` 3.3](../../grad-game-theory/lessons/03-03-repeated-games-finite-infinite.md) supplies the trigger strategies and the one-deviation test. Bad news here is a signal whose accuracy matters, like the opposition's in [6.1](06-01-the-democratic-peace-formally-what-an-opposition-reveals.md) ([signal accuracy](../reference.md#signal-accuracy)); there it moves a belief, here it only triggers a rule.
- **Forward:** [6.6](06-06-interdependence-and-conflict.md) asks whether trade that agreements like these protect makes war less likely.
- **Sideways:** [`international-relations` 3.1](../../international-relations/lessons/03-01-liberal-institutionalism.md) says in words that regimes supply information and [5.5](../../international-relations/lessons/05-05-the-imf-world-bank-and-wto-as-organizations.md) describes the WTO's organs; this lesson puts a value on the information. The payment that makes the partner whole is the contract lawyer's efficient breach, whose moral critics are heard in [`philosophy-of-debt` 1.4](../../philosophy-of-debt/lessons/01-04-contract-debt-and-the-duty-to-repay.md). A worker docked for a bad result that was bad luck is in the same position: [`grad-micro` 5.4](../../grad-micro/lessons/05-04-moral-hazard-principal-agent.md) has hidden action between two parties to a contract. What a surge of imports does to a region, the shock an escape clause is written for, is [`international-economics` 3.6](../../international-economics/lessons/03-06-import-shocks-and-adjustment.md). A cartel that cannot see its members' prices has the same problem and the same cure: [`industrial-organization` 4.2](../../industrial-organization/lessons/04-02-secret-cuts-and-price-wars.md).
