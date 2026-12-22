# Institutions & Development · Lesson 3.2: Authoritarian power-sharing: the ruler and his coalition

> ⏱ ~15 min · Module 3: The logic of political survival · Builds on: [1.3](01-03-the-commitment-problem.md), [2.5](02-05-coups-and-consolidation.md), [3.1](03-01-selectorate-theory.md), [`comparative-politics` 3.6](../../comparative-politics/lessons/03-06-how-dictators-survive-coercion-and-the-palace.md), [`comparative-politics` 3.7](../../comparative-politics/lessons/03-07-how-dictators-survive-parties-legislatures-and-elections.md), [`grad-game-theory` 3.3](../../grad-game-theory/lessons/03-03-repeated-games-finite-infinite.md) · Unlocks: [3.4](03-04-elections-and-manipulation-under-autocracy.md), [3.5](03-05-co-optation-and-the-rulers-sensors-legislatures-media-and-protest.md)

## Why this matters

David Hume, in "Of the First Principles of Government", noticed where a despot's difficulty starts:

> The soldan of Egypt, or the emperor of Rome, might drive his harmless subjects, like brute beasts, against their sentiments and inclination. But he must, at least, have led his *mamalukes* or *prætorian bands*, like men, by their opinion.

Subjects can be driven; the guards have to be led, which means promised something. Why should armed men believe a promise from a ruler no court can sue? And what happens to the promise once he finds a way to be safe from them?

## The idea

A ruler shares the spoils with the few who keep him in power. Each year he could keep everything instead. Nobody can enforce the bargain from outside, so the allies have one enforcement device: remove him. The threat is worth something to him only if a coup would probably work, if he cares about future years, and if cheating would be noticed. Put those three together and you have the most he can credibly promise. Promise more, and everyone knows he will renege.

