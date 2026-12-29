# Institutions & Development · Lesson 2.5: Coups and consolidation

> ⏱ ~15 min · Module 2: Democratization and credible commitment · Builds on: [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md), [2.3](02-03-repression-concession-democracy-the-inverted-u.md), [`comparative-politics` 3.6](../../comparative-politics/lessons/03-06-how-dictators-survive-coercion-and-the-palace.md), [`comparative-politics` 4.1](../../comparative-politics/lessons/04-01-modernization-theory.md), [`comparative-politics` 4.6](../../comparative-politics/lessons/04-06-democratic-breakdown.md) · Unlocks: [3.2](03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md)

## Why this matters

Tavrolin, an invented country, has just held its first free election, and the poor hold the new parliament. The landowners have cousins in the officer corps. A deputy rises and offers them a deal: keep the army in its barracks, and we will keep your taxes low, this year and every year. Say that every deputy in the chamber means it. Should the landowners believe it? In [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md) the elite made that kind of promise and the citizens were right to doubt it. Now the citizens are the ones promising.

## The idea

2.2's franchise worked because of an [assumption](../reference.md#irreversible-franchise): once granted, it could not be taken back. Drop it. Give the elite an outside option under democracy, the [coup](../../comparative-politics/reference.md#coup). [`comparative-politics` 3.6](../../comparative-politics/lessons/03-06-how-dictators-survive-coercion-and-the-palace.md) defines the term and shows insiders removing dictators. The case here is narrower: a [coup against a democracy](../reference.md#coup-against-democracy), on behalf of the rich, who are assumed to have the state's officers on their side.

A coup is waste. It wrecks part of a year's income, and both sides would be better off with a deal that avoided it. The deal fails because the citizens will set the tax again after the danger has passed, and everyone knows what they will want then. That is the [commitment problem](../reference.md#commitment-problem) of 2.2 [with the sides exchanged](../reference.md#citizens-commitment-problem).

The argument is from Daron Acemoglu and James Robinson, "A Theory of Political Transitions" (*American Economic Review*, 2001; AR from here on). They ask why some countries democratize once and stay democratic while others go back and forth. Below is a two-period teaching version. Theirs runs for ever, with recessions arriving at random. The logic is theirs; the formulas are this course's.

## The model

