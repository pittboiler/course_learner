# Institutions & Development · Lesson 1.2: The predatory state: rulers, bandits and property rights

> ⏱ ~15 min · Module 1: Institutions as a cause · Builds on: [1.1](01-01-what-an-institution-is-and-the-deep-determinants-claim.md), [`political-economy` 5.3](../../political-economy/lessons/05-03-the-meltzer-richard-model.md), [`public-economics` 2.4](../../public-economics/lessons/02-04-second-best-and-the-marginal-cost-of-public-funds.md), [`public-economics` 8.3](../../public-economics/lessons/08-03-tax-competition.md), [`comparative-politics` 2.2](../../comparative-politics/lessons/02-02-war-made-the-state-tilly.md) · Unlocks: [1.3](01-03-the-commitment-problem.md)

## Why this matters

Thomas Hobbes, on life with no power strong enough to keep the peace (*Leviathan*, 1651, Part I, ch. XIII):

> In such condition, there is no place for Industry; because the fruit thereof is uncertain; and consequently no Culture of the Earth …

Nobody plants what a stranger will reap. So somebody has to guard the harvest, and anyone strong enough to guard it is strong enough to take it. Suppose the guard is purely selfish. Will he protect anything? What will he charge? And how far does the country end up from the best it could do? A short model answers all three.

## The idea

