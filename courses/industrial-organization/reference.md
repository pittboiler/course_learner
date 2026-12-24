# Industrial Organization · Reference Card

> Open book. This card is meant to be open while you work, including during
> quizzes. Nothing here is something you're expected to recall cold.

Tools for asking where a price comes from: what limits it, how rivals react, when they stop fighting, and
what a merger, a contract or a rule would change. If you don't know where to start, use
[Which tool for which question](#which-tool-for-which-question).

## Notation

Elasticities are **positive** numbers here. ([`micro-refresher`](../micro-refresher/reference.md#elasticity-and-marginal-revenue) writes them as negative.) Letters are reused. The table lists the main second meanings.

| Symbol | Means | First used |
|---|---|---|
| $p$, $c$, $q$, $Q$ | price, cost of one more unit, amount sold by one firm, by the market | [1.1](lessons/01-01-the-markup.md) |
| $\varepsilon$ | percent of sales lost when the price rises 1 percent. $\varepsilon_M$: for the whole market; $\varepsilon_G$: for a group of products | [1.1](lessons/01-01-the-markup.md), [1.3](lessons/01-03-what-is-the-market.md) |
| $\eta$ | rivals' elasticity of supply | [1.1](lessons/01-01-the-markup.md) |
| $s$, $s_i$ | market share (a fraction in formulas, percent in the HHI). In 3.5, $s$ is the cost of switching; in 4.4, $s_n$ is customers per firm; in 6.5, the allowed return | [1.1](lessons/01-01-the-markup.md), [1.4](lessons/01-04-counting-firms.md) |
| $F$ | fixed cost. In 4.3, the fine | [1.1](lessons/01-01-the-markup.md) |
| $n$ | number of firms, or of goods in a bundle (2.4). In 6.1, the share of people who have joined; $n_R$, $n_S$ are readers and advertisers (6.2) | [1.4](lessons/01-04-counting-firms.md) |
| $\pi$ | profit | [4.1](lessons/04-01-when-a-cartel-holds.md) |
| $m$ | margin as a share of the price, $\frac{p-c}{p}$. In 7.3 to 7.5 also profit per unit in money | [1.3](lessons/01-03-what-is-the-market.md) |
| $D_{12}$, $D$ | diversion ratio. In 2.5, $D$ is the number of high-fare travelers | [1.2](lessons/01-02-selling-several-products.md) |
| $L^\star$, $t$ | critical loss; size of the price rise. In 3.2, $t$ is the cost of walking the whole road | [1.3](lessons/01-03-what-is-the-market.md) |
| $T$ | fixed fee (2.2, 5.3); length of a price war (4.2, 4.6) or of a patent (6.4) | [2.2](lessons/02-02-fees-and-meters.md) |
| $\theta$ | how much a customer cares about quality (2.3) or connection (6.1). In 7.4, percent more output from 1 percent more input | [2.3](lessons/02-03-versions.md) |
| $\lambda$ | share of customers who are the high type | [2.3](lessons/02-03-versions.md) |
| $y$, $f_L$, $f_H$ | seats held back; low and high fare | [2.5](lessons/02-05-prices-that-follow-the-clock.md) |
| $b$, $\beta$ | cost of serving one unit; of one unit of capacity per day | [2.5](lessons/02-05-prices-that-follow-the-clock.md) |
| $b$, $d$ | effect of my own price, and of my rival's, on my sales. In 5.5, $b$ is what a buyer gains from entry | [3.1](lessons/03-01-price-competition-between-similar-products.md) |
| $\alpha$ | how much people mind paying (logit). In 4.2, the chance of a dead period | [3.1](lessons/03-01-price-competition-between-similar-products.md), [7.2](lessons/07-02-demand-for-many-products.md) |
| $A$ | highest price anyone would pay, in $P = A - Q$. In 3.4, the advertising budget | [3.3](lessons/03-03-capacity-first-prices-later.md) |
| $K$, $k$ | capacity; its cost per unit. In 6.3, $K$ is the cost of finishing a project. $k$ is also the number of buyers signed (5.5) and the common factor in Ramsey prices (6.5) | [3.3](lessons/03-03-capacity-first-prices-later.md) |
| $L$, $S$, $r$ | loyal customers per shop, shoppers, the most anyone pays (3.4). $L$ is also all customers in the market (3.2) and the surplus lost to a patent each year (6.4). $r$ is elsewhere an interest rate | [3.2](lessons/03-02-location-and-variety.md), [3.4](lessons/03-04-search-sales-and-advertising.md) |
| $\delta$ | value today of 1 next period. In 7.2, $\delta_j$ is the value of product $j$ less the pain of its price | [4.1](lessons/04-01-when-a-cartel-holds.md) |
| $S_n$, $v_n$ | smallest town with $n$ firms; variable profit per customer with $n$ firms | [4.4](lessons/04-04-how-many-firms-fit.md) |
| $\ell$, $g$, $h$ | yearly loss in a price war, yearly gain after it, chance that a new rival ends it | [4.6](lessons/04-06-predatory-pricing.md) |
| $e$, $e^\star$ | saving from a merger as a fraction of cost; saving that keeps prices down | [5.2](lessons/05-02-predicting-the-price-rise.md) |
| $w$ | wholesale price. In 7.4, the price of an input | [5.3](lessons/05-03-makers-and-sellers.md) |
| $\varphi$ | fraction of its takings that a shop keeps | [5.3](lessons/05-03-makers-and-sellers.md) |
| $x$, $v(x)$ | money put into a relationship; the value that it creates | [5.4](lessons/05-04-make-or-buy.md) |
| $g$ | in 6.2, what one more reader is worth to each advertiser | [6.2](lessons/06-02-platforms.md) |
| $V(T)$, $R$ | value of a patent of length $T$; cost of the research | [6.4](lessons/06-04-patents.md) |
| $X$ | yearly cut, after inflation, in a price cap | [6.5](lessons/06-05-when-one-firm-is-cheapest.md) |
| $u$ | how good a day the buyers have (what moves demand and is not seen) | [7.1](lessons/07-01-estimating-demand.md) |
| $\mu$ | price *over* cost. $1.21$ means 21 percent above cost | [7.4](lessons/07-04-are-markups-rising.md) |
| $\kappa$ | how much a firm counts its rival's profit: 0 is competition, 1 a cartel | [7.5](lessons/07-05-a-merger-from-start-to-finish.md) |

## Market power

### Own-price elasticity
The percentage of sales a firm loses when its price rises by 1 percent, written as a positive number. A firm with one product and a positive cost sets its price where this is above 1. With zero cost it is exactly 1, and a loss leader or one side of a platform can sit below 1.
*Introduced:* [1.1](lessons/01-01-the-markup.md)

### Lerner rule
The margin is one over the elasticity.
$$\frac{p-c}{p} = \frac1\varepsilon, \qquad p = \frac{\varepsilon}{\varepsilon-1}\,c$$
*Introduced:* [1.1](lessons/01-01-the-markup.md)

### Residual demand
What is left for one firm after its rivals have sold what they want. A small share means a high elasticity.
$$\varepsilon = \frac{\varepsilon_M + (1-s)\,\eta}{s}$$
*Introduced:* [1.1](lessons/01-01-the-markup.md)

### Pass-through
How much the price rises when cost rises by 1. One half for a straight demand line and a single seller, $\frac{\varepsilon}{\varepsilon-1}$ for constant elasticity.
*Introduced:* [1.1](lessons/01-01-the-markup.md)

### Diversion ratio
Of the customers who leave product 1 when it gets dearer, the share who go to product 2.
$$D_{12} = \frac{\partial q_2/\partial p_1}{-\,\partial q_1/\partial p_1}$$
*Introduced:* [1.2](lessons/01-02-selling-several-products.md)

### Cannibalization
Taking sales from your own other product. It makes a firm price its substitutes *higher*.
*Introduced:* [1.2](lessons/01-02-selling-several-products.md)

### Loss leader
A product sold below cost because it brings in buyers of something with a good margin.
*Introduced:* [1.2](lessons/01-02-selling-several-products.md)

### Hypothetical monopolist test
A group of products is a market if one owner of the whole group would raise the price by a small amount, usually 5 percent.
*Introduced:* [1.3](lessons/01-03-what-is-the-market.md)

### Critical loss
The share of sales that a price rise of $t$ may lose before it stops paying: $L^\star = \frac{t}{t+m}$. If the products already follow the Lerner rule with the same margin, and all prices in the group rise together, the group is a market when $D > L^\star$.
*Introduced:* [1.3](lessons/01-03-what-is-the-market.md)

### Cellophane trap
Testing for a monopoly at the price that the monopolist has *already* raised. Everything then looks like a substitute.
*Introduced:* [1.3](lessons/01-03-what-is-the-market.md)

### HHI
The Herfindahl–Hirschman index: the sum of squared shares in percent, from near 0 to $10{,}000$. $10{,}000$ divided by it is the number of equal firms that would give the same figure. A merger of $i$ and $j$ adds $2s_is_j$.
*Introduced:* [1.4](lessons/01-04-counting-firms.md)

### Merger thresholds
United States, 2023: harm is presumed if the index ends above $1{,}800$ *and* rises by more than 100, or if the merged firm has over 30 percent and the index rises by more than 100. From 2010 to 2023 the lines were $2{,}500$ and 200. The firms can rebut it.
*Introduced:* [1.4](lessons/01-04-counting-firms.md), [5.1](lessons/05-01-what-a-merger-does.md)

### Coase conjecture
A seller of a durable good who can always cut the price tomorrow competes with itself. If prices can change without limit and some buyers value the good at barely more than its cost, the price is at cost at once. Renting, promises and rising costs give the power back.
*Introduced:* [1.5](lessons/01-05-goods-that-last.md)

## Pricing

### Group pricing
A different price for each group that can be told apart, each by the Lerner rule. The group that reacts *less* to price pays more.
*Introduced:* [2.1](lessons/02-01-different-prices-for-different-groups.md)

### Output test
Group prices can raise total surplus only if they raise total sales: $\Delta W \le (\bar p - c)\sum_i \Delta q_i$. With straight-line demands and all groups served anyway, sales do not change, and surplus falls.
*Introduced:* [2.1](lessons/02-01-different-prices-for-different-groups.md)

### Two-part tariff
A fee $T$ and a price $p$ per unit. If all customers are alike: price at cost, fee equal to the surplus. If they differ, the price per unit goes above cost:
$$p - c = \frac{\bar q - q_L}{-\,\bar q'(p)}, \qquad T = CS_L(p)$$
*Introduced:* [2.2](lessons/02-02-fees-and-meters.md)

### Metering
Selling the machine cheap and what it uses up dear, so that heavy users pay more.
*Introduced:* [2.2](lessons/02-02-fees-and-meters.md)

### Information rent
What you must leave to your best customers so that they do not take the basic version: $(\theta_H - \theta_L)\,q_L$. To keep it small, the basic version is made worse than it should be.
*Introduced:* [2.3](lessons/02-03-versions.md)

### Pure bundling
Selling goods only together. It works when values average out: the total is less varied than the parts. It fails when units are costly or tastes run together.
*Introduced:* [2.4](lessons/02-04-bundles.md)

### Mixed bundling
Selling the bundle at a discount *and* the parts on their own.
*Introduced:* [2.4](lessons/02-04-bundles.md)

### Littlewood's rule
Hold back seats for late, high-fare customers as long as $P(D \ge y) \ge \frac{f_L}{f_H}$.
*Introduced:* [2.5](lessons/02-05-prices-that-follow-the-clock.md)

### Peak-load pricing
When a service cannot be stored, only the peak makes you build more, so the peak pays for the building: $p_{\text{quiet}} = b$, $p_{\text{peak}} = b + \beta$. This holds if the quiet period, priced at $b$, leaves room to spare. If not, the two margins over $b$ add up to $\beta$.
*Introduced:* [2.5](lessons/02-05-prices-that-follow-the-clock.md)

## Rivalry

### Strategic complements
Your best reply to more of mine is more of yours. Prices are usually so.
*Introduced:* [3.1](lessons/03-01-price-competition-between-similar-products.md)

### Strategic substitutes
Your best reply to more of mine is less of yours. Quantities and capacity are usually so.
*Introduced:* [3.3](lessons/03-03-capacity-first-prices-later.md)

### Logit demand
Each person takes the best option, with luck in their tastes.
$$s_j = \frac{e^{v_j - \alpha p_j}}{1+\sum_k e^{v_k - \alpha p_k}}, \qquad p_j - c_j = \frac{1}{\alpha(1-s_j)}$$
The second formula is for a firm with one product. The elasticity is $\alpha p_j(1-s_j)$ and $\ln s_j - \ln s_0 = v_j - \alpha p_j$.
*Introduced:* [3.1](lessons/03-01-price-competition-between-similar-products.md), [7.2](lessons/07-02-demand-for-many-products.md)

### Minimum differentiation
When prices are fixed, two sellers both move to the middle. When they are free, sellers keep apart to protect the margin.
*Introduced:* [3.2](lessons/03-02-location-and-variety.md)

### Salop circle
Customers around a circle, shops evenly spaced. Price $c + \frac tn$. Free entry gives $n = \sqrt{tL/F}$, twice the number that would be best *in this model*.
*Introduced:* [3.2](lessons/03-02-location-and-variety.md)

### Business stealing
A newcomer counts sales that it takes from others as gain. Society does not. So entry can be excessive.
*Introduced:* [3.2](lessons/03-02-location-and-variety.md), [4.4](lessons/04-04-how-many-firms-fit.md)

### Kreps-Scheinkman
If firms first build capacity and then set prices, and the cheaper firm serves the keenest buyers, the result is that of Cournot.
*Introduced:* [3.3](lessons/03-03-capacity-first-prices-later.md)

### Diamond paradox
If every buyer must pay something for each search, all shops charge the monopoly price, however small the search cost is.
*Introduced:* [3.4](lessons/03-04-search-sales-and-advertising.md)

### Sales equilibrium
Shops with loyal customers and shoppers change prices at random. Each price earns the same on average, and the lowest is $p_{\min} = c + (r-c)\frac{L}{L+S}$.
*Introduced:* [3.4](lessons/03-04-search-sales-and-advertising.md)

### Dorfman-Steiner
Advertising as a share of sales is the elasticity of sales to advertising divided by the price elasticity: $\frac{A}{pq} = \frac{\varepsilon_a}{\varepsilon}$.
*Introduced:* [3.4](lessons/03-04-search-sales-and-advertising.md)

### Switching cost
What a customer loses by changing supplier. Old customers pay $c+s$. If firms compete for new ones, those pay $c-s$, and over the whole contract the customer pays cost.
*Introduced:* [3.5](lessons/03-05-locked-in-customers.md)

## Collusion and entry

### Critical discount factor
$n$ equal firms that sell the same thing at the same cost can hold a cartel together if each values the future at $\delta \ge 1 - \frac1n$. $\delta = \frac{1+g}{1+r}$ falls when cheats are found slowly or the market shrinks.
*Introduced:* [4.1](lessons/04-01-when-a-cartel-holds.md)

### Green-Porter
When firms cannot see each other's prices, a cartel needs a price war after every bad period, even if nobody cheated. The war must be long enough: $\delta V(1-\delta^T) \ge \frac\pi2$, with $\pi$ what two firms earn together in a good period, $V$ one firm's value of being at peace, and $T$ the length of the war.
*Introduced:* [4.2](lessons/04-02-secret-cuts-and-price-wars.md)

### Leniency
A full pardon for the first member of a cartel to confess. It works by making each member fear the others.
*Introduced:* [4.3](lessons/04-03-catching-a-cartel.md)

### Tacit collusion
High prices kept up without any agreement, because each firm expects the others to follow. Legal in the United States.
*Introduced:* [4.3](lessons/04-03-catching-a-cartel.md)

### Plus factors
What a court wants to see besides prices that move together: meetings, messages, or behavior that would make no sense for a firm on its own.
*Introduced:* [4.3](lessons/04-03-catching-a-cartel.md)

### Coordinated effects
What a merger does to the chance that the firms left stop competing. Fewer firms need less patience to hold a truce.
*Introduced:* [4.1](lessons/04-01-when-a-cartel-holds.md), [7.5](lessons/07-05-a-merger-from-start-to-finish.md)

### Entry threshold
The smallest town in which $n$ firms can live. If the number of customers needed *per firm* rises with $n$, entry is making competition fiercer (if all firms have the same fixed cost): $\frac{s_{n+1}}{s_n} = \frac{v_n}{v_{n+1}}$.
*Introduced:* [4.4](lessons/04-04-how-many-firms-fit.md)

### Entry deterrence
Building so much, before a rival comes, that what is left does not cover its fixed cost. It must be hard to undo, or it is only a threat.
*Introduced:* [4.5](lessons/04-05-moves-that-keep-rivals-out.md)

### Taxonomy of commitment
To keep a rival out, look tough. With a rival who is in to stay, it depends: if it answers more with less (capacity), look tough. If it answers like with like (prices), look soft.
*Introduced:* [4.5](lessons/04-05-moves-that-keep-rivals-out.md)

### Recoupment
Earning back the losses of a price war once the victim has gone. In the United States a predation case must show a price below cost *and* a real chance of this.
*Introduced:* [4.6](lessons/04-06-predatory-pricing.md)

### Predation for reputation
A price war in one town, fought so that possible rivals in other towns stay away.
*Introduced:* [4.6](lessons/04-06-predatory-pricing.md)

## Mergers and supply chains

### Williamson tradeoff
A saving is made on every unit still sold, the waste only on units no longer sold. So a small saving can outweigh a small price rise in *total* surplus, while buyers lose.
*Introduced:* [5.1](lessons/05-01-what-a-merger-does.md)

### Consumer welfare standard
Judging a merger only by whether buyers will be worse off. Savings count as far as they reach the price.
*Introduced:* [5.1](lessons/05-01-what-a-merger-does.md)

### Merger paradox
In Cournot competition without savings, a merger usually hurts the firms that merge, since the others expand. With straight-line demand and equal firms it pays only if at least 80 percent of them join.
*Introduced:* [5.1](lessons/05-01-what-a-merger-does.md)

### Upward pricing pressure
What a merger adds to the cost of selling product 1, less what it saves: $D_{12}(p_2-c_2) - e\,c_1$. A screen and not a forecast.
*Introduced:* [5.2](lessons/05-02-predicting-the-price-rise.md)

### Double marginalization
Two sellers in a row each add a markup. The price ends higher than one owner would choose, and both earn less together. Repairs: a fee with the wholesale price at cost, a price ceiling, sharing revenue, one owner.
*Introduced:* [5.3](lessons/05-03-makers-and-sellers.md)

### Revenue sharing
The shop keeps a fraction $\varphi$ of its takings and pays only $w = \varphi c$ per unit. Its profit is then a fixed fraction of the whole.
*Introduced:* [5.3](lessons/05-03-makers-and-sellers.md)

### Vertical integration
One owner for two steps in a chain. It ends the double markup and hold-up. It may starve rivals and blunt the effort of those who used to own.
*Introduced:* [5.3](lessons/05-03-makers-and-sellers.md), [5.4](lessons/05-04-make-or-buy.md)

### Hold-up
Once you have invested in one partner, that partner can ask for a better deal. Knowing this, you invest too little: $\frac12v'(x) = 1$ and not $v'(x) = 1$.
*Introduced:* [5.4](lessons/05-04-make-or-buy.md)

### Property rights theory
Owning a thing means having the last word when the contract is silent. Give it to the side whose investment matters most.
*Introduced:* [5.4](lessons/05-04-make-or-buy.md)

### One monopoly profit
A monopolist of A gains nothing by tying a *competitive* good B to it. The argument needs B to stay competitive.
*Introduced:* [5.5](lessons/05-05-shutting-rivals-out.md)

### Naked exclusion
Paying just enough buyers to refuse a new rival, so that it can never cover its fixed cost, and collecting from all. It pays if $k\,b < N\pi$.
*Introduced:* [5.5](lessons/05-05-shutting-rivals-out.md)

## Networks, ideas and regulation

### Network effect
A product is worth more to you when others use it.
*Introduced:* [6.1](lessons/06-01-network-effects.md)

### Critical mass
The size above which a network grows by itself and below which it shrinks. In the model, the smaller solution of $p = n(1-n)$.
*Introduced:* [6.1](lessons/06-01-network-effects.md)

### Interoperability
Networks that can talk to each other. A user then gets everyone, whichever firm they choose, and the market need not tip.
*Introduced:* [6.1](lessons/06-01-network-effects.md)

### Platform
A firm that brings two groups together, each of which cares how many of the other there are. Take what a member brings in from the other side off that member's price. The result can be zero or below. (Here serving a reader costs nothing. If it costs $c$, add $c$.)
$$p_R = \frac{n_R}{-\,\partial n_R/\partial p_R} - g\,n_S$$
*Introduced:* [6.2](lessons/06-02-platforms.md)

### Competitive bottleneck
One side uses a single platform and the other must be on all of them. Platforms fight for the first and charge the second.
*Introduced:* [6.2](lessons/06-02-platforms.md)

### Replacement effect
A monopolist gains less from an invention than a newcomer, because the new profit replaces the old.
*Introduced:* [6.3](lessons/06-03-who-innovates.md)

### Efficiency effect
A monopolist facing entry will pay more than the newcomer, because one owner earns at least as much as two rivals (if the invention is up for sale and not a gamble): $\pi^M_{\text{new}} \ge \pi^I + \pi^E$.
*Introduced:* [6.3](lessons/06-03-who-innovates.md)

### Killer acquisition
Buying a young rival in order to end its project.
*Introduced:* [6.3](lessons/06-03-who-innovates.md)

### Natural monopoly
One firm serves the whole market more cheaply than two could. A price at the cost of one more unit does not cover the fixed cost.
*Introduced:* [6.5](lessons/06-05-when-one-firm-is-cheapest.md)

### Ramsey pricing
If prices must cover a fixed cost, mark up most what people will buy anyway: $\frac{p_i-c_i}{p_i} = \frac{k}{\varepsilon_i}$, with the same $k$ for every product, just large enough to cover the fixed cost.
*Introduced:* [6.5](lessons/06-05-when-one-firm-is-cheapest.md)

### Averch-Johnson
If a firm may earn more on its capital than the capital costs, it builds too much.
*Introduced:* [6.5](lessons/06-05-when-one-firm-is-cheapest.md)

### Price cap
The price may rise by inflation less $X$ each year. Until the next review the firm keeps what it saves.
*Introduced:* [6.5](lessons/06-05-when-one-firm-is-cheapest.md)

## Market power in data

### Simultaneity
Price and sales are settled together, so a line through the points mixes demand with supply. The simple elasticity comes out too small.
*Introduced:* [7.1](lessons/07-01-estimating-demand.md)

### Instrument
Something that moves the price and reaches the buyers in no other way, such as a cost. With two groups of days: change in average $\ln q$ over change in average $\ln p$.
*Introduced:* [7.1](lessons/07-01-estimating-demand.md)

### Independence of irrelevant alternatives
In the plain logit, those who leave a product spread by market share, whatever it was: $D_{jk} = \frac{s_k}{1-s_j}$. Red buses then take as much from cars as from blue buses.
*Introduced:* [7.2](lessons/07-02-demand-for-many-products.md)

### Random coefficients
A logit in which people differ. Two products are close rivals if the *same people* like both. The BLP model of 1995.
*Introduced:* [7.2](lessons/07-02-demand-for-many-products.md)

### Inverting the pricing rule
Work out the markup that a sensible firm would choose, take it off the price, and what is left is cost.
*Introduced:* [7.3](lessons/07-03-from-demand-to-costs.md)

### Conduct
What you assume about how firms behave: each for itself, or together. Costs found from prices depend on it.
*Introduced:* [7.3](lessons/07-03-from-demand-to-costs.md)

### Production approach
Markup from company accounts: $\mu = \theta\times\frac{\text{sales}}{\text{cost of the adjustable input}}$. It needs no demand, and hangs on what counts as adjustable.
*Introduced:* [7.4](lessons/07-04-are-markups-rising.md)

### Reallocation
An average can rise because buyers move to firms that always had high markups, with no firm changing its own.
*Introduced:* [7.4](lessons/07-04-are-markups-rising.md)

### Conduct parameter
A dial $\kappa$ between competition (0) and a cartel (1): the weight that a firm puts on its rival's profit.
*Introduced:* [7.5](lessons/07-05-a-merger-from-start-to-finish.md)

### Merger simulation
Estimate demand, find costs from prices before the merger, change the owner and the costs, and solve for new prices.
*Introduced:* [7.5](lessons/07-05-a-merger-from-start-to-finish.md)

## Formulas and rules

### Which tool for which question

| Question | Tool | Where |
|---|---|---|
| Why is this price so high? | Lerner rule. Then compare the margin with the fixed cost | [1.1](lessons/01-01-the-markup.md) |
| How should one firm price two products? | Add the diverted profit: $D_{12}(p_2-c_2)$ | [1.2](lessons/01-02-selling-several-products.md) |
| Do these products compete? | Critical loss against actual loss or diversion | [1.3](lessons/01-03-what-is-the-market.md) |
| I can see who the customer is | Group pricing | [2.1](lessons/02-01-different-prices-for-different-groups.md) |
| I cannot see it, but they differ | Menu, metering or bundle | [2.2](lessons/02-02-fees-and-meters.md), [2.3](lessons/02-03-versions.md), [2.4](lessons/02-04-bundles.md) |
| Capacity cannot be stored | Littlewood's rule, peak prices | [2.5](lessons/02-05-prices-that-follow-the-clock.md) |
| Prices or quantities? | Ask what is hard to change | [3.3](lessons/03-03-capacity-first-prices-later.md) |
| Will a cartel hold? | $\delta \ge 1 - \frac1n$, then who can see what | [4.1](lessons/04-01-when-a-cartel-holds.md), [4.2](lessons/04-02-secret-cuts-and-price-wars.md) |
| How many firms fit? | Fixed cost against profit per customer | [4.4](lessons/04-04-how-many-firms-fit.md) |
| Is this price cut a crime? | Cost of the war against value of the peace | [4.6](lessons/04-06-predatory-pricing.md) |
| Will this merger raise prices? | HHI as a screen, then $\frac{m}{1-m}\cdot\frac{D}{1-D}$ against the savings | [5.1](lessons/05-01-what-a-merger-does.md), [5.2](lessons/05-02-predicting-the-price-rise.md) |
| Should the firm buy its supplier? | Double markup, hold-up, foreclosure | [5.3](lessons/05-03-makers-and-sellers.md), [5.4](lessons/05-04-make-or-buy.md), [5.5](lessons/05-05-shutting-rivals-out.md) |
| Why is it free? | Read both prices of a platform | [6.2](lessons/06-02-platforms.md) |
| Will this firm innovate? | What it gains against what it replaces | [6.3](lessons/06-03-who-innovates.md) |
| I have data and no costs | Demand first, then invert | [7.1](lessons/07-01-estimating-demand.md), [7.2](lessons/07-02-demand-for-many-products.md), [7.3](lessons/07-03-from-demand-to-costs.md) |

### Competition models side by side

One unit cost $c$, demand $P = A - Q$, $n$ equal firms, except where stated.

| Model | Price | Profit of each firm |
|---|---|---|
| Monopoly | $\frac{A+c}{2}$ | $\frac{(A-c)^2}{4}$ |
| Cournot (quantities) | $\frac{A+nc}{n+1}$ | $\frac{(A-c)^2}{(n+1)^2}$ |
| Bertrand (identical goods) | $c$ | $0$ |
| Bertrand, $q_1 = a - bp_1 + dp_2$ | $\frac{a+bc}{2b-d}$ | $b\,(p-c)^2$ |
| Hotelling, two shops | $c+t$ | $\frac t2\times$ all customers |
| Salop circle, $n$ shops | $c+\frac tn$ | $\frac{tL}{n^2} - F$ |

*From* [1.1](lessons/01-01-the-markup.md), [3.1](lessons/03-01-price-competition-between-similar-products.md), [3.2](lessons/03-02-location-and-variety.md), [3.3](lessons/03-03-capacity-first-prices-later.md)

### Merger arithmetic

| Quantity | Formula |
|---|---|
| Rise in the HHI | $2\,s_1s_2$ |
| Average margin in Cournot | $\frac{\text{HHI}/10{,}000}{\varepsilon_M}$ |
| Price rise, two equal products, straight demand | $\frac{m\,D}{2(1-D)}$ |
| Saving that keeps prices down | $\frac{m}{1-m}\cdot\frac{D}{1-D}$ of cost |
| Diversion if you know only shares | $\frac{s_2}{1-s_1}$ (often far off, see 7.2) |

*From* [1.4](lessons/01-04-counting-firms.md), [5.1](lessons/05-01-what-a-merger-does.md), [5.2](lessons/05-02-predicting-the-price-rise.md), [7.2](lessons/07-02-demand-for-many-products.md)

### Money now and later

| What | Value today |
|---|---|
| 1 a period for ever, starting now | $\frac{1}{1-\delta}$ |
| 1 a year for ever, starting in a year | $\frac1r$ |
| 1 a year for $T$ years, starting in a year | $\frac{1-(1+r)^{-T}}{r}$ |
| $g$ a year from year $T$, with a chance $h$ a year of ending | $\frac{g}{(1+r)^T}\cdot\frac{1+r}{r+h}$ |

*From* [4.1](lessons/04-01-when-a-cartel-holds.md), [4.6](lessons/04-06-predatory-pricing.md), [6.4](lessons/06-04-patents.md)

### Patent sums
An invention is made if the patent is worth the research: $\pi\cdot\frac{1-(1+r)^{-T}}{r} \ge R$. At 10 percent interest the sum of the discount factors is $3.79$ for 5 years, $6.14$ for 10, $7.61$ for 15, $8.51$ for 20 and 10 for ever.
*Introduced:* [6.4](lessons/06-04-patents.md)

## Assumed, not taught here

| Fact | Where it's taught |
|---|---|
| Monopoly price, marginal revenue, the three degrees of discrimination | [`micro-refresher` 4.2](../micro-refresher/lessons/04-02-monopoly-price-discrimination.md) |
| Cournot, Bertrand and Stackelberg | [`micro-refresher` 4.3](../micro-refresher/lessons/04-03-oligopoly.md) |
| Consumer surplus and lost surplus (deadweight loss) | [`micro-refresher` 4.1](../micro-refresher/lessons/04-01-competition-welfare.md) |
| Nash equilibrium and best replies | [`game-theory-refresher` 1.2](../game-theory-refresher/lessons/01-02-nash-equilibrium.md) |
| Mixed strategies (3.4) | [`game-theory-refresher` 1.3](../game-theory-refresher/lessons/01-03-mixed-strategies.md) |
| Backward induction and commitment | [`game-theory-refresher` 2.1](../game-theory-refresher/lessons/02-01-extensive-form-backward-induction.md), [`game-theory-refresher` 2.2](../game-theory-refresher/lessons/02-02-subgame-perfection-commitment.md) |
| Repeated games | [`game-theory-refresher` 2.3](../game-theory-refresher/lessons/02-03-repeated-games-folk-theorem.md) |
| Half-and-half bargaining (5.4) | [`game-theory-refresher` 4.1](../game-theory-refresher/lessons/04-01-bargaining.md) |
| Finding a maximum by setting the derivative to zero | [`calc-refresher` 1.4](../calc-refresher/lessons/01-04-optimization.md) |
| Partial derivatives (1.2, 7.2) | [`calc-refresher` 4.1](../calc-refresher/lessons/04-01-partial-derivatives-and-gradient.md) |
| Geometric sums | [`calc-refresher` 3.1](../calc-refresher/lessons/03-01-series-convergence-tests.md) |
| Logs and exponentials | [log laws](../precalculus/reference.md#exponent-and-logarithm-algebra) |
| Averages, variance and covariance (7.1) | [`prob-stat-refresher` 2.1](../prob-stat-refresher/lessons/02-01-expectation-variance-moments.md), [`prob-stat-refresher` 3.1](../prob-stat-refresher/lessons/03-01-joint-distributions-covariance.md) |
| Regression and instruments in general (Module 7) | [`econometrics` 1.3](../econometrics/lessons/01-03-ols-algebra-geometry-projection.md), [`econometrics` 3.6](../econometrics/lessons/03-06-instrumental-variables.md) |

## Pitfalls

### Reading a market
- A high markup is not a high profit. Compare it with the fixed cost. *([1.1](lessons/01-01-the-markup.md), [7.4](lessons/07-04-are-markups-rising.md))*
- Marginal cost is not in the accounts. *([1.1](lessons/01-01-the-markup.md))*
- The HHI measures shares, and only after someone has drawn the market. *([1.4](lessons/01-04-counting-firms.md))*
- Concentration does not *cause* high margins. Both come from costs and the number of firms. *([1.4](lessons/01-04-counting-firms.md))*
- National concentration says little about choice where you live. *([1.4](lessons/01-04-counting-firms.md))*
- In a test for monopoly today's price is the wrong starting point. *([1.3](lessons/01-03-what-is-the-market.md))*

### Prices that look odd
- Below cost is not predation: it can be a loss leader, a platform, a network or a first contract. *([1.2](lessons/01-02-selling-several-products.md), [3.5](lessons/03-05-locked-in-customers.md), [4.6](lessons/04-06-predatory-pricing.md), [6.2](lessons/06-02-platforms.md))*
- The group that pays more is less sensitive to price, and not always richer. *([2.1](lessons/02-01-different-prices-for-different-groups.md))*
- A price difference proves nothing until you know the costs. *([2.1](lessons/02-01-different-prices-for-different-groups.md), [2.5](lessons/02-05-prices-that-follow-the-clock.md))*
- Banning the damaged version may leave poor customers with no version. *([2.3](lessons/02-03-versions.md))*
- A ban on charging old customers more takes away the new customers' gifts too. *([3.5](lessons/03-05-locked-in-customers.md))*

### Rivals
- Prices that rise together can be plain best replies. *([3.1](lessons/03-01-price-competition-between-similar-products.md), [4.3](lessons/04-03-catching-a-cartel.md))*
- A promise to match prices makes every customer a detective for the cartel. *([4.2](lessons/04-02-secret-cuts-and-price-wars.md))*
- A price war may be part of a cartel. *([4.2](lessons/04-02-secret-cuts-and-price-wars.md))*
- Publishing prices can help sellers more than buyers. *([4.2](lessons/04-02-secret-cuts-and-price-wars.md))*
- A condition for collusion says that firms could, not that they will. *([4.1](lessons/04-01-when-a-cartel-holds.md))*
- Zero profit does not mean that all is well. *([4.4](lessons/04-04-how-many-firms-fit.md))*
- Looking tough backfires with a rival you must live with, if it answers like with like. *([4.5](lessons/04-05-moves-that-keep-rivals-out.md))*

### Mergers and contracts
- A small partner can be the closest rival. Shares do not show it. *([5.2](lessons/05-02-predicting-the-price-rise.md), [7.2](lessons/07-02-demand-for-many-products.md))*
- High margins make a merger more harmful and not less. *([5.2](lessons/05-02-predicting-the-price-rise.md))*
- If rivals complain about a merger, that may be good news for buyers. *([5.1](lessons/05-01-what-a-merger-does.md))*
- Cutting out the middleman removes a markup and perhaps a rival's supplier. *([5.3](lessons/05-03-makers-and-sellers.md), [5.5](lessons/05-05-shutting-rivals-out.md))*
- Depending on something is no reason to own it. An investment that is worth less elsewhere is. *([5.4](lessons/05-04-make-or-buy.md))*

### Networks, ideas and rules
- Popular is not a network effect. Ask whether you would pay more if others used it. *([6.1](lessons/06-01-network-effects.md))*
- Never judge one side of a platform alone. *([6.2](lessons/06-02-platforms.md))*
- A firm that buries an invention may be counting correctly. *([6.3](lessons/06-03-who-innovates.md))*
- A patent is a right to stop others, not a right to sell. *([6.4](lessons/06-04-patents.md))*
- "You may charge what it costs you" gives a firm a reason to have costs. *([6.5](lessons/06-05-when-one-firm-is-cheapest.md))*

### Working with data
- More data do not cure a regression that asks the wrong question. *([7.1](lessons/07-01-estimating-demand.md))*
- A good predictor of price is not yet an instrument. *([7.1](lessons/07-01-estimating-demand.md))*
- Costs found from prices are the residue of a model. *([7.3](lessons/07-03-from-demand-to-costs.md))*
- One price cannot tell high cost with competition from low cost with a cartel. *([7.3](lessons/07-03-from-demand-to-costs.md))*
- Before you believe an average over thousands of firms, ask which were dropped and how they were weighted. *([7.4](lessons/07-04-are-markups-rising.md))*
- If prices rise after a merger, look at the firm that did not merge. *([7.5](lessons/07-05-a-merger-from-start-to-finish.md))*
