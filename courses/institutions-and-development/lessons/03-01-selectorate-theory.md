# Institutions & Development · Lesson 3.1: Selectorate theory

> ⏱ ~15 min · Module 3: The logic of political survival · Builds on: [1.3](01-03-the-commitment-problem.md), [2.4](02-04-de-jure-and-de-facto-power.md), [`international-relations` 3.3](../../international-relations/lessons/03-03-explaining-the-democratic-peace.md), [`comparative-politics` 3.6](../../comparative-politics/lessons/03-06-how-dictators-survive-coercion-and-the-palace.md), [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md) · Unlocks: [3.2](03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md), [5.3](05-03-resource-rents-and-the-rentier-state.md), [5.5](05-05-aid-as-unearned-revenue.md)

## Why this matters

The ruler of Drummaren, an invented country, stays in power through four generals. She pays each of them 2 a year. A rival who wants her job promises that each of the four insiders of *his* regime will get 26, with the same roads and courts as now. No general moves, and the ruler goes on keeping four-fifths of the budget for herself. Affection has nothing to do with it. Selectorate theory supplies the arithmetic, and its authors offer it as the answer to a puzzle: why governing well so often fails to keep a leader in office, while governing badly so often does not cost him the job.

## The idea

A leader survives by keeping a [winning coalition](../reference.md#winning-coalition), the smallest group whose support she needs, drawn from a [selectorate](../reference.md#selectorate), everyone with an institutional say in choosing leaders. That is the starting point of Bruce Bueno de Mesquita, James Morrow, Randolph Siverson and Alastair Smith ("Political Institutions, Policy Choice and the Survival of Leaders", *British Journal of Political Science*, 2002) and of their book *The Logic of Political Survival* (2003). The sizes of the two groups, $W$ and $S$, do different jobs.

- **$W$ sets the currency.** A road pleases everyone who uses it at once; a villa pleases one person. To please four generals, buy villas. To please four million voters, build roads.
- **$W/S$ sets the price.** If the coalition is a small slice of a large pool, a member who deserts is just one more candidate for the next coalition and will probably be left out. The 2002 article calls the result a "norm of loyalty": supporters stay for little, and the leader keeps the rest.

[`international-relations` 3.3](../../international-relations/lessons/03-03-explaining-the-democratic-peace.md) [glossed these terms](../../international-relations/reference.md#selectorate-theory) and used them on the democratic peace; [`comparative-politics` 3.6](../../comparative-politics/lessons/03-06-how-dictators-survive-coercion-and-the-palace.md) set the theory beside Svolik's. This lesson builds the model. In *The Dictator's Handbook* (2011) Bueno de Mesquita and Smith split the selectorate into a [nominal and a real one](../reference.md#nominal-and-real-selectorate), those with some say and those who actually choose. The model needs a single number, the size of the pool a challenger can recruit from; which set that is has to be argued case by case. (This selectorate is not the body that picks a party's candidates, and this coalition is not a legislature's [minimal winning coalition](../../political-economy/reference.md#minimal-winning-coalition).)

## The model

This is a [one-period teaching version](../reference.md#one-period-teaching-version). In *The Logic of Political Survival* the game repeats, revenue includes taxes the leader chooses, and the loyalty norm works through *future* private goods; the comparative statics in $W$ and $W/S$ have the same signs.

**Players and timing.** An incumbent controls revenue $R$. She faces a challenger, her $W$ coalition members, and a selectorate of size $S \ge W$. All of this is common knowledge. (In [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md), the democratic agency case, $W$ was the value of office and $\bar R$ the largest rent. Not here.)

1. The incumbent offers $(g, x)$: $g$ spent on a public good, $x$ to each member. The challenger, who would control the same $R$ and keep no rent, offers the bundle that is best for a member of *his* coalition.
2. Each member stays or defects. She needs all $W$ of them, so one defection puts the challenger in office. Members stay when indifferent.
3. Once in office the challenger picks his own $W$ members from the $S$. A defector is among them with probability $W/S$, the [loyalty norm](../reference.md#loyalty-norm).

**Payoffs.** Every citizen gets $2\sqrt g$ from the public good; a coalition member gets $2\sqrt g + x$. The incumbent keeps the rent $\rho = R - g - Wx$, or nothing if removed. A defector who is left out gets only the challenger's public good.

**Step 1: [the challenger's best bundle](../reference.md#challengers-best-bundle).** His budget gives $x = (R-g)/W$, so he maximizes $2\sqrt g + (R-g)/W$, which is concave in $g$. The first-order condition is

$$\frac{1}{\sqrt g} = \frac{1}{W} \quad\Longrightarrow\quad g = W^2 \quad (\text{if } W^2 \le R).$$

*Why:* one more unit of utility for every member costs $W$ in private goods, a unit each, and $\sqrt g$ in public goods, which all of them share. He [buys the public good](../reference.md#public-vs-private-goods) while it is cheaper, until $\sqrt g = W$.

**Step 2: what defecting is worth.** The defector gets the public good for sure and the private good with probability $W/S$:

$$D = 2W + \frac{W}{S}\cdot\frac{R-W^2}{W} = 2W + \frac{R-W^2}{S}.$$

**Step 3: the incumbent's cheapest match.** She must give each member at least $D$, so $x = D - 2\sqrt g$, and she maximizes $R - g - W(D - 2\sqrt g)$. The first-order condition $-1 + W/\sqrt g = 0$ gives $g = W^2$ again: she faces the same two prices as the challenger. Then $x = D - 2W$.

**Result.** For $W^2 \le R$ the [selectorate model](../reference.md#selectorate-model) has

$$g = W^2, \qquad x = \frac{R - W^2}{S}, \qquad \rho = (R - W^2)\left(1 - \frac{W}{S}\right),$$

with total private spending $W(R - W^2)/S$. *In words:* the size of the coalition fixes the public good, and the loyalty norm fixes how much of what is left [the leader keeps](../reference.md#selectorate-rent).

**Comparative statics.**

| A rise in | public good $g$ | private good $x$ | rent $\rho$ |
|---|---|---|---|
| coalition $W$ | $2W > 0$ | $-2W/S < 0$ | $-2W\left(1 - \frac{W}{S}\right) - \frac{R - W^2}{S} < 0$ |
| selectorate $S$ | $0$ | $-(R - W^2)/S^2 < 0$ | $(R - W^2)W/S^2 > 0$ |

A larger coalition makes the leader serve everyone and leaves her poorer. A larger selectorate changes no policy; it only moves money from the members to the leader. Her rent also rises with $R$, which is where [5.3](05-03-resource-rents-and-the-rentier-state.md) (oil) and [5.5](05-05-aid-as-unearned-revenue.md) (aid) pick the model up. The rent doubles as her margin of safety, the amount she could still give away under pressure; hence the prediction that small-coalition, large-selectorate leaders last. The war predictions (large-coalition leaders try harder in war and start only wars they expect to win; the same authors, *American Political Science Review*, 1999) are left to [`international-relations` 3.3](../../international-relations/lessons/03-03-explaining-the-democratic-peace.md) and [`conflict-and-bargaining`](../../conflict-and-bargaining/syllabus.md) [6.2](../../conflict-and-bargaining/lessons/06-02-winnable-wars-selection-and-the-selectorate.md).

**Where the model runs out.** The assumption doing the work is that the challenger [cannot commit](../reference.md#challenger-commitment) to keep a defector: whom he really wants is revealed only once he is in office, so inclusion is a lottery. Suppose instead a defector is kept with probability $q$. The same steps give $x = q(R - W^2)/W$ and $\rho = (R - W^2)(1 - q)$. At $q = 1$ the two leaders bid against each other like firms in a price war, and the rent is zero. So the whole rent comes from the challenger's [commitment problem](../reference.md#commitment-problem): [1.3](01-03-the-commitment-problem.md)'s logic, here working *for* the ruler.

The model also has no crowds and no coups. Bueno de Mesquita and Smith (*American Journal of Political Science*, 2010) add revolutionary threats, which a leader can meet by providing more public goods or by cutting the ones that help people coordinate, such as a free press and free assembly; they report that leaders with aid or resource rents are best placed to survive such threats.

The evidence is [disputed](../reference.md#selectorate-tests-dispute). The dispute is about the tests and the concepts, not the algebra. $W$ and $S$ are not observed; the tests use proxies. Kevin Clarke and Randall Stone (*American Political Science Review*, 2008) showed that the book's way of controlling for democracy was equivalent to leaving democracy out, so $W$ could be standing in for the rest of what democracies do; controlling for it directly, they found that most of the important findings did not survive. In the same issue Morrow and his co-authors accepted the point about method, ran new tests without it, and reported $W$ significant in the predicted direction for 28 of 31 public and private goods, explaining more of the variance than democracy's other elements for 25. Mary Gallagher and Jonathan Hanson (*Annual Review of Political Science*, 2015) go after the concepts: where an autocracy has no succession institutions that matter, they argue, selectorate and winning coalition are doubtful terms, and the measures of both are flawed.

## Picture

![Three curves against coalition size W from 1 to 12, for revenue 120 and a selectorate of 52. The public good rises as W squared from 1 to 120, where it goes flat. The leader's rent falls from 117 to zero at W of about 10.95 and stays there. Total private goods stay low throughout, peaking near 10. Dots at W equal to 4 mark a public good of 16, private goods of 8 and a rent of 96.](assets/03-01-fig1.svg)

Where the 120 goes as the coalition grows: the public good crowds out the rent, buying members is never the big item, and past $W = \sqrt{120} \approx 10.95$ the leader keeps nothing.

## Worked examples

**Example 1 (clean): Drummaren.** $R = 120$, $W = 4$ generals, $S = 52$ senior officers from whom any challenger must pick his own four.

- *Challenger:* $g = 4^2 = 16$, leaving $104$, or $26$ for each of his four. A member of his coalition would get $2\sqrt{16} + 26 = 34$.
- *Defector:* he is in with probability $4/52 = 1/13$, so $D = 8 + 26/13 = 10$.
- *Incumbent:* she must deliver 10. With $g = 16$ worth 8, the rest is $x = 2$. Private spending is $8$ and the rent is $120 - 16 - 8 = 96$. Check: $104 \times \frac{12}{13} = 96$.

The rival's 26 is real, but to a general it is a one-in-thirteen ticket, worth 2. Now let the rival be able to bind himself ($q = 1$). The incumbent must match $34$, so $x = 26$ and the rent is $120 - 16 - 104 = 0$. The commitment problem was worth 96 to her.

**Example 2 (hard): the corner.** Invented Kavelsk has $R = 120$ and a governing council of $W = 12$ drawn from an assembly of $S = 24$. The interior formula asks for $g = 144$, more than there is. At every affordable $g$ the public good is still the cheaper way to please a member ($\sqrt g \le \sqrt{120} < 12$), so the challenger spends everything on it: $g = 120$, $x = 0$. A defector then gets $2\sqrt{120} \approx 21.91$ *whether or not* he is included. With no private good to be left out of, the loyalty norm has nothing to grip. The incumbent must also offer $g = 120$, and her rent is zero. This is the [corner](../reference.md#selectorate-corner) $W^2 > R$. Just inside it, at $W = 10$, the formulas still hold: $g = 100$ and $\rho = 20 \times \frac{14}{24} \approx 11.67$.

Here the model stops giving answers. It says this leader survives by matching her rival to the last unit. It cannot say when she falls: with one period, full information and members who stay when indifferent, no incumbent in this model ever does. "Small coalitions last longer" is therefore read off the size of the rent, not off anyone's removal. Turning a thinner cushion into a shorter tenure takes shocks or hidden information, which this version leaves out.

## Watch out

- **You might think** a large selectorate makes a leader accountable, but actually only $W$ does that. Giving everyone a vote while the leader still needs only a handful of backers raises $S$ alone, and in the model that raises her rent.
- **You might think** a strong loyalty norm means a high $W/S$, or devoted supporters. It means a *low* $W/S$: supporters stay because leaving is a bad bet. The loyalty a ruler buys with favours is a different idea, and it is [3.3](03-03-repression-loyalty-and-the-information-problem.md)'s.
- **You might think** a narrow regime spends most of its budget on cronies. In Example 1 private goods take 8 of 120 and the leader takes 96: cronies are cheap when they are easy to replace.
- **You might think** $(R - W^2)(1 - W/S)$ is the book's equation, or that anyone has measured $W/S$. It is this lesson's teaching version, and empirical work uses proxies.

## One-liner

> A large coalition makes public goods the cheap way to buy support; a large selectorate makes support itself cheap, because a challenger cannot promise a deserter a place.

## Problems

**P1 (🟢)** *(Formal.)* Kavelsk a generation earlier was run by a directorate of $W = 3$ drawn from an officer corps of $S = 60$, with revenue $R = 90$. Members' utility is $2\sqrt g + x$ and the timing is the lesson's. Find the challenger's bundle, the defector's expected payoff, and the incumbent's $g$, $x$, total private spending and rent. Check that the budget adds up.

**P2 (🟡)** *(Exegetical.)* An invented country report on a later Drummaren, by the analyst Pemmerton:

> "After last spring's plot the ruler purged his council from twelve men to six. The officer corps from which any rival would have to build a council of his own is unchanged at 300, and revenue is steady at 200. A ruler who rests on half as many shoulders is a weaker ruler, and we expect him to have to spend more freely on the public to survive."

In 150 words or fewer, using the lesson's model: which parameter moved, and which way? What happens to the public good, to each remaining member's private good, to the loyalty norm and to the rent? What would have to be true, outside this model, for the report's conclusion that he is weaker to hold?

**P3 (🔴)** *(Formal (a)–(b) · Exegetical (c).)* After a coup, Kavelsk has $R = 136$, $W = 6$ and $S = 120$. An exiled opposition announces that any council member who defects to it will keep his seat with probability $q = 0.5$, not $W/S$.

(a) Show that if a defector is kept with probability $q$, then for $W^2 \le R$ the incumbent sets $g = W^2$, offers $x = q(R - W^2)/W$ and keeps $\rho = (R - W^2)(1 - q)$.

(b) Compute $g$, $x$ and the rent at $q = W/S$ and at $q = 0.5$, supposing the announcement is believed.

(c) In 100 words or fewer: why does the model set $q = W/S$ whatever the exiles announce, and what would they need for the announcement to be believed?

<details>
<summary>Solutions</summary>

**P1** *(Formal, strict on the setup.)*

*Challenger first.* He maximizes $2\sqrt g + (90 - g)/3$. The first-order condition $1/\sqrt g = 1/3$ gives $g = 9 \le 90$, so the interior case applies. That leaves $81$, or $27$ for each of his three members.

*Defector.* He is included with probability $3/60 = 0.05$, so $D = 2\sqrt 9 + 0.05 \times 27 = 6 + 1.35 = 7.35$.

*Incumbent.* She maximizes $90 - g - 3(7.35 - 2\sqrt g)$. The first-order condition $-1 + 3/\sqrt g = 0$ gives $g = 9$. Then $x = 7.35 - 6 = 1.35$, total private spending is $3 \times 1.35 = 4.05$, and

$$\rho = 90 - 9 - 4.05 = 76.95 = 81 \times 0.95 .$$

The budget adds up: $9 + 4.05 + 76.95 = 90$.

**Must hit, strict:**

- The challenger's problem is solved first, because it sets what defecting is worth.
- The incumbent's offer to a member, $2\sqrt g + x$, equals the defector's expected payoff $7.35$, not the $33$ a member of the challenger's coalition would get.

**Wrong turns:** Matching the challenger's full bundle ($x = 27$, rent zero): that forgets the lottery. Multiplying the public good by $W/S$ as well: a defector enjoys it whether or not he is included.

---

**P2** *(Exegetical, strict.)*

**Must hit, strict:**

- The coalition $W$ fell from 12 to 6. The selectorate $S = 300$ and revenue $R = 200$ did not move.
- The public good falls from $W^2 = 144$ to $36$; its value to each citizen halves, from $24$ to $12$. The report has this backwards.
- Each remaining member's private good rises, from $56/300 \approx 0.19$ to $164/300 \approx 0.55$.
- The loyalty norm strengthens: $W/S$ falls from $0.04$ to $0.02$, so a deserter is half as likely to be taken in.
- The rent rises from $56 \times 0.96 = 53.76$ to $164 \times 0.98 = 160.72$. In the model he is safer and richer.
- For the report to be right, something the model holds fixed would have to change: for example, the purged men (or frightened survivors) can organize a coup, or the pool a rival can really draw on collapses with the council (to fewer than nine, for the rent to fall below its old level).

**Wrong turns:** "Fewer supporters, so less loyalty": the norm is $W/S$, and a smaller $W$ tightens it. Treating the purge as a change in $S$. Saying the survivors are better off because $x$ rose: each one's total falls, from about $24.19$ to $12.55$, because the public good shrank.

**Model answer:** The purge cut $W$ from 12 to 6 and left $S$ and $R$ alone. In the model the public good falls from 144 to 36, not up, because with six people to please, private goods become the cheaper way once $g$ passes 36. Each survivor's private good rises from about 0.19 to 0.55. Loyalty strengthens: a deserter's chance of a place under a rival drops from 4 to 2 percent. The rent triples, from 53.76 to 160.72. So the model says he is stronger. The report could still be right if the purge changed something the model leaves out: if the ousted six keep troops and can attempt a coup, or if the survivors now fear being next and act first. The selectorate model has no coups, so it cannot rule that out.

---

**P3** *(Formal (a)–(b) · Exegetical (c).)*

(a) The challenger's bundle does not involve $q$: he maximizes $2\sqrt g + (R - g)/W$, so $g = W^2$ and each of his members gets $(R - W^2)/W$ in private goods. A defector expects

$$D = 2W + q\,\frac{R - W^2}{W}.$$

The incumbent maximizes $R - g - W(D - 2\sqrt g)$. Here $D$ is a constant to her, so the first-order condition is still $-1 + W/\sqrt g = 0$ and $g = W^2$. Then $x = D - 2W = q(R - W^2)/W$, and

$$\rho = R - W^2 - W\cdot\frac{q(R - W^2)}{W} = (R - W^2)(1 - q). \qquad \blacksquare$$

(b) In both cases $g = 36$, leaving $100$.

- At $q = W/S = 6/120 = 0.05$: $x = 0.05 \times 100/6 \approx 0.83$ and $\rho = 100 \times 0.95 = 95$.
- At $q = 0.5$: $x = 0.5 \times 100/6 \approx 8.33$ and $\rho = 100 \times 0.5 = 50$.

A believed promise would cost the incumbent 45, all of it paid to her own council.

**Must hit, strict (a)–(b):**

- $g$ stays at $W^2$: $q$ moves only the private-goods margin.
- The offer comes from the defector's expected payoff, with $q$ on the private good only.

**Must hit, strict (c):**

- The challenger's promise is made before he takes office and has to be kept after. Once in, he can fill his six seats with whomever he prefers from the 120, and nothing in the model makes him honour it. So an outsider's chance is $W/S$.
- To be believed he needs a device that binds him *after* he wins: an organization whose rules he cannot override, a third party that can enforce the deal, or defectors who hold real power of their own.

**Wrong turns:** "The exiles are lying": they may mean it today; the trouble is what they will want tomorrow. Offering a larger promise (say $q = 0.9$) as the fix: a bigger promise is no more binding.

**Model answer (c):** The promise is made before the takeover and has to be kept after it. In office the opposition needs any six of the 120 and picks the six it likes best; the defector has nothing left to sell. Foreseeing this, he rates himself one of 120 whatever was announced, so $q = W/S$. This is [1.3](01-03-the-commitment-problem.md)'s problem with the challenger as the promisor. To be believed, the exiles need something that binds them afterwards: a party whose rules can punish a leader who ignores them, an outside guarantor, or defectors who keep their own troops.

</details>

## Flashback

**From Lesson [2.4](02-04-de-jure-and-de-facto-power.md) (De jure and de facto power):** *(Formal (a) · Exegetical (b).)* In invented Maskerin five milling families gain $\Delta$ in total, shared equally, when a dispute over grain imports goes their way. Each family chooses its spending to maximize its expected share less that spending. With total spending $K$, they win if $aK \ge \eta d + \omega$: $a = 1$, $\omega$ is logistic around 0, and $d$ is 1 under democracy, 0 before it. They won 30 of 36 disputes before the franchise and 30 of 36 after; total spending per dispute rose from $1.61$ to $3.41$. An invented historian: "Same results, so the vote gave the citizens no formal power."

(a) Take $30/36$ as the equilibrium chance of winning. Find $\Delta$ and $\eta$.

(b) In 80 words or fewer: what tells against the historian, and what must you assume about the families' money to say so?

<details>
<summary>Solution</summary>

(a) One more unit of spending gains a family $\frac{\Delta}{5}\,p(1-p)$ and costs it 1, so $p(1-p) = 5/\Delta$. At $p = 5/6$ that is $5/36$, so $\Delta = 36$ under both regimes.

Winning that often takes net power $z^* = \ln\frac{5/6}{1/6} = \ln 5 \approx 1.61$, again under both. Before, $z^* = K$, which matches the recorded $1.61$. After, $z^* = K - \eta$, so $\eta = 3.41 - 1.61 = 1.80$. Each family pays $0.36$ more: $0.68$, up from $0.32$.

**Must hit, strict (b):**

- Equal results fit two readings: a vote with no weight ($\eta = 0$), and a vote whose weight the families buy back ([invariance](../reference.md#invariance-result)).

- Spending separates them. With $\eta = 0$ the families would have paid $1.61$ both times. The extra $1.80$ is the price of cancelling the vote.

- The assumption: a unit of money buys as much influence as before ($a$ unchanged). Had $a$ fallen to $0.47$ while $\Delta$ rose to about 76, the same odds and the same $3.41$ would follow with $\eta = 0$.

**Wrong turns:** Reading $\eta$ off the wins: $p^*$ does not depend on it. Claiming that the vote changed outcomes: here the offset is full.

**Model answer (b):** The spending does. Had the vote carried no weight, the families would still be paying 1.61 a dispute. They pay 3.41 and win no more often, so the extra 1.80 is the cost of cancelling the citizens' advantage. De jure power moved, and de facto power was bought to offset it. This assumes that money works as well under democracy as before. If it worked less well for a larger prize, spending could rise with $\eta = 0$.

</details>

## Connections

- **Backward:** [1.3](01-03-the-commitment-problem.md) showed a ruler harmed by her own inability to commit; here she lives off a rival's. [2.4](02-04-de-jure-and-de-facto-power.md)'s distinction decides who counts in $W$: the people whose support a leader needs in fact, whatever the constitution says.
- **Forward:** [3.2](03-02-authoritarian-power-sharing-the-ruler-and-his-coalition.md) gives the coalition a weapon this model leaves out, a coup with some chance of success, and asks what stops a ruler from shrinking the coalition once he is secure. [5.3](05-03-resource-rents-and-the-rentier-state.md) and [5.5](05-05-aid-as-unearned-revenue.md) put oil and aid into $R$.
- **Sideways:** [`political-economy` 4.1](../../political-economy/lessons/04-01-elections-as-accountability.md) is the democratic counterpart: there a voter's [retrospective cutoff](../../political-economy/reference.md#retrospective-cutoff) caps the rent, here a rival's offer does. The [public goods against targeted transfers](../../political-economy/reference.md#public-goods-vs-targeted-transfers) choice between electoral systems turns on the same public-or-private margin. The theory's rivals as an explanation of the democratic peace are in [`international-relations` 3.3](../../international-relations/lessons/03-03-explaining-the-democratic-peace.md).
