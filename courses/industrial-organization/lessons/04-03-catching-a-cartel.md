# Industrial Organization · Lesson 4.3: Catching a cartel

> ⏱ ~15 min · Module 4: Collusion and entry · Builds on: [4.1 When a cartel holds](04-01-when-a-cartel-holds.md), [4.2 Secret cuts and price wars](04-02-secret-cuts-and-price-wars.md) · Unlocks: [5.1 What a merger does](05-01-what-a-merger-does.md)

## Why this matters

Lysine is a powder that is added to pig feed. In July 1992 it sold in the United States for 64 cents a pound, about what it cost to make. Then the producers of the world met in hotel rooms. By the winter it was 98 cents, and later $1.20$ dollars. One of the men in the room was wearing a tape recorder for the FBI. One firm paid 100 million dollars for this cartel and a second one, in citric acid. It was the largest criminal antitrust fine up to that time. But most cartels have no informer. How do you find them? And what do you do when prices behave like a cartel's and nobody ever met?

## The idea

A cartel can be caught from the inside or from the outside.

From the *inside*: get a member to talk. The trick is to make each one afraid that another will talk first. Offer a full pardon to the first to confess and nothing to the second. The members who trusted each other yesterday now lie awake.

From the *outside*: look for prices that a competitive market would not produce. Costs moved and the price did not. All prices changed on the same day. The losing bids are oddly far from the winning one. Such signs do not prove a crime. They tell you where to send the investigators.

There is a line between the two that surprises most people. The law does not forbid high prices, and it does not forbid firms to copy each other. It forbids them to *agree*.

## The formal version

**Fines.** A cartel earns an extra $G$ while it lasts and is caught with chance $p$. The fine $F$ deters it only if

$$\boxed{\ p\,F \ge G \iff F \ge \frac Gp\ }$$

*In words:* if one cartel in five is caught, the fine has to be five times the gain. A fine equal to the gain is not a punishment. It is a small tax.

