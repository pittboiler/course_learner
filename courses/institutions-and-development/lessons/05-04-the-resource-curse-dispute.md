# Institutions & Development · Lesson 5.4: The resource-curse dispute

> ⏱ ~15 min · Module 5: Corruption, clientelism and unearned revenue · Builds on: [5.3](05-03-resource-rents-and-the-rentier-state.md), [2.1](02-01-the-elite-the-citizens-and-the-revolution-constraint.md), [2.3](02-03-repression-concession-democracy-the-inverted-u.md), [1.4](01-04-colonial-origins-and-the-argument-about-it.md), [`econometrics` 4.1](../../econometrics/lessons/04-01-panel-data-fixed-effects.md), [`comparative-politics` 4.2](../../comparative-politics/lessons/04-02-modernizations-hard-cases-india-singapore-and-the-gulf.md) · Unlocks: [5.5](05-05-aid-as-unearned-revenue.md), [5.6](05-06-the-aid-effectiveness-dispute.md), [6.1](06-01-colonial-legacies-what-a-boundary-estimate-identifies.md)

## Why this matters

In the 1960s and 1970s one South American democracy after another fell to a coup. Oil-rich Venezuela's stood, and began to shake in the 1980s, when the oil money collapsed. Saudi Arabia has lived on oil too, and V-Dem codes it a closed autocracy in every year since 1946 ([`comparative-politics` 4.2](../../comparative-politics/lessons/04-02-modernizations-hard-cases-india-singapore-and-the-gulf.md)). Is oil a curse on democracy? That depends on what you compare with what.

## The idea

[5.3](05-03-resource-rents-and-the-rentier-state.md) gave two reasons to expect trouble: rents free a ruler from the taxpayers, and they raise the prize of holding power. The [resource curse](../reference.md#resource-curse) here is the *political* claim that such wealth hinders democracy. (Jeffrey Sachs and Andrew Warner's [growth curse](../reference.md#political-curse-versus-growth-curse), that resource exporters grew more slowly, is a different claim: NBER working paper, 1995; *European Economic Review*, 2001.)

First comes a model of why the same oil could push two countries in opposite directions; then the evidence, with one question for every study: what is compared, and what does the comparison hold fixed? This course reports such designs and does not run them.

## The model

Thad Dunning (*Crude Democracy*, 2008) argues that rents have both an authoritarian and a democratic effect, and that a country's structure decides which is stronger. This is a teaching version in Module 2's terms; the equations are not his.

**Players and timing.** An elite of population share $s$ hold a share $\theta > s$ of private (non-resource) income, whose mean is 1, so $y_e = \theta/s$ and the citizens have $y_c = (1-\theta)/(1-s)$. The state owns a resource rent of $N$ per head. Since mean private income is 1, $N$ also says how large rents are next to the rest of the economy. The threat of revolution is live and, as in [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md), no promise will meet it.

1. The elite repress or grant democracy.
2. Under democracy, the citizens set a tax $\tau$ on private income.

**Payoffs.** A democracy pools taxes and rents and pays them out equally, with 2.1's leak now falling on all public spending:

$$V(y,\tau,N) = (1-\tau)y + (\tau+N) - \tfrac{1}{2}(\tau+N)^2 .$$

At $N=0$ this is 2.1's $V$. Under repression nobody is taxed, and the elite lose a share $\kappa$ of their income but capture a share $\phi$ of the rents (not 2.5's $\phi$): each gets $(1-\kappa)y_e + \phi N/s$.

**Step 1: the citizens' tax.** Their payoff peaks where total spending $\tau + N$ equals $\tau^p = 1 - y_c$, their [ideal rate](../reference.md#citizens-ideal-tax-rate). So

$$\tau_D = \max(0,\ \tau^p - N).$$

*In words:* the majority wants a public purse of a given size and does not mind who fills it. These are 5.3's [rents in place of taxes](../reference.md#rents-in-place-of-taxes), now in a democracy.

