# Conflict and Bargaining · Lesson 1.2: Private information and the risk-return trade-off

> ⏱ ~15 min · Module 1: The bargaining model of war · Builds on: [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md), [`grad-game-theory` 4.1](../../grad-game-theory/lessons/04-01-bayesian-games-bayes-nash.md) · Unlocks: [1.3](01-03-incentives-to-misrepresent.md), [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md), [3.1](03-01-fighting-as-information.md)

## Why this matters

The cabinet of Avellorn, an invented state, will send its neighbour Meldrovar one demand over a disputed province. If it asks for 55 percent, Meldrovar will certainly agree. If it asks for 63 percent, there is better than one chance in four of a war that both would pay for and a smaller demand would have avoided. The cabinet's analysts work through the numbers and recommend 63. They have made no mistake. This lesson shows how a careful government can choose a demand that may start a war.

## The idea

[1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md) found that costly war always leaves a [bargaining range](../reference.md#bargaining-range), and with everything known it predicted no war at all. Now drop one assumption: Avellorn no longer knows how much a war would cost Meldrovar. A range still exists, whatever that cost is, so there is always a deal both prefer to fighting. Avellorn does not know *which* deal. A modest demand is safe but may leave a lot on the table. A bold one wins more if war would be dear for Meldrovar, and starts a war if it would be cheap. Avellorn has to choose how much risk to buy.

You have solved this before in another costume. A demand is a price, and Meldrovar is a buyer whose willingness to pay for peace is private: this is the posted price of [`grad-game-theory` 5.4](../../grad-game-theory/lessons/05-04-bayesian-mechanism-design-optimal-auction.md)'s Problem 1. There a failed sale cost the seller nothing. Here it is a war. [`political-economy` 3.5](../../political-economy/lessons/03-05-agenda-setters-and-veto-players.md) stated the result in words, for an agenda setter unsure of the voter: she trades a bigger budget against the risk of rejection. This lesson supplies the model.

## The model

The game is James Fearon's ("Rationalist Explanations for War", *International Organization*, 1995). He shows, for a broad class of cost distributions, that unless A's own cost of war is too large, its best demand carries some chance of war. The formulas below, for a uniform distribution and for two types, are this course's.

**Players, timing and information.** This is a [take-it-or-leave-it crisis](../reference.md#take-it-or-leave-it-crisis) over a stake worth 1 to each side.

1. Nature draws B's cost of war $c_B$ from a [uniform distribution](../../prob-stat-refresher/lessons/02-03-continuous-distributions.md) on $[\underline c, \bar c]$, with $0 \le \underline c < \bar c$. B learns $c_B$; A does not. The distribution, A's chance of winning $p$ and A's own cost $c_A > 0$ are common knowledge.
2. A demands a share $x$ for itself, once.
3. B accepts, or refuses and fights. B accepts when indifferent.

**Payoffs.** If B accepts, A gets $x$ and B gets $1-x$. If B fights, each gets its [war payoff](../reference.md#war-payoff): $p - c_A$ for A, $1 - p - c_B$ for B. Both sides maximize expected payoffs. Assume $p + \bar c \le 1$, so that no demand discussed here exceeds the whole stake. The solution is a [Bayes–Nash equilibrium](../../game-theory-refresher/reference.md#bayesnash-equilibrium) in which every type of B answers every demand optimally.

**B's reply.** B accepts if and only if $1 - x \ge 1 - p - c_B$, that is $c_B \ge x - p$. So the types that fight are those with *low* costs of war: the more [resolved](../reference.md#resolved-and-unresolved-types) ones. The demand sorts, or *screens*, the types. For $x$ between $p + \underline c$ and $p + \bar c$, the chance of war is the share of types below $x - p$:

$$\Pr(\text{war}) = \frac{x - p - \underline c}{\bar c - \underline c}.$$

**A's choice.** Any demand below $p + \underline c$ gives something away for nothing. So start from there and ask for a tiny amount $\varepsilon$ more. Two things happen.

- *Gain.* A collects $\varepsilon$ from every type that still accepts, a fraction $\dfrac{\bar c - (x-p)}{\bar c - \underline c}$ of them.
- *Loss.* A fraction $\dfrac{\varepsilon}{\bar c - \underline c}$ of types switch from peace to war. On each, A gets $p - c_A$ instead of $x$ and so loses $(x - p) + c_A$.

As $x$ rises the gain shrinks and the loss grows, so A stops where they meet: $\bar c - (x-p) = (x - p) + c_A$. Solving for $x$ gives the demand; if the loss already outweighs the gain at $x = p + \underline c$, A stays there.

**Result (the [risk-return trade-off](../reference.md#risk-return-trade-off)).** If $\bar c - 2\underline c > c_A$, A makes the [demand](../reference.md#optimal-demand-under-uncertainty)

$$x^* = p + \tfrac12(\bar c - c_A), \qquad \Pr(\text{war}) = \frac{\bar c - 2\underline c - c_A}{2(\bar c - \underline c)} > 0 .$$

Otherwise A makes the [safe demand](../reference.md#safe-demand) $p + \underline c$, which no type refuses. *In words:* unless its own war would be dear or its ignorance slight, A asks for more than the toughest opponent would give, and accepts some chance of war as the price of a better deal.

War here is [a chosen gamble](../reference.md#war-as-a-chosen-gamble), not a blunder. A knows the odds of refusal and takes them, and a B that fights does better than by giving in. Yet every war that happens is one both sides would gladly undo once $c_B$ is known: any division strictly between $p - c_A$ and $p + c_B$ would have given each of them more.

**Comparative statics.**

- *Power.* $p$ moves the demand one for one and does not appear in the risk of war. A stronger A asks for more and is refused exactly as often.
- *A's own cost.* A higher $c_A$ lowers both the demand and the risk, until A plays safe.
- *[Spread](../reference.md#spread-of-uncertainty).* Let B's cost be uniform on $[m - s,\ m + s]$, with mean $m$ and half-width $s \le m$. The risk is zero until $s$ passes $(m + c_A)/3$, and $(3s - m - c_A)/(4s)$ after that. A little uncertainty causes no war; past the threshold, more uncertainty means more war.

**Where the model runs out.** The assumption doing the work is a single take-it-or-leave-it demand from the side that does not know. If A could ask again, each refusal would teach it something; [3.1](03-01-fighting-as-information.md) turns battles into that lesson. And B could simply *say* what war would cost it. Why that does not end the problem is [1.3](01-03-incentives-to-misrepresent.md)'s subject, and until it is answered this lesson is half an explanation.

The model also hides only B's *cost*. If B privately knows something about [power](../reference.md#private-information-about-power), the type that refuses is the one that knows A is weak, so a refusal is bad news about A's own odds (Problem 3).

On evidence, Erik Gartzke ("War Is in the Error Term", *International Organization*, 1999) draws an uncomfortable conclusion. If private information is what turns disputes into wars, the deciding factor is something observers could not have seen beforehand, so research can say what shifts the odds of war but not which dispute will end in one.

## Picture

![Two stacked graphs against Avellorn's demand, from 0.50 to 0.85. The upper one shows its expected payoff: it rises in a straight line to 0.55 at the safe demand of 0.55, continues up a gentle hump to a peak of 0.571 at a demand of 0.63, then falls to 0.41 at a demand of 0.85, which is its war payoff. The lower one shows the chance of war: zero up to 0.55, 0.267 at 0.63, and 1 at 0.85.](assets/01-02-fig1.svg)

The peak lies strictly to the right of the safe demand: the last bit of safety is not worth its price. (Numbers from Example 1.)

## Worked examples

**Example 1 (clean): Avellorn's demand.** $p = 0.5$, $c_A = 0.09$, and Meldrovar's cost is uniform on $[0.05, 0.35]$.

- *Is the gamble worth taking?* $\bar c - 2\underline c = 0.35 - 0.10 = 0.25 > 0.09$. Yes.
- *Demand:* $x^* = 0.5 + \tfrac12(0.35 - 0.09) = 0.63$.
- *Risk:* Meldrovar fights if its cost is below 0.13, so war has probability $(0.13 - 0.05)/0.30 = 4/15 \approx 0.267$.
- *Payoff:* $\tfrac{11}{15}(0.63) + \tfrac{4}{15}(0.41) \approx 0.571$, against 0.55 from the safe demand.
- *Check the margin:* the gain is $0.35 - 0.13 = 0.22$ and the loss $0.13 + 0.09 = 0.22$.

| Demand | Chance of war | Avellorn expects |
|---|---|---|
| 0.55 (safe) | 0 | 0.550 |
| 0.60 | 0.167 | 0.568 |
| **0.63** | **0.267** | **0.571** |
| 0.70 | 0.500 | 0.555 |
| 0.80 | 0.833 | 0.475 |

If war cost Avellorn 0.25 or more, it would make the safe demand, and there would be no war.

**Example 2 (hard): two types.** Later lessons use a simpler version. Meldrovar's cost is $c_L$ (*resolved*) with probability $q$ or $c_H > c_L$ (*unresolved*) with probability $1-q$. Only two demands make sense: $p + c_L$, which both accept, and $p + c_H$, which the resolved type refuses. Anything in between is refused by the same type and wins less. Moving from safe to risky gains $c_H - c_L$ from the unresolved type and loses $(p + c_L) - (p - c_A) = c_L + c_A$ on the resolved one, so Avellorn gambles if and only if

$$(1-q)(c_H - c_L) > q(c_L + c_A) \iff q < q^* = \frac{c_H - c_L}{c_H + c_A}.$$

This is the [cut-off belief](../reference.md#two-type-demand-cutoff). Take $p = 0.5$, $c_A = 0.1$, $c_L = 0.1$, $c_H = 0.3$. The safe demand is 0.6, the risky one 0.8, and $q^* = 0.2/0.4 = 0.5$. At $q = 0.3$ Avellorn demands 0.8, runs a 0.3 risk of war, and expects $0.7(0.8) + 0.3(0.4) = 0.68$ against 0.60.

Now let Avellorn grow surer that Meldrovar is resolved. At $q = 0.49$ it still gambles, and the risk is 0.49. At $q = 0.51$ it plays safe, and the risk is *zero*. So war is likeliest not when Meldrovar is probably tough, but when Avellorn is only just confident enough to gamble.

**Where it stops.** At exactly $q = 0.5$ Avellorn is indifferent, and the model does not say which demand it makes. The jump comes from having only two types; in Example 1, with a continuum, the risk moves smoothly.

## Watch out

- **You might think** a war in this model must be somebody's miscalculation, but actually nobody errs. A picked the demand knowing its risk, and a B that refuses does better by fighting.
- **You might think** uncertainty always brings some risk of war, but actually below the threshold spread A insures itself completely, by asking only what the toughest type would give.
- **You might think** a high $p$ makes a bold demand safe, but actually B compares the demand with $p$. What makes a demand dangerous is how far it goes beyond the odds.
- **You might think** *resolved* means strong, but actually every type here wins with the same probability $1-p$. They differ only in what war would cost them, and so in what it is worth to them.

## One-liner

> When you do not know how costly war would be for the other side, the safe demand is best only if your own war would be dear or your ignorance slight; otherwise you ask for more than its most resolved type would give, and pay for the better deal with a chance of war.

## Problems

**P1 (🟢)** *(Formal.)* Avellorn would win a war with probability $p = 0.4$, and war would cost it $c_A = 0.1$ of a stake worth 1. Meldrovar knows its own cost $c_B$; Avellorn knows only that it is uniform on $[0.1, 0.5]$. Avellorn demands a share $x$ for itself, once. Meldrovar accepts (as it does when indifferent) and keeps $1 - x$, or it fights, and then each side pays its cost of war. Find

(a) which types of Meldrovar accept a demand $x$;

(b) Avellorn's optimal demand and the probability of war;

(c) Avellorn's expected payoff, compared with what the safe demand would bring.

**P2 (🟡)** *(Formal (a) · Exegetical (b).)* The same game with $p = 0.5$, $c_A = 0.1$, and $c_B$ uniform on $[0.2 - s,\ 0.2 + s]$, where $0 < s \le 0.2$. A larger $s$ means that Avellorn knows less.

(a) Find the optimal demand and the probability of war as functions of $s$, and evaluate both at $s = 0.05$ and at $s = 0.2$.

(b) An invented memo by Brockelby, Avellorn's planning chief, says: "The less we know about their costs, the less we should ask for." In 80 words or fewer: for which values of $s$ is this right in the model, for which is it wrong, and what does the memo leave out?

**P3 (🔴)** *(Formal (a)–(b) · Exegetical (c).)* Now the secret is about *power*. War would cost each side 0.1, and both know it. Meldrovar's generals know whether Avellorn would win with probability 0.7 or 0.4; Avellorn knows only that 0.7 has probability 0.6, and Meldrovar knows that this is what it believes. Avellorn demands a share $x$ for itself, once; Meldrovar accepts (as it does when indifferent) or fights.

(a) Which two demands could be optimal, and which one is?

(b) Find the probability of war, and the probability of 0.7 at which Avellorn would switch to the other demand.

(c) In 60 words or fewer: Avellorn is refused. What has it learned about its own prospects, and why would a refusal in P1 have taught it nothing of that kind?

<details>
<summary>Solutions</summary>

**P1** *(Formal.)*

(a) Accepting pays Meldrovar $1 - x$; fighting pays $1 - 0.4 - c_B = 0.6 - c_B$. It accepts if and only if $1 - x \ge 0.6 - c_B$, that is $c_B \ge x - 0.4$. The types with low costs refuse.

(b) For $0.5 \le x \le 0.9$ the probability of war is $(x - 0.4 - 0.1)/0.4 = (x - 0.5)/0.4$, and Avellorn expects

$$U(x) = \frac{0.9 - x}{0.4}\,x + \frac{x - 0.5}{0.4}\,(0.3).$$

The derivative is proportional to $0.9 - 2x + 0.3 = 1.2 - 2x$, which is zero at $x^* = 0.6$. This is above the safe demand of 0.5, so it is the optimum. War has probability $(0.6 - 0.5)/0.4 = 0.25$.

Check with the formula: $\bar c - 2\underline c = 0.3 > c_A = 0.1$, and $x^* = 0.4 + \tfrac12(0.5 - 0.1) = 0.6$.

(c) $U(0.6) = 0.75(0.6) + 0.25(0.3) = 0.525$. The safe demand, $0.4 + 0.1 = 0.5$, brings 0.5 for certain. The gamble is worth 0.025 more.

**Must hit, strict:**

- The acceptance rule the right way round: high-cost types accept, low-cost types fight.
- The war branch pays Avellorn $p - c_A = 0.3$, not 0.
- The comparison is with the safe demand $p + \underline c = 0.5$, not with war.

**Wrong turns:** Treating a refusal as "no deal" worth 0, as in the posted-price problem; that puts the peak at $0.45$, below the safe demand, and so advises no gamble at all. Forgetting to check that the solution lies above the safe demand.

---

**P2** *(Formal (a) · Exegetical (b).)*

(a) Here $\underline c = 0.2 - s$ and $\bar c = 0.2 + s$. Avellorn gambles if and only if $\bar c - 2\underline c > c_A$:

$$(0.2 + s) - 2(0.2 - s) = 3s - 0.2 > 0.1 \iff s > 0.1 .$$

- For $s \le 0.1$ it makes the safe demand $0.5 + (0.2 - s) = 0.7 - s$, and there is no war.
- For $s > 0.1$ it demands $0.5 + \tfrac12(0.2 + s - 0.1) = 0.55 + \tfrac{s}{2}$, and war has probability

$$\frac{3s - 0.2 - 0.1}{2(2s)} = \frac{3s - 0.3}{4s}.$$

At $s = 0.05$: demand 0.65, no war. At $s = 0.2$: demand 0.65 again, and war with probability $0.3/0.8 = 0.375$.

**Must hit, strict (a):**

- The two regimes, with the switch at $s = 0.1$.
- The same demand, 0.65, at both values of $s$, with risks of 0 and 0.375.

**Must hit, strict (b):**

- Right for $s \le 0.1$: Avellorn insures against the toughest type, whose cost falls as $s$ grows.
- Wrong for $s > 0.1$: it stops insuring and gambles on the high-cost types, whose cost rises with $s$, so the demand rises.
- Left out: the risk of war, which the size of the demand does not reveal.

**Accept also:** Every demand here is below 0.7, what Avellorn would ask if it knew the cost to be exactly 0.2. So "less than under certainty" is true for every $s$; "less and less" is not.

**Wrong turns:** Using the interior formula below $s = 0.1$: at $s = 0.05$ it gives 0.575 and a negative probability of war. Reading a modest demand as a cautious one: 0.65 is perfectly safe in one case and runs a risk of three in eight in the other.

**Model answer (b):** Right up to $s = 0.1$. There Avellorn asks only what the toughest type would give, and wider ignorance makes the toughest type tougher. Wrong beyond that: Avellorn stops insuring and gambles on the types for which war is dear, so its demand rises with $s$. The memo leaves out the risk of war. At $s = 0.05$ and $s = 0.2$ the demand is the same, 0.65, but the risk is zero in one and 0.375 in the other.

---

**P3** *(Formal (a)–(b) · Exegetical (c).)*

(a) If Avellorn's chance of winning is $p$, Meldrovar accepts if and only if $1 - x \ge 1 - p - 0.1$, that is $x \le p + 0.1$. So it accepts up to 0.8 if $p = 0.7$, and up to 0.5 if $p = 0.4$. Any demand strictly between is refused in the same case as 0.8 and wins less, so only 0.5 and 0.8 can be optimal.

- 0.5 is always accepted and pays 0.5.
- 0.8 is accepted with probability 0.6. When it is refused, $p = 0.4$, and war pays $0.4 - 0.1 = 0.3$. It pays $0.6(0.8) + 0.4(0.3) = 0.60$.

Avellorn demands 0.8.

(b) War comes when $p = 0.4$, so with probability 0.4. Let $\pi$ be the probability Avellorn puts on 0.7. The risky demand is better if and only if

$$0.8\pi + 0.3(1 - \pi) > 0.5 \iff 0.5\pi > 0.2 \iff \pi > 0.4 .$$

Below 0.4 it would demand 0.5, and there would be no war.

**Must hit, strict (a)–(b):**

- The type that refuses is the one that knows Avellorn is *weak*.
- War after a refusal is worth 0.3, computed at $p = 0.4$, not at Avellorn's average estimate.

**Must hit, strict (c):**

- Refusal reveals that its chance of winning is 0.4, so war is worth 0.3 to it, not the 0.48 it would have put on war before the demand.
- In P1 a refusal reveals a low cost for *Meldrovar*. Avellorn's own odds stay at 0.4 and its war payoff at 0.3.

**Wrong turns:** Thinking that the type that fights is the one facing a strong Avellorn. Valuing war after a refusal at the average odds, $0.6(0.7) + 0.4(0.4) = 0.58$, minus 0.1: that ignores what the refusal says.

**Model answer (c):** It has learned that its chance of winning is 0.4. War is worth 0.3 to it, not the 0.48 it would have guessed before. In P1 the secret was Meldrovar's cost. A refusal there says that war is cheap for Meldrovar, which leaves Avellorn's own odds and war payoff exactly where they were.

</details>

## Connections

- **Backward:** [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md) showed that a deal both sides prefer always exists; this lesson keeps the deal and hides where it lies. Types, the [common prior](../../game-theory-refresher/reference.md#common-prior) and best replies type by type are [`grad-game-theory` 4.1](../../grad-game-theory/lessons/04-01-bayesian-games-bayes-nash.md)'s and [`game-theory-refresher` 3.1](../../game-theory-refresher/lessons/03-01-bayesian-games.md)'s.
- **Forward:** [1.3](01-03-incentives-to-misrepresent.md) lets the side with the secret speak before the demand, in the two-type version, and asks whether it helps. [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md) and [2.2](02-02-audience-costs.md) look for messages that are believed because they cost something; there the *resolved* type is defined directly by what war is worth to it. [3.1](03-01-fighting-as-information.md) lets battles do the teaching. [6.3](06-03-two-level-games.md) puts a failed ratification vote where the war is here, and [6.6](06-06-interdependence-and-conflict.md) adds trade.
- **Sideways:** War is this model's version of the sales a monopolist loses by pricing high: in the terms of [`grad-game-theory` 5.4](../../grad-game-theory/lessons/05-04-bayesian-mechanism-design-optimal-auction.md), A sets B's [virtual valuation](../../grad-game-theory/reference.md#virtual-valuation) equal to $-c_A$ rather than to zero, because a failed sale costs A its own share of a war. In [`political-economy` 3.5](../../political-economy/lessons/03-05-agenda-setters-and-veto-players.md) the rejected proposal is a budget and the [reversion point](../../political-economy/reference.md#reversion-point) plays the part of war. [`international-relations` 1.4](../../international-relations/lessons/01-04-1914-the-july-crisis-and-the-costly-war-puzzle.md) lists uncertainty about resolve among the families of answers to its puzzle; this lesson is that family with numbers.
