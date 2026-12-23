# Institutions & Development · Lesson 5.2: Clientelism and vote-buying

> ⏱ ~15 min · Module 5: Corruption, clientelism and unearned revenue · Builds on: [5.1](05-01-corruption-as-an-equilibrium.md), [4.4](04-04-bureaucrats-selection-wages-and-the-honest-official.md), [1.3](01-03-the-commitment-problem.md), [`political-economy` 3.3](../../political-economy/lessons/03-03-the-commons-and-common-pool-resources.md), [`political-economy` 2.3](../../political-economy/lessons/02-03-probabilistic-voting.md) · Unlocks: [5.5](05-05-aid-as-unearned-revenue.md), [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md)

## Why this matters

Before each election the ruling party of Dunlavrin, an invented country, gives every household in a hill district a sack of rice. The ballot is secret by law. A voter with the rice already in her kitchen can vote against the party, and nobody will see her do it. So why would she vote as told? And why does the party keep paying for something it cannot check?

## The idea

If there were one election, she would take the rice and vote as she liked, and the party, knowing this, would keep its rice. What holds her is the *next* sack. Three numbers matter: what voting against her own preference costs her, how much she cares about future sacks, and the chance that the party finds out. A secret ballot shrinks the third number. It does not make it zero, because neighbours talk, small precincts publish their counts, and a party worker who has known the family for years can often guess.

