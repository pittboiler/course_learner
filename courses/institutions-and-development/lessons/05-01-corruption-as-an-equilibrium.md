# Institutions & Development · Lesson 5.1: Corruption as an equilibrium

> ⏱ ~15 min · Module 5: Corruption, clientelism and unearned revenue · Builds on: [4.4](04-04-bureaucrats-selection-wages-and-the-honest-official.md), [`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md), [`grad-micro` 6.1](../../grad-micro/lessons/06-01-monopoly-price-discrimination.md), [`grad-micro` 6.2](../../grad-micro/lessons/06-02-oligopoly.md), [`grad-game-theory` 6.4](../../grad-game-theory/lessons/06-04-evolutionary-game-theory.md) · Unlocks: [5.2](05-02-clientelism-and-vote-buying.md), [5.5](05-05-aid-as-unearned-revenue.md), [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md)

## Why this matters

An importer in Bodranth, an invented country, needs a licence. Suppose one official sells it. Now suppose instead that two officials must each stamp it, and each names his own price. The second importer pays more, fewer licences are sold, and the two officials *together* pocket less than the one did alone. Nobody in the second story is greedier. What changed is who sets the bribe.

## The idea

In this lesson *corruption* means one thing: an official sells a government good he controls (a licence, a permit, a stamp) for a personal payment. Sandel's [commodification](../../philosophy-of-economics/reference.md#commodification) argument and the quid pro quo of [*Buckley*](../../constitutional-law/lessons/06-05-money-in-politics-buckley-to-citizens-united.md) use the word for other things.

An official with a stamp nobody else can supply is a small monopolist. That is the starting point of [Andrei Shleifer and Robert Vishny](../reference.md#shleifer-vishny-corruption-model) ("Corruption", *Quarterly Journal of Economics*, 1993). They argue two things. How government is [organized](../reference.md#structure-versus-level-of-corruption) largely determines how much corruption there is, and weak governments that cannot control their agencies get the most. And because bribery is illegal and must be hidden, it distorts more than a tax does. The model below is about the first claim. Neither claim is that bribes "grease the wheels".

[4.4](04-04-bureaucrats-selection-wages-and-the-honest-official.md) took the bribe as given and asked when one official refuses it. Here he has stopped refusing. First he chooses the bribe; then his chance of being caught depends on how many others are doing the same.

## The model

**Players and timing.** An official controls a licence. He posts a bribe $b$ per licence, then buyers decide. At a total price $P$ they buy $q = A - P$ licences, and everyone knows this. The official price is $p_0$, with $0 < p_0 < A$.

**Payoffs.** The official keeps $bq$. What the buyer pays depends on where the official price goes.

*[Without theft](../reference.md#corruption-without-theft)*, the official remits $p_0$ to the treasury and adds his bribe on top, so $P = p_0 + b$. He maximizes $b(A - p_0 - b)$, which gives

$$b = \frac{A - p_0}{2}, \qquad q = \frac{A-p_0}{2}, \qquad P = \frac{A + p_0}{2}.$$

This is the monopoly problem of [`grad-micro` 6.1](../../grad-micro/lessons/06-01-monopoly-price-discrimination.md) with $p_0$ as the marginal cost: it is what he must hand over for each licence he sells.

*[With theft](../reference.md#corruption-with-theft)*, he issues the licence off the books and the treasury gets nothing, so $P = b$. He maximizes $b(A - b)$, which gives $b = q = P = A/2$.

**Result 1 (theft lowers the price).** Moving from corruption without theft to corruption with theft cuts the buyer's price by $p_0/2$ and raises the official's take from $(A-p_0)^2/4$ to $A^2/4$. *In words:* once the treasury is cut out, buyer and official both gain at its expense.

That changes who has a reason to complain. Without theft the buyer always pays more than the official price. With theft he pays $A/2$; if $p_0 > A/2$, that is less than an honest official would charge him, and he has no reason to report anyone.

**[Independent bribe-takers](../reference.md#independent-bribe-takers).** Now let $n$ officials each control a stamp the buyer cannot do without. Each sets $b_i$ at the same time, taking the others' bribes as given. Write $K$ for the total bribe at which sales stop: $A - p_0$ without theft, $A$ with it. Then $q = K - \sum_j b_j$, and official $i$ maximizes $b_i(K - B_{-i} - b_i)$, where $B_{-i}$ is the others' total. His best response is $b_i = (K - B_{-i})/2$. Rearranged, $b_i = K - \sum_j b_j$, the same number for everyone, so in the only equilibrium with any sales $b_i = K/(n+1)$.

| | One official sets every bribe | $n$ officials set their own |
|---|---|---|
| Total bribe per licence | $K/2$ | $nK/(n+1)$ |
| Licences sold | $K/2$ | $K/(n+1)$ |
| Officials' total take | $K^2/4$ | $nK^2/(n+1)^2$ |

**Result 2 (structure).** For every $n \ge 2$, independent bribe-setting means a higher total price, fewer licences *and a lower total take* than one [coordinated bribe-setter](../reference.md#bribe-as-a-monopoly-price). *In words:* each official ignores the sales his bribe costs the others, so together they overcharge even by their own lights.

The take is lower because $K/2$ is the total bribe that maximizes $B(K-B)$, and $nK/(n+1)$ overshoots it. As $n$ grows, sales and the total take both go to zero. This is [complementary monopoly](../reference.md#complementary-monopoly), and Augustin Cournot had it in 1838, with copper and zinc sold separately to make brass:

> An association of monopolists, working for their own interest, in this instance will also work for the interest of consumers, which is exactly the opposite of what happens with competing producers.

(*Researches into the Mathematical Principles of the Theory of Wealth*, ch. IX, trans. Bacon, 1897.) So do not carry over the Cournot of [`grad-micro` 6.2](../../grad-micro/lessons/06-02-oligopoly.md), whose firms sell *substitutes* and together produce more than a monopolist. Sellers of *complements* produce less. Michael Heller (1998) called the general pattern, too many holders of a right to exclude and a resource left underused, the [tragedy of the anticommons](../reference.md#tragedy-of-the-anticommons).

**[Multiple equilibria in honesty](../reference.md#multiple-equilibria-in-honesty).** So far the official was corrupt by assumption. Now take a large population of officials, of total size 1, of whom a share $m$ take bribes. A bribe is worth $b$. An agency can investigate a mass $a$ of bribe-takers, so each is caught with probability $\min(1, a/m)$ and then pays a fine $F$. Honesty pays 0; bribe-taking pays

$$u(m) = b - F\min\left(1, \frac{a}{m}\right).$$

**Result 3 (two self-confirming outcomes).** If $aF < b < F$, everyone honest and everyone corrupt are both stable equilibria, separated by an unstable [tipping point](../reference.md#corruption-tipping-point) $m^* = aF/b$. *In words:* the more officials take bribes, the thinner enforcement is spread, so corruption is safest where it is most common.

Check the ends. If nobody takes bribes, a lone taker is caught for certain, and $b < F$ deters him. If everybody does, each is caught with probability $a$, and $b > aF$ keeps him at it. In between, let officials drift toward whichever choice pays more. Below $m^*$ corruption dies out, and above it corruption spreads, like the two basins of the [Stag Hunt](../../grad-game-theory/reference.md#evolutionarily-stable-strategy-ess) in [`grad-game-theory` 6.4](../../grad-game-theory/lessons/06-04-evolutionary-game-theory.md). The parameters do not pick the outcome. Where officials start does, and so does what they expect of each other.

**Comparative statics.** A larger fine or a larger agency raises $m^*$, which widens the range from which corruption dies out; $a > b/F$ removes the corrupt equilibrium altogether. Short of that, extra capacity moves nobody who starts at $m = 1$. A [one-off crackdown](../reference.md#big-push-anticorruption) that takes $m$ below $m^*$ does, and its effect outlasts it.

This version is the lesson's own simplification; the idea is usually credited to Jens Andvig and Karl Ove Moene ("How Corruption May Corrupt", *Journal of Economic Behavior and Organization*, 1990). Jean Tirole (1996) explains persistence by history instead: a group's past conduct marks its new members' [collective reputation](../reference.md#collective-reputation).

**Measurement.** [Perception indices](../reference.md#perception-index) aggregate what experts and businesses believe. Transparency International's Corruption Perceptions Index 2025 combines 13 such sources into a 0–100 score for 182 countries; the World Bank's Control of Corruption indicator is another perception aggregate. Paolo Mauro's (1995) link between corruption and lower investment rests on indices of this kind. [Audit-based measures](../reference.md#audit-based-measure) compare the books with an independent benchmark. Benjamin Olken's (2007) [audit experiment](../reference.md#audit-probability-evidence) set the official cost of Indonesian village roads against engineers' estimates. Ritva Reinikka and Jakob Svensson (2004) traced one Ugandan school grant and found that in 1991–95 schools received on average 13 percent of it. Each covers one programme, not a country. What such measures can support is a question for [`empirical-political-economy`](../../empirical-political-economy/syllabus.md) [5.1](../../empirical-political-economy/lessons/05-01-measuring-corruption.md)–[5.2](../../empirical-political-economy/lessons/05-02-audits-transparency-and-electoral-punishment.md).

**Where the model runs out.** Result 2 needs every stamp to be *necessary* and every bribe to be set *independently*. If two officials can each issue the whole licence, they are substitutes, and they undercut each other as in Bertrand competition. If a hierarchy coordinates its officials' bribes, the overcharging disappears; that is a claim about prices, not advice to centralize corruption. Result 3 needs enforcement capacity that does not grow with the problem.

National indices cannot test Result 2, since they report a level and not who sets the bribes. Olken and Patrick Barron ("The Simple Economics of Extortion", *Journal of Political Economy*, 2009) came closer. Their surveyors rode on 304 truck trips in two Indonesian provinces and saw over 6,000 illegal payments. They [compare payments](../reference.md#market-structure-of-bribes) as the number of police and military checkpoints changed, assuming that whatever changed it did not move bribes in some other way. The number of checkpoints did affect the bribes, and the working-paper version reads the pattern as consistent with a chain of monopolists each adding a markup. Whether that carries over from roads to ministries is open.

## Picture

![Two panels against the number of independent stamp-holders, one to five, for demand of 20 minus the price. Left: the buyer's total price climbs from 10 to 16.67 while licences sold fall from 10 to 3.33. Right: the officials' total take falls from 100 to 55.56, below the dashed line at 100 that marks one coordinated bribe-setter.](assets/05-01-fig1.svg)

Each extra stamp-holder makes the licence dearer and the officials, taken together, poorer.

## Worked examples

**Example 1 (clean): Bodranth's import licence.** Demand is $q = 20 - P$ and the official price is $p_0 = 6$.

- *Without theft:* $b = (20-6)/2 = 7$, so $P = 13$ and $q = 7$. The official takes $49$, the treasury $42$.
- *With theft:* $b = 20/2 = 10$, so $P = 10$ and $q = 10$. The official takes $100$, the treasury nothing.
- *With theft, two independent stamps:* $b_i = 20/3 \approx 6.67$, so $P \approx 13.33$ and $q \approx 6.67$. Each takes $44.44$, together $88.89 < 100$.

The buyer prefers theft to the markup, $10$ against $13$. He would still rather pay an honest official $6$, so here theft alone does not buy his silence. At an official price of $12$ it would.

**Example 2 (hard): Cindravel's customs service (invented).** Here $b = 5$, $F = 8$ and $a = 0.3$. Since $aF = 2.4 < 5 < 8$, both extremes are stable, with $m^* = 2.4/5 = 0.48$. A lone bribe-taker gets $5 - 8 = -3$; one among many gets $5 - 2.4 = 2.6$.

Suppose everyone is corrupt and the government doubles the agency for good, to $a = 0.6$. Bribe-taking still pays $5 - 4.8 = 0.2$, so nobody stops. All that has moved is the tipping point, to $0.96$. Only above $a = 5/8 = 0.625$ does the corrupt equilibrium vanish.

A temporary surge to $0.65$ is enough. With everyone corrupt, bribe-taking pays $5 - 5.2 = -0.2$, so officials begin to stop, and each one who stops raises the odds against the rest. Once $m$ is below $0.48$ the agency can shrink back to $0.3$: at $m = 0.4$ detection is $0.75$ and bribe-taking pays $-1$.

Here the model stops giving an answer. Nothing in $b$, $F$ or $a$ says which equilibrium Cindravel is in, or how long the surge must last. That depends on history and on how fast officials revise what they expect of each other.

## Watch out

- **You might think** a lower price means less harm. Under theft the buyer's gain comes out of the treasury, which in Example 1 goes from $42$ to $0$. Nor is the bribe itself the loss: it is a transfer ([`political-economy` 4.5](../../political-economy/lessons/04-05-rent-seeking-contests.md)). The loss is the licences never issued.
- **You might think** more hands out means more bribe money. The total bribe *per licence* rises with $n$, but so many buyers leave that the total take falls.
- **You might think** Result 2 recommends one big bribe-taker. It ranks two corrupt arrangements and says nothing for either against an honest sale.
- **You might think** a corruption index measures corruption. It measures perceptions, and where two countries' published intervals overlap it does not tell them apart.

## One-liner

> A bribe is a price: separate officials overcharge even by their own lights, and because enforcement thins out as corruption spreads, honesty and corruption can each sustain itself.

## Problems

**P1 (🟢)** *(Formal.)* Demand for an export permit is $q = 36 - 2P$, where $P$ is the total price a buyer pays. The official price is $6$ and is remitted to the treasury. Two officials must each approve the permit. Each adds his own bribe, at the same time as the other and taking the other's as given.

(a) Find each bribe, the total price, the quantity, each official's take and the treasury's revenue.

(b) Now one official sets a single bribe for both approvals. Recompute, and say who gains from the change.

**P2 (🟡)** *(Formal (a)–(b) · Formal and exegetical (c).)* Take the honesty model with $b = 4$, $F = 10$ and an agency that can investigate a mass $a = 0.3$ of bribe-takers. Officials drift toward whichever choice pays more.

(a) Find every equilibrium share of corrupt officials and say which are stable.

(b) Above what capacity $a$ does only the honest equilibrium survive?

(c) Everyone is now corrupt. *Plan X* is a one-year purge that cuts the corrupt share to $0.6$, after which capacity returns to $0.3$. *Plan Y* raises capacity to $0.35$ for good, with no purge. Where does each plan lead? In 60 words or fewer, say why the plan that ends does more than the plan that lasts.

**P3 (🔴)** *(Formal (a) · Exegetical (b).)* An invented memo from Crasswell, trade minister of Cindravel (also invented):

> "Five agencies must each stamp an import licence, and each asks for its own payment. I propose to abolish three of the stamps. The two agencies that remain will go on setting their own charges, as now. With two payments instead of five, the bribes on each licence will fall by three-fifths, and our officials will have that much less to gain from corruption."

(a) The licences are issued off the books, so the buyer pays only the bribes, and demand is $q = 60 - P$. Each agency sets its bribe independently. Compute the price, the quantity, each agency's take and the agencies' total take, with five agencies and with two.

(b) In 150 words or fewer, diagnose the memo. Name the model it leans on and the two assumptions that carry its prediction that bribes fall. Say what the model makes of each of its two claims in the last sentence. Say which officials lose from the reform. Then name one fact about the five agencies that, if true, would mean the reform leaves the price unchanged.

<details>
<summary>Solutions</summary>

**P1** *(Formal, strict.)*

(a) Sales stop when $P = 18$, so the total bribe at which they stop is $K = 18 - 6 = 12$. Official 1 maximizes

$$b_1\big(36 - 2(6 + b_1 + b_2)\big) = b_1(24 - 2b_1 - 2b_2).$$

The first-order condition is $24 - 4b_1 - 2b_2 = 0$, so $b_1 = 6 - b_2/2$, and by symmetry $b_1 = b_2 = 4$ (check: $K/(n+1) = 12/3$). Then $P = 6 + 8 = 14$ and $q = 36 - 28 = 8$. Each official takes $4 \cdot 8 = 32$, together $64$. The treasury gets $6 \cdot 8 = 48$.

(b) One official maximizes $b(24 - 2b)$, so $b = 6$, $P = 12$ and $q = 12$. He takes $72$ and the treasury gets $72$. Everyone gains: buyers pay $12$ rather than $14$ and buy more, the officials as a group take $72$ rather than $64$, and the treasury sells four more permits at the official price.

**Wrong turns:** Using $36$ or $30$ as $K$, which forgets the slope of $2$ or the official price. Splitting the coordinated bribe of $6$ in two and calling $3$ each the equilibrium: if the other asks $3$, the best response is $6 - 3/2 = 4.5$. Leaving out the treasury, which is a loser from independence here because the official price is remitted.

---

**P2** *(Formal (a)–(b) · Formal and exegetical (c), strict.)*

(a) $aF = 3 < 4 < 10$, so there are three equilibria. At $m = 0$ a lone bribe-taker is caught for certain and gets $4 - 10 = -6$: stable. At $m = 1$ detection is $0.3$ and bribe-taking pays $4 - 3 = 1 > 0$: stable. Between them officials are indifferent where $4 = 10(0.3/m)$, so $m^* = 0.75$: unstable, since a slightly smaller share makes corruption a loss and a slightly larger one makes it pay.

(b) The corrupt equilibrium needs $b > aF$, that is $a < 0.4$. Above $a = b/F = 0.4$ only honesty survives. At exactly $0.4$, officials who are all corrupt are indifferent.

(c) *Plan X:* at $m = 0.6$ and $a = 0.3$, detection is $0.5$ and bribe-taking pays $4 - 5 = -1$. Corruption dies out, even at the old capacity. *Plan Y:* at $m = 1$ and $a = 0.35$, bribe-taking pays $4 - 3.5 = 0.5 > 0$, so everyone stays corrupt. The tipping point moves only to $0.875$.

**Must hit, strict (c):**

- X ends at $m = 0$ and Y stays at $m = 1$, each shown by the sign of the payoff at the plan's starting share.
- X changes the *share*, taking it below $0.75$, after which each official who stops raises detection for the rest. Y changes a *parameter*, by too little to make bribe-taking a loss where everyone does it.

**Wrong turns:** Comparing $0.6$ with $0.4$: one is a share of officials, the other a capacity. Concluding that small permanent reforms never work: a permanent rise above $0.4$ would.

**Model answer (c):** The purge moves the starting point. At $0.6$ enforcement is concentrated enough that bribe-taking loses money, so corruption keeps falling after the purge ends. The permanent rise leaves everyone where they were, and with everyone corrupt it is spread too thin to make a bribe unprofitable.

---

**P3** *(Formal (a) · Exegetical (b), strict.)*

(a) With theft $K = 60$. With $n$ independent agencies, $b_i = q = 60/(n+1)$ and the price is $60n/(n+1)$.

| | Five agencies | Two agencies |
|---|---|---|
| Each bribe | $10$ | $20$ |
| Price | $50$ | $40$ |
| Quantity | $10$ | $20$ |
| Each agency's take | $100$ | $400$ |
| Total take | $500$ | $800$ |

**Must hit, strict (b):**

- The model is Shleifer and Vishny's independent bribe-takers, a complementary monopoly.
- The two assumptions: every stamp is necessary, and each agency sets its bribe independently of the others.
- First claim: the direction is right and the size is wrong. The bribes on a licence fall from $50$ to $40$, one-fifth and not three-fifths, because each surviving agency doubles its own. The memo has counted payments and not prices.
- Second claim: false in this model. The total take rises from $500$ to $800$, and each surviving agency's from $100$ to $400$.
- The three abolished agencies lose the $100$ each was taking.
- A fact that would leave the price unchanged: the five already coordinate, for instance through a ministry that sets one total and shares it. The price is then $30$ with five stamps or two. Also acceptable: the three abolished stamps were never necessary, because importers already did without them.

**Wrong turns:** Holding each bribe at $10$, which gives a price of $20$ and is the memo's own mistake. Saying that nothing improves: buyers pay less and twice as many licences are issued. Reading the result as advice to keep one corrupt agency.

**Model answer (b):** The memo leans on Shleifer and Vishny's independent bribe-takers. Its prediction needs every stamp to be necessary and every agency to set its bribe without regard to the others. The first claim has the right sign and the wrong size. The bribes on a licence fall from 50 to 40, one-fifth, because each surviving agency, with fewer other charges in the price, raises its own from 10 to 20. The second claim is backwards: with twice as many licences sold, the agencies' total take rises from 500 to 800, and each survivor's from 100 to 400. The losers inside the state are the three abolished agencies, which is where resistance should be expected. If the five already coordinated their bribes, say through a ministry that set one total and shared it, the price would be 30 before and after, and abolishing stamps would not lower it.

</details>

## Flashback

**From Lesson [4.4](04-04-bureaucrats-selection-wages-and-the-honest-official.md) (Bureaucrats: selection, wages and the honest official):** *(Formal (a) · Exegetical (b).)* Officers at invented Sablemont's three equal-sized ports are each offered a bribe of 24, once. A taker keeps this period's wage. With probability $p$ ($0.1$ north, $0.5$ middle, $0.9$ south) he is caught and dismissed from the next period, to 40 a period forever; if not, he keeps the job. Officers discount at $\delta = 0.6$. Pay rises from 60 to 80. An invented evaluation: "Takers fell from two in three to one in three. Raises work moderately well."

(a) Find the largest bribe refused at each port, before and after. If importers then start hiring dismissed officers at 60, what happens in the middle port, and what wage restores refusal?

(b) In 70 words or fewer: what does the pooled figure hide, and what would you measure before raising pay at a fourth port?

<details>
<summary>Solution</summary>

(a) An officer refuses if and only if the bribe is at most $\dfrac{\delta p(w - \bar w)}{1-\delta} = 1.5\,p\,(w - 40)$.

| Port | Ceiling at 60 | Ceiling at 80 | The offer of 24 |
|---|---|---|---|
| North | $3$ | $6$ | taken both times |
| Middle | $15$ | $30$ | taken, then refused |
| South | $27$ | $54$ | refused both times |

With $\bar w = 60$ the middle ceiling is $1.5(0.5)(80-60) = 15$ again, so officers there take the bribe. The [no-bribe wage](../reference.md#no-bribe-wage) is now $60 + \dfrac{24(0.4)}{0.6(0.5)} = 92$.

**Must hit, strict (a):**

- The six ceilings, each compared with 24; then 15 and 92.

**Must hit, strict (b):**

- Two ports did not respond, for opposite reasons. In the north takers are so rarely caught that a bigger stake hardly matters; in the south officers already refused.

- So measure the chance of being caught *and* dismissed, pay after dismissal, and the size of the bribes.

**Wrong turns:** letting dismissal bite this period. That drops the $\delta$ and puts the middle port's ceiling at 25 before the raise, so the raise seems to change nothing anywhere. Crediting the raise with the south's honesty.

**Model answer (b):** It averages three different effects. In the north a taker is almost never caught, so having more to lose barely matters. In the south officers refused already, and the raise bought nothing. Pay decided only in the middle. For a fourth port I would measure how often takers are caught and really dismissed, what they earn afterwards, and how large the bribes are.

</details>

## Connections

- **Backward:** [4.4](04-04-bureaucrats-selection-wages-and-the-honest-official.md)'s [no-bribe wage](../reference.md#no-bribe-wage) is one official's choice at a given chance of being caught. Here that chance depends on everyone else's choice, so a wage that keeps an official honest among honest colleagues can fail among corrupt ones. The bribe itself is the [monopoly](../../grad-micro/reference.md#market-structure-side-by-side) markup of [`grad-micro` 6.1](../../grad-micro/lessons/06-01-monopoly-price-discrimination.md).
- **Forward:** [5.2](05-02-clientelism-and-vote-buying.md) turns from officials who sell permits to parties that buy votes. [5.5](05-05-aid-as-unearned-revenue.md) sends outside money through offices like these. Who inside a state loses from a reform becomes [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md)'s question about [political losers](../reference.md#political-losers).
- **Sideways:** in [regulatory capture](../../political-economy/reference.md#regulatory-capture) as [`political-economy` 4.4](../../political-economy/lessons/04-04-regulatory-capture.md) models it, the legislature anticipates side deals and writes contracts that make them not worth striking, so no bribe is ever observed; Shleifer and Vishny's officials face no such contract. Whether [merit recruitment](../../political-institutions/reference.md#patronage-and-merit) goes with less corruption is [`political-institutions` 6.1](../../political-institutions/lessons/06-01-bureaucracy-merit-and-patronage.md)'s evidence. The two basins of honesty are the [evolutionary dynamics](../../grad-game-theory/reference.md#replicator-dynamics) of [`grad-game-theory` 6.4](../../grad-game-theory/lessons/06-04-evolutionary-game-theory.md) with officials in place of hunters.
