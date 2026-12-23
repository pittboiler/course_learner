# Institutions & Development · Lesson 4.2: Private order: reputation, coalitions and the cap on the market

> ⏱ ~15 min · Module 4: State capacity · Builds on: [1.3](01-03-the-commitment-problem.md), [4.1](04-01-fiscal-capacity-as-an-investment.md), [`grad-game-theory` 3.3](../../grad-game-theory/lessons/03-03-repeated-games-finite-infinite.md), [`social-theory` 6.3](../../social-theory/lessons/06-03-social-capital-coleman-and-putnam.md) · Unlocks: [4.3](04-03-judges-guilds-and-registries-what-legal-capacity-adds.md), [4.4](04-04-bureaucrats-selection-wages-and-the-honest-official.md), [6.3](06-03-culture-or-institutions.md)

## Why this matters

An eleventh-century merchant loads goods onto a ship. Across the sea an agent will sell them and send back the money. Or he will keep some and write, months later, that the price was bad. Splitting the profit, as the [commenda](../../history-of-debt/reference.md#the-commenda) of [`history-of-debt` 2.1](../../history-of-debt/lessons/02-01-commerce-around-the-prohibition.md) did, does not stop him lying about it. Suppose no court could check. Why did anyone ship?

## The idea

This is the [agency problem of long-distance trade](../reference.md#agency-problem-in-long-distance-trade), and one answer needs no state. If every merchant refuses to hire an agent who has cheated *any* merchant, one theft costs him a career. If the career is worth more than the theft, he stays honest. That is [private-order enforcement](../reference.md#private-order-enforcement): reputation and collective refusal in place of a judge.

[`social-theory`](../../social-theory/lessons/06-02-rational-choice-sociology.md) 6.2 found this logic among California ranchers, and its 6.3 named the network behind it [closure](../../social-theory/reference.md#closure); lenders use it in [`history-of-debt` 2.4](../../history-of-debt/lessons/02-04-lending-to-kings.md) and [`economics-of-debt` 6.2](../../economics-of-debt/lessons/06-02-reputation-and-eaton-gersovitz.md) ([cheat the cheater](../../economics-of-debt/reference.md#cheat-the-cheater)). This lesson adds a price and a limit: honesty has to be paid for, and it gets dearer as the network becomes a smaller part of the market.

## The model

A teaching version, simpler than Avner Greif's own merchant–agent model ("Contract Enforceability and Economic Institutions in Early Trade", *American Economic Review*, 1993).

**Players and timing.** A merchant employs an agent, period after period. Each period he pays a wage $w$, and the agent does the job honestly or also embezzles goods worth $G$. Theft is always discovered at the end of the period, and a cheater is fired from the next period on. An agent out of work earns an outside wage $\bar w < w$, and at the end of each such period some other merchant hires him, at the same $w$, with probability $h$. He discounts the future by $\delta$.

**Payoffs.** Honest employment for good is worth $V_E = w/(1-\delta)$. Being out of work is worth $V_U = \bar w + \delta[hV_E + (1-h)V_U]$, so

$$V_U = \frac{\bar w + \delta h V_E}{1 - \delta + \delta h}, \qquad V_E - V_U = \frac{w - \bar w}{1 - \delta + \delta h}.$$

**His choice.** Stealing brings $w + G + \delta V_U$; honesty brings $w + \delta V_E$. So he is honest if and only if $\delta(V_E - V_U) \ge G$.

**Result (the [no-cheat wage](../reference.md#no-cheat-wage)).** The agent is honest if and only if

$$w \ge w^*(h) = \bar w + \frac{G(1 - \delta + \delta h)}{\delta}.$$

*In words:* he must be paid a premium over his outside wage, and the premium is smallest when a cheater never works again.

Under [bilateral punishment](../reference.md#bilateral-punishment) only the victim refuses him, others hire, and $h > 0$. Under [multilateral punishment](../reference.md#multilateral-punishment) every merchant refuses a known cheater: $h = 0$ and $w^*(0) = \bar w + G(1-\delta)/\delta$. Coleman's closure and Greif's multilateral punishment are one mechanism under two names: news travels, and everyone who hears it acts. (At $h = 0$ this is [`political-economy` 3.3](../../political-economy/lessons/03-03-the-commons-and-common-pool-resources.md)'s [grim-trigger condition](../../political-economy/reference.md#critical-discount-factor) with detection certain; [4.4](04-04-bureaucrats-selection-wages-and-the-honest-official.md) makes it uncertain.)

**The [cap on the market](../reference.md#reputation-caps-the-market).** Let a share $s$ of the agent's possible employers belong to the network. Members hear of every cheat and refuse him. Outsiders have heard nothing and hire anyone at $w$; assume he is worth that much to them. Then a cheater finds work with probability $h = 1 - s$, and

$$w^*(s) = \bar w + \frac{G(1 - \delta s)}{\delta}.$$

A member to whom the agent's work is worth $V$ per period hires only if $V > w^*(s)$.

**Result (the cap).** Hiring pays a member if and only if

$$s > s^* = \frac{1}{\delta} - \frac{V - \bar w}{G}.$$

*In words:* reputation supports trade through agents only inside a network that covers a large enough share of the employers a cheat could run to.

**Comparative statics.** The no-cheat wage falls in $s$ and $\delta$ and rises in $G$. The threshold $s^*$ falls in $V$ and $\delta$ and rises in $G$: patient agents and valuable work can make do with a thinner network. What counts is its *share*. Open a route to a port full of strangers and $s$ falls though no member has left; honesty gets dearer for everyone, and below $s^*$ members stop hiring. So reputation bounds the set of people you can trade with.

**Where the model runs out.** The assumption doing the work is that news of a cheat reaches every member, with the right name attached. If letters go astray, or a cheat can take a new name, $h$ rises. The model also takes the outsiders' hiring as given. If they too found honesty too dear and cut back, a cheat would have fewer places to run and $w^*$ would fall, until merchants just broke even: some trade would survive, but not their gain from it. And why should members refuse a man who robbed somebody *else*? Greif's answer is that the [boycott enforces itself](../reference.md#self-enforcing-boycott): a man no one else will hire has less to lose, so he is dearer to keep honest, and each merchant avoids him out of self-interest. Problem 3 works this out. Whether real traders lived this way is a separate, disputed question.

## The argument

Greif's claim concerns the [Maghribi traders](../reference.md#maghribi-traders-coalition), Jewish merchants of the Muslim Mediterranean whose papers survive in the storeroom (*geniza*) of a synagogue in Old Cairo. From "Reputation and Coalitions in Medieval Trade" (*Journal of Economic History*, 1989) and the 1993 article:

**P1.** In the eleventh century these traders worked through overseas agents. *[historical]* *In words:* they had the problem.

**P2.** Courts could do little to hold such an agent to his bargain: they were slow and costly, and could not check what a cargo had fetched. *[historical]* *In words:* courts existed, but they did not solve it.

**P3.** A coalition whose members all refuse a known cheat can keep agents honest without courts. *[theoretical]* *In words:* the model above.

**P4.** What the letters show (hiring inside the group, news of agents passed around, accused men shunned by traders they had not cheated) is what a coalition predicts and enforcement by courts does not. *[identifying]* *In words:* the traces fit one mechanism and not the other.

**∴ C.** Maghribi agency relations were governed mainly by private order.

Greif adds a [contrast](../reference.md#genoese-individualist-contrast) ("Cultural Beliefs and the Organization of Society", *Journal of Political Economy*, 1994). Twelfth-century Genoese traders, on his account, punished only their own cheats and leaned on courts: "individualist" where the Maghribis were "collectivist". The words describe what traders expected of one another, not a religion. ([`history-of-debt` 2.4](../../history-of-debt/lessons/02-04-lending-to-kings.md)'s [Genoese](../../history-of-debt/reference.md#philip-ii-and-the-genoese-asientos), who did act as a coalition, are bankers four centuries later.)

**The rival.** Jeremy Edwards and Sheilagh Ogilvie ("Contract Enforcement, Institutions, and Social Capital: The Maghribi Traders Reappraised", *Economic History Review*, 2012) deny P2 and P4. The Maghribis, they argue, used the formal legal system to enforce agency agreements. Some did form a web of trusted associates, but it was neither exclusive nor clearly bounded, and no example shows a coalition at work. They mixed reputation with law much as European merchants did, and nothing shows that their beliefs were more collectivist. (In an earlier version: they mostly swapped services, so a wage model fits badly.)

## The evidence

Both sides [read the same archive](../reference.md#maghribi-traders-dispute), sometimes the same page.

**One letter, two readings.** In 1055 a Jerusalem trader, Abun ben Zedaka, wrote that rumours of dishonesty had made him an outcast. The question is which form of enforcement his complaint fits, *assuming* that one man's grievance shows who shunned him, and why. Greif sees a man accused, though not in court, of embezzling a trader's money, and dropped by merchants as far away as Sicily. Edwards and Ogilvie (2009 version) see an accusation aired in a court, about money that may have been an inheritance, known in three towns, with one correspondent falling silent. Greif answers that the word translated "court" means a place where people gather.

**Counting court cases.** Greif's 2012 reply ("The Maghribi Traders: A Reappraisal?", same journal) compares the number of agency disputes that left court papers with the mass of agency dealings in the letters. The long version finds at most six court papers on trade disputes among 745 documents. (His 2008 reply said that his critics' court examples came mostly from dead traders' estates, which had to go to court.) *Identifying assumption, in words:* disputes that went to court were as likely to leave paper here as those that did not. Edwards and Ogilvie deny it: the synagogue kept papers in Hebrew script, so cases heard by Muslim courts, recorded in Arabic script, are probably missing. Greif replies that civil cases then still went mostly to Jewish courts. The count describes one group of traders, through one storeroom. Jessica Goldberg's independent study (*Trade and Institutions in the Medieval Mediterranean*, 2012) has the merchants, by its publisher's account, using both gossip and law.

**The crux.** Whether the documents show a bounded group that punished collectively *instead of* going to court, or an open network that used both.

**What would move it.** The later careers of accused agents, and court records from outside the storeroom. If merchants who knew of a cheat often hired him again, P4 is in trouble. If agency suits were rare in those other records too, so is the denial of P2. The replies: Greif, that punishment is seldom seen because the threat works; his critics, that one archive's silence about courts proves little. Whoever is right, multilateral punishment stands as theory; the contest is over whether this famous case is an instance.

## Picture

![The no-cheat wage falls from 30 at network share 0 to 12 at share 1, crossing V equal to 20 at five-ninths. In the shaded region to the left, hiring does not pay.](assets/04-02-fig1.svg)

At the numbers used below, the network has to cover most of the market before its reputation is cheap enough to use.

## Worked examples

**Example 1 (clean): Juvranth.** In invented Juvranth an agent can embezzle $G = 18$, earns $\bar w = 10$ outside the trade, and has $\delta = 0.9$. His work is worth $V = 20$ a period.

- *Multilateral* ($h = 0$): $w^* = 10 + 18 \times 0.1/0.9 = 12$. The merchant keeps $20 - 12 = 8$. The premium is only 2 a period, but a cheat loses it forever from next period on: $0.9 \times 2/0.1 = 18$, exactly $G$.
- *Bilateral*, with an even chance of being rehired each period ($h = 0.5$): $w^* = 10 + 18 \times 0.55/0.9 = 21 > 20$. Hiring an honest agent no longer pays.
- *Rehired at once* ($h = 1$): $w^* = 10 + 18/0.9 = 30$. Firing costs him one period's premium, no more.

Goods and character are the same in all three; only who listens to whom has changed.

**Example 2 (hard): the port opens.** Same numbers, network share $s$: $w^*(s) = 30 - 18s$, and hiring pays only above $s^* = 1/0.9 - 10/18 = 5/9 \approx 0.56$. At $s = 0.75$ the wage is $16.5$ and a member keeps $3.5$. Now a new port doubles the number of employers, none of whom know the network. Then $s = 0.375$ and $w^* = 23.25$: members stop hiring, *even one another's old agents*, whose chances elsewhere have improved. More potential trade has produced less.

Here the model stops giving answers. It takes $s$ as given, so it cannot say whether the network would grow to take in the port, or whether a court, a guild or a registry could do for strangers what gossip does for neighbours ([4.3](04-03-judges-guilds-and-registries-what-legal-capacity-adds.md)).

## Watch out

- **You might think** private order runs on good character, but actually it runs on a rent. The agent is paid more than he could get elsewhere, and would lose the difference.
- **You might think** a bigger network is a stronger one, but actually its share is what matters. A network that doubles while the market triples has a weaker hold.
- **You might think** doubts about the Maghribis refute the model, or that a model which *can* explain them *does*. P3 and P4 are different premises, with different evidence.

## One-liner

> A coalition can make honesty cheap by making a cheat unemployable, but only while it covers enough of the employers he could turn to; that share, not anyone's virtue, caps the market reputation can serve.

## Problems

**P1 (🟢)** *(Formal.)* Traders in an invented country hire agents by the model of this lesson. An agent can embezzle $G = 24$, earns $\bar w = 8$ outside the trade, and has $\delta = 0.8$. His work is worth $V = 20$ a period to a member of the traders' network. A share $s$ of his possible employers belong to the network and refuse any known cheat; the rest hire anyone at the going wage.

(a) Find the no-cheat wage at $s = 0.9$. Does a member hire?

(b) Find the share $s^*$ above which hiring pays a member, and check the wage there.

**P2 (🟡)** *(Exegetical.)* From an **invented** report by Dabrowne Consulting to the government of invented Korsabel:

> "For years the cattle traders of the northern market have kept a shared blacklist on their phones. A drover who sells off part of a herd and reports the animals dead is on it by nightfall, and no trader in the market will hire him again. Theft is rare, and drovers cost little to hire. The new highway will open the coastal cities to the northern herds and triple the trade. No new safeguards are needed: the blacklist has carried the trade this far, and it will carry it to the coast."

In 150 words or fewer: name the model the report leans on without saying so; state the assumption that carries its prediction, and say what the highway does to it; and say what would have to be true for the blacklist to work on the coast as it does in the north.

**P3 (🔴)** *(Formal (a) · Exegetical (b).)* Add bad luck to the model. At the end of each period an honest agent loses his job with probability $\sigma = 0.2$ through no fault of his own (his merchant retires, or moves on). An agent with a clean record is then out of work for exactly one period, earning $\bar w$, and is rehired at $w$. An agent who has ever cheated anyone is known to all, and once out of work he is never hired again. A thief is always fired. Take $G = 18$, $\bar w = 10$, $\delta = 0.9$.

(a) A merchant is thinking of hiring a man who once cheated somebody else. Find the lowest wage that would keep him honest.

(b) The lowest wage that keeps an agent with a clean record honest is given: about $12.41$. In 100 words or fewer, explain why no merchant needs an agreement, or any loyalty to the earlier victim, to refuse past cheaters; and name one feature of this setup without which the two wages would be equal.

<details>
<summary>Solutions</summary>

**P1** *(Formal, strict.)*

(a) A cheater is rehired with probability $h = 1 - s = 0.1$, so

$$w^* = \bar w + \frac{G(1 - \delta s)}{\delta} = 8 + \frac{24(1 - 0.72)}{0.8} = 8 + 8.4 = 16.4.$$

Since $16.4 < 20$, a member hires and keeps $3.6$ a period.

(b) Hiring pays when $V > w^*(s)$:

$$s > s^* = \frac{1}{\delta} - \frac{V - \bar w}{G} = 1.25 - \frac{12}{24} = 0.75.$$

Check: at $s = 0.75$, $w^* = 8 + 24(1 - 0.6)/0.8 = 8 + 12 = 20 = V$, so a member just breaks even; hiring pays strictly above three-quarters. With no network at all ($s = 0$) the wage would be $8 + 24/0.8 = 38$.

**Wrong turns:** Using $h = s$: the network's members are the ones who do *not* rehire him. Dropping the $\delta$ in the denominator: a thief is caught at the end of the period, wage already in hand, so his punishment starts only in the next one.

---

**P2** *(Exegetical, strict.)*

**Must hit, strict:**

- The model: honesty sustained by multilateral punishment, a reputation network, with its cap (hiring pays only while the network's share of employers is above $s^*$). A drover is honest because a cheat finds no more work.

- The assumption carrying the prediction: the blacklist reaches nearly every employer a dishonest drover could turn to (a share $s$ near 1, so $h$ near 0).

- What the highway does: it adds buyers and employers on the coast who are not on the list. $s$ falls though no northern trader has left, the no-cheat wage rises, and below $s^*$ hiring stops paying, in the north too.

- What transfer requires: the list must grow with the market, so that coastal employers read it, believe it and act on it, and drovers cannot reappear under a new name or phone number. (Equally good: drovers have no way to work or sell on the coast outside the network.)

**Also credit:** the drovers' horizon. Seasonal or short-stay workers have a low $\delta$, and a blacklist threatens them less.

**Wrong turns:** "Reputation scales with the number of traders": it is the share that counts. Treating the blacklist as a court: it cannot hear the drover's side or order repayment. Resting the answer on the drovers' honesty: the model needs only that thieves cannot find work.

**Model answer:** The report relies on multilateral punishment: drovers are honest because a known thief finds no more work, so a modest premium is enough to keep them so. That holds only while the blacklist covers nearly all the employers a thief could turn to. The highway breaks this without anyone leaving the list. It adds coastal employers who have never seen it, so the network's share of the market falls, a thief's chances of work rise, and the wage that keeps a drover honest rises with them. Below some share, hiring drovers stops paying, even in the north. For the blacklist to work on the coast, coastal employers would have to join it, trust its entries and act on them, and drovers would have to be unable to start again under a new name. The report's record comes from the one market where the list is complete.

---

**P3** *(Formal (a) · Exegetical (b).)*

(a) *Setup.* Once out of work, a past cheater earns $\bar w$ forever: $V_U = 10/(1 - 0.9) = 100$. While he is employed and honest,

$$V_E = w + \delta\left[(1-\sigma)V_E + \sigma V_U\right].$$

*His choice.* Stealing pays $w + G + \delta V_U$. Honesty beats it when

$$\delta(1-\sigma)(V_E - V_U) \ge G \iff 0.72\,(V_E - V_U) \ge 18 \iff V_E - V_U \ge 25.$$

*Solve.* Subtract $V_U = \bar w + \delta V_U$ from the equation for $V_E$: $(V_E - V_U)(1 - \delta(1-\sigma)) = w - \bar w$, so $V_E - V_U = (w - 10)/0.28$. The condition becomes $w - 10 \ge 25 \times 0.28 = 7$:

$$w_D^* = \bar w + \frac{G\,(1 - \delta + \delta\sigma)}{\delta(1-\sigma)} = 10 + \frac{18 \times 0.28}{0.72} = 17.$$

*Check.* At $w = 17$, $V_E = 100 + 25 = 125$. Honesty gives $17 + 0.9(0.8 \times 125 + 0.2 \times 100) = 125$; stealing gives $17 + 18 + 90 = 125$.

(b) **Must hit, strict:**

- The past cheater is dearer (17 against 12.41) because he has less to lose. After an innocent job loss a clean agent is back at work within a period, while the past cheater is finished either way, so part of what honesty protects is worth nothing to him.

- So each merchant, thinking only of his own wage bill, prefers a clean agent. The boycott is a by-product of self-interest, given what each expects the others to do; no cartel or promise is needed.

- One feature, either of these: that clean agents are rehired and past cheaters are not (give both the same chances after a job loss and the wages coincide; at zero chance for everyone, both are 17); or the innocent job losses themselves (at $\sigma = 0$ an honest man never tests the market, and both wages are 12).

**Wrong turns:** In (a), dropping the factor $1 - \sigma$: honesty preserves the job only four times in five. In (b), saying that past cheaters are dishonest *types*. The two men have identical tastes; they differ only in how others will treat them. Calling the boycott an agreement that someone must enforce.

**Model answer (b):** A past cheater has less to lose. If he keeps his job honestly he may still lose it by bad luck, and then nobody will hire him; a clean agent would be back at work after one period. So honesty is worth more to the clean agent, and he needs a smaller wage: 12.41 against 17. Every merchant therefore prefers clean agents for his own profit, and by avoiding past cheaters each makes the others' expectation come true. The gap disappears if clean agents too were never rehired after losing a job.

(This is Greif's own argument, in his 1993 article's second proposition, at this lesson's numbers.)

</details>

## Flashback

**From Lesson [3.5](03-05-co-optation-and-the-rulers-sensors-legislatures-media-and-protest.md) (Co-optation and the ruler's sensors: legislatures, media and protest):** *(Formal (a) · Exegetical (b).)* The ruler of invented Windrath picks press freedom $m \in [0, 1]$ to maximize $(1 - hm)(Q + A(1 + \gamma m))$, with $A = 50$, $\gamma = 0.4$, $h = 0.25$, $Q = 6$. Then a foreign station he cannot jam goes on air at strength $f = 0.2$. It helps people coordinate as the papers do, so he survives with probability $1 - h(m + f)$. He picks $m$ again.

(a) Find $m^*$ before the station, and after it if his officials produce (i) $A(1 + \gamma(m + f))$, because it exposes them as the papers do; (ii) $A(1 + \gamma m)$, because it ignores them. When does $m + f$ rise?

(b) The station's director (invented): "The papers print less now, so he fears the truth about his officials. Permitted protests fell too, so people are calmer." In 80 words or fewer, correct the first inference from the model, the second from Lorentzen (2013).

<details>
<summary>Solution</summary>

(a) Maximize his chance of surviving times what he then holds ([optimal media freedom](../reference.md#optimal-media-freedom)).

- *Before:* $U = (1 - 0.25m)(56 + 20m)$, so $U' = 20 - 14 - 10m$ and $m^* = 0.6$.
- *(i):* $U = (0.95 - 0.25m)(60 + 20m)$, so $U' = 19 - 15 - 10m$ and $m^* = 0.4$. Only the total matters to him, and its best value is still $0.6$.
- *(ii):* $U = (0.95 - 0.25m)(56 + 20m)$, so $U' = 19 - 14 - 10m$ and $m^* = 0.5$. The total rises to $0.7$.

Either way he is likelier to fall at any given $m$, so better government is worth less to him (20 becomes 19). In (i) he also holds more, so he stakes more (14 becomes 15).

**Must hit, strict (a):**

- $0.6$, then $0.4$ and $0.5$; the total rises only in (ii).

**Must hit, strict (b):**

- Exposed officials are what he *gains* from the papers. The danger is coordination, and the station adds to it.

- Lorentzen expects [permitted protest](../reference.md#regularized-protest) to be most frequent where discontent is neither too high nor too low, so a fall fits calmer people or angrier ones.

**Wrong turns:** in (a), giving $0.6$ as the papers' freedom in (i): that is the total. In (b), concluding that people are angrier: the count cannot say.

**Model answer (b):** The truth about his officials is why he allows the papers any freedom: it improves his government. What he fears is that people will coordinate. The station adds to that risk, so he trims what he controls, the papers. Nor do fewer protests show calm. Lorentzen expects permitted protest to be commonest where discontent is neither too high nor too low, so anger may have faded or grown.

</details>

## Connections

- **Backward:** the agent's [commitment problem](../reference.md#commitment-problem) is [1.3](01-03-the-commitment-problem.md)'s with a servant in the ruler's place. There a ruler's promise was made credible through the threat of lost future business; here the same repeated game ([`grad-game-theory` 3.3](../../grad-game-theory/lessons/03-03-repeated-games-finite-infinite.md)) binds a private agent, and the threat comes from people he never cheated. [4.1](04-01-fiscal-capacity-as-an-investment.md) asked when a state builds capacity; this lesson measured how far trade gets without it.
- **Forward:** [4.3](04-03-judges-guilds-and-registries-what-legal-capacity-adds.md) asks what a judge, a guild and a registry each add once the cap binds. [4.4](04-04-bureaucrats-selection-wages-and-the-honest-official.md) reuses the no-cheat wage for an official whose theft is only sometimes detected. [6.3](06-03-culture-or-institutions.md) returns to Greif's traders to ask whether shared expectations about others are "culture" or "institutions".
- **Sideways:** the mechanism is [closure](../../social-theory/reference.md#closure) in [`social-theory` 6.3](../../social-theory/lessons/06-03-social-capital-coleman-and-putnam.md) and [cheat the cheater](../../economics-of-debt/reference.md#cheat-the-cheater) among lenders in [`economics-of-debt` 6.2](../../economics-of-debt/lessons/06-02-reputation-and-eaton-gersovitz.md). The cap is a cousin of the first of [Ostrom's design principles](../../political-economy/reference.md#ostroms-design-principles) ([`political-economy` 3.3](../../political-economy/lessons/03-03-the-commons-and-common-pool-resources.md)): a commons, like a reputation, needs a boundary. Turning such a claim into something data could test starts with the estimand of [`empirical-political-economy` 1.1](../../empirical-political-economy/lessons/01-01-what-an-empirical-political-economy-paper-claims.md).
