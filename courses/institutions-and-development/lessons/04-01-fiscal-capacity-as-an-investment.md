# Institutions & Development · Lesson 4.1: Fiscal capacity as an investment

> ⏱ ~15 min · Module 4: State capacity · Builds on: [1.2](01-02-the-predatory-state-rulers-bandits-and-property-rights.md), [1.3](01-03-the-commitment-problem.md), [3.1](03-01-selectorate-theory.md), [`comparative-politics` 2.1](../../comparative-politics/lessons/02-01-what-a-state-is-and-state-capacity.md)–[2.3](../../comparative-politics/lessons/02-03-beyond-europe-tilly-in-africa-and-latin-america.md), [`public-economics` 2.4](../../public-economics/lessons/02-04-second-best-and-the-marginal-cost-of-public-funds.md) · Unlocks: [4.3](04-03-judges-guilds-and-registries-what-legal-capacity-adds.md), [4.5](04-05-taxation-and-the-fiscal-contract.md), [5.3](05-03-resource-rents-and-the-rentier-state.md)

## Why this matters

The cabinet of Galimbar, an invented country, has a plan for a proper tax administration: taxpayer numbers, a land register, trained inspectors. It costs money now and will be ready just after the next election. The war minister wants it at once. The interior minister asks who will be running it. A tax office works for whoever wins. Build it, lose, and your rivals will use it to tax your supporters and pay their own. So when does a government that might lose power build the state anyway?

## The idea

