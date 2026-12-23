# Institutions & Development · Lesson 4.5: Taxation and the fiscal contract

> ⏱ ~15 min · Module 4: State capacity · Builds on: [1.2](01-02-the-predatory-state-rulers-bandits-and-property-rights.md), [4.1](04-01-fiscal-capacity-as-an-investment.md), [4.4](04-04-bureaucrats-selection-wages-and-the-honest-official.md), [`comparative-politics` 2.3](../../comparative-politics/lessons/02-03-beyond-europe-tilly-in-africa-and-latin-america.md), [`public-economics` 4.3](../../public-economics/lessons/04-03-production-efficiency-diamond-mirrlees.md) · Unlocks: [5.3](05-03-resource-rents-and-the-rentier-state.md), [5.5](05-05-aid-as-unearned-revenue.md)

## Why this matters

Montesquieu states it as a general rule that "taxes may be heavier in proportion to the liberty of the subject, and that there is a necessity for reducing them in proportion to the increase of slavery" (*The Spirit of Laws*, Book XIII, ch. 12, tr. Nugent, 1750; "slavery" here is subjection to a despotic government). He reads it one way: liberty makes a heavy tax bearable. Read the other way, it is a theory of where liberty comes from: a ruler who needs heavy taxes must concede something to get them. And a ruler who needs no taxpayers need concede nothing.

## The idea