[1.1](01-01-what-an-institution-is-and-the-deep-determinants-claim.md) asked whether [institutions](../reference.md#institution) make countries rich. This lesson asks who makes the institutions, and starts from the bleakest answer: a [predatory state](../reference.md#predatory-state), run for its ruler's own take.

Douglass North (*Structure and Change in Economic History*, 1981) offered a [neoclassical theory of the state](../reference.md#neoclassical-theory-of-the-state). The ruler is a seller. He supplies protection and justice, is paid in revenue, and acts as a discriminating monopolist: he charges different groups different prices, held back by rivals who might replace him. The rules that maximize his revenue need not be the rules that make the country grow. Charles Tilly had a harsher comparison: his 1985 essay "War Making and State Making as Organized Crime" likens state-making to a protection racket, in which the seller of protection creates some of the danger. (His thesis that war built states is [`comparative-politics` 2.2](../../comparative-politics/lessons/02-02-war-made-the-state-tilly.md)'s, under [coercion and capital](../../comparative-politics/reference.md#coercion-and-capital).)

Mancur Olson ("Dictatorship, Democracy, and Development", *American Political Science Review*, 1993) explained why the racket can still beat anarchy. Under anarchy, competing [roving bandits](../reference.md#roving-bandit) each grab what they find. None gains by leaving anything behind, so nobody produces. Now let one bandit settle down and monopolize the theft, calling it tax. This [stationary bandit](../reference.md#stationary-bandit) will be collecting again next year, so he has a stake in how much there is to collect. Olson calls it an "encompassing interest". It is enough to make a selfish man leave people something to work for, and even build them a road.

Enough for *how much* road is the question the model settles.

## The model

The functional forms are invented for this course; the logic is Olson's.

**Players and timing.** A ruler faces many identical producers (total mass 1). Everything is common knowledge.

1. The ruler announces a tax rate $t \in [0,1]$ on output and spending $G \ge 0$ on order: guards, roads, courts. **He is held to both.**
2. Each producer sees $t$ and $G$ and chooses effort $x \ge 0$.

**Payoffs.** A unit of effort yields $A(G) = 1 + \sqrt G$ units of output, so order makes work pay, with diminishing returns. Output is $Y = A(G)\,x$ and effort costs $x^2/2$. A producer's surplus is $(1-t)A(G)\,x - x^2/2$. The ruler's payoff is net revenue, $tY - G$. Total surplus is the sum of the two.

**Step 1: producers.** The first-order condition gives $x = (1-t)A$. Hence $Y = (1-t)A^2$, and producer surplus is $x^2/2$.

**Step 2: the tax.** Gross revenue is $t(1-t)A^2$. Whatever $G$ is, this peaks at $t = 1/2$. It is [`political-economy` 5.3](../../political-economy/lessons/05-03-the-meltzer-richard-model.md)'s [Laffer curve](../../political-economy/reference.md#laffer-curve), and the [revenue-maximizing rate](../../public-economics/reference.md#revenue-maximizing-rate) $1/(1+e)$ of `public-economics` at elasticity $e = 1$. There the money came back to citizens. Here one man keeps it: a [revenue-maximizing ruler](../reference.md#revenue-maximizing-ruler).

**Step 3: order.** One more unit of $G$ costs the ruler 1 and raises output by $\partial Y/\partial G$, of which he collects the fraction $t$. He spends until

$$t\,\frac{\partial Y}{\partial G} = 1.$$

At $t = 1/2$, $Y = \tfrac12(1+\sqrt G)^2$, so the condition is $\dfrac{1+\sqrt G}{4\sqrt G} = 1$, which gives $\sqrt G = 1/3$. (Net revenue is concave in $G$, so this is the maximum.)

**Result.** The stationary bandit sets $t^* = 1/2$ and $G^* = 1/9$. He nets $1/3$, and total surplus is $5/9$. The efficient benchmark, with no tax on effort and order paid for by a lump sum, maximizes $A^2/2 - G$: it has $G = 1$ and total surplus $1$. *In words:* a selfish ruler does protect property and build order, but only until his own cut of the gain stops covering the bill, and he taxes at the revenue peak.

That cut is the [encompassing interest](../reference.md#encompassing-interest), now a number. The ruler pays the whole cost of [order](../reference.md#order-as-a-public-good-under-autocracy) and keeps $t$ of what it yields, so he stops when a unit of it still adds $1/t = 2$ units of output.

**Comparative statics.** To get better rule from a selfish man, give him a bigger stake. Let the ruler also own a share $\sigma \in [0,1]$ of producers' surplus: farms and workshops of his own. (It is a share of what is left after the cost of effort, so nobody works less because of it.) He now maximizes $t(1-t)A^2 + \sigma\,\tfrac12(1-t)^2A^2 - G$, and

$$t^*(\sigma) = \frac{1-\sigma}{2-\sigma}, \qquad G^*(\sigma) = \frac{1}{(3-2\sigma)^2}.$$

(Problem 3 asks you for the first.) The tax falls and order rises, because a tax now shrinks income that is partly his.

| Ruler's stake $\sigma$ | Tax $t^*$ | Order $G^*$ | Total surplus | Left for the producers |
|---|---|---|---|---|
| 0 | 0.50 | 0.11 | 0.56 | 0.22 |
| 1/4 | 0.43 | 0.16 | 0.64 | 0.24 |
| 1/2 | 0.33 | 0.25 | 0.75 | 0.25 |
| 3/4 | 0.20 | 0.44 | 0.89 | 0.22 |
| 1 | 0 | 1 | 1 | 0 |

This is the logic of Martin McGuire and Olson's "The Economics of Autocracy and Majority Rule" (*Journal of Economic Literature*, 1996). Their stakeholder is a ruling majority that earns part of its income in the market. It redistributes to itself less than an autocrat would. With a large enough stake, a [super-encompassing interest](../reference.md#super-encompassing-interest), it redistributes nothing and supplies the ideal amount of public goods. The table's last row is that case with one man as the owner.

**Where the model runs out.** The assumption doing the work is in bold above: the ruler is *held to* his announcement. By whom? Once the effort is spent, the crop is in the barn and he is still the strongest man in the country. This is the [fundamental political dilemma](../reference.md#fundamental-political-dilemma): whatever power secures property can also seize it. Barry Weingast ("The Economic Role of Political Institutions", *Journal of Law, Economics, and Organization*, 1995) argued that thriving markets therefore need political institutions that credibly commit the state not to confiscate. (In `comparative-politics`' terms, the taking half is [despotic power](../../comparative-politics/reference.md#despotic-power).) Drop the assumption and you have the [commitment problem](../reference.md#commitment-problem), which is [1.3](01-03-the-commitment-problem.md).

Two more assumptions matter. The ruler has no rival and producers cannot leave; Problem 2 lets them. And there is no clock. Olson argued that a ruler who expects to be gone soon will [confiscate](../reference.md#short-horizon-confiscation) any asset worth more than the taxes it would yield him in the time he has left. Since autocratic successions are uncertain, he expected few autocracies to do well for longer than a generation. That is a prediction, not a finding of this lesson. How long autocrats last, and why, is taken up in [`comparative-politics` 3.6](../../comparative-politics/lessons/03-06-how-dictators-survive-coercion-and-the-palace.md) and in Module 3.

## Picture

![Two curves of payoff against spending on order G. The upper curve, society's surplus with no tax, rises to a peak of 1 at G equal to 1. The lower curve, the ruler's net revenue at a tax of one half, peaks at one third when G is one ninth and falls after that, reaching zero at G equal to 1.](assets/01-02-fig1.svg)

Same order, two beneficiaries: the ruler sees half of what society gains, so he stops at a ninth of the spending that would be best for the country.

## Worked examples

**Example 1 (clean): where the lost surplus goes.** The ruler of Vendrigal, an invented country, faces exactly this economy, with $\sigma = 0$.

- *Outcome.* $t = 1/2$ and $G = 1/9$ give $A = 4/3$, $x = \tfrac12\cdot\tfrac43 = 2/3$ and $Y = 8/9$.
- *Shares.* Gross revenue is $4/9$; less $G$, the ruler nets $1/3$. Producers keep $x^2/2 = 2/9$. Total surplus is $5/9$.
- *Check on order.* $\partial Y/\partial G = (1-t)A/\sqrt G = \tfrac12\cdot\tfrac43\cdot 3 = 2$, and $t$ times that is $1$. ✓

Vendrigal loses $1 - 5/9 = 4/9$ against the benchmark. Remove the tax first, leaving $G = 1/9$: surplus becomes $\tfrac12\cdot\tfrac{16}{9} - \tfrac19 = 7/9$, a gain of $2/9$. This is the tax's ordinary [excess burden](../../public-economics/reference.md#excess-burden). Then raise order from $1/9$ to $1$: the other $2/9$. Taken in that sequence, the ruler's tax and his stinginess do equal damage.

Is the stinginess only a side effect of the tax, which makes order less productive? No. A benevolent planner stuck with $t = 1/2$ would maximize $\tfrac38 A^2 - G$ and choose $G = 9/25$, more than three times the ruler's $1/9$. The whole difference is producers' surplus, which the planner counts and the ruler does not.

**Example 2 (hard): how much of the country should he own?** Give the ruler half the surplus, $\sigma = 1/2$. Then $t = 1/3$, $G = 1/4$, $A = 3/2$, $x = 1$ and $Y = 3/2$. Gross revenue is $1/2$ and producers' surplus is $1/2$, split evenly. The ruler gets $\tfrac12 + \tfrac14 - \tfrac14 = \tfrac12$, up from $1/3$. The producers, who gave up half their surplus, keep $1/4$, up from $2/9$. Both sides gain.

Keep going to $\sigma = 1$. The tax is zero, order is at its ideal, total surplus is $1$, and the producers have nothing. In between, what they keep is $2(1-\sigma)/(3-2\sigma)^2$, which peaks at exactly $\sigma = 1/2$. Beyond that point a more encompassing ruler makes a richer country with poorer producers.

**Where it stops.** The model ranks stakes by total surplus and tells you who gets what at each. It cannot say which stake is *best* without a view on distribution, and it does not say where $\sigma$ comes from. (In McGuire and Olson's version the owner is a majority, not one man, so the last row need not leave everyone else with nothing.) Who owns the economy is itself fought over; [2.1](02-01-the-elite-the-citizens-and-the-revolution-constraint.md) begins with an elite that already holds a large share of income.

## Watch out

- **You might think the stationary bandit is a benevolent despot, but actually** he takes the most he can at every step. The road is an investment in his tax base, and it stops well short of what the country could use.
- **You might think "roving" and "stationary" describe where a ruler lives, but actually** they describe whether he expects a share of tomorrow's output. A settled ruler with no tomorrow behaves like a raider.
- **You might think a stronger state is the cure for insecure property, but actually** strength cures Hobbes's problem and sharpens the other one. Olson's later phrase for what markets need, [market-augmenting government](../reference.md#market-augmenting-government) (*Power and Prosperity*, 2000), has two halves: strong enough to protect property, and kept from taking it.
- **You might think $t = 1/2$ is a claim about autocrats, but actually** it comes from the cost function $x^2/2$. The robust claims are the two gaps: a tax at the revenue peak, and too little order.

## One-liner

> A ruler who keeps the taxes protects property only as far as his own share of the gain pays for it, and the strength that lets him protect it lets him take it.

## Problems

**P1 (🟢)** *(Exegetical.)* Three rulers from Vendrigal's (invented) past. For each, one line: is he roving or stationary in Olson's sense, and which feature decides it? For (iii), also say why the seizure is the profitable move.

(i) A band rides into a valley, strips the granaries and moves on to the next.

(ii) A lord settles in the valley, takes a fixed share of every harvest, and pays for a bridge to the market town.

(iii) A ruler who has governed from the capital for ten years learns that he will probably be overthrown within the year. He seizes the merchants' warehouses.

**P2 (🟡)** *(Formal.)* Take the lesson's economy with $\sigma = 0$, but let the producers live near a border. Any producer taxed above $0.2$ moves to the neighbouring ruler, whatever order his own ruler provides; at $0.2$ or below he stays.

(a) Find $t$, $G$, output, net revenue, producer surplus and total surplus.

(b) Compared with the ruler who faces no competition, order is lower and total surplus is higher. Explain both in 60 words or fewer.

**P3 (🔴)** *(Formal (a)–(b) · Exegetical (c).)* Now let the ruler own a share $\sigma$ of producers' surplus, with no neighbour to flee to.

(a) Show that he sets $t^* = (1-\sigma)/(2-\sigma)$ whatever $G$ is.

(b) At $\sigma = 1/3$, find $t$, $G$, output, the ruler's payoff and total surplus. (Derive $G$ from its first-order condition, not from the lesson's formula.)

(c) Edrovic, an invented economist at Vendrigal's court, writes to a foreign lender: "The ruler's new roads and courts prove that he governs for the common good." Apply the model with $\sigma = 0$. In 100 words or fewer: what explains the roads, why does the model predict too few of them, and what would raise their number?

<details>
<summary>Solutions</summary>

**P1** *(Exegetical, strict.)*

**Must hit, strict:**

- (i) *Roving.* He has no claim on the valley's future output, so he leaves nothing worth staying for.

- (ii) *Stationary.* A share of every future harvest is an encompassing interest; the bridge pays because it raises the output he taxes.

- (iii) *Stationary in form, but acting on a short horizon.* He still monopolizes the taking, but his stake in the future has shrunk to a year. Olson's comparison decides it: he confiscates because the warehouses are worth more to him seized now than the taxes they would yield in the time he expects to have left.

**Wrong turns:** Calling (ii) stationary because he is kind, or because he lives there: the deciding feature is his share of future output. Calling (iii) simply "roving": he has not moved and faces no competing thieves, and what changed is his horizon. Saying he seizes because he is cruel or desperate, with no comparison of value now against tax yield later.

---

**P2** *(Formal (a) · Exegetical (b), both strict.)*

(a) *Tax.* Any rate above $0.2$ empties the country and raises nothing. For $t \le 0.2$ producers stay and choose $x = (1-t)A$, so net revenue is $t(1-t)A^2 - G$. Since $t(1-t)$ rises until $t = 1/2$, the cap binds: $t = 1/5$, and $t(1-t) = 4/25$.

*Order.* Maximize $\tfrac{4}{25}(1+\sqrt G)^2 - G$. The first-order condition is

$$\frac{4}{25}\cdot\frac{1+\sqrt G}{\sqrt G} = 1 \quad\Longrightarrow\quad \sqrt G = \frac{4/25}{1 - 4/25} = \frac{4}{21}, \qquad G = \frac{16}{441} \approx 0.036.$$

*The rest.* $A = 25/21$, $x = \tfrac45\cdot\tfrac{25}{21} = \tfrac{20}{21}$, and $Y = Ax = \tfrac{500}{441} \approx 1.134$. Gross revenue is $\tfrac{100}{441}$, so net revenue is $\tfrac{84}{441} = \tfrac{4}{21} \approx 0.190$. Producer surplus is $x^2/2 = \tfrac{200}{441} \approx 0.454$. Total surplus is $\tfrac{284}{441} \approx 0.644$, against $\tfrac59 = \tfrac{245}{441} \approx 0.556$.

*Check:* $\partial Y/\partial G = (1-t)A/\sqrt G = \tfrac45\cdot\tfrac{25}{21}\cdot\tfrac{21}{4} = 5$, and $t \cdot 5 = 1$. ✓

**Must hit, strict (b):**

- *Order falls* because the ruler now keeps only a fifth of any extra output, so he pays for order only until the last unit adds 5 units of output, not 2. (The lower tax also makes order more productive, but not by enough: $t(1-t)$, his share of $A^2$, falls from $1/4$ to $4/25$.)

- *Total surplus rises* because the lower tax distorts effort less, and here that gain outweighs the loss of order.

**Wrong turns:** Setting $t = 1/2$ and then "capping revenue". Leaving $G = 1/9$, which was right only at $t = 1/2$. Concluding that competition is good for everything: it cuts the take and the stake together.

**Model answer (b):** The threat of exit cuts the ruler's tax to a fifth, and with it his share of whatever order produces, so he buys less of it. But producers keep four-fifths of their output and work harder. That gain is larger than the loss from thinner protection, so the total rises even though roads and courts get worse.

---

**P3** *(Formal (a)–(b) · Exegetical (c), all strict.)*

(a) Producers still choose $x = (1-t)A$: a share taken from surplus scales their payoff by $1-\sigma$ and leaves the best effort where it was. So $Y = (1-t)A^2$ and producers' surplus is $\tfrac12(1-t)^2A^2$. The ruler's payoff is

$$A^2\,m(t) - G, \qquad m(t) = t(1-t) + \frac{\sigma}{2}(1-t)^2.$$

Since $A^2 > 0$ only multiplies $m$, the best $t$ does not depend on $G$. The first-order condition is

$$m'(t) = (1-2t) - \sigma(1-t) = 0 \quad\Longrightarrow\quad 1 - \sigma = (2-\sigma)\,t \quad\Longrightarrow\quad t^* = \frac{1-\sigma}{2-\sigma}.$$

It is a maximum because $m''(t) = \sigma - 2 < 0$, and it lies in $[0, \tfrac12]$. ∎

(b) $t = \dfrac{2/3}{5/3} = \dfrac25$. Then $m = \tfrac25\cdot\tfrac35 + \tfrac16\cdot\tfrac{9}{25} = \tfrac{12}{50} + \tfrac{3}{50} = \tfrac{3}{10}$.

*Order.* Maximize $\tfrac{3}{10}(1+\sqrt G)^2 - G$: the first-order condition $\tfrac{3}{10}(1+\sqrt G) = \sqrt G$ gives $\sqrt G = \tfrac37$, so $G = \tfrac{9}{49} \approx 0.184$.

*The rest.* $A = \tfrac{10}{7}$, $x = \tfrac35\cdot\tfrac{10}{7} = \tfrac67$, $Y = \tfrac{60}{49} \approx 1.224$. Gross revenue is $\tfrac25 Y = \tfrac{24}{49}$ and producers' surplus is $x^2/2 = \tfrac{18}{49}$, of which the ruler owns $\tfrac{6}{49}$. His payoff is $\tfrac{24 + 6 - 9}{49} = \tfrac37 \approx 0.429$. Total surplus is $\tfrac{24 + 18 - 9}{49} = \tfrac{33}{49} \approx 0.673$.

**Must hit, strict (c):**

- *Why roads at all:* they enlarge the output he taxes. He spends while his share $t$ of the extra output covers the cost ($t\,\partial Y/\partial G = 1$). Benevolence is not needed, so the roads are no evidence of it.

- *Why too few:* he pays the whole cost and gets a share of the gain; the rest goes to producers and he ignores it. He builds $1/9$ against an efficient $1$.

- *What would raise the number:* a larger stake in the economy (a higher $\sigma$), or, outside the one-shot model, a longer expected tenure.

**Wrong turns:** Concluding that the ruler is *malevolent*: the model shows only that good works do not separate the two motives. Saying that a higher tax would buy more order: he is already at the revenue peak, and his share of order's gross product, $t(1-t)$, is largest there. Answering "a better ruler", which abandons the model.

**Model answer (c):** A purely selfish ruler builds roads too. They raise output, he taxes output, and he keeps building until his share of the extra output no longer covers the cost. So the roads fit a selfish ruler as well as a kind one and prove nothing about his motives. The model predicts too few because he bears the full cost and ignores producers' gain: $1/9$, against an efficient $1$. More roads would follow from a larger stake, such as owning part of the economy, or from expecting to rule long enough to collect on them.

</details>

## Connections

- **Backward:** [1.1](01-01-what-an-institution-is-and-the-deep-determinants-claim.md) treated institutions as the cause of income; here they are a ruler's choice, with a price. The tax step is [`political-economy` 5.3](../../political-economy/lessons/05-03-the-meltzer-richard-model.md)'s Laffer curve, with the revenue kept.
- **Forward:** [1.3](01-03-the-commitment-problem.md) removes the binding announcement and looks for what could replace it. [2.1](02-01-the-elite-the-citizens-and-the-revolution-constraint.md) turns the ruler's stake into an elite's share of income, [3.1](03-01-selectorate-theory.md) makes him answer to a coalition, and [4.1](04-01-fiscal-capacity-as-an-investment.md) asks when he would invest in the power to tax.
- **Sideways:** `public-economics`' [Leviathan](../../public-economics/reference.md#leviathan) (Brennan and Buchanan, 1980) is the same revenue-maximizer, met in tax competition, where rivals restrain him ([8.3](../../public-economics/lessons/08-03-tax-competition.md)). The formula $(1-\sigma)/(2-\sigma)$ is also the ideal tax of a [Meltzer–Richard](../../political-economy/reference.md#meltzer-richard-model) voter whose squared wage is a fraction $\sigma$ of the mean squared wage: a voter with a stake in the tax base and a ruler with one solve the same problem. And a ruler who supplies order out of his own share of the gain is the lone provider of a [privileged group](../../political-economy/reference.md#privileged-intermediate-latent-groups), from Olson's earlier book on collective action. Real roving bandits, some of whom were paid to go away and some to settle down, are in [`early-middle-ages` 6.2](../../early-middle-ages/lessons/06-02-the-northmen.md).
