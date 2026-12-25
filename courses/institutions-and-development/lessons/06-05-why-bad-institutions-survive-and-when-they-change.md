# Institutions & Development · Lesson 6.5: Why bad institutions survive, and when they change

> ⏱ ~15 min · Module 6: Persistence, culture and change · Builds on: [1.3](01-03-the-commitment-problem.md), [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md), [2.4](02-04-de-jure-and-de-facto-power.md), [6.4](06-04-path-dependence-and-critical-junctures.md), [`grad-micro` 6.3](../../grad-micro/lessons/06-03-externalities-coase-theorem.md), [`philosophy-of-economics` 3.2](../../philosophy-of-economics/lessons/03-02-the-limits-of-pareto-and-the-compensation-tests.md), [`political-economy` 3.5](../../political-economy/lessons/03-05-agenda-setters-and-veto-players.md), [`comparative-politics` 4.4](../../comparative-politics/lessons/04-04-agency-and-pacts-the-transitions-paradigm.md) · Unlocks: Boss problem 6 ([syllabus](../syllabus.md)); the course ends here

## Why this matters

In 1850 the United States had 14,518 km of railway track, Britain 9,797 and Germany 5,856. The Habsburg empire had 1,357, and the Russian empire 501. Daron Acemoglu and James Robinson (AR from here on) open a short paper of 2000 with these figures and a puzzle. A landed elite that runs the state could tax the wealth railways bring. Why keep them out?

## The idea

Because income is not all an elite can lose. A reform can raise everybody's income, the elite's included, and still lower the elite's chance of staying in power. If power is worth enough to it, the elite blocks the reform.

That looks like a deal waiting to be made: the country gains, so let the winners pay the elite to agree. But the payment would come after the reform, and by then nobody can make the winners pay. This is [1.3](01-03-the-commitment-problem.md)'s [commitment problem](../reference.md#commitment-problem) again.

