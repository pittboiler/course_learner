# Industrial Organization — Syllabus

> Economics & Finance · Tier 1 · 36 lessons · Prereqs: [`micro-refresher`](../micro-refresher/syllabus.md), [`game-theory-refresher`](../game-theory-refresher/syllabus.md) · Helpful: [`econometrics`](../econometrics/syllabus.md) (Module 7) · Roadmap id: `industrial-organization`

## Goal

How firms with some power over price actually behave, and what anyone should do about it. Why is the cinema's popcorn dear and its weekday ticket cheap? When do two rivals stop fighting and start agreeing? Will a merger raise prices, and by how much? Why does one search engine, or one payment card, end up with nearly everyone? By the end you can look at a market, say where its prices come from, spot the strategy behind them, and judge a merger or a rule with numbers.

The basic models of monopoly, Cournot and Bertrand are assumed from [`micro-refresher`](../micro-refresher/syllabus.md) 4.2 and 4.3. This course starts where they stop. It works with small examples solved by hand and checks them against real markets: a railroad cartel of the 1880s, a fish market, airline routes, beer, cars. Deliberately skipped: auctions and mechanism design in general ([`grad-game-theory`](../grad-game-theory/syllabus.md) owns them), the details of antitrust procedure, labor markets, advertising beyond one lesson, and the numerical methods behind modern demand estimation, though Module 7 teaches what they do and how to read their results.

## Dangerous Checklist

When you finish, you can:

- [ ] Read a markup from a demand elasticity, and tell a high markup from a high profit
- [ ] Decide which products belong in the same market, and compute and criticize a concentration index
- [ ] Design prices for customers you can tell apart, and menus, fees and bundles for those you cannot
- [ ] Predict how rivals respond to a price cut, a new location, more capacity or a loyalty scheme
- [ ] Say when a cartel will hold, what breaks it, and what evidence would reveal it
- [ ] Work out how many firms a market can support, and whether that is too many or too few
- [ ] Tell a hard competitor from a predator
- [ ] Estimate the price effect of a merger from margins and diversion, and weigh it against cost savings
- [ ] Explain why firms buy their suppliers, and when a contract would do instead
- [ ] Analyze a market with network effects or two sides, where the best price can be zero or negative
- [ ] Judge patents, innovation incentives and price regulation by what they do to effort as well as to price
- [ ] Read an estimated demand system, recover costs from it, and say what it assumes

## Modules

### Module 1: Market power

What it is, where it comes from, and how to measure it without fooling yourself.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 1.1 | The markup | Explain a price from demand and cost | residual demand, Lerner rule, pass-through, markup against profit |
| 1.2 | Selling several products | Price goods that steal from or feed each other | cannibalization, diversion ratio, loss leaders, complements |
| 1.3 | What is the market? | Draw the boundary of a market | hypothetical monopolist test, critical loss, the cellophane trap |
| 1.4 | Counting firms | Compute concentration and say what it shows | HHI, merger thresholds, conduct against efficiency |
| 1.5 | Goods that last | Explain why a durable-goods seller competes with itself | Coase conjecture, leasing, commitment, planned obsolescence |

**Boss problem 1:** A firm sells two printers and a cartridge that fits both. From elasticities and diversion ratios, set the three prices, decide whether cartridges are a market of their own, compute the concentration index both ways, and say whether a promise never to cut the printer price would be worth making.

### Module 2: Pricing

One product, many customers. How a seller gets more than a single price would bring.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 2.1 | Different prices for different groups | Say who gains and loses when groups pay different prices | group pricing, output test, resale, opening a market |
| 2.2 | Fees and meters | Combine a fixed fee with a price per unit | two-part tariffs, metering, razors and blades |
| 2.3 | Versions | Design a menu from which customers sort themselves | self-selection, information rent, damaged goods |
| 2.4 | Bundles | Decide when to sell things together | pure and mixed bundling, averaging of valuations |
| 2.5 | Prices that follow the clock | Price capacity that cannot be stored | peak-load pricing, booking limits, Littlewood's rule |

**Boss problem 2:** A small ski resort has weekday locals, weekend visitors, a lift, a café and a fixed number of beds. Design group prices, a season pass, a fast-lane version and a booking limit, and say which of them raises total surplus and which only moves it.

### Module 3: Rivalry

