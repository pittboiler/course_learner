# Conflict and Bargaining · Lesson 5.3: Arms races: the Richardson model

> ⏱ ~15 min · Module 5: Security, arming, alliances and coercion · Builds on: [5.1](05-01-the-security-dilemma-formally-trust-and-reassurance.md), [`ode-refresher` 3.1](../../ode-refresher/lessons/03-01-linear-systems-eigenvalues.md) and [3.2](../../ode-refresher/lessons/03-02-phase-portraits-stability.md), [`dynamical-systems` 1.3](../../dynamical-systems/lessons/01-03-trace-determinant-classification.md), [`international-relations` 2.4](../../international-relations/lessons/02-04-the-security-dilemma.md) · Unlocks: [5.4](05-04-arming-under-the-shadow-of-a-bargain.md), [6.4](06-04-trade-agreements-as-repeated-games.md)

## Why this matters

In 1916 Lewis Fry Richardson, a Quaker physicist who worked on the weather, resigned from Britain's Meteorological Office to join the Friends' Ambulance Unit in France. While he served there he began to write the causes of war as equations. His question was a forecaster's: given where things stand and the forces acting on them, where do they go? Two countries each arm because the other does. Does that settle down, or run away?

## The idea

Three forces act on a country's arms. The other side's weapons frighten it into buying more. Its own weapons cost money and patience, which slows the buying. And old quarrels push it to arm even when nobody else has. The rival feels the same three. Fear drives the race and weariness brakes it, so everything turns on which is stronger, and that comes down to one inequality.

