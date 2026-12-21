# Institutions & Development · Lesson 2.3: Repression, concession, democracy: the inverted U

> ⏱ ~15 min · Module 2: Democratization and credible commitment · Builds on: [2.1](02-01-the-elite-the-citizens-and-the-revolution-constraint.md), [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md), [`comparative-politics` 4.1](../../comparative-politics/lessons/04-01-modernization-theory.md), [`comparative-politics` 4.3](../../comparative-politics/lessons/04-03-structural-paths-classes-and-democracy.md) · Unlocks: [2.4](02-04-de-jure-and-de-facto-power.md), [2.5](02-05-coups-and-consolidation.md)

## Why this matters

Two invented countries are alike in almost everything. In both, the elite are a tenth of the population, a revolution would burn 45 percent of income, and sending in the army would cost the elite 78 percent of a year's income. In Coldarren the elite hold 52 percent of income; when the crowds come, they extend the vote. In Ardruin they hold 56 percent, and they send the army. In a third neighbour, where they hold 44 percent, no crowd comes at all. [`comparative-politics` 4.1](../../comparative-politics/lessons/04-01-modernization-theory.md) left open why elites ever concede. The answer here is that inequality works twice: it creates the threat, and it raises the price of the cure.

## The idea

[2.2](02-02-why-promises-fail-and-the-franchise-does-not.md) gave a threatened elite three choices: sit tight, hand over money for one period, or hand over the vote. Add a fourth, [repression](../reference.md#repression-option), which removes the threat at a cost. The elite can now pay the citizens or pay the soldiers.

Raise inequality step by step. At first there is no threat to meet. Then a one-off transfer is enough. Then only the vote will do, and the elite grant it because the army costs more. Then the vote, which the citizens will use to tax, costs more than the army. In the end even the vote would not calm the streets. Democracy sits in the middle: the [inverted U](../reference.md#inverted-u). [`comparative-politics` 4.3](../../comparative-politics/lessons/04-03-structural-paths-classes-and-democracy.md) told in words why [landed elites](../../comparative-politics/reference.md#landed-elites-as-veto-players) resist the vote; this lesson puts a price on the resistance.

## The model

**Players and timing.** This is [2.2's two-period game](../reference.md#two-period-democratization-game) with one more move. An elite of population share $s$ hold a share $\theta > s$ of income, whose mean is 1, so $y_e = \theta/s$ and the citizens have $y_c = (1-\theta)/(1-s)$. Someone with income $y$ facing tax $\tau$ gets $V(y,\tau) = y(1-\tau) + \tau - \tau^2/2$, and the [citizens' ideal rate](../reference.md#citizens-ideal-tax-rate) is $\tau^p = 1 - y_c$. The second period is discounted by $\beta$, and the threat exists only in the first.

1. The elite choose the status quo ($\tau = 0$), a period-1 concession, the franchise (the citizens set $\tau^p$ in both periods), or repression.
2. Unless repressed, the citizens revolt or not. A revolution destroys a share $\mu$ of income in both periods, leaving each citizen $r = (1-\mu)/(1-s)$ per period and the elite nothing.

Indifferent citizens stay home, and an indifferent elite take the peaceful option.

**Payoffs.** Repression costs a share $\kappa$ of the elite's income, and [when it is paid](../reference.md#repression-cost-timing) matters:

- *in period 1 only*, the cost of meeting today's threat (this lesson's default): the elite get $(1-\kappa)y_e + \beta y_e$;
- *in both periods*, a standing security apparatus: $(1-\kappa)y_e(1+\beta)$.

The franchise costs the elite, in each period, [their loss under democracy](../reference.md#elite-loss-under-democracy):

$$L = y_e - V(y_e, \tau^p) = \tau^p(y_e - 1) + \tfrac{1}{2}(\tau^p)^2 .$$

*In words:* the tax they pay, less the rebate they get back, plus the waste the tax causes.

**Step 1: which peaceful options work?** Let $G = (\theta - s)^2/(2(1-s))$. From [2.1](02-01-the-elite-the-citizens-and-the-revolution-constraint.md) and 2.2: there is a [threat](../reference.md#revolution-constraint) iff $\theta > \mu$; a one-period concession stops it iff [$\mu \ge \theta - G/(1+\beta)$](../reference.md#promise-threshold); the franchise stops it iff [$\mu \ge \theta - G$](../reference.md#franchise-threshold). If both work the elite prefer the concession, which costs them at most $L$, once. The franchise costs $L$ twice.

**Step 2: is the army cheaper?** Where the franchise is the best peaceful option, compare $(1+\beta)y_e - \kappa y_e$ (repression) with $(1+\beta)(y_e - L)$ (democracy).

**Result 1 (the [repression threshold](../reference.md#repression-threshold)).** The elite repress iff $\kappa < \kappa^*$, where

$$\kappa^* = \frac{(1+\beta)L}{y_e} \ \text{ (cost in period 1)}, \qquad \kappa^* = \frac{L}{y_e} \ \text{ (cost in both periods)}.$$

*In words:* paid once, repression is a single bill set against a tax in every period, so a future that counts for more makes it a better buy. Paid every period, it is a yearly bill against a yearly tax, and $\beta$ cancels.

Where a concession works, the threshold is lower, at most $L/y_e$, because the concession costs no more than one period of democracy. Where nothing peaceful works, the alternative is a revolution worth 0, and the elite repress at any $\kappa < 1$.

**Result 2 (the [regime map](../reference.md#regime-map-in-inequality)).** Fix $s, \mu, \beta, \kappa$. Let $\theta_c$ and $\theta_d$ be the inequality at which the concession and the franchise stop working, and $\theta_\kappa$ the inequality at which $\kappa^*(\theta) = \kappa$. If $\theta_c < \theta_\kappa < \theta_d$, then:

| Inequality | The elite choose | Because |
|---|---|---|
| $\theta \le \mu$ | status quo | there is no threat |
| $\mu < \theta \le \theta_c$ | concession | one period of transfers is enough |
| $\theta_c < \theta \le \theta_\kappa$ | **democracy** | only the vote works, and the army costs more |
| $\theta_\kappa < \theta \le \theta_d$ | repression | the vote would work, but the army costs less |
| $\theta > \theta_d$ | repression | the vote would not stop the revolution |

*In words:* too little inequality and nobody has to be bought off; too much and the vote is too dear, or useless. In Acemoglu and Robinson's model, democratization is most likely at intermediate inequality (*Economic Origins of Dictatorship and Democracy*, 2006, ch. 6). The high-inequality arm, where democracy costs the rich so much that they repress, is already in their "Democratization or Repression?" (*European Economic Review*, 2000).

The last two rows are [two channels to repression](../reference.md#two-channels-to-repression). They look the same from the street and respond differently: make the army costly enough and the fourth row turns democratic; the fifth does not.

**Comparative statics.**

- *Inequality* raises $\kappa^*$: a higher $\theta$ raises both the tax the citizens want and the income it falls on.
- *Costlier repression* moves $\theta_\kappa$ right and widens democracy's band. If $\kappa < \kappa^*(\theta_c)$ the band is empty and there is no U: concession gives way straight to repression. If $\kappa \ge \kappa^*(\theta_d)$, only the second channel is left.
- *Costlier revolution* moves $\theta_c$ and $\theta_d$ right but not $\theta_\kappa$, since $\mu$ appears nowhere in $\kappa^*$. Democracy's band therefore *shrinks*, because concessions go on working for longer.

**Boix's mechanism.** Carles Boix (*Democracy and Redistribution*, 2003) makes regimes hinge on the kind of assets people own as well as on their distribution. Land cannot leave; money and skills can, so they are harder to tax. [Asset specificity](../reference.md#asset-specificity) and capital mobility are one variable seen from two sides. In our model, let a mobile base cap every tax at $\bar\tau < \tau^p$, because above $\bar\tau$ capital leaves. (The [cap](../reference.md#boix-mobility-cap) is this course's device for his mechanism, not his model, and he expects democratization where inequality is *low*: no inverted U.) The cap does two things:

- it cuts the elite's loss to $y_e - V(y_e, \bar\tau)$, so $\kappa^*$ falls and repression is less tempting;
- it cuts what democracy is worth to the citizens, so the vote stops the revolution only if $V(y_c, \bar\tau) \ge r$, that is, only if $\bar\tau$ is at least [2.1's one-shot concession](../reference.md#one-shot-concession) $\hat\tau$.

So mobility favours democracy only inside a window of caps: low enough to reassure the elite, high enough to satisfy the citizens. An elite of landowners, whose base cannot move, faces the full $\tau^p$, and in Boix's account it resists hardest.

**Where the model runs out.** The assumption doing the work is that $\kappa$ is a known, fixed number. In life it depends on [whether soldiers obey](../../comparative-politics/reference.md#security-force-defection) and [what they charge](../../comparative-politics/reference.md#moral-hazard-in-repression), and repression also hides what a ruler needs to know ([3.3](03-03-repression-loyalty-and-the-information-problem.md)). The franchise is permanent here; [2.5](02-05-coups-and-consolidation.md) gives the elite a coup.

The inverted U is the model's prediction, with $\kappa$ and $\mu$ held fixed. It is not an established regularity, and it is disputed. Stephan Haggard and Robert Kaufman (*American Political Science Review*, 2012) coded the transitions of 1980–2000 case by case. They [found distributive conflict](../reference.md#haggard-kaufman-finding), the mechanism in both this model and Boix's, in just over half of them, a substantial number in very unequal countries, against what they take the theories to predict, and in under a third of reversions to dictatorship. (Their dataset with Terence Teo gives 36 of 65 transitions on one standard list of regimes and 33 of 57 on another.) Ben Ansell and David Samuels (*Comparative Political Studies*, 2010) reject the shared premise that fear of redistribution drives the choice. In their [account](../reference.md#elite-competition-approach) rising groups demand protection from the state, so equal land but *unequal* income favours democratization. The historical cases are [`comparative-politics` 4.3](../../comparative-politics/lessons/04-03-structural-paths-classes-and-democracy.md)–[4.6](../../comparative-politics/lessons/04-06-democratic-breakdown.md)'s.

## Picture

![Two stacked charts against the elite's income share from 0.40 to 0.65, with a coloured strip between them. The upper chart shows the elite's payoff from the status quo, a concession, the franchise and repression. The strip reads status quo up to 0.45, concession up to 0.496, democracy up to 0.531, repression because the vote is too dear up to 0.576, and repression because the vote fails beyond that. The lower chart shows the repression threshold jumping up at 0.496, crossing the cost of 0.78 at 0.531 and leaving the scale at 0.576.](assets/02-03-fig1.svg)

Coldarren's structure ($s = 0.1$, $\mu = 0.45$, $\beta = 0.9$, $\kappa = 0.78$) at every level of inequality: the elite repress wherever the threshold $\kappa^*$ stands above the cost $\kappa$.

## Worked examples

**Example 1 (clean): Coldarren.** $s = 0.1$, $\theta = 0.52$, $\mu = 0.45$, $\beta = 0.9$, $\kappa = 0.78$, paid in period 1.

- *Incomes:* $y_e = 5.2$, $y_c = 0.48/0.9 \approx 0.533$, so $\tau^p \approx 0.467$ and $r = 0.55/0.9 \approx 0.611$.
- *Threat:* $0.52 > 0.45$, yes.
- *Citizens, over two periods:* revolution $0.611 \times 1.9 \approx 1.161$. The best concession gives $V(y_c, \tau^p) + 0.9\,y_c \approx 0.642 + 0.480 = 1.122$ and fails. The franchise gives $0.642 \times 1.9 \approx 1.220$ and works.
- *Elite:* $L \approx 0.467 \times 4.2 + 0.467^2/2 \approx 2.069$, so $\kappa^* \approx 1.9 \times 2.069/5.2 \approx 0.756 < 0.78$. They **democratize**. Check: democracy pays $1.9 \times (5.2 - 2.069) \approx 5.949$, repression $0.22 \times 5.2 + 0.9 \times 5.2 = 5.824$.

It is close. If the army had to be paid in both periods, $\kappa^* \approx 0.398$ and it would not be.

**Example 2 (hard): Ardruin.** Everything as before except $\theta = 0.56$. Now $y_e = 5.6$, $y_c \approx 0.489$ and $\tau^p \approx 0.511$. The best concession fails and the franchise would still work ($1.060$ and $1.177$ against a revolution's $1.161$), but $\kappa^* \approx 0.842 > 0.78$, so the elite **repress**: $6.272$ against $5.925$. This is the map's fourth row. The vote is not useless, only dear.

Now make Ardruin's wealth mobile, so that no government can tax above $\bar\tau$.

| Cap $\bar\tau$ | Citizens per period under democracy (they need $0.611$) | $\kappa^*(\bar\tau)$ (against $0.78$) | The elite |
|---|---|---|---|
| $0.50$ | $0.619$, works | $0.823$ | repress |
| $0.44$ | $0.617$, works | $0.720$ | **democratize** ($6.610$ against $6.272$) |
| $0.30$ | $0.597$, fails | $0.483$ | repress |

The window runs from $\bar\tau \approx 0.382$ to $0.475$. At $0.30$ the elite would happily live with democracy, but it no longer buys them peace.

Here is where the exercise strains. It holds $r$ fixed, yet capital that flees a tax would presumably flee a revolution too. That would lower $r$ and stretch the window downward, by an amount the model cannot give: it has no account of what each side could carry away.

## Watch out

- **You might think** the citizens want democracy most at middling inequality. They want it more the more unequal the country is. The U comes from the *elite's* comparison.
- **You might think** all repression at high inequality has one cause. Ask what a costlier army would do: it brings the vote if the vote was merely dear, and changes nothing if the vote would have failed.
- **You might think** the inverted U is a fact about countries, or Kuznets's curve. Kuznets's curve traces inequality against income. This one traces democratization against inequality, inside a model, at a fixed cost of repression.

## One-liner

> Inequality creates the threat that wins the vote and raises the tax that makes the vote too dear, so in this model elites democratize in the middle.

## Problems

Use the lesson's game and its $V(y, \tau) = y(1-\tau) + \tau - \tau^2/2$, with $\beta = 0.9$ throughout.

**P1 (🟢)** *(Formal.)* Suppose Ardruin's elite were larger: $s = 0.15$, $\theta = 0.52$, $\mu = 0.45$. Suppose also that repression meant a standing security apparatus, costing a share $\kappa$ of the elite's income **in both periods**.

(a) Show that the best one-period concession fails to stop a revolution and that the franchise succeeds.

(b) Find the $\kappa$ below which the elite repress. What do they choose at $\kappa = 0.5$?

**P2 (🟡)** *(Formal (a) · Exegetical (b).)* Two provinces of Coldarren, each with its own elite, share $s = 0.12$, $\mu = 0.48$ and a repression cost of $\kappa = 0.65$, paid in period 1 only. The elite's income share is $0.55$ in the northern province and $0.65$ in the southern.

(a) For each province: does a one-period concession stop the revolution, does the franchise, and what do the elite choose?

(b) In two sentences: do the two elites choose as they do for the same reason?

**P3 (🔴)** *(Formal (a) · Exegetical (b).)*

(a) Suppose Coldarren's elite held $\theta = 0.57$, with $s = 0.1$, $\mu = 0.45$ and the cost of repression again paid in period 1 only. Find the smallest $\kappa$ at which the elite democratize.

(b) An invented reviewer, Zarrenby, writes: "Haggard and Kaufman found distributive conflict in just over half of the transitions of 1980–2000, a substantial number of them in very unequal countries. That refutes the inverted U." A defender of the model disagrees. In 150 words or fewer, find the crux: what must Zarrenby take the inverted U to claim, what does the defender take it to claim, and what evidence would move the dispute, including evidence that would embarrass the defender?

<details>
<summary>Solutions</summary>

**P1** *(Formal, strict on the setup.)*

(a) $y_e = 0.52/0.15 \approx 3.467$, $y_c = 0.48/0.85 \approx 0.565$, $\tau^p = 1 - y_c \approx 0.435$, $r = 0.55/0.85 \approx 0.647$. The threat is real ($0.52 > 0.45$).

The citizens' best per-period payoff is $V(y_c, \tau^p) = y_c + (\tau^p)^2/2 \approx 0.659$. Over two periods:

- revolution: $0.647 \times 1.9 \approx 1.229$;
- best concession, then no tax in period 2: $0.659 + 0.9 \times 0.565 \approx 1.168$, which **fails**;
- franchise: $0.659 \times 1.9 \approx 1.253$, which **works**.

(b) The elite's loss per period under democracy is

$$L = \tau^p(y_e - 1) + \tfrac{1}{2}(\tau^p)^2 \approx 0.435 \times 2.467 + 0.095 \approx 1.168 .$$

They repress iff $(1-\kappa)y_e(1+\beta) > (y_e - L)(1+\beta)$. The factor $1+\beta$ cancels, so $\kappa^* = L/y_e \approx 1.168/3.467 \approx 0.337$.

At $\kappa = 0.5 > 0.337$ they **democratize**. Check: democracy pays $(3.467 - 1.168) \times 1.9 \approx 4.367$, repression $0.5 \times 3.467 \times 1.9 \approx 3.293$.

**Must hit, strict:**

- Under the concession the period-2 tax is 0, because the elite set it again once the threat has gone.
- The cost is paid in both periods, so the threshold is $L/y_e$, with no $1+\beta$.

**Wrong turns:** Using the period-1 formula, which gives $\kappa^* \approx 0.640$ and the opposite choice at $\kappa = 0.5$. Comparing repression with the status quo: with the threat live, the status quo is not on offer.

---

**P2** *(Formal (a) · Exegetical (b), strict.)*

(a) In both provinces $r = 0.52/0.88 \approx 0.591$, so a revolution pays the citizens $0.591 \times 1.9 \approx 1.123$, and both income shares exceed $\mu = 0.48$.

| | North, $\theta = 0.55$ | South, $\theta = 0.65$ |
|---|---|---|
| $y_e$, $y_c$, $\tau^p$ | $4.583$, $0.511$, $0.489$ | $5.417$, $0.398$, $0.602$ |
| Best concession | $1.091 < 1.123$: fails | $0.937 < 1.123$: fails |
| Franchise | $1.198 > 1.123$: works | $1.100 < 1.123$: fails |
| Elite under democracy | $5.155$ | not on offer |
| Elite under repression | $(1.9 - 0.65)\,y_e \approx 5.729$ | $(1.9 - 0.65)\,y_e \approx 6.771$ |
| Choice | **repress** | **repress** |

In the north $\kappa^* = 1.9L/y_e \approx 1.9 \times 1.870/4.583 \approx 0.775 > 0.65$. In the south the only alternative to repression is a revolution, worth 0.

**Must hit, strict (b):**

- North: the franchise would have stopped the revolution, but it costs the elite more than the army does.
- South: the franchise would *not* have stopped the revolution, so its price is beside the point.

**Wrong turns:** Applying $\kappa^* = (1+\beta)L/y_e$ in the south. The formula compares repression with a democracy that is not on offer there. Saying "both are too unequal", which names the parameter and not the reason.

**Model answer (b):** No: in the north the vote would have calmed the citizens but cost the elite more than repression, while in the south even the vote would have left revolution the better deal. So a costlier army ($\kappa$ of $0.775$ or more) would bring democracy to the north and would change nothing in the south.

*Going further:* with these parameters no level of inequality produces democracy. A concession stops working at $\theta \approx 0.530$, and just above that $\kappa^*$ is already more than $0.65$. The inverted U needs repression to be costly enough.

---

**P3** *(Formal (a) · Exegetical (b), strict on what each side claims.)*

(a) First check that the franchise is the elite's best peaceful option. $y_e = 5.7$, $y_c = 0.43/0.9 \approx 0.478$, $\tau^p \approx 0.522$, $r \approx 0.611$. Two-period payoffs to the citizens: revolution $1.161$, best concession $1.044$ (fails), franchise $1.167$ (works, narrowly).

Then $L \approx 0.522 \times 4.7 + 0.522^2/2 \approx 2.591$ and

$$\kappa^* = \frac{1.9 \times 2.591}{5.7} \approx 0.864 .$$

The elite democratize iff $\kappa \ge \kappa^* \approx 0.864$. At $0.78$, the cost in Example 1, they would repress.

**Must hit, strict (b):**

- Zarrenby needs an *unconditional* claim: very unequal countries do not democratize under pressure from below, whatever else is true of them.
- The defender holds a *conditional* one: with the costs of repression and of revolution fixed, raising inequality ends in repression. An unequal country where repression is dear can democratize, as (a) shows.
- The crux is therefore whether repression was dear in those unequal countries, or whether the model rules them out regardless.
- Evidence: a measure of the cost of repression (would the soldiers obey, what would foreign backers do) taken *independently of the outcome*. Unequal countries that democratized although repression was cheap would embarrass the defender. If repression was dear in those cases, Zarrenby loses the inference.

**Wrong turns:** "The data are wrong" or "the model is refuted", with no conditional named. Letting the defender say "repression must have been costly, since they democratized": that is circular, and no evidence could count against it. Treating the finding as the claim that inequality does not matter.

**Model answer (b):** Zarrenby reads the inverted U as a claim about inequality alone: very unequal countries should not democratize under pressure from below. The defender reads it as a claim about inequality with the costs of repression and revolution held fixed. On that reading Coldarren at $\theta = 0.57$ democratizes once repression costs 0.864 of a period's income, so an unequal democratizer is not in itself a counterexample; one where repression was cheap would be. That is the crux. What would move it is evidence on the cost of repression gathered separately from the outcome: whether troops were refusing orders, whether outside backers had withdrawn. If the unequal cases had loyal, well-paid armies, the defender is in trouble. If their armies were wavering, Zarrenby's inference fails. The defender may not infer the cost from the transition itself.

*A detail for the curious:* the coding rule in Haggard and Kaufman's dataset does ask whether rising costs of repression moved the elite, but it reads this typically from the sequence of events, crowds first and withdrawal after. That is evidence about the mechanism, not an independent measure of $\kappa$.

</details>

## Flashback

**From Lesson [2.1](02-01-the-elite-the-citizens-and-the-revolution-constraint.md) (The elite, the citizens and the revolution constraint):** *(Formal (a) · Exegetical (b).)* In invented Gulverin an elite of 5 percent has 43 percent of all income and sets the tax. Each year is 2.1's one-period game, played afresh. Mean income is 1; a person with income $y$ gets $y(1-\tau) + \tau - \tau^2/2$; citizens see $\tau$ and accept it (also if indifferent) or revolt; a revolution destroys a share $\mu$ of income and the citizens split the rest. For ten years the tax has been 20 percent and the streets quiet. An invented finance minister: "Nobody marches, so there is no threat. This tax is a gift, and we can safely end it."

(a) If this is the model's equilibrium, find $\mu$, and the lowest $\mu$ at which some tax would still keep the peace.

(b) In 80 words or fewer, test the minister's three claims against the model.

<details>
<summary>Solution</summary>

(a) $y_c = 0.57/0.95 = 0.6$, so the citizens' ideal rate is $\tau^p = 0.4$. An elite that taxes at all is under threat, and picks the lowest rate that leaves a citizen indifferent to revolt. At 20 percent she gets

$$0.6 \times 0.8 + 0.2 - 0.02 = 0.66 = \frac{1-\mu}{0.95}, \quad\text{so}\quad \mu = 1 - 0.627 = 0.373 .$$

Check: $0.2 < \tau^p$, so this is the smaller root, and $0.43 > 0.373$, so the threat is real.

The most any tax can give her is $0.6 \times 0.6 + 0.4 - 0.08 = 0.68$, at $\tau^p$. So $\mu_{\min} = 1 - 0.95 \times 0.68 = 0.354$.

**Must hit, strict (a):**

- The observed tax is the [one-shot concession](../reference.md#one-shot-concession), which leaves citizens indifferent; $\mu = 0.373$ and $\mu_{\min} = 0.354$.

**Must hit, strict (b):**

- *No threat:* false. $\theta = 0.43 > \mu$. Quiet is what a concession that works looks like.

- *A gift:* no. The elite's ideal rate is 0; they pay the least that prevents revolt.

- *Safe to stop:* no. At $\tau = 0$ a citizen has 0.6, against 0.66 from revolt.

**Wrong turns:** reading $\mu$ as the share that survives. Setting $\mu = 0.43$, where the threat only begins and the tax would be 0.

**Model answer (b):** All three fail. There is a threat, because the elite's 43 percent exceeds the 37.3 percent a revolution would burn. The streets are quiet because the tax buys them. It is a price, not a gift: an unthreatened elite in this model would set no tax at all. Stop paying and each citizen has 0.6, less than the 0.66 she would get by revolting, so the elite would go from 7.06 each to nothing.

</details>

## Connections

- **Backward:** [2.1](02-01-the-elite-the-citizens-and-the-revolution-constraint.md) supplies the threat and [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md) the reason a promise cannot meet it; this lesson adds the army and asks which answer is cheapest. The tax the elite fear is [`political-economy` 1.1](../../political-economy/lessons/01-01-from-ballots-to-policy-space.md)'s [ideal rate](../../political-economy/reference.md#induced-preferences) for the poor majority.
- **Forward:** [2.4](02-04-de-jure-and-de-facto-power.md) asks whether an elite that grants the vote has really given up power, and [2.5](02-05-coups-and-consolidation.md) lets it try to take the vote back. [3.3](03-03-repression-loyalty-and-the-information-problem.md) opens up the number $\kappa$: what repression does to a ruler's knowledge of who supports him.
- **Sideways:** [`comparative-politics` 4.3](../../comparative-politics/lessons/04-03-structural-paths-classes-and-democracy.md) tells the class story behind $L$ and Boix's immobile landlords, and its [6.5](../../comparative-politics/lessons/06-05-when-uprisings-win-nonviolence-defection-and-2011.md) shows armies refusing to fire. Its [income–democracy dispute](../../comparative-politics/reference.md#income-democracy-dispute) concerns a different variable, a country's income and not its distribution. Why unequal democracies often redistribute less than the model expects is [`political-economy` 5.4](../../political-economy/lessons/05-04-the-political-economy-of-inequality.md)'s question.