What happens when the best price depends on somebody else's.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 3.1 | Price competition between similar products | Solve for prices when products are close but not identical | differentiated Bertrand, strategic complements, price leadership |
| 3.2 | Location and variety | Say where firms place themselves and how many varieties appear | Hotelling line, Salop circle, too many brands |
| 3.3 | Capacity first, prices later | Decide which oligopoly model fits an industry | price war with limits, Kreps–Scheinkman, commitment to capacity |
| 3.4 | Search, sales and advertising | Explain different prices for the same thing | Diamond paradox, model of sales, informative advertising |
| 3.5 | Locked-in customers | Price to customers who find it costly to leave | switching costs, bargains then ripoffs, inertia |

**Boss problem 3:** Two coffee chains choose locations on a street, then capacity, then prices, and one launches a loyalty card. Solve each stage, say which choices soften competition and which sharpen it, and predict what an app that compares prices would do.

### Module 4: Collusion and entry

Two threats to high prices: the partner who cheats and the stranger who enters.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 4.1 | When a cartel holds | Compute whether an agreement can enforce itself | critical discount factor, number of firms, multimarket contact |
| 4.2 | Secret cuts and price wars | Explain price wars as part of the agreement | Green–Porter, monitoring, booms and busts |
| 4.3 | Catching a cartel | Design penalties, and read the signs | deterrence, leniency, screens, pricing algorithms |
| 4.4 | How many firms fit? | Predict the number of firms and judge it | free entry, entry thresholds, business stealing, endogenous sunk costs |
| 4.5 | Moves that keep rivals out | Tell a threat from a commitment | capacity, strategic substitutes and complements, response to a threat of entry |
| 4.6 | Predatory pricing | Tell a price war from a price crime | below-cost tests, recoupment, reputation, deep pockets |

**Boss problem 4:** Four firms share a market. Find whether they can collude, how a fine and a leniency program change that, whether a fifth would enter at the collusive price, and whether the price cut that greets the entrant is competition or predation.

### Module 5: Mergers and supply chains

Growing sideways by buying a rival, or lengthways by buying a supplier.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 5.1 | What a merger does | Weigh higher prices against lower costs | merger paradox, Williamson trade-off, efficiencies |
| 5.2 | Predicting the price rise | Turn margins and diversion into a prediction | upward pricing pressure, simulation, retrospective studies |
| 5.3 | Makers and sellers | Fix the conflict between a producer and its retailer | double markup, franchise fees, resale price maintenance, revenue sharing |
| 5.4 | Make or buy | Say where a firm should end | transaction costs, hold-up, asset specificity, control rights |
| 5.5 | Shutting rivals out | Judge ties, exclusive deals and refusals to supply | one-monopoly-profit argument, naked exclusion, foreclosure |

**Boss problem 5:** The largest of four bakeries wants to buy the second, and then the flour mill that supplies all four. Compute the pricing pressure and the cost saving that would cancel it, the gain from ending the double markup, and the harm to the two bakeries left outside.

### Module 6: Networks, ideas and regulation

Markets where one winner is natural, and what to do about it.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 6.1 | Network effects | Predict when a market tips | expectations, critical mass, standards, compatibility |
| 6.2 | Platforms | Set prices for two groups that need each other | two-sided pricing, seesaw effects, interchange fees |
| 6.3 | Who innovates? | Compare a monopolist's incentive to innovate with a rival's | replacement effect, escaping competition, killer acquisitions |
| 6.4 | Patents | Choose how long and how broad protection should be | deadweight loss against incentive, patent life, licensing, generic entry |
| 6.5 | When one firm is cheapest | Regulate a natural monopoly | average-cost pricing, rate of return, price caps, competing for the market |

**Boss problem 6:** A town must choose between two charging networks for electric cars. Predict whether one will take all, set prices to drivers and to charging sites, decide whether to require a common plug, and design a price cap for the winner that still leaves it a reason to cut costs.

### Module 7: Market power in data

How economists estimate demand, recover costs nobody publishes, and test a merger after the fact.

| # | Lesson | Goal (one line) | Key concepts |
|---|---|---|---|
| 7.1 | Estimating demand | Recover a demand curve from prices and quantities | simultaneity, cost shifters as instruments, elasticity |
| 7.2 | Demand for many products | Say where a car's customers would go | logit, the red bus problem, random coefficients |
| 7.3 | From demand to costs | Recover marginal cost and test for collusion | inverting the pricing rule, conduct, what identifies it |
| 7.4 | Are markups rising? | Judge a claim about the whole economy | production approach, reallocation, what counts as variable cost |
| 7.5 | A merger from start to finish | Take one real merger through the whole course | the MillerCoors joint venture, 2008 |

