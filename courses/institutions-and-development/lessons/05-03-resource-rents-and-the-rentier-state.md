# Institutions & Development · Lesson 5.3: Resource rents and the rentier state

> ⏱ ~15 min · Module 5: Corruption, clientelism and unearned revenue · Builds on: [4.5](04-05-taxation-and-the-fiscal-contract.md), [3.1](03-01-selectorate-theory.md), [1.3](01-03-the-commitment-problem.md), [`comparative-politics` 2.4](../../comparative-politics/lessons/02-04-weak-fragile-and-failed-states.md), [`comparative-politics` 4.2](../../comparative-politics/lessons/04-02-modernizations-hard-cases-india-singapore-and-the-gulf.md), [`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md), [`political-philosophy` 6.1](../../political-philosophy/lessons/06-01-global-justice-cosmopolitans-and-statists.md) · Unlocks: [5.4](05-04-the-resource-curse-dispute.md), [5.5](05-05-aid-as-unearned-revenue.md)

## Why this matters

Every spring the treasurer of Fothergale, an invented country, tours the provinces to bargain. The merchants will declare what they earn if they may see the accounts and have a say in the road budget. Then a survey ship finds gas offshore. The next spring no treasurer comes. Nobody has been arrested or bribed; the ruler simply does not need the merchants any more. How much gas does that take? And what else changes when the treasury becomes worth fighting over?

## The idea

[4.5](04-05-taxation-and-the-fiscal-contract.md) ended on a [fiscal contract](../reference.md#fiscal-contract): taxpayers pay, and get a service or a say in return. Remove the ruler's need for their money and there is nothing to trade. The result is the [rentier state](../reference.md#rentier-state), which [`comparative-politics` 2.4](../../comparative-politics/lessons/02-04-weak-fragile-and-failed-states.md) named, with a rule this lesson turns into a model: rents alone do not make one; rents *in place of* taxes do. (Early statements are Hossein Mahdavy's 1970 essay on Iran, usually credited with the term's present sense, and *The Rentier State*, edited by Hazem Beblawi and Giacomo Luciani, 1987. Before that a "rentier state" was one that lent abroad.)

Michael Ross ("Does Oil Hinder Democracy?", *World Politics*, 2001) sorts the ways oil might hold democracy back into three effects, described in [`comparative-politics` 4.2](../../comparative-politics/lessons/04-02-modernizations-hard-cases-india-singapore-and-the-gulf.md):

- the [rentier effect](../reference.md#rentier-effect): oil money relieves the pressure for accountability, through low taxes (his "taxation effect"), patronage (the "spending effect") and the discouragement of independent groups ("group formation");
- the [repression effect](../reference.md#repression-effect): oil money pays for internal security;
- the [modernization effect](../reference.md#modernization-effect): growth led by oil does not bring the schooling and specialized work that modernization theory ties to democracy. This one runs through society, not the state, and stays in words here.

The first model below is the taxation effect. The second is a different channel: rents raise the value of holding power, for the ruler and for anyone who would replace him.

## The model

**Model 1, the rentier bargain. Players and timing.** A ruler receives resource revenue $N \ge 0$ from sales abroad, an amount he cannot change. He then chooses taxes $T \ge 0$. Taxpayers comply only in exchange for concessions (4.5's [quasi-voluntary compliance](../reference.md#quasi-voluntary-compliance)): accounts opened, offices shared, policies changed. Each unit of tax costs him $k > 0$ in concessions.

**Payoffs.** $u(T) = \ln(N + T) - kT$. The logarithm says that another unit of revenue matters less the more he has.

**Solution.** One more unit of tax is worth $1/(N+T)$ and costs $k$. He raises $T$ until the two are equal, at $N + T = 1/k$. The payoff is concave, so this is the maximum, unless it asks for a negative tax; then he stops at zero.

**Result 1 (the [rentier bargain](../reference.md#rentier-bargain)).**

$$T^* = \max\left\{0,\ \frac{1}{k} - N\right\}, \qquad \text{concessions} = kT^* = \max\{0,\ 1 - kN\}.$$

*In words:* while the ruler taxes at all, each unit of rent replaces a unit of tax, and the concessions that went with it; once rents reach the [rentier threshold](../reference.md#rentier-threshold) $1/k$, he neither taxes nor concedes.

**Comparative statics.**

- *More rent.* Below the threshold $dT^*/dN = -1$: [rents in place of taxes](../reference.md#rents-in-place-of-taxes), exactly. Total revenue stays at $1/k$. His payoff still rises, by $k$ per unit of rent, which is the price of the concession he no longer makes. Only above the threshold does he get richer.
- *Dearer taxpayers.* A higher $k$ lowers the threshold. The more a citizenry asks for each unit of tax, the smaller the find that lets the ruler do without it.

Ross's repression effect needs no new model. In [2.3](02-03-repression-concession-democracy-the-inverted-u.md) the elite repress when the cost of repression falls below a [threshold](../reference.md#repression-threshold), and rents that pay the army lower that cost. (What rents do to the other side of the comparison, the price of conceding, is taken up in [5.4](05-04-the-resource-curse-dispute.md).)

**Model 2, [rents as a prize](../reference.md#rents-as-a-prize). Players and timing.** An incumbent $I$ and a challenger $C$ contest office. At the same time, each spends $x_i \ge 0$, lost whatever happens, and wins with probability $x_i/(x_I + x_C)$: [`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md)'s [contest success function](../../political-economy/reference.md#contest-success-function). Everything is common knowledge.