**Who blocks?** AR ("Political Losers as a Barrier to Economic Development", *American Economic Review*, 2000) compare two answers. On the [economic-losers hypothesis](../reference.md#economic-losers-hypothesis), groups block a new technology to protect their incomes; AR trace it to Simon Kuznets and Joel Mokyr, and to formal models such as Parente and Prescott's. They object that a group without political power cannot block anything, and a group whose power is safe has no need to, since it can tax the gains. That leaves the [political losers](../reference.md#political-losers): those who hold power and fear losing it. Landed elites, they argue, stood to lose income from industry in all four of their main cases. On AR's account, their power looked safe in Britain and Germany, and they let industry come; in Russia and Austria-Hungary it did not, and they resisted. AR call their own reasons for that difference speculative.

Machiavelli had seen who turns up to fight (*The Prince*, chapter VI, W. K. Marriott's translation):

> the innovator has for enemies all those who have done well under the old conditions, and lukewarm defenders in those who may do well under the new. This coolness arises partly from fear of the opponents, who have the laws on their side

The other part, he goes on, is that people doubt new things until they have long experience of them. [Olson's logic](../../political-economy/reference.md#olsons-logic) ([`political-economy` 3.2](../../political-economy/lessons/03-02-olsons-logic-of-collective-action.md)) adds a third: where many people each gain a little, each leaves the defending to the others.

## The model

This is a [teaching version](../reference.md#reform-blocking-model). AR's own model has a monopolist who holds power and can tax a rival with better technology.

**Players and timing.** An elite decides, once, whether to let a reform through. The reform raises national income from $Y_0$ to $Y_1$, a gain of $\Delta Y > 0$. It also lowers the probability that the elite holds power from $\gamma_0$ to $\gamma_1 < \gamma_0$. (AR write $q$ and $s$; $\gamma$ is [4.1](04-01-fiscal-capacity-as-an-investment.md)'s [chance of keeping power](../reference.md#political-stability-and-capacity).) Everyone is risk-neutral and knows the numbers.

**Payoffs.** The elite receives a share $\theta$ of national income ([2.1](02-01-the-elite-the-citizens-and-the-revolution-constraint.md)'s [elite share](../reference.md#group-incomes)) [whether or not it holds power](../reference.md#share-received-regardless). Whenever it does hold power it also collects a rent $B$, which is not part of national income. It compares

$$\underbrace{\theta Y_0 + \gamma_0 B}_{\text{status quo}} \qquad \text{with} \qquad \underbrace{\theta Y_1 + \gamma_1 B}_{\text{reform}} .$$

**Result.** The elite blocks if and only if $(\gamma_0 - \gamma_1)B > \theta\,\Delta Y$, that is, if and only if $B$ exceeds the [critical rent](../reference.md#critical-rent)

$$B^* = \frac{\theta\,\Delta Y}{\gamma_0 - \gamma_1}.$$

*In words:* it blocks when the rent it expects to lose is worth more than its own slice of the growth. Everyone else's gain, $(1-\theta)\Delta Y$, does not enter its calculation.

**The side payment.** When $B > B^*$, the [transfer that would make the elite indifferent](../reference.md#indifference-transfer) is

$$T^* = (\gamma_0 - \gamma_1)B - \theta\,\Delta Y .$$

The others can pay it out of their own gain if and only if $T^* \le (1-\theta)\Delta Y$, which simplifies to $(\gamma_0-\gamma_1)B \le \Delta Y$. *In words:* the winners can afford the elite's consent whenever the growth exceeds the elite's expected loss of rent. (This treats the lost rent as gone. If it passes to the next government, the winners gain that too, and could always pay.)

**Compensation that is never paid.** When that condition holds, the reform passes the [Kaldor-Hicks test](../../philosophy-of-economics/reference.md#kaldor-hicks-criterion) of [`philosophy-of-economics` 3.2](../../philosophy-of-economics/lessons/03-02-the-limits-of-pareto-and-the-compensation-tests.md), and the [Coase theorem](../../grad-micro/reference.md#coase-theorem) ([`grad-micro` 6.3](../../grad-micro/lessons/06-03-externalities-coase-theorem.md)) says that costless bargaining should deliver it. But the theorem takes for granted that a deal, once struck, is kept. Here the transfer falls due after the reform, from those who gained by it, and whoever would have to enforce it holds the very power the elite has given up. Acemoglu asks why there is no [political Coase theorem](../reference.md#political-coase-theorem) ("Why Not a Political Coase Theorem?", *Journal of Comparative Economics*, 2003) and puts this at the centre: people with power cannot bind what they will do with it later, because no outside agency can hold them to it. `philosophy-of-economics` 3.2 called "will compensate", as against "could", an empirical claim about politics ([potential and actual compensation](../../philosophy-of-economics/reference.md#potential-and-actual-compensation)). Here is [one answer](../reference.md#actual-versus-potential-compensation-in-politics): the winners will not pay, and the elite, foreseeing that, blocks.

**Comparative statics.** $B^*$ rises with $\theta$ and $\Delta Y$, since an elite with a bigger stake in the economy gains more from its growth. It falls as the gap $\gamma_0 - \gamma_1$ widens. So [two kinds of elite](../reference.md#entrenched-and-insecure-elites) let reform through: the entrenched, whose hold it barely dents, and the already insecure, who have little hold left to lose. The blocker is in between, with a good hold that the reform would break. AR's fuller model ("Economic Backwardness in Political Perspective", *American Political Science Review*, 2006) finds the same shape and names the force behind it the [political replacement effect](../reference.md#political-replacement-effect). There, blocking is unlikely where political competition is strong or the elite highly entrenched, likelier when political stakes are higher, and external threats may reduce it.

**Where the model runs out.** One elite decides once, as one person. The probabilities are given, although [2.4](02-04-de-jure-and-de-facto-power.md)'s elite could spend money to change them. No deal can be enforced; Example 2 relaxes that. The evidence is AR's reading of a few countries. Telling fear for power from fear for income takes cases where the two part company, as they claim for Britain and Germany.

## When institutions change

Read backwards, the Result says what could unblock a reform.

- **Shocks.** A foreign threat or an empty treasury lowers $\gamma_0$. If it lowers $\gamma_1$ by less, the gap narrows and $B^*$ rises: an elite that may fall anyway has less to protect. On AR's reading, Russia's policy turned only after defeat in the Crimean War.
- **Windows.** Shocks pass, so each is a [window of opportunity](../reference.md#window-of-opportunity), and a reform meant to last must still stand when it shuts. In [2.2](02-02-why-promises-fail-and-the-franchise-does-not.md)'s two-period game that was the [franchise's advantage](../reference.md#franchise-as-commitment) over a promise, in the band where the promise fails: the citizens still decide after the square has emptied.
- **Splits.** Rents are rarely shared evenly. A faction with income share $\theta_i$ and rent $B_i$ accepts once $B_i < \theta_i\Delta Y/(\gamma_0-\gamma_1)$. If it takes the whole elite to block, the elite is one collective [veto player](../../political-economy/reference.md#veto-players) ([`political-economy` 3.5](../../political-economy/lessons/03-05-agenda-setters-and-veto-players.md)), and an [elite split](../reference.md#elite-split) removes the veto, unless the losing faction can buy the other back. [`comparative-politics` 4.3](../../comparative-politics/lessons/04-03-structural-paths-classes-and-democracy.md) describes one case, [landed elites as veto players](../../comparative-politics/reference.md#landed-elites-as-veto-players).
- **Pacts.** [`comparative-politics` 4.4](../../comparative-politics/lessons/04-04-agency-and-pacts-the-transitions-paradigm.md) tells the same split in words: [hardliners and softliners](../../comparative-politics/reference.md#hardliners-and-softliners), the [pacts](../../comparative-politics/reference.md#pacted-transition) softliners strike, and Carothers's warning that many "transitional" countries were not moving toward democracy. Its interval between regimes resembles our window.

**Transplants.** Sometimes a reform passes and little changes. Lant Pritchett, Michael Woolcock and Matt Andrews ("Looking Like a State", *Journal of Development Studies*, 2013) name [two ways](../reference.md#form-and-function) this happens. In "isomorphic mimicry" a state takes on the outward forms of capable states, which hides the missing function. In "premature load bearing" a fledgling system is asked to carry more than it can. In our terms, the change is [de jure](../reference.md#de-jure-power) and the [de facto power](../reference.md#de-facto-power) to run it is missing. Form can be dated: on 26 June 2025 Nigeria's president signed four tax acts, one replacing the federal revenue agency with a Nigeria Revenue Service and another creating a Joint Revenue Board, the last of them due to start on 1 January 2026. Function has to be measured later, and we have no measurement yet.

**What the models say together.** Side by side, the course's results make a checklist, not a theorem, for a [durable reform](../reference.md#durable-reform).

1. *Consent.* Either $\theta\,\Delta Y \ge (\gamma_0-\gamma_1)B$, or a transfer that someone can enforce (Example 2).
2. *A change in who decides*, not a promise: 2.2's franchise, or a constraint like 1.3's that still binds when its maker would rather it did not.
3. *De facto backing.* Otherwise the losers can spend to [offset](../reference.md#offset-of-de-jure-change) the new rules, as in 2.4.
4. *Function.* It is judged by what it does, not by what its statute says.

The first gets a reform passed. The other three keep it alive.

## Picture

![Two rising lines show what Tumbravel's elite expects to receive as the rent from power, B, goes from 0 to 20. The status quo line runs from 20 to 36 and the reform line from 25 to 31. They cross at B of 10, where both pay 28. To the right the area is shaded and labelled elite blocks. At B of 16 a bracket between 32.8 and 29.8 marks the indifference transfer of 3.](assets/06-05-fig1.svg)

At every $B$ the reform raises the elite's income by 5. Past $B^*$ the expected rent it destroys is worth more, and the gap between the lines is the transfer nobody can promise.

## Worked examples

**Example 1 (clean): invented Tumbravel.** The elite has $\theta = 0.25$. A reform takes national income from 80 to 100 and the elite's chance of holding power from 0.8 to 0.3.

- *Critical rent:* $B^* = 0.25 \times 20/0.5 = 10$.
- *At $B = 6$:* status quo $20 + 4.8 = 24.8$, reform $25 + 1.8 = 26.8$. It accepts.
- *At $B = 16$:* status quo $20 + 12.8 = 32.8$, reform $25 + 4.8 = 29.8$. It blocks.
- *The price of consent at $B = 16$:* $T^* = 3$. The others gain $0.75 \times 20 = 15$, five times that. They could afford consent for any rent up to $\Delta Y/(\gamma_0-\gamma_1) = 40$.

**Example 2 (hard): an outside enforcer.** Keep $B = 16$. Suppose a foreign guarantor, or a court beyond the new government's reach, makes a promised payment $P$ happen with probability $q$. The elite accepts if and only if $qP \ge 3$, so the promise must be at least $3/q$. The others cannot promise more than the 15 they gain, so a deal exists if and only if $3/q \le 15$, which gives the [enforcement threshold](../reference.md#enforcement-threshold)

$$q^* = \frac{T^*}{(1-\theta)\Delta Y} = \frac{3}{15} = 0.2 .$$

At $q = 0.5$ a promise of 6 is enough. At $q = 0.1$ it would take 30, twice the whole gain. At $q = 0$ no promise works. Here the model stops. It takes $q$ as given, when who could enforce a payment against a government is the whole question.

*One clause carries the result.* Suppose the elite got its share only while in power. It would compare $0.8(20+B)$ with $0.3(25+B)$ and block at every $B$, even at $B = 0$ (16 against 7.5). In Tumbravel growth tempts the elite only because its stake in the economy survives its fall.

## Watch out

- **You might think** a blocking elite must lose income from the reform, but actually Tumbravel's elite gains 5 and blocks. It is a political loser and an economic winner.
- **You might think** the stronger an elite, the more it blocks, but actually the most entrenched has little to fear. What matters is $\gamma_0 - \gamma_1$, not $\gamma_0$.
- **You might think** a law copied from a country where it works brings its effect along, but actually it brings the text. The effect depends on people and power the text does not carry.

## One-liner

> A reform that would enrich everyone, the elite included, can still be blocked by an elite that would lose power with it, because the payment that would change its mind is one nobody can be held to.

## Problems

**P1 (🟢)** *(Formal.)* In invented Vashtenmar an elite receives a share $\theta = 0.4$ of national income whether or not it holds power. Whenever it holds power it also collects a rent $B = 10$, which is not part of national income. A reform would raise national income from 50 to 60 and lower the probability that the elite holds power from 0.7 to 0.2. The elite is risk-neutral and can block the reform.

(a) Find the elite's expected payoff with and without the reform. Does it block?

(b) Find the critical rent $B^*$.

(c) Find the transfer that would make the elite indifferent, and show that the rest of society could pay it out of its own share of the reform's gain.

**P2 (🟡)** *(Exegetical.)* An invented note by Halberstone, a programme officer at an invented donor:

> "Tumbravel's new Integrity Commission has an independent board, a protected budget line and powers to prosecute, all modelled on international best practice. Its statute scores 94 out of 100 on our legal-framework index. We expect bribery to fall sharply within three years, and we recommend releasing the second tranche of support on the statute's adoption."

In 150 words or fewer in total:

(a) What does the index measure, and what else must be true for the note's prediction to follow?

(b) Name the two techniques described by Pritchett, Woolcock and Andrews that the note risks, and say how paying on adoption feeds the first.

(c) Name two things, observable within three years, that would show that the commission works rather than merely exists.

**P3 (🔴)** *(Formal (a)–(b) · Evaluative (c).)* Vashtenmar again, with P1's numbers except where stated.

(a) A foreign threat lowers the elite's probability of holding power under the status quo from 0.7 to 0.45. After the reform it would still be 0.2. Find the new $B^*$ and the elite's choice.

(b) Now there is no threat, so the status-quo probability is 0.7 again. The elite is two factions, landed and commercial. Each receives a share 0.2 of national income whether or not the elite holds power. While the elite holds power the landed faction collects a rent of 8.5 and the commercial faction 1.5. The reform is blocked only if both factions oppose it, and they cannot make payments to each other. Find each faction's choice. Does the reform pass?

(c) In 100 words or fewer: which of the two, (a)'s threat or (b)'s split, would you expect to leave the reform in place once the threat has passed or the factions have had time to regroup, and what would lock the reform in?

<details>
<summary>Solutions</summary>

**P1** *(Formal.)*

(a) *Without the reform:* $0.4 \times 50 + 0.7 \times 10 = 20 + 7 = 27$.

*With it:* $0.4 \times 60 + 0.2 \times 10 = 24 + 2 = 26$.

$27 > 26$, so the elite **blocks**, although its income would rise by 4.

(b) It blocks when $(0.7 - 0.2)B > 0.4 \times 10$, so $B^* = 4/0.5 = 8$. The actual rent, 10, is above it.

(c) $T^* = 27 - 26 = 1$. Check with the formula: $0.5 \times 10 - 0.4 \times 10 = 5 - 4 = 1$.

The rest of society gains $0.6 \times 10 = 6 \ge 1$, so it could pay and keep 5. Equivalently, the elite's expected rent loss, 5, is below the reform's total gain, 10.

**Must hit, strict:**

- The probability multiplies the rent only. The share arrives in or out of power.
- The transfer is compared with the *others'* gain, 6, or else the rent loss of 5 with the total gain of 10. Mixing the two pairs is a setup error.

**Wrong turns:** Multiplying the whole payoff by the probability, which gives $0.7 \times 30 = 21$ against $0.2 \times 34 = 6.8$ and a transfer of 14.2. Answering (a) from income alone, 20 against 24, and concluding that the elite accepts.

---

**P2** *(Exegetical.)*

**Must hit, strict (a):**

- The index scores the statute: the commission's form, or its de jure powers.
- The prediction needs the powers to be usable in fact. For example, the budget arrives, commissioners who open awkward cases keep their posts, and courts and police act on what they send.

**Must hit, strict (b):**

- *Isomorphic mimicry:* taking on the outward forms of capable agencies, which can hide a lack of function.
- *Premature load bearing:* expecting a new body to bring down bribery nationwide within three years.
- Paying on adoption pays for the form. The money arrives whether or not anything works, so producing statutes is what gets rewarded.

**Must hit, strict (c):** any two measures of performance, such as cases opened and completed against senior officials, budget spent against budget promised, or appointments and dismissals that follow the statute.

**Wrong turns:** Calling the statute worthless: form may be necessary, and the note's mistake is to treat it as sufficient. Offering another feature of the law, such as a longer term for commissioners, as evidence of function. Taking a fall in *reported* bribery alone as proof, since reports also depend on whether people trust the commission enough to use it.

**Model answer:** (a) The index measures what the statute says. For bribery to fall, the commission must be able to use its powers: money must arrive, commissioners must be safe when they pursue connected officials, and prosecutions must go ahead. The score is silent on all three. (b) The first risk is isomorphic mimicry, copying the outward form of capable agencies in a way that hides missing function. The second is premature load bearing, asking a new body to carry a national problem within three years. Releasing money on adoption rewards the form alone, so a government that wants the money learns to produce statutes. (c) First, how many cases against senior officials are opened, and how many reach judgment. Second, whether the budget line is paid out in full each year, whoever is under investigation.

---

**P3** *(Formal (a)–(b) · Evaluative (c).)*

(a) $B^* = \dfrac{0.4 \times 10}{0.45 - 0.2} = \dfrac{4}{0.25} = 16 > 10$, so the elite **accepts**.

Check: status quo $20 + 0.45 \times 10 = 24.5$; reform $26$. The reform is worth what it was in P1. It is the status quo that has got worse.

(b) Each faction's critical rent is $0.2 \times 10/0.5 = 4$.

- *Landed* ($8.5 > 4$): status quo $10 + 0.7 \times 8.5 = 15.95$; reform $12 + 0.2 \times 8.5 = 13.7$. It opposes.
- *Commercial* ($1.5 < 4$): status quo $10 + 0.7 \times 1.5 = 11.05$; reform $12 + 0.2 \times 1.5 = 12.3$. It accepts.

Only one faction opposes, so the reform **passes**, although the factions' shares and rents add up exactly to P1's elite, which blocked it.

**Must hit, strict (a)–(b):**

- In (a) only the status-quo payoff changes.
- In (b) each faction compares its own share with its own rent, and the blocking rule is then applied to the two answers. Adding the two payoffs together gives P1 again and the wrong outcome.

**Must hit, any verdict (c):**

- Tell a passing fall in the elite's security (a [window of opportunity](../reference.md#window-of-opportunity)) from a change in who will use the veto.
- Name something that outlasts the moment: a change in who decides that the elite cannot reverse once it feels safe, or a standing coalition that keeps the commercial faction on side.
- Say what would change your answer.

**Wrong turns (c):** Treating the reform as safe because it was accepted once. Forgetting that the split in (b) holds only while the factions cannot pay each other: the landed faction loses 2.25 and the commercial faction gains 1.25, so a payment between those two amounts would restore the block.

**Model answer (c), one of several:** I expect the split to last longer. The threat changes only how safe the elite feels; once it passes, an elite still in office prefers the old rules again, 27 against 26. The split rests on interests: the commercial faction gains from the reform with or without a threat. It is not secure: the landed faction loses 2.25 and could offer more than the 1.25 its partner gains. A change in who decides, such as a vote for those who benefit, would lock the reform in. I would switch if the threat were permanent or the landed faction could pay.

</details>

## Flashback

**From Lesson [6.3](06-03-culture-or-institutions.md) (Culture or institutions?):** *(Formal (a) · Exegetical (b).)* An invented study of Tirmaghan's regions, designed like Tabellini's, has two historical instruments for trust, unrelated to each other. One more unit of old literacy goes with 2 more points of trust today and 6 more of income. One more unit of old limits on rulers goes with 5 more points of trust and 15 more of income.

(a) What effect of one point of trust on income does each instrument imply? Now suppose the true effect is 1. How much of the 6 and of the 15 came by another road, and why do the two instruments still agree?

(b) The author writes: "Two unrelated instruments agree, so both are valid. So culture, not institutions, explains Tirmaghan's incomes." In 80 words or fewer, say what is wrong with each "so". For the second, grant that both instruments are valid.

<details>
<summary>Solution</summary>

(a) *Literacy:* $6/2 = 3$. *Limits on rulers:* $15/5 = 3$.

If the true effect is 1, trust brings $2 \times 1 = 2$ of the 6 and $5 \times 1 = 5$ of the 15. The other roads bring $4$ and $10$. They agree because each error is the same size: $4/2 = 10/5 = 2$, so both report $1 + 2 = 3$.

**Must hit, strict (a):**

- 3 and 3; then 4 and 10, in the same proportion to the instruments' effects on trust.

**Must hit, strict (b):**

- Agreement is all that an over-identification test checks. It does not establish the [exclusion restriction](../reference.md#exclusion-restriction): both can be wrong by the same amount, as in (a).

- Validity would show that trust raises income. But one instrument *is* an old institution, so there culture carries history and does not start it.

- The [institutions-first rival](../reference.md#culture-versus-institutions) grants such an effect. It disputes that the effect is culture's own.

**Wrong turns:** dividing trust by income. Calling agreement worthless: had only one instrument been bad, the two should have disagreed. Concluding that institutions win, which the study does not show either.

**Model answer (b):** Agreement shows that the instruments give the same answer, not the right one. If old literacy and old limits on rulers also built skills and roads, both could overstate trust's effect equally. Grant that both are valid: trust then raises income. But limits on rulers are an institution, and on that evidence culture passes on what institutions began. The institutions-first side says just that, so "not institutions" does not follow.

</details>

## Connections

- **Backward:** The transfer nobody can be held to is [1.3](01-03-the-commitment-problem.md)'s problem, with the winners from a reform in the ruler's place. [2.4](02-04-de-jure-and-de-facto-power.md) explains where $\gamma$ comes from and how the losers can fight to raise it. In [6.4](06-04-path-dependence-and-critical-junctures.md) an arrangement lasts because everyone has adapted to it; here it lasts because someone who gains from it can stop the change. An institution can have both kinds of protection.
- **Forward:** Boss problem 6 in the [syllabus](../syllabus.md) puts this lesson to work with Module 6's evidence. How one would tell which force blocked a real reform, by a further prediction that only one of them makes, is [`empirical-political-economy` 1.1](../../empirical-political-economy/lessons/01-01-what-an-empirical-political-economy-paper-claims.md)'s subject, and bargains that fail between armed rivals for want of an enforcer are [`conflict-and-bargaining`](../../conflict-and-bargaining/syllabus.md) [4.2](../../conflict-and-bargaining/lessons/04-02-settling-civil-wars-disarmament-and-guarantees.md)'s.
- **Sideways:** [`grad-micro` 6.3](../../grad-micro/lessons/06-03-externalities-coase-theorem.md)'s bargain and [`philosophy-of-economics` 3.2](../../philosophy-of-economics/lessons/03-02-the-limits-of-pareto-and-the-compensation-tests.md)'s hypothetical payment are the two benchmarks this lesson's transfer fails to reach. [`political-economy` 3.5](../../political-economy/lessons/03-05-agenda-setters-and-veto-players.md) explains gridlock by what veto players want from policy, while here a veto player likes the policy and fears what it does to power. For organized interests in stable democracies the usual citation is Mancur Olson's *The Rise and Decline of Nations* (1982). A reform that got around its opponents by leaving them what they had is China's dual-track system, in [`economic-history` 7.5](../../economic-history/lessons/07-05-chinas-two-turns.md). Five rival explanations of the most famous collapse of all are weighed in [`roman-republic` 7.6](../../roman-republic/lessons/07-06-why-did-the-republic-fall.md). The rival explanations of the fall of the western Roman Empire are weighed in [`roman-empire` 6.5](../../roman-empire/lessons/06-05-why-did-the-west-fall.md).

## Closing the course

The course began with a claim: that rules, more than geography or trade, are the deep reason some countries are rich and others poor, and that the rules come from whoever has the power to make them (Module 1). Module 2 read democratization as an elite's way of committing itself, by handing over the right to decide, and Module 3 asked how rulers who keep that right survive, through coalitions, repression and information. Module 4 treated the state's capacity as an investment that somebody must want to make, next to the private orders that manage without it. Module 5 treated corruption and clientelism as equilibria, not as failures of character, and asked what money a ruler need not raise from his own people, from oil or from donors, does to his incentives. Module 6 asked how the past reaches the present, and why bad rules last. One problem kept returning, a promise its maker will later want to break: the ruler and the harvest ([1.3](01-03-the-commitment-problem.md)), the elite and the crowd ([2.2](02-02-why-promises-fail-and-the-franchise-does-not.md)), the challenger who cannot promise a deserter a place ([3.1](03-01-selectorate-theory.md)), the groups who cannot bind whoever governs next ([4.1](04-01-fiscal-capacity-as-an-investment.md)), the ruler and the foreign merchants ([4.3](04-03-judges-guilds-and-registries-what-legal-capacity-adds.md)), and the transfer in this lesson. The course leaves several questions open on purpose. Five of them: whether institutions are the deep cause or one of several ([1.1](01-01-what-an-institution-is-and-the-deep-determinants-claim.md), [1.5](01-05-reversal-of-fortune-and-the-rival-deep-determinants.md)); whether oil holds democracy back ([5.4](05-04-the-resource-curse-dispute.md)); whether aid works at the level of whole economies ([5.6](05-06-the-aid-effectiveness-dispute.md)); whether culture, institutions or their interaction carries the past into the present ([6.3](06-03-culture-or-institutions.md)); and whether any famous lock-in was a mistake that could have been put right at the time ([6.4](06-04-path-dependence-and-critical-junctures.md)). The [2024 economics prize](../reference.md#the-2024-prize-citation) went to Acemoglu, Simon Johnson and Robinson "for studies of how institutions are formed and affect prosperity". That is the Academy's summary of their subject, not a ruling on any of the five. From here, [`empirical-political-economy`](../../empirical-political-economy/syllabus.md) takes up identification, [`comparative-politics`](../../comparative-politics/syllabus.md) has the cases in words, and [`political-economy`](../../political-economy/syllabus.md) has the democratic counterpart, politics under rules that are already settled.