**Step 2: the elite's choice.** They repress iff $\kappa$ is below

$$\kappa^*(N) = 1 - \frac{V(y_e,\tau_D,N) - \phi N/s}{y_e}.$$

At $N=0$ this is [2.3's threshold](../reference.md#repression-threshold) for repression paid in every period. While $N < \tau^p$, total spending is stuck at $\tau^p$, so one more unit of rent is worth $y_e$ to an elite member under democracy (a unit less tax) and $\phi/s$ under repression.

**Result ([rents and the repression threshold](../reference.md#rents-and-the-repression-threshold)).** For $N < \tau^p$,

$$\kappa^*(N) = \kappa^*(0) - \left(1 - \frac{\phi}{\theta}\right)N,$$

so rents make repression less attractive if and only if $\theta > \phi$. For $N \ge \tau^p$, further rents raise $\kappa^*$ (given $\phi \ge s$).

*In words:* rents make democracy cheaper for the elite, because the majority taxes them less (the [democratic effect](../reference.md#democratic-effect-of-rents)), and make dictatorship more valuable, because the elite keep a slice of the rents (the [authoritarian effect](../reference.md#authoritarian-effect-of-rents)). The first wins if the elite's share of private income exceeds their slice of the rents, and only until the tax has fallen to zero.

**Comparative statics.** More private inequality (higher $\theta$) strengthens the democratic effect: there is more income to shield. More rent relative to the economy uses it up, so when $\theta > \phi$ the threshold is U-shaped in $N$. Both match [the conditions Dunning states](../reference.md#dunning-conditions): other things equal, the democratic effect is favoured by high *private* inequality and low resource dependence.

**Where the model runs out.** $\phi$ does the work, and it is hard to observe. The threat is taken as given, though oil is also a prize for revolutionaries; there are no coups, which Dunning's games include; and rents pay no soldiers, which leaves out 5.3's [repression effect](../reference.md#repression-effect). So theory leaves the sign open. Dunning's own cross-national estimates find rents authoritarian on net at average values of his conditions, with a positive effect on democracy where the conditions favour it.

## The argument

**P1.** In pooled data on 113 states, 1971–97, oil exports go with authoritarian rule. *[empirical]* *In words:* oil exporters are less democratic.

**P2.** Rents let rulers skip the [tax bargain](../reference.md#rentier-bargain), pay for coercion, and grow rich without the social changes that press for democracy. *[theoretical]* *In words:* there are reasons to expect it.

**P3.** A comparison isolates oil's effect only if nothing else that shapes the regime moves with oil *in that comparison*. *[identifying]* *In words:* no hidden third factor, or you have [omitted-variable bias](../../econometrics/reference.md#omitted-variable-bias).

**P4.** Designs that try to meet P3 in different ways report different answers. *[empirical]* *In words:* change the comparison and the finding changes.

**∴ C.** Whether oil hinders democracy is contested, and the answer turns on the design, the period and the outcome measured.

## The evidence

**[Ross](../reference.md#pooled-cross-national-design) (Michael Ross, "Does Oil Hinder Democracy?", *World Politics*, 2001).** *Compared:* countries and years with more fuel exports, relative to GDP, against those with less. *Held fixed:* income, religion, OECD membership and the regime five years earlier. *Assumption:* P3, given those controls. *Finding:* a strong association with authoritarian rule, not only in the Middle East; other minerals look similar, other commodities do not.

**[Haber and Menaldo](../reference.md#within-country-long-series) (Stephen Haber and Victor Menaldo, *American Political Science Review*, 2011).** They argue that short panels with [random effects](../../econometrics/reference.md#random-effects) are an ineffective way to uncover causes. *Compared:* each country with itself, over series reaching back to 1800, as its reliance on resource revenue rose and fell. *Held fixed:* whatever about a country does not change (the logic of the [unit fixed effect](../../econometrics/reference.md#unit-fixed-effect)). *Assumption:* nothing that changes over time and shapes the regime moves with oil dependence. *Finding:* greater reliance is not associated with authoritarianism, and many specifications suggest a blessing.

**[Andersen and Ross](../reference.md#andersen-ross-reanalysis) (Jørgen Andersen and Ross, *Comparative Political Studies*, 2014).** Revisiting Haber and Menaldo's data and models, they report that "no curse" may be right before the 1970s, but that a pronounced curse appears from about 1980. They tie it to the 1970s, when developing countries' governments captured oil rents that foreign firms had been taking.

Others split the question.

| Study | Compared | Assumed, in words | Reported |
|---|---|---|---|
| Wright, Frantz and Geddes (*British Journal of Political Science*, 2015) | autocracies with themselves as oil wealth changes, [democratization apart from ouster by rivals](../reference.md#autocratic-durability-versus-democratization) | nothing else that moves with oil topples regimes | oil prolongs autocracies by lowering the risk of ouster by rival autocrats; it raises military spending |
| Liou and Musgrave (*Comparative Political Studies*, 2014) | states enriched by the [1973 price spike](../reference.md#oil-price-shock-design) with [synthetic controls](../../econometrics/reference.md#synthetic-control) | the blend shows their path without the windfall | little evidence that a curse systematically prevents democratization; oil income sometimes helps |
| Brooks and Kurtz (*International Organization*, 2016) | countries, 1970–2006, with [oil wealth itself explained](../reference.md#endogenous-resource-dependence) | their account of where oil wealth comes from | industrialization drives both oil wealth and democracy; oil is not necessarily a curse |

Menaldo (*The Institutions Curse*, 2016) reverses the arrow: weak institutions push countries into relying on resources. His account and Brooks and Kurtz's both deny P3 at the root: oil wealth is itself an outcome. Ross's *Annual Review of Political Science* survey (2015) reads the evidence as robust that *petroleum* makes authoritarian regimes more durable, increases some kinds of corruption and helps trigger conflict in low- and middle-income countries. That is one participant's reading, and this lesson's survey stops at 2016.

**[Dependence or abundance?](../reference.md#dependence-versus-abundance)** *Abundance* is rents per head. *Dependence* is rents over GDP, and *reliance* is their share of government revenue. The last two have denominators that bad government can shrink, so they may be results of the politics they are meant to explain. (Dunning draws the same line.)

**[Hard cases](../reference.md#resource-curse-hard-cases).** *Norway* taxes far more than it earns from oil ([`comparative-politics` 2.4](../../comparative-politics/lessons/02-04-weak-fragile-and-failed-states.md)), so 5.3's rentier bargain does not describe it. *Botswana*, coded a democracy by V-Dem every year since 1967 ([`comparative-politics` 3.3](../../comparative-politics/lessons/03-03-regimes-of-the-world-and-the-alternation-rule.md)), mines diamonds: outside the 2015 petroleum claim, but at the head of Ross's 2001 list of mineral exporters, though he noted that it had done relatively well. (The World Bank's [mineral-rent series](../reference.md#resource-rents-estimate) omits diamonds.) *Venezuela*, whose private wealth was very unequal and fairly developed, is Dunning's central case for the democratic effect; its 2026 rupture was foreign military action, and tests nothing here.

**The crux.** Whether petroleum blocks democratization (the broad claim), or only entrenches, against their rivals, whichever autocrats control it (the narrow one). That oil-rich autocracies last longer cannot tell these apart: both claims predict it.

**What would move it.** Within-country evidence that counts transitions to democracy separately from turnovers between autocrats, after oil shocks that owe nothing to domestic politics. If windfalls lengthen autocrats' spells but leave democratization alone, the broad claim is embarrassed; if they cut democratization, the narrow one is. The narrow side cites the 1973 results; the broad side answers with Andersen and Ross, who find transitions to democracy hindered since about 1980.

## One oil, two directions

![The elite's repression threshold against resource rents per head. Both curves start at 0.534. If the elite would capture 90 percent of the rents it rises throughout, passing 0.616 at rents of 0.2. If they would capture 50 percent it falls to 0.403 at rents of 0.6, then climbs back past 0.534 at about 0.78. Below this second curve is shaded repression, above it democracy.](assets/05-04-fig1.svg)

Jastovan's repression threshold as rents grow: the same oil widens or narrows the room for democracy, depending on what the elite would capture and how much oil there is.

## Worked examples

**Example 1 (clean): Jastovan (invented).** $s = 0.1$, $\theta = 0.64$, so $y_e = 6.4$, $y_c = 0.4$ and $\tau^p = 0.6$. Under dictatorship the elite would capture half the rents, $\phi = 0.5$.

- *Before oil:* $V(6.4, 0.6, 0) = 0.4 \times 6.4 + 0.6 - 0.18 = 2.98$, so $\kappa^*(0) = 1 - 2.98/6.4 \approx 0.534$.
- *With rents $N = 0.2$:* the majority's tax falls to $0.4$, and democracy is worth $0.6 \times 6.4 + 0.6 - 0.18 = 4.26$ to each of the elite. Repression pays $6.4(1-\kappa) + 1$. So $\kappa^* = 1 - 3.26/6.4 \approx 0.491$.
- *Check:* the slope is $-(1 - 0.5/0.64) \approx -0.219$, so the fall is $0.2 \times 0.219 \approx 0.044$.

An elite facing $\kappa = 0.51$ would have sent the army before the oil and concedes the vote after it.

**Example 2 (hard): the sign flips, twice.**

- *More capture.* If Jastovan's elite would take 90 percent of the rents, $\phi > \theta$, and $N = 0.2$ *raises* the threshold to $0.616$.
- *More oil.* Back at $\phi = 0.5$, let $N = 0.8$. The majority taxes nothing, democracy is worth $6.4 + 0.8 - 0.32 = 6.88$, and $\kappa^* = 0.55$, above where it began. The threshold bottoms out at $0.403$ when $N = 0.6$ and regains its no-rent level at $N \approx 0.779$.

**Where it stops.** The model says the average effect of oil could have either sign. It cannot say which: it does not know how many countries sit on each branch, or what their elites would capture.

## Watch out

- **You might think** Haber and Menaldo showed that oil brings democracy, **but actually** their headline is that they find no curse, with a blessing in many specifications.
- **You might think** private inequality strengthens the authoritarian effect of rents, **but actually** in Dunning's account it favours the *democratic* one: there is more for the rents to shield.
- **You might think** the curse covers any resource, **but actually** Ross's 2001 association stops at oil and minerals, and his 2015 claims at petroleum.

## One-liner

> Rents both raise the prize of power and shield the rich from the majority's taxes, so oil can pull a regime either way, and what a study finds depends on what it compares.

## Problems

**P1 (🟢)** *(Formal (a)–(b) · Exegetical (c).)* Two invented countries, Jastovan and Kirrendal, each produce oil rents of 20 per head, and in each the state takes 60 percent of the rents as revenue. Jastovan's non-oil GDP is 80 per head, and the state taxes 30 percent of it. Kirrendal's is 20 per head, and the state taxes 10 percent of it. Count GDP as rents plus non-oil GDP.

(a) For each country find abundance (rents per head), dependence (rents over GDP) and fiscal reliance (oil revenue over total government revenue).

(b) Kirrendal's non-oil economy halves, with no change in oil or in rates. Find its dependence and reliance again.

(c) In one or two sentences: a study finds that countries with higher dependence are less democratic. What does (b) tell you to ask before reading that as an effect of oil?

**P2 (🟡)** *(Formal (a)–(b) · Exegetical (c).)* Use the lesson's model. Two countries both have $s = 0.2$ and $\phi = 0.6$, and both find rents of $N = 0.1$. They differ in private inequality: $\theta = 0.5$ in one and $\theta = 0.7$ in the other.

(a) For each country find $y_e$, $\tau^p$ and the elite's repression threshold without and with the rents.

(b) In the $\theta = 0.7$ country the elite face a repression cost of $\kappa = 0.495$. What do they do without the rents, and with them?

(c) In 80 words or fewer: a researcher pools the two countries and estimates one average effect of rents on repression. What would the average show, and what would it hide?

**P3 (🔴)** *(Exegetical.)* An invented op-ed by a columnist named Gothardt:

> "The resource curse is a myth. Haber and Menaldo proved that oil-rich countries are no less democratic than anyone else, and Botswana's diamond democracy settles the matter."

In 150 words or fewer in total:

(a) Say what Haber and Menaldo compared and what they found, and where the op-ed misstates each.

(b) Say what Botswana can and cannot bear on, given what Ross claimed in 2001 and in 2015.

(c) Even if oil never blocked a transition to democracy, one finding in this lesson would still leave oil politically important. Name it, and say what it predicts for an oil-rich autocracy.

<details>
<summary>Solutions</summary>

**P1** *(Formal (a)–(b) · Exegetical (c).)*

(a) Oil revenue is $0.6 \times 20 = 12$ per head in both.

| | Jastovan | Kirrendal |
|---|---|---|
| Abundance | $20$ | $20$ |
| GDP | $20 + 80 = 100$ | $20 + 20 = 40$ |
| Dependence | $20/100 = 0.20$ | $20/40 = 0.50$ |
| Tax revenue | $0.3 \times 80 = 24$ | $0.1 \times 20 = 2$ |
| Fiscal reliance | $12/36 = 1/3$ | $12/14 = 6/7 \approx 0.857$ |

(b) Non-oil GDP is now 10, GDP is 30 and taxes are 1. Dependence is $20/30 = 2/3$ and reliance is $12/13 \approx 0.923$. Both rose with no new oil.

**Must hit, strict (c):**

- Dependence can rise because the non-oil economy shrinks, so it may be a *result* of the politics or institutions the study wants to explain.
- So ask whether the more dependent countries have more oil, or less of everything else.

**Wrong turns:** Calling the two countries equally oil-dependent because their rents per head are equal. Concluding that dependence is a useless measure: how large rents are next to the rest of the economy is exactly what the lesson's $N$ records, and it matters there.

**Model answer (c):** Dependence rose in Kirrendal because its other industries collapsed, not because it found oil. Bad government can cause such a collapse, so I would ask whether the dependent countries are rich in oil or poor in everything else, since in the second case the arrow may run from politics to dependence. (Brooks and Kurtz, and Menaldo, press versions of this point.)

---

**P2** *(Formal (a)–(b) · Exegetical (c).)*

(a) Total public spending under democracy is $\tau^p$ in every case, since $N = 0.1 < \tau^p$. So $V(y_e, \tau_D, N) = (1 - \tau_D)y_e + \tau^p - (\tau^p)^2/2$, and repression adds $\phi N/s = 0.6 \times 0.1/0.2 = 0.3$ to each elite member's payoff.

| | $\theta = 0.5$ | $\theta = 0.7$ |
|---|---|---|
| $y_e = \theta/0.2$ | $2.5$ | $3.5$ |
| $y_c = (1-\theta)/0.8$ | $0.625$ | $0.375$ |
| $\tau^p = 1 - y_c$ | $0.375$ | $0.625$ |
| $V(y_e, \tau^p, 0)$ | $1.8672$ | $1.7422$ |
| $\kappa^*(0) = 1 - V/y_e$ | $0.2531$ | $0.5022$ |
| $\tau_D$ with rents | $0.275$ | $0.525$ |
| $V(y_e, \tau_D, 0.1)$ | $2.1172$ | $2.0922$ |
| $\kappa^*(0.1) = 1 - (V - 0.3)/y_e$ | $0.2731$ | $0.4879$ |

Check with the slope: $-(1 - 0.6/0.5) = +0.2$ and $-(1 - 0.6/0.7) \approx -0.143$, each times $0.1$. Rents raise the threshold where $\phi > \theta$ and lower it where $\theta > \phi$.

(b) Without rents $0.495 < 0.5022$: they **repress**. With rents $0.495 > 0.4879$: they **grant democracy**.

**Must hit, strict (c):**

- The same rent moves the two thresholds in opposite directions, so the average is close to zero (here $+0.003$).
- A near-zero average is not evidence that rents do nothing: each country's effect is real.
- What the average hides is the condition: private inequality against the elite's capture share.

**Wrong turns:** Saying that *low* inequality favours the democratic effect, which is the reverse of the model and of Dunning. Reading (b) as "oil brings democracy": the unequal country starts with the *higher* threshold, and still has it after the rents. Forgetting to replace part of the tax with the rent, so that spending rises to $\tau^p + N$.

**Model answer (c):** The thresholds move by $+0.020$ and $-0.014$, so the average is about $+0.003$, which looks like no effect. Both effects are real; they cancel. The average hides the condition that sets the sign: whether the elite's share of private income exceeds the share of rents they would capture. It would also change with the mix of countries in the sample.

*A detail for the curious:* over real countries, Dunning's own estimate of the average is not zero but authoritarian.

---

**P3** *(Exegetical, strict.)*

**Must hit, strict:**

- (a) *Compared:* each country with itself, over long historical series, as its reliance on resource revenue changed. *Found:* greater reliance is not associated with authoritarianism, and many specifications suggest a blessing.
- (a) *Misstated:* the op-ed turns a comparison within countries into one between oil-rich countries and "anyone else", and turns "we find no association" into "proved".
- (b) Botswana's diamonds are outside Ross's 2015 claims, which are about petroleum. They are inside his 2001 association, which covers other minerals, but there it is one case against an average, and one Ross himself noted.
- (c) Wright, Frantz and Geddes: oil prolongs autocracies by lowering the risk of ouster by *rival autocrats*. An oil-rich autocracy should last longer than it otherwise would, whatever happens to its chance of becoming a democracy. Ross's 2015 reading, that petroleum makes authoritarian regimes more durable, earns the mark too.

**Credit, not required:** Botswana was picked because it turned out well, which is [selection on the dependent variable](../../comparative-politics/reference.md#selection-on-the-dependent-variable). Andersen and Ross's finding of a curse since about 1980 in the same data.

**Wrong turns:** Any verdict that the curse is real or a myth: the question is what each source can support. "Haber and Menaldo showed that oil causes democracy." Answering (c) with Liou and Musgrave, whose finding is about democratization.

**Model answer:** (a) Haber and Menaldo compared each country with itself over long histories, not oil-rich countries with others. They found that greater reliance on resource revenue is not associated with authoritarianism, and many specifications suggest a blessing. That is a failure to find a curse, not a proof that none exists. (b) Diamonds are not petroleum, so Botswana cannot touch Ross's 2015 claims. It does bear on his 2001 association, which includes minerals, but as one exception to an average, and he mentioned it himself. (c) Wright, Frantz and Geddes find that oil prolongs autocracies by making ouster by rival autocrats less likely. So an oil-rich autocracy should outlast an otherwise similar one, even if both are equally likely to democratize.

</details>

## Flashback

**From Lesson [5.2](05-02-clientelism-and-vote-buying.md) (Clientelism and vote-buying):** *(Formal (a) · Exegetical (b).)* In invented Ravelmoor a machine pays a voter $b = 9$ before every election, forever. Voting for it costs her $c = 3$; she discounts elections at $\delta = 0.75$. It detects a defection with probability $\pi = 0.4$ and then never pays her again; an undetected defector is treated as loyal. Now a rival machine opens. At every later election it gives a voter the first has dropped a deal worth a net 4 to her.

(a) Before and after the rival opens, find the smallest $\pi$ that keeps her loyal. Is she? What benefit would now hold her?

(b) The machine starts paying strong supporters instead. An aide objects: "They are ours already, and the ballot is secret." In 70 words or fewer: how does Nichter's account answer each point, and what fact about the recipients would support the aide?

<details>
<summary>Solution</summary>

(a) Loyalty is worth $6/0.25 = 24$. A defection saves her 3 now. With probability $\pi$ it swaps the 24, from the next election, for what a dropped voter gets.

- *Before:* a dropped voter gets 0. She is loyal if and only if $3 \le 0.75\pi(24) = 18\pi$, so $\pi^* = 1/6$. At $0.4$ she is loyal.
- *After:* a dropped voter gets $4/0.25 = 16$, so being caught costs only 8. Now $3 \le 0.75\pi(8) = 6\pi$, so $\pi^* = 1/2$. At $0.4$ she defects. Check: one defection is worth $9 + 0.75(0.6 \times 24 + 0.4 \times 16) = 24.6 > 24$.
- *Benefit:* $3 \le 0.75(0.4)\dfrac{(b-3)-4}{0.25} = 1.2(b-7)$, so $b \ge 9.5$. The [price of a vote](../reference.md#price-of-a-vote) was $5.5$; it has risen by exactly the rival's 4.

**Must hit, strict (a):**

- $1/6$, loyal; $1/2$, not loyal; $9.5$. The rival changes what a *caught* voter gets, and nothing else.

**Must hit, strict (b):**

- "Ours already": a supporter who stays at home casts no vote. The benefit buys her turnout, not a switch ([turnout-buying](../reference.md#vote-buying-and-turnout-buying)).

- "Secret": the machine needs to see only *whether* she voted, which a secret ballot does not hide.

- The aide is right about recipients who would have turned out unpaid.

**Wrong turns:** in (a), taking the 4 off this election's benefit: the rival pays only from the next one. In (b), citing Nichter as showing that votes are never bought: the article says the two strategies coexist.

**Model answer (b):** Supporters are worth nothing at home. The benefit pays them to turn up, not to change their minds. Nor does secrecy matter: the ballot hides how someone voted, not whether, and an agent at the door can see that. The aide would have a point if the people being paid were habitual voters, who would have come anyway. Then the money buys nothing.

</details>

## Connections

- **Backward:** [5.3](05-03-resource-rents-and-the-rentier-state.md) supplies the mechanisms, and [2.1](02-01-the-elite-the-citizens-and-the-revolution-constraint.md)–[2.3](02-03-repression-concession-democracy-the-inverted-u.md) the elite who weigh the vote against the army. As in [1.4](01-04-colonial-origins-and-the-argument-about-it.md), the fight is over what a comparison can carry.
- **Forward:** [5.5](05-05-aid-as-unearned-revenue.md) asks whether aid is oil by another name, and [5.6](05-06-the-aid-effectiveness-dispute.md) replays this lesson's quarrel over designs for aid and growth. [6.1](06-01-colonial-legacies-what-a-boundary-estimate-identifies.md) compares places a few miles apart instead of countries. Which premise each side of the Ross and Haber–Menaldo exchange denies is left for Boss problem 5(e) in the [syllabus](../syllabus.md).
- **Sideways:** the designs are taught in [`econometrics` 4.1](../../econometrics/lessons/04-01-panel-data-fixed-effects.md), [4.2](../../econometrics/lessons/04-02-first-differencing-random-effects.md) and [4.6](../../econometrics/lessons/04-06-synthetic-control.md), and [`comparative-politics` 1.2](../../comparative-politics/lessons/01-02-case-selection-and-its-traps.md) says why neither Venezuela nor Saudi Arabia could settle this alone. [`comparative-politics` 4.1](../../comparative-politics/lessons/04-01-modernization-theory.md)'s dispute over income and democracy has the same shape: a cross-country pattern, and a quarrel about what happens within each country.