[Fiscal capacity](../reference.md#fiscal-capacity) is the highest tax rate a state could actually collect if it tried. It is a stock: built in advance out of registers, offices and trained people, then there for whoever governs next. [`comparative-politics` 2.1](../../comparative-politics/lessons/02-01-what-a-state-is-and-state-capacity.md) defines and measures [state capacity](../../comparative-politics/reference.md#state-capacity), and its [2.2](../../comparative-politics/lessons/02-02-war-made-the-state-tilly.md)–[2.3](../../comparative-politics/lessons/02-03-beyond-europe-tilly-in-africa-and-latin-america.md) tell the war story in words: Tilly's rulers who built tax offices in order to fight, and others who [borrowed instead of taxing](../../comparative-politics/reference.md#borrowing-instead-of-taxing). Britain's wartime tax machine is [`history-of-debt` 3.1](../../history-of-debt/lessons/03-01-from-the-stop-of-the-exchequer-to-the-bank-of-england.md)'s. This lesson is Timothy Besley and Torsten Persson's model of why a government invests.

The logic fits in one question: *what will the revenue buy for my people, after they have paid their share of the tax?*

- If it will buy something everyone values, such as defence in a war, capacity is worth building no matter who governs.
- If it will be handed out as favours and you expect to do the handing out, capacity is worth building too, partly at your rivals' expense.
- If the other side will do the handing out, capacity is worth less than nothing. Your people pay the tax and theirs get most of the money.

So three things matter: how likely a common need is, how likely you are to keep power, and how far institutions make the winner share.

## The model

This is a two-group, linear-quadratic simplification of Besley and Persson ("The Origins of State Capacity", *American Economic Review*, 2009; "State Capacity, Conflict, and Development", *Econometrica*, 2010; *Pillars of Prosperity*, 2011). The sharing rule is from their 2010 Yrjö Jahnsson lectures; the 2009 paper uses welfare weights instead, and the 2010 paper sets the opposition's share to zero.

**Players and timing.** An incumbent group $I$ and an opposition $O$ are each half the population. Every person will have income 1 tomorrow.

1. *Today* $I$ chooses capacity $\tau \in [0,1]$, the highest tax rate any government will be able to levy tomorrow.
2. *Tomorrow* nature draws the need. With probability $\phi$ there is a common interest, which you should read as [war](../reference.md#war-as-common-interest) (Tilly's engine, [`comparative-politics` 2.2](../../comparative-politics/lessons/02-02-war-made-the-state-tilly.md)): a public good is worth $\alpha_H$ to *every* person per unit of revenue per head. Otherwise an ordinary public good is worth $\alpha_L$, with $1 < \alpha_L < \alpha_H$.
3. Nature also draws, independently, who governs: $I$ with probability $\gamma$, $O$ otherwise.
4. The group in power sets a tax rate $t \le \tau$, which everyone pays, its own members included. It spends the revenue on the public good or on cash transfers. Institutions give the group out of power a share $\theta \in [0, \tfrac12)$ of any transfer, the [opposition's share](../reference.md#opposition-share-of-transfers).

Note the symbols: $\tau$ is a ceiling, not the rate a planner picks (as in [`public-economics` 5.1](../../public-economics/lessons/05-01-the-linear-income-tax.md)), and $\gamma$ is the probability of *keeping* power, the reverse of the $\gamma$ in Besley and Persson's 2010 paper and lectures.

**Payoffs.** Tomorrow each person gets what the revenue brings her minus the tax she pays. Since each group is half the population, a unit of transfers brings $2(1-\theta)$ to each member of the ruling group and $2\theta$ to each member of the other. Today every person pays the building cost $k\tau^2$, with $k > 0$: each extra point of capacity costs more than the last. Assume $\alpha_H \ge 2$, so that in war no ruler prefers transfers, and that an indifferent ruler provides the public good. All of this is common knowledge. Solve backward.

**Step 1: what the money is spent on.** In war, the public good. In ordinary times a ruling-group member compares $\alpha_L$ from the public good with $2(1-\theta)$ from transfers, so the public good wins exactly when

$$\alpha_L \ge 2(1-\theta).$$

This is the [cohesiveness condition](../reference.md#cohesiveness-condition). *In words:* institutions are [cohesive](../reference.md#besley-persson-cohesive-institutions) when the winner must share so much of any handout that it would rather fund something for everyone. Nothing is forbidden, but the outcome is *as if* transfers were banned. (The module's Boss problem uses an outright ban. That shortcut is this course's, not Besley and Persson's institution.)

**Step 2: how much is levied.** Every unit of tax costs a ruling-group member 1 and brings her at least $2(1-\theta) > 1$. So any ruler levies the full $\tau$: capacity you leave behind will be used.

**Step 3: what capacity is worth today.** To a member of $I$, another unit of $\tau$ is worth $\alpha_H - 1$ in war. In ordinary times it is worth $\alpha_L - 1$ if institutions are cohesive. If they are not, she receives $2(1-\theta)$ when her group governs and $2\theta$ when it does not, and pays the tax either way. The [marginal value of capacity](../reference.md#marginal-value-of-capacity) is therefore

$$MV = \phi(\alpha_H - 1) + (1-\phi)\begin{cases}\alpha_L - 1 & \text{if cohesive}\\[2pt] 2\gamma(1-\theta) + 2(1-\gamma)\theta - 1 & \text{if not.}\end{cases}$$

She maximizes $MV\,\tau - k\tau^2$, which is concave, so the first-order condition is $MV = 2k\tau$.

**Result.** In this [capacity-investment model](../reference.md#capacity-investment-model) the incumbent builds

$$\tau^* = \min\left\{1,\ \max\left\{0,\ \frac{MV}{2k}\right\}\right\},$$

and the state is one of three types:

- [Common-interest](../reference.md#common-interest-state) (cohesive): $\tau^*$ does not depend on $\gamma$.
- [Redistributive](../reference.md#redistributive-state) (not cohesive, $MV > 0$): $\tau^*$ rises with $\gamma$.
- [Weak](../reference.md#weak-state-besley-persson) (not cohesive, $MV \le 0$): $\tau^* = 0$.

*In words:* a government builds the tax state when it expects the revenue to buy things its own people value, either because the need is common or because it expects to be the one spending.

**Comparative statics.** In the redistributive state, below the cap at 1,

$$\frac{\partial \tau^*}{\partial \gamma} = \frac{(1-\phi)(1-2\theta)}{k}, \qquad \frac{\partial \tau^*}{\partial \phi} = \frac{\alpha_H - 2\gamma(1-\theta) - 2(1-\gamma)\theta}{2k}, \qquad \frac{\partial \tau^*}{\partial \theta} = \frac{(1-\phi)(1-2\gamma)}{k}.$$

- **War** ($\phi$ up) raises capacity: the middle expression is positive whenever $\gamma < 1$, and in a common-interest state the effect is $(\alpha_H - \alpha_L)/2k > 0$. This is Tilly's claim as a derivative, with a limit the slogan lacks: in a weak state, a slightly higher risk of war builds nothing.
- **[Stability](../reference.md#political-stability-and-capacity)** ($\gamma$ up) raises capacity, but only where institutions are not cohesive.
- **Sharing** ($\theta$ up) cuts both ways. It insures an incumbent who expects to lose ($\gamma < \tfrac12$) and so raises capacity; it taxes the winnings of one who expects to stay ($\gamma > \tfrac12$) and so lowers it. More cohesive does not mean more capacity.

**The planner's benchmark.** To someone who counts everyone equally, a unit of transfers is worth 1 on average and costs 1 in tax: nothing. She would fund the public good in both states, so her marginal value is $\phi(\alpha_H-1) + (1-\phi)(\alpha_L-1)$, exactly the cohesive one. A non-cohesive incumbent with $\gamma$ above $\frac{\alpha_L - 2\theta}{2(1-2\theta)}$ builds *more* than she would, because it counts its own handouts and ignores who pays for them. Hence [high capacity is not good government](../reference.md#capacity-is-not-good-government). Capacity is a tool; what it is worth to a country depends on who holds it and under what rules.

**Where the model runs out.** The assumption doing the work is that capacity serves whoever holds it, perfectly, and that the only risk is who that will be. Taxpayers never evade, resist or bargain (the [fiscal contract](../reference.md#fiscal-contract), [4.5](04-05-taxation-and-the-fiscal-contract.md)). Officials never steal ([4.4](04-04-bureaucrats-selection-wages-and-the-honest-official.md)). Nobody works less when taxed, so [`public-economics` 2.4](../../public-economics/lessons/02-04-second-best-and-the-marginal-cost-of-public-funds.md)'s [marginal cost of public funds](../../public-economics/reference.md#marginal-cost-of-public-funds) is 1 up to the ceiling; that lesson prices the revenue a state *can* raise, this one asks how much it can. And $\theta$ is given, though where sharing rules come from is itself a [commitment problem](../reference.md#commitment-problem). As evidence, Besley and Persson (2009) report that countries with a longer record of external war before 1975 tend to have had more fiscal and legal capacity since. They present this as a correlation, not a causal estimate, and name reverse causation and survivorship bias as worries. Their essay "Why Do Developing Countries Tax So Little?" (*Journal of Economic Perspectives*, 2014) adds economic structure, weak national identity and poor norms of compliance to the politics.

## Picture

![Capacity built, on the vertical axis, against the incumbent's probability of keeping power, on the horizontal axis, at Example 1's parameters. A steep line from the origin shows no sharing and reaches 0.40 at certainty. A flatter line for an opposition share of 0.2 runs from 0.08 to 0.32. A dashed horizontal line at 0.24 is both the cohesive case and the planner's choice. The no-sharing line crosses it at 0.6 and the 0.2 line at two thirds.](assets/04-01-fig1.svg)

Stability builds capacity only on the sloping lines, where institutions are not cohesive; right of the open circles those states out-build the planner, and the most capacity sits where one group expects to spend it on itself.

## Worked examples

**Example 1 (clean): Galimbar.** Galimbar has a hostile neighbour: $\phi = 0.4$, $\alpha_H = 2.5$, $\alpha_L = 1.2$, $k = 1.5$. Start with $\theta = 0$: the winner keeps every handout.

- *Cohesive?* $\alpha_L = 1.2 < 2(1-0) = 2$. No.
- *Secure incumbent*, $\gamma = 0.75$: $MV = 0.4(1.5) + 0.6(2 \cdot 0.75 - 1) = 0.6 + 0.3 = 0.9$, so $\tau^* = 0.9/3 = 0.30$.
- *Insecure incumbent*, $\gamma = 0.25$: $MV = 0.6 + 0.6(-0.5) = 0.3$, so $\tau^* = 0.10$.
- *Planner:* $0.6 + 0.6(0.2) = 0.72$, so $0.24$.

Now let the opposition's share rise. Institutions become cohesive at $\theta \ge 1 - \alpha_L/2 = 0.4$.

| $\tau^*$ | $\gamma = 0.25$ | $\gamma = 0.75$ |
|---|---|---|
| $\theta = 0$ | 0.10 | 0.30 |
| $\theta = 0.2$ (not cohesive) | 0.14 | 0.26 |
| $\theta = 0.45$ (cohesive) | 0.24 | 0.24 |

Some sharing reassures the insecure incumbent and cools the secure one. Enough sharing makes the question "who will win?" irrelevant, and both build what the planner would.

**Example 2 (hard): Holvatter, the weak state.** Holvatter differs in two numbers: war is unlikely, $\phi = 0.1$, and its government is shaky, $\gamma = 0.4$. With $\theta = 0$,

$$MV = 0.1(1.5) + 0.9(2 \cdot 0.4 - 1) = 0.15 - 0.18 = -0.03 < 0,$$

so $\tau^* = 0$. The incumbent would not take a tax office as a gift: it is likelier to be used against its people than for them. (At $\theta = 0$ it starts building only above $\gamma = 5/12$.)

Now make institutions cohesive, at $\theta = 0.45$. Then $MV = 0.15 + 0.9(0.2) = 0.33$ and $\tau^* = 0.11$, and every person in *both* groups nets $0.33(0.11) - 1.5(0.11)^2 \approx 0.018$, against 0 in the weak state. Both sides would sign that deal today. Neither can be held to it: whoever governs tomorrow at $\theta = 0$ gets 2 per unit from handouts and 1.2 from the public good. It is [1.3](01-03-the-commitment-problem.md)'s problem again, with a tax office as the investment that never gets made.

*Where it stops.* The model says what Holvatter is missing, a rule that makes the winner share, but takes $\theta$ as given, so it cannot say how to get one.

## Watch out

- **You might think** a state that can tax heavily must be well governed. In Galimbar the highest capacity, 0.30, belongs to a secure incumbent that shares nothing.
- **You might think** cohesive institutions ban favours, or that $\theta = \tfrac12$ would mean no transfers. It would mean *equal* transfers. Cohesion is a condition on what the winner chooses, and it depends on $\alpha_L$ as much as on $\theta$.
- **You might think** political stability always builds the state. It does nothing in a common-interest state, where nobody minds who wins.
- **You might think** [extractive capacity](../../comparative-politics/reference.md#extractive-capacity) means extractive institutions. The first is the ability to tax; the second, in [1.4](01-04-colonial-origins-and-the-argument-about-it.md), is a claim about whom the rules serve.

## One-liner

> A government builds the power to tax when it expects the money to buy what its own people value: because war makes the need common, because institutions make the winner share, or because it expects to be the winner.

## Problems

**P1 (🟢)** *(Formal.)* Two groups, incumbent and opposition, are each half the population, and everyone has income 1 tomorrow. Today the incumbent chooses capacity $\tau \in [0,1]$ at a cost of $2\tau^2$ to every person. Tomorrow, with probability $0.25$, a war makes a public good worth 3 per unit of revenue to everyone; otherwise an ordinary public good is worth $1.1$. The incumbent keeps power with probability $\gamma$. Whoever governs taxes everyone, its own members included, at any rate up to $\tau$, and spends the revenue on the public good or on transfers to its own group alone ($\theta = 0$).

(a) Find $\tau^*$ at $\gamma = 0.6$ and at $\gamma = 0.95$.

(b) Above what $\gamma$ does the incumbent build any capacity at all?

**P2 (🟡)** *(Formal (a)–(b) · Exegetical (c).)* Same model, with $\phi = 0.3$, $\alpha_H = 2.2$, $\alpha_L = 1.3$, $k = 1$, and an opposition share $\theta$ of any transfer.

(a) Find the smallest $\theta$ that makes institutions cohesive.

(b) Find $\tau^*$ at $\theta = 0$ and at $\theta = 0.4$, for $\gamma = 0.2$ and for $\gamma = 0.8$.

(c) In 80 words or fewer: why does moving from $\theta = 0$ to $\theta = 0.4$ raise capacity under one incumbent and lower it under the other?

**P3 (🔴)** *(Exegetical.)* An invented bank note. Zolvenko Partners writes to clients about Galimbar: "The ceasefire is holding, and the ruling party has just won 70 percent of the seats. With peace secured and the government's grip firm, we expect the wartime revenue service to be expanded, and governance to improve with it."

Read "governance will improve" as "the revenue will fund public goods in ordinary times, not transfers". In 150 words or fewer, using this lesson's model: which two parameters do the ceasefire and the election move, and what does each do to capacity? What condition does each half of the forecast need, and can both halves come true for the reasons the note gives? Name one thing about the revenue service that the two-period model cannot say.

<details>
<summary>Solutions</summary>

**P1** *(Formal, strict.)*

(a) Setup: $\phi = 0.25$, $\alpha_H = 3$, $\alpha_L = 1.1$, $k = 2$, $\theta = 0$. In ordinary times a ruling-group member gets 2 per unit from transfers and $1.1$ from the public good, so institutions are not cohesive. In war she gets 3 from the public good, which beats 2. Whoever governs levies the full $\tau$, since $2 > 1$ and $3 > 1$.

The incumbent's marginal value of capacity is

$$MV = 0.25(3 - 1) + 0.75(2\gamma - 1) = 1.5\gamma - 0.25,$$

and the first-order condition $MV = 2k\tau = 4\tau$ gives $\tau^* = MV/4$ when that is positive.

- $\gamma = 0.6$: $MV = 0.65$, $\tau^* = 0.1625$.
- $\gamma = 0.95$: $MV = 1.175$, $\tau^* = 0.29375$.

(b) $MV > 0$ exactly when $\gamma > 1/6$. At or below $1/6$ it builds nothing: a weak state.

**Wrong turns:** Forgetting that the incumbent's own members pay the tax, which gives $MV = 0.75 + 1.5\gamma$ and $\tau^* = 0.4125$ at $\gamma = 0.6$; without the tax, capacity in a rival's hands costs you nothing and the model loses its point. Reading $\gamma$ as the probability of *losing* power, Besley and Persson's 2010 convention.

---

**P2** *(Formal (a)–(b) · Exegetical (c), strict.)*

(a) $\alpha_L \ge 2(1-\theta)$ gives $\theta \ge 1 - 1.3/2 = 0.35$.

(b) At $\theta = 0$, not cohesive: $MV = 0.3(1.2) + 0.7(2\gamma - 1) = 1.4\gamma - 0.34$, and $\tau^* = MV/2$ when positive.

- $\gamma = 0.2$: $MV = -0.06$, so $\tau^* = 0$ (a weak state).
- $\gamma = 0.8$: $MV = 0.78$, so $\tau^* = 0.39$.

At $\theta = 0.4 \ge 0.35$, cohesive: $MV = 0.36 + 0.7(0.3) = 0.57$, so $\tau^* = 0.285$ at either $\gamma$. The planner builds the same.

**Must hit, strict (c):**

- At $\theta = 0$ ordinary-time revenue becomes transfers, so capacity is a bet on who governs. The insecure incumbent expects mostly to pay for the other side's handouts; the secure one expects mostly to collect.
- At $\theta = 0.4$ any winner funds the public good, so both value capacity the same. The insecure incumbent loses its fear and the secure one its windfall.

**Wrong turns:** Saying that cohesion raises capacity, full stop: here it cuts the secure incumbent's from 0.39 to 0.285. Applying the not-cohesive formula at $\theta = 0.4$, when the winner no longer chooses transfers.

**Model answer (c):** With no sharing, ordinary-time revenue becomes handouts to the winner. The incumbent at $\gamma = 0.2$ expects to pay taxes that fund its rival, so it builds nothing; the one at $\gamma = 0.8$ expects to collect, so it builds a lot. At $\theta = 0.4$ any winner funds the public good instead. The first no longer fears losing and the second no longer gains by winning, so both build 0.285.

---

**P3** *(Exegetical, strict.)*

**Must hit, strict:**

- The ceasefire lowers $\phi$, the election raises $\gamma$. Lower $\phi$ reduces the marginal value of capacity; higher $\gamma$ raises it, but only if institutions are not cohesive.
- So expansion needs a state that is *not* cohesive, with the stability effect outweighing the ceasefire.
- "Governance will improve" needs the cohesiveness condition, $\alpha_L \ge 2(1-\theta)$. Neither event moves $\theta$ or $\alpha_L$: a landslide is not a sharing rule.
- So the halves exclude each other. If institutions are cohesive, $\gamma$ drops out and the ceasefire alone *lowers* capacity. If they are not, the ordinary-time revenue goes to transfers.
- One silence, any of: this model starts from zero capacity, so it says nothing about a service already built in wartime; it has no depreciation; it has no period after tomorrow. (Besley and Persson's lecture version does carry an inherited stock that can decay.)

**Wrong turns:** Treating capacity as good government. Treating 70 percent of the seats as cohesion. Declaring that capacity must rise, or must fall, without comparing the two effects: at Example 1's values with $\theta = 0$, starting from $\phi = 0.4$ and $\gamma = 0.5$ ($\tau^* = 0.20$), a ceasefire to $\phi = 0.1$ gives $0.11$ if $\gamma$ rises to 0.6 and $0.29$ if it rises to 0.9.

**Model answer:** The ceasefire lowers $\phi$, which cuts the value of capacity. The election raises $\gamma$, which raises it only where institutions are not cohesive. So the expansion the note expects needs a non-cohesive Galimbar in which the stability effect beats the peace effect. Better governance needs the opposite: $\alpha_L \ge 2(1-\theta)$, so that any winner prefers public goods to handouts. Nothing in the note bears on that; a landslide says who holds power, not what they must share. The two halves cannot both follow. If institutions are cohesive, security of office is irrelevant and peace alone shrinks capacity; if they are not, the revenue in ordinary times goes to transfers. The model is also silent on the service that already exists: it builds capacity from zero, with no inherited stock and no decay, so it cannot say whether a wartime agency outlives its war.

</details>

## Flashback

**From Lesson [3.4](03-04-elections-and-manipulation-under-autocracy.md) (Elections and manipulation under autocracy):** *(Formal (a)–(b) · Exegetical (c).)* In invented Erlovane a strong ruler's true vote share is 57 percent, a weak one's 45. Only he knows his type; an insider thinks him weak with probability 0.5. He reports a share no lower than the true one, at 0.8 per added point. The insider sees it and stays (24 to the ruler, 0 to himself) or splits (0 to the ruler; to himself, 6 if the ruler is weak, $-4$ if strong).

(a) Find the least-cost separating share and the strong ruler's payoff.

(b) Next election: a new ruler, the same odds, and a law that strips any defector of a pension worth 2. Find the new split threshold, and show that both types reporting 57 is an equilibrium. Who cheats?

(c) An invented columnist: "The party's vote has tumbled. Its grip on its own politicians is slipping." Correct this in 70 words or fewer.

<details>
<summary>Solution</summary>

(a) The threshold is $4/(6+4) = 0.4 < 0.5$, so without proof he splits. The share is $45 + 24/0.8 = 75$. Fraud is 18 points and costs 14.4, so the strong ruler keeps $9.6$, which is $0.8 \times (57-45)$.

(b) Splitting is now worth 4 or $-6$, so the threshold is $6/(4+6) = 0.6$. If both types report 57, the insider learns nothing, still believes 0.5, and stays.

- *Strong:* he gets 24, the most possible.
- *Weak:* he pays $0.8 \times 12 = 9.6$ and keeps 14.4. A lower report exposes him, since no strong ruler goes below 57, and the insider splits. A higher one costs more.

Now only the weak ruler cheats, by 12 points. In (a) only the strong one did.

**Must hit, strict (a)–(b):**

- 75 and 9.6; 0.6; no gain from deviating for the insider or for either type.

**Must hit, strict (c):**

- The insider stays at both elections, now without needing proof: the pension holds him.

- What was lost is information. 75 proved strength; 57 leaves the doubt at 0.5.

**Wrong turns:** letting the weak ruler report 45 in (b): that report exposes him. Reading the drop as lost support: [margin is not support](../reference.md#margin-is-not-support).

**Model answer (c):** The grip is firmer. Last time the insider had to be shown a number no weak ruler could afford. Now leaving costs him his pension, so he stays without proof, and a strong ruler has no reason to buy 18 points. The lower number shows neither lost support nor lost control. It shows less than before: a strong ruler and a weak one would both report 57.

</details>

## Connections

- **Backward:** [1.2](01-02-the-predatory-state-rulers-bandits-and-property-rights.md)'s ruler chose a tax rate with the means of collection taken for granted; here the means are the choice. The deal both groups want and cannot keep is [1.3](01-03-the-commitment-problem.md)'s. In [3.1](03-01-selectorate-theory.md) the size of the [winning coalition](../reference.md#winning-coalition) decides between public and private goods; here the opposition's share does, weighed against what the public good is worth.
- **Forward:** [4.3](04-03-judges-guilds-and-registries-what-legal-capacity-adds.md) takes up the twin investment, [legal capacity](../reference.md#legal-capacity), which in Besley and Persson's model is typically a complement to this one. [4.4](04-04-bureaucrats-selection-wages-and-the-honest-official.md) staffs the tax office, [4.5](04-05-taxation-and-the-fiscal-contract.md) lets taxpayers bargain, and [5.3](05-03-resource-rents-and-the-rentier-state.md) asks what happens when revenue arrives without a tax office at all.
- **Sideways:** [`comparative-politics` 2.2](../../comparative-politics/lessons/02-02-war-made-the-state-tilly.md)'s P1, armed rivals on every side, is the case for a high $\phi$, and its [2.3](../../comparative-politics/lessons/02-03-beyond-europe-tilly-in-africa-and-latin-america.md) covers states where the threat was missing or the money was borrowed. [`public-economics` 5.1](../../public-economics/lessons/05-01-the-linear-income-tax.md) asks what rate a planner should set; [`political-economy` 5.3](../../political-economy/lessons/05-03-the-meltzer-richard-model.md) asks what rate a majority would. Both take for granted that the state can collect it. A state that lost most of its income within a lifetime and still paid an army is the case of [`byzantium` 2.4](../../byzantium/lessons/02-04-half-an-empire.md). A state that lost tax income whenever a subject changed his religion is worked through with numbers in [`rise-of-islam` 4.2](../../rise-of-islam/lessons/04-02-the-price-of-conversion.md).
