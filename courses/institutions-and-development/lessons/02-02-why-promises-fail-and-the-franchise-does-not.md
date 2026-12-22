# Institutions & Development · Lesson 2.2: Why promises fail and the franchise does not

> ⏱ ~15 min · Module 2: Democratization and credible commitment · Builds on: [2.1](02-01-the-elite-the-citizens-and-the-revolution-constraint.md), [1.3](01-03-the-commitment-problem.md), [`grad-game-theory` 3.2](../../grad-game-theory/lessons/03-02-backward-induction-subgame-perfection.md), [`comparative-politics` 4.4](../../comparative-politics/lessons/04-04-agency-and-pacts-the-transitions-paradigm.md) · Unlocks: [2.3](02-03-repression-concession-democracy-the-inverted-u.md), [2.5](02-05-coups-and-consolidation.md)

## Why this matters

In spring the main square of Bellcairn, an invented country, was full, and the ruling families promised to share their wealth this year and every year after. The crowd went home. Next spring the same families meet to set the tax rate, and the square is empty. What rate do they choose? The crowd could ask that question *before* going home, and its answer decides whether it goes. This lesson works out when such a promise is enough, when it is not, and why handing over the vote is not just a bigger promise.

## The idea

In [2.1](02-01-the-elite-the-citizens-and-the-revolution-constraint.md) the citizens' [threat of revolution](../reference.md#revolution-constraint) could force a transfer today. But a full square is [de facto power](../reference.md#de-facto-power), and it is a [window of opportunity](../reference.md#window-of-opportunity): open today, perhaps shut tomorrow. The elite will set tomorrow's tax after the window has shut, so a promise about tomorrow is only as good as their wish to keep it then.

[1.3](01-03-the-commitment-problem.md)'s ruler had the same [commitment problem](../reference.md#commitment-problem) with investors, and [`political-economy` 5.3](../../political-economy/lessons/05-03-the-meltzer-richard-model.md)'s majority had it with workers (its Example 2). [`comparative-politics` 4.4](../../comparative-politics/lessons/04-04-agency-and-pacts-the-transitions-paradigm.md) says in words that a regime's promise of concessions is cheap unless built into institutions such as elections ([pacted transition](../../comparative-politics/reference.md#pacted-transition)). Here that sentence is proved, and given its limits.

