# Conflict and Bargaining · Lesson 5.5: Alliances: credibility, entrapment and abandonment

> ⏱ ~15 min · Module 5: Security, arming, alliances and coercion · Builds on: [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md), [2.2](02-02-audience-costs.md), [2.4](02-04-deterrence-and-selection-effects.md), [5.4](05-04-arming-under-the-shadow-of-a-bargain.md), [`international-relations` 1.3](../../international-relations/lessons/01-03-the-balance-of-power-and-the-concert-of-europe.md), [`international-relations` 2.5](../../international-relations/lessons/02-05-nuclear-deterrence.md), [`political-economy` 3.2](../../political-economy/lessons/03-02-olsons-logic-of-collective-action.md) · Unlocks: [5.6](05-06-economic-sanctions-as-coercive-bargaining.md), [6.1](06-01-the-democratic-peace-formally-what-an-opposition-reveals.md)

## Why this matters

Hintervale, a strong (invented) state, has signed a treaty to defend its small friend Klemparra. In neighbouring Tromvelda a general reads the text and puts an invasion plan back in the safe. In Klemparra a minister reads the same text and takes out of a drawer an old claim to Tromvelda's mines: who would dare stop us now? On one evening the same promise has made war less likely and more likely. Which effect wins?

## The idea

A promise to defend a friend has two readers. The adversary reads "attack, and you fight us both", and is deterred. The friend reads "whatever I do, I am covered", and may grow bold. Both respond to one number, the chance that the promise will be kept, so making it ever firmer need not keep shrinking the danger.

Glenn Snyder named the two fears inside every alliance ("The Security Dilemma in Alliance Politics", *World Politics*, 1984). *Abandonment* is the partner failing to come. *Entrapment* is being dragged into a war over the partner's interests that you do not share. Easing one fear tends to feed the other ([entrapment and abandonment](../reference.md#entrapment-and-abandonment)). This [alliance security dilemma](../reference.md#alliance-security-dilemma) runs between *friends*; the [security dilemma](../../international-relations/reference.md#security-dilemma) of `international-relations` 2.4 runs between rivals. (*Jack* Snyder, of [chain-ganging](../../international-relations/reference.md#chain-ganging) and of [2.5](02-05-do-audience-costs-exist.md)'s critique of audience costs, is someone else.)

## The model

This is our own teaching version. That a promise can deter and embolden at once is Snyder's point, and the subject of Brett Benson's *Constructing International Security* (2012); the payoffs and the threshold are ours.

**Players and timing.**

