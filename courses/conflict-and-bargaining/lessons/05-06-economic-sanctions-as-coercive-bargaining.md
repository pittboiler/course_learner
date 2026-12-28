# Conflict and Bargaining · Lesson 5.6: Economic sanctions as coercive bargaining

> ⏱ ~15 min · Module 5: Security, arming, alliances and coercion · Builds on: [2.2](02-02-audience-costs.md), [2.4](02-04-deterrence-and-selection-effects.md), [5.5](05-05-alliances-credibility-entrapment-and-abandonment.md), [`international-relations` 5.6](../../international-relations/lessons/05-06-sanctions-and-economic-coercion.md), [`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md) · Unlocks: [6.4](06-04-trade-agreements-as-repeated-games.md), [6.6](06-06-interdependence-and-conflict.md)

## Why this matters

Invented Tulgrova is damming the Marchwater. Downstream, invented Hovenstrand says: stop, or we cut off your trade. If Tulgrova is going to give in sooner or later, the best day to do it is today, before any trade is lost. So if the sanctions do arrive, what has Hovenstrand just learned? And what can a historian learn from a file that holds only the sanctions that arrived?

## The idea

Count the sanctions that were actually imposed and success can look rare. But a target that would give in under sanctions has every reason to give in at the threat, and then there is nothing to impose. The imposed cases are the ones where the target had already decided to hold out. They are a sample of failed threats.

[`international-relations` 5.6](../../international-relations/lessons/05-06-sanctions-and-economic-coercion.md) made this argument in words and counts, along with what sanctions are for and the [quarrel over scoring them](../../international-relations/reference.md#sanctions-success-debate). This lesson builds the game that produces the pattern, then derives Daniel Drezner's [sanctions paradox](../reference.md#sanctions-paradox): why states that expect to quarrel again sanction each other readily and get little for it. (A "sanction" here is one state's measure against another, not the penalty behind a norm.)

The model is our own teaching version of an argument made formally by, among others, Alastair Smith ("The Success and Use of Economic Sanctions", 1995) and Dean Lacy and Emerson Niou ("A Theory of Economic Sanctions and Issue Linkage", 2004), and pressed on the evidence by Drezner ("The Hidden Hand of Economic Coercion", 2003): look at the threat as well as the sanction. The numbers are ours.

## The model

**Players and timing.** The [sanctions crisis game](../reference.md#sanctions-crisis-game) has a sender and a target.

1. The sender demands a concession that would cost the target $K$, with $0 < K < 1$, and threatens sanctions.
2. The target concedes or refuses.
3. After a refusal, a *resolved* sender imposes sanctions. An *unresolved* one drops the matter, and the target loses nothing.
4. Sanctions cost the target $m$ at once. It then gives in after all, for $K$ more, or holds out, for a further cost $s$.

**Information.** The target believes the sender is resolved with probability $q$. Both types threaten, so the threat itself carries no news (in [2.2](02-02-audience-costs.md) it did). The target has known its own $s$ from the start; the sender knows only that $s$ is uniform on $[0,1]$. A low $s$ means a stubborn target. (The letter $s$ was a sunk cost in 2.1 and a share in 4.2.)

**Payoffs.** The target minimizes its expected cost, and concedes when indifferent. Sanctions cost the sender something too, which is why an unresolved sender exists. The donor in [`institutions-and-development` 5.5](../../institutions-and-development/lessons/05-05-aid-as-unearned-revenue.md) who would rather keep paying is one.

**Solving it backwards.** Once sanctions are on, $m$ is gone whatever the target does. So it holds out if and only if $s < K$. Seen from step 2, refusing costs on average

$$q\,\bigl(m + \min\{K, s\}\bigr),$$

and conceding costs $K$ for sure.

**Result 1 (who yields to a threat).** Suppose $q(m+K) > K$. Then the target concedes at the threat if and only if its cost of holding out reaches the [hold-out threshold](../reference.md#hold-out-threshold)

$$s^* = \frac{K}{q} - m, \qquad\text{and}\qquad s^* < K .$$

*In words:* the threat moves every target except the most stubborn, and those it fails to move are all stubborn enough to sit the sanctions out.

*Why:* a target with $s \ge K$ would lose $q(m+K) > K$ by refusing, so it concedes. One with $s < K$ compares $q(m+s)$ with $K$, which gives $s^*$. And $s^* < K$ is the supposition rearranged. (If $s^* \le 0$, every target concedes and nothing is imposed. If instead $q(m+K) < K$, no target concedes at the threat.)

**Result 2 (the zero).** Whenever threats work at all, [imposed sanctions never succeed](../reference.md#imposed-sanctions-select-holdouts), whatever $K$, $m$ and $q$ are. Every target that refused has $s < s^* < K$, so it also holds out. *In words:* the threat harvests every target the sanction could have moved.

It harvests a few more besides. A target with $s$ between $s^*$ and $K$ would hold out once sanctioned, yet it yields to the threat, while $m$ can still be saved.

This is [2.4](02-04-deterrence-and-selection-effects.md)'s [selection effect](../reference.md#selection-effect-in-crises): a statement about which cases are left to look at, not about sanctions as a policy. The 0 percent is a property of the model. [It is evidence about nothing.](../reference.md#pitfall-zero-is-not-evidence)

**Comparative statics.** A costlier sanction (higher $m$) or a more credible sender (higher $q$) lowers $s^*$. More targets concede at the threat, and the share of threats that end in sanctions, $q s^* = K - qm$, falls. The success rate of imposed sanctions stays at zero throughout. Read that rate alone and none of this is visible.

**Why real rates are not zero.** Let the target's true cost turn out to be $s + h$ or $s - h$ with equal chance (never below zero), and let it find out which only once sanctions bite. Some targets that refused are unpleasantly surprised and [concede late](../reference.md#late-learning-and-late-concessions); Example 2 solves this. `international-relations` 5.6 counted 100 invented threats, of which 40 worked at once and 18 of the other 60 after imposition: 30 percent for imposed sanctions, 58 for the policy. It assumed the late concessions; late learning explains them.

**Drezner's paradox, derived.** *The Sanctions Paradox* (1999) asks who sanctions whom. Drezner argues that states judge today's quarrel by the quarrels they expect later. Here is a reduced form of our own, with nothing hidden. Each side counts the other's loss as a gain, and the other's gain as a loss, with weight $\varphi \ge 0$, its [conflict expectations](../reference.md#conflict-expectations) (5.4's $\varphi$ was something else). Sanctions cost the sender $c_S$ and the target $c_T$. A concession hands $d$ from target to sender.

- *Is the threat credible?* Imposing is worth $\varphi c_T - c_S$ to the sender and dropping the matter 0, so [it imposes only if](../reference.md#credible-sanction-condition) $\varphi c_T > c_S$.
- *What will the target give?* Conceding costs it $d$ and strengthens a future rival by $d$: $(1+\varphi)d$ in all. Being sanctioned costs $c_T - \varphi c_S$. So the most it gives up is

$$d_{\max} = \frac{c_T - \varphi c_S}{1+\varphi}.$$

- *Will the sender settle for that?* The concession is worth $(1+\varphi)d_{\max} = c_T - \varphi c_S$ to it, and imposing is worth $\varphi c_T - c_S$. The concession is better exactly when $\varphi < 1$.

**Result 3 (the paradox).** As $\varphi$ rises, the threat becomes credible at $\varphi = c_S/c_T$ and the largest concession shrinks. Past $\varphi = 1$ the sender would rather impose than accept it. *In words:* expecting trouble makes the threat credible and the concession small. With $c_S = 1$ and $c_T = 4$:

| $\varphi$ | Threat credible? | $d_{\max}$ | What happens |
|---|---|---|---|
| 0.2 | no | 3.17 | nothing: the target is not worried |
| 1/3 | yes | 2.75 | concession at the threat |
| 2/3 | yes | 2 | concession at the threat |
| 2 | yes | 0.67 | sanctions imposed |
| 4 | yes | 0 | sanctions imposed |

In the model, as in Drezner's argument, adversaries are sanctioned often and yield little. Friends are seldom threatened and would yield much.

**What the record shows.** A success rate means nothing without its [cases, period and rule](../reference.md#sanctions-success-by-definition):

| Source and cases | What counts as success | Rate |
|---|---|---|
| Hufbauer, Schott, Elliott and Oegg (2007): 204 observations, 1914–2000, foreign-policy goals, a handful only threatened | policy result times sanctions' contribution, at least 9 out of 16 | 34 percent |
| Pape (1997), recounting their 1990 edition: 115 cases, 1914–1990 | a concession due to the sanctions, without force | 5 cases, against their 40 |
| TIES (Morgan, Bapat and Kobayashi 2014): 1,412 cases, 1945–2005, trade disputes included, 567 only threatened; outcome known for 1,024 | the target gives in, wholly or partly | 37.5 percent of known outcomes |
| The same | that, or a negotiated settlement | 56.3 percent |

(`international-relations` 5.6 used the earlier release, 1971–2000.) Does TIES show threats beating sanctions? By our own count from the authors' file, on the stricter rule somewhat: 43 percent of known outcomes at the threat, 33 after imposition. On the looser one no: 55 and 57. Two studies build the selection into the estimate. Irfan Nooruddin ("Modeling Selection Bias in Studies of Sanctions Efficacy", 2002) finds that the unmeasured factors that bring sanctions on also lower their chance of success. Taehee Whang, Elena McLean and Douglas Kuberski ("Coercion, Information, and the Success of Sanction Threats", 2013) find that threats work through the target's dependence on the sender, and no evidence that they work by revealing resolve.

**Where the model runs out.** The assumption doing the work is that the target knows at the threat everything it will know under sanctions. Relax it, as above, and the zero goes. A sanction here also has only one purpose, to extract a concession; one meant to weaken a target, or to signal, has not failed because nothing was conceded. And a real target is a government whose own supporters may be spared or hit, so its $K$, $m$ and $s$ need not be the country's.

## Picture

![Two bars of targets, ordered by hold-out cost from 0 to 1. Top bar: targets above 0.5 concede at the threat; those below refuse, and three quarters of them are sanctioned. A dotted line at 0.6 lies to the right of every refuser. Bottom bar: the cut is at 0.6, and a small block of late concessions sits between 0.4 and 0.6.](assets/05-06-fig1.svg)

Areas are shares of all threats. The gap between 0.5 and 0.6 in the top bar is the proof: nobody who refuses is on the side of $K$ where sanctions would work.

## Worked examples

**Example 1 (clean): the dam.** Stopping the dam would cost Tulgrova $K = 0.6$. Sanctions would cost it $m = 0.3$ at once, and it thinks Hovenstrand resolved with probability $q = 0.75$.

- *Do threats work?* $q(m+K) = 0.75 \times 0.9 = 0.675 > 0.6$. Yes.
- *Who concedes?* $s^* = 0.6/0.75 - 0.3 = 0.5$. Check at $s = 0.5$: refusing costs $0.75(0.3 + 0.5) = 0.6 = K$.
- *Of all such threats*, 50 percent win a concession at once, $0.75 \times 0.5 = 37.5$ percent end in sanctions, and 12.5 percent are dropped.
- *Under sanctions*, every target has $s < 0.5 < 0.6$ and holds out. Imposed sanctions succeed 0 percent of the time; the threat worked half the time.

**Example 2 (hard): costs learned late.** Same numbers, but the true hold-out cost will prove to be $s + 0.2$ or $s - 0.2$.

- *Who concedes now?* For $s$ between 0.4 and 0.8, an unlucky target gives in and pays $K$, and a lucky one pays $s - 0.2$. Refusing costs $0.75\left(0.3 + \tfrac12(0.6) + \tfrac12(s - 0.2)\right)$, which equals 0.6 at $s^* = 0.6$. Refusing has become more attractive: good news helps, and bad news costs at most $K$, since the target can still give in.
- *Shares.* 40 percent concede at the threat, $0.75 \times 0.6 = 45$ percent are sanctioned, 15 percent are let off.
- *Late concessions.* Sanctioned targets have $s$ spread evenly below 0.6. Those above 0.4 give in if unlucky: $\tfrac{0.2}{0.6} \times \tfrac12 = \tfrac16$.
- *Overall.* $40 + \tfrac16 \times 45 = 47.5$ percent of threats succeed in the end, while a list of imposed sanctions shows 16.7.

**Where it stops:** the gap depends on $h$, which outsiders do not see, so the model cannot say by how much a real rate understates.

## Watch out

- **You might think the model shows that sanctions do not work, but actually** its zero describes only the cases left over after the threat has worked.
- **You might think Drezner's paradox is that sanctions stay popular though they fail, but actually** it is about pairs: expected conflict makes the sender readier and the target more stubborn.

## One-liner

> A target that expects to give in to sanctions gives in to the threat of them, so the sanctions that get imposed fall mostly on those who meant to hold out.

## Problems

**P1 (🟢)** *(Formal (a)–(b) · Exegetical (c).)* Take Example 1 with sanctions that bite harder: $K = 0.6$, $q = 0.75$, and now $m = 0.5$, paid once sanctions are imposed. The target knows its $s$, uniform on $[0,1]$, from the start, and concedes when indifferent. An unresolved sender drops the matter after a refusal.

(a) Find $s^*$, and the shares of threats that win a concession at once, end in sanctions, and are dropped.

(b) What fraction of the imposed sanctions succeed?

(c) An **invented** headline, a year after the change: "Tougher sanctions, still no results." What does it miss? Two sentences.

**P2 (🟡)** *(Formal (a)–(b) · Exegetical (c).)* In the lesson's version of Drezner's game, sanctions cost the sender $c_S = 2$ and the target $c_T = 6$, and each side weighs the other's gains and losses by $\varphi$. Both know everything. The target answers the demand first and concedes when indifferent; after a refusal the sender imposes or drops the matter.

(a) Find the value of $\varphi$ above which the threat is credible.

(b) Find $d_{\max}$ at $\varphi = 0.5$ and at $\varphi = 2$. In each case, would the sender rather have that concession or impose? What happens at $\varphi = 0.2$?

(c) An **invented** memo by the Hovenstrand official Valdescu: "We sanction that state more than any other, so that is where our leverage is greatest." Diagnose it in 80 words or fewer.

**P3 (🔴)** *(Exegetical.)* An **invented** review quotes real figures: "TIES covers 1,412 sanctions cases from 1945 to 2005. Counting negotiated settlements, 576 succeeded, 262 at the threat stage and 314 after imposition. So sanctions beat threats, and the story about selection is refuted." Answer in 150 words or fewer in all.

(a) What premise turns these two counts into a claim about effectiveness?

(b) Why can raw figures by stage not test the selection argument?

(c) Take a sender whose threats work on some targets. Which version of the crisis game, costs known from the start or costs learned late, leaves room for successes after imposition too, and why?

(d) Name one comparison that would bear on the argument.

<details>
<summary>Solutions</summary>

**P1** *(Formal (a)–(b) · Exegetical (c))*

(a) Threats work: $q(m+K) = 0.75 \times 1.1 = 0.825 > 0.6$. Then $s^* = \frac{0.6}{0.75} - 0.5 = 0.3$. Check: at $s = 0.3$ refusing costs $0.75(0.5 + 0.3) = 0.6 = K$.

Targets with $s \ge 0.3$ concede at once: 70 percent. The other 30 percent refuse. Of all threats, $0.75 \times 0.3 = 22.5$ percent end in sanctions and $0.25 \times 0.3 = 7.5$ percent are dropped.

(b) None. A sanctioned target has $s < 0.3 < 0.6 = K$, so holding out is cheaper than giving in.

(c) See the model answer.

**Must hit, strict (a):**

- The comparison is $q(m + \min\{K,s\})$ against $K$, with $m$ paid only if sanctions are imposed.

- $s^* = 0.3$; 70, 22.5 and 7.5 percent, which add to 100.

**Must hit, strict (b):**

- Zero, because every refuser has $s$ below $K$. Once $m$ is lost it plays no part in the choice.

**Must hit, strict (c):**

- The extra pain works at the threat: 70 percent concede there, up from 50.

- In the record it shows up as *fewer* sanctions (22.5 percent of threats, down from 37.5), not as more successful ones.

**Wrong turns:** letting a sanctioned target give in because $m + s > K$ (that $m$ is already spent); reporting 30 percent as the share sanctioned, forgetting that a quarter of refusals meet an unresolved sender.

**Model answer (c):** The tougher sanctions did get results, but at the threat, where 70 percent of targets now concede in place of 50, and those cases never appear among sanctions imposed. What is left to impose on is a smaller and more stubborn group, so the success rate of imposed sanctions stays at zero.

---

**P2** *(Formal (a)–(b) · Exegetical (c))*

(a) After a refusal, imposing is worth $6\varphi - 2$ to the sender and dropping the matter 0. The threat is credible if and only if $\varphi > \frac{2}{6} = \frac13$.

(b) Conceding $d$ costs the target $(1+\varphi)d$; being sanctioned costs it $6 - 2\varphi$. So $d_{\max} = \frac{6 - 2\varphi}{1+\varphi}$.

| $\varphi$ | $d_{\max}$ | Worth to the sender, $(1+\varphi)d_{\max}$ | Imposing, $6\varphi - 2$ | Sender prefers |
|---|---|---|---|---|
| 0.5 | $5/1.5 = 10/3$ | 5 | 1 | the concession |
| 2 | $2/3$ | 2 | 10 | to impose |

At $\varphi = 0.2$ imposing is worth $1.2 - 2 = -0.8$. The sender would drop the matter, the target knows it, and nothing is conceded. Yet this target would give up as much as $5.6/1.2 \approx 4.67$ to a threat it believed.

**Must hit, strict (a):**

- Credibility is judged after the refusal, by comparing imposing with dropping the matter: $\varphi > 1/3$.

**Must hit, strict (b):**

- $10/3$ and $2/3$, with the weight $1+\varphi$ on the concession: the target loses $d$ and also counts the sender's gain.

- The sender takes the concession at 0.5 and imposes at 2.

- No sanction and no concession at 0.2, for want of credibility, not because the target is stubborn.

**Must hit, strict (c):**

- How often the sender sanctions shows the *sender's* willingness, $\varphi c_T > c_S$. Leverage is what the *target* would give up, $d_{\max}$.

- What makes the sender willing, a high $\varphi$, is what makes the target yield little.

**Wrong turns:** reading frequent sanctions as proof that sanctions fail (the memo's error is about which target yields most); using $d$ in place of $(1+\varphi)d$; saying that friends have nothing to lose.

**Model answer (c):** The memo reads its own side's willingness as the other side's weakness. We often sanction states we expect to quarrel with again, because their losses are then worth our own. For the same reason they fear strengthening us, so they will concede little. The memo would hold only if the frequency came from something else, such as a target that depends heavily on us (a large $c_T$) and expects no later quarrel. [How often is not how much.](../reference.md#pitfall-frequency-is-not-leverage)

---

**P3** *(Exegetical)*

**Must hit, strict:**

- (a) That the cases reaching each stage are alike, so that a difference in counts reflects the stage and not the cases. That is what the selection argument denies. (Also accept: that the two counts share a base. They do not: 567 cases ended as threats only and 845 were imposed. By our count of the authors' file, the outcome is unknown for 83 and 305 of these, and 359 of the 845 record no threat first.)

- (b) The argument is about which cases reach imposition. Counting successes stage by stage takes that sorting as given, so the same counts could arise with strong selection or with none.

- (c) Late learning. If costs are known from the start, every refuser has $s < s^* < K$ and none gives in later. If they are learned under sanctions, some refusers find them higher than they expected.

- (d) Any comparison in which imposition varies for reasons unrelated to the target's resistance, or a method that estimates reaching imposition and succeeding together, as Nooruddin's does.

**Wrong turns:** answering that sanctions therefore do *not* work, or that threats are better (the review's claim is unproved, not shown false); disputing the figures, which are the dataset's; forgetting that the count includes negotiated settlements, in which the sender gives something too; offering "more cases" as the comparison in (d).

**Model answer:** (a) The review assumes that disputes which reach sanctions are like those settled at the threat, so that the counts compare two tools. (b) The selection argument says they are not alike: the target's resistance decides which disputes go on. Counts by stage record the result of that sorting and cannot show how strong it was. (c) Costs learned late. When a target knows its costs from the start, whoever would yield to sanctions has already yielded to the threat. When it learns them under sanctions, some refusers are surprised and yield. (d) Compare similar disputes in which the sender became less able to impose for reasons of its own, such as a change in its laws, and ask what targets then did at the threat.

*A check on (b) and (c).* Take Example 2 with a surprise of 0.4 in place of 0.2. Then $s^* = 0.8$: 20 percent of targets concede at the threat, 60 percent are sanctioned, and $\tfrac{0.6}{0.8} \times \tfrac12 = 37.5$ percent of those give in, which is 22.5 percent of all threats. The model that selects at the threat can itself put more successes after imposition than before it.

</details>

## Flashback

**From Lesson [5.4](05-04-arming-under-the-shadow-of-a-bargain.md) (Arming under the shadow of a bargain):** *(Formal (a) · Exegetical (b).)* Two invented states, Zelgrevia and Fenlisk, have resources of 21 and 9. At the same moment they buy arms, $m_Z$ and $m_F$; the rest of the 30 is output, all open to dispute. Both see the arms. War would destroy half the output and give the winner the rest; Zelgrevia would win with probability $p = m_Z/(m_Z + m_F)$, or one half if nobody is armed. They bargain instead, and split equally what war would have destroyed.

(a) Show that in equilibrium both buy the same amount of arms. Find it, and what each side ends with.

(b) An invented Zelgrevian communiqué: "Fenlisk puts more than half of all it has into arms; we put in less than a quarter. That shows which of us is planning an attack." In 70 words or fewer: what explains these shares in the model, and does the inference hold?

<details>
<summary>Solution</summary>

(a) Let $M = m_Z + m_F$ and $Y = 30 - M$. Zelgrevia gets a share $\sigma_Z = \tfrac12 p + \tfrac14$ of $Y$, and Fenlisk $\sigma_F = \tfrac12(1-p) + \tfrac14$. One more weapon costs Zelgrevia $\sigma_Z$ and raises $p$ by $m_F/M^2$, worth $\tfrac12 Y$. So each side stops where

$$\sigma_Z = \frac{Y m_F}{2M^2}, \qquad \sigma_F = \frac{Y m_Z}{2M^2} \quad\Longrightarrow\quad \frac{\sigma_Z}{\sigma_F} = \frac{m_F}{m_Z}.$$

If $m_Z > m_F$, the left side is above 1 and the right side below it; if $m_Z < m_F$, the reverse. So $m_Z = m_F = m$. Then $\tfrac12 = \frac{30 - 2m}{8m}$, so $m = 5$ (Fenlisk can afford it). Output is 20, and each ends with **10**. (Nobody armed is no equilibrium: a token force would lift $p$ to one.)

**Must hit, strict (a):**

- Only the total, 30, enters: output is pooled, so a weapon costs and earns the same whoever buys it.

**Must hit, strict (b):**

- Both buy 5. That is $5/9 \approx 56$ percent of one state's resources and $5/21 \approx 24$ percent of the other's.

- The inference fails: both buy arms for a better share of the bargain, and nobody attacks.

**Wrong turns:** Putting each state's own resources into 5.4's $m^* = (1-\varphi)R/(2-\varphi)$, which gives 7 and 3: that formula assumes equal resources. Disputing the communiqué's figures, which are right.

**Model answer (b):** Each state buys 5, because a weapon improves the bargain by the same amount for either. Five is 56 percent of what Fenlisk has and 24 percent of what Zelgrevia has, so the shares differ only because Fenlisk is poorer. The inference fails: equal arms, bought for the same reason, produce these very shares, and neither side attacks.

</details>

## Connections

- **Backward:** the crisis is [2.2](02-02-audience-costs.md)'s with trade in place of war, except that the threat here says nothing about who is making it; the logic is [2.4](02-04-deterrence-and-selection-effects.md)'s, where the challengers who come are the determined ones, and [5.5](05-05-alliances-credibility-entrapment-and-abandonment.md) met it in the alliances that get tested. Drezner's paradox is [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md)'s [bargaining range](../reference.md#bargaining-range) again: when the threat is credible, the concessions both sides prefer to sanctions span a width of $\frac{(1-\varphi)(c_S + c_T)}{1+\varphi}$, which the cost of sanctions opens and conflict expectations close.
- **Forward:** in [6.4](06-04-trade-agreements-as-repeated-games.md) trade penalties enforce an agreement between equals and are capped by treaty; [6.6](06-06-interdependence-and-conflict.md) asks where a large $c_T$ comes from, and what a state does with a [hub that others cannot avoid](../reference.md#weaponized-interdependence).
- **Sideways:** [`international-relations` 5.6](../../international-relations/lessons/05-06-sanctions-and-economic-coercion.md) has the history, the law and the scoring dispute; its [sanctions paradox](../../international-relations/reference.md#sanctions-paradox) is derived here. In [`economics-of-debt` 6.3](../../economics-of-debt/lessons/06-03-bulow-rogoff-and-sanctions.md) a trade penalty that works is never used at all: it is what lets a country borrow. The zero is [selection bias](../../econometrics/reference.md#selection-bias) ([`econometrics` 3.1](../../econometrics/lessons/03-01-potential-outcomes-identification.md)) produced by a model; no course in this library estimates it from sanctions data. How the British blockade of Germany was run from 1914 on, and how much still got through, is in [`world-war-1` 3.1](../../world-war-1/lessons/03-01-the-war-at-sea.md).
