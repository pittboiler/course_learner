# Conflict and Bargaining · Lesson 6.2: Winnable wars: selection and the selectorate

> ⏱ ~15 min · Module 6: Domestic politics and the international economy · Builds on: [6.1](06-01-the-democratic-peace-formally-what-an-opposition-reveals.md), [3.5](03-05-the-leaders-gamble.md), [`institutions-and-development` 3.1](../../institutions-and-development/lessons/03-01-selectorate-theory.md), [`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md), [`international-relations` 3.3](../../international-relations/lessons/03-03-explaining-the-democratic-peace.md) · Unlocks: [6.3](06-03-two-level-games.md)

## Why this matters

Two leaders lose the same war. One pays off her dozen generals and stays in power. The other answers to millions of voters she could never pay off, and she is gone at the next election. If both see this coming, the second should be choosier about the wars she starts and fight harder in them. So democracies ought to win the wars they begin. Do they?

## The idea

A leader who depends on a few people can make up for a failure with favours. A leader who depends on many cannot: there are too many to pay, and what they get from her is policy that works. Defeat is dearer to her, and two things follow. *Before* a war she wants better odds. *During* it she tries harder.

The argument is Bruce Bueno de Mesquita, James Morrow, Randolph Siverson and Alastair Smith's ("An Institutional Explanation of the Democratic Peace", *American Political Science Review*, 1999). [`international-relations` 3.3](../../international-relations/lessons/03-03-explaining-the-democratic-peace.md) gave it in words. [`institutions-and-development` 3.1](../../institutions-and-development/lessons/03-01-selectorate-theory.md) built the [selectorate model](../../institutions-and-development/reference.md#selectorate-model) and left its war predictions to this lesson. The versions below are the course's own, simpler than the authors'. Then comes the record, which is in dispute.

## The model

**The reload.** A leader stays in office by keeping a winning coalition of $W$ people drawn from a selectorate of $S$. With revenue $R$ she keeps the [rent](../../institutions-and-development/reference.md#selectorate-rent) $(R - W^2)(1 - W/S)$, which is also what she could still give away under pressure.

**Players and timing.** Two equally strong states, $i$ and $j$, have coalitions $W_i$ and $W_j$. (1) Either leader may start a war. (2) In a war both choose efforts $e_i, e_j$ at once, which set $i$'s chance of winning, $p_i$. (3) A beaten leader's coalition keeps her or drops her. Everything is common knowledge, and a leader who is indifferent does not attack.

**Payoffs.** Without a war everyone gets 0. Victory is worth $V$ and any war costs $c < V$, whoever wins: to the leader in Step 2, to each coalition member in Step 3. Defeat costs the leader a further $D$ (not the sibling lesson's $D$, a defector's payoff).

**Step 1: what defeat costs.** Suppose a lost war leaves each member worse off with her than with a challenger by $v$. Making that good costs her $Wv$ in private goods, so she [survives defeat](../reference.md#margin-of-safety-in-defeat) if and only if

$$Wv \le (R - W^2)\left(1 - \frac{W}{S}\right).$$

A larger $W$ hurts twice: there are more people to pay and less to pay them with. Take $R = 160$, $S = 40$, $v = 6$. With $W = 4$ she needs 24 out of a rent of 129.6, and stays. With $W = 10$ she needs 60 out of 45, and falls. So $D$ is a manageable bill for the first leader and her office for the second.

**Step 2: which wars she starts.** At a chance $p$ of winning, war is worth $pV - (1-p)D - c$ to her.

**Result (choosing).** She starts a war if and only if $p$ is above her [war threshold](../reference.md#war-threshold)

$$p^* = \frac{D + c}{V + D}, \qquad \frac{dp^*}{dD} = \frac{V - c}{(V + D)^2} > 0.$$

*In words:* whoever has more to lose from defeat demands better odds.

**Step 3: how hard she fights.** Victory is a public good: every member enjoys $V$, however many they are. Effort comes out of their private goods, so $e_i$ costs each member only $e_i/W_i$. The leader serves her coalition by maximizing a member's payoff,

$$V\,\frac{e_i}{e_i + e_j} - \frac{e_i}{W_i}.$$

Multiply by $W_i$ and this is [`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md)'s [asymmetric contest](../../political-economy/reference.md#asymmetric-contests), with valuations $VW_i$ and $VW_j$ and the same [contest success function](../../political-economy/reference.md#contest-success-function), so its second-order check carries over. The first-order condition is

