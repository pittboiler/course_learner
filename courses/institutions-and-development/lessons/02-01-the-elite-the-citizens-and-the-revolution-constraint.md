# Institutions & Development · Lesson 2.1: The elite, the citizens and the revolution constraint

> ⏱ ~15 min · Module 2: Democratization and credible commitment · Builds on: [1.3](01-03-the-commitment-problem.md), [`political-economy` 1.1](../../political-economy/lessons/01-01-from-ballots-to-policy-space.md), [`political-economy` 5.4](../../political-economy/lessons/05-04-the-political-economy-of-inequality.md), [`comparative-politics` 6.2](../../comparative-politics/lessons/06-02-why-revolutions-surprise-grievance-expectation-and-cascades.md) · Unlocks: [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md)

## Why this matters

In Ferrask, an invented country, a tenth of the people take half the national income and hold every office. The other nine-tenths have no vote, but there are nine of them to every one of the elite. They could take everything, except that a revolution would wreck 45 percent of the economy on the way. Do the elite have to share at all? If they do, how little can they get away with? How a few govern so many is an old puzzle, and [3.2](03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md) opens with David Hume's essay on it. This lesson turns it into an inequality you can check.

## The idea

[`political-economy` 5.4](../../political-economy/lessons/05-04-the-political-economy-of-inequality.md) asked why democracies [redistribute less than their inequality predicts](../../political-economy/reference.md#inequality-and-redistribution), and left a question for this course: what happens to redistribution when the rich can block democracy itself? Module 2 answers with the model of Daron Acemoglu and James Robinson ("Why Did the West Extend the Franchise?", *Quarterly Journal of Economics*, 2000; "A Theory of Political Transitions", *American Economic Review*, 2001; *Economic Origins of Dictatorship and Democracy*, 2006).

Two kinds of power face each other. The elite hold the offices and write the tax law: [de jure power](../reference.md#de-jure-power). The citizens have no say in the law, but they are many, and together they could overturn the regime: [de facto power](../reference.md#de-facto-power). So the elite can ignore what the citizens *want*. They cannot ignore what the citizens could *do*. Whenever the elite set a tax, they must ask whether the citizens would do better to burn part of the country and divide the rest. If not, the elite share nothing. If so, they must share just enough to make revolt not worth it, provided there is enough to give.

That is one round of play. Lessons [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md), [2.3](02-03-repression-concession-democracy-the-inverted-u.md) and [2.5](02-05-coups-and-consolidation.md) replay it with a tomorrow, with soldiers and with coups.

## The model

**Players and timing.** An elite makes up a share $s < \tfrac12$ of the population; the citizens are the other $1-s$. ("Citizens" is the model's name for the poor majority. The version here follows Acemoglu's MIT lectures, which write $\delta$ for the elite's population share; this course keeps that letter for the discount factor.) Mean income is 1, and the elite hold a share $\theta > s$ of all income. In this [redistribution game](../reference.md#redistribution-game) everything is common knowledge.

1. The elite set a tax rate $\tau \in [0,1]$ on all income, with the revenue paid back in equal grants to everyone.
2. The citizens, acting as one, see $\tau$ and either accept it or revolt. If they accept, the tax is carried out: within the period the elite cannot announce one rate and collect another.

**Payoffs.** Dividing income shares by population shares gives the [group incomes](../reference.md#group-incomes)

$$y_e = \frac{\theta}{s}, \qquad y_c = \frac{1-\theta}{1-s}, \qquad y_c < 1 < y_e .$$

A person with income $y$ ends up with

$$V(y,\tau) = y(1-\tau) + \tau - \frac{\tau^2}{2}.$$

She keeps $1-\tau$ of her income and gets the grant: $\tau$ per head in revenue, less $\tau^2/2$ lost on the way. This is [`political-economy` 1.1](../../political-economy/lessons/01-01-from-ballots-to-policy-space.md)'s [leaky bucket](../../political-economy/reference.md#induced-preferences) with its leak parameter set to 1, and the leak is a [Harberger triangle](../../public-economics/reference.md#harberger-triangle): it grows with the square of the rate.

A revolution always succeeds. It destroys a share $\mu$ of all income, the citizens split what is left equally, and the elite get nothing. So the [revolution payoff](../reference.md#revolution-payoff) is

$$r = \frac{1-\mu}{1-s} \text{ per citizen}, \qquad 0 \text{ for the elite}.$$

Watch the [convention](../reference.md#mu-convention). Here $\mu$ is the share **destroyed**, as in the lectures. In the 2000 and 2001 papers, and in the 2024 economics prize committee's scientific background, $\mu$ is the share that *survives*, so a high $\mu$ there means a cheap revolution. And because the elite lose everything, this is closer to a [social revolution](../../comparative-politics/reference.md#social-revolution) than to a change of faces at the top.

**Step 1: what each side wants.** The slope of $V$ in $\tau$ is $1 - y - \tau$. For the citizens it reaches zero at

$$\tau^p = 1 - y_c = \frac{\theta - s}{1-s},$$

the [citizens' ideal rate](../reference.md#citizens-ideal-tax-rate), which is `political-economy` 1.1's formula. For the elite, with $y_e > 1$, it is negative at every rate: their ideal is 0 and every extra point hurts. That the citizens' rate rises with inequality is the [Meltzer–Richard](../../political-economy/reference.md#meltzer-richard-model) logic of [`political-economy` 5.3](../../political-economy/lessons/05-03-the-meltzer-richard-model.md), whose formula comes from a different model.

**Step 2: would they revolt against no tax at all?** Compare $r$ with $y_c$:

$$r - y_c = \frac{1-\mu}{1-s} - \frac{1-\theta}{1-s} = \frac{\theta - \mu}{1-s}.$$

**Result (the [revolution constraint](../reference.md#revolution-constraint)).** Offered no redistribution, the citizens revolt if and only if $\theta > \mu$. *In words:* revolution threatens when the elite's share of income is larger than the share a revolution would burn.

The size of the elite has dropped out, which is the surprise. What the citizens stand to win is the elite's income, $\theta$; what they stand to lose is the damage, $\mu$; and both are totals divided among the same people. At $\theta = \mu$ exactly they are indifferent, and the model needs a tie-break: say they stay home.

**Step 3: the cheapest concession.** If $\theta \le \mu$, the elite set $\tau = 0$. If $\theta > \mu$, they look for the lowest rate with $V(y_c,\tau) \ge r$. Since $1 - y_c = \tau^p$, a tax $\tau$ is worth $\tau\tau^p - \tau^2/2$ to a citizen, and it must cover the prize from revolt:

$$\tau\,\tau^p - \frac{\tau^2}{2} \;\ge\; \frac{\theta-\mu}{1-s}.$$

The left side is zero at $\tau = 0$ and climbs until $\tau = \tau^p$. The elite stop at the first rate that works, the [one-shot concession](../reference.md#one-shot-concession)

$$\hat\tau = \tau^p - \sqrt{(\tau^p)^2 - \frac{2(\theta-\mu)}{1-s}} .$$

The square root exists only if the most a tax can give, $(\tau^p)^2/2$, covers the prize. Rearranging for $\mu$:

**Result ([feasibility](../reference.md#concession-feasibility)).** When $\theta > \mu$, some tax averts revolution if and only if

$$\mu \;\ge\; \mu_{\min} = \theta - \frac{(\theta-s)^2}{2(1-s)} .$$

*In words:* income shares alone decide whether the threat exists; whether a tax can buy it off depends also on how much a tax can deliver, and that depends on the size of the elite.

If a concession is feasible the elite make it, since $V(y_e,\tau) > 0$ at every rate and revolution leaves them 0. If $\mu < \mu_{\min}$, the citizens revolt whatever the tax.

**Comparative statics.** More inequality (higher $\theta$) switches the threat on and raises $\hat\tau$; a costlier revolution (higher $\mu$) does the reverse. A larger elite with the same $\theta$ leaves the threat alone but raises both $\hat\tau$ and $\mu_{\min}$. There are fewer citizens to split the spoils, so each has more to win by revolting; and each is less poor, so each gains less from any given tax.

**Where the model runs out.** The revolution here is a **[reduced form](../reference.md#revolution-as-reduced-form)**: success is certain, its cost is one fixed number, and the citizens act as one. The last assumption hides the hardest part. A lone rebel pays a price and changes nothing, which is [`political-economy` 3.1](../../political-economy/lessons/03-01-free-riding-and-threshold-games.md)'s [threshold game](../../political-economy/reference.md#threshold-public-goods), and in [Olson's logic](../../political-economy/reference.md#olsons-logic) ([3.2](../../political-economy/lessons/03-02-olsons-logic-of-collective-action.md)) a large group is the hard one to organize. The 2000 paper has an answer to free riding: whoever stays home can be shut out of the spoils. It knowingly leaves out the other half, that each may stay home because she expects the rest to. Under repression people [hide what they think](../../comparative-politics/reference.md#preference-falsification), so nobody knows how many would join until a crowd tips ([`comparative-politics` 6.2](../../comparative-politics/lessons/06-02-why-revolutions-surprise-grievance-expectation-and-cascades.md)). Theda Skocpol's structural account, in which revolutions need a state that is already breaking down ([`comparative-politics` 6.1](../../comparative-politics/lessons/06-01-social-revolutions-the-structural-account.md)), is folded into $\mu$ as well. Acemoglu's lectures accordingly read swings in $\mu$ as swings in the citizens' ability to act together.

The model also has no tomorrow. The crowd that extracts $\hat\tau$ today may be gone next year, and [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md) starts there.

On the evidence, Milan Svolik (*The Politics of Authoritarian Rule*, 2012) calls this [mass-threat view](../reference.md#mass-threat-view) the conventional one and disputes its weight: of 303 non-constitutional exits of dictators whose manner is known (1946–2008), 205 were removals by insiders and 32 were popular uprisings. The other side replies that insiders often move because the street has. [`comparative-politics` 3.6](../../comparative-politics/lessons/03-06-how-dictators-survive-coercion-and-the-palace.md) sets out both. Whether voters then get the redistribution such models predict is tested in [`empirical-political-economy`](../../empirical-political-economy/syllabus.md) [3.5](../../empirical-political-economy/lessons/03-05-the-franchise-and-redistribution-testing-meltzer-richard.md).

## Picture

![A square map with the elite's income share on the horizontal axis and the share a revolution destroys on the vertical axis. Above the diagonal there is no threat. Between the diagonal and a solid curve just below it, for an elite of one tenth, a concession averts revolution. Below the curve no tax works. A dashed curve for an elite of one quarter lies closer to the diagonal. Ferrask sits at 0.5 and 0.45 and Orvantis at 0.55 and 0.45, both between the diagonal and the solid curve and both below the dashed one.](assets/02-01-fig1.svg)

Shaded for an elite of 10 percent. The diagonal, where the threat begins, is the same for every elite; the lower edge of the band where a tax can buy peace moves up as the elite grows.

## Worked examples

**Example 1 (clean): Ferrask.** $s = 0.1$, $\theta = 0.5$, $\mu = 0.45$.

- *Incomes:* $y_e = 0.5/0.1 = 5$ and $y_c = 0.5/0.9 = 5/9 \approx 0.556$.
- *Threat:* $\theta > \mu$, so the constraint binds. Check: $r = 0.55/0.9 = 11/18 \approx 0.611$, more than $0.556$. The prize from revolt is $0.05/0.9 \approx 0.056$ per citizen.
- *Can a tax cover it?* The citizens' ideal rate is $\tau^p = 0.4/0.9 = 4/9 \approx 0.444$, worth $(4/9)^2/2 \approx 0.099$ to each of them. That is more than 0.056, so yes. Equivalently, $\mu_{\min} = 0.5 - 0.16/1.8 \approx 0.411 < 0.45$.
- *Cheapest concession:* $\hat\tau = \frac{4 - \sqrt 7}{9} \approx 0.150$.

So the answer to the opening question is a 15 percent tax. It costs each of the elite about 0.613, leaving 4.387. Giving the citizens the rate they want would leave 3.123; a revolution would leave nothing.

**Example 2 (hard): Orvantis, twice.** In invented Orvantis $\theta = 0.55$ and $\mu = 0.45$. Suppose the elite is 5 percent of the population, and then suppose it is 25 percent.

| | $s = 0.05$ | $s = 0.25$ |
|---|---|---|
| Incomes $y_e$, $y_c$ | 11, 0.474 | 2.2, 0.6 |
| Threat? ($\theta > \mu$) | yes | yes |
| Prize from revolt, $\frac{\theta-\mu}{1-s}$ | 0.105 | 0.133 |
| Citizens' ideal rate $\tau^p$ | 0.526 | 0.4 |
| Most a tax can give, $(\tau^p)^2/2$ | 0.139 | 0.08 |
| $\mu_{\min}$ (against $\mu = 0.45$) | 0.418 | 0.49 |
| Outcome | $\hat\tau \approx 0.268$; elite keep 8.279 each | no tax is enough |

The threat is the same and the outcomes are opposite. The tiny, very rich elite buys peace. The broader, less rich one would pay any tax to survive, and no tax is enough.

Here the model runs out of moves. Handing the citizens the vote changes nothing: they would choose $\tau^p = 0.4$, which has just failed. So the one-shot game predicts revolution, and the elite, who see it coming, can only watch. What it lacks is an army, the elite's other answer ([2.3](02-03-repression-concession-democracy-the-inverted-u.md)). A second period will make the vote worth more than a tax ([2.2](02-02-why-promises-fail-and-the-franchise-does-not.md)), but it would not save Orvantis: below $\mu_{\min}$ the vote fails too.

## Watch out

- **You might think** a threatened elite must give the citizens the rate they want, but actually it gives the least that works: 15 percent in Ferrask, not 44.
- **You might think** $\theta > \mu$ predicts a revolution, but actually it says only that doing nothing would bring one. Between $\mu_{\min}$ and $\theta$ the threat is real, a tax buys it off, and nobody ever sees a revolt. Quiet streets are not evidence that there is no threat.
- **You might think** any crowd that brings down a government is this model's revolution, but actually the word here means that the elite lose their income for good. A protest that ends in a new prime minister may be a threat of one, but it is not the thing itself.

## One-liner

> Revolution threatens when the elite's share of income exceeds the share a revolution would destroy, and the elite then give the smallest tax that makes revolt not worth it, if any tax can.

## Problems

**P1 (🟢)** *(Formal.)* A generation later, Ferrask's elite is a quarter of the population ($s = 0.25$) and holds $\theta = 0.7$ of all income; a revolution would destroy $\mu = 0.6$. Timing and payoffs are the lesson's. Find both groups' incomes, the citizens' ideal rate $\tau^p$, each group's payoff at $\tau = 0$ and at $\tau^p$, and the citizens' revolution payoff. Does the revolution constraint bind?

**P2 (🟡)** *(Formal.)* Stay in P1's Ferrask.

(a) Find the tax rate the elite set, and what each of them keeps.

(b) Find the lowest $\mu$ at which some tax still averts revolution, and say in one line what happens below it.

**P3 (🔴)** *(Exegetical.)* An invented magazine column on a later Orvantis, by the invented commentator Wexbury:

> "For a generation the old families have been leaving. The elite was 15 percent of the country and is now 8, yet it still takes six-tenths of the national income. That leaves a majority of 92 percent, larger than before and poorer per head. A majority that big and that poor is a revolutionary majority. The risk of revolution has jumped."

Take $\mu = 0.5$ before and after. In 150 words or fewer, using the lesson's model: which condition does the column rely on without naming it? What does the model say about the threat, and about the cost of buying it off, before and after the families left? Which assumption carries that answer, and what would have to be true for the column's conclusion to follow?

<details>
<summary>Solutions</summary>

**P1** *(Formal, strict on the setup.)*

*Incomes.* $y_e = 0.7/0.25 = 2.8$ and $y_c = 0.3/0.75 = 0.4$. Check the mean: $0.25 \times 2.8 + 0.75 \times 0.4 = 1$.

*Ideal rate.* Setting $1 - y_c - \tau = 0$ gives $\tau^p = 0.6$. Check: $(0.7 - 0.25)/0.75 = 0.6$.

*Payoffs.* At $\tau = 0$ each person keeps her income: 2.8 and 0.4. At $\tau^p = 0.6$ the grant is $0.6 - 0.18 = 0.42$ per head, so

$$V(0.4,\,0.6) = 0.4 \times 0.4 + 0.42 = 0.58, \qquad V(2.8,\,0.6) = 2.8 \times 0.4 + 0.42 = 1.54 .$$

*Revolution.* $r = 0.4/0.75 \approx 0.533$ for each citizen, and 0 for the elite.

*Constraint.* $0.533 > 0.4$, so it binds. The short route agrees: $\theta = 0.7 > \mu = 0.6$.

**Must hit, strict:**

- Income shares are divided by population shares.
- The test of whether the constraint binds compares revolution with *no* redistribution (0.4), not with the ideal rate (0.58).
- The $1 - \mu$ left after a revolution is divided among the citizens only.

**Wrong turns:** Concluding that the constraint does not bind because $0.58 > 0.533$: that comparison says a tax can buy the threat off, which is P2's question. Reading $\mu = 0.6$ as the share that survives, which gives $r = 0.8$.

---

**P2** *(Formal, strict on the setup.)*

(a) The threat is on, so the elite need the lowest $\tau$ that makes a citizen at least as well off as revolting. The prize from revolt is $(0.7 - 0.6)/0.75 \approx 0.1333$, and a tax $\tau$ is worth $0.6\tau - \tau^2/2$ to a citizen:

$$0.6\,\tau - \frac{\tau^2}{2} = 0.1333 \quad\Longrightarrow\quad \hat\tau = 0.6 - \sqrt{0.36 - 0.2667} \approx 0.294 .$$

The smaller root is the right one, because the elite's payoff falls with every point of tax. Each of the elite keeps $V(2.8,\,0.294) \approx 2.227$, against 1.54 at $\tau^p$ and 0 after a revolution.

(b) The most a tax can give is $0.6^2/2 = 0.18$. It covers the prize when $(0.7 - \mu)/0.75 \le 0.18$, so $\mu \ge 0.7 - 0.135 = 0.565$. The formula agrees: $0.7 - 0.45^2/1.5 = 0.565$. Below it even the citizens' ideal rate, worth 0.58 in all, is less than they would get from revolting, so they revolt whatever the elite offer.

**Must hit, strict:**

- (a) The elite move first and choose the *smallest* rate that satisfies $V(y_c,\tau) \ge r$.
- (b) The threshold comes from the citizens' ideal rate, the best any tax can do for them.

**Wrong turns:** Setting $\hat\tau = \tau^p = 0.6$ because the elite are frightened: that gives away more than the threat requires. Taking the larger root, about 0.906, which satisfies the equation but is worse for the elite. Answering 0.7 in (b): that is where the threat *begins*, not where it stops being affordable.

---

**P3** *(Exegetical, strict.)*

**Must hit, strict:**

- The condition is the revolution constraint: citizens revolt against no redistribution if and only if $\theta > \mu$.
- The threat has not changed. It binds before and after, since $0.6 > 0.5$ in both years, and the elite's population share does not enter.
- What moved is the cost of buying the threat off, and it fell. $\mu_{\min}$ drops from about 0.481 to 0.453, and the concession needed from about 0.317 to 0.246. The direction is required; the figures are a bonus.
- The assumption carrying the answer is the reduced form: $\mu$ is a fixed number, success is certain and the citizens act as one, so numbers do nothing.
- For the column to be right, a larger majority would have to make revolt cheaper or easier, so that $\mu$ falls as the citizens' share grows. The model does not contain that, and Olson's large-group logic points the other way.

**Wrong turns:** Agreeing that more poor people, or poorer ones, mean more risk: a citizen is poorer (0.435 against 0.471), but so is what she would get from a revolution, which is now split more ways. Asking whether protests will spread or who will defect: real questions, but not the one the column's inference turns on. Saying the column is refuted: the model does not support it, which is a different thing.

**Model answer:** The column relies on the revolution constraint, $\theta > \mu$. In the model that threat was there before the families left and is there now: $0.6 > 0.5$ both times. The elite's population share is not in the condition, because spoils and losses are divided among the same citizens. What changed is the cost of peace. With more citizens the prize from revolt is smaller for each, and each gains more from a tax, so the concession needed falls from about 32 to 25 percent. The assumption doing the work is that $\mu$ is fixed and the citizens act as one. The column needs numbers to matter: a bigger majority would have to find revolt easier or less destructive, lowering $\mu$. That may be so, but it has to be argued; Olson would expect a larger group to be harder to organize.

</details>

## Flashback

**From Lesson [1.4](01-04-colonial-origins-and-the-argument-about-it.md) (Colonial origins, and the argument about it):** *(Exegetical.)* An invented study compares 60 districts once colonized by invented Drosken. Settlers rushed to those that yielded gold in the first year and built courts there; the gold was soon gone. Early gold serves as the instrument for how secure property is today, to estimate what security does to income.

(a) Taken alone, does each finding break relevance, independence, exclusion proper, or nothing? One line each.

(i) Early gold lay mostly in river valleys, whose soil makes any district richer.

(ii) Secure property attracts banks, which raise income.

(iii) Railways built for the rush still carry trade, however secure property is.

(iv) All courts were rebuilt to one pattern in 1960; security no longer differs between gold districts and the rest.

(b) The study's press release: "Early gold is our instrument for the settlers' courts. If (iv) is right, secure property never made anyone richer." Correct both sentences in 60 words or fewer.

<details>
<summary>Solution</summary>

**Must hit, strict (a):**

- (i) Independence: good soil is another cause of today's income, and it goes with early gold. The gold did not create it.

- (ii) Nothing: the route runs *through* today's security, so it is part of the effect being estimated.

- (iii) Exclusion proper: early gold reaches income by a road that bypasses today's security.

- (iv) Relevance: early gold no longer predicts security, so there is no [first stage](../reference.md#first-stage-and-relevance).

**Must hit, strict (b):**

- What is instrumented is *today's* security. The settlers' courts are an earlier link, which has to [persist](../reference.md#persistence-of-early-institutions) for the design to work.

- Without a first stage the hypothesis is untested by this design, not false.

**Wrong turns:** calling (ii) an exclusion violation: only a route that avoids the treatment counts. Swapping (i) and (iii): these are the [two halves of exclusion](../reference.md#two-halves-of-exclusion). Ask whether the gold *caused* the other road (iii) or merely shares a place with it (i).

**Model answer (b):** Early gold is the instrument for how secure property is today; the settlers' courts are the link meant to carry its influence down to the present. Finding (iv) says that link broke. Without a first stage the study cannot say what security does to income. The claim is untested, which is not the same as false.

</details>

## Connections

- **Backward:** the [commitment problem](../reference.md#commitment-problem) of [1.3](01-03-the-commitment-problem.md) is asleep here, because a tax announced in the period is carried out in it. The payoffs are [`political-economy` 1.1](../../political-economy/lessons/01-01-from-ballots-to-policy-space.md)'s, and the question is the one [`political-economy` 5.4](../../political-economy/lessons/05-04-the-political-economy-of-inequality.md) ended on.
- **Forward:** [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md) adds a second period, in which the threat may be gone and the promise with it, and asks what [the franchise](../reference.md#franchise-as-commitment) can do that a promise cannot. [2.3](02-03-repression-concession-democracy-the-inverted-u.md) adds soldiers and the [repression threshold](../reference.md#repression-threshold); [2.5](02-05-coups-and-consolidation.md) lets the elite strike back at a democracy. [3.3](03-03-repression-loyalty-and-the-information-problem.md) reopens what this lesson closed, a ruler who cannot tell how many would join.
- **Sideways:** [`comparative-politics` 4.3](../../comparative-politics/lessons/04-03-structural-paths-classes-and-democracy.md) tells the story in words, with the [working class](../../comparative-politics/reference.md#working-class-as-democratizer) pushing its way in; its [6.1](../../comparative-politics/lessons/06-01-social-revolutions-the-structural-account.md) and [6.2](../../comparative-politics/lessons/06-02-why-revolutions-surprise-grievance-expectation-and-cascades.md) describe the revolution this lesson compresses into $\mu$. The leak $\tau^2/2$ is derived properly in [`public-economics` 2.3](../../public-economics/lessons/02-03-excess-burden-and-the-harberger-triangle.md).
