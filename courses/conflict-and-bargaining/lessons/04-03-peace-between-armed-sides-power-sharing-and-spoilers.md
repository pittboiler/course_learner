# Conflict and Bargaining · Lesson 4.3: Peace between armed sides: power-sharing and spoilers

> ⏱ ~15 min · Module 4: Civil war and terrorism · Builds on: [4.2](04-02-settling-civil-wars-disarmament-and-guarantees.md), [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md), [`comparative-politics` 5.4](../../comparative-politics/lessons/05-04-mill-acton-and-power-sharing.md), [`institutions-and-development` 3.2](../../institutions-and-development/lessons/03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md), [`grad-game-theory` 3.5](../../grad-game-theory/lessons/03-05-bargaining.md) · Unlocks: [4.4](04-04-terrorism-as-costly-signalling.md), [5.4](05-04-arming-under-the-shadow-of-a-bargain.md)

## Why this matters

In invented Erskalun the war stopped and nobody disarmed. The Rillomar Army still holds its hills, the government its barracks, and neither believes a word the other says. The peace holds anyway. [4.2](04-02-settling-civil-wars-disarmament-and-guarantees.md) needed an outsider, because its rebels [gave away the threat](../reference.md#disarmament-commitment-problem) that would have enforced their deal. These rebels kept theirs. How much can such a peace change, and who would rather wreck it?

## The idea

If each side can still make war costly for the other, neither has to trust: breaking the deal brings back a war that both would pay for. An [armed peace](../reference.md#armed-peace) fixes a balance of arms, and the shares follow from it. That also sets its limit. All a peace has to offer a side that comes out of it weaker is a part of what war would have burned. Weaken that side by more, and it fights now.

[`comparative-politics` 5.4](../../comparative-politics/lessons/05-04-mill-acton-and-power-sharing.md) gave Arend Lijphart's case for power-sharing in words. [`institutions-and-development` 3.2](../../institutions-and-development/lessons/03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md) showed that a ruler can promise his allies only what their threat to remove him is worth. This lesson solves the case of two armies, then looks inside one for the people who would lose by peace: [spoilers](../reference.md#spoiler) (not the election kind, a losing candidate who changes the winner).

## The model

This is the course's own teaching version, not a published model.

**Players and timing.** As in 4.2, a government G and rebels R divide a pie worth 1 in every period, for ever, with a common discount factor $\delta$. War ends the game: R wins it with probability $p$ (the *rebels'* chance), the winner takes that period's pie and every later one, and one-time costs $c_R, c_G > 0$ are paid at once. Two things change. There is no guarantor. And the settlement fixes a new balance of arms: from signing on, R would win a war with probability $p'$, the worth of its [retained arms](../reference.md#retained-arms). Both sides sign, or they fight now. Once they have signed, they divide each period's pie, the first included, knowing that either could go back to war at $p'$ and that both would pay again. All this is common knowledge, and a side that is indifferent signs.

**Payoffs.** War now is worth $W_R = \frac{p}{1-\delta} - c_R$ to R and $W_G = \frac{1-p}{1-\delta} - c_G$ to G. Per period (multiply by $1-\delta$) that is $p - (1-\delta)c_R$ and $1 - p - (1-\delta)c_G$. The two add up to $1 - D$, where

$$D = (1-\delta)(c_R + c_G)$$

is the cost of war spread over the periods: the [saving from peace](../reference.md#saving-from-peace).

**Dividing the pie.** After signing, each side must get at least its war flow at $p'$. That leaves $D$ over, and a fraction $\sigma \in (0,1)$ of it goes to R, whose flow is

$$s(p') = p' - (1-\delta)c_R + \sigma D ,$$

while G gets $1 - s(p')$. An equal split, $\sigma = \frac12$, is the [Nash solution](../../grad-game-theory/reference.md#bargaining-two-routes-to-one-split): each keeps its fallback and they halve the rest. Both later threats must be real: $p' \ge (1-\delta)c_R$ and $1-p' \ge (1-\delta)c_G$. Below the first, R's arms are not worth using, and we are back in 4.2.

**Solving it.** R signs if and only if $s(p')$ is at least its war flow today, $p - (1-\delta)c_R$; that is $p' \ge p - \sigma D$. G signs if and only if $1 - s(p') \ge 1 - p - (1-\delta)c_G$; substitute $s(p')$ and collect the costs: $p' \le p + (1-\sigma)D$. Neither goes back to war later, because every period pays each side more than war at $p'$ would.

**Result.** If both later threats are real, then without any outsider both sides sign, and neither later wants war, if and only if $p'$ lies in the [self-enforcing band](../reference.md#self-enforcing-band)

$$p - \sigma D \;\le\; p' \;\le\; p + (1-\sigma)D .$$

*In words:* a settlement that nobody enforces can shift the balance of arms only by as much as war would cost.

**Comparative statics.**

- *The width is always $D$.* In [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md) the costs of war set the width of a [range of divisions](../reference.md#bargaining-range); here they set the width of a range of balances. Costlier war widens it. Patience narrows it: $D \to 0$ as $\delta \to 1$.
- *Bargaining skill only slides it.* A larger $\sigma$ lets R accept a deeper cut in its arms and makes G refuse sooner when the deal strengthens R.
- *$p' = p$ is always inside.* A deal that leaves the balance alone enforces itself. One that moves it far needs 4.2's [third-party guarantee](../reference.md#third-party-guarantee).

**[Consociation as an armed balance](../reference.md#consociation-as-an-armed-balance).** `comparative-politics` 5.4 set out Lijphart's argument in three premises, which the model reads like this.

- *P1, each group fears permanent exclusion.* That is R's payoff with no arms and no one to enforce: nothing.
- *P2, guaranteed shares, self-rule and vetoes remove the fear.* That is $s(p')$, and the share is only as guaranteed as the balance behind it. A veto on paper with $p' = 0$ is 4.2's promise with $g = 0$, no chance of enforcement.
- *P3, secure leaders bargain and their followers accept.* The first half is each period's bargain, struck because both would lose from war.

So the model adds a condition to P2, an enforcer: arms or a guarantor. P3's followers come back below. Keep [three meanings of power-sharing](../reference.md#three-meanings-of-power-sharing) apart: Lijphart's institutions, a dictator's [credible share](../../institutions-and-development/reference.md#credible-share) for his allies, and this armed balance.

**Integrated armies.** Merging the forces does not abolish $p'$. It moves $p'$ into the question of who commands which units: in an [integrated army](../reference.md#integrated-army), posts are $p'$ in another currency. That makes the order of the steps worth a fight. Northern Ireland's agreement was signed on 10 April 1998 and the IRA's disarmament declared complete on 26 September 2005; in between, disputes over those weapons suspended the shared institutions more than once.

**Spoilers.** Stephen John Stedman ("Spoiler Problems in Peace Processes", *International Security*, 1997) gave the name to leaders and parties who believe an emerging peace threatens their power, outlook and interests, and who *use violence* to undermine it. Someone who votes against a deal is not one. A side that gains can still contain some, because its gain is divided inside it, and those who do well in war need not do well in peace.

Let $V_R = \frac{s(p')}{1-\delta}$ be R's value under the accord. A faction that can restart the war gets a share $w$ of $W_R$, or a share $v$ of $V_R$. The [spoiler arithmetic](../reference.md#spoiler-arithmetic): it prefers the accord if and only if $v V_R \ge w W_R$. If R as a whole gains ($V_R > W_R$), the share $v = wW_R/V_R$ holds the faction, and the others keep the whole gain $V_R - W_R$. So there are two handles: a share that beats what war pays the faction, or less ability to restart the war. Only the second touches a faction that no share would satisfy.

Which handle? [Type or capability](../reference.md#spoiler-type-or-capability) is the dispute. Stedman's answer is to identify the spoiler first. As his types are standardly reported, a *limited* spoiler has specific aims, a *greedy* one's aims grow or shrink with cost and risk, and a *total* one wants everything. What chiefly separates spoilers who succeed from those who fail, he holds, is the part played by outside custodians of the peace. Kelly Greenhill and Solomon Major ("The Perils of Profiling", *International Security*, 2006/07) went back to three of his cases, Angola, Mozambique and Cambodia. A fixed type, they argue, cannot explain conduct that changes; would-be spoilers emerge and retreat with their capabilities and opportunities.

**Where the model runs out.** If $p' = p$ always enforces itself, why does any peace ask for arms at all? James Fearon raises the question in a note (2004); Barbara Walter (1997) had argued that disarmament can be staged or put off, but not avoided (both in 4.2). The model has no answer, because it prices nothing about two armies in one country: the gain from [striking first](../reference.md#first-strike-advantage) ([1.5](01-05-first-strikes-and-reciprocal-fear.md)), their upkeep ([5.4](05-04-arming-under-the-shadow-of-a-bargain.md)), a state that cannot tax or police where it does not rule. The assumption doing the work is that a balance, once fixed, stays fixed and looks the same to both. If G can later whittle R's arms down, leaving them is just another promise, and [4.1](04-01-civil-war-as-bargaining-with-the-state.md)'s shifting power is back.

On [evidence](../reference.md#power-sharing-provisions-evidence): Caroline Hartzell and Matthew Hoddie (*American Journal of Political Science*, 2003) study 38 civil wars *already ended by negotiation*, 1945–1998. Peace was likelier to last the more dimensions of power-sharing the settlement specified: political, territorial, military, economic. In 16 agreements of 1980–1996 with military provisions, they (*Journal of Peace Research*, 2003) find that carrying those out in full went with lasting peace; they read it as a costly signal. The worry is selection: easier peaces may be the ones that can write, and carry out, more provisions.

## Picture

![Erskalun: the balance of arms after the accord on the horizontal axis, from 0.1 to 0.9, against what the accord is worth to each side. The rebels' line rises and crosses their war value of 3.5 at a balance of 0.35. The government's line falls and crosses its war value of 4.5 at 0.55. Between the two crossings a shaded band is labelled both sign, with today's balance of 0.45 marked inside it.](assets/04-03-fig1.svg)

Each side signs only where its line is at or above its dashed war value, so the balances both accept form a window around today's.

## Worked examples

**Example 1 (clean): Erskalun and the Rillomar Army.** $p = 0.45$, $c_R = c_G = 1$, $\delta = 0.9$, $\sigma = \frac12$.

- *War now.* $W_R = 4.5 - 1 = 3.5$ and $W_G = 5.5 - 1 = 4.5$. The whole pie is worth 10, so war burns 2.
- *Band.* $D = 0.1 \times 2 = 0.2$, so $0.45 - 0.1 \le p' \le 0.45 + 0.1$, or $[0.35, 0.55]$.
- *Shares.* With equal costs and an even split, $s(p') = p' - 0.1 + 0.1 = p'$: the share equals the strength.

| Balance fixed by the accord | R gets | G gets | Outcome |
|---|---|---|---|
| $p' = 0.3$ | $3 < 3.5$ | $7$ | R refuses |
| $p' = 0.4$ | $4$ | $6$ | both sign |
| $p' = 0.6$ | $6$ | $4 < 4.5$ | G refuses |

At $p' = 0.4$ the gains, $0.5$ and $1.5$, add up to the 2 that war would have burned.

**Example 2 (hard): who inside the Army would wreck it?** The same accord, $p' = 0.4$. The Army's council and its field commanders divide whatever R gets, 60/40 in war but 90/10 under the accord.

- *The council* has $0.6 \times 3.5 = 2.1$ in war and $0.9 \times 4 = 3.6$ in peace.
- *The commanders* have $0.4 \times 3.5 = 1.4$ in war and $0.1 \times 4 = 0.4$ in peace. A deal that gains R $0.5$ costs them $1$.
- *A repair.* They need $v = 1.4/4 = 0.35$ of the accord. The council is left with $0.65 \times 4 = 2.6 > 2.1$ and still wants the deal.

The repair exists because R as a whole gains. At $p' = 0.35$, the bottom of the band, R gains nothing, and paying the commanders their $1.4$ leaves the council at exactly $2.1$. **Where it stops:** the repair is one more promise, made by the council to armed men it will need less with every year of peace, and nothing here enforces it. A commander who wants no accord at any price is outside the arithmetic.

## Watch out

- **You might think** a peace that holds shows the two sides have come to trust each other, **but actually** this one holds with none. Enforcement is not trust.
- **You might think** a larger guaranteed share protects a disarmed group better, **but actually** a promise that nobody enforces is worth nothing at any size.
- **You might think** the model tells rebels to keep their guns, **but actually** it leaves out most of what two armies in one country cost.

## One-liner

> A peace nobody enforces can move the balance of arms only by as much as war would cost, and it is safe only if those who could restart the war gain by it too.

## Problems

**P1 (🟢)** *(Formal.)* In invented Sefronia the government G and the Rillomar Army R divide a pie worth 1 every period, for ever. If war starts now, R wins with probability $p = 0.5$; the winner takes the whole pie from that period on, and the one-time costs are $c_R = 0.8$ and $c_G = 1.2$. An accord on the table leaves R able to win a later war with probability $p' = 0.42$, at the same costs. No outsider will enforce it. If both sign, they split each period's pie, the first included, so that each gets its war flow at $p'$ plus half of what peace saves ($\sigma = \frac12$). Everything is common knowledge, and a side that is indifferent signs.

(a) With $\delta = 0.9$, find the band of balances both sides would accept, R's share of each pie under this accord, and what the accord and war now are worth to each side. Do both sign?

(b) Both sides become more patient: $\delta = 0.95$, with everything else unchanged. Does the accord survive? Say in one sentence why patience has this effect.

**P2 (🟡)** *(Exegetical.)* An **invented** draft accord for Sefronia, by the mediator Orpingdale:

> So that the people of Rillomar need never again fear being shut out of the government of Sefronia:
>
> **Article 1.** The Rillomar Army shall be dissolved within ninety days, and all its arms destroyed.
>
> **Article 2.** One-third of the ministries shall belong to Rillomar in perpetuity.
>
> **Article 3.** The deputies from Rillomar may veto any law on land or language.
>
> **Article 4.** Any dispute about this accord shall go to a commission of nine, five of them named by the government, whose decision is final.

In 130 words or fewer: which of Lijphart's four features (grand coalition, segmental autonomy, proportionality, mutual veto) do Articles 2 and 3 build, and which of the premises P1–P3 does the draft lean on? What does the lesson's model say those two articles are worth once Article 1 has been carried out? Propose one amendment that would change that.

**P3 (🔴)** *(Formal (a) · Exegetical (b).)* Take P1's accord at $\delta = 0.9$. The Army's northern command would get one-third of whatever war now is worth to the Army, but only a quarter of what the Army gets under the accord. If the command fights on, the whole Army is back at war.

(a) Does the command prefer the accord? Find the smallest share of the Army's accord value that holds it (it stays in when indifferent), and check whether the rest of the Army still gains.

(b) A mediator can offer the command that share, or can work to reduce its means to fight. In 120 words or fewer: how would Stedman approach the choice, and how would Greenhill and Major? What single claim divides them, and what would you look for in the command's record to test it?

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

(a) Peace saves $D = (1-\delta)(c_R + c_G) = 0.1 \times 2 = 0.2$ per period. The band is

$$0.5 - 0.1 \;\le\; p' \;\le\; 0.5 + 0.1, \qquad\text{that is}\qquad [0.4,\ 0.6].$$

At $p' = 0.42$ R's share is its war flow plus half the saving: $s = 0.42 - 0.1 \times 0.8 + 0.5 \times 0.2 = 0.42 - 0.08 + 0.1 = 0.44$.

| | Accord | War now |
|---|---|---|
| R | $0.44/0.1 = 4.4$ | $0.5/0.1 - 0.8 = 4.2$ |
| G | $0.56/0.1 = 5.6$ | $0.5/0.1 - 1.2 = 3.8$ |

Both gain, so both sign. Check: the gains $0.2 + 1.8$ add up to $c_R + c_G = 2$.

(b) Now $D = 0.05 \times 2 = 0.1$ and the band shrinks to $[0.45, 0.55]$. The balance $0.42$ lies below it, so R refuses. Directly: R's share would be $0.42 - 0.04 + 0.05 = 0.43$, and it needs its war flow today, $0.5 - 0.05 \times 0.8 = 0.46$. (In totals, $8.6$ against $9.2$.) G would still sign.

Why: the cost of war is paid once, so it weighs less and less against a loss of strength that lowers R's share in every later period.

**Must hit, strict:**

- R compares its share under the accord, which rests on $p'$, with its war flow *today*, which rests on $p$.

- The once-only costs enter a per-period comparison multiplied by $1-\delta$.

- In (b) it is R, the side that comes out weaker, who refuses.

- The sentence sets a cost paid once against a loss that lasts.

**Wrong turns:** comparing R's share with its war flow at $p'$, which it always beats, so that every accord looks acceptable; forgetting that $D$ changes with $\delta$; saying that patient sides value peace more and so must sign.

---

**P2** *(Exegetical)*

**Must hit, strict:**

- Article 2 is proportionality (accept a grand coalition as well, since the seats are in the government). Article 3 is the mutual veto.

- The draft leans on P2: guaranteed shares and vetoes are supposed to remove the fear of exclusion (P1), which its opening line names.

- After Article 1, $p'$ is about zero. Article 4 supplies no outside enforcer, because the government names the majority. The share and the veto are then 4.2's promise with $g = 0$, and in the model they are worth nothing to Rillomar.

- One amendment that supplies an enforcer. Either Rillomar's units are kept, or merged with real shared command of some of them (this raises $p'$), or an outsider with its own means enforces the accord (this raises $g$).

**Wrong turns:** a larger share or a wider veto, which is a bigger promise with nothing behind it; a neutral commission whose rulings nobody can carry out; concluding that power-sharing fails, when the finding is that this draft has no enforcer.

**Model answer:** Article 2 is proportionality and Article 3 a mutual veto. The draft leans on P2: it expects guaranteed seats and a veto to remove the fear of exclusion that its opening line describes. But Article 1 destroys the Army's arms, so $p'$ falls to about zero, and Article 4 sends every dispute to a commission the government controls. No one is left who can make the government keep Articles 2 and 3, so in the model they are 4.2's promise with $g = 0$, worth nothing to Rillomar. Amend Article 1: merge the Army's units into the national army under shared command, with those in Rillomar led by its own officers. That keeps $p'$ above zero and puts something behind the seats and the veto.

---

**P3** *(Formal (a) · Exegetical (b))*

(a) From P1, the accord is worth $4.4$ to the Army and war now $4.2$. The command gets $4.2/3 = 1.4$ from war and $4.4/4 = 1.1$ from the accord, so it prefers war.

To hold it, its share $v$ must satisfy $4.4\,v \ge 1.4$, so $v \ge \frac{1.4}{4.4} = \frac{7}{22} \approx 0.318$.

The rest of the Army then has $4.4 - 1.4 = 3.0$, against $\frac23 \times 4.2 = 2.8$ from war. It still gains, by $0.2$: the whole of the Army's gain.

**Must hit, strict (a):**

- The two shares apply to two different totals, $4.2$ and $4.4$. Comparing one-third with one-quarter is not enough.

- The smallest share, $7/22$, is *below* the command's one-third share of war, because the Army as a whole gains.

- The rest of the Army is compared with two-thirds of $4.2$, not with what it had under the first division of the accord.

**Must hit, strict (b):**

- Stedman: find out first what kind of spoiler this is. The share can hold a command with limited aims; it will not satisfy one that wants everything, and one whose demands grow when they are cheap may simply ask again.

- Greenhill and Major: ask what the command can do and what opportunity it has, including who supplies it. It fights or settles as those change, whatever its character. (Their remedy is material power used to coerce *or* co-opt, so they need not reject the share.)

- The claim that divides them: that a spoiler's type, what it wants, is what decides how it will respond, so that it has to be diagnosed first.

- Something to look for: the same command's demands and conduct before and after its strength or its supplies changed, with the offer unchanged. Demands that stay the same, whether it is weak or strong, embarrass the capability account; conduct that tracks its supplies embarrasses the idea that a fixed type is what matters.

**Wrong turns:** saying that Stedman favours payments and his critics force; calling the command a spoiler because it dislikes the accord, when the term needs violence; declaring one side right.

**Model answer (b):** Stedman would diagnose first. If the command's aims are limited, 7/22 of the accord should hold it; if total, no share will; if greedy, paying may invite a new demand. Greenhill and Major would ask what the command can do and who supplies it. They expect it to settle when weak and fight when strong, so they would work on its means, with the offer as one tool. The dividing claim is that a spoiler's type decides how it responds. I would compare its conduct before and after its supplies changed, with the offer unchanged. Conduct that follows supplies favours Greenhill and Major (though a greedy spoiler might do the same); unchanging demands favour Stedman.

</details>

## Flashback

**From Lesson [4.1](04-01-civil-war-as-bargaining-with-the-state.md) (Civil war as bargaining with the state):** *(Formal (a)–(b) · Exegetical (c).)* In invented Lorzande and Torholme, a government and a minority divide a pie worth 1 every period, for ever; $\delta = 0.7$. Each period the government offers a share of that pie, up to all of it. The minority accepts (also when indifferent) or fights. War ends the game: the winner takes every pie from then on, and each side pays 0.5 once. The minority wins a war now with probability 0.6. From period 2 on that is 0.3 in Lorzande and still 0.6 in Torholme, as everyone knows.

(a) Which state has war now, and what does the other pay?

(b) What if Lorzande's fall to 0.3 comes only in period 3?

(c) A donor writes: "Torholme is the danger: its state will never recover." Reply in one sentence.

<details>
<summary>Solution</summary>

(a) War now is worth $W_1 = \frac{0.6}{0.3} - 0.5 = 1.5$ to either minority. Solve the later periods first.

*Lorzande:* $W_2 = \frac{0.3}{0.3} - 0.5 = 0.5$, so the best peace is $1 + 0.7 \times 0.5 = 1.35 < 1.5$. War now.

*Torholme:* $W_2 = 1.5$, so the best peace is $1 + 0.7 \times 1.5 = 2.05 \ge 1.5$. The government pays $1.5 - 0.7 \times 1.5 = 0.45$ in every period.

(b) In period 2 Lorzande's minority faces the comparison in (a), $1.35 < 1.5$, so it fights then. In period 1 it can therefore count on 1.5 next period, and $0.45$ now is enough to keep it quiet. The government prefers that to war now: $0.55 + 0.7\left(\frac{0.4}{0.3} - 0.5\right) \approx 1.13$ against $0.83$. The delay buys one period of peace and moves the war to period 2.

**Must hit, strict (a)–(b):**

- Today's *whole* pie plus $\delta W_2$ is what war is compared with.

- In (b) the war is postponed, not prevented: the last strong period is the dangerous one.

**Must hit, strict (c):**

- Weakness makes the threat, but a balance that [stays put](../reference.md#steadily-weak-state) can be paid for period by period. It is the coming recovery that breaks the bargain.

**Wrong turns:** ranking the states by how weak they are; in (b), giving the period-1 minority 0.5 for the future, as if the fall had already come.

**Model answer (c):** Torholme can buy peace at 0.45 a period, because its minority will be just as dangerous next year; war comes in Lorzande, whose state will recover.

</details>

## Connections

- **Backward:** [4.2](04-02-settling-civil-wars-disarmament-and-guarantees.md) is the same game with R's arms gone and a guarantor in their place; this lesson's band is [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md)'s range, with the costs of war limiting how far power, rather than territory, can move.
- **Forward:** [4.4](04-04-terrorism-as-costly-signalling.md) models what a spoiler's attack tells the other side ([spoiling](../reference.md#spoiling)); [5.4](05-04-arming-under-the-shadow-of-a-bargain.md) puts a price on the arms that this lesson let both sides keep for nothing.
- **Sideways:** [`comparative-politics` 5.4](../../comparative-politics/lessons/05-04-mill-acton-and-power-sharing.md) owns consociation, its critics and its cases, and this lesson gives its P2–P3 a formal version; [`institutions-and-development` 3.2](../../institutions-and-development/lessons/03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md) is the twin inside a dictatorship, where the threat is a coup; the split is [`grad-game-theory` 3.5](../../grad-game-theory/lessons/03-05-bargaining.md)'s.