**Boss problem 7:** You have prices, shares and costs of shipping for six cereals in ten cities, before and after two makers merged. Estimate demand, recover the markups, predict the merger's effect, compare it with what happened, and say whether the gap points to savings, to collusion, or to a bad model.

## Sources of truth

- Tirole, *The Theory of Industrial Organization* (models throughout)
- Belleflamme and Peitz, *Industrial Organization: Markets and Strategies* (notation, Modules 2, 3 and 6)
- Cabral, *Introduction to Industrial Organization* (intuition and cases)
- Motta, *Competition Policy* (Modules 4 and 5)
- Berry and Haile, "Foundations of Demand Estimation"; Ackerberg, Benkard, Berry and Pakes, "Econometric Tools for Analyzing Market Outcomes" (Module 7)
- United States Department of Justice and Federal Trade Commission, *Merger Guidelines* (2023)

## Notes

- **Why this course exists.** Monopoly and Cournot are taught in three courses here, but none covered mergers, market definition, platforms, network effects, bundling, vertical contracts, natural monopoly or how any of it is measured.
- **Why Tier 1.** It needs one-variable calculus, best responses and backward induction. Module 7 uses instrumental variables and re-derives what it needs.
- **Scope discipline.** One owner per topic:

| Topic | Owner | Here |
|---|---|---|
| Market definition, multi-product pricing, menus and bundles, spatial competition, cartels in practice, entry, mergers, vertical contracts, networks and platforms, innovation incentives, price regulation, demand estimation for products | **this course** | Taught |
| Monopoly, the Lerner index, the three degrees of price discrimination; Cournot, Bertrand and Stackelberg | [`micro-refresher` 4.2](../micro-refresher/lessons/04-02-monopoly-price-discrimination.md), [4.3](../micro-refresher/lessons/04-03-oligopoly.md); [`grad-micro` 6.1](../grad-micro/lessons/06-01-monopoly-price-discrimination.md), [6.2](../grad-micro/lessons/06-02-oligopoly.md) | Recalled in a line, then used |
| Nash equilibrium, commitment, the folk theorem | [`game-theory-refresher` 1.4](../game-theory-refresher/lessons/01-04-cournot-bertrand-applications.md), [2.2](../game-theory-refresher/lessons/02-02-subgame-perfection-commitment.md), [2.3](../game-theory-refresher/lessons/02-03-repeated-games-folk-theorem.md) | 4.1 and 4.5 apply them |
| Screening and mechanism design in general; auctions | [`grad-micro` 5.3](../grad-micro/lessons/05-03-screening.md); [`grad-game-theory`](../grad-game-theory/syllabus.md) Modules 4 and 5 | 2.3 solves the two-type menu |
| Moral hazard and incentive contracts | [`grad-micro` 5.4](../grad-micro/lessons/05-04-moral-hazard-principal-agent.md) | 6.5 uses one idea |
| Monopolistic competition and gains from variety across countries | [`international-economics` 2.1](../international-economics/lessons/02-01-scale-and-variety.md) | 3.2 asks whether variety is excessive |
| The Ramsey rule for taxes | [`public-economics` 4.1](../public-economics/lessons/04-01-the-ramsey-rule.md) | 6.5 uses the same rule for regulated prices |
| Who captures the regulator | [`political-economy` 4.4](../political-economy/lessons/04-04-regulatory-capture.md) | 6.5 assumes an honest one |
| Path dependence and the typewriter keyboard | [`institutions-and-development` 6.4](../institutions-and-development/lessons/06-04-path-dependence-and-critical-junctures.md) | 6.1 gives the market model |
| Instrumental variables; logit for a single yes-or-no choice | [`econometrics` 3.6](../econometrics/lessons/03-06-instrumental-variables.md), [5.3](../econometrics/lessons/05-03-logit-and-probit.md) | Module 7 applies both to demand |
| Stocking a perishable good | [`operations-research` 4.4](../operations-research/lessons/04-04-inventory-eoq-newsvendor.md) | 2.5 uses the same rule for seats |

- **Dated facts** (merger thresholds, cases, estimates) are named where they are used, with the year.
