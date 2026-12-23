# Institutions & Development · Lesson 3.5: Co-optation and the ruler's sensors: legislatures, media and protest

> ⏱ ~15 min · Module 3: The logic of political survival · Builds on: [3.2](03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md), [3.3](03-03-repression-loyalty-and-the-information-problem.md), [3.4](03-04-elections-and-manipulation-under-autocracy.md), [`comparative-politics` 3.7](../../comparative-politics/lessons/03-07-how-dictators-survive-parties-legislatures-and-elections.md), [`political-economy` 4.4](../../political-economy/lessons/04-04-regulatory-capture.md) · Unlocks: [5.3](05-03-resource-rents-and-the-rentier-state.md)

## Why this matters

Picture a ruler reading two accounts of the same flood. The governor's report says the levees held. A provincial newspaper says the governor sold the cement. The ruler could close the paper tonight, and every other governor would be grateful. He would also never again learn who sold the cement. This lesson asks why a ruler who could ban every forum keeps some, and computes how open he keeps one.

## The idea

[3.3](03-03-repression-loyalty-and-the-information-problem.md) priced what repression destroys: information ([lost value of information](../reference.md#lost-value-of-information)). So a ruler may keep certain forums open on purpose. Of his two instruments of control, [repression and co-optation](../../comparative-politics/reference.md#repression-and-co-optation), some of these forums serve the second, and all of them work as [sensors](../reference.md#rulers-sensors): each tells him something others would rather hide. Each also lets his opponents find one another.

| Forum | What it shows the ruler | What it risks |
|---|---|---|
| Legislature | the price at which outsiders will co-operate | an organized opposition |
| Press | what his officials are hiding | a public that can coordinate |
| Permitted protest | who is angry, and at which local official | escalation |
| Elections ([3.4](03-04-elections-and-manipulation-under-autocracy.md)) | which local agents deliver, where support is thin | a result he cannot control |

So the question is how much to open, not only whether. We solve that for the press, then turn to the evidence. [`comparative-politics` 3.7](../../comparative-politics/lessons/03-07-how-dictators-survive-parties-legislatures-and-elections.md) already argues that legislatures co-opt; this lesson adds what makes a ruler choose them.

## The model

This is the lesson's own teaching version of a logic from Georgy Egorov, Sergei Guriev and Konstantin Sonin ("Why Resource-poor Dictators Allow Freer Media: A Theory and Evidence from Panel Data", *American Political Science Review*, 2009), with a dial for social tension suggested by Peter Lorentzen ("China's Strategic Censorship", *American Journal of Political Science*, 2014). It is neither paper's model. The press here is the ruler's [monitor of his own bureaucrats](../reference.md#media-as-monitor), not the voters' watchdog that an elected government buys off in [`political-economy` 4.4](../../political-economy/lessons/04-04-regulatory-capture.md) ([media capture](../../political-economy/reference.md#media-capture)).

**Players and timing.** One ruler chooses media freedom $m \in [0, 1]$, from full censorship ($m = 0$) to a free press ($m = 1$). Then bureaucrats produce, the press reports, and the ruler survives or falls. Only the ruler makes a choice.

**Payoffs.** Unwatched bureaucrats produce $A > 0$ for him. A press of freedom $m$ raises that to $A(1 + \gamma m)$, where $\gamma > 0$ is how much monitoring improves government. [Resource rents](../../comparative-politics/reference.md#rentier-state) $Q \ge 0$ arrive whatever the bureaucrats do. But a freer press also helps people coordinate, so he survives with probability $1 - hm$, where $h \in (0, 1)$ is social tension. If he falls he gets nothing. So he maximizes ([press-freedom model](../reference.md#press-freedom-model))

$$U(m) = (1 - hm)\,\bigl(Q + A(1 + \gamma m)\bigr).$$

**Solution.** Differentiate:

$$U'(m) = \underbrace{A\gamma(1 - hm)}_{\text{better government}} - \underbrace{h\bigl(Q + A(1 + \gamma m)\bigr)}_{\text{risk to everything he has}}.$$

The first term is extra output, enjoyed only if he survives. The second is the extra chance of falling times all he would lose. Since $U'' = -2hA\gamma < 0$, the root of $U'(m) = 0$ is the maximum if it lies in $[0,1]$; otherwise the nearer end is.

**Result.** [Optimal media freedom](../reference.md#optimal-media-freedom) is

$$m^* = \frac{1}{2h} - \frac{Q + A}{2A\gamma}$$

when this lies in $[0, 1]$; it is 0 when the formula is negative and 1 when it exceeds 1. He censors fully exactly when $U'(0) \le 0$, that is, when $Q \ge A\left(\frac{\gamma}{h} - 1\right)$.

*In words:* he frees the press until the last bit of better government it buys is worth exactly the survival risk it adds; with enough rents, even the first bit is not worth it.

**Comparative statics.** The main one is

$$\frac{\partial m^*}{\partial Q} = -\frac{1}{2A\gamma} < 0.$$

Look at where $Q$ sits in $U'$: only in the risk term. Rents do not make the press a worse monitor. They add to what he stakes on every unit of risk, so the same improvement in government becomes a smaller part of what he has. In that sense rents make censorship cheap. The sign is Egorov, Guriev and Sonin's ([resource-poor dictators](../reference.md#resource-poor-dictators)): in their account free media let a dictator give bureaucrats incentives, which matter less to him where resources are abundant. Two more signs: tension closes the press ($\partial m^*/\partial h = -1/(2h^2) < 0$, the [tension dial](../reference.md#tension-dial)), and a press that monitors better is given more room ($\partial m^*/\partial \gamma > 0$).

**Where the model runs out.** The assumption doing the work is that $Q$ and $h$ are fixed from outside. In fact rents are fought over ([5.3](05-03-resource-rents-and-the-rentier-state.md)), and tension can respond to what the press prints. The ruler can also lower $h$ directly: [selective censorship](../reference.md#selective-censorship), deleting calls to assemble but not complaints, cuts the risk without closing the sensor. And the bureaucrats choose nothing here: the incentives at the heart of Egorov, Guriev and Sonin's theory are squeezed into the single number $\gamma$. They report evidence for the sign (below); Example 2 shows what a comparison must hold fixed to see it.

## The argument

For legislatures the claim is about survival. Jennifer Gandhi (*Political Institutions under Dictatorship*, 2008) argues against dismissing them as [window dressing](../../comparative-politics/reference.md#institutions-as-window-dressing). Reconstructed from her work and her articles with Adam Przeworski:

**P1.** A dictator may need outsiders' co-operation to generate rents, and may face a threat of rebellion. *[theoretical]* *In words:* some people he does not control can either help him or hurt him.

**P2.** He can answer with shares of the rents or with policy concessions, and concessions need a legislature and parties. *[theoretical]* *In words:* money can be handed over in private; a deal over policy needs a table.

**P3.** Rulers with partisan legislatures stay in power longer. *[empirical]* *In words:* the table and the long reign go together.

**P4.** That is not merely because rulers already likely to last are the ones who set up legislatures. *[identifying]* *In words:* the table is not just a trophy of the strong.

**∴ C.** [Partisan legislatures lengthen tenure](../reference.md#partisan-legislatures-and-tenure), by giving the potential opposition a stake in the ruler's survival.

The window-dressing rival can grant P1 to P3. It denies P4: strength produces both the legislature and the long reign. Milan Svolik sorts the pieces differently: he treats the [regime party](../../comparative-politics/reference.md#regime-party) as an instrument of co-optation *and control* (*The Politics of Authoritarian Rule*, 2012, ch. 6).

## The evidence

**Legislatures: when are they chosen?** Gandhi and Przeworski ("Cooperation, Cooptation, and Rebellion under Dictatorships", *Economics and Politics*, 2006) derive two signs ([concessions versus rents](../reference.md#concessions-versus-rents)). A ruler who needs *more co-operation* makes more concessions and shares fewer rents. A ruler facing a *greater threat of rebellion* makes more concessions and also shares more rents. They test this on the dictatorships of 1946 to 1996. The step from theory to data is P2, which they state as an assumption: a legislature is evidence of concessions only if concessions require one.

**Legislatures: do they prolong rule?** Their second paper ("Authoritarian Institutions and the Survival of Autocrats", *Comparative Political Studies*, 2007) compares the tenures of all authoritarian rulers in power in those years, and reports that these institutions lengthen them. The identifying assumption is P4, and [`empirical-political-economy` 1.2](../../empirical-political-economy/lessons/01-02-why-political-treatments-are-never-assigned.md) says where it is exposed: the ruler chose his own treatment, knowing how secure he was.

**The press.** Egorov, Guriev and Sonin use panel data and control for [country fixed effects](../../econometrics/reference.md#unit-fixed-effect), so each country is compared with itself over time. The assumption is that nothing else that moves press freedom, beyond the controls they include, moves with oil wealth. They find media less free in oil-rich economies, especially in non-democracies.

**Permitted protest.** Lorentzen ("Regularizing Rioting: Permitting Public Protest in an Authoritarian Regime", *Quarterly Journal of Political Science*, 2013) argues that a regime without competitive elections or a free press can tolerate small, narrowly economic protests to learn which groups are discontented and how local officials behave ([regularized protest](../reference.md#regularized-protest)). Protest should then be most frequent where discontent is neither too high nor too low, so more protest need not mean a weaker regime. The support is a formal model and a close study of one country, China, not a comparison across regimes. His 2014 article makes the parallel case for investigative reporting on lower-level officials, in amounts that vary with social tension; more information it cannot control, as from the Internet, may lead a regime to allow the media less.

**The crux.** P4: whether a legislature lengthens a ruler's tenure, or is set up by rulers who would have lasted anyway.

**What would move it.** Legislatures opened or closed for reasons unrelated to the ruler's strength. If rulers given one that way lasted no longer than comparable rulers without, the co-optation account would be embarrassed; if they lasted longer, the rival would be. Co-optation's defenders can point to timing: in Gandhi and Przeworski's account, rulers turn to these institutions when they need help or fear revolt. Sceptics such as Thomas Pepinsky (2014) reply that such institutions may only reflect deeper political and economic relations.

## Picture

![Chosen media freedom against resource rents. At low tension a line falls from 0.5 at zero rents to zero at rents of 25; Carrivend and Ebbensk sit on it at rents 0 and 15. At high tension a dashed line lies at zero throughout. Arrows take Ebbensk up the line to rents 5, then down to zero.](assets/03-05-fig1.svg)

*Rents move a ruler along the line; tension moves the line itself. Ebbensk's two arrows are Example 2.*

## Worked examples

**Example 1 (clean): two invented rulers, one difference.** In Carrivend and Ebbensk $A = 100$, $\gamma = 0.25$ and $h = 0.2$. Then

$$m^* = \frac{1}{0.4} - \frac{Q + 100}{50} = 0.5 - \frac{Q}{50}.$$

- **Carrivend** has no oil: $Q = 0$, so $m^* = 0.5$. He survives with probability $0.9$ and then has $100 \times 1.125 = 112.5$, so $U = 101.25$, against 100 under full censorship.
- **Ebbensk** has rents $Q = 15$, so $m^* = 0.2$. Then $U = 0.96 \times (15 + 105) = 115.2$, against 115 under full censorship.

Full censorship begins at $Q = 100\left(\frac{0.25}{0.2} - 1\right) = 25$. Ebbensk's ruler censors more only because the same gain in output is set against a larger stake.

**Example 2 (hard): two channels, one observation.** Ebbensk's rents now fall from 15 to 5, and in the slump tension rises from $h = 0.2$ to $0.25$. The formula gives

$$\frac{1}{0.5} - \frac{105}{50} = -0.1,$$

so $m^* = 0$. (Check: $U'(0) = 25 - 0.25 \times 105 = -1.25 < 0$.) The ruler shuts the press. Take the [two channels](../reference.md#two-channels-one-observation) apart:

- *Rents alone* ($Q = 5$, $h = 0.2$): $m^*$ would have *risen* from 0.2 to 0.4.
- *Tension alone* ($Q = 15$, $h = 0.25$): the formula gives $-0.3$, so $m^* = 0$. With $h = \gamma$ the censorship threshold is $Q = 0$, so no level of rents makes any freedom pay.

An observer sees rents fall and the press close, the opposite of the model's sign for rents, although the rent effect is at work throughout. Comparing Ebbensk with itself does not help: fixed effects remove what is constant within a country, and this tension is not. It is an [omitted variable](../../econometrics/reference.md#omitted-variable-bias). **Where it stops:** rents and press freedom alone cannot say which channel moved. You would need a measure of tension, or a change in rents that left tension alone.

## Watch out

- **You might think** oil makes a ruler dislike the press more, but actually his tastes never change in the model. Rents raise what he stakes on the risk the press brings.
- **You might think** more protest shows a regime losing control, but actually on Lorentzen's account some is permitted because it informs the ruler. The count alone cannot tell you which.
- **You might think** a legislature that never defeats the ruler does nothing, but actually the co-optation claim is that it organizes concessions, not that it checks him.
- **You might think** country fixed effects hold everything about a country constant, but actually they remove only what does not change.

## One-liner

> A ruler keeps a forum open until the last thing it teaches him, or buys him, is worth the risk that his opponents use it too, and the more he has to lose, the sooner he stops.

## Problems

**P1 (🟢)** *(Formal.)* Years later, oil has been found in invented Carrivend and its bureaucracy has changed: $A = 80$, $\gamma = 0.4$, $h = 0.25$ and $Q = 16$. Using the lesson's model, find the ruler's media freedom $m^*$, his expected payoff $U(m^*)$, and the level of rents from which he censors fully.

**P2 (🟡)** *(Formal (a) · Exegetical (b).)* In P1's Carrivend, social tension rises to $h = 0.3$; everything else is unchanged.

(a) Find the new $m^*$ and the new full-censorship level of rents.

(b) In 80 words or fewer: what does Lorentzen (2014) say a regime may permit, about whom, and what makes it permit more or less? Which parameter of the model plays that role, and does your answer to (a) move the way his argument says?

**P3 (🔴)** *(Exegetical.)* An **invented** country report by the invented analyst Vosselk says of Ebbensk: "This year the ruler raised the opposition's seats in the legislature from 12 to 30 of 100 and gave the chamber a vote on the budget. He also cut the patronage fund from 8 to 5 percent of the budget. The regime fears revolt and is losing control."

In 150 words or fewer in all:

(a) By the comparative statics of Gandhi and Przeworski (2006), which single change in the ruler's situation fits both moves, and which single change does the report assume? What would that assumed change predict for the patronage fund?

(b) What would the report need to show to support its reading? And what must anyone who infers a regime's prospects from its legislature assume about why the legislature was given its powers?

<details>
<summary>Solutions</summary>

**P1** *(Formal, strict.)*

Setup: the ruler maximizes $U(m) = (1 - 0.25m)\,(16 + 80(1 + 0.4m)) = (1 - 0.25m)(96 + 32m)$ on $[0, 1]$.

First-order condition: $U'(m) = 32(1 - 0.25m) - 0.25(96 + 32m) = 8 - 16m = 0$, so $m^* = 0.5$. The formula agrees: $\frac{1}{0.5} - \frac{96}{64} = 2 - 1.5 = 0.5$. Since $U'' = -16 < 0$ and $0.5$ lies in $[0, 1]$, it is the maximum.

Payoff: $U(0.5) = 0.875 \times 112 = 98$. (Full censorship would give 96.)

Full censorship: $Q \ge A\left(\frac{\gamma}{h} - 1\right) = 80(1.6 - 1) = 48$.

**Must hit, strict:**

- $m^* = 0.5$, from the first-order condition or the formula, with a check that it lies in $[0, 1]$.

- $U(m^*) = 98$.

- Full censorship from $Q = 48$, found from $U'(0) \le 0$ or by setting $m^* = 0$.

**Wrong turns:** leaving $Q$ out of the risk term, as if he staked only the bureaucrats' output (that gives $m^* = 0.75$). Multiplying $Q$ by $1 + \gamma m$: rents do not depend on the bureaucrats.

---

**P2** *(Formal (a) · Exegetical (b))*

(a) $m^* = \frac{1}{0.6} - \frac{96}{64} = \frac{5}{3} - \frac{3}{2} = \frac{1}{6} \approx 0.17$, down by $\frac13$ from $\frac12$, so it loses two thirds of its value. Full censorship now starts at $Q = 80\left(\frac{0.4}{0.3} - 1\right) = \frac{80}{3} \approx 26.7$, down from 48.

**Must hit, strict (a):**

- $m^* = 1/6$ and the threshold $80/3$.

**Must hit, strict (b):**

- He says a regime may permit investigative reporting on *lower-level* officials, not on the leadership.

- It adjusts the amount to the level of social tension.

- The parameter is $h$, and (a) moves his way: more tension, less reporting.

**Wrong turns:** in (a), using the slope $-1/(2h^2)$ at $h = 0.25$, which is $-8$, for the whole move of $0.05$: that predicts a fall of $0.4$, not $1/3$, because the curve is not a straight line. In (b), saying he finds that such regimes ban all criticism.

**Model answer (b):** Lorentzen says a regime may permit investigative reporting on lower-level officials, because it improves government, while limiting how much is allowed according to social tension, because widespread discontent brought into the open could help people rise together. In the model that is $h$, the rate at which a freer press adds to the risk of falling. Raising $h$ from 0.25 to 0.3 cuts $m^*$ from one half to one sixth, which is the direction he describes.

---

**P3** *(Exegetical, strict)*

**Must hit, strict (a):**

- A greater *need for co-operation* fits both moves: more policy concessions (seats, a budget vote) and fewer rents shared (a smaller patronage fund).

- The report assumes a greater *threat of rebellion*.

- A greater threat alone predicts more concessions *and* more rents shared, so the patronage fund should have grown. The cut counts against the report's reading.

**Must hit, strict (b):**

- What it would need: patronage or other spoils rising with the concessions, or direct evidence of a growing threat (strikes, defections, organized unrest).

- The assumption about why: that the powers were not given because the ruler was already strong (or already weak) for other reasons. Otherwise the legislature is a symptom of his position, not evidence about its effect.

**Accept:** the point that both changes at once could also produce these numbers, if the need for co-operation cuts spoils by more than the threat raises them. The numbers rule out the threat as the *only* change, not as one of two.

**Wrong turns:** reading any concession as a sign of fear, since both changes raise concessions and only the spoils tell them apart. Concluding that the regime is secure: the figures do not show that either.

**Model answer:** (a) More seats and a budget vote are concessions; a smaller patronage fund means fewer rents shared. In Gandhi and Przeworski's account that pair fits a ruler who needs more co-operation. The report assumes a greater threat of rebellion, which would raise concessions and spoils together, so the fund should have grown. (b) The report would need spoils rising alongside the seats, or direct evidence of a threat, such as spreading strikes or defections. And to read the regime's future off its legislature, in either direction, one must assume the chamber was not empowered because the ruler was already strong or already failing for other reasons. If it was, it reflects his position and tells us nothing about what the legislature does to it.

</details>

## Flashback

**From Lesson [3.3](03-03-repression-loyalty-and-the-information-problem.md) (Repression, loyalty and the information problem):** *(Formal (a) · Exegetical (b).)* In invented Calvenor a share $a = 0.3$ of groups is irreconcilable, $b = 0.25$ is buyable at price $t$, and the rest are content. The ruler stays open and sees every type, or represses at cost $k = 0.03$ and sees none; then he pays whom he likes. Each discontented group he has not appeased rises, costing him 1: for certain if he is open, with probability $1 - e = 0.6$ if he has repressed. His police chief offers informers who would reveal every type even under repression.

(a) Loyalty's price falls from $t = 0.4$ to $t = 0.1$. At each price, show that he represses even without informers, say whom he then pays, and find the most he would pay for the informers.

(b) An invented columnist: "Hard times make every dictator crueller." In Wintrobe's 1990 contrast, which type does this fit, which not, and what does each want? Two sentences.

<details>
<summary>Solution</summary>

(a) A blind payment is worth making if and only if $t < b(1-e) = 0.25 \times 0.6 = 0.15$.

| | $t = 0.4$ | $t = 0.1$ |
|---|---|---|
| Open, $a + bt$ | $0.40$ | $0.325$ |
| Blind repression pays | no one | everyone |
| Its cost | $0.03 + 0.18 + 0.15 = 0.36$ | $0.03 + 0.18 + 0.10 = 0.31$ |
| With informers, he pays the buyable | $0.03 + 0.18 + 0.10 = 0.31$ | $0.03 + 0.18 + 0.025 = 0.235$ |
| Most he would pay for them | $0.05$ | $0.075$ |

He represses at both prices ($0.36 < 0.40$ and $0.31 < 0.325$), so the informers are worth $\Lambda$, the [information repression destroys](../reference.md#lost-value-of-information). Cheaper loyalty makes them worth *more* here: at $0.4$ they find him groups worth paying; at $0.1$ they save him from paying the 75 percent of groups on whom money is wasted.

**Must hit, strict (a):**

- No one, then everyone; $0.05$, then $0.075$, measured against blind repression, his best choice without informers.

**Must hit, strict (b):**

- It fits the [tin-pot](../reference.md#tinpot-and-totalitarian), who wants only to minimize the cost of staying in power: when the economy declines he represses more.

- It does not fit the totalitarian, who maximizes power over the population: he represses less.

**Wrong turns:** in (a), measuring the informers against openness ($0.09$ at both prices): without them he would repress, not open up. In (b), citing (a) as Wintrobe's result: the model is 3.3's own.

**Model answer (b):** It fits the tin-pot, who wants to hold office as cheaply as he can so as to enjoy it, and who represses more when the economy declines. It does not fit the totalitarian, who wants as much power over the population as possible and who represses less.

</details>

## Connections

- **Backward:** [3.3](03-03-repression-loyalty-and-the-information-problem.md) priced the information repression destroys; here the ruler buys some of it back at a risk. [3.4](03-04-elections-and-manipulation-under-autocracy.md) made the election a message to insiders; here it is one sensor among four. [3.2](03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md) was about the ruler's allies; co-optation is aimed at outsiders.
- **Forward:** [5.3](05-03-resource-rents-and-the-rentier-state.md) makes the rents $Q$ the centre of the story, and [5.4](05-04-the-resource-curse-dispute.md) argues over what within-country comparisons of oil and politics can show.
- **Sideways:** the press as a monitor of hidden action is the principal's problem in [`grad-micro` 5.4](../../grad-micro/lessons/05-04-moral-hazard-principal-agent.md), except that the signal is public and can bring the principal down. Fixed effects are [`econometrics` 4.1](../../econometrics/lessons/04-01-panel-data-fixed-effects.md)'s. Co-optation described, with its window-dressing rival, is [`comparative-politics` 3.7](../../comparative-politics/lessons/03-07-how-dictators-survive-parties-legislatures-and-elections.md)'s; whether institutions cause durability is a selection question that [`empirical-political-economy` 1.2](../../empirical-political-economy/lessons/01-02-why-political-treatments-are-never-assigned.md) sets out without an estimate.