This is [1.3](01-03-the-commitment-problem.md)'s [commitment problem](../reference.md#commitment-problem) with a coup where the investment strike was. [`comparative-politics` 3.6](../../comparative-politics/lessons/03-06-how-dictators-survive-coercion-and-the-palace.md) and [3.7](../../comparative-politics/lessons/03-07-how-dictators-survive-parties-legislatures-and-elections.md) state Milan Svolik's and Beatriz Magaloni's arguments in words, with their evidence; this lesson solves the problem they share. Of Svolik's two problems, [power-sharing and control](../../comparative-politics/reference.md#power-sharing-and-control), only the first is here: the ruler against the elite he rules with, in a world with no Parliament to hold him to his word, as the [credible-commitment thesis](../../history-of-debt/reference.md#the-credible-commitment-thesis) says England's did after 1688. Those allies are the members of [3.1](03-01-selectorate-theory.md)'s [winning coalition](../reference.md#winning-coalition) who could remove him by force, a move 3.1's model leaves out.

## The model

The [power-sharing model](../reference.md#power-sharing-model) below is this lesson's own teaching version, in the spirit of Svolik's "Power Sharing and Leadership Dynamics in Authoritarian Regimes" (*American Journal of Political Science*, 2009), where a dictator may take power at his coalition's expense and the coalition tries to deter him by threatening a coup. The formulas are ours, not his.

**Players and timing.** A ruler and his allies, treated as one bloc. Each period the state yields rents worth 1. The agreement gives the allies a share $s$ (of the rents; not Module 2's population share) and the ruler $1 - s$. Each period he either *honours* it or makes a [power grab](../reference.md#power-grab): he keeps the whole 1. A grab is detected with probability $\pi$; undetected, it passes for a bad year and nothing changes. After a detected grab the allies attempt a [coup](../../comparative-politics/reference.md#coup), which succeeds with probability $p$, the [coup success probability](../reference.md#coup-success-probability). If it succeeds he gets 0 for ever. If it fails, no one is left to threaten him and he takes 1 every period for ever.

**Information.** Everything is common knowledge except the grab itself, which the allies see only with probability $\pi$.

**Payoffs.** The ruler discounts at $\delta$; a deviation pays this period and is punished from the next, as in [`grad-game-theory` 3.3](../../grad-game-theory/lessons/03-03-repeated-games-finite-infinite.md), but we compare raw sums, without its $(1-\delta)$ normalization. The allies stay in only if $s \ge s_{\min}$, what they could get outside the agreement. Honouring for ever is worth $\frac{1-s}{1-\delta}$ to the ruler. Grabbing once is worth

$$1 + \delta\left[\pi\,\frac{1-p}{1-\delta} + (1-\pi)\,\frac{1-s}{1-\delta}\right].$$

The first term in brackets is the coup he survives; the second is the grab nobody saw. By the [one-shot deviation principle](../../grad-game-theory/reference.md#trees-credibility-and-the-one-shot-deviation-principle), if one grab does not pay, no pattern of grabs does.

**Solving it.** Multiply "honour $\ge$ grab" by $1-\delta$ and collect the terms in $1-s$:

$$(1-s)(1-\delta+\delta\pi) \;\ge\; (1-\delta+\delta\pi) - \delta\pi p .$$

**Result.** The ruler honours the agreement if and only if the allies' share is no larger than the [credible share](../reference.md#credible-share)

$$\bar s = \frac{\delta\pi p}{1-\delta+\delta\pi}, \qquad\text{which is } \delta p \text{ when } \pi = 1 .$$

Power-sharing survives if and only if $s_{\min} \le \bar s$, and the ruler then offers exactly $s_{\min}$. If $s_{\min} \ge p$, no $\delta < 1$ sustains it. *In words:* a ruler can credibly promise his allies no more than their coup threat is worth to him, after discounting for his impatience and for the grabs they would miss.

With $\pi = 1$ the condition reads $\delta \ge \delta^* = s_{\min}/p$: the usual trigger-strategy threshold, with the [coup threat as enforcement](../reference.md#coup-threat-as-enforcement).

**Two regimes.** While $s_{\min} \le \bar s$, the threat holds the ruler to the bargain. Once it fails he grabs; when a grab is seen the coup is fought, and with probability $1-p$ he comes out facing no one. These are the model's versions of what Svolik calls [contested and established](../reference.md#contested-and-established-autocracy) autocracy: allies who can still check the ruler, and a ruler they can no longer credibly threaten.

**Comparative statics.** The credible share rises with $\delta$, $p$ and $\pi$, but $p$ and $\pi$ are not interchangeable. $\bar s$ is proportional to $p$. Detection can lift it only as far as the ceiling $\delta p$, and as $p \to 0$, $\bar s \to 0$ whatever $\pi$ is.

*Coup-proofing.* [Coup-proofing](../../comparative-politics/reference.md#coup-proofing) (Quinlivan's list of techniques, in `comparative-politics` 3.6, includes a parallel armed force) lowers $p$. Notice the ruler's motive: his payoff from honouring does not contain $p$, while his payoff from grabbing rises as $p$ falls. So coup-proofing gains him nothing while it leaves $\bar s \ge s_{\min}$, and pays once it pushes $\bar s$ below $s_{\min}$. That is his incentive for [shrinking the coalition](../reference.md#shrinking-the-coalition): once secure, he need share with no one. Before he has allies he wants the reverse. Roger Myerson ("The Autocrat's Credibility Problem and Foundations of the Constitutional State", *American Political Science Review*, 2008) argues that a leader recruits more support by organizing his supporters into a court able to bring him down: he raises $p$ on purpose.

*The party.* Magaloni ("Credible Power-Sharing and the Longevity of Authoritarian Rule", *Comparative Political Studies*, 2008) argues that a dictator who cannot commit not to abuse the friends who invest in his regime lives in danger of overthrow, and that parties and elections ease the problem: the [party as a commitment device](../../comparative-politics/reference.md#party-as-commitment-device), read here as a promise of future rewards to those who stay loyal. Our model has one place for that. A party through which posts and payments flow leaves a trail when a payment goes missing, so it raises $\pi$: the [party as a monitoring device](../reference.md#party-as-monitoring-device).

Carles Boix and Svolik ("The Foundations of Limited Authoritarian Government: Institutions, Commitment, and Power-Sharing in Dictatorships", *Journal of Politics*, 2013) make a different claim. Parties, legislatures and councils ease the commitment and monitoring problems that [secrecy](../reference.md#detection-and-secrecy) creates, but only when backed by a credible threat of rebellion. In the model that is the requirement $p > s_{\min}$, which no $\pi$ can replace; we will call it the [Boix–Svolik condition](../reference.md#boix-svolik-condition). Magaloni puts the weight on the institution; they put a condition on it. Svolik also files the regime party elsewhere, under *control*, as a way to co-opt its wider membership (*The Politics of Authoritarian Rule*, 2012, ch. 6; `comparative-politics` 3.7).

**Where the model runs out.** Three assumptions do the work.

- *The coup is free and automatic.* That is what makes the punishment credible. Real coups are dangerous and need the allies to move together, a [threshold game](../../political-economy/reference.md#threshold-public-goods) ([`political-economy` 3.1](../../political-economy/lessons/03-01-free-riding-and-threshold-games.md)). If each fears moving alone, the effective $p$ is lower than the soldiers' odds suggest.
- *$p$ is fixed.* In Svolik's book the slide to personal rule is gradual: each grab that goes unpunished leaves the allies weaker for the next. Here an undetected grab changes nothing.
- *The allies only react.* They cannot launch a [pre-emptive coup](../reference.md#pre-emptive-coup) while $p$ is still high, though a falling $p$ gives them a reason to. It is [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md)'s closing [window of opportunity](../reference.md#window-of-opportunity), now open to the allies.

On evidence: in Svolik's data on dictatorships from 1946 to 2008, about two in three of the rulers who lost office by non-constitutional means, where the manner is clear, fell to insiders, which fits a world where the allies' threat is the binding one; `comparative-politics` 3.6 sets out the rival reading, that the count records only who moved last. The model adds a caution about any such count: a threat that works is never carried out, so quiet years can mean a strong threat or none. The dispute between the two papers' readings is whether an institution helps on its own or only while the threat behind it is credible.

## Picture

![The largest share the ruler can credibly promise, plotted against the probability that a coup succeeds, at a discount factor of 0.9. Three straight lines rise from the origin: the steepest for perfect detection, one just below it for detection 0.75, and a flatter one for detection 0.25. A dashed horizontal line at 0.3 marks what the allies need. Example 1 slides down the top line from above the dashed line to below it. Example 2 jumps from the flat line up to the middle one, then slides down that line to below the dashed line.](assets/03-02-fig1.svg)

Coup-proofing moves the ruler left along a line, a party moves him up to a steeper one, and every line starts from zero at $p = 0$.

## Worked examples

**Example 1 (clean): invented Rovanth.** $\delta = 0.9$, $p = 0.4$, $\pi = 1$; the allies need $s_{\min} = 0.3$.

- Credible share: $\bar s = 0.9 \times 0.4 = 0.36 \ge 0.3$. The ruler offers 0.3 and is believed.
- Check: honouring is worth $0.7/0.1 = 7$. Grabbing is worth $1 + 0.9 \times 0.6/0.1 = 6.4$. He honours.
- Now he coup-proofs, and $p$ falls to 0.25. Then $\bar s = 0.225 < 0.3$. Honouring is still worth 7, but grabbing is worth $1 + 0.9 \times 0.75/0.1 = 7.75$. He grabs.
- Would a more patient ruler have kept his word? No. With $s_{\min} = 0.3 > p = 0.25$, the critical factor $0.3/0.25$ exceeds 1.

The break comes where the two payoffs meet, at $p = s_{\min}/\delta = 1/3$. Cutting $p$ from 0.4 to 0.35 would have gained him nothing.

**Example 2 (hard): invented Ulbanor.** The same $\delta = 0.9$, $p = 0.4$ and $s_{\min} = 0.3$, but the accounts are secret: $\pi = 0.25$.

- *Secrecy.* $\bar s = 0.09/0.325 \approx 0.277 < 0.3$. The coup threat is as strong as Rovanth's at first, and sharing fails anyway, because three grabs in four would pass unnoticed.
- *A party.* Every appointment and payment now goes through a ruling party with minutes and officers, and $\pi$ rises to 0.75. Then $\bar s = 0.27/0.775 \approx 0.348 \ge 0.3$: honouring is worth 7, grabbing 6.625. The party has made credible a promise that was not.
- *A guard.* The ruler builds a force of his own and $p$ falls to 0.2. With the party still in place, $\bar s = 0.135/0.775 \approx 0.174 < 0.3$, and grabbing (7.975) beats honouring (7). Perfect detection would not help: the ceiling $\delta p$ is 0.18.

So the party can stand in for openness but not for the threat. **Where it stops:** the model says the agreement fails once $p = 0.2$. It does not say who moves first. If the allies can see the guard being recruited, their best moment is while $p$ is still 0.4, and the model gives them no such move.

## Watch out

- **You might think a powerful ruler can promise the most, but actually** the reverse holds here. The harder he is to remove, the less he can credibly offer, and allies who know it will not join on his word.
- **You might think a party or a council makes a promise credible by itself, but actually** in this model it only makes cheating visible. Someone must still be able to punish what is seen.
- **You might think the coup here is the coup of [2.5](02-05-coups-and-consolidation.md), but actually** there it is the elite's way out of a democracy, limited by a [coup constraint](../reference.md#coup-constraint); here it is what enforces a bargain inside a dictatorship. Svolik's own use is wide: any forced removal by a regime insider, soldier or not.

## One-liner

> A dictator can credibly promise his allies only what their threat to remove him is worth, so every step that makes him safer from them makes his word worth less.

## Problems

**P1 (🟢)** *(Formal.)* In invented Rovanth the ruler discounts at $\delta = 0.8$, every grab is detected ($\pi = 1$), a coup would succeed with probability $p = 0.5$, and the allies stay only for a share of at least $s_{\min} = 0.35$.

(a) Find the credible share $\bar s$, and confirm that power-sharing holds by comparing the ruler's payoff from honouring $s = 0.35$ with his payoff from one grab.

(b) A new presidential guard cuts $p$ to 0.3. Recompute $\bar s$ and the payoff from a grab. Could any discount factor below 1 sustain the agreement now?

**P2 (🟡)** *(Formal (a) · Exegetical (b).)* In invented Ulbanor $\delta = 0.8$, $p = 0.5$ and the allies need $s_{\min} = 0.3$. The treasury's books are closed, so a grab is detected only with probability $\pi$.

(a) Find $\bar s$ at $\pi = 0.25$, and the smallest $\pi$ that sustains power-sharing.

(b) Two claims from the lesson. Magaloni (2008): parties and elections ease a dictator's commitment problem and so make power-sharing possible. Boix and Svolik (2013): institutions ease commitment and monitoring problems, but only when backed by a credible threat of rebellion. In 100 words or fewer, say which feature of your formula from (a) expresses each claim, and why more of the one cannot replace the other.

**P3 (🔴)** *(Formal (a) · Exegetical (b).)* An **invented** country report by the analyst Redvayne:

> Rovanth's ruler has merged the army's elite brigade and the presidential guard into a single force under his nephew. We put the chance that a coup by the ruling council would succeed at 0.3, down from 0.5. He has also announced that the council's share of oil revenue will rise from a quarter to a third. With a stronger ruler and better-paid partners, we expect a more stable regime.

Take $\delta = 0.9$ and $\pi = 1$.

(a) Compute $\bar s$ before and after the merger. Which of the two shares, a quarter and a third, is credible before it, and which after?

(b) In 150 words or fewer, diagnose the report. Say which parameter or term of the model each of the ruler's two moves changes, and why the moves pull against each other. Then say what the council has reason to do, and what would have to be true for "a more stable regime" to follow.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) With $\pi = 1$, $\bar s = \delta p = 0.8 \times 0.5 = 0.4 \ge 0.35$, so power-sharing holds.

Honouring: $\frac{1 - 0.35}{1 - 0.8} = \frac{0.65}{0.2} = 3.25$.

One grab: $1 + 0.8 \times \frac{1 - 0.5}{0.2} = 1 + 2 = 3$.

Since $3.25 > 3$, he honours.

(b) $\bar s = 0.8 \times 0.3 = 0.24 < 0.35$. Honouring is still worth 3.25. One grab is now worth $1 + 0.8 \times \frac{0.7}{0.2} = 3.8 > 3.25$, so he grabs.

No discount factor below 1 helps. The condition is $\delta \ge s_{\min}/p = 0.35/0.3 > 1$. However close $\delta$ is to 1, a coup that fails 70 percent of the time and leaves him everything beats keeping 65 percent for ever.

**Must hit, strict:**

- The deviation pays 1 in the current period and is punished only from the next one.

- After a grab the ruler's continuation is $\frac{1-p}{1-\delta}$: he keeps 1 a period, not $1 - s$, if the coup fails.

- (b) is answered by $s_{\min} > p$, not by trying a larger $\delta$ or two.

**Wrong turns:** giving a ruler who survives the coup $1 - s$ instead of 1, which makes grabbing look worse than it is; saying "a more patient ruler would share", which holds only when $p > s_{\min}$.

---

**P2** *(Formal (a) · Exegetical (b))*

(a) At $\pi = 0.25$: $\bar s = \frac{0.8 \times 0.25 \times 0.5}{0.2 + 0.8 \times 0.25} = \frac{0.1}{0.4} = 0.25 < 0.3$, so sharing fails.

For the smallest $\pi$, set $\bar s \ge s_{\min}$: $\delta\pi p \ge s_{\min}(1 - \delta + \delta\pi)$. Collecting $\pi$, and using $p > s_{\min}$,

$$\pi \ge \frac{s_{\min}(1-\delta)}{\delta\,(p - s_{\min})} = \frac{0.3 \times 0.2}{0.8 \times 0.2} = \frac{0.06}{0.16} = 0.375 .$$

Check: at $\pi = 0.375$, $\bar s = 0.15/0.5 = 0.3$.

**Must hit, strict (a):**

- $\bar s = 0.25$ at $\pi = 0.25$, and a smallest $\pi$ of 0.375.

- The division by $p - s_{\min}$ is legitimate only because $p > s_{\min}$.

**Must hit, strict (b):**

- Magaloni's claim is a rise in $\pi$: a party that lifts detection from 0.25 to at least 0.375 turns a promise that was not credible into one that is. (That the party works through $\pi$ is the lesson's rendering, not her wording.)

- Boix and Svolik's "monitoring" is also $\pi$. Their condition is the other term, $p > s_{\min}$: the threat must be worth more than the share it protects.

- No substitution: $\bar s \le \delta p$ for every $\pi$, so once $p$ is low enough no amount of detection works.

**Wrong turns:** crediting both papers with the same claim; saying that for Boix and Svolik institutions solve the commitment problem on their own; answering whether parties "really" constrain rulers, which was not asked.

**Model answer (b):** Magaloni's claim shows up as $\pi$. A party makes a diverted payment easier to see, and raising $\pi$ from 0.25 to 0.375 or more lifts $\bar s$ to what the allies need, so a deal that was not credible becomes credible. Boix and Svolik's monitoring is the same $\pi$, but their condition is the bracket $p - s_{\min}$: the formula has a solution only if the coup threat exceeds the promised share. Detection cannot replace the threat, because $\bar s$ never exceeds $\delta p$. Seeing a grab matters only if someone can punish it.

---

**P3** *(Formal (a) · Exegetical (b))*

(a) With $\pi = 1$, $\bar s = \delta p$. Before: $0.9 \times 0.5 = 0.45$. After: $0.9 \times 0.3 = 0.27$.

A quarter is credible both before ($0.25 \le 0.45$) and after ($0.25 \le 0.27$). A third is credible before ($0.333 \le 0.45$) but not after ($0.333 > 0.27$). In payoffs after the merger: honouring a third is worth $0.667/0.1 \approx 6.67$, a grab $1 + 0.9 \times 0.7/0.1 = 7.3$, honouring a quarter $7.5$.

**Must hit, strict (a):**

- 0.45 and 0.27, each compared with both shares.

**Must hit, strict (b):**

- The merger lowers $p$, and with it $\bar s$; the announcement raises $s$, the share promised.

- They pull against each other: the merger weakens the very threat that would have backed the larger promise. A bigger number is an announcement, not a commitment.

- The council should discount the offer to at most 0.27. Its threat is worth more before the merged force is ready than after, so it has reason to resist or act early. The model names that window and does not solve it.

- What "more stable" needs, one of: the council will settle for 0.27 or less (the old quarter still holds, with a thin margin); something outside the ruler's control restores $p$ or enforces the third; or "stable" means a ruler his council can no longer remove, which is established rule, not power-sharing.

**Wrong turns:** saying power-sharing must collapse after the merger (the old quarter is still credible); treating the larger share as evidence of commitment; reading the merger as repression of the population, which is Svolik's other problem; predicting that the council will strike.

**Model answer (b):** The merger cuts $p$ from 0.5 to 0.3, so the most the ruler can credibly promise falls from 0.45 to 0.27. The announcement raises $s$ from 0.25 to 0.33. Each might be harmless alone; together they fail, because the merger weakens the threat that made a third believable. After it, he does better by grabbing (7.3) than by paying a third (6.67). The council should treat the third as an announcement worth at most 0.27, and its leverage is greatest before the new force is ready, though the model has no move for acting early. "More stable" could still follow if the council settles for about a quarter, if something else enforces the third, or if the report means a ruler too well guarded to be removed. That last case is stable, but it is personal rule and no longer a sharing agreement.

</details>

## Flashback

**From Lesson [2.5](02-05-coups-and-consolidation.md) (Coups and consolidation):** *(Formal (a) · Exegetical (b).)* Invented Narvonne, a democracy, played this game a generation ago and plays it again now. In period 1 the citizens set a tax; the elite see it and may stage a coup, which destroys $\phi = 0.32$ of that period's income and ends taxation in both. In period 2 no coup is possible and the citizens set the tax afresh. Income $y$ (mean 1) under tax $\tau$ gives $V(y,\tau) = y(1-\tau) + \tau - \tau^2/2$; $\beta = 0.8$. The elite, a tenth of the people, held $\theta = 0.37$ of income then and $0.46$ now. An invented columnist: "Inequality is up, yet voters have cut the tax on the rich. The poor have lost their taste for redistribution."

(a) Find the period-1 tax then and now.

(b) In 80 words or fewer: how does the model explain the cut, and what later observation would separate the two accounts?

<details>
<summary>Solution</summary>

(a) Here $y_e = \theta/0.1$ and $y_c = (1-\theta)/0.9$. A tax $\tau$ costs the elite $\ell(\tau) = (y_e - 1)\tau + \tau^2/2$, and in period 2 the citizens set $\tau^p = 1 - y_c$.

| | Then | Now |
|---|---|---|
| $y_e$, $y_c$, $\tau^p$ | $3.7$, $0.7$, $0.3$ | $4.6$, $0.6$, $0.4$ |
| $L = \ell(\tau^p)$ | $0.855$ | $1.52$ |
| A coup burns $\phi y_e$ | $1.184$ | $1.472$ |
| Tomorrow's tax takes $\beta L$ | $0.684$ | $1.216$ |
| Left for today | $0.5$ | $0.256$ |
| Period-1 tax | $-2.7 + \sqrt{2.7^2 + 1} \approx 0.179$ | $-3.6 + \sqrt{3.6^2 + 0.512} \approx 0.070$ |

Both times what is left lies between 0 and $L$, so the democracy is semi-consolidated and the citizens tax right up to the [coup constraint](../reference.md#coup-constraint).

**Must hit, strict (b):**

- The citizens want more, not less: $\tau^p$ rose from $0.3$ to $0.4$. The constraint tightened, because the tax the elite expect tomorrow grew by more than the cost of a coup did.

- The test is the tax once no coup is possible. The model has it jump to $0.4$, above the $0.3$ of a generation ago. The columnist must expect it to stay low.

**Wrong turns:** Reading the absence of a coup as full consolidation. Setting the period-1 tax at $\tau^p$. Forgetting to discount tomorrow's loss.

**Model answer (b):** The poor want more redistribution: their ideal rate has risen from 0.3 to 0.4. But the elite now expect a heavier tax once the danger has passed, and that uses up most of what a coup would cost them. So the citizens can take less today without provoking one. Watch the tax after the coup window shuts. The model says it rises to 0.4; the columnist must expect it to stay low.

</details>

## Connections

- **Backward:** the trigger-strategy logic is [1.3](01-03-the-commitment-problem.md)'s, with allies and a coup in place of producers and an investment strike; [3.1](03-01-selectorate-theory.md) held allies by the [loyalty norm](../reference.md#loyalty-norm), their fear of being left out of a successor's coalition, and here it is the ruler who must be held; [2.5](02-05-coups-and-consolidation.md) used the coup as the elite's outside option.
- **Forward:** [3.4](03-04-elections-and-manipulation-under-autocracy.md) asks what elections tell the same allies about a ruler's strength; [3.5](03-05-co-optation-and-the-rulers-sensors-legislatures-media-and-protest.md) turns to legislatures as a way to co-opt people outside the coalition (Jennifer Gandhi) and to the ruler's own problem of seeing what is going on.
- **Sideways:** [`comparative-politics` 3.6](../../comparative-politics/lessons/03-06-how-dictators-survive-coercion-and-the-palace.md) lists the coup-proofing toolkit behind a falling $p$, and [3.7](../../comparative-politics/lessons/03-07-how-dictators-survive-parties-legislatures-and-elections.md) the case for the ruling party and its rival. Whether a constitution solved the same problem for England in 1688 is [`history-of-debt` 3.2](../../history-of-debt/lessons/03-02-did-1688-make-britain-creditworthy.md)'s question. Allies who watch their leverage shrink face the shifting-power problem that [`conflict-and-bargaining`](../../conflict-and-bargaining/syllabus.md) [1.4](../../conflict-and-bargaining/lessons/01-04-power-shifts-and-preventive-war.md) treats between states.