The argument is Daron Acemoglu and James Robinson's ("Why Did the West Extend the Franchise?", *Quarterly Journal of Economics*, 2000; *Economic Origins of Dictatorship and Democracy*, 2006). The Royal Swedish Academy's press release for [the 2024 economics prize](../reference.md#the-2024-prize-citation) sums up where it ends: "In the end, the only option may be to transfer power and establish democracy." That summarizes a model; it is not evidence for one.

## The model

**Players and timing.** Play 2.1's stage game twice. An elite of population share $s$ holds income share $\theta$; mean income is 1, so $y_e = \theta/s$ and $y_c = (1-\theta)/(1-s)$. A tax $\tau$, rebated equally at a deadweight cost, gives

$$V(y,\tau) = y(1-\tau) + \tau - \tfrac{\tau^2}{2}.$$

The citizens' [ideal rate](../reference.md#citizens-ideal-tax-rate) is $\tau^p = 1 - y_c$; the elite's is 0. A revolution destroys a share $\mu$ of income and dispossesses the elite, so each citizen gets $r = (1-\mu)/(1-s)$. Period 2 is discounted by $\beta = 0.9$. This is the [two-period game](../reference.md#two-period-democratization-game):

1. *Period 1, the elite* choose: the status quo ($\tau = 0$); a concession, meaning a tax $\tau_c$ now and any promise they like about period 2; or the franchise, after which the citizens set $\tau$ in both periods.
2. *Period 1, the citizens* see the choice and revolt if that pays strictly more. A revolution costs $\mu$ in both periods and leaves the elite 0.
3. *Period 2:* whoever holds the right to tax sets $\tau$. There is no second chance to revolt.

**Solve period 2 first.** With no threat, an elite still in power set $\tau = 0$, because that is their best rate and nothing they said in period 1 changes it. A promise of $\tau > 0$ fails the [one-shot deviation test](../../grad-game-theory/reference.md#trees-credibility-and-the-one-shot-deviation-principle). Be exact about what fails. The period-1 transfer is real: it is paid while the square is full. The [promise about period 2](../reference.md#non-credible-promise) is what nobody should believe. (A [non-credible threat](../../game-theory-refresher/reference.md#non-credible-threat) has the same defect.) Under the franchise the citizens hold the right to tax in period 2, and they set $\tau^p$.

**Payoffs to the citizens.** No rate gives the citizens more than $\tau^p$, so the best concession is $\tau^p$ now and 0 later:

| Revolution | Best concession | Franchise |
|---|---|---|
| $(1+\beta)\,r$ | $V(y_c,\tau^p) + \beta y_c$ | $(1+\beta)\,V(y_c,\tau^p)$ |

Now measure everything as a gain over $y_c$ per period, added up over all $1-s$ citizens. One period of revolution gains them $(1-s)(r - y_c) = \theta - \mu$. One period of $\tau^p$ gains each of them $V(y_c,\tau^p) - y_c = (\tau^p)^2/2$, and all of them

$$G = (1-s)\,\frac{(\tau^p)^2}{2} = \frac{(\theta - s)^2}{2(1-s)}.$$

So revolution is worth $(1+\beta)(\theta-\mu)$, the concession $G$, and the franchise $(1+\beta)G$.

**Result.** Let $\theta > \mu$, so that the threat is real. The concession stops the revolution if and only if $\mu \ge \mu_c$, and the franchise if and only if $\mu \ge \mu_d$, where

$$\mu_c = \theta - \frac{G}{1+\beta}, \qquad \mu_d = \theta - G < \mu_c .$$

For $\mu_d \le \mu < \mu_c$ no promise stops the revolution and the franchise does. The elite then extend it, since $(1+\beta)V(y_e,\tau^p) > 0$ and a revolution leaves them nothing.

*In words:* a promise is worth only the period in which the threat stands behind it, and the vote is worth every period.

Above the [promise threshold](../reference.md#promise-threshold) $\mu_c$ the elite concede and keep power, which is cheaper for them. Below the [franchise threshold](../reference.md#franchise-threshold) $\mu_d$ (2.1's [feasibility bound](../reference.md#concession-feasibility)) even the citizens' favourite tax in both periods falls short, and [2.3](02-03-repression-concession-democracy-the-inverted-u.md) gives the elite a harsher option.

**The band of inequality.** The same regions can be read along $\theta$. At $s = 0.1$, $\mu = 0.5$: up to $\theta = 0.5$ there is no threat; up to about $0.563$ a one-period concession is enough; from there to $0.7$ only the franchise works; above $0.7$ neither does. "Promises fail" is a claim about a band of inequality, not about every unequal society.

**What the franchise moves.** In period 1 the best concession and the franchise pay the citizens exactly the same. The whole difference is who chooses in period 2. Democratization is a [transfer of decision rights](../reference.md#transfer-of-decision-rights), and that is how it works as a [commitment](../reference.md#franchise-as-commitment): in Acemoglu and Robinson's account, transfers now cannot guarantee transfers later, while a wider franchise changes who decides later.

**Comparative statics.** The band's width is $\mu_c - \mu_d = \frac{\beta}{1+\beta}G$, which grows with the elite's income share $\theta$ and with $\beta$. [Patience hurts the promise](../reference.md#patience-and-promises): the concession works only while

$$\beta \le \beta^* = \frac{G}{\theta-\mu} - 1 .$$

**When the threat can return.** Let the game run for ever, with the threat back each period with [probability $q$](../reference.md#recurring-threat), and let each side act only on whether the threat is present now. The most the elite can then offer is $\tau^p$ in threatened periods and nothing in calm ones. For citizens in the square today that is worth $G$ now plus $qG$ in every later period, against $\theta-\mu$ in every period from a revolution:

$$G + \frac{\beta q G}{1-\beta} \ge \frac{\theta - \mu}{1-\beta} \iff q \ge q^* = 1 - \frac{1}{\beta}\Big(1 - \frac{\theta-\mu}{G}\Big).$$

*In words:* promises are as credible as the threat is frequent. At $q = 1$ the condition is the franchise's own, $G \ge \theta - \mu$. This is the paradox of the 2000 article: where the poor are organized and threaten often, the vote is *less* likely to be extended, because redistribution without it has become credible.

**Where the model runs out.** Four assumptions carry the result.

- *No coup.* The franchise is [irreversible](../reference.md#irreversible-franchise) here because the elite have no move against a democracy once it exists. [2.5](02-05-coups-and-consolidation.md) gives them one.
- *The vote delivers.* Democracy is assumed to set the citizens' rate; [2.4](02-04-de-jure-and-de-facto-power.md) lets the elite [capture](../reference.md#captured-democracy) it.
- *No reputation.* If citizens could punish a broken promise when the threat returns, as in 1.3's [repeated game](../reference.md#reputation-as-a-repeated-game), some calm-time redistribution becomes credible. The 2000 article's appendix finds that this lowers $q^*$ without removing it.
- *Fear is the motive.* Alessandro Lizzeri and Nicola Persico (*QJE*, 2004) [need no revolution at all](../reference.md#lizzeri-persico-rival): a majority of the elite may want a wider franchise because it turns politicians from favours for a few to programmes with diffuse benefits, as they argue for nineteenth-century Britain. Adam Przeworski (*British Journal of Political Science*, 2009), using a world dataset, finds that the poorer classes generally [fought their way in](../reference.md#conquered-or-granted), and that parties then treated votes for women as a tool of electoral competition. This lesson leaves open which mechanism moved which country.

## Picture

![The citizens' two-period payoffs in Bellcairn against mu, the share of income a revolution destroys, from 0.40 to 0.60. The revolution payoff falls in a straight line from about 1.27 to about 0.84. The best concession is a flat line at about 1.00 and the franchise a flat line at about 1.14. Revolution crosses the franchise line at mu of about 0.461 and the concession line at about 0.527. Between the two crossings only the franchise beats revolution, and a dot marks Bellcairn there at mu of 0.5.](assets/02-02-fig1.svg)

Two crossings make three regions: left of $\mu_d$ nothing peaceful works, right of $\mu_c$ a concession is enough, and Bellcairn sits in the band between.

## Worked examples

**Example 1 (clean): Bellcairn.** $s = 0.1$, $\theta = 0.6$, $\mu = 0.5$, $\beta = 0.9$. So $y_e = 6$, $y_c = 4/9 \approx 0.444$, $\tau^p = 5/9 \approx 0.556$, $r = 0.5/0.9 \approx 0.556$ and $V(y_c, \tau^p) \approx 0.599$.

- *Revolution:* $1.9 \times 0.556 \approx 1.056$.
- *Best concession:* $0.599 + 0.9 \times 0.444 \approx 0.999$. It fails, although the citizens get their favourite tax today.
- *Franchise:* $1.9 \times 0.599 \approx 1.138$. It works.

Check with gains: $G = 0.25/1.8 \approx 0.139$ and $\theta - \mu = 0.1$. Revolution is worth $0.19$, the concession $0.139$, the franchise $0.264$. The thresholds are $\mu_d \approx 0.461$ and $\mu_c \approx 0.527$, with $0.5$ between them.

The elite get $V(6, \tau^p) \approx 3.068$ a period under the franchise, or $5.829$ in all. That is about half of the $11.4$ they would have with no taxes and no crowd, but that is not on offer. The alternative is 0, so they extend the vote.

**Example 2 (hard): a threat that comes back.** Invented Hadrovel has $s = 0.1$, $\theta = 0.65$, $\mu = 0.55$, $\beta = 0.9$. In the two-period game it looks like Bellcairn: revolution $0.950$, concession $0.926$, franchise $1.094$. Now let the game run for ever. $G \approx 0.168$ and $\theta - \mu = 0.1$, so

$$q^* = 1 - \frac{1}{0.9}\Big(1 - \frac{0.1}{0.168}\Big) \approx 0.55 .$$

A revolution is worth $5.000$ to each citizen and the franchise $5.756$. If the threat returns with probability $q = 0.6$, promised redistribution is worth $5.084$: it holds, and the elite keep power. At $q = 0.1$ it is worth $4.244$ and fails. The incomes and the revolution are the same in both cases. What decides is how often the poor can fill the square, a number the model takes as given.

It strains further between the two. Take $q = 0.3$. If everyone expects the vote to be granted the next time the square fills, a citizen offered only a transfer today should take it and wait: that is worth $5.438$, more than revolution. So the elite would rather delay, and "grant the vote now, for certain" is not an equilibrium. The 2000 article missed this, and its authors later [corrected it](../reference.md#recurring-threat) (a note dated January 2017). For middling $q$, in Hadrovel between about $0.11$ and $0.55$, the equilibrium is in mixed strategies: the vote comes with some probability, and so may a revolution. "If promises fail, the franchise follows" is exact in the two-period game and when the threat is rare, but not in between.

## Watch out

- **You might think** the promise fails because this elite are liars, but actually character never enters. "Credible" means that keeping the promise will be in their interest when the time comes. An elite who mean every word in spring still face the same choice next year, and a cynical one are believed when $q \ge q^*$.
- **You might think** the concession is an empty gesture, but actually the period-1 transfer is paid in full, and with $\mu \ge \mu_c$ it is enough. An [announcement](../reference.md#announcement-vs-commitment) covers the rest and adds nothing.
- **You might think** the franchise wins because it gives more, but actually it gives the same today. It wins by taking tomorrow's choice away from the elite.
- **You might think** patient citizens are easier to satisfy with promises, but actually patience raises the value of what a revolution brings in later periods, which is what the promise cannot match.

## One-liner

> A promise is worth only the periods in which the threat stands behind it; the vote is worth every period, because it moves tomorrow's tax decision to the citizens.

## Problems

**P1 (🟢)** *(Formal.)* Suppose Hadrovel's elite were broader: $s = 0.3$, $\theta = 0.75$, $\mu = 0.64$, $\beta = 0.9$. Play the two-period game, with the threat in period 1 only. Find the citizens' two-period payoffs under a revolution, under the best concession and under the franchise. Which of the two stops the revolution, and what do the elite choose?

**P2 (🟡)** *(Formal (a) · Exegetical (b).)* Suppose Bellcairn's elite held a little less: $s = 0.1$, $\theta = 0.58$, $\mu = 0.5$. Play the two-period game.

(a) Find the largest $\beta$ at which a one-period concession still stops the revolution. Then show that at $\beta = 0.9$ the concession fails and the franchise works.

(b) In one or two sentences: why does more patience make the elite's offer *less* able to stop a revolution?

**P3 (🔴)** *(Formal (a) · Exegetical (b).)*

(a) A land reform leaves Hadrovel with $s = 0.15$, $\theta = 0.62$, $\mu = 0.55$, $\beta = 0.9$. The game runs for ever, the threat is present now and returns each period with probability $q$, and each side acts only on whether the threat is present. Find the smallest $q$ at which the elite can avert a revolution by redistribution alone, without the franchise.

(b) Diagnose. An invented historian, Yelvanov, writes: "Hadrovel's monarchy brought in pensions and accident insurance, never widened the vote, and never faced a revolution. That refutes the theory that only the franchise can buy off the poor." In 150 words or fewer, in the terms of the model in (a): does the model say what Yelvanov attributes to it? What does it predict for such a case, and which parameter decides? What would the case have to look like to count against the model?

<details>
<summary>Solutions</summary>

**P1** *(Formal, strict on the setup.)*

*Setup.* $y_c = 0.25/0.7 = 5/14 \approx 0.357$, $y_e = 0.75/0.3 = 2.5$, $\tau^p = 1 - y_c = 9/14 \approx 0.643$, $r = 0.36/0.7 \approx 0.514$. The threat is real: $\theta = 0.75 > 0.64 = \mu$.

*Period 2.* Under the elite there is no threat, so $\tau = 0$ and citizens get $y_c$. Under the franchise $\tau = \tau^p$.

*One period at $\tau^p$.* $V(y_c, \tau^p) = y_c + (\tau^p)^2/2 \approx 0.357 + 0.207 = 0.564$.

*Totals.*

- Revolution: $1.9 \times 0.514 \approx 0.977$.
- Best concession: $0.564 + 0.9 \times 0.357 \approx 0.885$. Less than $0.977$: it fails.
- Franchise: $1.9 \times 0.564 \approx 1.071$. More than $0.977$: it works.

*The elite.* A concession ends in revolution and 0. The franchise gives them $1.9 \times V(2.5, \tau^p) \approx 1.9 \times 1.329 \approx 2.525$. They extend the vote.

*Check with gains.* $G = 0.45^2/1.4 \approx 0.145$ and $\theta - \mu = 0.11$, so revolution is worth $0.209$, the concession $0.145$, the franchise $0.275$. Same ranking.

**Wrong turns:** Leaving the period-2 rate at $\tau^p$ under the concession, which makes it look as good as the franchise and assumes the commitment the elite lack. Charging the revolution's cost in period 1 only. Comparing the elite's payoffs before asking which options stop the revolution.

---

**P2** *(Formal (a) · Exegetical (b))*

(a) $G = 0.48^2/1.8 = 0.128$ and $\theta - \mu = 0.08$. The concession works if and only if $G \ge (1+\beta)(\theta - \mu)$, so

$$\beta^* = \frac{0.128}{0.08} - 1 = 0.6 .$$

At $\beta = 0.9$: $y_c = 0.42/0.9 \approx 0.467$, $\tau^p \approx 0.533$, $V(y_c,\tau^p) \approx 0.609$, $r \approx 0.556$. The concession gives $0.609 + 0.9 \times 0.467 \approx 1.029$, a revolution $\approx 1.056$, the franchise $1.9 \times 0.609 \approx 1.157$. So $1.029 < 1.056 < 1.157$. Equivalently, $\mu_d = 0.58 - 0.128 = 0.452 \le 0.5$, so the franchise works.

**Must hit, strict (b):**

- In period 2 the elite set $\tau = 0$, so the concession pays in one period only.

- A revolution's gain comes in both periods, so the more weight the future has, the smaller the part of that gain one transfer can match.

**Wrong turns:** (a) solving $V(y_c,\tau^p) = r$, which is the franchise's condition and has no $\beta$ in it. (b) "Patient people hold out for more": that is a bargaining story, and nobody bargains here.

**Model answer (b):** A revolution pays in both periods, while the elite's offer pays only while the threat lasts, because they set the tax to 0 in period 2. The more the citizens care about period 2, the more a revolution is worth to them, and the offer gains nothing to match.

---

**P3** *(Formal (a) · Exegetical (b))*

(a) $G = 0.47^2/1.7 \approx 0.1299$ and $\theta - \mu = 0.07$. A threatened citizen body expects $G$ now and $qG$ in each later period, against $0.07$ in every period from a revolution:

$$G\big(1 - \beta(1-q)\big) \ge \theta - \mu .$$

So $1 - 0.9(1-q) \ge 0.07/0.1299 \approx 0.539$, which gives $1 - q \le 0.461/0.9 \approx 0.513$ and $q^* \approx 0.487$.

Check: at $q = 1$ the condition is $0.1299 \ge 0.07$, which holds, so a solution exists. The franchise would work too, since $\mu_d = 0.62 - 0.1299 \approx 0.490 \le 0.55$.

**Must hit, strict (b):**

- The model does not say that only the franchise works. It says redistribution without the vote is credible when the threat returns often enough, $q \ge q^*$.

- So the parameter that decides is $q$, how often the poor can mobilize (measured against $q^*$, which depends on $\theta - \mu$, $G$ and $\beta$). Pensions without the vote are what the model predicts if Hadrovel's workers were organized and could threaten repeatedly.

- The case would count against the model if redistribution alone kept holding off a revolution where the threat was real but rare ($q$ well below $q^*$; just below it the outcome is a gamble, so one quiet episode settles nothing). Accept also: $q < q^*$ without that refinement; pensions paid through long calm spells, when the model says the elite pay nothing. If there was never a threat, the model predicts no transfer at all, so it would not explain the pensions either.

**Wrong turns:** Defending the model by claiming the pensions were ungenerous, which is not its question. Reading the model as "promises never work". Saying the absence of a revolution proves there was no threat: in the model a threat that is bought off is never carried out.

**Model answer (b):** The model does not say that. In it, redistribution without the vote is credible when the threat of revolution returns often enough, $q \ge q^*$, because the elite then face the square again and again and pay each time. If Hadrovel's workers were organized and could mobilize repeatedly, pensions without a wider vote are the prediction, not a refutation. What decides is $q$, set against a bar that depends on inequality, the cost of revolution and patience. That no revolution came tells us little, since a threat that is bought off is never seen. The case would count against the model if the workers had much to gain from a revolution but could rarely mobilize ($q$ well below $q^*$), and pensions alone kept them quiet each time. If there was never any threat, the pensions would need another explanation.

</details>

## Flashback

**From Lesson [1.5](01-05-reversal-of-fortune-and-the-rival-deep-determinants.md) (Reversal of fortune and the rival deep determinants):** *(Exegetical (a), (c) · Formal (b).)* An invented columnist on two invented former colonies: "In 1500 Heldrane had 12 people per square kilometre of arable land, and no towns. Hirvona had 3, though 8 percent of them lived in towns. So Heldrane was the richer; today it is much the poorer. That is the reversal of fortune in miniature: colonizers took Heldrane's good institutions and made them bad."

(a) Acemoglu, Johnson and Robinson (AJR, 2002) use both yardsticks. How does each rank the pair, and which do they treat with more caution, and why? Two sentences.

(b) Go by the towns. In AJR's data one more percentage point of urbanization in 1500 goes with log income 0.078 lower in 1995. What ratio of Hirvona's income to Heldrane's does that predict? Does the pair show a reversal?

(c) Correct the columnist's last sentence as AJR would. Two sentences.

<details>
<summary>Solution</summary>

**Must hit, strict (a):**

- Density puts Heldrane first; towns put Hirvona first.

- Density needs more caution: a crowded place can be a poor one. Towns are the better sign of [prosperity in 1500](../reference.md#prosperity-in-1500), because only productive farming and good transport could feed them.

**Must hit, strict (b):**

- $e^{-0.078 \times 8} = e^{-0.624} \approx 0.54$: Hirvona should be a little over half as rich as Heldrane.

- No reversal. By the towns Hirvona was ahead in 1500, and it is ahead now.

**Must hit, strict (c):**

- AJR's [institutional reversal](../reference.md#institutional-reversal) is a comparison: places richer in 1500 have worse institutions today than places that were poorer.

- It does not say that the richer places began with good institutions. Much of the change may be new protections in the once-poor places.

**Wrong turns:** taking the pair as a refutation of AJR. Their slope is an average over 41 former colonies, and a single pair can lie far from it. Averaging the two yardsticks into one ranking.

**Model answer (a):** By density Heldrane was ahead, by towns Hirvona. AJR are warier of density, since a dense population may be an excess that keeps people poor, whereas towns had to be fed from a farming surplus.

**Model answer (c):** AJR would say that former colonies which were richer in 1500 have, on average, worse institutions today than those which were poorer. They do not claim that Heldrane's were ever good, and the change may lie mostly in protections built elsewhere.

</details>

## Connections

- **Backward:** [2.1](02-01-the-elite-the-citizens-and-the-revolution-constraint.md) supplied the incomes, the tax and the revolution payoff, and its feasibility bound returns as $\mu_d$. [1.3](01-03-the-commitment-problem.md) had a ruler who takes back a promise to investors; here the promise is to a crowd, and the cure is to move the decision.
- **Forward:** [2.3](02-03-repression-concession-democracy-the-inverted-u.md) adds repression and asks when each option wins as inequality rises. [2.5](02-05-coups-and-consolidation.md) lets the elite strike back, and the commitment problem changes sides. [2.4](02-04-de-jure-and-de-facto-power.md) asks what the vote is worth if the elite can still buy the outcome.
- **Sideways:** [`comparative-politics` 4.4](../../comparative-politics/lessons/04-04-agency-and-pacts-the-transitions-paradigm.md) tells the transitions this model abstracts from, and its [softliners](../../comparative-politics/reference.md#hardliners-and-softliners) face our elite's choice. The outgoing side has a commitment device too, courts as insurance (Tom Ginsburg; [`political-institutions` 5.4](../../political-institutions/lessons/05-04-weak-form-review-appointments-and-independence.md)). Whether 1688 made the British Crown's promises credible is [`history-of-debt` 3.2](../../history-of-debt/lessons/03-02-did-1688-make-britain-creditworthy.md)'s dispute. The international twin, a rising state that cannot promise restraint, is [`conflict-and-bargaining`](../../conflict-and-bargaining/syllabus.md) [1.4](../../conflict-and-bargaining/lessons/01-04-power-shifts-and-preventive-war.md), and the civil-war form, rebels asked to disarm first, is its 4.2.
