# Institutions & Development · Lesson 3.4: Elections and manipulation under autocracy

> ⏱ ~15 min · Module 3: The logic of political survival · Builds on: [3.2](03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md), [`comparative-politics` 3.4](../../comparative-politics/lessons/03-04-hybrid-regimes.md), [`comparative-politics` 3.7](../../comparative-politics/lessons/03-07-how-dictators-survive-parties-legislatures-and-elections.md), [`grad-game-theory` 4.5](../../grad-game-theory/lessons/04-05-signaling-games-refinements.md), [`comparative-politics` 6.2](../../comparative-politics/lessons/06-02-why-revolutions-surprise-grievance-expectation-and-cascades.md) · Unlocks: [3.5](03-05-co-optation-and-the-rulers-sensors-legislatures-media-and-protest.md), [5.2](05-02-clientelism-and-vote-buying.md)

## Why this matters

Imagine election night in a country whose ruler cannot lose. A minister who has been thinking of breaking with him waits for the number. An honest count would give the ruler 58 percent, which is plenty. The number read out is 76. Why fake eighteen points you do not need? Alberto Simpser asks the question of real regimes in *Why Governments and Parties Manipulate Elections* (2013): why manipulate a vote blatantly, and to excess, when victory is not in doubt? In this lesson's model the answer is the minister.

## The idea