$$V\,\frac{e_j}{(e_i + e_j)^2} = \frac{1}{W_i}.$$

Divide it by the rival's and $e_i/e_j = W_i/W_j$. Substitute back:

**Result ([trying harder](../reference.md#selectorate-war-effort)).**

$$e_i = \frac{V\,W_i^2\,W_j}{(W_i + W_j)^2}, \qquad p_i = \frac{W_i}{W_i + W_j},$$

and a member's gain from the war, before the fixed cost $c$, is $Vp_i - e_i/W_i = Vp_i^2$. *In words:* war effort is a public good, so the leader who must please more people buys more of it and wins more often.

**Comparative statics.** A wider coalition raises a state's effort and its odds. It does not, through effort alone, make anyone choosier: a member gains from war if and only if $Vp_i^2 > c$, that is $p_i > \sqrt{c/V}$, the same standard for every $W$. Caution comes from Steps 1 and 2, better odds from Step 3. They are separate mechanisms.

**Poor targets for each other.** Caution alone is [monadic](../../international-relations/reference.md#monadic-and-dyadic): it raises a leader's standard against everybody. Joined to effort it becomes dyadic. Against a small coalition, the large one's effort brings the odds its high standard demands. Against another large coalition, which tries just as hard, it does not. So such states make [poor targets for each other](../reference.md#poor-targets-for-each-other) and good ones of small coalitions. That is the authors' explanation of the [democratic peace](../../international-relations/reference.md#democratic-peace-finding), and Example 2 puts numbers on it.

**Where the model runs out.** Step 1's $v$ carries the argument: the coalition must blame her for the defeat and believe a challenger would have spared them. The dyadic pattern needs similar strength: make one large coalition's effort count double against another's and its odds are $\frac{2}{3}$, which passes Example 2's standard. The authors accept this, and expect strong democracies sometimes to attack weak ones. Nobody bargains here, so [1.1](01-01-the-puzzle-of-costly-war-and-the-bargaining-range.md)'s puzzle, why two leaders who know the odds do not settle, is set aside. And $W$ is not observed; the dispute over its proxies is in [`institutions-and-development` 3.1](../../institutions-and-development/lessons/03-01-selectorate-theory.md).

## The evidence

Read "large coalition" as "democracy", as the tests below in effect do, and the claim is an argument about [winnable wars](../reference.md#winnable-war-selection).

**P1.** A leader for whom defeat costs more demands better odds. *[theoretical]* *In words:* more to lose, less appetite for a gamble (Step 2).

**P2.** Defeat costs elected leaders more than it costs others. *[empirical]* *In words:* voters cannot be paid to forget.

**P3.** Given measured strength, the wars democracies start differ from other wars in nothing else that decides who wins. *[identifying]* *In words:* no hidden third reason for winning.

**∴ C.** Democracies win more of the wars they start, and careful choice is why. *In words:* pick winnable wars and the record shows it.

**The finding.** Dan Reiter and Allan Stam ("Democracy, War Initiation, and Victory", *APSR*, 1998) compared outcomes in interstate wars, 1816–1982, by regime and by who began the war, controlling for capability and leaving out wars that ended in draws. Democratic initiators were significantly likelier to win; democratic targets were too, less clearly. In their *Democracies at War* (2002; wars of 1816–1987, draws left out), democracies win about 80 percent of their wars and, as Downes and Lyall (below) report it, 93 percent of those they start. They give two reasons: leaders who fear the voters choose with care, and soldiers from democratic societies show more initiative and leadership in the field. The second reason, like Step 3, denies P3.

**Against P2.** Alexandre Debs and H. E. Goemans (*APSR*, 2010) argue that losing power is milder for a democrat, who fares well after office. Likelier to be removed is not the same as having more to lose ([3.5](03-05-the-leaders-gamble.md)).

**Against the finding itself.** Alexander Downes ("How Smart and Tough Are Democracies?", *International Security*, 2009) reports that once [draws count as an outcome](../reference.md#draws-in-war-data), the advantage of democratic initiators and targets is no longer statistically significant. He adds a case against careful choice: in 1965, by his account, senior US officials expected a costly stalemate in Vietnam and escalated anyway. Reiter and Stam replied in the same journal that year, with estimates of the advantage that Downes and Jason Lyall give as 15 to 34 percentage points. Downes and Lyall's own study (October 2026, a **preprint**, not peer-reviewed) uses a much larger list of wars and 11 measures of democracy, and finds no robust advantage for democratic initiators. The larger list, they say, rules out one of 15 points or more, though not a smaller one; the older data hold too few democratic initiators to settle the matter. The claim is that [the advantage](../reference.md#democratic-victory-dispute) is not robust, not that democracies fight badly.

**The crux.** First, whether there is a record to explain once draws and more wars are counted. If there is, then P3: does it come from the wars democracies choose or from how they fight? If from choosing, [initiators should do well and targets need not](../reference.md#initiators-and-targets). If from fighting, both should.

**What would move it.** The record of democracies that were *attacked*, and so chose nothing: a clear advantage there, at given strength, would embarrass choice as the whole story. And the same tests on lists that count draws: an advantage that survived them would embarrass Downes, and one that keeps vanishing leaves both of Reiter and Stam's reasons with nothing to explain. [6.1](06-01-the-democratic-peace-formally-what-an-opposition-reveals.md)'s [account](../reference.md#informational-democratic-peace) is about what the adversary learns; this one is about what the leader risks.

## Picture

![The value of starting a war against the chance of winning, from 0 to 1. Two straight lines meet at 0.9 when victory is certain. Idrellin's starts at minus 1.0 and crosses zero at 0.526; Ulthavar's starts at minus 0.4 and crosses at 0.308. The band between is shaded: there Ulthavar fights and Idrellin does not. Ticks mark odds of 0.25, 0.5 and 0.75, and 0.5 falls inside the band.](assets/06-02-fig1.svg)

An even match falls inside the band: good enough for a leader with little to lose, not for one with much.

## Worked examples

**Example 1 (clean): trying harder.** Invented Idrellin has a coalition of $W = 6$, invented Ulthavar one of $W = 2$. Victory is worth $V = 4$ to every member on either side, and any war costs each member a fixed $c = 1.5$.

- *Efforts:* $\frac{4 \times 36 \times 2}{64} = 4.5$ for Idrellin and $\frac{4 \times 4 \times 6}{64} = 1.5$ for Ulthavar. Idrellin's first-order condition holds: $4 \times \frac{1.5}{36} = \frac{1}{6}$.
- *Odds:* $\frac{6}{8} = 0.75$ against $0.25$.
- *Gains:* $4(0.75)^2 = 2.25$ and $4(0.25)^2 = 0.25$. Idrellin's members would gain from this war ($2.25 > 1.5$); Ulthavar's would not.

**Example 2 (hard): put the halves together.** Idrellin and a twin each have $W = 6$; Ulthavar and a twin each have $W = 2$. All four are equally strong. Every leader values victory at 1 and pays 0.1 for any war. Defeat costs an Idrellin-type leader 0.9 and an Ulthavar-type leader 0.3.

- *Standards (Step 2):* $p^* = \frac{1.0}{1.9} \approx 0.526$ for the first type, $\frac{0.4}{1.3} \approx 0.308$ for the second.
- *Odds (Step 3):* $0.75$ against $0.25$ in a mixed pair, $0.5$ each in a matched one.

| Pair | Would either start it? |
|---|---|
| Idrellin and its twin | $0.5 < 0.526$ on both sides: no war |
| Idrellin and Ulthavar | Idrellin attacks ($0.75 > 0.526$); Ulthavar does not ($0.25 < 0.308$) |
| Ulthavar and its twin | $0.5 > 0.308$ on both sides: war |

Peace among large coalitions, not between large and small. *What it cost to get this:* equal strength, and a $D$ big enough to push the standard above one half, which takes $D > V - 2c = 0.8$. At $D = 0.7$ the standard is $0.8/1.7 \approx 0.471$ and the two large coalitions fight as well. The model cannot say whether real leaders meet that condition. These figures illustrate a mechanism; they estimate nothing.

## Watch out

- **You might think** a leader who demands better odds is a peaceful one, **but actually** she is a selective one. Above her standard she fights like anyone else, and trying harder lifts her odds toward it.
- **You might think** a high win rate among initiators shows better armies, **but actually** a side that picks its wars would show one with ordinary armies. It is the [selection effect](../reference.md#selection-effect-in-crises) of [2.4](02-04-deterrence-and-selection-effects.md).
- **You might think** careful leaders alone explain why democracies rarely fight *each other*, **but actually** caution is monadic. A dyadic pattern needs effort too, and similar strength.

## One-liner

> A leader who cannot buy her way out of a defeat demands better odds and fights harder; whether the record of democracies at war shows it depends on which wars you count, and on who chose them.

## Problems

**P1 (🟢)** *(Formal.)* Use Step 3. Victory is worth $V = 9$ to every member of either coalition, and any war costs each member a fixed $c = 2.5$ on top of the effort. Idrellin has $W = 6$ and Ulthavar $W = 3$. Efforts are chosen at the same time, all of this is common knowledge, and a leader starts a war only if her members gain from it.

(a) Find both efforts, both chances of winning, and a member's gain on each side before the fixed cost.

(b) Who would start this war?

(c) Ulthavar widens its coalition to 6. Who would start it now?

**P2 (🟡)** *(Diagnose: Formal (a) · Exegetical (b).)* An invented study by the analyst Ibelhauer covers 60 wars, each between two states, one of which started it. Every war therefore appears twice, and each row counts outcomes for the state named in it.

| Row | Wars | Won | Lost | Drawn |
|---|---|---|---|---|
| Started by a democracy | 20 | 12 | 2 | 6 |
| Started by an autocracy | 40 | 18 | 12 | 10 |
| Democracy, attacked | 10 | 2 | 5 | 3 |
| Autocracy, attacked | 50 | 12 | 25 | 13 |

She concludes: "Democratic armies fight better."

(a) Find the share of wars won by each kind of *initiator*, first leaving draws out and then counting them as wars not won.

(b) In 100 words or fewer: which rows bear on her conclusion, and why? Which of this lesson's mechanisms, choosing or trying harder, does the table fit better? Name one thing missing from it.

**P3 (🔴)** *(Formal (a)–(b) · Exegetical (c).)* Idrellin has revenue $R = 180$ and a selectorate of $S = 60$. A lost war would leave each member of the leader's coalition worse off with her than with a challenger by $v = 10$. A reform widens the coalition from $W = 3$ to $W = 12$.

(a) Does the leader survive a defeat before the reform? After it?

(b) Victory is worth 100 to her, and any war costs her 20 whoever wins. Defeat costs her a further sum: what she must pay out to survive, or 140 if she falls. Find $p^*$ before and after the reform.

(c) A minister says that the reform "has made Idrellin peaceful". In 60 words or fewer, say what the model supports in this and what it does not.

<details>
<summary>Solutions</summary>

**P1** *(Formal.)*

(a) With $W_i = 6$, $W_j = 3$ and $(W_i + W_j)^2 = 81$:

$$e_i = \frac{9 \times 36 \times 3}{81} = 12, \qquad e_j = \frac{9 \times 9 \times 6}{81} = 6.$$

Check Idrellin's first-order condition: $9 \times \frac{6}{18^2} = \frac{1}{6}$. The chances of winning are $\frac{12}{18} = \frac{2}{3}$ and $\frac{1}{3}$. A member gains $9 \times \frac{2}{3} - \frac{12}{6} = 4$ in Idrellin and $9 \times \frac{1}{3} - \frac{6}{3} = 1$ in Ulthavar, which is $Vp^2$ each time.

(b) Idrellin only: $4 > 2.5$, and $1 < 2.5$.

(c) Neither. With equal coalitions the odds are even (each side now spends $\frac{9 \times 36 \times 6}{144} = 13.5$), and a member's gain is $9 \times \frac{1}{4} = 2.25 < 2.5$.

**Must hit, strict:**

- Efforts 12 and 6, odds $\frac{2}{3}$ and $\frac{1}{3}$, gains 4 and 1.

- Each side's gain, not its chance of winning, is set against the fixed cost.

- In (c) *both* gains are recomputed: Idrellin's falls from 4 to 2.25 although nothing in Idrellin changed.

**Wrong turns:** Comparing $Vp$ with $c$, which forgets that effort is paid for. In (c), $9 \times \frac{1}{2} = 4.5 > 2.5$ would send both to war. Charging a member the whole effort $e_i$ instead of $e_i/W_i$.

---

**P2** *(Formal (a) · Exegetical (b).)*

(a) Leaving draws out: democracies $\frac{12}{14} \approx 86$ percent, autocracies $\frac{18}{30} = 60$ percent. Counting them: $\frac{12}{20} = 60$ percent against $\frac{18}{40} = 45$ percent. The gap shrinks from about 26 points to 15.

**Must hit, strict (b):**

- The last two rows, compared with each other. States that were attacked did not choose their wars, so their record reflects how they fight and not what they picked.

- Attacked democracies won 2 of their 7 decided wars (about 29 percent), attacked autocracies 12 of 37 (about 32): no edge. The edge belongs to the wars democracies *start*, which fits choosing better than trying harder: effort would help the attacked as well.

- One thing missing. For example: the two sides' relative strength; who attacked whom; more than ten attacked democracies.

**Wrong turns:** Taking the initiators' 86 percent as evidence about armies. Reading the third row alone: 2 of 7 looks like weakness until you see that attacked autocracies do no better. Saying that the table proves democracies fight no better: ten wars, with no strength recorded, cannot show that either. Blaming everything on draws: the gap shrinks when they count, but it does not close.

**Model answer (b):** The last two rows. A democracy that starts a war may win because it picked an easy one; a state that is attacked picked nothing. Attacked democracies won two of seven decided wars, attacked autocracies twelve of thirty-seven: about the same. So the advantage sits with the wars democracies choose, which fits careful selection. Trying harder should have helped the attacked too. The table says nothing about relative strength: democracies may have been attacked by stronger states. And ten such wars are too few to settle anything.

---

**P3** *(Formal (a)–(b) · Exegetical (c).)*

(a) *Before:* the rent is $(180 - 9)(1 - \frac{3}{60}) = 171 \times 0.95 = 162.45$, and holding three members costs $3 \times 10 = 30$. She survives.

*After:* the rent is $(180 - 144)(1 - \frac{12}{60}) = 36 \times 0.8 = 28.8$, and holding twelve costs $12 \times 10 = 120$. She falls.

(b) *Before:* $D = 30$, so $p^* = \dfrac{30 + 20}{100 + 30} = \dfrac{5}{13} \approx 0.385$.

*After:* $D = 140$, so $p^* = \dfrac{140 + 20}{100 + 140} = \dfrac{2}{3}$.

Check: at $p = \frac{2}{3}$ war is worth $\frac{200}{3} - \frac{140}{3} - 20 = 0$.

**Must hit, strict (a)–(b):**

- Both sides of the survival condition move: the bill rises from 30 to 120 while the rent falls from 162.45 to 28.8.

- $D = 30$ before and $D = 140$ after. She cannot pay 120 out of 28.8, so after the reform defeat costs her the office.

**Must hit, strict (c):**

- Supported: a higher standard. Defeat would now cost her the office, so she passes up every war with odds between $\frac{5}{13}$ and $\frac{2}{3}$ that she would have fought before.

- Not supported: peace. Above $\frac{2}{3}$ she fights as before, whatever the regime of the target.

**Credit, not required:** the reform also raises the leader's effort, and so her odds. Against an equally strong state with a coalition of 5, Step 3 gives $\frac{3}{8} = 0.375$ before the reform, just below her old standard, and $\frac{12}{17} \approx 0.706$ after it, above the new one. The reform *creates* that war.

**Wrong turns:** Using $D = 120$ after the reform. Reading $p^*$ as the probability of war: it is a standard, and how often it is met depends on the odds she faces.

**Model answer (c):** The model supports "choosier". Defeat would now cost the leader her office, so she wants odds above two in three, where 39 percent used to be enough. It does not support "peaceful". Above that she attacks as before, whoever the target is. And a wider coalition makes her fight harder, so she may meet such odds more often.

</details>

## Flashback

**From Lesson [5.6](05-06-economic-sanctions-as-coercive-bargaining.md) (Economic sanctions as coercive bargaining):** *(Formal (a) · Exegetical (b).)* Invented Wesdrith wants Gartarre to close a smelter, which would cost Gartarre $K = 0.7$. Sanctions would cost it $m = 0.4$ at once; it would then give in after all ($K$ more) or hold out ($s$ more). Gartarre has always known its $s$; to others $s$ is uniform on $[0,1]$. Wesdrith is resolved, but Gartarre believes so only with probability $q = 0.875$: an unresolved sender, if refused, would drop the matter. Gartarre minimizes expected cost and concedes when indifferent. A Wesdrith minister: "They doubt our threats. A blow already felt moves people more than one merely promised. Impose first, then ask."

(a) How likely is Gartarre to give in if Wesdrith threatens first? If it imposes first?

(b) For which $s$ do the two plans end differently, and what does the threat offer there that the blow cannot? Two sentences.

<details>
<summary>Solution</summary>

(a) *Threat first.* Refusing costs $q(m + \min\{K, s\})$ on average. Threats work, since $0.875 \times 1.1 = 0.9625 > 0.7$, and the [hold-out threshold](../reference.md#hold-out-threshold) is $s^* = \frac{0.7}{0.875} - 0.4 = 0.4$. (Check: $0.875 \times 0.8 = 0.7$.) So Gartarre concedes at the threat if $s \ge 0.4$, with probability **0.6**. If it refuses it is sanctioned, and with $s < 0.4 < K$ it holds out, so nothing is added later.

*Impose first.* Now $m$ is gone whatever Gartarre does. It gives in if and only if $s \ge K = 0.7$, with probability **0.3**.

**Must hit, strict (a):**

- 0.6 and 0.3. In the second plan only $K$ and $s$ are compared: $m$ is spent, and $q$ no longer matters.

**Must hit, strict (b):**

- They differ for $0.4 \le s < 0.7$: Gartarre yields to the threat but would sit out the blow.

- By conceding at the threat it still saves $m$. Once the blow has fallen, conceding saves only $s$.

**Wrong turns:** comparing $m + s$ with $K$ after the blow. That gives $s \ge 0.3$, a probability of 0.7, and a minister who looks right.

**Credit, not required:** the minister is right that doubt weakens a threat. A sender believed for certain would win with probability 0.7.

**Model answer (b):** The plans part for $s$ from 0.4 up to 0.7, where Gartarre gives way to the threat but holds out once it has been hit. The threat offers a way to avoid losing $m$, and a blow already felt has taken that away.

</details>

## Connections

- **Backward:** [6.1](06-01-the-democratic-peace-formally-what-an-opposition-reveals.md) also starts from a leader whom many people can remove. [3.5](03-05-the-leaders-gamble.md) set the leader's payoff beside the country's to explain [gambling for resurrection](../reference.md#gambling-for-resurrection), fighting on in a war she should end; here the same private stake decides whether she starts one. [2.4](02-04-deterrence-and-selection-effects.md) taught the habit behind the evidence section: ask how a case got into the data before reading its outcome.
- **Forward:** [6.3](06-03-two-level-games.md) keeps the leader who needs others' consent and moves her from the battlefield to the negotiating table, where that need can be an advantage.
- **Sideways:** [`institutions-and-development` 3.1](../../institutions-and-development/lessons/03-01-selectorate-theory.md) is the parent model, and [`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md) the contest inside it, there with lobbies in place of armies. [`international-relations` 3.3](../../international-relations/lessons/03-03-explaining-the-democratic-peace.md) sets this account among its rivals. Dropping draws is a choice of sample, and [`econometrics` 5.4](../../econometrics/lessons/05-04-censoring-truncation-sample-selection.md) says what such choices can do to an estimate.