**Players and timing.** Democracy is in place. An elite of population share $s$ holds income share $\theta$; mean income is 1, so $y_e = \theta/s$ and $y_c = (1-\theta)/(1-s)$. A tax $\tau$ gives a person with income $y$ the payoff $V(y,\tau) = y(1-\tau) + \tau - \tau^2/2$. The [citizens' ideal rate](../reference.md#citizens-ideal-tax-rate) is $\tau^p = 1 - y_c$, and period 2 is discounted by $\beta$.

1. *Period 1, the [coup window](../reference.md#coup-window).* The citizens set a tax $\tau_1$.
2. The elite see it, and stage a coup or not. A coup always succeeds. It destroys a [share $\phi$](../reference.md#coup-cost-phi) of everyone's period-1 income and puts the elite back in power, with $\tau = 0$ in both periods.
3. *Period 2.* The window has shut. If democracy survived, the citizens set the tax again.

If the elite are indifferent, there is no coup. (AR write $\phi$ for the share that *survives*, so a high $\phi$ there means a cheap coup. It is the same clash of conventions as with $\mu$ in [2.1](02-01-the-elite-the-citizens-and-the-revolution-constraint.md).)

**Solve period 2 first.** Nothing threatens the citizens any more, so they set $\tau^p$, whatever they said in period 1.

**Payoffs.** Write the elite's loss from a tax $\tau$ as

$$\ell(\tau) = y_e - V(y_e, \tau) = (y_e - 1)\tau + \tfrac{1}{2}\tau^2 .$$

At the citizens' ideal rate this is $L = \ell(\tau^p)$, 2.3's [loss under democracy](../reference.md#elite-loss-under-democracy). Over both periods the elite get $(1+\beta)y_e - \ell(\tau_1) - \beta L$ without a coup, and $(1+\beta)y_e - \phi y_e$ with one. So there is no coup if and only if

$$\ell(\tau_1) + \beta L \;\le\; \phi\, y_e .$$

This is the [coup constraint](../reference.md#coup-constraint). *In words:* what democracy will take from the elite, today and tomorrow, must not exceed what a coup would burn.

The citizens always want to satisfy it if they can, because under democracy each of them gets at least $y_c$ a period, and a coup leaves $(1-\phi)y_c$ in the first. So they set $\tau_1$ as close to $\tau^p$ as the constraint allows.

**Result (three kinds of democracy).**

| Cost of a coup | Democracy is | What happens |
|---|---|---|
| $\phi \ge \dfrac{(1+\beta)L}{y_e}$ | [fully consolidated](../reference.md#fully-consolidated-democracy) | $\tau^p$ in both periods, no coup |
| $\dfrac{\beta L}{y_e} \le \phi < \dfrac{(1+\beta)L}{y_e}$ | [semi-consolidated](../reference.md#semi-consolidated-democracy) | a [moderated tax](../reference.md#moderated-tax) $\tilde\tau < \tau^p$ in period 1, no coup |
| $\phi < \dfrac{\beta L}{y_e}$ | [unconsolidated](../reference.md#unconsolidated-democracy) | a coup, even at $\tau_1 = 0$ |

The moderated tax uses up exactly what the constraint leaves, $\ell(\tilde\tau) = \phi y_e - \beta L$, so

$$\tilde\tau = -(y_e - 1) + \sqrt{(y_e-1)^2 + 2(\phi y_e - \beta L)} .$$

*In words:* if a coup burns more than democracy would take over the two periods together, the citizens can ignore it. If it burns more than democracy will take *tomorrow*, they can buy it off today. If it burns less than tomorrow's tax alone, nothing they do today will save them.

The three names are AR's (their Proposition 1), and they call the third kind unstable. The thresholds belong to this version. "Consolidated" here means only that no coup pays. [Linz and Stepan's sense](../../comparative-politics/reference.md#democratic-consolidation) is wider: it also asks what people believe and whether they settle their conflicts by the constitution.

**Comparative statics.**

- *Cheap coups* (low $\phi$) move a country down the table.
- *Inequality* does too. A higher $\theta$ raises the tax the citizens want and the income it falls on, so $L/y_e$ rises and [both thresholds with it](../reference.md#inequality-and-consolidation). AR conclude that highly unequal societies are less likely to consolidate democracy.
- *Patience* raises both thresholds. A coup is paid for once; democracy's taxes come every period.

The upper threshold is 2.3's [repression threshold](../reference.md#repression-threshold) $\kappa^*$, since both set a one-off bill against a tax in every period. So an elite that granted the vote because repression was too dear will want it back only if a coup is cheaper than the repression it declined.

**The constitutional fix.** Suppose the citizens can write a cap $\bar\tau$ on the period-2 tax into a constitution that no period-2 majority can change. The constraint becomes $\ell(\tau_1) + \beta\,\ell(\bar\tau) \le \phi y_e$, and a low enough cap saves even an unconsolidated democracy. The citizens' best [entrenched cap](../reference.md#entrenched-tax-cap) goes with the *same* rate in period 1, because each extra point of tax brings them less and costs the elite more. AR discuss such a cap and raise the obvious doubt: constitutions get amended, so it is worth only as much as it is durable. That is [1.3](01-03-the-commitment-problem.md)'s lesson again. A commitment needs something that takes the choice away. (Land reform would also work, by lowering $\theta$, but AR note that announcing it gives the elite a reason to strike before it arrives.)

**Where the model runs out.** The assumption doing the work is one coup window, at a cost everyone knows. Four things are missing.

- *Cycles.* Here a coup ends the story. In AR's full model the threat of revolution comes back, the elite extend the vote again, and a later recession brings the next coup, so an unconsolidated democracy [switches regimes](../reference.md#regime-oscillation) over and over. Their example is Argentina, by their dating: effective male suffrage in 1912, a coup in 1930, democracy back in 1946, a coup in 1955, back in 1973, a coup in 1976, back in 1983. This lesson names those cycles of coup and redemocratization. Its model does not derive them. [`comparative-politics` 4.5](../../comparative-politics/lessons/04-05-waves-of-democratization.md) counts such reversals across countries as [waves](../../comparative-politics/reference.md#waves-of-democratization) and [reverse waves](../../comparative-politics/reference.md#reverse-wave), and its [4.6](../../comparative-politics/lessons/04-06-democratic-breakdown.md) tells the breakdowns case by case.
- *Soldiers.* $\phi$ is a number. Whom the officers obey, and why one coup makes the next [more likely](../../comparative-politics/reference.md#coup-trap), are `comparative-politics` 3.6's questions, and [3.2](03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md)'s.
- *Other exits.* Elected leaders can dismantle a democracy from inside ([executive aggrandizement](../../comparative-politics/reference.md#executive-aggrandizement)). No one here has that move.
- *Income.* In Przeworski and co-authors' 1950–1990 data, no democracy fell above [about 6,000 dollars per head](../../comparative-politics/reference.md#przeworski-limongi-threshold) in the Penn World Table's 1985 purchasing-power dollars ([`comparative-politics` 4.1](../../comparative-politics/lessons/04-01-modernization-theory.md)). Multiply every income here by ten and nothing changes: only $\theta$, $s$, $\phi$ and $\beta$ count. AR say the same of their model, and suggest that income may matter through what travels with it, such as milder recessions.

Whether inequality does endanger democracies is disputed. Christian Houle (*World Politics*, 2009) estimates that it raises the chance that a democracy falls, though it has no net effect on whether a dictatorship democratizes. Haggard and Kaufman, whose [case coding](../reference.md#haggard-kaufman-finding) 2.3 used, find conflict between elite and masses over distribution behind fewer than a third of the reversions from democracy in 1980–2000. The first compares rates of breakdown; the second asks what drove each one. Both can be right, if inequality also works through some other channel than this one.

## Picture

![Two stacked charts against the elite's income share from 0.2 to 0.6. In the upper chart both consolidation thresholds rise with inequality and cross the fixed cost of a coup, 0.3, at shares of about 0.30 and 0.46. Marisdel at 0.4 lies between the crossings and Tavrolin at 0.5 lies beyond both. The lower chart shows the period-1 tax rising to about 0.22 at the first crossing and then falling to zero at the second, after which no tax prevents a coup.](assets/02-05-fig1.svg)

At $s = 0.1$, $\beta = 0.9$, $\phi = 0.3$: past the first crossing, more inequality means a *lower* tax in the coup window, although the citizens want a higher one.

## Worked examples

**Example 1 (clean): Marisdel.** Invented Marisdel has $s = 0.1$, $\theta = 0.4$, $\phi = 0.3$, $\beta = 0.9$.

- *Incomes:* $y_e = 4$ and $y_c = 0.6/0.9 \approx 0.667$, so $\tau^p = 1/3$.
- *Loss under democracy:* $L = 3 \times \tfrac13 + \tfrac12 \times \tfrac19 \approx 1.056$.
- *Thresholds:* $\beta L/y_e \approx 0.238$ and $(1+\beta)L/y_e \approx 0.501$. With $\phi = 0.3$ between them, Marisdel is **semi-consolidated**.
- *Moderated tax:* a coup would burn $\phi y_e = 1.2$ of an elite member's income. Tomorrow's tax already uses $\beta L = 0.95$. That leaves $0.25$ for today, so $3\tilde\tau + \tilde\tau^2/2 = 0.25$ and $\tilde\tau = -3 + \sqrt{9.5} \approx 0.082$.

Check: the elite get $6.400$ either way. The citizens get $1.341$, against $1.067$ after a coup. They tax at 8 percent in the window and at 33 percent once it has shut.

**Example 2 (hard): Tavrolin.** The same, except $\theta = 0.5$. Now $y_e = 5$, $\tau^p = 4/9$ and $L \approx 1.877$. A coup burns $\phi y_e = 1.5$, and tomorrow's tax alone costs $\beta L \approx 1.689$. Tavrolin is **unconsolidated**. The deputy can offer a tax of zero today, and the elite still prefer a coup ($8.000$ against $7.811$).

*With an entrenched cap.* If $\tau_1 = 0$, the elite accept any cap with $0.9\,\ell(\bar\tau) \le 1.5$, that is, $\bar\tau \le 0.397$, only a little below $\tau^p \approx 0.444$. The citizens then get $1.143$, against $0.889$ after a coup. Taxing at the same rate in both periods is better still: $1.9\,\ell(\tau) = 1.5$ gives $\tau \approx 0.193$ and a payoff of $1.183$.

*Where it stops.* Every deputy would vote for that cap today, and every one would want it gone tomorrow, when $0.444$ beats $0.193$. Whether it holds depends on the amendment rule, the courts and the officers, none of which is in the model. It can say what a durable cap is worth, about $0.29$ to each citizen, but not whether Tavrolin can make one.

## Watch out

- **You might think** a democracy with no coups faces no coup threat, but actually in a semi-consolidated one the threat never shows except in the tax. AR say such a democracy lives in the "shadow of a coup".
- **You might think** an unconsolidated democracy falls because it overreaches, but actually restraint cannot save it: the coup comes even at $\tau_1 = 0$. What the elite fear is next year's tax.
- **You might think** survival proves consolidation. The 2024 prize committee's background notes that all 27 countries Boix, Miller and Rosato's dataset codes as democracies in 1920 are democracies in 2020. That compares two dates; it does not show that none fell in between.

## One-liner

> A democracy is safe from coups when a coup would burn more than the citizens will take, and what they cannot credibly promise is tomorrow's restraint.

## Problems

Use the lesson's game and its $V(y, \tau) = y(1-\tau) + \tau - \tau^2/2$, with $\beta = 0.9$ and the coup window in period 1 only.

**P1 (🟢)** *(Formal.)* A generation later Marisdel's elite is larger and richer: $s = 0.15$, $\theta = 0.45$. A coup would now destroy a share $\phi = 0.35$ of period-1 income. Classify the democracy, and find the tax the citizens set in period 1.

**P2 (🟡)** *(Formal (a) · Exegetical (b).)* Tavrolin's southern neighbour, also invented, has $s = 0.15$, $\theta = 0.5$ and $\phi = 0.2$.

(a) Show that its democracy is unconsolidated. Then suppose $\tau_1 = 0$ and find the highest entrenched cap on the period-2 tax that prevents a coup.

(b) To save time the government passes that cap as an ordinary law, which any later majority can repeal. In two sentences: does the law prevent the coup, and why?

**P3 (🔴)** *(Evaluative.)* An invented political scientist, Orsavin, writes: "Consolidation is a matter of income. Przeworski and his co-authors showed it. Coup incentives are a sideshow." In 150 words or fewer: give the strongest version of Orsavin's view, stating the finding accurately; reply from this lesson's model; and name one kind of case in which the two predict different things, with what each predicts.

<details>
<summary>Solutions</summary>

**P1** *(Formal, strict on the setup.)*

*Setup.* $y_e = 0.45/0.15 = 3$, $y_c = 0.55/0.85 \approx 0.647$, $\tau^p = 1 - y_c \approx 0.353$.

*Loss under democracy.* $L = 2 \times 0.353 + \tfrac12 (0.353)^2 \approx 0.768$.

*Thresholds.* $\beta L/y_e \approx 0.230$ and $(1+\beta)L/y_e \approx 0.487$. Since $0.230 < 0.35 < 0.487$, the democracy is **semi-consolidated**.

*Moderated tax.* A coup burns $\phi y_e = 1.05$ and tomorrow's tax uses $\beta L \approx 0.691$, which leaves $0.359$ for today:

$$2\tilde\tau + \tfrac12\tilde\tau^2 \approx 0.359, \qquad \tilde\tau = -2 + \sqrt{4 + 2(0.359)} \approx 0.172 .$$

*Check.* The elite get $4.650$ with or without a coup, and so stay in their barracks. The citizens get $1.331$, against $1.003$ after a coup.

**Must hit, strict:**

- The period-2 tax is $\tau^p$, because the window has shut and the citizens choose again.

- The period-1 tax is the highest one that keeps the elite from a coup, not $\tau^p$ and not 0.

**Wrong turns:** Setting $\tau_1 = \tau^p$ because "democracy survives": it survives only because the citizens moderate. Comparing $\phi$ with $L/y_e$, which leaves out the discounted second period.

---

**P2** *(Formal (a) · Exegetical (b), strict.)*

(a) $y_e = 0.5/0.15 \approx 3.333$, $y_c = 0.5/0.85 \approx 0.588$, $\tau^p \approx 0.412$, and

$$L \approx 2.333 \times 0.412 + \tfrac12 (0.412)^2 \approx 1.046 .$$

So $\beta L/y_e \approx 0.282 > 0.2 = \phi$. Even at $\tau_1 = 0$ democracy costs the elite $\beta L \approx 0.941$, and a coup costs them $\phi y_e \approx 0.667$. The democracy is **unconsolidated**.

With $\tau_1 = 0$ and a cap $\bar\tau$, there is no coup if and only if $0.9\,\ell(\bar\tau) \le 0.667$, that is,

$$2.333\,\bar\tau + \tfrac12\bar\tau^2 \le 0.741, \qquad \bar\tau \le -2.333 + \sqrt{2.333^2 + 2(0.741)} \approx 0.298 .$$

This is below $\tau^p \approx 0.412$, so the cap binds.

**Must hit, strict (b):**

- No. In period 2 the threat has gone, and the majority would repeal the law and set $\tau^p \approx 0.412$.

- The elite foresee this in period 1, so for them the law changes nothing.

**Wrong turns:** (a) Capping at the rate where one period's loss equals $\phi y_e$, which forgets to discount period 2 and gives a cap that is too low. (b) Saying the citizens are dishonest: they may mean it today and still prefer $\tau^p$ tomorrow.

**Model answer (b):** No, because once the window has shut a majority that prefers $0.412$ to $0.298$ can repeal the law and will. The elite expect the repeal, so they compare the coup with $\tau^p$ in period 2, exactly as if there were no law.

---

**P3** *(Evaluative)*

**Must hit, any verdict:**

- States the finding at its own strength: in the 1950–1990 data no democracy fell above about 6,000 dollars per head in the Penn World Table's 1985 purchasing-power dollars. It is one dataset's record, not a law and not a figure in today's money.

- Gives Orsavin's best case, for example: income can be observed and $\phi$ cannot, or income may be what makes a coup costly.

- Replies from the model: it contains no level of income. Consolidation turns on inequality and on the cost of a coup, and income predicts survival only if it travels with them.

- Names a case that separates the two and says what each predicts, for example a rich, very unequal democracy where a coup would be cheap, or a poor, equal one where it would be dear.

**Wrong turns:** "No democracy above 6,000 dollars can fall." Treating the model as refuted by a correlation it could itself produce, or the correlation as explained away by a model nobody has tested against it here. Choosing a rich, equal democracy as the test: both sides predict survival.

**Model answer, one of several:** At his best Orsavin has a striking record: in 1950–1990 no democracy above about 6,000 dollars a head (1985 purchasing-power dollars) fell. Income is measured, while the cost of a coup is guessed at afterwards. And if a coup wrecks a complex economy more than a simple one, income may be the deeper cause. The model replies that income by itself does nothing: multiply everyone's by ten and the coup constraint is unchanged. What protects a democracy is low inequality or a costly coup, and rich countries may be safe because they tend to have these. The test is a rich democracy that is very unequal and where a coup would do little damage. Orsavin predicts that it survives, the model that it is fragile. I lean towards the model, but a few such survivors would change my mind.

</details>

## Flashback

**From Lesson [2.3](02-03-repression-concession-democracy-the-inverted-u.md) (Repression, concession, democracy: the inverted U):** *(Formal (a) · Exegetical (b).)* In invented Kindrovar an elite of share $s = 0.1$ holds $\theta = 0.55$ of income (mean 1). Income $y$ under tax $\tau$ gives $V(y,\tau) = y(1-\tau) + \tau - \tau^2/2$; $\beta = 0.8$. In period 1 only, the citizens can revolt; that destroys a share $\mu$ of income in both periods and leaves the elite nothing. The elite choose a one-period transfer, the franchise for good, or repression, costing $\kappa = 0.8$ of their period-1 income. A neighbour's blockade threat now raises $\mu$ from $0.46$ to $0.5$. An invented memo: "Revolution has become a worse bet. So the elite will not grant the vote but send in the army."

(a) Find the elite's choice before and after.

(b) In 70 words or fewer: what does the memo get right, and what does it get wrong?

<details>
<summary>Solution</summary>

(a) $y_e = 5.5$, $y_c = 0.5$ and $\tau^p = 0.5$. Over two periods a revolution pays each citizen $1.8(1-\mu)/0.9 = 2(1-\mu)$: $1.08$ before, $1.00$ after. Staying home pays $0.90$, so the threat is live both times. The best transfer gives $V(0.5, 0.5) + 0.8 \times 0.5 = 1.025$, the franchise $1.8 \times 0.625 = 1.125$.

- *Before:* the transfer fails and the franchise works. $L = 0.5 \times 4.5 + 0.125 = 2.375$, so $\kappa^* = 1.8 \times 2.375/5.5 \approx 0.777 < 0.8$. They grant the **franchise** ($5.625$, against $5.5$ with the army).
- *After:* the transfer works. It costs at most $L$, once, so they keep at least $9.9 - 2.375 = 7.525$ and choose the **transfer**. (The smallest that works is a tax of about $0.276$, which leaves them $8.62$.)

**Must hit, strict (b):**

- Right: the vote is off the table, because the citizens' threat is weaker.

- Wrong: what replaces it. $\mu$ does not make the army cheaper, and is not in the formula that compares army and vote ([repression threshold](../reference.md#repression-threshold)). It decides which peaceful options work, and now a cheaper one does.

**Wrong turns:** Still comparing the army with the vote afterwards, when the transfer is the best peaceful option. Charging the transfer in both periods: in period 2 the threat has gone and the elite set the tax to 0.

**Model answer (b):** The memo is right that the vote is off: a weaker threat no longer calls for it. It is wrong about what follows. A costlier revolution changes neither what the army costs nor what the vote costs. It changes what is enough to keep the citizens at home, and now one period of transfers is enough. That leaves the elite 8.62, against 5.5 with the army.

</details>

## Connections

- **Backward:** this is [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md) in a mirror. There the elite's promise covered only the period in which the square was full; here the citizens' [promise](../reference.md#non-credible-promise) covers only the period in which the officers are restless. [2.3](02-03-repression-concession-democracy-the-inverted-u.md) supplied the bill $L$ and, with the cost of repression in place of the cost of a coup, the upper threshold. The formal account of coups that [`comparative-politics` 4.6](../../comparative-politics/lessons/04-06-democratic-breakdown.md) leaves to this course is this one; the cases, and [Linz's view of breakdown as a process](../../comparative-politics/reference.md#breakdown-as-process), stay there.
- **Forward:** [3.2](03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md) moves the coup inside a dictatorship, where the threat of one holds a ruler to his bargain with his allies. [5.4](05-04-the-resource-curse-dispute.md) puts oil into Module 2's game and asks what it does to the elite's bill. [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md) returns to reforms that would leave everyone better off and are blocked all the same.
- **Sideways:** an entrenched tax cap is a cousin of the devices in [1.3](01-03-the-commitment-problem.md), a bound that [binds after the fact](../reference.md#constraint-binding-ex-post). Why some commitments between armed rivals fail is the subject of [`conflict-and-bargaining`](../../conflict-and-bargaining/syllabus.md) [1.4](../../conflict-and-bargaining/lessons/01-04-power-shifts-and-preventive-war.md) and [4.2](../../conflict-and-bargaining/lessons/04-02-settling-civil-wars-disarmament-and-guarantees.md); its bargaining model of war is not used here. Whether inequality causes breakdown is a question about comparisons across countries, and [`empirical-political-economy` 1.2](../../empirical-political-economy/lessons/01-02-why-political-treatments-are-never-assigned.md) says why they can mislead: a country's inequality is itself the product of past policy and past conflict. The first Roman army to march on Rome, and which officers refused, is the story of [`roman-republic` 5.5](../../roman-republic/lessons/05-05-sulla.md). How emperors were made and unmade over many centuries in a state without a law of succession is counted in [`byzantium` 4.1](../../byzantium/lessons/04-01-how-to-become-emperor.md).