[`comparative-politics` 3.7](../../comparative-politics/lessons/03-07-how-dictators-survive-parties-legislatures-and-elections.md) lists what [elections under autocracy](../../comparative-politics/reference.md#elections-under-autocracy) do for a ruler. They tell him which local agents deliver and where support is thin: that is information he *receives*. They also display strength: that is a message he *sends*, and it is this lesson's subject. The setting is [electoral authoritarianism](../../comparative-politics/reference.md#electoral-authoritarianism), above all the [hegemonic-party regime](../../comparative-politics/reference.md#hegemonic-party-regime), whose rivals are legal and never win power.

Two accounts of the message. For Beatriz Magaloni (*Voting for Autocracy*, 2006), the elections Mexico's PRI held like clockwork were no hollow ritual: a crushing majority tells any politician weighing a split that his chances outside the party are poor ([deterrence by margin](../reference.md#deterrence-by-margin)). Simpser's audience is wider. [Excess manipulation](../reference.md#excess-manipulation) projects an image of strength that shapes what citizens, bureaucrats, politicians, parties, unions and business do, and wards off later challenges.

There is a catch. If margin can be manufactured, why does anyone believe it? Because manufacturing costs something, and a ruler with little real support has further to climb. A strong ruler can therefore report a number that a weak one would find too expensive to fake. That is a costly signal, and [`grad-game-theory` 4.5](../../grad-game-theory/lessons/04-05-signaling-games-refinements.md) has the [machinery](../../grad-game-theory/reference.md#signaling-how-to-solve-one-and-how-to-refine-it). The model below is this lesson's own teaching version, in the spirit of both authors; neither writes it this way.

## The model

**Players and timing.** A ruler and one insider, the politician weighing a split ([margin signaling model](../reference.md#margin-signaling-model)).

1. Nature makes the ruler *strong* (true vote share $v_H$, in percent) or *weak* (true share $v_L < v_H$). The ruler knows which. The insider thinks him weak with probability $\pi_0$.
2. The ruler reports a share $r$ (his *margin*, for short), no lower than his true one and at most 100. Every point he adds costs him $c > 0$.
3. The insider sees $r$ and stays or splits.

Everything but the ruler's type is common knowledge. The manufactured points come from two stages of Schedler's [menu of manipulation](../../comparative-politics/reference.md#menu-of-manipulation), as [`comparative-politics` 3.4](../../comparative-politics/lessons/03-04-hybrid-regimes.md) names them: "Whether a vote is free" (voters bought or intimidated) and "Whether votes count evenly" (tallies falsified). Each item has its own price per point; $c$ is that price, in money, agents and legitimacy.

**Payoffs.** The ruler gets $B$ if the insider stays and 0 if he splits, minus the cost of his fraud, $c(r - v)$, where $v$ is his true share. The insider gets $g > 0$ from splitting from a weak ruler, $-\ell < 0$ from splitting from a strong one, and 0 from staying. If he believes the ruler is weak with probability $\mu$, splitting is worth $\mu g - (1-\mu)\ell$, so he splits when

$$\mu > \bar\mu = \frac{\ell}{g + \ell},$$

his [split threshold](../reference.md#split-threshold). (This $\mu$ is a belief, as in `grad-game-theory`, not Module 2's share destroyed.) Assume $\pi_0 > \bar\mu$: hearing nothing, he splits.

**Solution.** Look for an equilibrium in which the two types report different numbers, so the insider can read the type off the report.

- *Weak ruler.* Once identified he faces the split whatever he reports, so he fakes nothing and gets 0.
- *Strong ruler.* He reports some $r_H$; the insider, now sure of him, stays.
- *No copying.* A weak ruler who reported $r_H$ would get $B - c(r_H - v_L)$. This must not exceed 0 (we let an indifferent weak ruler stay honest), so $r_H \ge v_L + B/c$.

Costlier margins than that can also separate, but they are fragile: the strong ruler could shave off a point and still report more than any weak ruler would pay to copy. That is the [intuitive criterion](../../grad-micro/reference.md#intuitive-criterion-chokreps) ([`grad-micro` 5.2](../../grad-micro/lessons/05-02-signaling.md)), and the only separating margin it leaves is the cheapest.

**Result.** A separating equilibrium exists if and only if $v_L + B/c \le 100$. The [least-cost margin](../reference.md#least-cost-margin) and the fraud $f$ behind it are

$$r_H = \max\left\{v_H,\; v_L + \frac{B}{c}\right\}, \qquad f = \max\left\{0,\; v_L + \frac{B}{c} - v_H\right\},$$

and the strong ruler's payoff is $B - cf = \min\{B,\; c(v_H - v_L)\}$.

*In words:* the strong ruler inflates his margin to the point a weak ruler could not afford to match, and what he keeps is at most the value of his [head start](../reference.md#strong-rulers-advantage), the points he did not have to buy.

One caution. Since a point costs both types the same $c$, there are also equilibria in which a weak ruler sometimes copies and the insider sometimes stays, at margins between $v_H$ and $r_H$. They pay the strong ruler the same, and the criterion does not remove them. This lesson and its problems use the separating one.

**Comparative statics.** Where there is fraud ($v_L + B/c > v_H$):

- $\partial r_H/\partial B = 1/c$ and $\partial r_H/\partial v_L = 1$: higher stakes, or a weak type who starts closer, make copying more tempting, so proof takes a bigger number.
- $\partial r_H/\partial c = -B/c^2$: dearer fraud shrinks the number needed. The strong ruler's payoff $c(v_H - v_L)$ *rises* with $c$ and does not depend on $B$.
- $\partial r_H/\partial v_H = 0$: [margin is not support](../reference.md#margin-is-not-support). The number says which type he is, not how many people back him.

If instead $\pi_0 \le \bar\mu$, the insider stays unless the report exposes a weak ruler. There is then an equilibrium in which both types report $v_H$, as long as copying costs the weak one no more than $B$: the strong ruler proves nothing, and only the weak one cheats.

**Margin against credibility.** This is the menu's [trade-off](../reference.md#margin-against-credibility). A point of margin persuades only because it is expensive. Make fraud cheaper, by packing the count with loyalists, and each point convinces less, so more points are needed. Once $c$ falls below $B/(100 - v_L)$, even 100 percent proves nothing (Example 2). A ruler who can print any number he likes has lost the use of numbers.

**Where the model runs out.** The assumption doing the work is the audience: one insider, who knows what fraud costs. If he does not know $c$, a huge margin may mean strength or merely cheap fraud. And other people are watching.

- *A crowd that is provoked.* A blatantly stolen election can give citizens a common moment to act: Joshua Tucker's reading of the post-communist "colored revolutions" (*Perspectives on Politics*, 2007; [when institutions undo the regime](../../comparative-politics/reference.md#when-institutions-undo-the-regime)). It is the focal point a cascade needs ([`comparative-politics` 6.2](../../comparative-politics/lessons/06-02-why-revolutions-surprise-grievance-expectation-and-cascades.md)). The model has no crowd, so it cannot say when margin turns into provocation.
- *A crowd that discounts.* In Andrew Little's model ("Elections, Fraud, and Election Monitoring in the Shadow of Revolution", *Quarterly Journal of Political Science*, 2012) an election is a public signal in a game of revolution. Citizens mark the result down for expected fraud, so in equilibrium average protest and the risk of revolution are what they would be if fraud were impossible ([fraud discounting](../reference.md#fraud-discounting)). Monitors can then be worth having: they tie the incumbent's hands and reduce the fraud.
- *The opposite signal.* In Georgy Egorov and Konstantin Sonin's "Elections in Non-Democracies" (*Economic Journal*, 2021), an incumbent who knows he is popular shows it by holding a *fair* election ([fair-election signal](../reference.md#fair-election-signal)); heavy repression of elites makes fair elections less likely.

Whether a big margin deters, provokes or is shrugged off thus depends on who is watching and what they know. The models assume it; only evidence can say which fits a given regime.

## Picture

![Cost of manufacturing a reported vote share for a weak ruler starting at 46 percent and a strong ruler starting at 58 percent, against the value 30 of keeping the insider; the weak ruler's line reaches 30 at a reported share of 76, where the strong ruler's cost is 18](assets/03-04-fig1.svg)

The margin is read off the *weak* ruler's line: at 76 copying costs him all that loyalty is worth, while the strong ruler, 12 points ahead, still keeps 12.

## Worked examples

**Example 1 (clean): invented Brasquell.** Let $v_H = 58$, $v_L = 46$, $B = 30$, $c = 1$. The insider gains $g = 3$ by leaving a weak ruler and loses $\ell = 2$ by leaving a strong one, so $\bar\mu = 2/5 = 0.4$. His prior is $\pi_0 = 0.5$: without proof he splits.

- A weak ruler would pay for up to $B/c = 30$ points to be believed, which takes him to $46 + 30 = 76$. So $r_H = \max\{58, 76\} = 76$.
- Fraud is $76 - 58 = 18$ points. The strong ruler keeps $30 - 18 = 12 = 1 \times (58 - 46)$.
- Check the weak ruler: at 76 he would get $30 - 30 = 0$, no better than honesty. At 75 he would get 1 and would copy, so 75 proves nothing.

Now vary the strong ruler's real support. At $v_H = 50$ or $v_H = 70$ he still reports 76. Only from 76 upward is the reported share the true one.

**Example 2 (hard): invented Pentravel, where proof is unaffordable.** Same shares, prior and $c$, but a succession fight doubles the stakes: $B = 60$. Separation would need $46 + 60 = 106$ percent. No report proves strength ([unaffordable proof](../reference.md#unaffordable-proof)). What happens instead? Try the strong ruler at the ceiling, $r = 100$, with 42 points of fraud.

- If the weak ruler never copied, 100 would be proof, and he would want to copy. If he always copied, 100 would be no news, and the insider would split. So he copies with a probability $q$ that leaves the insider exactly at his threshold after seeing 100:

$$\frac{0.5q}{0.5q + 0.5} = 0.4 \quad\Longrightarrow\quad q = \tfrac{2}{3}.$$

- The insider, indifferent, stays with a probability $s$ that leaves the weak ruler indifferent: $60s = 100 - 46 = 54$, so $s = 0.9$. After any other number he splits.
- The strong ruler gets $0.9 \times 60 - 42 = 12$, the same $c(v_H - v_L)$ as in Example 1. A weak ruler escapes the split with probability $\tfrac{2}{3} \times 0.9 = 0.6$.

Where it stops giving an answer: the strong ruler could sit at any margin from 58 to 100 in an equilibrium of this kind, with the same payoffs, and there is no separating one to select, so the model no longer predicts the number. What it does say is that at these stakes even a 100 percent vote leaves a doubt of 0.4. That is a caution from this model about the display reading, not a claim of Simpser's.

## Watch out

- **You might think fraud shows the ruler feared losing, but actually** in the separating equilibrium the only ruler who cheats is the strong one, and he cheats to be told apart, not to win.
- **You might think this is [`grad-game-theory` 4.5](../../grad-game-theory/lessons/04-05-signaling-games-refinements.md)'s single crossing, but actually** a point costs both types the same. They separate because the weak ruler starts further down and has only $B$ to gain.
- **You might think monitors can only hurt a ruler who cheats, but actually** a higher $c$ hurts the weak ruler's imitation more than the strong ruler's proof.
- **You might think "elections give the regime information" and "elections show its strength" are one claim, but actually** the first is about what the ruler learns, the second about what others do.

## One-liner

> A ruler who would win anyway may still buy margin, because his number must be one a weak ruler could not afford to fake; it tells insiders which kind of ruler he is, not how much support he has.

## Problems

All three use the lesson's model: the ruler reports a share, then the insider stays or splits, and on his prior he would split. Take the least-cost separating equilibrium throughout.

**P1 (🟢)** *(Formal.)* Invented Pentravel has $v_H = 62$, $v_L = 50$, $B = 20$ and $c = 1.25$.

(a) Find the strong ruler's reported share, his fraud, what the fraud costs him and his payoff.

(b) Redo (a) with $v_H = 70$.

**P2 (🟡)** *(Formal (a) · Exegetical (b).)* Invented Brasquell admits election monitors, who double the cost of each manufactured point from $c = 1$ to $c = 2$. Here $v_H = 55$, $v_L = 40$ and $B = 33$.

(a) Find the reported share, the fraud and the strong ruler's payoff before and after. Why is he better off?

(b) In 80 words or fewer: in Little's (2012) model, what does fraud do for the incumbent in equilibrium, why may monitors still be worth having, and how does that reason differ from the one in (a)?

**P3 (🔴)** *(Formal (a) · Exegetical (b).)* An **invented** investment-bank note, signed by an analyst named Tarrowby:

> "Brasquell's ruler took 94 percent of the vote, up from 72 percent last time. He has never been more popular, and we are upgrading the country's stability outlook."

Suppose both results are least-cost separating margins with some fraud in them, $v_L = 50$ at both elections, and $c = 1$ at the first.

(a) What $B/c$ does each margin imply? Give two parameter changes, with numbers, either of which would produce the whole rise with $v_H$ unchanged. What does each margin tell you about $v_H$?

(b) In 150 words or fewer: what would have to be true in the model for the note's "more popular" to follow from the two numbers? Then take $v_H = 60$ and say what each of your two changes does to the strong ruler's payoff and to the insider's decision, and what that does to the upgrade.

<details>
<summary>Solutions</summary>

**P1** *(Formal.)*

(a) A weak ruler would pay for up to $B/c = 20/1.25 = 16$ points, which takes him to $50 + 16 = 66$. Since $66 \le 100$, separation is possible, and $r_H = \max\{62, 66\} = 66$. Fraud is $66 - 62 = 4$ points and costs $1.25 \times 4 = 5$. The payoff is $20 - 5 = 15$.

Check: $c(v_H - v_L) = 1.25 \times 12 = 15$. A weak ruler copying 66 would get $20 - 1.25 \times 16 = 0$, so he does not.

(b) Now $r_H = \max\{70, 66\} = 70$. The strong ruler's true share is already beyond what a weak one would pay to copy (copying 70 would leave him $20 - 1.25 \times 20 = -5$). Fraud is 0, the cost is 0 and the payoff is $B = 20$.

**Must hit, strict:**

- The number comes from the *weak* ruler's no-copying condition, $B \le c(r_H - v_L)$, not from anything about the strong ruler's own costs.

- In (b), the maximum switches to $v_H$: the ruler reports the truth because the truth is proof enough.

**Wrong turns:** Adding $B/c$ to $v_H$ (78): that is the most the strong ruler would pay for, not the least that deters copying. Reporting 66 in (b): that is below his true share, and the truth costs nothing and deters copying by itself. Forgetting to divide $B$ by $c$.

---

**P2** *(Formal (a) · Exegetical (b).)*

(a) *Before* ($c = 1$): $v_L + B/c = 40 + 33 = 73$, so $r_H = 73$, fraud is $73 - 55 = 18$ and the payoff is $33 - 18 = 15$.

*After* ($c = 2$): $v_L + B/c = 40 + 16.5 = 56.5$, so $r_H = 56.5$, fraud is $1.5$, its cost is $2 \times 1.5 = 3$ and the payoff is $33 - 3 = 30$.

Both agree with $c(v_H - v_L)$: $1 \times 15$ and $2 \times 15$. Each point now costs him more, but he needs far fewer of them. The weak ruler, who would have to buy 15 points more than he does at any margin, is priced out much sooner.

**Must hit, strict (a):**

- Both margins, both frauds and both payoffs, with the cost counted at the new price after the change ($2 \times 1.5$, not $1.5$).

- The reason: dearer fraud deters the *weak* ruler's copying at a lower number.

**Must hit, strict (b):**

- In Little's equilibrium fraud does nothing for the incumbent: citizens discount it, so average protest and the risk of revolution are the same as if he could not cheat.

- Monitors tie his hands and so reduce fraud that convinces nobody.

- The difference: in (a) fraud does work, since it separates the strong ruler from the weak one in the insider's eyes, and monitors help by making that proof cheaper. The audiences differ too: citizens deciding whether to protest, against one insider.

**Wrong turns:** Saying Little finds that fraud *raises* protest (that is nearer Tucker's point, and a different claim). Saying monitors help in (a) because they stop the fraud: the strong ruler still cheats, by 1.5 points.

**Model answer (b):** In Little's model citizens expect fraud and mark the result down, so in equilibrium it changes neither average protest nor the risk of revolution. Monitors are worth having because they tie the incumbent's hands and cut fraud that fools nobody. In (a) the fraud is not futile: it convinces the insider that the ruler is strong. Monitors help there because they price out the weak ruler's imitation, so the strong ruler can prove himself with fewer points.

---

**P3** *(Formal (a) · Exegetical (b).)*

(a) With fraud, $r_H = v_L + B/c$, so $B/c = r_H - v_L$: it is $72 - 50 = 22$ at the first election and $94 - 50 = 44$ at the second. It doubled. With $c = 1$ at first, $B = 22$ at first. Either of these does it alone:

- the stakes double: $B$ from 22 to 44 with $c = 1$;

- fraud becomes half as costly: $c$ from 1 to 0.5 with $B = 22$, since $22/0.5 = 44$.

About $v_H$ the margins say little. In the fraud region $r_H$ does not depend on it. The first margin says only that $50 < v_H < 72$, the second only that $50 < v_H < 94$. A ruler with an unchanged share of 51 or of 71 fits both numbers.

**Must hit, strict (a):**

- $B/c$ of 22 and 44, and two channels with numbers that each reach 94.

- $r_H$ is independent of $v_H$ where there is fraud, so each margin gives only a range for $v_H$.

**Must hit, strict (b):**

- The assumption the note needs: the reported shares are the true ones. In the model that means no fraud at either election, so $v_H$ was 72 and is now 94, each at least $v_L + B/c$ at its own date.

- The payoffs at $v_H = 60$: with doubled stakes, $c(v_H - v_L)$ stays at 10; with cheaper fraud it halves, from 10 to 5.

- The insider stays at both elections on either change, so the higher number marks no gain in deterrence. On neither change does it support an upgrade.

**Wrong turns:** Using a rise in $v_L$ as a channel. The stem fixes $v_L$, and it could not do the job alone anyway: it would have to reach 72, above an unchanged $v_H < 72$. Concluding that the ruler has become *less* popular: the model gives no such inference either. Turning the answer into a claim about a real regime.

**Model answer (b):** The note reads reported shares as true shares. In the model that holds only without fraud: true support would have had to be 72 and then 94, each at least $v_L + B/c$ at the time. With fraud, the number tracks the stakes and the price of fraud, not support. Take $v_H = 60$. If the stakes doubled, the strong ruler's payoff is still 10: he spends the whole increase on proof. If fraud became half as costly, it fell from 10 to 5: a bigger margin and a weaker hand, because a weak ruler can now copy more cheaply. Either way the insider stays at both elections. So the rise is no evidence of more support, and nothing in it justifies the upgrade. Evidence about what fraud costs, or what a split would now cost the ruler, would tell us more.

</details>

## Flashback

**From Lesson [3.2](03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md) (Authoritarian power-sharing: the ruler and his coalition):** *(Formal (a) · Exegetical (b).)* In invented Anskeria rents are worth 1 a period, and the council stays in only for a share $s_{\min} = 0.3$. If the ruler grabs the whole 1, he is detected with probability $\pi = 0.5$ (undetected, nothing changes). A detected grab brings a coup, and from the next period he has 0 for ever with probability $p = 0.45$, otherwise 1 for ever. Illness has just cut his discount factor for good, from 0.9 to 0.6. An invented memo to the council: "Our coup would succeed with probability 0.45, and we ask for only 0.3. An audit that catches every grab will hold him to the bargain."

(a) Find the credible share before the illness, after it, and after it with the audit ($\pi = 1$). With the audit, what is the smallest $p$ that would sustain the bargain?

(b) In 70 words or fewer: what does the memo get right, and what does it leave out?

<details>
<summary>Solution</summary>

(a) Use $\bar s = \frac{\delta\pi p}{1 - \delta + \delta\pi}$.

- Before: $\frac{0.9 \times 0.5 \times 0.45}{0.1 + 0.45} = \frac{0.2025}{0.55} \approx 0.368 \ge 0.3$. The bargain holds.
- After: $\frac{0.6 \times 0.5 \times 0.45}{0.4 + 0.3} = \frac{0.135}{0.7} \approx 0.193 < 0.3$. It fails.
- After, with the audit: $\delta p = 0.6 \times 0.45 = 0.27 < 0.3$. It still fails. Check: honouring is worth $0.7/0.4 = 1.75$, a grab $1 + 0.6 \times 0.55/0.4 = 1.825$.

With the audit he honours if and only if $\delta p \ge s_{\min}$, so the smallest $p$ is $0.3/0.6 = 0.5$.

**Must hit, strict (a):**

- 0.368, 0.193 and 0.27, each compared with 0.3; then $p = 0.5$.

**Must hit, strict (b):**

- Right: $p > s_{\min}$, the [condition](../reference.md#boix-svolik-condition) without which no audit could help. The audit does raise the [credible share](../reference.md#credible-share).

- Left out: his discount factor. The coup comes next period, so to him it is worth at most $\delta p = 0.27$, however good the detection.

**Wrong turns:** treating $p > s_{\min}$ as enough: it means only that some $\delta < 1$ would do (with the audit, $\delta \ge 2/3$). Concluding that the council will strike first: the model gives it no such move.

**Model answer (b):** The memo is right that the coup threat exceeds the share it protects; otherwise no audit could work. It is right too that detection helps, from 0.193 to 0.27. It leaves out the ruler's impatience. Punishment starts next period, and he values next period at only 0.6 of this one, so even a certain response is worth 0.27 to him, less than the 0.3 he would have to give up.

</details>

## Connections

- **Backward:** the insider here is one of the allies of [3.2](03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md), where a [party that monitors the ruler](../reference.md#party-as-monitoring-device) makes his promised [share](../reference.md#credible-share) credible to them; an election works the other way round, making his strength credible to the same people. [`comparative-politics` 3.4](../../comparative-politics/lessons/03-04-hybrid-regimes.md) classifies the regimes and lists the menu, and [3.7](../../comparative-politics/lessons/03-07-how-dictators-survive-parties-legislatures-and-elections.md) says what [oversized majorities](../../comparative-politics/reference.md#oversized-majorities) are for; this lesson prices them.
- **Forward:** [3.5](03-05-co-optation-and-the-rulers-sensors-legislatures-media-and-protest.md) turns from what the ruler shows to what he learns, with elections as one sensor beside legislatures, the press and permitted protest. [5.2](05-02-clientelism-and-vote-buying.md) opens up one item on the menu, the bought vote, and asks how a buyer knows he got what he paid for.
- **Sideways:** the solution method is Spence's, from [`grad-micro` 5.2](../../grad-micro/lessons/05-02-signaling.md) and [`grad-game-theory` 4.5](../../grad-game-theory/lessons/04-05-signaling-games-refinements.md), with fraud in place of education and the same waste: every manufactured point is spent to prove something the ruler already knows. The crowd this model leaves out is the subject of [`comparative-politics` 6.2](../../comparative-politics/lessons/06-02-why-revolutions-surprise-grievance-expectation-and-cascades.md) and, as a threshold game, [`political-economy` 3.1](../../political-economy/lessons/03-01-free-riding-and-threshold-games.md).