[4.1](04-01-fiscal-capacity-as-an-investment.md) asked how much tax capacity a government builds, and [4.4](04-04-bureaucrats-selection-wages-and-the-honest-official.md) what [keeps the collector honest](../reference.md#no-bribe-wage). This lesson asks why anyone pays. People can hide income, and force is an expensive way to find it. A state that lives on taxes can get round that in two ways: learn about the income from someone other than the taxpayer, or give something in return. The first is a computation. The second is the [fiscal contract](../reference.md#fiscal-contract): taxes paid in exchange for services or a say in policy (a bargain with a ruler, not philosophy's social contract). What the state *can* collect is this lesson's question; what it *should* is [`public-economics` 4.1](../../public-economics/lessons/04-01-the-ramsey-rule.md)'s and [5.1](../../public-economics/lessons/05-01-the-linear-income-tax.md)'s.

## The model

**Players and timing.** A taxpayer owes tax at rate $t$ on her income and decides whether to hide a unit of it. The authority then audits her with probability $a$ (not 4.4's $p$, the chance of catching a bribe).

**Payoffs.** Undetected, she saves $t$ on the hidden unit. Detected, she repays the tax plus a fine of $f$ per unit of tax evaded. Her expected gain per hidden unit is

$$t - a\,t\,(1+f) = t\,\bigl[1 - a(1+f)\bigr].$$

**Result.** A risk-neutral taxpayer evades if and only if $a(1+f) < 1$. *In words:* cheating pays unless the chance of being caught, times the full repayment, reaches the tax saved.

This is the risk-neutral case of the [baseline model of evasion](../reference.md#allingham-sandmo-baseline), Michael Allingham and Agnar Sandmo's "Income Tax Evasion: A Theoretical Analysis" (*Journal of Public Economics*, 1972), whose own taxpayer is risk-averse. It leaves a puzzle. Audit 3 percent of taxpayers and only a fine of more than 32 times the tax deters. So why does anyone pay?

**Someone else knows.** Now let the income pass through a firm with $n$ employees. Hiding it needs everyone's silence, and each employee independently gives the firm away with probability $r$: a quarrel, a scruple, a slip. Detection is

$$q_n = 1 - (1-a)(1-r)^n.$$

**Result.** The firm evades if and only if $q_n(1+f) < 1$, that is, $(1-a)(1-r)^n > \frac{f}{1+f}$. Taking logs, and dividing by $\ln(1-r) < 0$,

$$n < \frac{\ln\!\left[\frac{f}{(1+f)(1-a)}\right]}{\ln(1-r)}.$$

*In words:* a large firm is a tax collector because too many employees know its secret.

This is the random-shock model of Henrik Kleven, Claus Kreiner and Emmanuel Saez ("Why Can Modern Governments Tax So Much?", *Economica*, 2016), [firms as fiscal intermediaries](../reference.md#firms-as-fiscal-intermediaries), with a background audit rate $a$ added. As firms grow with development, the tax take in their model climbs along an S-shape. Withholding goes one step further: the firm pays the tax before the employee has held the money.

**Comparative statics.** The smallest complying firm shrinks as $r$, $a$ or $f$ rises. The self-employed are the case $n = 0$: $q_0 = a$, so only the audit stands behind what they declare. Small and self-employed producers are where detection is lowest, which makes the [informal sector a capacity constraint](../reference.md#informal-sector-as-capacity-constraint). [`public-economics` 4.3](../../public-economics/lessons/04-03-production-efficiency-diamond-mirrlees.md) shows what that does to tax design: [production efficiency](../../public-economics/reference.md#diamond-mirrlees) stops being optimal.

**Where the model runs out.** The assumption doing the work is that secrets leak by accident. Let the firm buy silence, and 4.4's bribery problem reappears inside it. It also needs an authority able to use what it learns, which is 4.1's [fiscal capacity](../reference.md#fiscal-capacity). And it has no [tax morale](../reference.md#tax-morale) (willingness to pay apart from fear) and no politics: nobody in it asks what the tax buys.

## The argument

"No taxation without representation" is a slogan. As a [bargaining claim](../reference.md#taxation-and-representation) it was modelled by Robert Bates and Da-Hsiang Donald Lien ("A Note on Taxation, Development, and Representative Government", *Politics & Society*, 1985), with the rise of Europe's parliaments in mind.

**P1.** A ruler's revenue depends on taxpayers' cooperation: declaring, paying, not fleeing. *[theoretical]* *In words:* the willing are cheaper to tax. Margaret Levi's *Of Rule and Revenue* (1988) models rulers as [predatory](../reference.md#predatory-state), trying to maximize state revenue ([1.2](01-02-the-predatory-state-rulers-bandits-and-property-rights.md)); [securing compliance](../reference.md#predatory-ruler-and-compliance) is the other half of her theory.

**P2.** Taxpayers whose assets can move or hide can withdraw that cooperation. *[theoretical]* *In words:* a merchant's stock can leave; a field cannot.

**P3.** So a revenue-seeking ruler trades influence over policy, or services, for tax, and concedes more to those with more mobile assets. *[theoretical]* *In words:* compliance has a price, and the ruler pays it in policy.

**P4.** Differences in how far governments must rely on taxpayers are not themselves produced by democracy, by good services, or by whatever produces those. *[identifying]* *In words:* the need for taxpayers comes from outside the story.

**∴ C.** The need to tax produces representation and accountability. *In words:* parliaments are what taxes cost.

Bates and Lien present this as showing democracy's limits as well as its origins: elites with mobile assets can impose their will by threatening to leave, at public institutions' expense.

The term [quasi-voluntary compliance](../reference.md#quasi-voluntary-compliance) is associated with Levi. In this course's gloss: people pay willingly when they believe the ruler keeps his side and that others are made to pay too; the "quasi" is the coercion standing behind the choice.

**Where no bargain forms.** A ruler who can [borrow instead of taxing](../../comparative-politics/reference.md#borrowing-instead-of-taxing), as Centeno argues Latin America's did ([`comparative-politics` 2.3](../../comparative-politics/lessons/02-03-beyond-europe-tilly-in-africa-and-latin-america.md)), need not ask taxpayers. He bargains with lenders instead, and [that is a different bargain](../reference.md#creditors-bargain-vs-taxpayers-bargain): in [`history-of-debt` 2.3](../../history-of-debt/lessons/02-03-the-public-debts-of-city-states.md), creditors sit in the councils that decide repayment. (The fiscal-military state of [its 3.1](../../history-of-debt/lessons/03-01-from-the-stop-of-the-exchequer-to-the-bank-of-england.md) ran on both, loans secured on voted taxes.) Where revenue needs no taxpayers, P1 fails outright and there is nothing to trade: the [rentier state](../../comparative-politics/reference.md#rentier-state), whose [bargain](../reference.md#rentier-bargain) [5.3](05-03-resource-rents-and-the-rentier-state.md) models for oil.

**Two rivals.** The *coercive* account denies P1 as a general law: where [coercive capacity](../../comparative-politics/reference.md#coercive-capacity) is high, the state collects without asking. The model above even arms it, since employers' reports and withholding raise revenue with nobody's consent. Mick Moore's 2008 chapter names the pair in its title, ["Between Coercion and Contract"](../reference.md#coercion-or-contract). The *common-cause* account denies P4: development enlarges firms, and so taxes, and separately raises the demand for a say.

## The evidence

**On the bargain.** Michael Ross ("[Does Taxation Lead to Representation?](../reference.md#does-taxation-lead-to-representation)", *British Journal of Political Science*, 2004) pooled 113 countries over 1971–1997 to ask whether the need for revenue pushes governments to democratize. *Identifying assumption:* nothing the analysis leaves out moves both taxation and democracy. His abstract reports that one version of the claim appears valid and another does not, so "taxation" has to be defined before he is cited for either side.

Jeffrey Timmons ("The Fiscal Contract", *World Politics*, 2005) compared about ninety countries. The more a state taxes the rich, as a share of GDP, the more it protects property rights; the more it taxes the poor, the more it provides basic public services. He finds no sign of either group being gouged for the other, and reads states as working like "fiscal contracts". *Identifying assumption:* the match between who pays and what is supplied reflects exchange, not something that drives both. It is an association across states, not a record of any ruler striking a deal.

**On compliance.** Kleven, Knudsen, Kreiner, Pedersen and Saez ("Unwilling or Unable to Cheat?", *Econometrica*, 2011) randomized audits, and then threat-of-audit letters, among over 40,000 Danish income-tax filers. Evasion was close to zero on [income reported by third parties](../reference.md#third-party-reporting) and substantial on self-reported income; audits and letters moved the second and not the first. Dina Pomeranz ("No Taxation without Information", *American Economic Review*, 2015) ran two randomized experiments among over 400,000 Chilean firms. Announcing extra monitoring had less effect on transactions already covered by a VAT [paper trail](../reference.md#paper-trail-deterrence), which had done its deterring in advance. *Identifying assumption, both:* the draw alone separates treated from untreated. The limits are of reach. Most Danish income is third-party reported, and Chile's VAT leaves records between firms, so neither shows what letters do in an economy where records are thin throughout. And neither varied what taxpayers got in return, so neither tests the bargain.

**A dated case, read both ways.** On 18 June 2024, as protesters rallied, Kenya's presidency dropped several measures from its 2024 Finance Bill; on 26 June, after deadly protests, President Ruto declined to sign it and called for its withdrawal. It fits the bargain: taxpayers' resistance reversed a tax. It strains it: what was conceded was a policy, not a say over the next one, and critics complained of waste and graft as well as tax.

**The crux.** P4: whether the need to tax itself brings representation and services, or taxes, representation and services all follow from something else, such as development or state capacity.

**What would move it.** A fall in non-tax revenue that a government did not choose, followed within that country by new taxes, and then by change, or none, in representation and services. No change would embarrass the bargain, though its defenders can answer that these taxpayers could neither leave nor organize (P2). Change would embarrass the common-cause view, though its defenders can answer that a fiscal crisis weakens a ruler directly, bargain or no bargain. Comparing a country with its own past is the design of [`empirical-political-economy` 5.4](../../empirical-political-economy/lessons/05-04-does-income-cause-democracy-the-panel-argument.md), there for income and democracy.

## Picture

![Detection probability against number of employees from 0 to 30, rising from 0.02 toward 1. A horizontal line at 0.5 marks the detection needed at a fine of 1, first cleared by 14 employees; a line at 0.25 marks a fine of 3, first cleared by 6 employees. The self-employed sit at 0.02, far below both lines.](assets/04-05-fig1.svg)

*Firms comply once they have too many employees to keep a secret; the self-employed stay below any line a plausible fine could draw.*

## Worked examples

**Example 1 (clean, invented): Tullisend.** The authority audits 2 percent of taxpayers ($a = 0.02$), each employee gives a cheating employer away with probability $r = 0.05$, and a detected evader repays the tax plus as much again ($f = 1$). A firm evades iff $0.98(0.95)^n > \tfrac12$, that is, $n < 13.12$. Check both sides: at $n = 13$, $q_{13} = 0.497$, and $0.497 \times 2 < 1$, so it evades; at $n = 14$, $q_{14} = 0.522$, and it complies. Firms with 14 or more employees pay. The self-employed face $0.02 \times 2 = 0.04 < 1$ and hide what they can.

**Example 2 (hard): the fine that does not reach.** Tullisend triples the fine to $f = 3$. The cut-off falls to $n < 5.21$, so firms of 6 or more now comply. A self-employed trader complies only if $0.02(1+f) \ge 1$, which needs $f \ge 49$: a fine 49 times the tax evaded. Audits do no better alone: at $f = 3$ the authority would have to audit a quarter of all traders. Here the model stops. It says that no fine within reach brings in the self-employed at these audit rates. It cannot say what would: registers and paper trails that raise $q_0$, tax morale, or something the traders would pay for. That last is the bargain, and it lies outside the model.

## Watch out

- You might think taxation always ends in democracy, but actually Bates and Lien's ruler concedes most to those who can take their assets elsewhere, who may be a narrow elite.
- You might think low evasion shows a trusting people, but actually in Denmark it was close to zero where a third party reported and substantial where none did.
- You might think a high tax take shows a fiscal contract at work, but actually it may show only capacity: withholding collects from the unconsulted too.
- You might think creditors' and taxpayers' bargains are one, but actually a lender is bought with repayment and a taxpayer with policy or services.

## One-liner

> A state gets its taxes by learning what people earn or by giving them something for it; a ruler who needs no taxpayers has to do neither.

## Problems

**P1 (🟢)** *(Formal.)* A firm with $n$ employees decides whether to hide its income. The authority audits it with probability $a = 0.05$; each employee independently gives it away with probability $r = 0.1$; a detected evader repays the tax plus a fine of $f = 0.5$ per unit of tax evaded. Everyone is risk-neutral. Find the smallest firm that complies, and check the firm one employee smaller.

**P2 (🟡)** *(Formal (a) · Exegetical (b).)*

(a) A self-employed person is audited with probability $0.04$ and is risk-neutral. What fine, as a multiple of the tax evaded and on top of repaying it, makes evasion unprofitable? Now suppose 80 percent of a country's income is reported by third parties and is certain to be detected if hidden, while the other 20 percent is self-reported and faces only the audit. At a fine of 20, what share of all income is hidden?

(b) In 60 words or fewer, use the model to explain why Kleven and his co-authors' threat-of-audit letters changed Danes' self-reported income and not their third-party-reported income.

**P3 (🔴)** *(Exegetical.)* Two invented historians write about invented Zettavine, whose parliament won control of the budget during an eighteenth-century war.

> **Ivenholt:** "The crown needed new land taxes and could not collect them against the landowners' will. Control of the budget was what the landowners took in exchange for paying."
>
> **A colleague:** "The crown needed loans. The men who could lend sat in parliament, and they would lend only if parliament controlled the revenues that repaid them."

In 150 words or fewer: name the single premise on which they divide, say what each side holds about it, and give two pieces of evidence that would move the dispute, saying which way each would move it. Do not say who is right.

<details>
<summary>Solutions</summary>

**P1** *(Formal.)*

*Setup.* The firm evades iff $q_n(1+f) < 1$ with $q_n = 1 - (1-a)(1-r)^n$. Rearranged, it evades iff $(1-a)(1-r)^n > \frac{f}{1+f}$.

*Numbers.* $\frac{f}{1+f} = \frac{0.5}{1.5} = \frac13$, so it evades iff $0.95(0.9)^n > \frac13$.

*Solve.* $(0.9)^n > 0.3509$, so $n < \ln(0.3509)/\ln(0.9) = 9.94$. The smallest complying firm has **10 employees**.

*Check.* At $n = 9$: $0.95(0.9)^9 = 0.3680 > 0.3333$, so $q_9 = 0.6320$ and $q_9(1.5) = 0.948 < 1$: it evades. At $n = 10$: $0.95(0.9)^{10} = 0.3312 < 0.3333$, so $q_{10} = 0.6688$ and $q_{10}(1.5) = 1.003 > 1$: it complies.

**Wrong turns:** comparing $q_n$ with $f$ instead of with $\frac{1}{1+f}$. Forgetting to flip the inequality when dividing by $\ln(0.9)$, which is negative, and so concluding that *small* firms comply. Leaving out the audit and using $(0.9)^n$ alone, which gives $n < 10.43$ and an answer of 11.

---

**P2** *(Formal (a) · Exegetical (b).)*

(a) The self-employed are the case $n = 0$, so $q_0 = a = 0.04$. Evasion is unprofitable when $0.04(1+f) \ge 1$, so $f \ge \frac{1}{0.04} - 1 = 24$: a fine of at least 24 times the tax evaded. At exactly 24 the taxpayer is indifferent; above it she strictly prefers to pay.

At $f = 20$: $0.04 \times 21 = 0.84 < 1$, so every self-reported unit is hidden. Third-party income has detection 1, and $1 \times 21 > 1$, so none of it is. The share hidden is the self-reported share, **20 percent of all income**.

**Must hit, strict (a):**

- $f = 24$, from $a(1+f) = 1$, with the tie at 24 noted or implied.
- 20 percent hidden, with the check that 20 is below the fine that deters.

**Must hit, strict (b):**

- Third-party-reported income already has detection close to 1, so it is declared and a higher audit probability changes nothing.
- Self-reported income faces only the audit probability, which is what the letters raise in the taxpayer's mind.

**Wrong turns:** dropping the repayment and solving $0.04f = 1$, which gives 25. In (a), hiding 20 percent of the *self-reported* income: the model is all or nothing for each unit, so all of it goes. In (b), explaining the difference by honesty: the same filers do both.

**Model answer (b):** Income a third party reports is almost certain to be caught if hidden, so filers already declare it, and a likelier audit adds nothing. Income only the filer knows about is caught only by an audit. The letter raises that probability, which raises the expected cost of hiding, so some filers declare more.

---

**P3** *(Exegetical.)*

**Must hit, strict:**

- **The premise:** whose cooperation the concession bought. Ivenholt: taxpayers' compliance, because the crown could not raise the land tax without the landowners. The colleague: lenders' credit, because loans would come only with parliamentary control of repayment.
- Both agree that the crown was short of money and that parliament gained the budget; neither fact divides them.
- Two pieces of evidence, each with a direction. For example: *who sat and who lent* (if members paid much land tax but held little debt, that favours Ivenholt; if members and their associates held the debt, the colleague); *timing* (budget powers granted as new taxes were voted, or as new loans were raised); *what changed next* (tax yields rising with little resistance, or borrowing costs falling).
- No verdict.

**Wrong turns:** treating the two as one bargain because both end in parliamentary control: the thing sold differs. Offering evidence that both accounts predict, such as rising war spending. Citing Montesquieu's rule: an association between liberty and taxes does not say whom the crown was paying.

**Model answer:** They divide on whose cooperation budget control bought. Ivenholt says taxpayers': landowners would not pay a new land tax without a say. The colleague says lenders': creditors in parliament wanted control of the revenues that would repay them. Both accept the war, the shortage of money and the outcome. First evidence: match the membership list against the land-tax rolls and the register of the crown's creditors. Members who paid heavily but lent little would favour Ivenholt; members who held the debt, the colleague. If they were the same men, this test is silent. Second, the sequence. Powers granted in the sessions that voted new taxes would favour Ivenholt; powers granted with new loans, followed by cheaper borrowing and flat tax yields, would favour the colleague.

</details>

## Flashback

**From Lesson [4.3](04-03-judges-guilds-and-registries-what-legal-capacity-adds.md) (Judges, guilds and registries: what legal capacity adds):** *(Formal (a) · Exegetical (b).)* Each period, forever, the lord of an invented port hosts $n$ foreign merchants. Trade yields $14n - n^2$; he takes the share $\lambda = 0.4$ in tolls, and the merchants split the rest equally. He may then seize one merchant's goods, worth 5 to him. A robbed merchant never returns; the others keep coming. He discounts at $\delta = 2/3$. His adviser: "Halve the tolls. Merchants will earn more, so the fair will fill."

(a) Find the efficient number of merchants, and the largest number the lord can credibly host before and after the cut. If a guild met any seizure with a permanent embargo by all, could he host the efficient number after the cut?

(b) In 70 words or fewer: what does the adviser get right, and what does he overlook?

<details>
<summary>Solution</summary>

(a) The $n$-th merchant adds $15 - 2n$ to the surplus: $+1$ at $n = 7$ and $-1$ at $n = 8$, so $n^* = 7$.

Robbing one merchant costs the lord $\lambda(15 - 2n)$ per period from the next one on, and $\frac{\delta}{1-\delta} = 2$. He keeps faith if and only if $2\lambda(15 - 2n) > 5$.

- $\lambda = 0.4$: $5.6 > 5$ at $n = 4$ and $4 < 5$ at $n = 5$. He can host 4.
- $\lambda = 0.2$: $5.2 > 5$ at $n = 1$ and $4.4 < 5$ at $n = 2$. He can host 1.
- Guild, $\lambda = 0.2$, $n = 7$: an embargo costs him all his tolls, $2(0.2)(49) = 19.6 > 5$. He can host all 7.

**Must hit, strict (a):**

- 7; then 4 and 1; then yes, with $19.6 > 5$.

**Must hit, strict (b):**

- Right: in a fair of any given size, a lower toll leaves each merchant more.

- Overlooked: the toll is also what the lord loses by robbing a merchant. Halve it and each [customer lost](../reference.md#bilateral-vs-collective-embargo) costs him half as much, while the goods are still worth 5.

**Wrong turns:** using $\frac{1}{1-\delta} = 3$: the loss starts next period. Concluding that low tolls cannot work: they can, once a [guild](../reference.md#merchant-guild) puts all the tolls at stake.

**Model answer (b):** He is right that a lower toll leaves each merchant more of the surplus. But fear of seizure, not the toll, is what limits this fair. The toll is the lord's [encompassing interest](../reference.md#encompassing-interest) in his merchants' trade. Halve it and his promise covers one merchant, not four. The cut needs a guild, or something else that makes robbery costly.

</details>

## Connections

- **Backward:** [1.2](01-02-the-predatory-state-rulers-bandits-and-property-rights.md)'s ruler set a tax rate and took what producers made; here producers can also hide it, and the ruler has to buy information or consent. [4.1](04-01-fiscal-capacity-as-an-investment.md)'s capacity $\tau$, there bought at a cost, is here seen from below: it is high where someone else reports the income. [4.4](04-04-bureaucrats-selection-wages-and-the-honest-official.md)'s detection logic returns with the taxpayer in the official's place.
- **Forward:** [5.3](05-03-resource-rents-and-the-rentier-state.md) models the ruler who needs no taxpayers, and [5.5](05-05-aid-as-unearned-revenue.md) asks whether aid does the same to a government as oil.
- **Sideways:** [`public-economics` 4.3](../../public-economics/lessons/04-03-production-efficiency-diamond-mirrlees.md) designs taxes around the sector this lesson shows is hard to see. [`history-of-debt` 2.3](../../history-of-debt/lessons/02-03-the-public-debts-of-city-states.md) and [3.1](../../history-of-debt/lessons/03-01-from-the-stop-of-the-exchequer-to-the-bank-of-england.md) tell the creditors' side of the bargain, and [`comparative-politics` 2.3](../../comparative-politics/lessons/02-03-beyond-europe-tilly-in-africa-and-latin-america.md) and [2.4](../../comparative-politics/lessons/02-04-weak-fragile-and-failed-states.md) the states where it was not struck.