**The race.** [**Leniency**](../reference.md#leniency) gives the first firm to confess a full pardon. The United States set up its present policy for companies in 1993. Let staying silent be worth $g$ more to a firm than leaving the cartel. The investigators find the cartel unaided with chance $p$, and $q$ is the chance that some other member confesses. Silence is best only if

$$g \ge \bigl[q + (1 - q)\,p\bigr]F.$$

Without the pardon $q$ is nearly zero. With it, each firm's $q$ depends on what the others fear. *In words:* leniency does not raise the chance of being caught by the police. It raises the chance of being betrayed.

**Agreement and mere likeness.** Raising the price because you expect others to follow is [**tacit collusion**](../reference.md#tacit-collusion), and it is legal in the United States. Prices that move together are not enough for a court. It looks for [**plus factors**](../reference.md#plus-factors): meetings, messages, or behavior that would make no sense for a firm acting on its own.

## Picture

![Lysine price in the United States: 0.64 dollars per pound in July 1992, close to the reported cost, then 0.98 by the winter, 1.08 to 1.13 from late 1993 and about 1.20 at the end of 1994.](assets/04-03-fig1.svg)

## Worked examples

**Example 1: the race to the door.** Three firms are in a cartel. Each expects 30 more from it. A fine is 100. The authority finds one cartel in ten without help.

*No leniency.* If nobody talks, a firm expects to pay $0.1\times100 = 10$ and gains 30. The cartel is stable.

*With leniency.* Silence is worth it only if $30 \ge 100\,[q + 0.1(1 - q)]$. That gives $q \le \frac{20}{90} = 0.22$. Once each firm thinks that there is more than a 22 percent chance that one of the others will confess, silence does not pay. But if silence does not pay for you, it does not pay for them either, and $q$ jumps to one.

There are now two equilibria: all silent, or all at the door. The authority's job is to make the firms nervous enough to leave the first one. News of another cartel in the same industry will often do it.

**Example 2 (why you'd care): the pump that talks to nobody.** In 2017 German petrol stations began to use software that sets prices by itself. Stephanie Assad and three co-authors found the stations that had switched. Where one of two neighboring stations had it, margins did not change. Where *both* had it, margins went up, by nearly 30 percent in an early version of the study.

No one met. No one wrote a message. If two programs learn by trial that price cuts are answered with price cuts, they may stop cutting, just as in [4.1](04-01-when-a-cartel-holds.md). The law has no name for a crime with no agreement.

A different case is easier. Many American landlords used one program, sold by RealPage, that drew on private data from their competitors. There the information itself passed between rivals. Under a settlement proposed in November 2025 and approved in May 2026, the firm may train its models only on private data at least 12 months old, and may not use rivals' private data when it sets a rent.

## Watch out

- **You might think** identical prices are the mark of a cartel. They are also the mark of perfect competition. Look at how prices *respond*: a cartel's price tends to be stiff when costs move.
- **You might think** a cartel leaves prices high for ever. Lysine's rose in steps, and between them were quarrels. Remember the wars in [4.2](04-02-secret-cuts-and-price-wars.md).
- **You might think** a pardon for the first to confess is unjust, since that firm is as guilty as the others. It may be the ringleader. The bet is that cartels which are never formed are worth more than one more fine.

## One-liner

> A cartel is a promise between people who cannot go to court, so the best weapon against it is to make each one wonder about the others.

## Problems

**P1 (🟢)** A cartel earns an extra 20 million a year for 5 years. The chance that it is ever caught is one in four. (a) What fine would deter it? (Ignore interest.) (b) The law limits fines to 200 million. Name two other ways to restore deterrence.

**P2 (🟡)** You run an authority with staff for one investigation. In market A, the four sellers' prices differ by a few percent and follow the cost of fuel within a week. In market B, four sellers have charged exactly the same price for two years, though fuel fell by a third. In B, one seller wins each city's contract every year, never the same seller for two cities. (a) Which do you open, and why? (b) Give an innocent explanation for the facts in B. (c) What evidence would decide it?

**P3 (🔴, optional)** Look again at the petrol stations. (a) Why is it important that margins did *not* change where only one station switched? Which other explanations does this rule out? (b) Stations choose when to adopt the software. What could still go wrong with comparing adopters and others? (c) If you were a lawmaker, what would you forbid?

<details>
<summary>Solutions</summary>

**P1.** (a) $\frac{100}{0.25} = 400$ million. (b) Raise the chance of being caught (leniency, rewards for informers, screens). Add other penalties: prison for managers, or damages paid to customers.

**P2.** (a) B. The price does not react to a large fall in cost, and the pattern of winners looks like a division of the market by city. (b) Each city's winner may simply have its depot there. Prices may be fixed by long contracts signed before fuel fell. (c) Bids and contracts by date, records of contact between the firms, and whether a firm with a nearby depot ever failed to bid.

**P3.** (a) If the software only made pricing smarter, or cut costs, a single adopter's margin should have risen too. It takes two to stop competing. (b) They may adopt when margins are about to rise anyway, for example when a rival nearby closes. The authors used decisions made at the brands' head offices as an instrument for this. (c) Open question. Options: forbid sharing private data through a common supplier (as with rents), limit how often prices may change, or hold a firm responsible for what its program learns. A ban on "high prices" would be a very different kind of law.

</details>

## Flashback

**From [4.2](04-02-secret-cuts-and-price-wars.md):** Two firms share $\pi = 80$, with $\delta = 0.9$ and $\alpha = 0.2$. Wars last $T = 3$ periods. Find $V$ and check that cheating does not pay.

<details>
<summary>Solution</summary>

$V = \frac{0.8\times40}{1 - 0.72 - 0.2\times0.6561} = \frac{32}{0.1488} = 215$. The war costs $0.9\times215\times0.271 = 52.5 > 40$. It does not pay.

</details>

## Connections

- **Backward:** Leniency attacks the trust that [4.1](04-01-when-a-cartel-holds.md) showed to be the whole asset of a cartel.
- **Forward:** Authorities cannot punish tacit collusion, so they try to stop the mergers that make it easy. That is [5.1](05-01-what-a-merger-does.md).
- **Sideways:** The race is a prisoners' dilemma built on purpose ([`game-theory-refresher` 1.1](../../game-theory-refresher/lessons/01-01-normal-form-dominance.md)). [The railway data](04-02-secret-cuts-and-price-wars.md) show what a court would like to have: the date on which each war began.
