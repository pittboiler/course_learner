# Institutions & Development · Lesson 3.3: Repression, loyalty and the information problem

> ⏱ ~15 min · Module 3: The logic of political survival · Builds on: [2.1](02-01-the-elite-the-citizens-and-the-revolution-constraint.md), [3.1](03-01-selectorate-theory.md), [`comparative-politics` 3.6](../../comparative-politics/lessons/03-06-how-dictators-survive-coercion-and-the-palace.md), [`comparative-politics` 6.2](../../comparative-politics/lessons/06-02-why-revolutions-surprise-grievance-expectation-and-cascades.md), [`political-economy` 3.1](../../political-economy/lessons/03-01-free-riding-and-threshold-games.md), [`political-economy` 4.4](../../political-economy/lessons/04-04-regulatory-capture.md) · Unlocks: [3.5](03-05-co-optation-and-the-rulers-sensors-legislatures-media-and-protest.md)

## Why this matters

In invented Sendralia one newspaper still prints angry letters: farmers about prices, teachers about pay, one province about everything. The security chief offers to shut the page down, cheaply. The morning after, there are no complaints, and the ruler can no longer tell a contented province from a frightened one. What was the letters page worth to him? This lesson puts a number on it.

## The idea

[`comparative-politics` 3.6](../../comparative-politics/lessons/03-06-how-dictators-survive-coercion-and-the-palace.md) states the [dictator's dilemma](../../comparative-politics/reference.md#dictators-dilemma) in words: the more a ruler represses, the more his subjects hide what they think, so the less he knows. (It is a problem of information, not a prisoner's dilemma.) Its [6.2](../../comparative-politics/lessons/06-02-why-revolutions-surprise-grievance-expectation-and-cascades.md) describes the [cascade](../../comparative-politics/reference.md#threshold-cascade) that silence can hide. This lesson prices the dilemma.

The starting point is Ronald Wintrobe's. His dictator stays in power with [two instruments](../reference.md#two-instruments), repression and bought loyalty. "The Tinpot and the Totalitarian" (*American Political Science Review*, 1990) contrasts [two extremes](../reference.md#tinpot-and-totalitarian). The tin-pot wants only to minimize the cost of staying in power, so as to enjoy the fruits of office; the totalitarian maximizes power over the population. When the economy declines they respond in opposite directions: the tin-pot represses more, the totalitarian less. *The Political Economy of Dictatorship* (1998) adds [tyrants and timocrats](../reference.md#tyrant-and-timocrat).

Loyalty here is support a ruler buys. It is not [3.1](03-01-selectorate-theory.md)'s [loyalty norm](../reference.md#loyalty-norm), a coalition member's fear of being left out of the next coalition.

The question is how the two instruments interact when using one blinds you in using the other. A ruler who can see who is discontented pays exactly those worth paying. A ruler who has frightened everyone into praising him must pay everyone or no one.

## The model

This is the lesson's [own teaching version](../reference.md#repression-information-model), not Wintrobe's model: his two instruments, a ruler with the tin-pot's objective, and the dilemma priced as lost information.

**Players and timing.** A ruler faces a mass 1 of social groups. A share $a$ is irreconcilable: hostile whatever he pays. A share $b$ is buyable: discontented, but quiet if paid $t$, with $0 < t < 1$. The rest are content. Everyone knows the shares; only a group knows its own type.

1. The ruler stays **open** or **represses**.
2. If he is open, groups say what they think and he sees every type. If he represses, every group professes contentment ([preference falsification](../../comparative-politics/reference.md#preference-falsification)).
3. He pays $t$ to whichever groups he chooses.
4. Each discontented group he has not appeased rises: for certain if he is open, with probability $1 - e$ if he has repressed, where $e \in [0,1]$ is repression's efficacy.

**Payoffs.** Each uprising costs him 1 and repression costs $k$. He minimizes expected uprisings plus payments plus $k$. (Here $t$ is not Module 1's tax rate, and $k$ is not [`political-economy` 3.1](../../political-economy/lessons/03-01-free-riding-and-threshold-games.md)'s group threshold.)

**Open.** Paying a content or irreconcilable group buys nothing. Paying a buyable group costs $t < 1$ and saves 1. So he pays exactly the buyable:

$$C_{\text{open}} = a + bt.$$

**Repress.** All groups now look alike. Paying one picked blind costs $t$ and finds a buyable group with probability $b$, averting an expected loss of $1 - e$. That is worth it iff $t < b(1-e)$, and the answer is the same for every group, so he pays everyone or no one:

$$C_{\text{rep}} = k + a(1-e) + \min\{t,\ b(1-e)\}.$$

**The benchmark.** Suppose repression left him able to see. He would pay each buyable group iff $t < 1 - e$:

$$C^*_{\text{rep}} = k + a(1-e) + b\min\{t,\ 1-e\}.$$

**Result.** Repression destroys information worth

$$\Lambda = C_{\text{rep}} - C^*_{\text{rep}} = \min\{t,\ b(1-e)\} - b\min\{t,\ 1-e\} \ \ge\ 0,$$

and the ruler represses iff

$$k < K = K^* - \Lambda, \qquad K^* = ae + b\,\bigl(t - \min\{t,\ 1-e\}\bigr).$$

*In words:* repression pays only if what it would gain with the ruler's eyes open exceeds its price *plus* the [information it destroys](../reference.md#lost-value-of-information).

*Why.* $K^*$ is $C_{\text{open}} - C^*_{\text{rep}}$ before $k$ is subtracted, and $K$ is the same comparison for the blind ruler ([when repression pays](../reference.md#when-repression-pays)). $\Lambda \ge 0$ because both $t$ and $b(1-e)$ are at least $b\min\{t, 1-e\}$.

**Comparative statics.** More irreconcilables favour repression: $\partial K/\partial a = e$. The price of loyalty works differently in three regions:

| Price of loyalty | The blind repressor pays | $\Lambda$ | $\partial K/\partial t$ |
|---|---|---|---|
| $t < b(1-e)$ | everyone | $(1-b)t$ | $-(1-b)$ |
| $b(1-e) < t < 1-e$ | no one | $b(1-e-t)$ | $b$ |
| $t \ge 1-e$ | no one | $0$ | $b$ |

So $K$ is V-shaped in $t$, lowest at $t = b(1-e)$, exactly where ignorance costs most. In the middle region dearer loyalty makes repression more attractive, and the reason is informational: $K^* = ae$ does not move, but knowing whom to pay is worth less when paying is dear. If decline raises loyalty's price, that sign is consonant with Wintrobe's tin-pot; the route is this lesson's, not one it attributes to him. In the bottom region information is worth nothing, because even a ruler who could see would pay no one.

**Censorship as a choice with a cost.** [Censorship](../reference.md#censorship-as-a-choice-with-a-cost) is repression aimed at information. A blanket ban works like repression above. A policy that cuts coordination but lets complaint through ([selective censorship](../reference.md#selective-censorship)) keeps the ruler's eyes open, and if it stops uprisings equally well he would pay up to $\Lambda$ more for it.

Gary King, Jennifer Pan and Margaret Roberts ("How Censorship in China Allows Government Criticism but Silences Collective Expression", *American Political Science Review*, 2013) collected posts from nearly 1,400 Chinese social-media services in the first half of 2011, before censors reached them, then revisited each to see whether it had been removed. *What is compared:* removal rates of posts by subject, across 85 topic areas, inside bursts of discussion against outside them. *What it assumes:* that a post marked as removed was removed by censors, and that the bursts differ in the kind of event behind them, not in something else censors react to. *What they report:* posts criticizing the state were no more likely to be removed than others (criticism of the censors themselves was an exception); posts about events with potential for collective action were, whether they attacked the state or praised it. Dimitar Gueorguiev and Edmund Malesky (*Journal of Politics*, 2019) reply that a significant share of the sampled posts coincided with official consultation campaigns that had invited criticism, so the category mixes solicited with unsolicited criticism; after re-analysing the data they argue for a more conservative version of the thesis.

(A democratic incumbent buying the media's silence is [`political-economy` 4.4](../../political-economy/lessons/04-04-regulatory-capture.md)'s [media capture](../../political-economy/reference.md#media-capture). The ruler who keeps a freer press as his own sensor is [3.5](03-05-co-optation-and-the-rulers-sensors-legislatures-media-and-protest.md)'s.)

**Where the model runs out.** The assumption doing the work is that openness reveals types truthfully while the shares $a$ and $b$ stay fixed and known.

- *Speech is not free of strategy.* If complaint earns $t$, content groups would complain too, and openness would cost more than $a + bt$.
- *The shares hide as well.* Repression can change discontent, and falsification conceals how much there is: a quiet society and one a single [threshold](../../comparative-politics/reference.md#revolutionary-threshold) from a cascade look the same from the palace. King, Pan and Roberts note a matching limit: their data miss self-censorship, the post never written.
- *Each group here rises on its own.* In fact uprisings feed on one another and need coordination, which is what selective censorship targets.
- *Someone must carry the order out.* Repression is delegated, and soldiers deciding whether to fire on a crowd face [a threshold game](../reference.md#choice-to-shoot) of their own ([threshold public goods](../../political-economy/reference.md#threshold-public-goods)), which this course names but does not solve. An army the ruler depends on can also name its price ([moral hazard in repression](../../comparative-politics/reference.md#moral-hazard-in-repression)). So $k$ and $e$ are not his alone to set.

The King–Pan–Roberts finding fits a ruler who keeps the information and cuts the coordination. Fitting is not showing that this is the motive.

## The dilemma as a wedge

![Expected cost against the cost of repression k, for Example 1. Openness is flat at 0.22. Repression that can see starts at 0.17 and crosses it at k equals 0.05. Blind repression starts at 0.20 and crosses it at k equals 0.02. The vertical gap between the two rising lines is 0.03 throughout.](assets/03-03-fig1.svg)

Between $k = 0.02$ and $k = 0.05$ the ruler would repress if repression left him able to see, and stays open because it would not.

## Worked examples

**Example 1 (clean): invented Sendralia.** One group in ten is irreconcilable, three in ten are buyable: $a = 0.1$, $b = 0.3$, $t = 0.4$, $e = 0.5$, $k = 0.03$.

- Open: $0.1 + 0.3 \cdot 0.4 = 0.22$.
- Repression that could see: $0.4 < 1 - e = 0.5$, so he would pay the buyable: $0.03 + 0.05 + 0.12 = 0.20$.
- Blind repression: a payment is worth making iff $0.4 < 0.3 \cdot 0.5 = 0.15$, so he pays no one: $0.03 + 0.05 + 0.15 = 0.23$.

He stays open. The information is worth $\Lambda = 0.23 - 0.20 = 0.03$, so $K = K^* - \Lambda = 0.05 - 0.03 = 0.02 < k$. With his eyes open, repression would have paid; the whole reason it does not is what it would stop him learning. A slightly dearer loyalty raises $K$ at rate $b = 0.3$.

**Example 2 (hard): invented Mossbrand, where the sign flips.** Loyalty is cheap: $a = 0.2$, $b = 0.3$, $t = 0.1$, $e = 0.5$, $k = 0.02$.

- Open: $0.2 + 0.03 = 0.23$.
- Blind repression, paying everyone: $0.02 + 0.10 + 0.10 = 0.22$. Paying no one: $0.02 + 0.10 + 0.15 = 0.27$.

He represses *and* [pays everyone](../reference.md#blanket-patronage). Spending on loyalty rises from 0.03, aimed, to 0.10, sprayed: the two instruments move together. The information costs him $\Lambda = 0.7 \cdot 0.1 = 0.07$, with $K^* = 0.10$ and $K = 0.03$. Now dearer loyalty makes repression *less* attractive, at rate $-0.7$: by $t = 0.15$, $K$ has fallen to $-0.005$, and he would not repress even for free. Past that point it climbs again.

*Where it stops.* Whether to pay everyone or no one turns on whether $b$ exceeds $t/(1-e) = 0.2$. The model hands him $b = 0.3$. But a regime that has repressed for years has only professions of contentment to estimate $b$ from. If he believes $b = 0.15$ he pays no one, expecting 0.195, and gets 0.27, worse than staying open. The model prices not knowing *who* is discontented; it has no answer for a ruler who no longer knows *how many*.

## Watch out

- **You might think** the dilemma means repression never pays, but actually it is a price, not a prohibition: a ruler still represses when $k < K$, and where $t \ge 1-e$ the price is zero.
- **You might think** repression and bought loyalty are substitutes, but actually the model has both cases: a blind ruler drops loyalty spending when it is dear and spreads it over everyone when it is cheap.
- **You might think** King, Pan and Roberts showed that Chinese censorship removes criticism, but actually they report that criticism of the state was no more likely to come down than other posts; what came down was talk of events that could bring people together.
- **You might think** a quiet country is a loyal one, but actually under repression the contented and the frightened say the same thing.

## One-liner

> Repression costs a ruler its price plus the information it destroys, so he represses only when what he would gain with his eyes open covers both.

## Problems

**P1 (🟢)** *(Formal.)* In invented Sendralia a new census of opinion gives $a = 0.15$ and $b = 0.2$; loyalty costs $t = 0.5$, repression's efficacy is $e = 0.6$ and its cost is $k = 0.02$.

(a) Find $C_{\text{open}}$, $C_{\text{rep}}$ and $\Lambda$. What does the ruler do, and whom does he pay?

(b) In one sentence, explain the value of $\Lambda$ you found.

**P2 (🟡)** *(Formal.)* In invented Mossbrand $a = 0.1$, $b = 0.4$, $t = 0.3$ and $e = 0.6$.

(a) Find the largest cost of repression at which the ruler represses, and the largest at which he would if repression did not blind him.

(b) A bad harvest raises the price of loyalty to $t = 0.35$. Recompute both. Does repression become more or less attractive, and through which of the two terms in $K = K^* - \Lambda$?

**P3 (🔴)** *(Formal (a) · Exegetical (b).)* An invented memo from the security adviser Strommel to Sendralia's ruler: "Criticism is the seed of revolt. Ban every critical post. The ban costs us almost nothing: a few clerks and a filter." Take $a = 0.12$, $b = 0.25$, $t = 0.3$ and $e = 0.5$. The ban costs $k = 0.02$ and works exactly like repression in the model. A selective policy deletes only calls to assemble; it stops uprisings equally well, costs $k_s$, and leaves the ruler able to see every type.

(a) Show that the ban does not beat staying open. Find the values of $k_s$ at which the selective policy beats staying open, and those at which it beats the ban.

(b) In 150 words or fewer: which cost does the memo leave out? What did King, Pan and Roberts (2013) compare, and what did they report about criticism? And what would have to be true of $\Lambda$, holding $K^*$ and $k$ at their values here, for the ban to beat staying open? Name one parameter change that would make the ban beat staying open.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) *Open.* He pays the buyable, since $t = 0.5 < 1$: $C_{\text{open}} = 0.15 + 0.2 \cdot 0.5 = 0.25$.

*Repress.* A blind payment is worth making iff $t < b(1-e)$, that is $0.5 < 0.2 \cdot 0.4 = 0.08$. It is not, so he pays no one: $C_{\text{rep}} = 0.02 + 0.15 \cdot 0.4 + 0.08 = 0.02 + 0.06 + 0.08 = 0.16$.

*Information.* $\Lambda = \min\{0.5,\ 0.08\} - 0.2 \cdot \min\{0.5,\ 0.4\} = 0.08 - 0.08 = 0$.

He represses, since $0.16 < 0.25$, and pays no one. Check: $K = K^* = 0.15 \cdot 0.6 + 0.2\,(0.5 - 0.4) = 0.11 > 0.02$.

(b) Since $1 - e = 0.4 < t = 0.5$, even a ruler who could see would rather leave a buyable group to repression than pay it, so knowing who the buyable are would change nothing he does.

**Must hit, strict:**

- $C_{\text{open}} = 0.25$, $C_{\text{rep}} = 0.16$, $\Lambda = 0$; represses, pays no one.

- The reason: the information would not change his action.

**Wrong turns:** charging him for paying everyone under repression ($0.02 + 0.06 + 0.5$) without checking that paying no one is cheaper. Explaining $\Lambda = 0$ by saying he already knows who is discontented: he knows less than before, but what he has lost has no use.

---

**P2** *(Formal)*

(a) $b(1-e) = 0.4 \cdot 0.4 = 0.16 < t = 0.3$, so the blind ruler pays no one. And $t = 0.3 < 1 - e = 0.4$, so a ruler who could see would pay the buyable.

- $K^* = ae + b\,(t - t) = 0.1 \cdot 0.6 = 0.06$.
- $\Lambda = 0.16 - 0.4 \cdot 0.3 = 0.04$.
- $K = 0.06 - 0.04 = 0.02$.

Check directly: $C_{\text{open}} = 0.1 + 0.12 = 0.22$ and $C_{\text{rep}} = k + 0.04 + 0.16 = k + 0.20$, so he represses iff $k < 0.02$. (At equality he is indifferent.)

(b) At $t = 0.35$ the region is the same: $0.16 < 0.35 < 0.4$. $K^* = 0.06$ is unchanged, $\Lambda = 0.16 - 0.14 = 0.02$, and $K = 0.04$. Repression becomes more attractive, entirely through $\Lambda$: the gain from repressing with open eyes has not moved, but knowing whom to pay is worth less now that paying them costs more.

**Must hit, strict:**

- (a) $K = 0.02$, $K^* = 0.06$.

- (b) $K = 0.04$, $K^* = 0.06$; more attractive, through the fall in $\Lambda$ from 0.04 to 0.02.

**Wrong turns:** using Example 2's rule that dearer loyalty discourages repression: that holds only where $t < b(1-e)$ and the blind ruler pays everyone. Comparing $C_{\text{rep}}$ with $C^*_{\text{rep}}$ to decide whether he represses: the alternative to repression is openness.

---

**P3** *(Formal (a) · Exegetical (b))*

(a) *Open:* $0.12 + 0.25 \cdot 0.3 = 0.195$.

*Ban:* $b(1-e) = 0.125 < 0.3$, so he pays no one: $0.02 + 0.06 + 0.125 = 0.205 > 0.195$. The ban does not beat staying open.

*Selective:* he sees types, and $t = 0.3 < 1 - e = 0.5$, so he pays the buyable: $k_s + 0.06 + 0.075 = k_s + 0.135$.

- It beats staying open iff $k_s < 0.195 - 0.135 = 0.06$, which is $K^*$.
- It beats the ban iff $k_s < 0.205 - 0.135 = 0.07$, which is $k + \Lambda = 0.02 + 0.05$.

The first is the one that binds his choice, since staying open already beats the ban.

**Must hit, strict (a):**

- 0.195 against 0.205; $k_s < 0.06$ and $k_s < 0.07$, with a blind ruler who pays no one and a seeing ruler who pays the buyable.

**Must hit, strict (b):**

- The memo counts the ban's price $k$ and leaves out $\Lambda$: with criticism banned, the ruler cannot tell the buyable from the content.

- King, Pan and Roberts compared how often posts on different subjects were removed, and reported that criticism of the state was no more likely to be removed than other posts; posts about events with potential for collective action were, whatever their attitude to the state.

- The ban wins iff $\Lambda < K^* - k = 0.06 - 0.02 = 0.04$. Here $\Lambda = 0.05$, so it fails narrowly.

- One change that makes the ban win: fewer buyable groups ($b < 0.2$); dearer loyalty ($t > 0.34$); more irreconcilables ($a > 0.14$) or more effective repression ($e$ above about 0.53). Very cheap loyalty ($t$ below about 0.053), at which he blankets everyone, also works. The direction with its reason is enough; the exact cutoff is not required.

**Accept:** a challenge to the model on the memo's own terms: if open criticism itself turns groups irreconcilable, openness costs more than 0.195. Credit it if the answer says that this changes the model's assumption that $a$ is fixed. (It needs only $a > 0.13$ under openness, with $a$ still 0.12 under the ban.)

**Wrong turns:** saying the ban wins only if information is worthless: $\Lambda < 0.04$ is enough. Saying the study found that criticism is what gets censored. Treating the study as proof that the memo is wrong about Sendralia: it reports what was removed in one country in one period, not what a ruler gains by it.

**Model answer (b):** The memo prices the ban at clerks and a filter and leaves out the information it destroys. With every critic silent, the ruler cannot tell a group he could buy off from one that is content. King, Pan and Roberts compared removal rates of Chinese social-media posts by subject. They reported that criticism of the state was no more likely to be removed than other posts, while posts about events that could produce collective action were, whether hostile or friendly to the state. In the model the ban beats openness only if the lost information is worth less than $K^* - k = 0.04$; here it is worth 0.05. Fewer buyable groups would do it: below $b = 0.2$ there is too little discontent worth finding for blindness to cost much.

</details>

## Flashback

**From Lesson [3.1](03-01-selectorate-theory.md) (Selectorate theory):** *(Formal (a) · Exegetical (b).)* An invented cable from invented Abrenhast: "The ruler has a revenue of 144. She spends 64 on roads and clinics, hands her council 4 in all, and keeps 76. The budget shows whom she must please: the public first, while the council hardly matters."

Suppose the budget is the equilibrium of 3.1's model. A member's utility is $2\sqrt g + x$; the incumbent offers first; one defection installs a challenger with the same revenue, who offers his coalition its best bundle and then picks its members afresh from the selectorate.

(a) Recover the coalition's size $W$, the selectorate's size $S$ and each member's private good $x$. Check that the model gives a rent of 76.

(b) In 80 words or fewer, correct the cable's reading of the 64 and of the 4.

<details>
<summary>Solution</summary>

(a) Since $g = 64 < R = 144$, this is the interior case, where $g = W^2$. So $W = 8$, and $R - W^2 = 80$.

Total private spending is $W(R - W^2)/S = 640/S = 4$, so $S = 160$. Each member gets $x = 4/8 = 0.5$, which agrees with $(R - W^2)/S = 80/160$.

Rent: $80\left(1 - \frac{8}{160}\right) = 80 \times 0.95 = 76$. The budget adds up: $64 + 4 + 76 = 144$.

**Must hit, strict (a):**

- $W = 8$ from the public good alone; $S = 160$ from private spending (or from the rent); $x = 0.5$; the check on 76.

**Must hit, strict (b):**

- The 64 is aimed at the eight. Up to $\sqrt g = W$, the [public good is the cheaper way](../reference.md#public-vs-private-goods) to please them; everyone else enjoys it without being needed.

- The 4 shows the council's price, not its importance. She needs all eight, but a deserter has only a $W/S = 0.05$ chance of a place under the challenger (the [loyalty norm](../reference.md#loyalty-norm)).

**Wrong turns:** reading $x = 4$ per member: the 4 is the total. Taking a large public good as proof that many people must be pleased: here it takes eight.

**Model answer (b):** The 64 is spent to keep eight people, not the public. For a coalition of eight, a shared good is the cheaper way to deliver utility until 64 has been spent; the public benefits because the good is shared. The 4 is small because the eight are cheap, not because they are unimportant. Losing one would remove her, but a deserter has a one-in-twenty chance of a place under the challenger, so half a unit each holds them.

</details>

## Connections

- **Backward:** [2.1](02-01-the-elite-the-citizens-and-the-revolution-constraint.md) put the threat from below in reduced form as the [revolution constraint](../reference.md#revolution-constraint), and [2.3](02-03-repression-concession-democracy-the-inverted-u.md) gave repression a price; here repression has a second price, paid in information. [3.1](03-01-selectorate-theory.md)'s leader knows exactly whom she must pay, which is what this lesson's repressor gives up.
- **Forward:** [3.4](03-04-elections-and-manipulation-under-autocracy.md) and [3.5](03-05-co-optation-and-the-rulers-sensors-legislatures-media-and-protest.md) turn to the sensors a ruler may keep on purpose: elections, legislatures, a partly free press, tolerated protest.
- **Sideways:** the hidden preferences are Kuran's ("Now Out of Never", *World Politics*, 1991), taught in [`comparative-politics` 6.2](../../comparative-politics/lessons/06-02-why-revolutions-surprise-grievance-expectation-and-cascades.md); whether soldiers fire is [its 6.5](../../comparative-politics/lessons/06-05-when-uprisings-win-nonviolence-defection-and-2011.md)'s [security-force defection](../../comparative-politics/reference.md#security-force-defection). $\Lambda$ is a [value of information](../../decision-theory/reference.md#value-of-information) in the decision theorist's sense: never negative, and zero when knowing would not change the act. A blind ruler is a classifier with its features erased; all he can do is choose the better constant prediction.
