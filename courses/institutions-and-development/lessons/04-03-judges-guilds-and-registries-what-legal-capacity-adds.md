# Institutions & Development · Lesson 4.3: Judges, guilds and registries: what legal capacity adds

> ⏱ ~15 min · Module 4: State capacity · Builds on: [1.3](01-03-the-commitment-problem.md), [4.1](04-01-fiscal-capacity-as-an-investment.md), [4.2](04-02-private-order-reputation-coalitions-and-the-cap-on-the-market.md), [`economics-of-debt` 1.3](../../economics-of-debt/lessons/01-03-pledgeable-income-collateral-and-monitors.md) · Unlocks: [4.4](04-04-bureaucrats-selection-wages-and-the-honest-official.md), [6.1](06-01-colonial-legacies-what-a-boundary-estimate-identifies.md), [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md)

## Why this matters

The lord of Lantrevo, an invented trading town, swears that foreign merchants will be safe at his fair. The tenth merchant to arrive adds half a unit a year to his tolls and carries goods worth twenty. If the lord seizes them, he loses one customer. The merchant can do this sum too, so he stays home, and the oath is worth nothing to either of them. Something has to change the sum. In late-medieval Europe, three scholars argue, it was a club of merchants.

## The idea

[4.2](04-02-private-order-reputation-coalitions-and-the-cap-on-the-market.md) ended at a [cap](../reference.md#reputation-caps-the-market): reputation works only inside a network that is a large enough share of the market. Three outsiders to a deal can loosen the cap, each by doing a job that reputation cannot do alone.

- A **[private judge](../reference.md#private-judges)** keeps the record. Paul Milgrom, Douglass North and Barry Weingast ("The Role of Institutions in the Revival of Trade", *Economics and Politics*, 1990) model the medieval [law merchant](../reference.md#law-merchant) this way. Nobody in a large community can know every trader's past. A judge who can be asked about it makes it worth each trader's while to ask before dealing, to report a cheat, and to pay a judgment, though each of these costs him something. The judge has no sheriff. He supplies the information, and lost reputation does the punishing.
- A **guild** makes a ruler's promise believable. That is the model below.
- A **court and a registry** let strangers deal with each other.

The common thread is information and commitment. When a state supplies them, the stock it builds up is its [legal capacity](../reference.md#legal-capacity), the twin of 4.1's [fiscal capacity](../reference.md#fiscal-capacity).

## Source

Adam Smith, *The Wealth of Nations* (1776), Book V, chapter III, "Of Public Debts":

> Commerce and manufactures can seldom flourish long in any state which does not enjoy a regular administration of justice; in which the people do not feel themselves secure in the possession of their property; in which the faith of contracts is not supported by law ...

**Reading.** Smith names judges, safety from seizure and enforced contracts; the clause cut here adds a state that makes debtors pay. The sentence opens his account of why a commercial people *lends to its government*: the confidence that makes merchants trust their property to a state's protection, he goes on, also makes them willing to lend to it ([`history-of-debt` 3.2](../../history-of-debt/lessons/03-02-did-1688-make-britain-creditworthy.md)).

## The model

This is a teaching version in the spirit of Avner Greif, Milgrom and Weingast's paper on the [merchant guild](../reference.md#merchant-guild) ("Coordination, Commitment, and Enforcement", *Journal of Political Economy*, 1994), not their algebra.

**Players and timing.** A ruler hosts $n$ foreign merchants each period, forever. Trade yields a total surplus $S(n) = An - n^2$, largest at $n^* = A/2$. The ruler takes a share $\lambda$ of it in tolls, $R(n) = \lambda S(n)$, and the merchants split the rest equally. After collecting tolls he may seize one merchant's goods, worth $G$ to him (4.2's letter for the same job, the one-shot gain from cheating). Everyone hears of a seizure. What differs is who reacts:

- *Bilateral reputation:* the victim never returns, and the others carry on.
- *Guild:* every merchant stays away for $L$ periods, then trade resumes.

**Payoffs.** The ruler discounts at $\delta$. A seizure adds $G$ today and costs him tolls from next period on. Losing one merchant costs $R(n) - R(n-1) = \lambda(A - 2n + 1)$ per period; an embargo costs all of $R(n)$.

**Result.** The ruler keeps faith if and only if the [tolls he would lose](../reference.md#bilateral-vs-collective-embargo) are worth more than $G$:

$$\text{bilateral:}\quad \frac{\delta}{1-\delta}\,\lambda(A-2n+1) > G, \qquad\qquad \text{guild:}\quad (\delta + \delta^2 + \dots + \delta^L)\,\lambda S(n) > G,$$

where a permanent embargo makes the second sum $\frac{\delta}{1-\delta}$. *In words:* one angry merchant threatens the ruler only with the loss of his own custom, while a guild threatens him with an empty fair.

The two threats come apart exactly where trade is most valuable. At $n^*$ one more merchant adds almost nothing to the surplus, so the ruler risks only $\lambda$ per period by robbing him, and bilateral reputation holds the fair below its efficient size. This is 1.3's [commitment problem](../reference.md#commitment-problem) again: a ruler who *can* seize cannot promise not to, and he is poorer for it. He gains from a guild that can punish him. The game repeats under both regimes; it is the organization that makes the difference, which is the paper's point.

**Comparative statics.** The largest fair that bilateral reputation supports grows with $\delta$, $\lambda$ and $A$ and shrinks with $G$. A higher toll share helps because it gives the ruler more to lose, which is 1.2's [encompassing interest](../reference.md#encompassing-interest).

**Where the model runs out.** It assumes the guild can hold its own members to the embargo. Yet an embargo makes breaking it attractive. A member who slips back to trade alone earns $(1-\lambda)(A-1)$, more than the $(1-\lambda)(A-n)$ he made at the full fair. So the guild needs a sanction of its own, and the [shortest embargo that works](../reference.md#shortest-credible-embargo) is the easiest to hold. The model also contains no court: the ruler is the only authority in it.

## The argument

What does the state add?

**P1.** Private order works only as far as its records or its embargo reach. *[theoretical]* *In words:* someone has to know you, and be able to hurt you.

**P2.** A public registry shows anyone what has already been promised or pledged, and a court enforces a judgment against anyone in its territory. *[conceptual]* *In words:* a stranger can check up on you, and collect from you.

**P3.** Firms that can rely on courts deal more readily with new partners. *[empirical]* *In words:* confidence in a judge gets the first order placed.

**P4.** That difference is the work of the courts, not of something else that makes some managers confident. *[identifying]* *In words:* faith in judges is not just good luck with customers under another name.

**P5.** Legal capacity is an investment, typically a [complement of fiscal capacity](../reference.md#fiscal-and-legal-capacity-complements). *[theoretical]* *In words:* enforced contracts enlarge the economy a state can tax, and a state that can tax more gains more from enlarging it.

**∴ C.** Legal capacity extends trade beyond networks, and a government with insecure power or narrow institutions tends to build less of it, as it builds less fiscal capacity.

P5 is Timothy Besley and Torsten Persson's ("The Origins of State Capacity", *American Economic Review*, 2009): common interests such as external war, political stability and inclusive institutions all raise investment in both kinds of capacity.

Three other courses lean on P2. [Collateral](../../economics-of-debt/reference.md#collateral) supports a loan only where a court will seize it and a [registry shows who has a prior claim](../reference.md#registry-as-information). The [Coase theorem](../../grad-micro/reference.md#coase-theorem) starts from property rights that are defined and enforced ([`grad-micro` 6.3](../../grad-micro/lessons/06-03-externalities-coase-theorem.md)). The US [Contracts Clause](../reference.md#contracts-clause-as-commitment) binds the lawmaker, as a constitutional promise that states will not impair contracts already made ([`constitutional-law` 4.2](../../constitutional-law/lessons/04-02-economic-liberty-lochner-the-contracts-clause-and-1937.md)).

**The rival** denies P4. Managers who trust the courts may be the ones with reliable partners, or in well-run regions. Then belief in courts and trust in new customers rise together, and neither causes the other.

## The evidence

**Courts today.** Simon Johnson, John McMillan and Christopher Woodruff ("Courts and Relational Contracts", *Journal of Law, Economics, and Organization*, 2002) use a survey of firms in post-communist countries. They *compare* firms whose managers believe the courts are effective with firms whose managers do not. The *identifying assumption* is P4: a manager's belief is not itself a product of the firm's partners or region. They *find* that belief in courts goes with more trust in new customers and more willingness to try new suppliers, above all where a relationship needs specific investment. Relationships sustain existing dealings, and [workable courts help new ones start](../reference.md#courts-and-new-partners). The finding describes firms in post-communist economies, not firms everywhere.

**The medieval cases.** Greif, Milgrom and Weingast read the guilds' history as fitting their theory: guilds secured alien merchants' property and trade expanded. Roberta Dessí and Sheilagh Ogilvie ("Social Capital and Collusion", working paper, 2003) model guild and ruler as colluding, and report that the record supports collusion against the commitment story. Jeremy Edwards and Ogilvie (*Explorations in Economic History*, 2012) argue that contracts at the Champagne fairs, the law merchant's setting, were enforced by public institutions, not private ones. The models stand whoever is right. What is contested is whether these cases are instances of them.

**The crux.** P4: whether a manager's belief in the courts *causes* trust in new partners, or *marks* surroundings that produce both.

**What would move it.** Court quality that changes for reasons unrelated to the firm, such as a reform that reaches some regions before others. If trust in new partners rose first where the courts improved first, the rival would be embarrassed; if it did not, P3 would lose its causal reading. Meanwhile, a defender can point to the pattern: general optimism should raise trust in old and new partners alike, not mainly in new ones. The rival can answer that a well-run region also helps most with strangers. Reforms that arrive place by place are the design of [`empirical-political-economy` 3.3](../../empirical-political-economy/lessons/03-03-staggered-adoption-and-the-political-reform-literature.md), there for other laws.

## Picture

![Two curves against the number of merchants from 1 to 10. The ruler's stake under bilateral reputation falls from 38 to 2 and crosses the seizure gain of 20 between 5 and 6 merchants. His stake under a guild embargo rises from 38 to 200.](assets/04-03-fig1.svg)

A ruler who loses only the marginal merchant has almost nothing at stake at the efficient size; a guild that can empty the fair puts all his tolls at stake.

## Worked examples

**Example 1 (clean): Lantrevo's fair.** $A = 20$, $\lambda = 0.5$, $\delta = 0.8$, $G = 20$, so $\frac{\delta}{1-\delta} = 4$.

- *Efficient size:* $n^* = 10$, with $S = 100$ and tolls of $50$.
- *Bilateral reputation:* the stake is $4(0.5)(21 - 2n)$. At $n = 5$ it is $22 > 20$; at $n = 6$ it is $18 < 20$. The largest credible fair has 5 merchants, with $S(5) = 75$ and tolls of $37.5$. The commitment problem costs $25$ of surplus, and $12.5$ of that is the lord's.
- *Guild:* at $n = 10$ a permanent embargo costs him $4(50) = 200 > 20$. Even a one-period embargo is enough: $0.8(50) = 40 > 20$.

How patient must he be to host all ten? With a permanent embargo, $\delta > 2/7 \approx 0.29$. With bilateral reputation, $\delta > 40/41 \approx 0.98$.

**Example 2 (hard): the guild closes its doors.** Six members of Lantrevo's guild use the same power to shut out four would-be entrants. Each member now earns $0.5(84)/6 = 7$, against $5$ at the full fair. Tolls fall from $50$ to $42$, and total surplus from $100$ to $84$. The guild still disciplines the lord, since $4(42) = 168 > 20$. So the body that solves his commitment problem also has a motive to restrict entry, which is the [monopoly theory of guilds](../reference.md#monopoly-theory-of-guilds). Yet the closed fair still beats the fair without a guild: the lord collects $42$, not $37.5$, and surplus is $84$, not $75$.

**Where it stops.** With equal shares each exclusion raises every remaining member's income, so nothing in the model says that six is where they stop. At four members surplus is $64$, less than with no guild at all. How far a historical guild went, and why, is a question about its entry rules and fees, which the model does not contain.

## Watch out

- **You might think** the law merchant was a state court, **but actually**, in Milgrom, North and Weingast's model, it is a private one: the judge informs, and lost reputation punishes.
- **You might think** a guild is either a remedy or a cartel, **but actually** the same power to withhold trade serves both uses (Example 2).
- **You might think** the finding says courts replace relationships, **but actually** it says relationships sustain existing dealings and courts help new ones begin.
- **You might think** more legal capacity means better government, **but actually** a court that can seize a defaulter's machine can also seize an opponent's. Capacity is a tool, as in 4.1.

## One-liner

> A judge keeps the record, a guild makes the ruler's promise costly to break, and a court with a registry lets strangers deal, but each is only as good as whatever holds the enforcer to the job.

## Problems

**P1 (🟢)** *(Formal.)* A ruler hosts $n$ foreign merchants each period, forever. Total surplus is $S(n) = 16n - n^2$ per period, and he takes the share $\lambda = 0.5$ in tolls. In any period, after collecting that period's tolls, he can seize one merchant's goods, worth $G = 15$ to him. He discounts at $\delta = 0.75$.

(a) Find the efficient number of merchants. Then suppose only a robbed merchant stays away, forever, while the others keep coming. Find the largest number of merchants the ruler can credibly host.

(b) Now a guild answers any seizure with a permanent embargo by all merchants. Does it sustain the efficient number? How much surplus per period does it add compared with (a)?

**P2 (🟡)** *(Formal (a) · Exegetical (b).)* The same setup with $S(n) = 12n - n^2$, $\lambda = 0.25$, $\delta = 0.7$ and $G = 15$, at the efficient $n = 6$. The guild's embargo lasts $L$ whole periods, starting the period after a seizure, and then all six return.

(a) Find the shortest embargo that keeps the ruler honest. Then show that at $\delta = 0.6$ no embargo works, however long.

(b) The merchants split their share of the surplus equally. Compute what one member earns per period at the full fair, and what he would earn by slipping back to trade alone during the embargo. In 60 words or fewer, say what these numbers require of the guild, and why it would not make the embargo longer than it has to be.

**P3 (🔴)** *(Exegetical.)* Nobrava, an invented country, has opened an online registry of claims on movable goods: machines, stock, unpaid invoices. A client note from Kettlewand Capital, an invented bank, says:

"Any lender can now see in seconds whether a lathe is already pledged to someone else. Nobrava's small firms have lathes and no loans, because until now nobody could check. We expect lending to small firms to double within three years."

In 150 words or fewer: say what the registry supplies; name what else a loan against a lathe needs that the note leaves out; state what the note assumes about why small firms lack credit now, with one rival explanation; and say why "double within three years" does not follow.

<details>
<summary>Solutions</summary>

**P1** *(Formal.)*

(a) *Efficient size.* The $n$-th merchant adds $S(n) - S(n-1) = 16 - 2n + 1 = 17 - 2n$, which is $+1$ at $n = 8$ and $-1$ at $n = 9$. So $n^* = 8$.

*Credible size.* Seizing gains $15$ once and loses $\lambda(17 - 2n)$ every period from the next one on. With $\frac{\delta}{1-\delta} = 3$, the ruler keeps faith if and only if

$$3(0.5)(17 - 2n) > 15.$$

At $n = 3$ the left side is $1.5(11) = 16.5 > 15$. At $n = 4$ it is $1.5(9) = 13.5 < 15$. The left side falls with $n$, so the largest credible number is $3$.

(b) At $n = 8$, $S(8) = 64$ and tolls are $32$. A permanent embargo costs him $3(32) = 96 > 15$, so the guild sustains $n = 8$. Surplus rises from $S(3) = 39$ to $64$, a gain of $25$ per period.

**Must hit, strict:**

- The loss starts next period, so the multiplier is $\frac{\delta}{1-\delta} = 3$, not $\frac{1}{1-\delta} = 4$.

- Under bilateral reputation the ruler loses the *marginal* toll revenue $R(n) - R(n-1)$; under the guild he loses all of $R(n)$.

- $n^* = 8$; largest bilateral $n = 3$; $96 > 15$; gain $25$.

**Wrong turns:** Comparing $G$ with one period's lost tolls instead of the discounted stream: then no fair of any size looks credible. Using average tolls per merchant, $R(n)/n$, for what one departure costs; the average overstates it, and would let 5 merchants in.

---

**P2** *(Formal (a) · Exegetical (b))*

(a) Tolls at the full fair are $R(6) = 0.25(72 - 36) = 9$. An embargo of $L$ periods costs the ruler $9(0.7 + 0.7^2 + \dots + 0.7^L)$:

| $L$ | cost to the ruler | above 15? |
|---|---|---|
| 1 | 6.30 | no |
| 2 | 10.71 | no |
| 3 | 13.80 | no |
| 4 | 15.96 | yes |

The shortest embargo that works is $L = 4$.

At $\delta = 0.6$ even a permanent embargo costs him only $9 \cdot \frac{0.6}{0.4} = 13.5 < 15$, and any finite one costs less. No embargo works: this ruler is too impatient for the threat to matter.

(b) The merchants' share at the full fair is $0.75(36) = 27$ per period, or $4.5$ each. A member who trades alone earns $0.75 \cdot S(1) = 0.75(11) = 8.25$.

**Must hit, strict (a):**

- The sum starts at $\delta$, not at $1$; $L = 4$, with $L = 3$ checked and failing.

- At $\delta = 0.6$, the limit as $L \to \infty$ is $13.5$, below $15$.

**Must hit, strict (b):**

- $4.5$ at the full fair and $8.25$ alone, so the embargo itself gives each member a reason to break it.

- The guild therefore needs power over its *own* members (a fine, expulsion, loss of trading rights), or the ruler will not believe the threat.

- Each extra period costs the merchants $27$ and asks for more obedience, while adding deterrence that is not needed.

**Wrong turns:** Starting the sum in the period of the seizure, which gives $9(1 + 0.7) = 15.3$ and $L = 2$. Saying the embargo is free to the guild because, if it works, it never happens: the ruler has to believe it *would* happen.

**Model answer (b):** A member earns 4.5 at the full fair but 8.25 trading alone during an embargo, so each has a reason to slip back. The guild must be able to punish its own members, or the ruler will not fear it. Every extra embargo period costs the merchants 27 and invites more defection, and four periods already deter him.

---

**P3** *(Exegetical, strict.)*

**Must hit, strict:**

- *What it supplies:* public information about prior claims. A lender can see whether someone else comes first, so the same lathe is not pledged twice unnoticed.

- *What is missing:* enforcement. On default, a court or a lawful procedure must seize and sell the lathe, quickly enough and for enough money that the pledge is worth something. A registry records a claim; it does not collect on it.

- *What the note assumes:* that small firms lack credit because lenders could not check prior claims. One rival: the loans are risky, small loans cost too much to make, slow courts already made the pledge worthless, or firms do not want to borrow.

- *Why the number does not follow:* the reasoning gives a direction at most (more lending, if the missing information was what blocked it and enforcement works). It gives no size and no date.

**Wrong turns:** Treating the registry as if it enforced claims. Granting that every firm without a loan was turned away for lack of information. Rejecting the registry as useless: the note's direction may be right, and it is the step to a number that has no support.

**Model answer:** The registry supplies information: a lender can see whether a lathe is already pledged, so it knows its place in the queue. It does not supply enforcement. A pledge is worth lending against only if, on default, a court or a lawful procedure lets the lender seize and sell the machine within a reasonable time and at a reasonable price, and the note never mentions this. The note also assumes that small firms have no loans because nobody could check prior claims. They might instead be too risky, too costly to serve with small loans, or not asking. If information was the obstacle and enforcement works, lending should rise. But nothing in the note says how many firms were held back for that reason or how fast banks would respond, so "double within three years" is a guess attached to a mechanism, not a conclusion from it.

</details>

## Flashback

**From Lesson [4.1](04-01-fiscal-capacity-as-an-investment.md) (Fiscal capacity as an investment):** *(Formal (a) · Exegetical (b).)* Twice in invented Jarnvik the probability of war tomorrow rose from 0.05 to 0.15, as everyone knew. The first scare built no tax office. By the second, a new constitution had raised the opposition's share of transfers from $\theta = 0$ to $0.45$, and fiscal capacity grew. An invented historian: "The first generation did not believe in the danger. The second did."

Use 4.1's model, from zero capacity each time: two equal groups; an incumbent who keeps power with probability $\gamma = 0.3$ and builds capacity $\tau$ at a cost of $0.5\tau^2$ a head. Tomorrow's ruler taxes everyone, for transfers or a public good (worth 2.6 per unit in war, 1.2 in peace).

(a) Find $\tau^*$ before and after each scare. Under the first constitution, what probability of war gets anything built?

(b) In 70 words or fewer: does the historian's inference follow?

<details>
<summary>Solution</summary>

(a) *First constitution.* $1.2 < 2(1-0) = 2$, so institutions are not cohesive, and

$$MV = 1.6\phi + (1-\phi)(2 \times 0.3 - 1) = 2\phi - 0.4 .$$

At $\phi = 0.05$ that is $-0.3$ and at $\phi = 0.15$ it is $-0.1$, so $\tau^* = 0$ both times. Anything is built only if $\phi > 0.2$.

*Second constitution.* $1.2 \ge 2(1-0.45) = 1.1$: cohesive, so $\gamma$ drops out and

$$MV = 1.6\phi + 0.2(1-\phi) = 0.2 + 1.4\phi .$$

The first-order condition is $MV = 2(0.5)\tau = \tau$, so $\tau^*$ rises from $0.27$ to $0.41$.

**Must hit, strict (a):**

- $0$ and $0$; $\phi > 0.2$; $0.27$ and $0.41$. The [cohesiveness condition](../reference.md#cohesiveness-condition) is checked under each constitution.

**Must hit, strict (b):**

- It does not follow: in the model both generations see the same risk, and they still act differently.

- The first scare raised the value of capacity by 0.2, more than the second's 0.14, but it stayed below zero. That is a [weak state](../reference.md#weak-state-besley-persson): in peace the revenue becomes handouts, probably the other side's.

**Wrong turns:** claiming that the first generation *did* believe in the danger: zero capacity fits belief and disbelief alike. Crediting the second generation's zeal, when it is the sharing rule that changed.

**Model answer (b):** No. The first generation could have believed in the danger and still built nothing. War was a reason to build, but peace was likelier, and in peace the tax office would probably have served its rivals. The scare raised capacity's value, though not above zero. Under the second constitution any winner funds the public good, so the same scare builds.

</details>

## Connections

- **Backward:** The ruler who cannot promise is [1.3](01-03-the-commitment-problem.md)'s, and the guild is the organized punisher that 1.3's scattered producers lacked, with one shared answer to what counts as a breach and what follows it. Smith's sentence runs from secure rules to commerce, the reverse of his passage in [1.1](01-01-what-an-institution-is-and-the-deep-determinants-claim.md). [4.2](04-02-private-order-reputation-coalitions-and-the-cap-on-the-market.md)'s [multilateral punishment](../reference.md#multilateral-punishment) disciplines an agent; here the same idea disciplines a sovereign. [4.1](04-01-fiscal-capacity-as-an-investment.md) supplies the investment logic behind P5.
- **Forward:** Courts are staffed by people who can be bribed, and [4.4](04-04-bureaucrats-selection-wages-and-the-honest-official.md) asks what an honest official costs. [6.1](06-01-colonial-legacies-what-a-boundary-estimate-identifies.md) puts P4's question, what exactly a comparison identifies, to colonial borders. [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md) uses the Coase theorem as a benchmark for institutional reform.
- **Sideways:** [`economics-of-debt` 1.3](../../economics-of-debt/lessons/01-03-pledgeable-income-collateral-and-monitors.md) shows what collateral does once a court will enforce it. [`history-of-debt` 3.2](../../history-of-debt/lessons/03-02-did-1688-make-britain-creditworthy.md) asks the guild's question of a king and his lenders. [`philosophy-of-law` 1.2](../../philosophy-of-law/lessons/01-02-being-obliged-vs-having-an-obligation.md) treats contract law as a set of [power-conferring rules](../../philosophy-of-law/reference.md#power-conferring-rule), which give private people the means to bind themselves.
