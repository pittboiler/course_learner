# Institutions & Development · Lesson 2.4: De jure and de facto power

> ⏱ ~15 min · Module 2: Democratization and credible commitment · Builds on: [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md), [`political-economy` 3.2](../../political-economy/lessons/03-02-olsons-logic-of-collective-action.md), [`political-economy` 4.4](../../political-economy/lessons/04-04-regulatory-capture.md), [`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md), [`history-of-debt` 4.3](../../history-of-debt/lessons/04-03-debt-peonage-after-slavery.md) · Unlocks: [2.5](02-05-coups-and-consolidation.md), [3.1](03-01-selectorate-theory.md), [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md)

## Why this matters

After the American Civil War slavery was abolished and the freedmen got the vote. On paper, power had moved about as far as a reform can move it. "Persistence of Power, Elites, and Institutions" (*American Economic Review*, 2008), by Daron Acemoglu and James Robinson (AR from here on), asks about what, on their reading, did not move: large plantations, low wages and the repression of labour lasted for decades. [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md) argued that the [franchise is a commitment](../reference.md#franchise-as-commitment) because it hands over future decisions. So how can the vote change hands and the outcome stay put?

## The idea

Split power in two. [De jure power](../reference.md#de-jure-power) is what institutions allocate: votes, seats, offices, vetoes. [De facto power](../reference.md#de-facto-power) is what a group can bring to bear whatever the rules say, because it has money, weapons, or the ability to act together. [2.1](02-01-the-elite-the-citizens-and-the-revolution-constraint.md) met both in passing. There the citizens' threat of revolution was de facto power, strong for a season and then gone; the franchise turned it into de jure power, which lasts.

Now look at the group that lost the vote. It still has its money, and it has a new reason to spend it: on bribes, on parties, on hired muscle. AR's point is that a change in de jure power itself creates the incentive to invest in de facto power, and that the investment can undo part of the change, or all of it. That is their account of the [South after emancipation](../reference.md#us-south-after-emancipation), where their list of means runs from labour markets with, in effect, one buyer to curbs on mobility, disenfranchisement and violence. [`history-of-debt` 4.3](../../history-of-debt/lessons/04-03-debt-peonage-after-slavery.md) tells that story, including the dispute over how much of the binding was done by [debt itself](../../history-of-debt/reference.md#crop-lien-lock-in). This lesson takes the logic.

## The model

This is a one-period teaching version of AR's model. Theirs runs for ever and lets today's winner choose tomorrow's regime. The offset works the same way in both; where the two differ, we say so.

**Players and timing.** The regime is given: $d = 0$ in nondemocracy (N), $d = 1$ in democracy (D). One economic institution is to be settled, say, who may hold a port licence. An elite of $M$ members would gain $\Delta$ in total from its preferred version, shared equally. Each member $i$ first chooses how much to spend on de facto power, $k_i \ge 0$, all at the same time. Then a shock $\omega$ is drawn: how well the citizens happen to organize this time. The stronger side then sets the institution.

**The contest.** With $K = \sum_i k_i$, the elite win if

$$aK \;\ge\; \eta d + \omega .$$

Here $a$ is how effective the elite's money is, and $\eta > 0$ is the advantage that democracy's rules give the citizens. If $\omega$ is logistic, centred on zero, the elite win with probability

$$p = \Lambda(z), \qquad z = aK - \eta d, \qquad \Lambda(z) = \frac{1}{1+e^{-z}} .$$

This is the sigmoid of a neural network's output unit. De jure power enters as a bias term, $-\eta$, and $K$ is an input the elite can buy at a constant price. Call the whole thing [investment in de facto power](../reference.md#investment-in-de-facto-power).

**Payoffs.** Member $i$ gets $\frac{\Delta}{M}\,p - k_i$. The citizens spend nothing. They are [Olson's](../../political-economy/reference.md#olsons-logic) large group, each with a stake too small to be worth a contribution. AR derive this from the citizens' numbers (their Lemma 1); we assume it.

**Solving it.** One more unit of spending raises $z$ by $a$, and so raises $p$ by $a\Lambda'(z) = a\,p(1-p)$. The member's own gain from it is $\frac{\Delta}{M}\,a\,p(1-p)$. Members stop when that equals the unit it costs:

$$p^*(1-p^*) = \frac{M}{a\Delta} .$$

If $a\Delta \le 4M$, spending never pays for itself, and the vote has its full effect. If $a\Delta > 4M$, there are two roots, one on each side of $\tfrac12$. The lower one is a trap: there the sigmoid is still getting steeper, so a little more spending pays even better. The equilibrium is the upper root:

$$p^* = \tfrac12\left(1 + \sqrt{1 - \frac{4M}{a\Delta}}\right), \qquad z^* = \ln\frac{p^*}{1-p^*} .$$

Total spending is whatever gets $z$ to $z^*$: $K_N = z^*/a$ in nondemocracy and $K_D = (z^* + \eta)/a$ in democracy. As with equal members in [`political-economy` 3.2](../../political-economy/lessons/03-02-olsons-logic-of-collective-action.md), only the total is pinned down; like AR, we take the equal split. One check remains in democracy, where a member might do better by spending nothing at all. At moderate $\eta$ that does not pay; Example 2 finds where it does.

**Result ([invariance](../reference.md#invariance-result)).** Let $a\Delta > 4M$. If the elite's money is equally effective under both regimes, and $\eta$ is not so large that a member would rather spend nothing, then the equilibrium in which the elite spend has the same $p^*$ in democracy and nondemocracy. Each elite member simply spends [$\eta/(aM)$ more](../reference.md#extra-spending-in-democracy) in democracy.

*In words:* if money works as well under the new rules as under the old, changing the rules changes the elite's bill and not the outcome.

The reason is visible in the first-order condition: $\eta$ is not in it. The stake and the price of influence fix how much power the elite want; de jure power fixes only what that much power costs. The name is AR's (their Corollary 1). The general mechanism is the [offset](../reference.md#offset-of-de-jure-change), and invariance is the case where the offset is full. The extra spending is [rent dissipation](../../political-economy/reference.md#rent-dissipation), so far as it burns real resources.

**Comparative statics.** Only the ratio $M/(a\Delta)$ matters for $p^*$.

- *Stake and cohesion.* $p^*$ rises with $\Delta$ and falls with $M$: when more members share the same prize, each one's slice is worth less effort. This is [group size](../reference.md#de-facto-power-and-group-size) working inside the elite.
- *[Limits on de facto power](../reference.md#limits-on-de-facto-power).* Suppose democracy also makes elite money less effective, $a_D < a_N$, through campaign-finance rules, say, or a police force that cannot be hired. Then $p_D < p_N$, and the offset is partial. AR's Propositions 1 and 2 give the same signs for $\Delta$, $M$ and $a$.
- *The size of $\eta$.* Here it does nothing to $p^*$. In AR's full model, with money equally effective in both regimes, it does something odder. Losing means facing a costly democracy again tomorrow, so a larger $\eta$ makes the elite fight harder and raises $p^*$, until $\eta$ is so large that democracy can become permanent.

For reform programmes, AR draw the lesson themselves. A political reform is likely to change economic outcomes if it shifts de jure power massively, or if it comes with something that lowers $a$ or $\Delta$.

**Captured democracy.** AR then make political institutions harder to overturn than economic ones. Democracy can now survive while the elite keep getting the economic institutions they want, under some conditions more often than in nondemocracy (their Proposition 3). They call this [captured democracy](../reference.md#captured-democracy). In our version its probability is simply $p_D$. It is [regulatory capture](../../political-economy/reference.md#regulatory-capture) raised from one agency to a whole regime.

**Where the model runs out.** Four assumptions do the work.

- *A constant price and a fixed advantage.* Each unit of spending costs the same, and democracy adds a fixed amount to the citizens' side. AR note that full invariance depends on both. If influence gets dearer as you buy more of it, the offset is partial.
- *The citizens never organize.* Unions and mass parties are de facto power too, and [`comparative-politics` 4.3](../../comparative-politics/lessons/04-03-structural-paths-classes-and-democracy.md) reports the case that [the organized working class](../../comparative-politics/reference.md#working-class-as-democratizer) was the most consistent force for democracy. AR note that the results change character without the numbers that keep citizens from investing.
- *The noise is logistic.* Invariance survives other single-peaked shocks. The thresholds in Example 2 do not.
- *The regime is fixed.* So the model cannot show elite money taking back the vote itself, though disenfranchisement is on AR's own list for the South.

The evidence is mixed, as AR report it. They count nineteenth-century Britain as a case where democratization did change policy. Across countries, Dani Rodrik (1999, on wages) is among those who find that political institutions matter for economic outcomes; Casey Mulligan, Ricard Gil and Xavier Sala-i-Martin (2004) are among those who find no systematic policy differences between democracies and dictatorships. A finding of no difference, moreover, has two readings. Perhaps the regimes differ little in de jure power to begin with, which is how AR describe the view of Mulligan and Kevin Tsui (2006). Or they differ a lot, and spending undoes it. Both predict the same outcomes. Only the second predicts that elites spend more in democracies.

## Picture

![The logistic curve of the elite's chance of winning against their net power, rising from near 0 to near 1. Two horizontal arrows below the curve end at the same net power, about 2.06, where the chance is 0.887. The nondemocracy arrow starts from 0 and the democracy arrow starts 2 units further left, at minus 2, so it is longer by exactly that amount.](assets/02-04-fig1.svg)

Democracy moves the elite's starting point back by $\eta$, and they walk the extra distance to the same place (numbers from Example 1).

## Worked examples

**Example 1 (clean): invented Selkhaven.** Four shipping families stand to gain $\Delta = 40$ in total from keeping port licences closed. Their money has effectiveness $a = 1$. A new franchise gives the citizens $\eta = 2$.

- *Chance of winning.* $p^*(1-p^*) = 4/40 = 0.1$, so $p^* = \tfrac12(1+\sqrt{0.6}) \approx 0.887$ and $z^* \approx 2.063$, under either regime.
- *Nondemocracy.* Total spending 2.063, or 0.516 each. A family's payoff is $10 \times 0.887 - 0.516 \approx 8.36$.
- *Democracy.* Total spending 4.063, or 1.016 each, exactly $\eta/(aM) = 0.5$ more. Payoff about 7.86. A family that spent nothing while the others paid would get 7.40, so nobody drops out.

Did the franchise do nothing? If the families had gone on spending 0.516 each, their chance would have fallen to about 52 percent. The vote was worth a great deal. They paid to cancel it, and the citizens get open licences with probability 0.113, as before.

**Example 2 (hard): invented Vothmere.** The same $M$, $\Delta$ and $\eta$, and $a_N = 1$.

*Limits on money.* A reform cuts the effectiveness of elite spending in democracy to $a_D = 0.8$. Now $p(1-p) = 4/32 = 0.125$ and $p_D \approx 0.854$, against $p_N \approx 0.887$. Each family spends 1.176, more than twice the 0.516 of nondemocracy, and wins less often: a partial offset.

*Very strong de jure power.* Put $a_D$ back to 1 and raise $\eta$ instead. Each family's bill, $(2.063 + \eta)/4$, climbs with it, while its expected prize stays at $10 \times 0.887 = 8.87$. At $\eta \approx 33.4$ the bill has eaten the prize. Beyond that a family does better by spending nothing, the invariant equilibrium is gone, and with nobody spending the elite's chance is close to zero.

*Where it stops giving an answer.* From $\eta \approx 6.8$ upward, zero spending by everyone is also an equilibrium, because no family will carry the whole bill alone. (Below that, one would: the elite are a [privileged group](../../political-economy/reference.md#privileged-intermediate-latent-groups).) So between 6.8 and 33.4 there are two equilibria, one captured and one not. Which one holds depends on whether each family expects the others to pay, and the model does not say. AR meet the same gap: in their model, whether democracy becomes permanent may turn on expectations.

## Watch out

- **You might think invariance says institutions do not matter, but actually** the vote has real force here, and is cancelled only at a price and only under the stated conditions. That differs from the [window-dressing view](../../comparative-politics/reference.md#institutions-as-window-dressing) of autocrats' parliaments, on which the institution had little force of its own to cancel.
- **You might think a captured democracy is a backsliding one, but actually** they are [different](../reference.md#capture-vs-backsliding). Capture leaves the rules alone and buys the outcomes. In [executive aggrandizement](../../comparative-politics/reference.md#executive-aggrandizement) an elected incumbent rewrites the rules.
- **You might think de facto power belongs to elites and de jure power to citizens, but actually** either side can hold either. A crowd in the square is de facto power, and a landlords' upper house is de jure.

## One-liner

> A reform that moves formal power changes the outcome only if the losers cannot buy back, at the old price, what the rules took away.

## Problems

**P1 (🟢)** *(Formal.)* In invented Selkhaven, nine merchant houses would gain $\Delta = 200$ in total, shared equally, from keeping the port's contracts closed. Their spending has effectiveness $a = 0.5$ under either regime, and democracy gives the citizens $\eta = 3$.

(a) Find $p^*$, each house's spending and each house's payoff in nondemocracy and in democracy.

(b) Suppose the houses had not reacted, and had kept their nondemocratic spending after the franchise. What would their chance of winning have been? In one sentence, say what the gap between this number and $p^*$ measures.

**P2 (🟡)** *(Formal (a)–(b) · Exegetical (c).)* Invented Vothmere is a democracy with $\eta = 0.5$. Two mining families stand to gain $\Delta = 12.5$ in total from the pay rules they prefer, and $a = 1$. In each part take the equilibrium in which every family spends.

(a) Find $p^*$ now. Then find it after a third family is admitted to an equal share of the same $\Delta$.

(b) Go back to two families. A campaign-finance law cuts the effectiveness of their money to $a_D = \tfrac23$. Find $p^*$, and compare it with (a).

(c) In three sentences or fewer: is each change a change in de jure or in de facto power, and why does each one move $p^*$ when a larger $\eta$ would not?

**P3 (🔴)** *(Exegetical.)* An **invented** programme note for Selkhaven, by the consultant Brodavan:

> Every adult in Selkhaven can now vote, yet port contracts and dock wages are still set the way a few shipping families like them. The cause is a weak electoral system. We will fund an independent electoral commission, a clean voter roll and an audited count. Once each vote is cast and counted, power will rest with the majority, and within a decade contracts and wages will follow the majority's wishes.

Read the programme as raising $\eta$ from 1 to 2 and changing nothing else. Take three families, $\Delta = 16$ and $a = 1$. In 150 words or fewer, diagnose the prediction in the lesson's terms. Say which kind of power the programme moves, what the model says happens to outcomes and to the families' spending (with numbers), which assumption carries that answer, and one thing the programme could add that would make its prediction more likely to hold.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) The first-order condition is $p^*(1-p^*) = \frac{M}{a\Delta} = \frac{9}{0.5 \times 200} = 0.09$, in both regimes. So $p^* = \tfrac12(1 + \sqrt{1 - 0.36}) = \tfrac12(1 + 0.8) = 0.9$ (the other root, 0.1, is on the steepening part of the curve). Then $z^* = \ln 9 \approx 2.197$.

Nondemocracy: $K_N = 2.197/0.5 \approx 4.394$, or 0.488 per house. Payoff $\frac{200}{9} \times 0.9 - 0.488 = 20 - 0.488 \approx 19.51$.

Democracy: $K_D = (2.197 + 3)/0.5 \approx 10.394$, or 1.155 per house. Payoff $20 - 1.155 \approx 18.85$.

Check: the extra spending is $\eta/(aM) = 3/4.5 \approx 0.667$ per house. A house that spent nothing in democracy while the other eight paid would get about 18.55, so nobody drops out.

(b) With $K$ still 4.394, $z = 2.197 - 3 = -0.803$ and $p = \Lambda(-0.803) \approx 0.31$. The gap between 0.31 and 0.9 measures the offset: what the franchise would have done, and what the houses' extra spending undid.

**Must hit, strict:**

- $p^* = 0.9$ in both regimes, because $\eta$ is not in the first-order condition.

- Spending higher in democracy by exactly $\eta/(aM)$, and payoffs lower by the same amount.

- (b) holds $K$ fixed and moves only $\eta$.

**Wrong turns:** reporting a lower $p^*$ in democracy "because the citizens are stronger", which is (b)'s number and not an equilibrium; dropping $a$ when turning $z^*$ into spending; taking the lower root.

---

**P2** *(Formal (a)–(b) · Exegetical (c))*

(a) Two families: $p(1-p) = 2/12.5 = 0.16$, so $p^* = \tfrac12(1 + \sqrt{0.36}) = 0.8$.

Three families: $p(1-p) = 3/12.5 = 0.24$, so $p^* = \tfrac12(1 + \sqrt{0.04}) = 0.6$.

(b) $p(1-p) = \dfrac{2}{\tfrac23 \times 12.5} = 0.24$, so $p^* = 0.6$, the same as with three families. Only the ratio $M/(a\Delta)$ matters, and adding half as many members again raises it by as much as cutting $a$ by a third.

**Must hit, strict (a)–(b):**

- 0.8, 0.6 and 0.6.

- $\eta = 0.5$ is not used. It would be needed only to find spending.

**Must hit, strict (c):**

- Both are changes in the elite's de facto power: its cohesion in (a), the effectiveness of its money in (b). The vote's weight, $\eta$, has not moved.

- Both enter the first-order condition, so they change how much power a family finds worth buying.

- $\eta$ is not in that condition. It changes only how much spending it takes to reach the same $p^*$.

**Wrong turns:** calling the finance law a de jure change because it is a law. It is a rule, but it works by blunting money, not by adding to the citizens' votes and offices. Thinking a third family makes the elite stronger because it adds a payer: it also dilutes every share.

**Model answer (c):** Both change de facto power: the first makes the elite less cohesive, the second makes its money less effective. Each changes what a family gains from one more unit of spending, so the families stop at a lower chance of winning. A larger $\eta$ leaves that gain, as a function of $p$, untouched, so the families pay more and return to the same $p^*$.

---

**P3** *(Exegetical)*

The numbers: $p(1-p) = 3/16 = 0.1875$, so $p^* = \tfrac12(1 + 0.5) = 0.75$ before and after. With $z^* = \ln 3 \approx 1.099$, each family spends $2.099/3 \approx 0.70$ before and $3.099/3 \approx 1.03$ after: a third of a unit more, or nearly half as much again.

**Must hit, strict:**

- *What moves:* de jure power, $\eta$, from 1 to 2.

- *What the model predicts:* the families still get their way with probability 0.75, and each spends about 1.03 instead of 0.70. The rules change; the odds on contracts and wages do not.

- *The assumption:* the families' money works as well after the programme as before ($a$ unchanged), so they can buy back what the vote took. Credit also for adding that the citizens do not organize, or that influence has a constant price.

- *What to add,* any one: something that lowers $a$ (finance rules, a police force and parties that cannot be bought); something that lowers $\Delta$ (competition that shrinks the gain from closed contracts); citizens organized enough to spend on their own side; or a shift in $\eta$ so large that the families stop paying.

**Wrong turns:** "it fails because the families are corrupt", which names no mechanism; "it works because voters are the majority", which repeats the note's own step from votes to outcomes; concluding that an honest count is worthless, when the model speaks only about who wins this contest. If you argued that the commission would also make votes harder to buy, that is a good point, but it is a claim about $a$, not $\eta$, and the note does not make it.

**Model answer:** The programme moves de jure power: it raises the weight of votes, $\eta$, from 1 to 2. The note then steps from votes to outcomes and leaves out the losers' reply. In the model each family compares its own gain from more influence with the cost, and $\eta$ is not in that comparison. So the families still win with probability 0.75, and each spends about 1.03 instead of 0.70 to do it. The programme changes their bill, not the odds on contracts and wages. What carries this is the assumption that their money works as well under a clean count as under a dirty one, while citizens stay unorganized. The prediction would be more likely to hold if the programme also blunted the money, with enforceable limits on party finance, or cut the prize by opening the port to competitors.

</details>

## Flashback

**From Lesson [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md) (Why promises fail and the franchise does not):** *(Formal (a) · Exegetical (b).)* In invented Iskaroth an elite of population share $s = 0.25$ holds $\theta = 0.7$ of income (mean 1). At tax $\tau$ a person with income $y$ gets $y(1-\tau) + \tau - \tau^2/2$. A revolution destroys $\mu = 0.63$ of income in every period and leaves the elite nothing; $\beta = 0.8$. The square is full in period 1 and never again. The elite's spokesman: "Your favourite tax today, and our promise of it for the next two years, not just for one. A longer promise is a better promise."

(a) Find the citizens' total payoffs from a revolution, this offer and the franchise, in the two-period game and with a third period added. What do the elite do in each?

(b) In 60 words or fewer: what does the third period add to the offer, and what to a revolution?

<details>
<summary>Solution</summary>

(a) $y_c = 0.3/0.75 = 0.4$ and $\tau^p = 0.6$, so a period at $\tau^p$ is worth $0.4 + 0.18 = 0.58$; $r = 0.37/0.75 \approx 0.493$. Once the square is empty the elite set $\tau = 0$, so the offer pays $0.58$ once and $0.4$ in every later period.

| | Two periods | Three periods |
|---|---|---|
| Discounted weights | $1 + 0.8 = 1.8$ | $1 + 0.8 + 0.64 = 2.44$ |
| Revolution | $1.8r = 0.888$ | $2.44r \approx 1.204$ |
| Offer | $0.58 + 0.8(0.4) = 0.900$ | $0.58 + 1.44(0.4) = 1.156$ |
| Franchise | $1.8(0.58) = 1.044$ | $2.44(0.58) \approx 1.415$ |

With two periods a transfer today is enough: the elite concede and keep power. With three it fails and the franchise works, so they extend the vote and get $2.44 \times 1.54 \approx 3.76$ rather than 0.

**Must hit, strict (a):**

- The offer is valued with $\tau = 0$ in every period after the first, whatever was promised.

- The offer beats a revolution with two periods and loses with three; the franchise beats it in both.

**Must hit, strict (b):**

- To the offer, only untaxed income: the [promise](../reference.md#non-credible-promise) for that year is worth nothing. To a revolution, another year of its gain.

**Wrong turns:** valuing the offer at $0.58$ in every period, which assumes the commitment the elite lack. Carrying the result over to a square that can fill again: then transfers can be credible, and the answer turns on how often it fills.

**Model answer (b):** To the offer it adds $0.64 \times 0.4 = 0.256$, the income citizens would have had with no promise at all. To a revolution it adds $0.64r \approx 0.316$. The longer promise contains no extra credible transfer, while the longer future makes a revolution worth more.

</details>

## Connections

- **Backward:** [2.1](02-01-the-elite-the-citizens-and-the-revolution-constraint.md) packed the citizens' de facto power into one number, the cost of [revolution](../reference.md#revolution-as-reduced-form); here the elite's is a choice. [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md) assumed that the vote delivers the citizens' policy, and this lesson drops that assumption.
- **Forward:** buying outcomes is one answer to a lost vote. The other is to take the vote back by force, which is [2.5](02-05-coups-and-consolidation.md)'s [coup constraint](../reference.md#coup-constraint). [3.1](03-01-selectorate-theory.md) asks whose support a ruler needs in fact, and [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md) returns to why institutions outlast attempts to change them.
- **Sideways:** [`political-economy` 4.4](../../political-economy/lessons/04-04-regulatory-capture.md) has the same small-group advantage at work on a single regulator. In [`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md)'s [Tullock contest](../../political-economy/reference.md#tullock-contest) a de jure advantage would act like a rival's fixed effort, and the offset would be partial. [`comparative-politics` 2.4](../../comparative-politics/lessons/02-04-weak-fragile-and-failed-states.md) draws a similar line for whole states, whose legal standing ([juridical statehood](../../comparative-politics/reference.md#juridical-statehood)) can outlive their control of the ground. How a party that had lost at the polls took Mississippi back by force in 1875 is followed week by week in [`american-civil-war` 9.2](../../american-civil-war/lessons/09-02-mississippi.md).
