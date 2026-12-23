# Empirical Political Economy · Lesson 1.2: Why political treatments are never assigned

> ⏱ ~15 min · Module 1: From a model to an estimate · Builds on: [1.1](01-01-what-an-empirical-political-economy-paper-claims.md), [`econometrics` 3.3](../../econometrics/lessons/03-03-regression-anatomy-good-and-bad-controls.md), [3.4](../../econometrics/lessons/03-04-omitted-variable-bias.md), [3.5](../../econometrics/lessons/03-05-measurement-error-and-simultaneity.md), [`institutions-and-development` 1.1](../../institutions-and-development/lessons/01-01-what-an-institution-is-and-the-deep-determinants-claim.md) · Unlocks: [1.3](01-03-measurement-before-identification.md), [2.1](02-01-the-close-election-rd.md), [3.2](03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [5.4](05-04-does-income-cause-democracy-the-panel-argument.md)

## Why this matters

In invented Astimund the ministry audits three towns out of eight. A year later the audited towns have *more* irregular contracts than the others, and a newspaper asks why the country pays for auditors who make things worse. The audits may be working well. Nobody drew lots: the auditor went where the tips pointed. This lesson gives you the question to ask of any political treatment before you look at a single control.

## The idea

[1.1](01-01-what-an-empirical-political-economy-paper-claims.md) asked what a study is trying to estimate. The next question is not "what did they control for?" but "**who chose the treatment, and what did they know?**" Somebody nearly always chose it, often with an eye on the very outcome under study, so the treated would have differed from the rest anyway. `econometrics` calls that gap [selection bias](../../econometrics/reference.md#selection-bias); when it comes from a political choice we call it [selection into political treatment](../reference.md#selection-into-political-treatment). ("Selection" has [other senses](../../comparative-politics/lessons/01-02-case-selection-and-its-traps.md): researchers select cases, and voters select politicians.)

You can often sign the gap before running anything. With no treatment, would the treated have had a *higher* or a *lower* outcome than the untreated? The answer needs an outcome and a theory of the choice, so some rows honestly say "unknown". Each sign is an argument, not a finding.

**[Who chose the treatment?](../reference.md#who-chose-the-treatment)**

| Treatment (outcome) | Who chose | What they knew | Sign |
|---|---|---|---|
| A party wins office (its favoured spending) | voters | what they already want from government | up |
| An incumbent's campaign money (own vote share) | the campaign, its donors | how serious the challenge is | down |
| A new electoral rule (seats of the parties that wrote it) | the legislature in office | its own forecast under each rule | unknown until you know the forecast |
| An audit (irregularities a year later) | auditors following tips | where trouble was reported | up; none if drawn by lottery |
| Grants to swing districts (how far votes move, either way) | the governing party | where votes can move | up |
| Constitutional form, or [a dictator's legislature](../../institutions-and-development/lessons/03-05-co-optation-and-the-rulers-sensors-legislatures-media-and-protest.md) (regime survival) | founders, or the ruler | how secure they already were | unknown: strong rulers and threatened ones both have reasons |
| A border (conflict, identity) | treaty makers, armies | who lived where, what could be held | unknown without the history |
| [A bailed-out region](../../political-institutions/lessons/05-02-decentralization-in-practice.md) (its later borrowing) | the central government | who was already in trouble | up |
| [A nonviolent campaign](../../comparative-politics/lessons/06-05-when-uprisings-win-nonviolence-defection-and-2011.md) (success) | the campaigners | how likely the security forces were to defect | up, if peaceful methods are chosen where the odds are good |

Nobody chose a country's *inequality*. But it is [the product of past policy and past conflict](../reference.md#endogenous-inequality), so a regression of redistribution, or of [democratic breakdown](../../institutions-and-development/lessons/02-05-coups-and-consolidation.md), on inequality runs both ways.

**A second kind: [selection into the record](../reference.md#selection-into-the-record).** Sometimes the choice decides whether a case is seen at all. A crisis enters the archive only when a commitment has already failed to keep a challenger at home, so the archive can make the best commitments look worst ([`conflict-and-bargaining` 2.4](../../conflict-and-bargaining/lessons/02-04-deterrence-and-selection-effects.md) has the arithmetic). No control added to the archive brings back the missing cases.

## The design

The design on trial is the standard one: regress an outcome on a political treatment and some controls, often [across countries](../reference.md#cross-country-regression).

**Estimand.** The [effect of the treatment on the outcome for a stated population](../reference.md#estimand), by every path together.

**Comparison.** Treated against untreated units with the same recorded controls.

**Identifying assumption.** Among units with the same controls, who got the treatment is unrelated to what would have happened without it ([conditional independence](../../econometrics/reference.md#conditional-independence-assumption)). *In words:* everything the chooser knew that matters for the outcome is in the controls.

**The sign, as a formula.** Leave out a variable $W$, and the [short coefficient](../../econometrics/reference.md#omitted-variable-bias) is $\beta + \delta\pi$: the coefficient with $W$ included, plus $W$'s effect on the outcome ($\delta$) times the slope of $W$ on the treatment ($\pi$). The table's last column is the sign of $\delta\pi$. When the outcome also feeds back into the treatment, the regression mixes two relationships ([simultaneity](../../econometrics/reference.md#simultaneity)), and no list of controls unmixes them.

**Result.** ("Control for GDP" [fails twice](../reference.md#confounder-and-mediator-at-once).) Let $D = 1$ for places that reform and $W_0$ be income before, with slope $\pi$ on $D$: the reformers' head start. Reform adds $m$, so income today is $W = W_0 + mD$. The outcome is $Y = \beta D + \delta W + u$, with $u$ unrelated noise. The **total effect** of reform is $T = \beta + \delta m$, the direct part plus the part through growth. The coefficient on $D$ is then

| Income control | Coefficient on $D$ | What happened |
|---|---|---|
| none | $T + \delta\pi$ | income is a confounder |
| income today | $T - \delta m = \beta$ | income is a mediator |
| income *before* the reform | $T$ | head start removed, growth kept |

*Why:* substitute for $W$ to get $Y = T D + \delta W_0 + u$. Omit $W_0$ and $T$ picks up $\delta\pi$; include it and $T$ stands. Hold $W$ itself fixed and only $\beta$ remains. *In words:* leaving income out credits reform with a head start; today's income denies it the growth it caused.

**When do two regressions [bracket the truth](../reference.md#bracketing-by-controls)?** The two errors are $+\delta\pi$ and $-\delta m$, so $T$ lies between the first two coefficients exactly when $m\pi \ge 0$ (for $\delta \ne 0$). *In words:* if reformers were already richer and reform enriches, the truth is in between. If *poorer* places reform and reform enriches, both coefficients miss on the same side.

The last line of the table needs $W_0$ to be the only confounder, and measured well ([1.3](01-03-measurement-before-identification.md) [breaks this](../reference.md#reliability-of-a-control)). The middle line needs more: earlier income must matter only through today's, and nothing unseen may move both today's income and $Y$ (fixing it then opens a [collider](../../econometrics/reference.md#collider-bias) path). Otherwise what is left is not even $\beta$.

**What would falsify it.** A treatment that "predicts" an outcome fixed before it happened. Or treated and untreated units that differ, controls held fixed, on something the chooser is known to have looked at.

**Whom it is about.** Units with counterparts among the untreated. For the rest the straight line fills in (Example 1).

## The evidence

**Institutions and income.** Daron Acemoglu, Simon Johnson and James Robinson ("The Colonial Origins of Comparative Development", *American Economic Review*, 2001). *Compared:* 64 former colonies, by a 0–10 score for protection against expropriation, averaged over 1985–95; the outcome is the log of GDP per head in 1995. *Assumption:* countries that protect property would otherwise have been no richer. *Estimate:* 0.52 (0.06) by least squares (Table 2), so one point goes with about 68 percent more income, *as an association*; with latitude and continent held fixed, 0.41 (0.06). *Critique:* the authors' own. Rich countries [can afford better institutions](../../institutions-and-development/reference.md#reverse-causation-from-income-to-institutions); many other causes of income travel with institutions; and the score was given after the fact, with error (the next lesson's subject). So they do not read 0.52 as the effect, and turn to an instrument ([5.3](05-03-settler-mortality-as-an-estimation-problem.md)).

**[Constitutions and spending](../reference.md#constitutions-and-spending-dispute).** Torsten Persson and Guido Tabellini (*The Economic Effects of Constitutions*, 2003; "Constitutional Rules and Fiscal Policy Outcomes", *American Economic Review*, 2004). *Compared:* democracies with different rules. *Assumption:* after corrections for the choice of constitution, countries with different rules would otherwise spend alike. *Finding* (direction only, from the abstract): smaller government under majoritarian than proportional elections, and under presidents than parliaments. *Critique:* Lorenz Blume, Jens Müller, Stefan Voigt and Carsten Wolf (*Public Choice*, 2009) extend the sample from 85 countries to as many as 116. The presidential effects vanish almost entirely; lower spending under majoritarian elections largely holds. (A larger sample tests whether a pattern is stable, not why each constitution was chosen.)

**How much do such coefficients move?** Ross Levine and David Renelt (1992) varied the controls in growth regressions and found almost every reported relation fragile. Xavier Sala-i-Martin (1997) took the whole distribution of estimates and found many variables strongly related to growth. Both [measure stability](../reference.md#extreme-bounds-and-robustness); neither asks who chose.

**The crux.** Whether the reasons a country has its institutions can be written down as controls.

**What would move it.** An estimate that holds still as controls closer to the choosers' own information go in would embarrass the sceptic, who can reply that the decisive reason was never recorded. Reforms inside one country whose timing [came from outside](../reference.md#endogenous-electoral-reform) ([3.2](03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)), if they show something else, would embarrass the regression; its defender can reply that a few reforming countries are not the world.

## Picture

```mermaid
flowchart LR
  W0["Income before"] --> D["Reform"]
  W0 --> W1["Income today"]
  D -->|m| W1
  W1 -->|δ| Y["Outcome"]
  D -->|β| Y
```

Income is upstream and downstream of the reform, so it takes two boxes; only the left-hand one is safe to control for.

## Worked examples

**Example 1 (clean): audits that seem to breed corruption.** Astimund's auditor picks three towns by their tips. Without an audit a town has one irregular contract more than its tips; an audit prevents two. A year later one survey counts them in every town.

| | Audited | | | Not audited | | | | |
|---|---|---|---|---|---|---|---|---|
| Tips | 8 | 9 | 4 | 3 | 4 | 2 | 3 | 3 |
| Irregular contracts | 7 | 8 | 3 | 4 | 5 | 3 | 4 | 4 |

- *The headline:* $18/3 - 20/5 = 6 - 4 = +2$.
- *Sign first.* The auditor chose, knowing the tips, and tips go with trouble: up.
- *Then size.* A tip is worth $\delta = 1$. Audited towns had $\pi = 7 - 3 = 4$ more. So $2 = \beta + 1 \times 4$ and $\beta = -2$, which is exactly what the regression on audits *and* tips returns.
- *By eye:* of the two towns with 4 tips, the audited one shows 3 and the other 5. (No unaudited town matches 8 or 9; there the straight line does the work.)

The control works only because the tips are all the auditor knew that mattered. Had unrecorded rumours guided the choice too, some bias would have stayed.

**Example 2 (hard): control for income, twice wrong.** Some of invented Sibarun's provinces adopt merit hiring for teachers. The outcome is a school score; income is in thousands per head. Merit hiring adds $\beta = 0.2$ points directly and raises income by $m = 0.6$; each thousand is worth $\delta = 0.5$ points. So $T = 0.2 + 0.5 \times 0.6 = 0.5$.

| Who adopts | No control | Income today | Income before |
|---|---|---|---|
| richer provinces ($\pi = 0.8$) | $0.5 + 0.4 = 0.9$ | $0.2$ | $0.5$ |
| poorer provinces ($\pi = -0.8$) | $0.5 - 0.4 = 0.1$ | $0.2$ | $0.5$ |

In the first row the usual reading, "somewhere between", is right. In the second it says 0.1 to 0.2, and the truth is 0.5. Which row you are in depends on who was richer *before*, and neither of the first two regressions used that. (In twenty simulations of 200,000 noisy provinces each, every coefficient lands within 0.01 of its entry.)

## Watch out

- **You might think** a long list of controls settles who chose, **but actually** a control helps only if it holds what the chooser knew, and one measured afterwards may delete part of the effect.
- **You might think** a sign in the table is fixed, **but actually** it follows from a theory of the choice. If donors back likely winners, the sign for campaign money is up.
- **You might think** "selected" means "no effect", **but actually** it means the comparison is off. Astimund's audits worked.
- **You might think** 0.52 (0.06) is precise and so convincing, **but actually** a small standard error says how well the *association* is known, not who chose.

## One-liner

> Before asking what a study controlled for, ask who chose the treatment and what they knew; a control helps only if it holds what the chooser saw, measured before the choice.

## Problems

**P1 (🟢)** *(Exegetical.)* Add two rows to the table. For each: who chose, what they knew, and the sign of the selection, or the fact you would need before you could sign it. One line for each entry.

(a) Sibarun's ministry opens anti-fraud offices in the provinces with the most complaints. Outcome: fraud reports next year.

(b) Sibarun's city councils may, if they wish, hire a professional manager. Outcome: the city's budget balance three years later (a surplus counts as positive).

**P2 (🟡)** *(Formal (a), (b) · Exegetical (c).)* The invented Loom party spends money in Astimund's districts. Holding the opponent fixed, one more unit of spending (10,000 dollars) raises its vote share by 0.5 points. Holding spending fixed, each step in the strength of the opponent lowers it by 3 points. Where Loom spends one unit more, the opponent is on average 0.4 steps stronger. Nothing else that matters goes with spending.

(a) Compute the slope from a regression of Loom's vote share on its spending alone.

(b) How much stronger, per unit of spending, would opponents have to be for that slope to be zero?

(c) In one sentence: what does Loom's own knowledge have to do with the answer to (a)?

**P3 (🔴)** *(Formal (a), (b) · Exegetical (c).)* An invented op-ed on Sibarun's right-to-information laws, which some provinces have passed:

> Provinces with a right-to-information law score 0.6 points higher on budget openness than provinces without one. Sceptics say that richer provinces pass such laws. Very well: hold each province's income this year constant, and the gap is still 0.25. One number ignores income, the other takes full account of it. So the true effect of a law lies between 0.25 and 0.6.

Suppose $Y = \beta D + \delta W + u$ and $W = W_0 + mD$, where $D$ is having a law, $W_0$ and $W$ are income before the law and this year, $\pi$ is the slope of $W_0$ on $D$, and $u$ is unrelated noise. Take $\delta = 1$ and ignore sampling error.

(a) Find $\beta$ and $m + \pi$.

(b) Give one pair $(m, \pi)$ that fits both of the op-ed's numbers but puts the total effect of a law outside its range. Compute that effect.

(c) In two sentences: which variable, measured when, would settle the matter, and why would adding more of this year's variables not do?

<details>
<summary>Solutions</summary>

**P1** *(Exegetical, strict)*

**Must hit, strict (a):**

- Chooser: the ministry. Knowledge: the complaints.

- Sign: **up**. Provinces with many complaints this year would probably have more fraud reports next year even without an office.

**Must hit, strict (b):**

- Chooser: the councils. Knowledge: their own finances.

- Sign: **unknown** as the problem stands. Councils in trouble may hire a manager to be rescued (down); well-run councils may hire one because they are well run (up).

- The fact needed: the cities' finances *before* they hired, hirers against the rest.

**Accept:** in (b), "up" or "down" if the assumption that gives the sign is stated and the missing fact is named.

**Extra credit (a):** an office also makes reporting easier, so reports may rise while fraud does not. That is a measurement problem, not selection.

**Wrong turns:** answering with the *effect* of the treatment ("offices deter fraud, so down"). The sign asks what would have happened without it. In (b), a bare "up" or "down".

**Model answer:** (a) The ministry chose; it knew the complaints; up, since these provinces would have had more reports anyway. (b) The councils chose; they knew their own books; unknown, since both failing and well-run councils have reasons to hire. I would compare the budgets of hirers and non-hirers in the years before anyone was hired.

---

**P2** *(Formal (a), (b) · Exegetical (c))*

(a) *Setup.* Short slope $= \beta + \delta\pi$, with $\beta = 0.5$ (spending, opponent held fixed), $\delta = -3$ (a step of opponent strength) and $\pi = 0.4$ (opponent strength per unit of spending).

$$0.5 + (-3)(0.4) = 0.5 - 1.2 = -0.7 .$$

The regression shows spending going with 0.7 points *less* per 10,000 dollars.

(b) The slope is zero when $0.5 - 3\pi = 0$, so $\pi = 0.5/3 = 1/6 \approx 0.17$ steps per unit.

**Must hit, strict (a):**

- The product $\delta\pi$ with the right signs, added to 0.5: $-0.7$ points per unit.

**Must hit, strict (b):**

- $1/6$ of a step. Anything stronger than that and the slope turns negative.

**Must hit, strict (c):**

- $\pi > 0$ *is* the choice: Loom sends money where it expects a strong opponent.

**Wrong turns:** "Money loses votes": the effect is $+0.5$ by assumption. Using $\pi$ upside down (spending per step of strength).

**Model answer (c):** Loom knows where its opponents are strong and spends there, so the money travels with bad news about the vote. (The designs for this problem are [4.3](04-03-campaign-spending.md)'s.)

---

**P3** *(Formal (a), (b) · Exegetical (c))*

(a) Holding this year's income fixed leaves only the direct part, so $\beta = 0.25$. With no control the coefficient is $T + \delta\pi = \beta + \delta m + \delta\pi = 0.25 + (m + \pi)$. Setting this to 0.6 gives $m + \pi = 0.35$.

(b) The total effect is $T = \beta + \delta m = 0.25 + m$. It leaves the range from 0.25 to 0.6 when $m > 0.35$ (then $\pi < 0$) or $m < 0$ (then $\pi > 0.35$): in both cases $m\pi < 0$. Two examples:

- $m = 0.5$, $\pi = -0.15$: laws were passed in poorer provinces and enriched them. $T = 0.75$, above the range.

- $m = -0.1$, $\pi = 0.45$: laws were passed in richer provinces and cost them a little income. $T = 0.15$, below it.

**Must hit, strict (a):**

- $\beta = 0.25$ and $m + \pi = 0.35$. The two regressions give only the sum.

**Must hit, strict (b):**

- A pair with $m + \pi = 0.35$ and $m\pi < 0$, and $T = 0.25 + m$ computed for it.

**Must hit, strict (c):**

- Income **before** the law was passed.

- Anything from this year may be something the law changed, so holding it fixed can delete part of the effect.

**Accept:** in (c), "the provinces' incomes in the last year before any law". Also the warning that this settles it only if earlier income is the one confounder and is well recorded.

**Wrong turns:** calling 0.25 "the effect once income is accounted for": it is the effect with the growth part removed. Choosing a pair that does not sum to 0.35. In (c), asking for more controls without a date.

**Model answer (c):** Income in each province before its law was passed: with that held fixed, the coefficient on the law is the total effect, provided nothing else confounds it. This year's variables may themselves be results of the law, so holding them fixed can throw away part of what it did.

</details>

## Connections

- **Backward:** [1.1](01-01-what-an-empirical-political-economy-paper-claims.md) fixed the estimand; this lesson asks why the obvious comparison misses it. The formula and the good and bad controls are [`econometrics` 3.4](../../econometrics/lessons/03-04-omitted-variable-bias.md)'s and [3.3](../../econometrics/lessons/03-03-regression-anatomy-good-and-bad-controls.md)'s; the backward arrow from income to rules is [`institutions-and-development` 1.1](../../institutions-and-development/lessons/01-01-what-an-institution-is-and-the-deep-determinants-claim.md)'s.
- **Forward:** [1.3](01-03-measurement-before-identification.md) asks what is left when the right control is badly measured. The rest of the course looks for treatments that nobody could quite choose: a [close election](../reference.md#close-election-design) ([2.1](02-01-the-close-election-rd.md)), a reform whose timing came from outside ([3.2](03-02-electoral-rules-changed-diff-in-diff-on-reforms.md)), an [audit drawn by lottery](../reference.md#audit-lottery-design) ([5.2](05-02-audits-transparency-and-electoral-punishment.md)). [5.4](05-04-does-income-cause-democracy-the-panel-argument.md) compares each country with its own past instead.
- **Sideways:** the table collects questions that other courses left open: whether a presidential constitution causes breakdown ([`political-institutions` 3.3](../../political-institutions/lessons/03-03-presidential-government.md)), whether legislatures keep dictators in office or secure dictators build them ([`comparative-politics` 3.7](../../comparative-politics/lessons/03-07-how-dictators-survive-parties-legislatures-and-elections.md)), and whether a border is as good as random ([`institutions-and-development` 6.1](../../institutions-and-development/lessons/06-01-colonial-legacies-what-a-boundary-estimate-identifies.md) has the design for that). In `econometrics`' language, an archive of crises is a sample cut by its own [collider](../../econometrics/reference.md#collider-bias).