1. The patron (Hintervale) signs a treaty that will cost it $a \ge 0$ if it stands aside when the ally is attacked. This is [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md)'s [tied hand](../reference.md#tying-hands), a cost paid only if the promise is broken. Part of $a$ may be [2.2](02-02-audience-costs.md)'s [audience cost](../reference.md#audience-cost), paid at home; part may be lost credit with other allies.
2. The ally (Klemparra) stays *moderate* or turns *bold*, pressing a claim of its own.
3. The adversary (Tromvelda) sees all this and attacks or not. Its cost of war is private, uniform on $[0,1]$.
4. After an attack the patron learns its own cost of war, uniform on $[0,W]$, and intervenes or stands aside.

**Payoffs.** Standing aside costs the patron $v+a$, where $v < W$ is what the ally is worth to it. So it intervenes if and only if its war cost is below $v+a$, and the [probability of intervention](../reference.md#probability-of-intervention) is

$$\pi = \min\{1,\ (v+a)/W\}.$$

That is how [an alliance ties hands](../reference.md#alliance-as-tied-hands): $a$ raises $\pi$. A successful attack is worth $t_0$ to the adversary against a moderate ally and $t_1$ against a bold one, with $0 < t_0 < t_1 \le 1$. It succeeds for certain if the patron stands aside, and with probability $r < 1$ if the patron comes. An abandoned ally loses $K$; a defended one, for simplicity, nothing. A bold ally that is left in peace gains $b$.

**Solving it, backwards.** The adversary attacks if its cost of war is below what the attack is worth on average. So the chances of attack on a moderate and on a bold ally are

$$P_0 = t_0\,[1-\pi(1-r)], \qquad P_1 = t_1\,[1-\pi(1-r)].$$

Hold the ally's conduct fixed, and a firmer promise always deters better. This is [extended deterrence](../reference.md#extended-deterrence): [2.4](02-04-deterrence-and-selection-effects.md)'s logic with someone else's territory at stake, so that the question becomes whether the patron would really come. (The third step of Kennedy's address, in [`international-relations` 2.5](../../international-relations/lessons/02-05-nuclear-deterrence.md), is such a promise.)

But the ally's conduct is not fixed. It turns bold if and only if

$$\underbrace{b\,(1-P_1)}_{\text{gain if left in peace}} \ >\ \underbrace{(P_1-P_0)(1-\pi)K}_{\text{extra risk of being attacked and abandoned}}.$$

As $\pi$ rises, the left side grows, because attacks become rarer. The right side shrinks, for the same reason and because abandonment becomes rarer too. At $\pi = 1$ it is zero.

**Result.** Suppose the ally would stay moderate if it were sure to stand alone: $b(1-t_1) < (t_1-t_0)K$. Then there is exactly one [emboldenment threshold](../reference.md#emboldenment-threshold) $\pi^*$, strictly between 0 and 1. The ally is moderate up to $\pi^*$ and bold above it. The chance of attack falls until $\pi^*$, **jumps up** there, and then falls again. *In words:* up to a point a firmer promise buys safety; past it, the promise also buys the friend's recklessness.

So attacks are rarest either exactly at $\pi^*$ or under a certain promise, and certainty is better only if $t_1 r < t_0[1-\pi^*(1-r)]$.

**Comparative statics.** $\pi^*$ rises with $K$ (an ally that dreads abandonment behaves) and falls with $b$. It also falls as $r$ falls: the better the patron fights, the sooner its ally turns bold. Snyder's dilemma can be read off the right-hand side. What restrains the ally is $(1-\pi)K$, the *remaining* chance of abandonment, so a patron cannot remove that fear and keep the restraint. This is [moral hazard](../reference.md#moral-hazard-in-alliances), with a difference: in [`grad-micro` 5.4](../../grad-micro/lessons/05-04-moral-hazard-principal-agent.md) the action is hidden, while here the patron may watch the boldness happen and still be bound.

**Ways out.** One is a [conditional commitment](../reference.md#conditional-commitment): attach the promise to conduct, so that a bold ally loses the cover. In the model that keeps the deterrence without the jump, provided conduct can be judged, and whoever judges it holds the ally's security in its hands. Benson's own version names the hostile acts by the adversary that call for help. He also studies deliberate ambiguity, which restrains by leaving some of the risk with the ally. Troops on the ally's soil can raise the price of standing aside and give the patron a say there. And a weak ally may pay for its cover in freedom of action, with bases or influence over its policy: the [security-autonomy trade-off](../reference.md#security-autonomy-trade-off) of James Morrow's "Alliances and Asymmetry" (*American Journal of Political Science*, 1991).

**Why sign anything?** Morrow's review "Alliances: Why Write Them Down?" (*Annual Review of Political Science*, 2000) gives a treaty two ways to add credibility: it can signal an intention to help, or change the costs and benefits of helping. Our $a$ is the second. What each ally then *contributes* is another problem. Mancur Olson and Richard Zeckhauser (1966) treat the common defence as a public good, so the largest member carries more than its share ([`political-economy` 3.2](../../political-economy/reference.md#exploitation-of-the-great-by-the-small)).

**Are promises kept?** Earlier work found allies joining each other's wars about 25 percent of the time. Brett Ashley Leeds, Andrew Long and Sara McLaughlin Mitchell (2000) asked instead whether, when war came, each state did what its treaty required, and found 74.5 percent. The [reliability figures](../reference.md#alliance-reliability-figures) since then:

| Study | Period | Commitments honoured in war |
|---|---|---|
| Leeds, *International Organization*, 2003 | 1816–1944 | about 75 percent |
| Berkemeier and Fuhrmann, *Research & Politics*, 2018 | 1816–2003 | 50 percent (defence pacts 41) |
| the same | before 1945 | 66 percent |
| the same | 1945–2003 | 22 percent |

None of these is the chance that a given alliance would be honoured; Example 2 shows why. As for entrapment, Tongfi Kim (2011) finds it rare, partly because leaders draft treaties to prevent it. Michael Beckley (2015), on the United States alone, finds five candidate cases since 1945 and none clear-cut.

**Where the model runs out.** The assumption doing the work is that the ally is bold *because* it is covered. An ally may be reckless, or in danger, already, and a patron may sign for that very reason. Then firm promises and trouble go together although no promise changed anyone's conduct; the jump at $\pi^*$ is gone and only deterrence is left. On deterrence, Leeds ("Do Alliances Deter Aggression?", *American Journal of Political Science*, 2003) finds disputes less likely to be started against a state whose allies are bound to defend it, though patrons choose whom to bind themselves to. The model also has one ally, where a patron with several has a reputation to spend.

## Picture

![Chance of attack, vertical axis from 0 to 0.6, against the chance that the patron intervenes, horizontal axis from 0.25 with no treaty to 1. A blue line falls from 0.203 at 0.25 to 0.125 at two thirds, labelled ally moderate. There a dashed vertical jump leads up to 0.5, and a red line, labelled ally bold, falls from 0.5 to 0.25 at 1. A thin dotted line continues the blue one down to 0.0625, showing the chance of attack if the ally had stayed moderate.](assets/05-05-fig1.svg)

Example 1: no promise beyond $\pi^* = 2/3$, however firm, deters as well as one that stops there.

## Worked examples

**Example 1 (clean): how firm should Hintervale be?** Let $v = 0.75$ and $W = 3$, so that with no treaty $\pi = 0.25$. Let $t_0 = 0.25$, $t_1 = 1$, $r = 0.25$, $b = 0.25$, $K = 1$. The bracket is then $1 - 0.75\pi$.

*One row in full, $a = 0.75$.* Now $\pi = 1.5/3 = 0.5$ and the bracket is 0.625, so $P_0 = 0.156$ and $P_1 = 0.625$. Boldness gains $0.25 \times 0.375 = 0.094$ and risks $0.469 \times 0.5 \times 1 = 0.234$. Klemparra stays moderate.

| $a$ | $\pi$ | Gain from boldness | Extra risk | Ally | Chance of attack |
|---|---|---|---|---|---|
| 0 | 0.25 | 0.047 | 0.457 | moderate | 0.203 |
| 0.75 | 0.5 | 0.094 | 0.234 | moderate | 0.156 |
| 1.5 | 0.75 | 0.141 | 0.082 | bold | 0.4375 |
| 2.25 | 1 | 0.1875 | 0 | bold | 0.25 |

*The threshold.* Setting gain equal to risk, $0.1875\pi = 0.75(1-0.75\pi)(1-\pi)$, which tidies to $(3\pi - 2)(\pi - 2) = 0$. So $\pi^* = 2/3$, reached at $a = 1.25$. The chance of attack is 0.125 there and 0.5 just above, and even a certain promise leaves it at 0.25, twice as high.

*Would Hintervale sign?* Attacks are not its only concern: it pays its war cost when it comes and $v+a$ when it does not. That bill averages 0.133 with no treaty and 0.167 at $a = 1.25$. On these numbers it signs only for something in return, which is Morrow's trade.

**Example 2 (hard): why tested promises look unreliable.** Set boldness aside: every ally is moderate, with $t_0 = 0.4$ and $r = 0.25$. Of 200 alliances, 100 are strong ($\pi = 0.9$) and 100 weak ($\pi = 0.3$).

- Strong ones are attacked with probability $0.4(1 - 0.675) = 0.13$, weak ones with $0.4(1 - 0.225) = 0.31$. Expect 13 attacks on the first and 31 on the second.
- So 31 of the 44 [promises that get tested](../reference.md#tested-promises-selection), 70 percent, are weak ones.
- Kept: $13 \times 0.9 + 31 \times 0.3 = 21$ of 44, or 47.7 percent, although the average alliance is 60 percent likely to be honoured.

No promise here was made in bad faith. The gap is [2.4](02-04-deterrence-and-selection-effects.md)'s [selection effect](../reference.md#selection-effect-in-crises), and Alastair Smith ("Alliance Formation and War", *International Studies Quarterly*, 1995) drew the consequence: attackers go for the unreliable alliances, so reliability measured in the wars that happened is biased downwards.

**Where it stops.** The size of the gap depends on the mix of strong and weak, which the wars do not reveal. Even its direction assumes allies who are otherwise alike. Give the strong promises to allies so exposed that $t_0 = 1$: they are now attacked with probability 0.325, and 60.7 percent of tested promises are kept, slightly *more* than the average 60. So the historical table is no forecast until we know who was promised what, and why.

## Watch out

- **You might think** the firmest promise is the safest one, **but actually** it is safest only for given conduct by the ally, and the promise changes the conduct.
- **You might think** a low share of honoured alliances shows that allies cannot be trusted, **but actually** it counts only [promises that were put to the test](../reference.md#pitfall-reliability-as-forecast), and attackers choose which those are.
- **You might think** any war fought at an ally's side is entrapment, **but actually** Snyder's word is for a war over interests you do not share. Fighting for a shared interest is the alliance working.

## One-liner

> A promise that deters an enemy also covers a friend, so a patron that removes the last doubt about its help removes the last thing holding its ally back.

## Problems

**P1 (🟢)** *(Formal.)* The lesson's game, with $t_0 = 0.3$, $t_1 = 0.8$, $r = 0.2$, $b = 0.2$ and $K = 1$. Hintervale can write a treaty that brings the chance of intervention to $\pi = 1/2$, or a firmer one that brings it to $\pi = 3/4$.

(a) Under each treaty, does Klemparra stay moderate or turn bold?

(b) What is the chance of attack under each?

(c) A Hintervale minister says: "The firmer the promise, the safer Klemparra is." In one sentence, say what is right in that and what it leaves out.

**P2 (🟡)** *(Exegetical: close reading.)* Thucydides reports the terms on which Athens took in Corcyra, a naval power threatened by Corinth (I.44, Crawley's translation, Everyman text):

> It was to be a defensive, not an offensive alliance. It did not involve a breach of the treaty with Peloponnese: Athens could not be required to join Corcyra in any attack upon Corinth. But each of the contracting parties had a right to the other’s assistance against invasion, whether of his own territory or that of an ally. For it began now to be felt that the coming of the Peloponnesian war was only a question of time, and no one was willing to see a naval power of such magnitude as Corcyra sacrificed to Corinth; though if they could let them weaken each other by mutual conflict, it would be no bad preparation for the struggle which Athens might one day have to wage with Corinth and the other naval powers.

Answer each part in one or two sentences, quoting the deciding words.

(a) Which words limit Athens's risk of entrapment, and what exactly is Athens *not* bound to do?

(b) Which words leave Athens exposed to a war it did not choose, and how far do they reach?

(c) The passage reports two Athenian thoughts about Corcyra's navy. Which one should worry Corcyra, and which of Snyder's two fears does it feed?

**P3 (🔴)** *(Formal (a)–(b) · Exegetical, find the crux (c).)* The lesson's game, with $t_0 = 0.2$, $t_1 = 0.6$, $r = 0.2$, $b = 0.3$ and $K = 1.6$. An indifferent ally stays moderate.

(a) Show that $\pi^* = 1/2$.

(b) Find the chance of attack at $\pi = 1/2$, just above $1/2$, and at $\pi = 1$. What does a certain promise buy, in deterrence, over one kept half the time?

(c) An invented study by an analyst named Santorelle compares many alliances. Allies with firm guarantees are attacked more often than allies with weak ones, and Santorelle concludes that firm guarantees make allies bold. A critic accepts the figures and rejects the conclusion. In 120 words or fewer: state the crux between them, and name one observation that would move it, saying which way.

<details>
<summary>Solutions</summary>

**P1** *(Formal)*

Here $1-r = 0.8$, so the bracket is $1 - 0.8\pi$.

(a) *At $\pi = 1/2$* the bracket is 0.6, so $P_0 = 0.3 \times 0.6 = 0.18$ and $P_1 = 0.8 \times 0.6 = 0.48$. Boldness gains $0.2(1 - 0.48) = 0.104$. It risks $(0.48 - 0.18) \times 0.5 \times 1 = 0.15$. Since $0.104 < 0.15$, Klemparra stays **moderate**.

*At $\pi = 3/4$* the bracket is 0.4, so $P_0 = 0.12$ and $P_1 = 0.32$. Boldness gains $0.2(1 - 0.32) = 0.136$ and risks $(0.32 - 0.12) \times 0.25 \times 1 = 0.05$. Since $0.136 > 0.05$, Klemparra turns **bold**.

(b) Read off the chance that matches the ally's conduct: **0.18** at $\pi = 1/2$ and **0.32** at $\pi = 3/4$.

(c) It is right for an ally whose conduct is fixed (at $\pi = 3/4$ a moderate Klemparra would be attacked with chance 0.12, not 0.18), but the firmer promise also changes Klemparra's conduct, and here that costs more safety than the extra firmness buys.

**Must hit, strict:**

- The ally compares two whole plans. Its extra risk is $(P_1 - P_0)(1-\pi)K$: the *added* chance of attack, times the chance of being abandoned, times the loss.

- The chance of attack in (b) uses $P_0$ in the first case and $P_1$ in the second.

- (c) names both readers of the promise, the adversary and the ally.

**Wrong turns:** using $P_1$ alone as the risk of boldness, although a moderate ally can be attacked too. (At $\pi = 1/2$ that gives $0.24$ instead of $0.15$; the verdict happens to survive.) Reporting 0.12 at $\pi = 3/4$, which is the chance of attack on an ally that no longer exists.

---

**P2** *(Exegetical)*

**Must hit, strict (a):**

- The words: "a defensive, not an offensive alliance", or "could not be required to join Corcyra in any attack upon Corinth".

- What Athens is not bound to do: join a war that Corcyra starts by attacking Corinth. It is not released from fighting Corinth altogether.

**Must hit, strict (b):**

- The words: "a right to the other’s assistance against invasion, whether of his own territory or that of an ally".

- The reach: an invasion of Corcyra's own land, and also of an *ally* of Corcyra, so Athens can be called into a war that begins with a third state it may have no interest in.

**Must hit, strict (c):**

- The second thought: that Corcyra and Corinth might "weaken each other by mutual conflict". (The first, that so large a navy must not be "sacrificed to Corinth", is a reason to help.)

- It feeds the fear of **abandonment**. A patron that gains while its ally and its rival wear each other down has a reason to come late, or to do little.

**Wrong turns:** reading "defensive" as "Athens will not have to fight Corinth": if Corinth invades, it may. Answering "entrapment" in (c): that is Athens's worry, while the question is what Corcyra should fear. Treating the passage as a speech by an interested party: here Thucydides reports the terms and the Athenians' reasoning in his own voice.

**Model answer:** (a) It is "a defensive, not an offensive alliance": Athens "could not be required to join Corcyra in any attack upon Corinth", so a war that Corcyra opens by attacking Corinth is Corcyra's own. (b) Each side has a right to help "against invasion, whether of his own territory or that of an ally". Athens must therefore fight if Corcyra is invaded, and also if one of Corcyra's allies is. (c) The hope that the two navies would "weaken each other by mutual conflict". An Athens that profits from a long and even fight between them has a reason to hold back, which is Corcyra's fear of abandonment.

*What came next, in Thucydides' account (I.45–49).* Athens sent ten ships, with orders to avoid the Corinthian fleet unless it threatened to land on Corcyra's coast or in any of its possessions. The commanders held back at first. When the Corcyraeans began to be routed, the Athenians joined in, and Athenians and Corinthians were fighting each other.

---

**P3** *(Formal (a)–(b) · Exegetical (c))*

(a) At $\pi = 1/2$ the bracket is $1 - 0.8 \times 0.5 = 0.6$, so $P_0 = 0.2 \times 0.6 = 0.12$ and $P_1 = 0.6 \times 0.6 = 0.36$.

- Gain from boldness: $0.3(1 - 0.36) = 0.192$.

- Extra risk: $(0.36 - 0.12) \times 0.5 \times 1.6 = 0.192$.

They are equal, so the ally is exactly indifferent. The gain rises with $\pi$ and the risk falls, so they cross only once: the ally is moderate up to $1/2$ and bold above it, and $\pi^* = 1/2$.

(b) At $1/2$ the ally is moderate: **0.12**. Just above, it is bold: **0.36**, three times as much. At $\pi = 1$ the bracket is 0.2, so the chance is $0.6 \times 0.2 = $ **0.12** again. A certain promise buys no deterrence at all over one kept half the time. The extra firmness is spent, to the last unit, on offsetting the boldness it creates.

**Must hit, strict (a)–(b):**

- Both sides of the ally's comparison computed and equal, *and* a reason why there is only one crossing.

- $P_1$, not $P_0$, for every $\pi$ above $1/2$.

**Must hit, strict (c):**

- The crux: whether the guarantee *changed* the ally's conduct (Santorelle must say yes), or patrons give firm guarantees to allies who were already in danger, or already reckless (the critic's claim). Both accounts produce the same pattern across alliances.

- An observation that follows the *same* ally, or allies alike in danger, as the guarantee changes for a reason unrelated to the ally's own disputes, with the direction stated: if the ally presses more claims once covered, that favours Santorelle; if its conduct stays the same, the critic.

**Wrong turns:** offering "more data of the same kind" as the observation: a larger sample of the same comparison repeats the ambiguity. Having the critic deny that firm guarantees deter: the critic can grant that and still explain the figures by who receives them. Saying that the model proves Santorelle right: the model *assumes* that boldness responds to cover.

**Model answer (c):** Both accept that firmly guaranteed allies are attacked more often. Santorelle needs the guarantee to have changed what the allies do. The critic denies that: patrons sign firm guarantees with allies who are already in danger, so the danger came first. To move it, follow the same ally across a change in its guarantee that had nothing to do with its own disputes, such as a new government in the patron state that tightens or drops every treaty at once. If allies press more claims once covered, and fewer once uncovered, Santorelle gains. If their conduct does not move, the critic does.

*The critic's account in the model's terms.* Suppose no ally ever changes its conduct. Allies in danger ($t = 0.6$) get $\pi = 3/4$, and safe ones ($t = 0.2$) get $\pi = 1/4$. The first are attacked with probability $0.6 \times 0.4 = 0.24$, the second with $0.2 \times 0.8 = 0.16$. That is Santorelle's finding, with nobody emboldened.

</details>

## Flashback

**From Lesson [5.3](05-03-arms-races-the-richardson-model.md) (Arms races: the Richardson model):** *(Formal (a)–(b) · Exegetical (c).)* The arms of two invented states, Varvenska ($x$) and Cordrith ($y$), follow

$$\dot x = 0.4y - 0.6x + 1.2, \qquad \dot y = 0.4x - 0.6y + 1.2,$$

with $t$ in years, and the race has settled. At $t = 0$ Varvenska scraps all its arms, once. Nothing else changes.

(a) Where had the race settled? Find Cordrith's arms $y(t)$ after the gesture.

(b) When are Cordrith's arms lowest, and how low are they? Where do both sides end?

(c) One line each: does the change lower the level at which the race settles, and does it bring arms to rest at zero? (i) Varvenska's gesture. (ii) Instead, a settlement that removes both grievances. (iii) Instead, both sides react half as strongly ($k = l = 0.2$).

<details>
<summary>Solution</summary>

(a) $ab - kl = 0.36 - 0.16 = 0.20$, so $x^* = y^* = \frac{0.6 \times 1.2 + 0.4 \times 1.2}{0.20} = 6$.

The eigenvalues solve $\lambda^2 + 1.2\lambda + 0.2 = (\lambda + 0.2)(\lambda + 1) = 0$: $-0.2$ along $(1, 1)$ and $-1$ along $(1, -1)$. The gap at $t = 0$ is $(-6, 0) = -3\,(1, 1) - 3\,(1, -1)$, so

$$y(t) = 6 - 3e^{-0.2t} + 3e^{-t}.$$

(b) $\dot y = 0.6e^{-0.2t} - 3e^{-t} = 0$ gives $e^{0.8t} = 5$, so $t = \ln 5/0.8 \approx 2.01$ years and $y \approx 4.40$. Both eigenvalues are negative, so both sides climb back to 6.

(c) See the must-hits.

**Must hit, strict (a)–(b):**

- The gesture changes the starting point. The matrix and the [resting point](../reference.md#arms-race-equilibrium) stay as they were.

- Cordrith does come down at first. The return is certain because the race is stable.

**Must hit, strict (c):**

- (i) No, and no: neither the habits nor the grievances have changed.

- (ii) Yes, and yes: with $g = h = 0$ the resting point is $(0, 0)$, still stable.

- (iii) Yes, but not to zero: $x^* = y^* = 1.2/(0.6 - 0.2) = 3$.

**Wrong turns:** Reading Cordrith's first cuts as the end of the race. Starting from the gap $(-6, -6)$, as if both had disarmed. Saying in (iii) that a calmer race ends at zero: grievance alone still holds each side at $1.2/0.6 = 2$ even with no reaction at all.

</details>

## Connections

- **Backward:** [2.1](02-01-costly-signals-tying-hands-and-sinking-costs.md)'s tied hands return with two audiences instead of one, and [2.4](02-04-deterrence-and-selection-effects.md)'s selection effect explains the record of tested alliances. [5.4](05-04-arming-under-the-shadow-of-a-bargain.md) had each state buy its own security; an ally borrows it. [4.2](04-02-settling-civil-wars-disarmament-and-guarantees.md)'s [third-party guarantee](../reference.md#third-party-guarantee) raised the same doubt, whether the outsider will really come, about a promise to enforce a peace.
- **Forward:** [5.6](05-06-economic-sanctions-as-coercive-bargaining.md) finds the same trap in the record of sanctions: the cases we see are the ones where the threat had already failed. [6.1](06-01-the-democratic-peace-formally-what-an-opposition-reveals.md) asks what a domestic opposition adds to a government's credibility.
- **Sideways:** the treaties that bound the powers before 1914 are in [`international-relations` 1.3](../../international-relations/lessons/01-03-the-balance-of-power-and-the-concert-of-europe.md) and on [its card](../../international-relations/reference.md#alliances-as-transmission-belts); alliance as [external balancing](../../international-relations/reference.md#internal-and-external-balancing), and its alternative, [bandwagoning](../../international-relations/reference.md#bandwagoning), are in [2.2](../../international-relations/lessons/02-02-structural-realism-anarchy-balance-and-polarity.md) there. A guarantee that prevents attacks and invites risk-taking is also what [deposit insurance](../../economics-of-debt/reference.md#deposit-insurance) is: it stops runs, and lets a bank gamble ([`economics-of-debt` 3.2](../../economics-of-debt/lessons/03-02-stopping-runs.md)). How the allies of Athens turned into its subjects is in [`ancient-greece` 4.1](../../ancient-greece/lessons/04-01-from-alliance-to-empire.md). How two quarrels over Morocco turned an understanding between Britain and France into something firmer is told in [`road-to-1914` 5.4](../../road-to-1914/lessons/05-04-morocco-twice.md). How Britain and France guaranteed Poland in 1939, and then failed to win the one ally who could reach it, is told in [`world-war-2` 2.4](../../world-war-2/lessons/02-04-the-pact.md). An emperor and an army of crusaders who each thought that the other had broken faith are the case of [`byzantium` 5.5](../../byzantium/lessons/05-05-the-guests.md).