[Clientelism](../reference.md#clientelism) is the wider practice: benefits given to individuals *on condition of* their political support. Herbert Kitschelt and Steven Wilkinson (*Patrons, Clients and Policies*, 2007) set it against [programmatic](../reference.md#programmatic-linkage) politics, where a benefit goes to everyone who meets a public rule, however they vote. Their volume's examples include Japan and Austria, so this is not only a story about poor countries. Vote-buying is the narrowest form. [Patronage](../../political-institutions/reference.md#patronage-and-merit) pays in public jobs, and in [`comparative-politics` 3.7](../../comparative-politics/lessons/03-07-how-dictators-survive-parties-legislatures-and-elections.md) a ruling party steers spending toward the districts that vote for it.

## The model

**Players and timing.** A party organization, the *machine*, faces one voter in an [exchange](../reference.md#clientelist-exchange) that recurs at every election, forever. At each election:

1. the machine hands over a benefit $b$, *before* the vote;
2. the voter either votes for the machine, which costs her $c$ in foregone preference ($0 < c < b$), or defects and votes as she likes;
3. the machine learns how she voted with probability $\pi$;
4. if it detects a defection it never pays her again. An undetected defector is treated as loyal.

**Payoffs.** Per election she gets $b - c$ if loyal, $b$ if she defects, and $0$ once cut off. She discounts the next election at $\delta \in (0,1)$ and knows $\pi$.

**Solving it.** This is the game of [`political-economy` 3.3](../../political-economy/lessons/03-03-the-commons-and-common-pool-resources.md)'s problem 2, so we reuse its [threshold](../../political-economy/reference.md#critical-discount-factor) and the [discounting algebra](../../grad-game-theory/reference.md#repeated-games-discounting-algebra-and-the-cooperation-threshold) of [`grad-game-theory` 3.3](../../grad-game-theory/lessons/03-03-repeated-games-finite-infinite.md). Loyalty is worth $(b-c)/(1-\delta)$ in all. A defection saves her $c$ today and, with probability $\pi$, loses that whole stream from the next election on. She stays loyal if and only if

$$c \;\le\; \delta\pi\,\frac{b-c}{1-\delta}.$$

**Result.** Let $g = \dfrac{c}{b-c}$. The exchange [enforces itself](../reference.md#clientelism-threshold) if and only if

$$\delta \ge \delta^*(\pi) = \frac{g}{g+\pi}, \qquad\text{equivalently}\qquad \pi \ge \pi^* = \frac{c(1-\delta)}{\delta(b-c)}.$$

*In words:* she votes as told when the future sacks she would lose, weighted by the chance of being caught, are worth at least what a defection saves her today.

It is also [4.4](04-04-bureaucrats-selection-wages-and-the-honest-official.md)'s [no-bribe](../reference.md#no-bribe-wage) condition, with that lesson's $p$ written $\pi$. There a wage premium kept an official honest; here the premium $b - c$ keeps a voter bought.

**Comparative statics.** $\pi^*$ rises with $c$ and falls with $b$ and $\delta$. So [ballot secrecy is a parameter](../reference.md#ballot-secrecy-as-a-parameter), not a switch. Ballots printed by the party, a phone photograph of a marked ballot, or counts published for very small precincts raise $\pi$; an official ballot marked in a screened booth lowers it. The exchange ends only if $\pi$ falls below $\pi^*$, and the machine can answer by paying more. Solve the condition for the benefit to get the [price of a vote](../reference.md#price-of-a-vote):

$$b_{\min} = c\left[1 + \frac{1-\delta}{\delta\pi}\right].$$

*In words:* a vote costs what it costs the voter, plus a markup that grows as the machine sees less.

If a vote is worth $v$ to the machine, it stops buying when $b_{\min} > v$. That is when secrecy ends the trade: not when the machine sees nothing, but when it sees too little for the price.

**[When the benefit is paid](../reference.md#timing-of-payment).** Now reverse the order: she votes, the machine checks, then it pays. If the vote is perfectly observed she needs no future at all, since $b - c > 0$ is better than nothing. Her side is a spot trade. But the *machine* now holds the vote and still has the rice. Honouring is worth $v - b$ at every election; reneging is worth $v$ once, and then nobody sells to it again. It pays if and only if its own discount factor satisfies

$$\delta_M \ge \frac{b}{v}.$$

(A smaller $b$ is an easier promise to keep, and any $b > c$ now satisfies her.)

*In words:* paying later does not remove the [commitment problem](../reference.md#commitment-problem) of [1.3](01-03-the-commitment-problem.md); it moves it from the voter to the machine.

**Who watches the voter.** Susan Stokes ("Perverse Accountability", *American Political Science Review*, 2005) models this exchange as a repeated game in which the machine *infers* votes, imperfectly, through its place in voters' social networks. The [title](../reference.md#perverse-accountability) names the reversal: the party holds the voter to account for her vote, instead of the voter holding the party to account for its record. The watching is done by [brokers](../reference.md#broker-as-agent), local party workers, and they have interests of their own. A broker can report a doubtful voter as safe, or keep some of the rice, and the party cannot easily tell: the hidden action of [`grad-micro` 5.4](../../grad-micro/lessons/05-04-moral-hazard-principal-agent.md), one level up. Stokes, Thad Dunning, Marcelo Nazareno and Valeria Brusco (*Brokers, Voters, and Clientelism*, 2013) build a theory of broker-run distribution to answer two puzzles: why parties so often reward loyal voters, whose support they have anyway, and why vote-buying has faded in most advanced democracies.

**Whom to pay.** Price is proportional to $c$, so among opponents the weakly attached are the cheap ones. ("Swing voter" has [two senses](../reference.md#swing-voter-two-senses). Here it is one person with a small $c$. In [`political-economy` 2.3](../../political-economy/lessons/02-03-probabilistic-voting.md) it is a *group* with many members near indifference, courted with a promise that is not conditional on anyone's vote; that lesson has Dixit and Londregan's [core-or-swing](../../political-economy/reference.md#core-and-swing-voter-targeting) result.) Simeon Nichter (*American Political Science Review*, 2008) points out a [second strategy](../reference.md#vote-buying-and-turnout-buying). A machine can pay its own passive supporters to turn out. It then needs to see only *whether* they voted, which a secret ballot does not hide. In Stokes's model, he notes, rewards go to moderate opponents; turnout-buying sends them to strong supporters. He argues that Stokes's Argentine survey data fit turnout-buying better, while saying that the two coexist.

**Why programmatic politics is harder to reach.** A benefit that goes to everyone who meets a rule also goes to the voter who votes against its author. It cannot be withheld, so it buys no obedience. It wins votes only if voters believe it will be delivered, which is 1.3's problem again. A party that dismantles its machine first gives up votes it can enforce for a promise nobody yet has reason to trust.

**Where the model runs out.** The assumption doing the work is that *detection means losing the benefit for good, and that she has nowhere else to go*. The threat is credible, since "no rice, vote as you like" is an equilibrium of every election. But the cut-off costs the machine her vote, and a machine known to forgive has no threat. If a rival machine would take her on, she loses less when caught and the threshold rises. The $\pi$ in the formula is really her *belief* about being seen, so a machine gains from seeming to know more than it does. And the voter here is a calculator with one fixed cost. Where the tie is also one of deference or gratitude, as it may be in the vertical patron-client networks of Putnam's southern Italy ([`social-theory` 6.3](../../social-theory/lessons/06-03-social-capital-coleman-and-putnam.md)), $c$ is not fixed. What a ballot reform did to votes an employer could watch, what campaigns against vote-buying change, and how to measure what nobody admits, belong to [`empirical-political-economy`](../../empirical-political-economy/syllabus.md) [3.2](../../empirical-political-economy/lessons/03-02-electoral-rules-changed-diff-in-diff-on-reforms.md), [4.7](../../empirical-political-economy/lessons/04-07-vote-buying-in-the-field.md) and [4.6](../../empirical-political-economy/lessons/04-06-measuring-what-nobody-admits.md).

## Picture

![Unit square with the probability that the vote is observed on the horizontal axis and the voter's discount factor on the vertical axis, drawn for a benefit of 6 and a cost of 2. A solid curve falls from 1 at zero observation through one half at 0.5 to one third at certain observation; above it the exchange holds. A dashed curve lies above the solid one, falling from 1 at one third to one third at certain observation; it is the frontier for a machine that drops every voter it has not verified. The voter with discount factor 0.8 is marked at 0.5, inside the region, and an arrow moves her left to 0.125, on the solid curve.](assets/05-02-fig1.svg)

A more secret ballot moves the voter left, and a patient voter can be moved a long way before the exchange breaks.

## Worked examples

**Example 1 (clean): Dunlavrin's rice.** A sack is worth $b = 6$, voting for the party costs her $c = 2$, and $\delta = 0.8$. The rice comes before the vote, and undetected defectors stay on the list.

- $g = 2/4 = 1/2$. Under perfect monitoring $\delta^* = \tfrac{1/2}{3/2} = 1/3$, and $0.8$ clears it easily.
- $\pi^* = \dfrac{2(0.2)}{0.8(4)} = \dfrac18$. The party needs to catch only one defection in eight.
- Check at $\pi = 0.5$. Loyalty is worth $4/0.2 = 20$. A defection is worth $6 + 0.8(0.5)(20) = 14$. She votes as told. At $\pi = 1/8$ it is worth $6 + 0.8(0.875)(20) = 20$, a tie.

**Example 2 (hard): the machine's choices.** Same voter. A vote is worth $v = 8$ to the party.

- *Secrecy improves.* Screened booths cut $\pi$ to $0.1$, below $1/8$, and six no longer holds her. The price is now $2[1 + 0.2/0.08] = 7$. That is under $8$, so the party raises the benefit and the exchange goes on. At $\pi = 0.05$ the price would be $12$, and it stops. The break-even point is $\pi = 1/12$, where the price is exactly $8$.
- *A stricter machine* [drops every voter it has not verified](../reference.md#verified-only-monitoring) as loyal. At $b = 6$, loyalty now survives to the next election only with probability $\pi$, so it is worth $(b-c)/(1-\delta\pi)$, while a defection is worth $b$ once. She is loyal if and only if $\delta\pi \ge c/b$, which needs $\pi \ge 5/12 \approx 0.417$ instead of $1/8$. Strictness hits loyal voters too, so they have less to lose.
- *Pay after the vote.* If every vote can be checked, her threshold is zero. But a promise of $6$ is believed only if $\delta_M \ge 6/8 = 0.75$.

Here the model stops. It says which side must be trusted under each arrangement, and how patient that side has to be. It does not say how patient the party is, or how closely the voters believe they are watched.

## Watch out

- **You might think** a gift before an election is a bought vote. It is vote-buying only if keeping it, or the next one, depends on *how* she votes. If it depends on *whether* she votes, it is turnout-buying; if on neither, the model has nothing to say about it.
- **You might think** a voter who does as she is told is a supporter. In the model a loyal voter would rather vote the other way: that is what $c > 0$ means.
- **You might think** a harsher machine gets more obedience. Dropping unverified voters makes loyalty worth less, so it needs *better* monitoring, not worse.

## One-liner

> A machine can buy votes it only half sees, as long as the future benefits a voter would lose, times the chance of being caught, outweigh what defecting is worth to her; secrecy works by raising the price of a vote until the machine will not pay it.

## Problems

**P1 (🟢)** *(Formal.)* In Estmarrow, an invented country, a party gives a voter a benefit of $b = 8$ before every election, forever. Voting for the party costs her $c = 2$, and she discounts elections at $\delta = 0.6$. A detected defector is never paid again; an undetected one is treated as loyal.

(a) Find the smallest $\delta$ that would sustain the exchange if every vote were seen, and the smallest $\pi$ that sustains it at $\delta = 0.6$.

(b) While the parties printed the ballots, $\pi$ was $0.5$. Uniform state-printed ballots cut it to $0.1$. Compare the value of loyalty with the value of a defection in each case, and say whether the exchange survives.

(c) Find the smallest benefit that would restore the exchange at $\pi = 0.1$. A vote is worth $12$ to the party at each election. Will it pay?

**P2 (🟡)** *(Formal (a)–(b) · Exegetical (c).)* A machine pays before each election and never again pays anyone it catches breaking the deal. Everyone discounts at $\delta = 0.75$. It learns how a person voted with probability $\pi = 0.5$, but it always sees whether she turned up.

(a) Find the smallest benefit that secures the vote of a weak opponent ($c = 1$), the vote of a strong opponent ($c = 4$), and the turnout of a passive supporter (turning up costs her $1$, and once there she votes for the party anyway).

(b) Switching an opponent moves the margin by two votes; bringing out a supporter moves it by one. Rank the three by cost per vote of margin. Then let $\pi$ fall while turnout stays visible: below what $\pi$ does the supporter become the cheapest?

(c) The machine's strategist calls the weak opponents "our swing voters". In 80 words or fewer, say how that differs from the swing group of [`political-economy` 2.3](../../political-economy/lessons/02-03-probabilistic-voting.md), both in what the word describes and in what the party offers.

**P3 (🔴)** *(Formal (a)–(b) · Exegetical (c).)* An invented memo by Dimmocke, treasurer of Estmarrow's ruling party:

> "We hand out benefits before the vote and hope. From the next election we should pay after it, once our agents have checked each ballot. Then no voter can take our money and vote against us, and the arrangement is secure."

Before the vote, the party pays $b = 8$ to a voter with $c = 2$ and $\delta = 0.8$, and sees her vote with probability $0.3$; undetected defectors are kept. Under Dimmocke's plan every vote would be checked and the benefit would stay at 8. A vote is worth $v = 12$ to the party's leader. He discounts elections at $0.95$, and survives in office to the next one with probability $0.6$; out of office he gets nothing. If he ever fails to pay, nobody sells him a vote again.

(a) Does the present arrangement hold?

(b) Can the leader credibly promise to pay 8 after the vote? Find the survival probability at which he could, and the largest benefit he can credibly promise as things stand.

(c) In 150 words or fewer, diagnose the memo. Which problem does its plan solve, and which does it create? What does it assume without saying so? What will voters who foresee the leader's choice do about a promise of 8?

<details>
<summary>Solutions</summary>

**P1** *(Formal, strict.)*

(a) $g = \dfrac{c}{b-c} = \dfrac{2}{6} = \dfrac13$. With $\pi = 1$, $\delta^* = \dfrac{1/3}{4/3} = \dfrac14$. At $\delta = 0.6$, $\pi^* = \dfrac{c(1-\delta)}{\delta(b-c)} = \dfrac{2(0.4)}{0.6(6)} = \dfrac29 \approx 0.222$.

(b) Loyalty is worth $6/0.4 = 15$ in both cases. A defection is worth $8 + 0.6(1-\pi)(15)$.

- At $\pi = 0.5$: $8 + 4.5 = 12.5 < 15$. The exchange holds.
- At $\pi = 0.1$: $8 + 8.1 = 16.1 > 15$. It fails, as $0.1 < 2/9$ says.

(c) $b_{\min} = 2\left[1 + \dfrac{0.4}{0.6(0.1)}\right] = 2 \cdot \dfrac{23}{3} = \dfrac{46}{3} \approx 15.33$. That is more than 12, so the party stops buying this vote. (At $v = 12$ it would go on paying only down to $\pi = \dfrac{2(0.4)}{0.6(10)} = \dfrac{2}{15} \approx 0.133$.)

**Wrong turns:** Carrying over the value of $g$ from `political-economy` 3.3's problem instead of computing it from these payoffs. Dropping the $(1-\pi)$ branch, so that every defector is treated as caught. Stopping at 15.33 in (c) without comparing it with what a vote is worth.

---

**P2** *(Formal (a)–(b) · Exegetical (c), strict.)*

(a) $b_{\min} = c\left[1 + \dfrac{1-\delta}{\delta\pi}\right]$ with $\dfrac{1-\delta}{\delta} = \dfrac13$.

- Weak opponent: $1\left[1 + \dfrac{1/3}{1/2}\right] = \dfrac53 \approx 1.67$.
- Strong opponent: $4 \cdot \dfrac53 = \dfrac{20}{3} \approx 6.67$.
- Supporter: turnout is always seen, so $\pi = 1$ for the act she is paid for: $1\left[1 + \dfrac13\right] = \dfrac43 \approx 1.33$.

(b) Per vote of margin: weak opponent $\dfrac56 \approx 0.83$; supporter $\dfrac43 \approx 1.33$; strong opponent $\dfrac{10}{3} \approx 3.33$. The weak opponent is cheapest, although the supporter's sack is smaller.

As $\pi$ falls, the weak opponent costs $\dfrac12\left[1 + \dfrac{1}{3\pi}\right]$ per vote of margin, and the supporter still costs $\dfrac43$. The two are equal when $1 + \dfrac{1}{3\pi} = \dfrac83$, that is $\pi = \dfrac15$. Below $0.2$ the supporter is cheapest (the strong opponent always costs four times the weak one).

**Must hit, strict (c):**

- Here "swing" describes one person with a small $c$, a weak attachment to the other side. In `political-economy` 2.3 it describes a *group* whose ideology is dense, so that many of its members are near indifference and a small gift moves many votes.
- Here the offer is private and conditional on her own vote, so it needs monitoring. There it is a transfer promised to the whole group, however each member votes.

**Wrong turns:** Using $\pi = 0.5$ for turnout. Ranking by the price of a sack and forgetting that a switched vote counts twice. In (c), saying that 2.3's swing group is the evenly divided one: that lesson warns against exactly this.

**Model answer (c):** The strategist means individuals who would mind little about voting the other way, a small $c$. In `political-economy` 2.3 the swing group is a group, the one with the highest ideological density, where a small gain moves the most votes. The offers differ too. The machine pays each person on condition of her own vote and must find out how she voted. The candidate promises a transfer to everyone in the group, whoever they vote for, and needs no monitoring.

---

**P3** *(Formal (a)–(b) · Exegetical (c), strict.)*

(a) $\pi^* = \dfrac{2(0.2)}{0.8(6)} = \dfrac{1}{12} \approx 0.083 < 0.3$. It holds.

(b) After the vote he has $v$ in hand. Paying is worth $12 - 8 = 4$ at every election; not paying is worth $12$ once. His effective discount factor is $\delta_M = 0.95 \times 0.6 = 0.57$. He pays if and only if $\delta_M \ge \dfrac{b}{v} = \dfrac23$, and $0.57 < 0.667$. The promise is not credible.

He would need a survival probability of at least $\dfrac{2/3}{0.95} = \dfrac{40}{57} \approx 0.702$. As things stand, the largest benefit he can credibly promise is $0.57 \times 12 = 6.84$.

**Must hit, strict (c):**

- The plan solves the voter's commitment problem. She cannot take the benefit and defect, because she has nothing until she has voted.
- It creates the leader's. Once the votes are cast he holds what he wanted and still has the money. The promise has moved from the voter to the machine.
- It assumes that voters will believe a leader who may be gone by the next election. (Credit also: it assumes that every ballot really can be checked, which today's $0.3$ makes doubtful.)
- Voters who foresee non-payment treat the promise of 8 as worth nothing, keep their $c$ and vote as they like. An arrangement that held is replaced by one that does not.

**Worth credit, not required:** a smaller promise would work. If every vote is checked, anything above $c = 2$ satisfies her, and he can credibly promise up to $6.84$. The memo's mistake is the pairing of this timing, this benefit and this insecure leader.

**Wrong turns:** Using $0.95$ alone as his discount factor, which clears $2/3$ and hides the point. Saying that payment after the vote can never work.

**Model answer (c):** Dimmocke's plan solves a problem the party does not have and creates one it cannot solve. At present the voter could take the benefit and defect, but a detection rate of 0.3 is well above the 0.083 needed to hold her. Paying after the vote removes her temptation and hands it to the leader: once the ballots are in, he has the votes and the money. The memo assumes without saying so that voters will trust him. He is likely enough to lose office that keeping 8 today beats all the votes he might buy later. Voters who work this out will not supply votes on credit. They will vote as they please, and the exchange ends. This is the commitment problem with the parties exchanged, and insecurity makes it worse. A smaller promise, or a safer leader, would be believed.

</details>

## Flashback

**From Lesson [4.5](04-05-taxation-and-the-fiscal-contract.md) (Taxation and the fiscal contract):** *(Formal (a) · Exegetical (b).)* In invented Pravdon a risk-neutral firm hiding income is audited with probability $a = 0.03$, and each of its $n$ employees independently gives it away with probability $r = 0.08$. A detected evader repays the tax plus a fine of 1.5 times the tax.

(a) Find the smallest firm that complies. Would a firm of 12 gain by splitting into three firms of 4, each with its own secret? If a reward for informers then raises $r$ to 0.12, what do the firms of 4 do?

(b) Receipts rise. A minister: "Our people pay because the state serves them. This is the fiscal contract." In 90 words or fewer: what else explains the rise, what does the claim need, and whose payments would help tell them apart?

<details>
<summary>Solution</summary>

(a) A firm evades if and only if $q_n(1+f) < 1$, that is, $0.97(1-r)^n > \frac{1.5}{2.5} = 0.6$.

- *At $r = 0.08$:* $(0.92)^n > 0.6186$ gives $n < 5.76$. The smallest complying firm has **6** employees.
- *Splitting:* at $n = 12$, $q = 0.643$ and $0.643 \times 2.5 = 1.61 > 1$, so the whole firm pays. At $n = 4$, $q = 0.305$ and $0.305 \times 2.5 = 0.763 < 1$. Each evades and gains $0.237t$ per unit hidden, so splitting pays.
- *At $r = 0.12$:* $0.97(0.88)^4 = 0.582 < 0.6$, so firms of 4 now comply. Firms of 3 still evade ($0.661 > 0.6$).

**Must hit, strict (a):**

- 6; yes; they comply. Each comes from comparing $q_n(1+f)$ with 1.

**Must hit, strict (b):**

- Detection explains the rise: the reward made secrets harder to keep. The [coercive account](../reference.md#coercion-or-contract) predicts it with nobody's consent.

- The claim needs an exchange: people paying *because* they get services or a say.

- The self-employed have no employees to inform on them, so the reward leaves them at $0.03 \times 2.5 = 0.075 < 1$.

**Wrong turns:** using $n = 12$ for the split firm. Calling the minister refuted: the rise fits both accounts.

**Model answer (b):** The reward explains it. Firms that could keep a secret no longer can, and they pay whatever they think of the state. The minister needs more: that people pay in return for services, and would pay less without them. Look at the self-employed. They have no employees to inform, so the reward cannot move them. If they declare more at the same audit rate, something besides detection is at work, perhaps the contract, perhaps tax morale. If they do not, the minister has shown only better detection.

</details>

## Connections

- **Backward:** the threshold is [`political-economy` 3.3](../../political-economy/lessons/03-03-the-commons-and-common-pool-resources.md)'s, and the logic is [4.4](04-04-bureaucrats-selection-wages-and-the-honest-official.md)'s: pay someone enough that being caught costs more than cheating gains. Like the bribe in [5.1](05-01-corruption-as-an-equilibrium.md), the exchange has no court behind it, so it has to enforce itself. The question of who must be trusted is [1.3](01-03-the-commitment-problem.md)'s.
- **Forward:** a machine runs on money, and [5.3](05-03-resource-rents-and-the-rentier-state.md) and [5.5](05-05-aid-as-unearned-revenue.md) ask what a government does with money it did not have to tax. [6.5](06-05-why-bad-institutions-survive-and-when-they-change.md) returns to why arrangements like this one survive.
- **Sideways:** [`political-economy` 2.3](../../political-economy/lessons/02-03-probabilistic-voting.md) has parties bidding for groups with promises nobody has to police. [`grad-micro` 5.4](../../grad-micro/lessons/05-04-moral-hazard-principal-agent.md) has the contract a party would want with its brokers. [`social-theory` 6.3](../../social-theory/lessons/06-03-social-capital-coleman-and-putnam.md) describes the same ties from the outside, as networks that run up and down rather than across. How to count bought votes that nobody will admit to is [`empirical-political-economy`](../../empirical-political-economy/syllabus.md) [4.6](../../empirical-political-economy/lessons/04-06-measuring-what-nobody-admits.md)'s problem.
