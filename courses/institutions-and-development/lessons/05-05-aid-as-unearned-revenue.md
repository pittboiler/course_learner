# Institutions & Development · Lesson 5.5: Aid as unearned revenue

> ⏱ ~15 min · Module 5: Corruption, clientelism and unearned revenue · Builds on: [1.3](01-03-the-commitment-problem.md), [3.1](03-01-selectorate-theory.md), [4.5](04-05-taxation-and-the-fiscal-contract.md), [5.3](05-03-resource-rents-and-the-rentier-state.md), [`public-economics` 8.2](../../public-economics/lessons/08-02-assignment-spillovers-and-grants.md), [`international-relations` 5.5](../../international-relations/lessons/05-05-the-imf-world-bank-and-wto-as-organizations.md), [`history-of-debt` 5.5](../../history-of-debt/lessons/05-05-jubilee-2000-and-hipc.md) · Unlocks: [5.6](05-06-the-aid-effectiveness-dispute.md)

## Why this matters

On 20 January 2025 an executive order imposed a 90-day pause on US foreign development assistance. On 1 July USAID stopped implementing foreign assistance, and the programs that were kept moved to the State Department. The OECD's preliminary figures, published in April 2026, put aid from its donor committee's members in 2025 at 174.3 billion dollars, down 23.1 percent in real terms, the [largest annual fall it has recorded](../reference.md#aid-cuts-2025). Aid is revenue whose size someone else decides. In 2023, before those cuts, net aid equalled 13.14 percent of gross national income in Malawi, on World Bank data. What does money like that do to the incentives of the government receiving it?

## The idea

To a recipient government, aid looks like [5.3](05-03-resource-rents-and-the-rentier-state.md)'s oil: [revenue no taxpayer supplied](../reference.md#aid-as-unearned-revenue), or a bill the government no longer has to pay. It differs from oil in one way that matters here. Oil comes with no instructions; a donor can attach two: a *label* (spend this on clinics) and a *condition* (reform, or no money).

So the lesson asks where the money goes if nothing is attached, when a label holds it in place, and when a condition does. The last two answers have the same shape. A label or a condition is announced before the money moves, and it matters only if it still constrains somebody afterwards.

The donors' own organizations are [`international-relations` 5.5](../../international-relations/lessons/05-05-the-imf-world-bank-and-wto-as-organizations.md)'s subject, whether aid is owed is [`political-philosophy` 6.1](../../political-philosophy/lessons/06-01-global-justice-cosmopolitans-and-statists.md)'s, and whether it works is [5.6](05-06-the-aid-effectiveness-dispute.md)'s.

## The model

### No strings: the windfall

Give aid $\Delta R$ as cash to the leader of [3.1](03-01-selectorate-theory.md), who has revenue $R$, a winning coalition of $W$ drawn from a selectorate of $S$, and $W^2 \le R$.

**Result 1 ([the windfall](../reference.md#aid-windfall), from 3.1).** The public good stays at $W^2$, and the aid divides between the leader's [rent](../reference.md#selectorate-rent) $\rho$ and the coalition's private goods $Wx$:

$$\Delta\rho = \left(1 - \frac{W}{S}\right)\Delta R, \qquad \Delta(Wx) = \frac{W}{S}\,\Delta R.$$

*In words:* the [loyalty norm](../reference.md#loyalty-norm) $W/S$ divides the money. Where a deserter would probably be left out of the next coalition, the leader keeps most of it; where he would probably get in, the coalition does.

### A label: fungibility

**Players and timing.** A donor gives $A$ that must be spent on health. The government, with own revenue $Y$, then sets its whole budget: health $H$ and other uses $O$ (roads, salaries, the leader's rent).

**Payoffs.** The government maximizes $a\ln H + (1-a)\ln O$ with $0 < a < 1$, subject to $H + O = Y + A$ and the earmark $H \ge A$.

**Result 2.** $H = \max\{a(Y+A),\, A\}$, so [the earmark binds](../reference.md#earmark-binds) if and only if

$$A > \frac{aY}{1-a}.$$

*In words:* the label matters only if the grant exceeds what the government would have spent on health had the same money come with no label.

*Why:* ignore the label, and these preferences put a share $a$ of all money into health. If that already covers $A$, the rule changes nothing, and the grant is a [lump-sum grant](../../public-economics/reference.md#lump-sum-grant), which [`public-economics` 8.2](../../public-economics/lessons/08-02-assignment-spillovers-and-grants.md) showed is just income. If it does not, the government spends exactly $A$ on health and nothing of its own.

This is [fungibility](../reference.md#fungibility). Measure it by the [fungible share](../reference.md#fungible-share) $f = 1 - \Delta H/A$, the part of the grant that ends up outside health: $f = 1-a$ while the earmark is slack and $f = aY/A$ once it binds.

Take $a = 0.3$ and $Y = 100$. A grant of 20 raises health from 30 to 36, not 50. The government cuts its own health spending from 30 to 16, and other uses rise from 70 to 84, so $f = 0.7$. A grant of 50 is past the threshold of $300/7 \approx 42.9$ and does bind: health is 50, all of it the donor's. Even so $f = 0.6$, because the government's own 30 has been freed. Either way an auditor finds every aid dollar spent on health. Money, as [`history-of-debt` 5.5](../../history-of-debt/lessons/05-05-jubilee-2000-and-hipc.md) puts it, is not labelled.

### A condition: the threat to withhold

**Players and timing.** A donor promises aid $A$ to a ruler if he reforms. (1) The ruler reforms, at cost $c > 0$, or does not. (2) The donor sees which, and disburses or withholds. Payoffs are common knowledge.

**Payoffs.** The ruler values the aid at $vA$. The donor values what a unit of aid does for the poor at $w_R$ after reform and $w_N$ without it, against a cost of 1. Disbursing therefore pays the donor $(w_R - 1)A$ or $(w_N - 1)A$; withholding pays 0. Let $w_R > 1$.

**Result 3 ([time inconsistency](../reference.md#conditionality-time-inconsistency)).** If $w_N > 1$, the only subgame-perfect outcome is no reform, and the aid is paid anyway. If the promise were binding, the ruler would reform whenever $vA > c$. *In words:* a donor who thinks aid helps the poor even under an unreformed ruler will not withhold it when the time comes, and the ruler knows that.

*Why:* work backward through [the game](../reference.md#conditionality-game). After no reform the donor compares $(w_N-1)A > 0$ with 0 and pays. The ruler gets $vA$ without reforming and $vA - c$ with it. The promise was an [announcement, not a commitment](../reference.md#announcement-vs-commitment): this is [1.3](01-03-the-commitment-problem.md)'s [commitment problem](../reference.md#commitment-problem) with the donor in the ruler's chair. The idea is Jakob Svensson's ("When Is Foreign Aid Policy Credible?", *Journal of Development Economics*, 2000), who shows that conditional aid contracts are not time-consistent; the two-stage game is this lesson's simplification.

One of Svensson's remedies is to [delegate to a less poverty-averse agency](../reference.md#delegation-to-a-tougher-agency). In this game that means an agency whose own weights satisfy $w_N' < 1 < w_R'$. It pays after reform and withholds otherwise, so a ruler with $vA > c$ reforms.

Sibling courses [frame conditionality differently](../reference.md#three-framings-of-conditionality). [`international-relations` 5.5](../../international-relations/lessons/05-05-the-imf-world-bank-and-wto-as-organizations.md) treats it as [delegation](../../international-relations/reference.md#conditionality): will staff who write the terms do what member states want? [`history-of-debt` 5.5](../../history-of-debt/lessons/05-05-jubilee-2000-and-hipc.md) shows [staged triggers](../../history-of-debt/reference.md#the-hipc-initiative): pay in steps, as conditions are met. Staging stops the money arriving before the reform. It does not supply the will to stop paying: in this model a donor with $w_N > 1$ releases every instalment.

### Aid and taxes

[5.3](05-03-resource-rents-and-the-rentier-state.md)'s [ruler](../reference.md#rentier-bargain) pays $k$ in concessions per unit of tax and collects $T^* = \max(0,\, 1/k - N)$ when he has resource revenue $N$. The fungible part of aid, $fA$, does the same job as $N$:

$$T^* = \max\!\left(0,\; \frac1k - N - fA\right).$$

*In words:* while he still taxes, each fungible dollar of aid [replaces a dollar of tax](../reference.md#aid-and-tax-effort), as 5.3's [rents](../reference.md#rents-in-place-of-taxes) did, and with it the concessions. That is [4.5](04-05-taxation-and-the-fiscal-contract.md)'s [fiscal contract](../reference.md#fiscal-contract) running backwards.

**Comparative statics.** A larger $W/S$ moves the windfall from leader to coalition. A government that cares more about health (higher $a$) diverts less of a slack earmark; a richer one (higher $Y$) is harder to bind. More aid makes a credible condition more persuasive ($vA$ rises against $c$) and does nothing for an empty one.

**Where the model runs out.** Result 1 assumes free cash and fixed $W$ and $S$. Result 2 assumes the donor cannot see what the government would have spent otherwise; if it could, it would pay only for spending beyond that. Many studies also find that grants stick where they land more than this theory predicts, the disputed [flypaper effect](../../public-economics/reference.md#flypaper-effect). Result 3 has one donor and one round. With several donors, every one must withhold; with many rounds, a donor might withhold now to be believed later.

The evidence is disputed too. Simeon Djankov, José Montalvo and Marta Reynal-Querol ("[The Curse of Aid](../reference.md#curse-of-aid)", *Journal of Economic Growth*, 2008) treat aid as a windfall and report that it lowers democracy, by more than oil does; that needs whatever sends aid to a country not to be what weakens its democracy. Ceren Altincekic and David Bearce (*World Development*, 2014) argue the opposite: aid is less fungible, more conditional and less constant than oil money, so harder to spend on repression or appeasement, and they find it associated with no measure of either. Thad Dunning (*International Organization*, 2004) argues that Cold War aims weakened donors' threats, and finds that aid's small positive effect on democracy in sub-Saharan Africa is confined to the years after. On taxes the standard reference is Deborah Bräutigam and Stephen Knack (*Economic Development and Cultural Change*, 2004); a 2006 review by Todd Moss, Gunilla Pettersson and Nicolas van de Walle reports that studies mostly link aid to lower revenue, but that single-country studies point both ways and no firm causal conclusion follows.

## Picture

![Two game trees side by side. In both, the ruler first chooses reform or no reform, then the decision-maker disburses or withholds. On the left the donor decides: it disburses after either choice, so the ruler does not reform and the outcome is ruler 50, donor 20. On the right an agency decides: it disburses after reform and withholds after no reform, so the ruler reforms and the outcome is ruler 20, agency 20.](assets/05-05-fig1.svg)

*Example 2 as a tree. Thick lines are best choices; the box marks the outcome. After no reform the donor gains by paying and the agency loses, and that alone changes what the ruler does.*

## Worked examples

**Example 1 (clean): one grant, two regimes.** Two invented governments each have revenue 70 and receive 40 in cash. In Nethrova the leader needs $W = 5$ from a party congress of $S = 250$; in Orbelline, $W = 6$ from a council of $S = 9$. Nethrova has $R - W^2 = 45$ to divide before the aid and 85 after, at $W/S = 0.02$. Orbelline has 34 and then 74, at $W/S = 2/3$.

| | public good | coalition's private goods | leader's rent |
|---|---|---|---|
| Nethrova | 25 → 25 | 0.9 → 1.7 | 44.1 → 83.3 |
| Orbelline | 36 → 36 | 22.67 → 49.33 | 11.33 → 24.67 |

Nethrova's leader keeps 39.2 of the 40; Orbelline's keeps 13.33, and six backers share the rest. The coalitions are almost the same size; what differs is $W/S$, how easily a member is replaced.

**Example 2 (hard): the threat nobody believes.** A donor promises 100 for a reform that would cost the ruler 30. He values the aid at $v = 0.5$ a unit, so at 50. The donor's weights are $w_R = 1.6$ and $w_N = 1.2$.

- *The donor decides.* After no reform it gains $0.2 \times 100 = 20$ by paying, so it pays. The ruler compares $50 - 30 = 20$ with 50 and does not reform. Donor 20, ruler 50.
- *If the promise were binding,* he would compare 20 with 0 and reform, and the donor would get $0.6 \times 100 = 60$. Being believed is worth 40 to the donor.
- *An agency decides* that counts gains to the poor at three-quarters of the donor's weight: $w_R' = 1.2$, $w_N' = 0.9$. After no reform it would lose 10 by paying, so it withholds. The ruler reforms and the agency pays. Ruler 20, and the donor, on its own weights, gets its 60.
- *A still tougher agency,* at 0.6 of the donor's weight, has $w_R' = 0.96$. It would not pay even after reform, so nobody reforms and nothing is paid.

So toughness helps only within a range: the fraction must lie between $1/1.6 = 0.625$ and $1/1.2 \approx 0.833$. Here the model stops. After no reform the donor would still gain 20 by overruling its own agency, and nothing in the game says what prevents that. Delegation moves the commitment problem; the model cannot say whether it is easier to solve there.

## Watch out

- **You might think** a clean audit shows that the aid raised health spending. It shows that the label was obeyed. What the government would have spent anyway appears in no account.
- **You might think** fungible means wasted. The freed money may pay for schools or for a palace; the model says only that the recipient chooses.
- **You might think** the donor in Result 3 is naive. It foresees everything. Its threat fails because it cares about the poor.

## One-liner

> A label on aid matters only if it asks for more than the government would have chosen with the same money, and a condition only if the donor, faced with no reform, would rather not pay.

## Problems

**P1 (🟢)** *(Formal.)* A government with own revenue 160 maximizes $0.25\ln H + 0.75\ln O$, where $H$ is health spending and $O$ is everything else. It receives a grant of 40 that must be spent on health.

(a) Find total health spending, the government's own health spending and other spending, before and after the grant. What share of the grant is fungible?

(b) Above what size does the earmark bind? Find the same quantities and the fungible share for a grant of 60.

**P2 (🟡)** *(Formal (a)–(b) · Exegetical (c).)* A donor promises 80 if Orbelline's ruler reforms its procurement. He values aid at 0.75 a unit, and reform costs him 45. The donor's weights are $w_R = 1.5$ and $w_N = 1.25$. The timing is the lesson's.

(a) Find the subgame-perfect outcome and both payoffs. What would the donor get if its promise were binding?

(b) The donor hands the decision to an agency with $w_R' = 1.1$ and $w_N' = 0.8$. Find the outcome, the ruler's payoff, and the donor's payoff on its own weights. Then repeat with a reform cost of 65. Was delegating worth it in each case?

(c) In 80 words or fewer: name the two other ways sibling courses frame conditionality, and say which problem each addresses that the lesson's game does not.

**P3 (🔴)** *(Formal (a) · Exegetical (b).)* An invented donor memo, by the program officer Kinvarrow:

> "Our 40 of clinic aid to Nethrova cannot weaken its tax effort. Every dollar is earmarked for clinics, and the audits confirm that every dollar was spent on them."

Suppose Nethrova's ruler taxes as in 5.3, with $k = 0.05$ and no resource revenue, and that a share $f$ of the aid is fungible.

(a) Find his taxes and his concessions $kT^*$ without aid, and with the 40 at $f = 0.3$ and at $f = 0.7$. At what $f$ do taxes reach zero?

(b) In 150 words or fewer: what does the memo assume, what determines $f$, why can the audits not settle the matter, and what evidence would bear on it?

<details>
<summary>Solutions</summary>

**P1** *(Formal, strict on the setup.)*

(a) *Before.* The government puts a quarter of its money into health: $H = 0.25 \times 160 = 40$ and $O = 120$.

*After.* Ignore the earmark first. Total money is 200, so it wants $H = 0.25 \times 200 = 50$. That is at least 40, so the earmark is already met and does not bind. Health is 50, of which 40 is the donor's and $50 - 40 = 10$ the government's own, down from 40. Other spending is $200 - 50 = 150$, up from 120.

Health rose by 10 on a grant of 40, so $f = 1 - 10/40 = 0.75$, which is $1 - a$.

(b) The earmark binds when $A > 0.25(160 + A)$, that is, $0.75A > 40$, so $A > 160/3 \approx 53.3$.

At $A = 60$ it binds. Health is 60, the government's own health spending is 0, and other spending is 160. Health rose by $60 - 40 = 20$, so $f = 1 - 20/60 = 2/3$ (check: $aY/A = 40/60$). A binding earmark still frees the 40 the government was spending itself.

**Must hit, strict:**

- The unconstrained choice is computed on total money, $Y + A$, and only then compared with the earmark.
- The fungible share uses the *change* in health spending, not its level.

**Wrong turns:** "The grant is earmarked, so health rises by 40": that takes the government's own 40 as fixed. Putting the threshold at 40, what it spent before the grant: between 40 and 53.3 the richer government would choose to spend more than the grant on health anyway, so the earmark is still slack.

---

**P2** *(Formal (a)–(b) · Exegetical (c).)*

(a) Aid is worth $0.75 \times 80 = 60$ to the ruler. After no reform the donor gets $0.25 \times 80 = 20$ by paying and 0 by withholding, so it pays. After reform it gets $0.5 \times 80 = 40$, so it pays too. The ruler compares $60 - 45 = 15$ with 60 and does not reform. Outcome: no reform, aid paid; donor 20, ruler 60.

With a binding promise he would compare 15 with 0 and reform, and the donor would get 40. Commitment is worth 20 to the donor.

(b) The agency gets $0.1 \times 80 = 8$ by paying after reform and $-0.2 \times 80 = -16$ by paying after no reform. So it pays only after reform.

*Cost 45:* the ruler compares 15 with 0, reforms and is paid. Ruler 15; donor 40 on its own weights, up from 20. Delegating was worth it.

*Cost 65:* reform would leave him $60 - 65 = -5$, so he does not reform, and the agency withholds. Both get 0. Had the donor kept the decision it would have paid anyway and got 20, so delegating cost it 20. A credible threat helps only when the prize is worth more to the ruler than the reform costs him.

**Must hit, strict (a)–(b):**

- The last mover's choice is solved first, at both nodes.
- The donor's payoff under delegation uses the donor's own weights, not the agency's.
- At cost 65 the aid is not paid, and the donor ends up worse off than without the agency.

**Must hit, strict (c):**

- *Delegation* (`international-relations` 5.5): member states are principals and the staff who write the terms their agent. The problem is drift by the agent, or its capture by the largest principals.
- *Staged triggers* (`history-of-debt` 5.5): relief comes in steps and becomes final only once agreed conditions are met. The problem is order: paying in full before the borrower has acted.

**Wrong turns:** Treating the delegation in (b) and the one in `international-relations` as the same point. In (b) the agency's different preferences are the cure; there they are the worry. Saying that stages make the threat credible: a donor with $w_N > 1$ would release each stage.

**Model answer (c):** `international-relations` 5.5 frames conditionality as delegation: states are principals, staff write the terms, and the worry is that staff drift or serve the largest members. `history-of-debt` 5.5 frames it as staged triggers: relief comes in steps and becomes final when conditions are met, so creditors do not pay in full before the borrower acts. The lesson's game has neither a wayward agent nor an early payment: its donor sees everything and still prefers to pay.

---

**P3** *(Formal (a) · Exegetical (b).)*

(a) With $k = 0.05$, $1/k = 20$ and $N = 0$, so $T^* = \max(0,\, 20 - 40f)$.

- No aid: $T^* = 20$, concessions $0.05 \times 20 = 1$.
- $f = 0.3$: fungible aid is 12, so $T^* = 8$ and concessions are $0.4$.
- $f = 0.7$: fungible aid is 28, more than 20, so $T^* = 0$ and there are no concessions.

Taxes reach zero when $40f = 20$, that is, at $f = 0.5$.

**Must hit, strict (a):**

- Only the fungible part, $40f$, enters the ruler's problem.
- Taxes cannot go below zero, so at $f = 0.7$ the answer is 0, not $-8$.

**Must hit, strict (b):**

- The memo assumes $f = 0$: that without the grant these clinics would not have been funded.
- What determines $f$ is the gap between total clinic spending with the grant and what it would have been without it: the smaller the gap, the larger $f$ (Result 2).
- The audits follow the donor's 40. They show the label was obeyed. They cannot show the government's own clinic budget that was cut, or the spending that would have happened otherwise.
- Relevant evidence: the government's *own* health spending and its tax collections, before and after, compared with similar countries that got no such grant. The comparison needs those countries to show what Nethrova would have done without it.

**Wrong turns:** Accusing somebody of theft: nothing was misspent, and the taxes fall anyway. Concluding that taxes *did* fall: the memo gives no figure for $f$, so its claim is unsupported, not refuted.

**Model answer (b):** The memo assumes that the clinics are entirely additional, so that $f = 0$. But $f$ depends on what the government would have spent on clinics without the grant. If it would have built most of them itself, the grant frees that money, and freed money replaces taxes just as oil does. The audits cannot settle this, because they follow the donor's 40 and not the government's own budget, and no audit records what would have happened otherwise. Evidence that bears on it: the government's own health spending and its tax collections before and after the grant, set against similar countries that received none. That comparison assumes those countries show what Nethrova would have done. `history-of-debt` 5.5 meets the same question about debt relief: was the spending additional?

</details>

## Flashback

**From Lesson [5.3](05-03-resource-rents-and-the-rentier-state.md) (Resource rents and the rentier state):** *(Formal (a) · Exegetical (b).)* In invented Rusthaven an incumbent and a challenger contest office as in 5.3: both spend at once, the spending is lost, and each wins with probability equal to its share of the total. Before gas, the incumbent won with probability 0.9 and total spending was 1.8. Gas brings rents of 40, of which a binding law lets the winner take only a share $q$.

(a) Find what office was worth to each side before the gas, the largest $q$ that keeps the incumbent's chance at 0.7 or better, and total spending at that $q$ and at $q = 1$.

(b) An invented journalist: "Taxes have not fallen, so there is no rentier effect. I see only supporters put on state salaries, a state union where the independent one was, and more secret police." In 80 words or fewer, correct this in Ross's terms.

<details>
<summary>Solution</summary>

(a) *Before.* $p_I = \dfrac{B_I}{B_I + B_C} = 0.9$ and $S = \dfrac{B_I B_C}{B_I + B_C} = p_I B_C = 1.8$. So $B_C = 2$ and $B_I = 18$.

*The largest $q$.* Rents add $40q$ to both valuations:

$$\frac{18 + 40q}{20 + 80q} \ge 0.7 \iff 18 + 40q \ge 14 + 56q \iff q \le \frac14.$$

*Spending.* At $q = \frac14$ the valuations are 28 and 12, so $S = 336/40 = 8.4$. At $q = 1$ they are 58 and 42, so $S = 2436/100 = 24.36$, and $p_I$ is down to $0.58$.

**Must hit, strict (a):**

- 18 and 2; $q = 1/4$; $8.4$ and $24.36$. The same $40q$ is added to *both* sides.

**Must hit, strict (b):**

- Taxes test only the taxation effect, one of the three parts of Ross's [rentier effect](../reference.md#rentier-effect).

- Salaries for supporters are patronage, the spending effect. The state union in place of the independent one is group formation. Both are parts of the rentier effect.

- The secret police belong to the [repression effect](../reference.md#repression-effect), a separate one.

**Wrong turns:** in (a), multiplying $B_I$ and $B_C$ by $q$. In (b), filing patronage under repression, or saying the report proves that gas caused all this: it shows only what each effect would look like.

**Model answer (b):** Steady taxes speak only to the taxation effect, one part of the rentier effect. The journalist then describes the other two. Paying supporters is the spending effect: patronage that eases the pressure for accountability. Replacing the independent union is group formation: money used to keep organized groups from standing apart from the state. The secret police illustrate a different effect, repression. Whether the gas paid for any of this, the report does not say.

</details>

## Connections

- **Backward:** [3.1](03-01-selectorate-theory.md) supplies the windfall, [5.3](05-03-resource-rents-and-the-rentier-state.md) the ruler who need not tax, and [4.5](04-05-taxation-and-the-fiscal-contract.md) the bargain that aid can replace. [1.3](01-03-the-commitment-problem.md) had a ruler nobody could trust to hold back; here it is a donor nobody can trust to be harsh.
- **Forward:** [5.6](05-06-the-aid-effectiveness-dispute.md) asks what the evidence on aid's effects can show, and fungibility returns there as one reason why projects can succeed while aggregates barely move.
- **Sideways:** [`public-economics` 8.2](../../public-economics/lessons/08-02-assignment-spillovers-and-grants.md) has the same grant arithmetic between a center and a town, where a [matching grant](../../public-economics/reference.md#matching-grant) works by changing the price instead of the label. Handing a decision to someone with different weights is also the logic of the conservative central banker in [`grad-macro` 6.2](../../grad-macro/lessons/06-02-policy-rules-taylor-principle.md), where the promise nobody believes is low inflation.