**Payoffs.** Office is worth $V_i = B_i + qN$. Here $B_i$ is its value to side $i$ without rents, with $B_I > B_C > 0$, and $q \in [0,1]$ is the [appropriable share](../reference.md#appropriable-share), the part of the rents the winner can take. Each side maximizes its winning probability times $V_i$, minus $x_i$. (The letters are local: $S$ below is spending, not [3.1](03-01-selectorate-theory.md)'s selectorate, and $q$ is not [5.1](05-01-corruption-as-an-equilibrium.md)'s quantity.)

**Result 2 (the [scramble for rents](../reference.md#scramble-for-rents)).** By the sibling's formula for [asymmetric contests](../../political-economy/reference.md#asymmetric-contests), total spending $S$ and the incumbent's chance $p_I$ are

$$S = \frac{V_I V_C}{V_I + V_C}, \qquad p_I = \frac{V_I}{V_I + V_C}, \qquad x_I = p_I S .$$

*In words:* rents raise the prize for both sides, so both spend more to win it; and since the same rent is a bigger proportional gain to the side that valued office less, the incumbent's edge shrinks.

**Comparative statics.**

- $S$ rises with $N$ and with $q$. Each extra unit of appropriable rent adds $p_I^2 + (1-p_I)^2$ to spending, which is never less than one half: at least half of any growth in the prize goes into fighting for it.
- $p_I$ falls toward $1/2$ as $qN$ grows.
- A rule that lowers $q$, such as a fund the winner cannot raid, shrinks the scramble.

James Robinson, Ragnar Torvik and Thierry Verdier ("[Political Foundations of the Resource Curse](../reference.md#political-foundations-of-the-curse)", *Journal of Development Economics*, 2006) argue, in a different model, that booms raise the value of being in power and so worsen misallocation in the rest of the economy, and that good institutions blunt this. A usurper can collect the prize only because buyers will pay whoever holds power, which Thomas Pogge calls the [international resource privilege](../../political-philosophy/reference.md#resource-and-borrowing-privileges); whether it is just is [`political-philosophy` 6.1](../../political-philosophy/lessons/06-01-global-justice-cosmopolitans-and-statists.md)'s question.

**Where the model runs out.** Model 1's ruler chooses taxes and concessions afresh, as if none had ever been granted. But if some concessions are hard to take back, as [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md) argued of the [franchise](../reference.md#franchise-as-commitment), a parliament older than the oil can outlast it. Norway adopted its constitution in 1814 and found the Ekofisk field in 1969, and it still taxes heavily ([`comparative-politics` 2.4](../../comparative-politics/lessons/02-04-weak-fragile-and-failed-states.md)). Its case falls outside the model. The model also assumes that taxpayers do ask for something ($k > 0$). Ross quotes a sceptic, John Waterbury, who saw little evidence that taxation in the Middle East had evoked demands for accountability. And it gives the rents to the ruler: rents paid to private owners are income he would have to tax.

Model 2 makes both sides pay from their own pockets. Let the incumbent fight *with* the rents, as in the repression effect, and he may be entrenched instead of exposed. So theory pulls both ways on whether oil shortens or lengthens a ruler's tenure. Ross found oil exports going with authoritarian rule across 113 states in 1971–97, and called his tests of the three effects "suggestive, not conclusive". Joseph Wright, Erica Frantz and Barbara Geddes (*British Journal of Political Science*, 2015), following autocracies over time, report that oil wealth lowers the risk of ouster by rival autocratic groups and raises military spending. Whether such patterns are oil's doing is the [dispute](../reference.md#resource-curse) in [5.4](05-04-the-resource-curse-dispute.md).

## Picture

![Two panels. Left: taxes fall one for one from 20 to zero as resource rents rise to the rentier threshold at 20, while total revenue stays flat at 20 and only then rises; the region beyond 20 is shaded as the rentier state. Right, two stacked charts: as the appropriable rent rises from 0 to 30, total contest spending rises from 3.75 to 19.69 and the incumbent's chance of winning falls from 0.75 to 0.5625, toward a coin toss.](assets/05-03-fig1.svg)

Left, Fothergale: rents push taxes out before they add a unit to revenue. Right, Grenvald: the prize grows, the fight costs more, and the incumbent's edge shrinks.

## Worked examples

**Example 1 (clean): Fothergale's bargain.** Let $k = 0.05$, so the rentier threshold is $1/k = 20$.

| Rents $N$ | Taxes $T^*$ | Total revenue | Concessions $kT^*$ |
|---|---|---|---|
| 2 (before the find) | 18 | 20 | 0.9 |
| 14 (a modest field) | 6 | 20 | 0.3 |
| 25 (a large field) | 0 | 25 | 0 |

At $N = 14$ the last unit of tax is worth $1/20 = 0.05$, just what it costs. At $N = 25$ even the first unit is worth only $1/25 = 0.04$, less than its price, so he asks for none.

Look at the middle row. The modest field adds nothing to the budget: twelve units of rent replaced twelve of tax, and two-thirds of the concessions left with them. What the ruler gains first is not money but freedom from the taxpayers. A finance ministry that watched only total revenue would report that nothing had happened.

**Example 2 (hard): Grenvald's scramble.** In a second invented country, office without rents is worth $B_I = 15$ to the incumbent and $B_C = 5$ to a challenger.

| Case | $V_I,\ V_C$ | Spending $S$ | Incumbent's chance $p_I$ |
|---|---|---|---|
| No oil | 15, 5 | 3.75 | 0.75 |
| Rents of 30, all appropriable ($q = 1$) | 45, 35 | 19.69 | 0.5625 |
| Rents of 30, a third appropriable ($q = 1/3$) | 25, 15 | 9.375 | 0.625 |

In the second row, $S = 45 \times 35/80 = 19.6875$. Spending has risen by $15.94$, more than half of the new 30. The challenger's expected payoff, $p_C V_C - x_C$, goes from $0.31$ to $6.70$: a contest hardly worth entering has become a career. In the third row a [fund rule](../reference.md#resource-fund-as-commitment) lets whoever wins touch only a third of the rents, and spending falls by more than half.

Here the model stops giving answers. It takes $q$ as given, and a fund lowers $q$ only if it [still binds](../reference.md#constraint-binding-ex-post) the person who wins. A winner able to rewrite the rule values office at $q = 1$; both sides foresee that, and fight as if there were no fund. This is [1.3](01-03-the-commitment-problem.md)'s [commitment problem](../reference.md#commitment-problem), and nothing in the contest says which $q$ a country really has. A dated fact shows how little one year settles. Guyana's Natural Resource Fund withdrew 2,463.0 million US dollars in 2025, against a ceiling of 2,463.9 million (Ministry of Finance, *Mid-Year Report 2026*). The rule held that year. That does not show what it would do to a successor who wanted more.

## Watch out

- **You might think** a country with large resource revenue is a rentier state, but actually the test is whether rents have *replaced* taxes. Below the threshold the ruler still bargains, over less.
- **You might think** a falling tax ratio shows rents driving taxes out. Guyana's fell from 23.2 percent of GDP in 2019 to 9.2 in 2024 while the taxes collected rose from 250.2 to 472.7 billion Guyana dollars (OECD Global Revenue Statistics). GDP simply grew faster: [the ratio is not the take](../reference.md#tax-ratio-versus-tax-take).
- **You might think** "resource rents, percent of GDP" measures $N$. The World Bank's series (latest year 2021) is an [estimate](../reference.md#resource-rents-estimate), price minus unit cost times output, whoever receives it. Nor is it [3.1](03-01-selectorate-theory.md)'s [rent](../reference.md#selectorate-rent) $\rho$, the revenue a leader keeps for herself.
- **You might think** "windfall" already means "curse". The models say whose incentives change, and how; whether countries end up worse governed is a claim about evidence.

## One-liner

> Rents free a ruler from his taxpayers before they make him any richer, and they raise the value of his office to whoever would take it from him.

## Problems

**P1 (🟢)** *(Formal.)* The ruler of a neighbour of Fothergale has $u(T) = \ln(N + T) - 0.04\,T$.

(a) Find taxes, total revenue and concessions at $N = 10$ and at $N = 30$.

(b) At what level of rents does taxation stop?

(c) Rents rise from 10 to 11. By how much do taxes, total revenue and the ruler's payoff change? Say in one sentence what he has gained.

**P2 (🟡)** *(Formal (a)–(b) · Exegetical (c).)* In Grenvald's southern province the governorship is worth $B_I = 12$ to the incumbent and $B_C = 3$ to a challenger, before rents. Rents are $N = 24$.

(a) For $q = 1$ and for $q = 0.5$, find both valuations, total contest spending, each side's spending and $p_I$. By how much does halving $q$ cut the spending?

(b) Set $q = 1$ again. Now the state oil company pays a share $m$ of whatever the incumbent spends on holding office (guards, police, informers), out of money not counted in $N$, so each unit costs him only $1 - m$. The challenger still pays in full. Find $p_I$ as a function of $m$, and the $m$ at which the incumbent is exactly as secure as he was before there were any rents.

(c) In 60 words or fewer: which of Ross's three effects does (b) add to Model 2, and what does it do to that model's prediction about how secure rents leave an incumbent?

**P3 (🔴)** *(Formal (a) · Exegetical (b).)* An invented note by Elsworthy, an adviser to Fothergale's finance ministry:

> "Oil cannot hurt our politics. Every barrel's revenue will go into a sovereign fund, and the budget will spend only the fund's return. The ruler will need his taxpayers as much as he ever did, and there will be nothing for an adventurer to seize."

Take $k = 0.05$, oil revenue of 30 a year and a fund return of 3 a year. Before oil, office was worth $B_I = 10$ to the incumbent and $B_C = 4$ to a challenger.

(a) Find taxes and concessions if the ruler spends all 30, and if he spends only the 3. Then find contest spending and $p_I$ if the rule binds whoever wins (he can take only 3 of the 30), and if the winner can break it.

(b) In 150 words or fewer: which assumption makes the note right, why might it fail, and what evidence about real funds would tell you which case a country is in?

<details>
<summary>Solutions</summary>

**P1** *(Formal, strict on the setup.)*

(a) With $k = 0.04$ the first-order condition $1/(N + T) = 0.04$ gives $N + T = 25$.

At $N = 10$: $T^* = 15$, revenue 25, concessions $0.04 \times 15 = 0.6$.

At $N = 30$: the condition asks for $T = -5$, which is not allowed. The first unit of tax is worth $1/30 \approx 0.033 < 0.04$, so $T^* = 0$, revenue is 30 and concessions are 0.

(b) At $N = 1/k = 25$.

(c) Taxes fall by exactly 1, from 15 to 14. Total revenue does not change: it is 25 before and after. His payoff was $\ln 25 - 0.6$ and is now $\ln 25 - 0.56$, a gain of $0.04 = k$. He has gained no money, only release from the concessions attached to one unit of tax.

**Must hit, strict:**

- The corner at $N = 30$: taxes stop at zero.
- In (c), revenue is unchanged, because the unit of rent displaces a unit of tax.

**Wrong turns:** Adding the extra rent to the budget in (c), as if taxes were fixed: the ruler chooses them again. Reporting $T^* = -5$, or concessions of $1 - kN = -0.2$, at $N = 30$.

---

**P2** *(Formal (a)–(b) · Exegetical (c).)*

(a) At $q = 1$: $V_I = 12 + 24 = 36$ and $V_C = 3 + 24 = 27$. Then

$$S = \frac{36 \times 27}{63} \approx 15.43, \qquad p_I = \frac{36}{63} = \frac{4}{7} \approx 0.571,$$

with $x_I = p_I S \approx 8.82$ and $x_C \approx 6.61$.

At $q = 0.5$: $V_I = 24$ and $V_C = 15$. Then $S = 360/39 \approx 9.23$ and $p_I = 24/39 = 8/13 \approx 0.615$, with $x_I \approx 5.68$ and $x_C \approx 3.55$.

Halving $q$ cuts spending by about $6.20$, or 40 percent.

(b) The incumbent maximizes $36\,p_I - (1-m)x_I$. Dividing by the constant $1 - m$ does not change his best choice, and turns the problem into the standard contest with valuation $36/(1-m)$ and unit cost 1. So

$$p_I = \frac{36/(1-m)}{36/(1-m) + 27} = \frac{36}{36 + 27(1-m)} = \frac{4}{7 - 3m}.$$

Check: $m = 0$ gives $4/7$. Before rents, $p_I = 12/15 = 0.8$. Setting $4/(7 - 3m) = 0.8$ gives $7 - 3m = 5$, so $m = 2/3$. For any larger share he is *safer* than he was before the oil.

**Must hit, strict (a)–(b):**

- Rents are added to *both* valuations, each multiplied by $q$.
- In (b) the subsidy works like a larger valuation for the incumbent alone, and the comparison is with $p_I = 0.8$, not with $4/7$.

**Must hit, strict (c):**

- It is the repression effect: rents paying for the means of holding on.
- It works against Model 2's prediction. With both sides paying their own way, rents cut the incumbent's chance from $0.8$ to $0.571$; past $m = 2/3$ they raise it.

**Wrong turns:** Applying $q$ to $B_i$ as well as to $N$. In (c), naming the rentier effect: nobody is being taxed less or given patronage here. Concluding that oil does entrench rulers: the model says only that the answer turns on who pays for the fight.

**Model answer (c):** The repression effect: oil money pays for keeping power. Model 2 predicted that rents make an incumbent less secure, because the same prize is a proportionally bigger lure to the challenger. That rested on both sides paying their own costs. Once rents cover more than two-thirds of the incumbent's, the prediction reverses.

---

**P3** *(Formal (a) · Exegetical (b).)*

(a) *The bargain.* With $k = 0.05$ the threshold is 20. If all 30 is spent, $30 > 20$, so $T^* = 0$ and concessions are 0. If only 3 is spent, $T^* = 20 - 3 = 17$ and concessions are $0.05 \times 17 = 0.85$.

*The prize.* If the rule binds the winner, he can take 3 ($q = 0.1$), so $V_I = 13$ and $V_C = 7$:

$$S = \frac{13 \times 7}{20} = 4.55, \qquad p_I = \frac{13}{20} = 0.65.$$

If he can break it ($q = 1$), $V_I = 40$ and $V_C = 34$:

$$S = \frac{40 \times 34}{74} \approx 18.38, \qquad p_I = \frac{40}{74} \approx 0.541.$$

**Must hit, strict (a):**

- What enters the tax bargain is the rent the ruler can *spend*, not the rent the country earns.
- The breakable rule gives the same contest as having no fund at all.

**Must hit, strict (b):**

- The assumption that makes the note right: the spending rule binds whoever holds office, today's ruler and any successor, so that only 3 a year is ever within reach.
- Why it might fail: the fund is itself a promise, a commitment problem ([1.3](01-03-the-commitment-problem.md)). Whoever can rewrite the rule values office at the whole 30 (and the savings too), and rivals fight on that basis *before* anyone has broken it. A ruler who can spend the 30 can also stop needing his taxpayers.
- The evidence: whether withdrawal limits survived when they were costly to keep (a change of government, a fiscal crisis), and who can amend them. That a fund exists, or is large, or was within its limit in one year, does not separate the cases.

**Wrong turns:** "There is a fund, so the problem is solved": that assumes what has to be shown. Attacking the arithmetic, which is right on the note's own assumption. Saying a big balance proves the rule is strong: it also makes a bigger prize.

**Model answer (b):** The note is right if the rule binds whoever holds office. Then the ruler has 3 a year to spend, still needs 17 in taxes, and concedes almost as much as before the oil; and a usurper would win only 3 a year. But the fund is a promise made by the people it is meant to restrain. If a ruler or a successor can rewrite the rule, he can spend the 30, drop his taxpayers, and take the savings as well. Rivals see this in advance, so the scramble (18.38 against 4.55) starts while the rule is still being obeyed. That is a commitment problem, which a fund does not solve by existing. The evidence to look for is conduct under strain: did withdrawal limits hold through a change of government or a budget crisis, and who can change them? One year's compliance fits both cases.

</details>

## Flashback

**From Lesson [5.1](05-01-corruption-as-an-equilibrium.md) (Corruption as an equilibrium):** *(Formal (a) · Exegetical (b).)* In invented Scarnholt a share $m$ of building inspectors (total size 1) take bribes worth 5 each. An agency can investigate a mass $a = 0.2$ of takers, so each is caught with probability $\min(1, a/m)$ and fined 15. Honesty pays 0, and inspectors drift toward whatever pays more. At $m = 0.5$ a building boom doubles the bribe. When it ends the bribe is 5 again, and $m = 0.8$.

(a) Find the tipping point with and without the boom. Which way was $m$ moving just before, during and just after the boom? What fine would turn the tide now, and what fine once everyone takes bribes?

(b) An invented inspector-general: "Bribes are back to normal, so honesty will return by itself. If not, the boom made us worse people." Correct both sentences in 70 words or fewer.

<details>
<summary>Solution</summary>

(a) The [tipping point](../reference.md#corruption-tipping-point) is $m^* = aF/b = 3/b$: $0.6$ in normal times, $0.3$ in the boom.

| | $m$ | Chance of being caught | A taker's payoff | $m$ is |
|---|---|---|---|---|
| Before | $0.5$ | $0.4$ | $5 - 6 = -1$ | falling |
| Boom begins | $0.5$ | $0.4$ | $10 - 6 = 4$ | rising |
| After | $0.8$ | $0.25$ | $5 - 3.75 = 1.25$ | still rising |

The tide turns when the expected fine exceeds 5. Now that is $0.25F > 5$, so $F > 20$; once everyone takes, $0.2F > 5$, so $F > 25$. Either can return to 15 once $m < 0.6$.

**Must hit, strict (a):**

- $0.6$ and $0.3$; falling, rising, rising; 20 and 25.

**Must hit, strict (b):**

- The bribe is back, but the share is not. At $0.8$, above the tipping point, even a bribe of 5 pays, so corruption keeps spreading.

- Nobody need be worse. Payoffs and motives are as before; enforcement is spread over more takers.

**Wrong turns:** reading a lower tipping point as good news: corruption then spreads from a smaller start. Saying the boom would corrupt any service: where nobody takes bribes, a lone taker is surely caught, and $10 < 15$.

**Model answer (b):** Honesty will not return by itself. The boom carried the corrupt share from 0.5 to 0.8, past the tipping point of 0.6, and there even the old bribe pays, because a taker is caught a quarter of the time instead of two-fifths. Nor need anyone be worse. The same inspectors, facing the same bribe and fine, choose differently because more of their colleagues are taking.

</details>

## Connections

- **Backward:** [4.5](04-05-taxation-and-the-fiscal-contract.md)'s ruler had to buy his taxpayers' cooperation; this lesson is that bargain with the need for revenue removed. [1.3](01-03-the-commitment-problem.md) returns twice: in the fund that must bind a future winner, and in the parliament ([2.2](02-02-why-promises-fail-and-the-franchise-does-not.md)) that oil arrives too late to undo.
- **Forward:** [5.4](05-04-the-resource-curse-dispute.md) asks what the evidence shows about oil and regimes, and [5.5](05-05-aid-as-unearned-revenue.md) puts foreign aid where $N$ stands here.
- **Sideways:** [`comparative-politics` 2.4](../../comparative-politics/lessons/02-04-weak-fragile-and-failed-states.md) and [4.2](../../comparative-politics/lessons/04-02-modernizations-hard-cases-india-singapore-and-the-gulf.md) supply the cases, including modernization theory's reply that [oil income is not development](../../comparative-politics/reference.md#income-is-not-development). [`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md)'s licence-seekers have become an incumbent and a challenger, and its [rent dissipation](../../political-economy/reference.md#rent-dissipation) the cost of the scramble. [`political-philosophy` 6.1](../../political-philosophy/lessons/06-01-global-justice-cosmopolitans-and-statists.md) asks whether a ruler who merely holds power should be able to sell the oil at all.