[5.1](05-01-the-security-dilemma-formally-trust-and-reassurance.md) told the spiral as inference: [each armed year lowers trust](../reference.md#spiral-as-updating). Here nobody infers anything. Each side follows a habit, and the strength of the habits is the whole story. It is the spiral of [`international-relations` 2.4](../../international-relations/lessons/02-04-the-security-dilemma.md), where I answer your arms with mine, turned into equations. The tools are eigenvalues and the stability test from [`ode-refresher` 3.1](../../ode-refresher/lessons/03-01-linear-systems-eigenvalues.md) and [3.2](../../ode-refresher/lessons/03-02-phase-portraits-stability.md). One step is new: a resting point that is not at the origin.

## The model

**Players and timing.** Two states, A and B, hold arms $x(t)$ and $y(t)$, in any common unit (yearly spending, say), changing continuously with time $t$ in years. In this lesson only, $x$ and $y$ are *levels* of arms, not shares of a stake, and $a$, $g$ and $h$ are not the audience costs, guarantees and first-strike premiums of earlier lessons.

**Payoffs.** None. Nobody here compares options or looks ahead; the equations are rules of reaction. Richardson said as much in *Arms and Insecurity*: they show what people would do if they never paused to reflect.

**The equations.** [Richardson's model](../reference.md#richardson-model) is

$$\dot x = ky - ax + g, \qquad \dot y = lx - by + h,$$

where a dot means the rate of change per year. It has [three terms](../reference.md#reaction-fatigue-grievance):

- **Reaction**, $k, l > 0$: how fast each side arms per unit of the other's arms.
- **Fatigue**, $a, b > 0$: how fast cost and weariness pull its own arms down, per unit it holds.
- **Grievance**, $g, h$: a push that is there whatever anyone holds. Negative grievance is goodwill.

Richardson set out the idea in *The Mathematical Psychology of War* (1919), restated it in *Generalized Foreign Politics* (1939), and died in 1953; *Arms and Insecurity* followed in 1960.

**Solution.**

*Step 1: where each side stops.* $\dot x = 0$ on the line $x = (ky+g)/a$, and $\dot y = 0$ on the line $y = (lx+h)/b$. These are the two [reaction lines](../reference.md#reaction-line), the system's [nullclines](../../dynamical-systems/reference.md#nullcline): the arms at which each side would hold still, given the other's.

*Step 2: where both stop.* Put the second line into the first: $abx = k(lx + h) + bg$, so $(ab - kl)\,x = bg + kh$. The other follows by symmetry.

*Step 3: [shift to the equilibrium](../reference.md#shift-to-the-equilibrium).* Measure arms from the resting point: $u = x - x^*$ and $v = y - y^*$. Then

$$\dot u = k(v + y^*) - a(u + x^*) + g = kv - au + (ky^* - ax^* + g) = kv - au,$$

because the bracket is $\dot x$ at the resting point, which is zero. Likewise $\dot v = lu - bv$. The constants have gone, and the system is the kind `ode-refresher` solves:

$$\begin{bmatrix} \dot u \\ \dot v \end{bmatrix} = \begin{bmatrix} -a & k \\ l & -b \end{bmatrix} \begin{bmatrix} u \\ v \end{bmatrix}.$$

*Step 4: read the matrix.* The trace, $-(a+b)$, is always negative. The determinant is $ab - kl$. The discriminant is $(a+b)^2 - 4(ab-kl) = (a-b)^2 + 4kl > 0$, so both eigenvalues are real and the race never cycles. By the [trace–determinant test](../../dynamical-systems/reference.md#tracedeterminant-classification), the resting point is [asymptotically stable](../../ode-refresher/reference.md#asymptotic-stability) if the determinant is positive and a saddle if it is negative.

**Result.** If $ab \ne kl$, the only [resting point](../reference.md#arms-race-equilibrium) is

$$x^* = \frac{bg + kh}{ab - kl}, \qquad y^* = \frac{ah + lg}{ab - kl},$$

and it is [stable](../reference.md#arms-race-stability) if and only if $ab > kl$. *In words:* the race settles when the two sides' weariness, multiplied together, outweighs their fear, multiplied together.

**If fear wins.** Suppose $kl > ab$ and both sides have positive grievances. Then $x^*$ and $y^*$ are both negative, where no state can be, and from any start, zero included, both arsenals in the end grow without limit. That is a **runaway race**. (With goodwill the picture changes: Example 2.)

**Why a product.** Write the condition as

$$\frac{k}{a} \cdot \frac{l}{b} < 1.$$

One more unit of A's arms raises the level at which B stops by $l/b$; one more unit of B's raises A's by $k/a$. So an extra unit of A's comes back, after a round trip through B, as $(k/a)(l/b)$ units. Below 1, each round is smaller than the last and the rounds have a finite sum. (On a graph with $x$ across, A's reaction line is then the steeper.)

**Comparative statics.**

- *Level.* One more unit of A's grievance raises $x^*$ by $\frac{b}{ab-kl}$ and $y^*$ by $\frac{l}{ab-kl}$. The first is $\frac1a \cdot \frac{1}{1 - kl/ab}$: what the grievance would do alone, times the sum of all the rounds. The closer $kl$ is to $ab$, the larger it is.
- *[Speed](../reference.md#speed-of-an-arms-race).* The eigenvalue nearer zero sets how fast the race settles or unwinds, and it goes to zero as $kl$ approaches $ab$. So for given positive grievances, a race near the edge settles both higher and more slowly.
- *Grievance is not in the condition.* Reaction and fatigue decide whether the race settles; grievance decides only where. A settlement that ends the quarrel but not the habit of reacting moves the level, not the stability.

**Where the model runs out.** The assumption doing the work is that **states react by rule and never look ahead**. A state that foresaw the other's reply would arm differently, and one that could bargain might not need the arms; [5.4](05-04-arming-under-the-shadow-of-a-bargain.md) lets them choose. Two smaller limits: the equations do not know that arms cannot be negative, and no budget stops a runaway.

Does it describe real races? Richardson fitted it to the military spending of Europe's two alliance blocs in 1908–14 and took the rapid growth as support. In Nils Petter Gleditsch's collection *Lewis Fry Richardson: His Intellectual Legacy and Influence in the Social Sciences* (2020), Ron Smith objects that [the same growth](../reference.md#correlated-arms-not-reaction) could come from domestic causes in each country, or from both reacting to a third, and that "fatigue" could equally be the speed at which a government adjusts to a target. Paul Diehl adds that Richardson looked mainly at spending before wars, though he had noted himself that historians mention an arms race for only 10 of 84 wars between 1820 and 1929. Whether arms races cause wars, or are a symptom of the quarrels behind them, is contested.

## Picture

![Two panels with Guldrivar's arms across and Tamberlorn's arms up. Left: two reaction lines cross at 6 and 4.5, and paths from four different starts all bend toward one dashed line and arrive at the crossing. Right: two reaction lines cross at 2 and 2, a dashed watershed slopes down through the crossing, paths starting above it run off to the upper right and paths starting below it fall to the corner where both sides hold nothing.](assets/05-03-fig1.svg)

Left, Example 1: weariness wins, and every start leads to the same place, coming in along the slow direction. Right, Example 2: fear wins, and the start decides.

## Worked examples

**Example 1 (clean): a race that settles.** Guldrivar ($x$) and Tamberlorn ($y$), both invented, start with no arms and follow

$$\dot x = 0.4y - 0.7x + 2.4, \qquad \dot y = 0.1x - 0.4y + 1.2.$$

- *Does it settle?* $ab = 0.7 \times 0.4 = 0.28$ and $kl = 0.4 \times 0.1 = 0.04$. Yes.
- *Where?* $x^* = \frac{0.4 \times 2.4 + 0.4 \times 1.2}{0.24} = 6$ and $y^* = \frac{0.7 \times 1.2 + 0.1 \times 2.4}{0.24} = 4.5$.
- *How fast?* The eigenvalues solve $\lambda^2 + 1.1\lambda + 0.24 = (\lambda + 0.3)(\lambda + 0.8) = 0$. For $-0.3$ the direction is $(1, 1)$; for $-0.8$ it is $(1, -\tfrac14)$. The opening gap splits as $(-6, -4.5) = -4.8\,(1, 1) - 1.2\,(1, -\tfrac14)$, so

$$x = 6 - 4.8e^{-0.3t} - 1.2e^{-0.8t}, \qquad y = 4.5 - 4.8e^{-0.3t} + 0.3e^{-0.8t}.$$

| Years | 0 | 1 | 5 | 10 |
|---|---|---|---|---|
| Guldrivar | 0 | 1.90 | 4.91 | 5.76 |
| Tamberlorn | 0 | 1.08 | 3.43 | 4.26 |

Once the fast term has died, the gap halves every $\ln 2/0.3 \approx 2.31$ years.

- *What did the race add?* If each ignored the other, they would stop at $2.4/0.7 \approx 3.43$ and $1.2/0.4 = 3$. The extra 2.57 and 1.5 are held only because the other side is armed.

**Example 2 (hard): goodwill is not enough.** Now both sides wish each other well ($g = h = -0.4$) but react fast ($k = l = 0.5$) and tire slowly ($a = b = 0.3$):

$$\dot x = 0.5y - 0.3x - 0.4, \qquad \dot y = 0.5x - 0.3y - 0.4.$$

Here $kl = 0.25 > ab = 0.09$. The resting point is $(2, 2)$, at positive arms this time, with eigenvalues $+0.2$ along $(1, 1)$ and $-0.8$ along $(1, -1)$: a saddle. So the fate of the race depends on where it starts.

- *From $(3, 3)$:* $x = y = 2 + e^{0.2t}$. Arms reach 4.72 each after five years and keep growing. It is a runaway race between two states with no quarrel.
- *From $(1, 1)$:* $x = y = 2 - e^{0.2t}$. Arms fall, and reach zero at $t = \ln 2/0.2 \approx 3.47$ years.

The [watershed](../reference.md#watershed) between the two fates is the line through $(2, 2)$ in the shrinking direction, $x + y = 4$: the saddle's [separatrix](../../dynamical-systems/reference.md#separatrix). Same feelings, same habits; the opening stock alone decides between disarmament and a race.

And here the equations stop giving an answer. After 3.47 years they send arms below zero, so we end the story at zero by hand. On the other side of the line they promise growth for ever, which some budget must end, and they do not say how.

## Watch out

- **You might think** a stable race is a safe one and an unstable race means war, but actually [stability is not peace](../reference.md#pitfall-stability-is-not-peace). "Stable" says only that arms levels settle. They can settle high, between states ready to fight, and Smith notes that a runaway race could in principle end in bankruptcy.
- **You might think** removing every grievance stops a runaway, but actually $g$ and $h$ are not in the condition. With $kl > ab$ and $g = h = 0$, any arms at all still set the race off.
- **You might think** one nervous state is enough to make a race run away, but actually the product decides. A state may react faster than it tires ($k > a$) and the race still settles, if the other is calm enough.

## One-liner

> An arms race settles only if the two sides' weariness, multiplied together, outweighs their fear, multiplied together; grievance decides where it settles, not whether.

## Problems

**P1 (🟢)** *(Formal.)* Two states follow Richardson's equations, with $t$ in years:

$$\dot x = 0.5y - 0.5x + 0.5, \qquad \dot y = 0.4x - 0.6y + 0.2.$$

(a) Find the resting point.

(b) Find the two eigenvalues. Is the resting point stable? Once the fast term has died, how long does the remaining gap take to halve?

(c) Where would each side settle if it ignored the other's arms?

**P2 (🟡)** *(Formal (a)–(b) · Exegetical (c).)* The race of Example 1 has settled at $(6, 4.5)$. At $t = 0$ a treaty removes every grievance: from then on $g = h = 0$, while reaction and fatigue are unchanged ($k = 0.4$, $a = 0.7$, $l = 0.1$, $b = 0.4$).

(a) Find Guldrivar's arms $x(t)$ after the treaty.

(b) Keep only the slow term. How long until Guldrivar holds a tenth of what it held at the treaty? Compare the time it would take if neither side reacted to the other at all ($k = l = 0$).

(c) A reader had expected the weapons to go when the quarrel went. In 60 words or fewer: what does your answer say to that reader?

**P3 (🔴)** *(Formal (a)–(b) · Exegetical (c).)* From an invented memo signed Fiorentesi:

> "Guldrivar's and Tamberlorn's military budgets were equal eight years ago. Each has grown at a steady 5 percent a year since, step for step. This proves action and reaction: each is arming because the other is."

Treat the 5 percent as a continuous rate, so each budget has followed $z_0 e^{0.05t}$ from the same starting value $z_0 > 0$.

(a) Show that Richardson's equations with $k = l = 0.35$, $a = b = 0.30$, no grievances and equal starts give exactly this path. By what factor has each budget grown after eight years?

(b) Write two equations in which neither budget depends on the other in any way, and which give the same path.

(c) In 120 words or fewer: which step of the memo fails? Name one observation that would separate your answer to (b) from action and reaction, and say what each predicts for it. Then name a further rival explanation, and say how it could spoil your test.

<details>
<summary>Solutions</summary>

**P1** *(Formal.)*

(a) $ab = 0.5 \times 0.6 = 0.30$ and $kl = 0.5 \times 0.4 = 0.20$, so $ab - kl = 0.10$. Then

$$x^* = \frac{0.6 \times 0.5 + 0.5 \times 0.2}{0.10} = 4, \qquad y^* = \frac{0.5 \times 0.2 + 0.4 \times 0.5}{0.10} = 3.$$

Check in the first equation: $0.5 \times 3 - 0.5 \times 4 + 0.5 = 0$. In the second: $0.4 \times 4 - 0.6 \times 3 + 0.2 = 0$.

(b) The trace is $-1.1$ and the determinant $0.10$, so $\lambda^2 + 1.1\lambda + 0.1 = (\lambda + 0.1)(\lambda + 1) = 0$ and the eigenvalues are $-0.1$ and $-1$. Both are negative: **stable**, as $ab > kl$ requires. But the slow one is close to zero, and the gap takes $\ln 2/0.1 \approx 6.93$ years to halve.

(c) With $k = l = 0$: $x = 0.5/0.5 = 1$ and $y = 0.2/0.6 = 1/3$.

Reaction takes the first state from 1 to 4 and the second from 1/3 to 3. It adds so much because $(k/a)(l/b) = 2/3$: each round of fear keeps two thirds of the last, which is also why the race is slow to settle.

**Must hit, strict:**

- The grievances cross over: A's resting point uses both $g$ and $h$.
- Stability comes from both eigenvalues being negative (or $ab > kl$ with a negative trace), not from the resting point being positive.

**Wrong turns:** Pairing $k$ with $b$ or $l$ with $a$ when reading the coefficients: in the second equation $l$ multiplies $x$ and $b$ multiplies $y$. Taking the half-life from the fast eigenvalue.

---

**P2** *(Formal (a)–(b) · Exegetical (c))*

(a) With $g = h = 0$ the new resting point is $(0, 0)$, so no shift is needed: the gap is $(x, y)$ itself, and it starts at $(6, 4.5)$. The matrix is Example 1's, so the eigenvalues are $-0.3$ along $(1, 1)$ and $-0.8$ along $(1, -\tfrac14)$. Split the start:

$$(6, 4.5) = c_1(1, 1) + c_2(1, -\tfrac14) \ \Rightarrow\ c_1 + c_2 = 6, \quad c_1 - \tfrac14 c_2 = 4.5 \ \Rightarrow\ c_2 = 1.2, \quad c_1 = 4.8.$$

$$x(t) = 4.8e^{-0.3t} + 1.2e^{-0.8t}.$$

(b) A tenth of 6 is 0.6. The slow term alone gives $4.8e^{-0.3t} = 0.6$, so $t = \ln 8/0.3 \approx 6.93$ years. (Both terms together give 6.96, so little was lost.) Without reaction, $x = 6e^{-0.7t}$, which reaches 0.6 at $\ln 10/0.7 \approx 3.29$ years. Reaction roughly doubles the wait.

**Must hit, strict (a)–(b):**

- The treaty changes the resting point, not the matrix: same eigenvalues, new target.
- Both terms are needed to match the start; only the slow one matters for the long wait.

**Must hit, strict (c):**

- Arms outlast the quarrel, because each side goes on reacting to the stock the other still holds.
- Ending grievance decides where arms are heading; fatigue and reaction decide how long the trip takes.

**Wrong turns:** Saying that arms drop to zero at once, or that the treaty failed because they did not. Using Example 1's formula $6 - 4.8e^{-0.3t} - 1.2e^{-0.8t}$, which describes the way up to the old resting point.

**Model answer (c):** The quarrel ended on the day of the treaty, but each side still sees the other's leftover weapons and answers them, so both come down together and slowly. Removing the grievance changed where arms are heading, to zero. How fast they get there depends on reaction and fatigue, which the treaty left alone.

---

**P3** *(Formal (a)–(b) · Exegetical (c))*

(a) Try $x = y$. Then $\dot x = 0.35x - 0.30x = 0.05x$ and $\dot y = 0.35y - 0.30y = 0.05y$, so two budgets that start equal stay equal, and both follow $z_0 e^{0.05t}$. A linear system has one path from each start, so this is the path. After eight years each has grown by a factor $e^{0.4} \approx 1.49$.

(b) $\dot x = 0.05x$ and $\dot y = 0.05y$. Each budget grows out of itself, from causes at home, and from equal starts the path is the same one.

In Richardson's letters this is $k = l = 0$ with "fatigue" $-0.05$. While the two budgets stay equal, the data fix only the difference $k - a = 0.05$, so $0.35 - 0.30$ and $0 + 0.05$ fit equally well. That is the extreme case of [multicollinearity](../../econometrics/reference.md#multicollinearity): the two explanatory variables are the same series.

**Must hit, strict (c):**

- The step that fails is the inference from the shape of the path to its cause. The path is what reaction would produce, but it is also what two unconnected causes would produce.
- An observation in which the two budgets come apart: a change in one side's spending *for reasons of its own*, with what each account predicts for the other side.
- The further rival: a third state (or any shared cause) that both are answering.

**Wrong turns:** Asking for more years of the same path, or a closer fit: no amount of growth in step separates the accounts. Answering that the memo is false. It may be true; what fails is the proof. In (b), writing $\dot x = 0.05y$, which still depends on the other side.

**Model answer (c):** The memo goes from a pattern to its cause. Growth in step is what reaction predicts, but domestic growth in each state predicts the same path. Watch what happens when one budget moves for reasons of its own: say a banking crisis at home makes Tamberlorn halve its spending. Under action and reaction, Guldrivar's budget starts to shrink, at $0.35 \times 0.5 - 0.30 = -0.125$, or 12.5 percent a year. Under domestic growth it goes on rising at 5 percent. The remaining rival is a third state that both are watching. If *its* cuts were what moved Tamberlorn, both budgets would fall and it would look like reaction. So the cause of the change must be Tamberlorn's alone.

(The same equations fit that rival too: $\dot x = 0.35z - 0.30x$ and $\dot y = 0.35z - 0.30y$, where $z = z_0e^{0.05t}$ is the third state's budget, give the same path again.)

</details>

## Flashback

**From Lesson [5.1](05-01-the-security-dilemma-formally-trust-and-reassurance.md) (The security dilemma formally: trust and reassurance):** *(Formal (a) · Exegetical (b).)* Invented Quinzande and Zellisk are each a security seeker with probability $q$, otherwise a predator, independently; each knows only its own type. Payoffs $(R, T, P, S)$ (both restrain, arm alone, both arm, restrain alone) are $(10, 7, 2, -3)$ for a seeker and $(4, 7, 2, -1)$ for a predator. Both move at once. A share 0.4 of the stakes is played and seen, then the rest. The plan: seekers restrain, but in step two only if both sides did in step one; predators arm. An indifferent state keeps to it.

(a) For which $q$ is the plan an equilibrium?

(b) An invented adviser: "At $q = 0.3$ this step would have told seekers from predators. Trust is now 0.5, so it will do so even better." In 60 words or fewer: at 0.5, what would a predator do if it expected the others to keep to the plan, and why? Should the step be larger or smaller?

<details>
<summary>Solution</summary>

(a) *The seeker must dare.* Restraint in step one pays 10 against a seeker and $0.4(-3) + 0.6(2) = 0$ against a predator, so $10q$. Arming pays $0.4(7) + 0.6(2) = 4$ and 2, so $2 + 2q$. It restrains if and only if $q \ge 1/4$.

*The predator must not fake.* Faking pays $0.4(4) + 0.6(7) = 5.8$ against a seeker and $0.4(-1) + 0.6(2) = 0.8$ against a predator, so $0.8 + 5q$. Arming pays $2 + 2q$. It arms if and only if $q \le 2/5$.

In step two a seeker who has seen restraint faces a seeker ($10 > 7$), and against a side that arms, arming is best. So the plan is an equilibrium for $1/4 \le q \le 2/5$.

**Must hit, strict (a):**

- Two conditions: the seeker's sets a floor under $q$, the predator's a ceiling.

- A predator that fakes arms in step two and gets 7 there, not 4.

**Must hit, strict (b):**

- A predator copies the step, 3.3 against 3, so the step tells nobody apart.

- Faking pays off against a trusting seeker, and higher trust makes meeting one likelier.

- Larger: the [reassurance window](../reference.md#reassurance-window) at 0.5 is $[5/11,\ 4/5]$.

**Wrong turns:** Stopping at the seeker's condition, so that every $q$ above $1/4$ seems to do. Saying that at 0.5 no step is needed: one round needs $q^* = 5/8$.

**Model answer (b):** It would restrain too, for 3.3 against 3. Its prize is a trusting seeker to exploit in step two, and higher trust makes one likelier. A step that both types take shows nothing. It should be larger, so that copying costs a predator more now and wins it less later.

</details>

## Connections

- **Backward:** [5.1](05-01-the-security-dilemma-formally-trust-and-reassurance.md) made arming a choice that turns on belief, with a [minimum level of trust](../reference.md#minimum-trust-threshold) below which restraint cannot last; here it is a habit with a strength. The machinery is [`ode-refresher` 3.1](../../ode-refresher/lessons/03-01-linear-systems-eigenvalues.md)–[3.2](../../ode-refresher/lessons/03-02-phase-portraits-stability.md) ([solving a linear system](../../ode-refresher/reference.md#solving-a-linear-system)), plus the shift to a resting point away from the origin.
- **Forward:** [5.4](05-04-arming-under-the-shadow-of-a-bargain.md) gives the two states goals and foresight, and asks why they would buy arms they never use. [6.4](06-04-trade-agreements-as-repeated-games.md) meets blow answering blow again, in tariffs, but there each side weighs what the next round will cost.
- **Sideways:** [`international-relations` 2.4](../../international-relations/lessons/02-04-the-security-dilemma.md) sets two pictures of a rival against each other, and both fit in these equations: the [spiral model](../../international-relations/reference.md#spiral-model) is a large $k$ and $l$, while the [deterrence model](../../international-relations/reference.md#deterrence-model)'s revisionist, a rival that arms to a plan of its own, has $l = 0$ and a large $h$. That lesson's test, whether a build-up tracks your moves or runs on its own schedule, is P3's. The [Anglo-German naval race](../../international-relations/reference.md#anglo-german-naval-race) is told in its [1.4](../../international-relations/lessons/01-04-1914-the-july-crisis-and-the-costly-war-puzzle.md). Untangling two series that may each drive the other is the [simultaneity](../../econometrics/reference.md#simultaneity) problem of [`econometrics` 3.5](../../econometrics/lessons/03-05-measurement-error-and-simultaneity.md). The naval race as Tirpitz and the British Admiralty saw it, with the ships counted, is in [`road-to-1914` 5.2](../../road-to-1914/lessons/05-02-the-fleet.md).
