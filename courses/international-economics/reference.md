# International Economics · Reference Card

> Open book. This card is meant to be open while you work, including during
> quizzes. Nothing here is something you're expected to recall cold.

Two toolkits on one card. Trade models say who exports what, who gains, and what a
tariff does. Open-economy finance covers balances, exchange rates, pegs and crises.
For a problem, find the model in [Which model for which question](#which-model-for-which-question)
and take the formula from the group below it.

## Notation

Foreign variables carry a star. Some letters are used twice; the table says where.

| Symbol | Means | First used |
|---|---|---|
| $a_{L}$ | hours of labor needed for one unit of a good; a second subscript names the good | [1.1](lessons/01-01-comparative-advantage.md) |
| $p$ | price of one good in units of another (a relative price). In 4.6, the price level in percent above its old value; in 5.6, a probability | [1.1](lessons/01-01-comparative-advantage.md) |
| $A_j$ | Home's productivity edge in good $j$: Foreign's hours over Home's | [1.2](lessons/01-02-wages-many-goods-and-trade-costs.md) |
| $w$, $r_K$ | wage; rental price of capital (written $r_K$ because $r$ is the real interest rate) | [1.2](lessons/01-02-wages-many-goods-and-trade-costs.md), [1.4](lessons/01-04-specific-factors-the-short-run.md) |
| $\tau$ | iceberg trade cost: units shipped for one to arrive, so $\tau \ge 1$ | [1.2](lessons/01-02-wages-many-goods-and-trade-costs.md) |
| $s_X$ | exports as a share of income | [1.3](lessons/01-03-the-terms-of-trade.md) |
| $MPL$ | marginal product of labor | [1.4](lessons/01-04-specific-factors-the-short-run.md) |
| $\theta_{Lj}$, $\theta_{Kj}$ | shares of labor and capital in the cost of good $j$. In 4.6 and P3 there, $\theta$ is the speed of price adjustment | [1.5](lessons/01-05-stolper-samuelson-the-long-run.md) |
| $V_f$, $s$ | a country's endowment of factor $f$; its share of world spending. In 3.5, $s$ is a subsidy per unit; in 5.3, the extra pain when a peg is doubted. $V_H$, $V_L$ in 5.6 are what a plant is worth if the policy stays or goes, and $K$ its cost | [1.6](lessons/01-06-heckscher-ohlin-and-the-evidence.md) |
| $F$, $c$, $n$ | fixed cost, marginal cost, number of firms (2.1). $F$ is the forward exchange rate in 4.5, $F(I)$ output from investment in 4.2 | [2.1](lessons/02-01-scale-and-variety.md) |
| $\sigma$ | elasticity of substitution between varieties | [2.1](lessons/02-01-scale-and-variety.md) |
| $\varphi$; $f$, $f_x$, $f_I$ | a firm's productivity; fixed cost of selling at home, exporting, opening a foreign plant | [2.2](lessons/02-02-which-firms-export.md), [2.5](lessons/02-05-value-chains-and-multinationals.md) |
| $B$, $d$ | how good a market is for any firm; share of business left after trade costs, $d = \tau^{1-\sigma}$ | [2.2](lessons/02-02-which-firms-export.md) |
| $\varepsilon$ | trade elasticity: percent fall in trade when trade costs rise 1 percent, as a positive number | [2.3](lessons/02-03-gravity.md) |
| $\lambda$ | share of spending that goes to home-made goods; $\lambda_{ni}$ is $n$'s share spent on goods from $i$ | [2.3](lessons/02-03-gravity.md), [2.4](lessons/02-04-how-big-are-the-gains.md) |
| $t$, $T$ | tariff rate, as a fraction of the import price; tariff per unit, $T = tP^*$. In 5.2, $T$ is the date of an attack | [2.5](lessons/02-05-value-chains-and-multinationals.md), [3.1](lessons/03-01-tariffs-and-quotas-in-a-small-country.md) |
| $D$, $S$, $M$ | demand, home supply, imports. $S$ is market size in 2.1, a seller's attractiveness $S_i$ in 2.3 and national saving in Module 4. In 3.4, $M_0$ and $M_1$ are imports before and after a deal. In 5.2, $M$ is money and $D$ domestic credit | [3.1](lessons/03-01-tariffs-and-quotas-in-a-small-country.md) |
| $\omega$, $m$ | elasticity of foreign export supply; of home import demand (3.2). $m$ is also the share of stranded workers rehired per year (3.6), money in percent (4.6), imports lost per unit of income (5.4). $\omega$ is a member's weight in 5.5 | [3.2](lessons/03-02-the-optimal-tariff-and-who-pays.md) |
| $g(T)$, $\ell(T)$ | what a tariff gains its maker; what it costs the partner | [3.3](lessons/03-03-trade-wars-and-what-agreements-are-for.md) |
| $CA$, $FA$, $TB$ | current account; financial account; trade balance (the same as net exports, $NX$) | [4.1](lessons/04-01-the-balance-of-payments.md) |
| $S_p$, $\mathcal T$, $G$ | private saving; taxes net of transfers; government spending | [4.1](lessons/04-01-the-balance-of-payments.md) |
| $\beta$; $i$, $r$ | patience; nominal and real interest rate. $\beta$ is also a regression coefficient: a dummy's in 2.3, exposure's in 3.6 | [4.2](lessons/04-02-borrowing-from-the-world.md) |
| $W$, $w$ | net international investment position; its ratio to GDP (4.3 only, elsewhere $w$ is a wage) | [4.3](lessons/04-03-external-wealth-and-the-dollars-privilege.md) |
| $a$, $\ell$; $y_A$, $y_L$ | foreign assets and liabilities as ratios to GDP; what they pay and cost. In 2.5, $a$ is imported inputs as a share of a good's price and $t_m$ the tariff on them | [4.3](lessons/04-03-external-wealth-and-the-dollars-privilege.md) |
| $g$ | growth of nominal GDP (4.3); of productivity (4.4) | [4.3](lessons/04-03-external-wealth-and-the-dollars-privilege.md) |
| $z_T$, $z_N$, $\gamma$ | output per hour in tradables and nontradables; share of nontradables in spending | [4.4](lessons/04-04-price-levels-and-the-real-exchange-rate.md) |
| $e$, $e^e$ | home price of one unit of foreign currency (**up = depreciation**); its expected future value | [4.4](lessons/04-04-price-levels-and-the-real-exchange-rate.md) |
| $q$ | real exchange rate, $eP^*/P$ (up = home goods cheaper). In 2.1 and 3.5, one firm's output | [4.4](lessons/04-04-price-levels-and-the-real-exchange-rate.md) |
| $b$ | slope in the interest-parity regression (4.5). In 5.4, foreign-currency debt in percent of GDP | [4.5](lessons/04-05-interest-parity-and-the-carry-trade.md) |
| $h$ | fall in money demand, in percent, per point of interest or expected depreciation | [4.6](lessons/04-06-overshooting.md) |
| $\eta_X$, $\eta_M$ | percent rise in export volume, and fall in import volume, per 1 percent depreciation | [5.1](lessons/05-01-does-a-weaker-currency-help.md) |
| $R$, $\mu$, $N$ | reserves; yearly growth of domestic credit; money demand under a trusted peg | [5.2](lessons/05-02-the-crisis-you-can-date.md) |
| $x$, $C$ | how much the peg already hurts; the fixed cost of leaving it. $x$ is also the share of adjustment left (4.6) and a needed real depreciation (5.5); $C_1$, $C_2$ are spending in two periods (4.2) | [5.3](lessons/05-03-the-crisis-that-causes-itself.md) |
| $\Delta K$, $R_u$, $\kappa$, $\delta$ | swing in capital inflows; usable reserves; trade-balance gain per 1 percent of depreciation; depreciation in percent. $\delta$ is also the discount factor (3.3) and the effect of distance on trade costs (2.3) | [5.4](lessons/05-04-sudden-stops-reserves-and-capital-controls.md) |
| $\pi$ | a probability: of a crash (4.5), a devaluation (5.3) or a crisis (5.4). In 2.2, a firm's profit; in 5.5, inflation, with $\pi^*$ the partners' | [2.2](lessons/02-02-which-firms-export.md), [4.5](lessons/04-05-interest-parity-and-the-carry-trade.md) |
| $\sigma_s$, $\rho$ | standard deviation of demand shocks; their correlation between members | [5.5](lessons/05-05-currency-unions.md) |

## Definitions

### Opportunity cost

What you give up to make one more unit: hours in this good divided by hours in the other.

$$\frac{a_{LM}}{a_{LS}}\ \text{shirts per box of medicine}$$

*Introduced:* [1.1](lessons/01-01-comparative-advantage.md)

### Comparative advantage

Having the *lower opportunity cost* of a good. It decides who exports what. Nobody can
have it in everything, and nobody lacks it in everything.

*Introduced:* [1.1](lessons/01-01-comparative-advantage.md)

### Absolute advantage

Needing fewer hours to make a good. It decides who is richer, not who exports what.

*Introduced:* [1.1](lessons/01-01-comparative-advantage.md)

### Autarky

No trade. The home relative price then equals the country's own opportunity cost.

*Introduced:* [1.1](lessons/01-01-comparative-advantage.md)

### Chain of comparative advantage

Goods ranked by Home's productivity edge $A_j = a_{Lj}^*/a_{Lj}$. Home makes the goods above
the relative wage and buys those below it.

*Introduced:* [1.2](lessons/01-02-wages-many-goods-and-trade-costs.md)

### Relative wage

Home's wage over Foreign's in the same money, $w/w^*$. It settles between the
productivity edges of the last good Home makes and the first it does not.

*Introduced:* [1.2](lessons/01-02-wages-many-goods-and-trade-costs.md)

### Iceberg trade cost

Ship $\tau$ units for one to arrive. The delivered cost is $\tau$ times the cost at the factory.

*Introduced:* [1.2](lessons/01-02-wages-many-goods-and-trade-costs.md)

### Nontraded goods

Goods each country makes for itself because no productivity edge covers the cost of
moving them: $\frac1\tau\frac{w}{w^*} < A_j < \tau\frac{w}{w^*}$. Haircuts and housing are the extreme case.

*Introduced:* [1.2](lessons/01-02-wages-many-goods-and-trade-costs.md), [4.4](lessons/04-04-price-levels-and-the-real-exchange-rate.md)

### Terms of trade

How much import a unit of export buys: export price over import price. One country's
gain on it is the other's loss.

*Introduced:* [1.3](lessons/01-03-the-terms-of-trade.md)

### Immiserizing growth

Growth in an export industry that lowers the export price by so much that the country
ends up poorer. It needs a large exporter and inelastic demand.

*Introduced:* [1.3](lessons/01-03-the-terms-of-trade.md)

### Specific and mobile factors

A specific factor is stuck in its industry (a vineyard, a press). A mobile one can move
(general labor). Which is which depends on how long you wait.

*Introduced:* [1.4](lessons/01-04-specific-factors-the-short-run.md)

### Ambiguous real wage

When one good's price rises, the mobile factor's wage rises by less. It buys more of the
other good and less of this one, so the effect depends on what workers buy.

*Introduced:* [1.4](lessons/01-04-specific-factors-the-short-run.md)

### Compensation

The test of whether winners *could* pay losers and still be ahead. Trade passes it.
Whether they do pay is another matter.

*Introduced:* [1.4](lessons/01-04-specific-factors-the-short-run.md)

### Zero-profit conditions

Price equals unit cost in every industry that operates. With two goods and two factors,
goods prices alone then fix the wage and the return to capital.

$$P_j = a_{Lj}\,w + a_{Kj}\,r_K$$

*Introduced:* [1.5](lessons/01-05-stolper-samuelson-the-long-run.md)

### Stolper-Samuelson theorem

A rise in a good's price raises the real return of the factor used intensively in it and
*lowers* the real return of the other. So opening to trade helps the abundant factor and
hurts the scarce one, whatever industry they work in.

*Introduced:* [1.5](lessons/01-05-stolper-samuelson-the-long-run.md)

### Magnification effect

Factor prices move by more than goods prices, in both directions:
$\%\Delta w < \%\Delta P_c < \%\Delta P_m < \%\Delta r_K$, with $c$ the labor-intensive good and $m$ the capital-intensive one.

*Introduced:* [1.5](lessons/01-05-stolper-samuelson-the-long-run.md)

### Rybczynski effect

At fixed goods prices, more of one factor raises output of the good that uses it
intensively more than proportionally, and *lowers* output of the other.

*Introduced:* [1.6](lessons/01-06-heckscher-ohlin-and-the-evidence.md)

### Heckscher-Ohlin theorem

A country exports the good that uses its abundant factor intensively. "Abundant" is
relative to other factors and to the world.

*Introduced:* [1.6](lessons/01-06-heckscher-ohlin-and-the-evidence.md)

### Factor-price equalization

Same technology, same goods prices, both goods made in both places: then the same wages
and the same return to capital. It fails in the world mostly because technology differs.

*Introduced:* [1.6](lessons/01-06-heckscher-ohlin-and-the-evidence.md)

### Leontief paradox

In 1947 US exports used *less* capital per worker than the goods that competed with its
imports. Explained in part by skill, land and differences in technology.

*Introduced:* [1.6](lessons/01-06-heckscher-ohlin-and-the-evidence.md)

### Economies of scale

Average cost falls with output, because a fixed cost is spread: $AC = c + F/q$.

*Introduced:* [2.1](lessons/02-01-scale-and-variety.md)

### Monopolistic competition

Many firms, each with a slightly different product. Each has some pricing power, and
entry removes the profit.

*Introduced:* [2.1](lessons/02-01-scale-and-variety.md)

### Elasticity of substitution

How easily buyers replace one variety with another, $\sigma > 1$. The markup is
$\sigma/(\sigma - 1)$. Low $\sigma$ means variety is worth a lot.

*Introduced:* [2.1](lessons/02-01-scale-and-variety.md)

### Intra-industry trade

Two-way trade in the same kind of good. Measured by the Grubel–Lloyd index
$1 - \frac{|X - M|}{X + M}$: 0 for one-way, 1 for balanced.

*Introduced:* [2.1](lessons/02-01-scale-and-variety.md)

### Home-market effect

With scale economies and trade costs, an industry settles where its demand is largest,
and that country exports the good.

*Introduced:* [2.1](lessons/02-01-scale-and-variety.md)

### Productivity cutoffs

The productivity below which a firm closes, and the higher one above which it exports.

$$\varphi_d^{\,\sigma-1} = \frac fB, \qquad \varphi_x^{\,\sigma-1} = \frac{f_x}{dB}$$

*Introduced:* [2.2](lessons/02-02-which-firms-export.md)

### Selection effect of trade

Opening gives the best firms an extra prize, competition for it makes every market
harder, and the weakest firms close. Average productivity rises.

*Introduced:* [2.2](lessons/02-02-which-firms-export.md)

### Trade elasticity

Percent fall in purchases from a source, relative to purchases at home, when buying from
it costs 1 percent more. About 5 from studies using tariffs; smaller in the first years.

*Introduced:* [2.3](lessons/02-03-gravity.md)

### Gravity equation

Trade is proportional to the two economies' sizes and falls with the cost of trade
between them, *relative* to their costs with everyone else.

$$X_{ni} = \frac{Y_i\,E_n}{Y_{\text{world}}}\left(\frac{\tau_{ni}}{\Pi_i\,P_n}\right)^{-\varepsilon}$$

where $X_{ni}$ is what $n$ buys from $i$, $Y_i$ is $i$'s output and $E_n$ is $n$'s spending.

*Introduced:* [2.3](lessons/02-03-gravity.md)

### Multilateral resistance

How hard it is for $i$ to sell to everyone ($\Pi_i$), and for $n$ to buy from everyone
($P_n$). Remote pairs trade more with each other for it.

*Introduced:* [2.3](lessons/02-03-gravity.md)

### Domestic expenditure share

The part of a country's spending on goods that goes to its own producers, $\lambda$. Use
total sales in the denominator, not GDP.

*Introduced:* [2.4](lessons/02-04-how-big-are-the-gains.md)

### Gains-from-trade formula

Real income with trade over real income without it. Same result in several models.

$$\lambda^{-1/\varepsilon}$$

*Introduced:* [2.4](lessons/02-04-how-big-are-the-gains.md)

### Value-added exports

What a country contributed to the things foreigners finally bought. Gross exports count
every border crossing.

*Introduced:* [2.5](lessons/02-05-value-chains-and-multinationals.md)

### Effective rate of protection

Protection of what a producer itself adds, after tariffs on inputs. It can be several
times the tariff, or negative.

$$ERP = \frac{t - a\,t_m}{1 - a}$$

where $t$ is the tariff on the finished good, $a$ is the cost of imported inputs as a share of its price, and $t_m$ is the tariff on those inputs.

*Introduced:* [2.5](lessons/02-05-value-chains-and-multinationals.md)

### Proximity-concentration trade-off

Export (one plant, freight on every unit) or open a plant abroad (a second fixed cost, no
freight). The most productive firms open plants.

*Introduced:* [2.5](lessons/02-05-value-chains-and-multinationals.md)

### Import quota

A limit on quantity. The home price rises until demand less supply equals the limit. The
same as some tariff today, and different once demand or supply moves.

*Introduced:* [3.1](lessons/03-01-tariffs-and-quotas-in-a-small-country.md)

### Quota rent

The gap between home and world price times the quota. It goes to whoever holds the
licenses. If they are foreign, the country loses it.

*Introduced:* [3.1](lessons/03-01-tariffs-and-quotas-in-a-small-country.md)

### Optimal tariff

The rate at which a large country's gain from cheaper imports is greatest, net of lost
trade. Zero for a small country, and assumes nobody retaliates.

$$t_{\text{opt}} = \frac1\omega$$

*Introduced:* [3.2](lessons/03-02-the-optimal-tariff-and-who-pays.md)

### Terms-of-trade gain

What a tariff takes from foreigners: the fall in the world price times the imports that
remain.

*Introduced:* [3.2](lessons/03-02-the-optimal-tariff-and-who-pays.md)

### Pass-through

The share of a tariff that shows up in the home price. The side that can walk away pays
less.

$$\frac{\omega}{\omega + m}\quad\text{(small tariffs)}$$

*Introduced:* [3.2](lessons/03-02-the-optimal-tariff-and-who-pays.md)

### Lerner symmetry

With trade balanced over time, a uniform tax on imports is the same as a uniform tax on
exports.

*Introduced:* [3.2](lessons/03-02-the-optimal-tariff-and-who-pays.md)

### Terms-of-trade prisoner's dilemma

Each large country's best tariff is positive whatever the other does, and both would be
better off if neither charged one.

*Introduced:* [3.3](lessons/03-03-trade-wars-and-what-agreements-are-for.md)

### Reciprocity

Each side's concession opens as much trade as it receives, so that the price effects
cancel.

*Introduced:* [3.3](lessons/03-03-trade-wars-and-what-agreements-are-for.md)

### Most-favored-nation treatment

A tariff cut offered to one member goes to all. It keeps a concession from being made
worthless later.

*Introduced:* [3.3](lessons/03-03-trade-wars-and-what-agreements-are-for.md)

### Trade creation

New trade that a preferential deal brings: imports from a partner replace dearer home
production or unmet demand. A gain.

*Introduced:* [3.4](lessons/03-04-preferential-deals-creation-and-diversion.md)

### Trade diversion

Old trade moved from the cheapest supplier to a dearer partner who pays no tariff. A
loss, paid out of the tariff revenue that disappears.

*Introduced:* [3.4](lessons/03-04-preferential-deals-creation-and-diversion.md)

### Free-trade area

Members drop tariffs on each other and keep their own toward outsiders.

*Introduced:* [3.4](lessons/03-04-preferential-deals-creation-and-diversion.md)

### Customs union

A free-trade area with one common external tariff.

*Introduced:* [3.4](lessons/03-04-preferential-deals-creation-and-diversion.md)

### Rules of origin

How much of a good must be made inside a free-trade area to enter free. Without them,
everything would come in through the member with the lowest tariff.

*Introduced:* [3.4](lessons/03-04-preferential-deals-creation-and-diversion.md)

### Targeting principle

Correct a market failure with the policy that acts directly on it. A tariff rarely does,
because few failures happen at the border.

*Introduced:* [3.5](lessons/03-05-industrial-policy.md)

### Mill-Bastable test

An infant industry must not only grow up but repay the early losses, with interest.

*Introduced:* [3.5](lessons/03-05-industrial-policy.md)

### External economies

Each firm's cost falls when the local *industry* grows. Location can then be an accident
of history.

*Introduced:* [3.5](lessons/03-05-industrial-policy.md)

### Strategic trade policy

A subsidy that shifts profit from a foreign rival to a home firm in an industry with few
firms. It reverses sign if firms compete in prices, and fails if both governments do it.

*Introduced:* [3.5](lessons/03-05-industrial-policy.md)

### Relative effect

What a comparison of regions measures: how much worse exposed places did than unexposed
ones. Not the national total.

*Introduced:* [3.6](lessons/03-06-import-shocks-and-adjustment.md)

### Adjustment assistance

Support for workers who lose jobs to imports. The US program has taken no new applicants
since July 2022.

*Introduced:* [3.6](lessons/03-06-import-shocks-and-adjustment.md)

### Current account

What a country earns from abroad less what it pays: trade balance, plus primary income
(interest, profits, wages), plus secondary income (transfers).

$$CA = S - I$$

*Introduced:* [4.1](lessons/04-01-the-balance-of-payments.md)

### Financial account

Home purchases of foreign assets less foreign purchases of home assets. Equal to the
current account, apart from a small capital account and errors.

*Introduced:* [4.1](lessons/04-01-the-balance-of-payments.md)

### Bilateral balance

The balance with one country. It tells you about supply chains. The overall balance tells
you about saving and investment.

*Introduced:* [4.1](lessons/04-01-the-balance-of-payments.md)

### Intertemporal current account

The deficit or surplus a country *should* run: borrow against temporary falls in income
and for good projects, adjust to anything permanent.

*Introduced:* [4.2](lessons/04-02-borrowing-from-the-world.md)

### Net international investment position

Assets a country owns abroad less what foreigners own at home, $W = A - L$.

*Introduced:* [4.3](lessons/04-03-external-wealth-and-the-dollars-privilege.md)

### Valuation effects

Changes in external wealth from prices and exchange rates, with no trade in goods at all.

*Introduced:* [4.3](lessons/04-03-external-wealth-and-the-dollars-privilege.md)

### Stabilizing trade balance

The trade balance that keeps external wealth a constant share of GDP.

$$tb = \frac{g}{1+g}\,w - (y_A a - y_L\ell)$$

*Introduced:* [4.3](lessons/04-03-external-wealth-and-the-dollars-privilege.md)

### Exorbitant privilege

Earning more on foreign assets than you pay on foreign debts, $y_A - y_L$, because others
want your debt for its safety and ease of sale.

*Introduced:* [4.3](lessons/04-03-external-wealth-and-the-dollars-privilege.md)

### Law of one price

The same tradable good costs the same everywhere in one currency, $P_T = eP_T^*$. Close to
true for wheat, far from it for cars.

*Introduced:* [4.4](lessons/04-04-price-levels-and-the-real-exchange-rate.md)

### Purchasing-power parity

The exchange rate at which a basket costs the same in both countries. Use it to compare
living standards. Use market rates for what a country can buy from abroad.

*Introduced:* [4.4](lessons/04-04-price-levels-and-the-real-exchange-rate.md)

### Balassa-Samuelson effect

Productive export industries mean high wages, and so dear services. Rich countries are
expensive, and countries that catch up get dearer.

$$\frac{P}{eP^*} = \left(\frac{z_T/z_N}{z_T^*/z_N^*}\right)^{\gamma}$$

*Introduced:* [4.4](lessons/04-04-price-levels-and-the-real-exchange-rate.md)

### Real exchange rate

The price of foreign goods in units of home goods, $q = eP^*/P$. Up means home goods are
cheaper: a real depreciation.

*Introduced:* [4.4](lessons/04-04-price-levels-and-the-real-exchange-rate.md)

### Covered interest parity

The forward price is today's price adjusted for the interest gap. Arbitrage enforces it.

$$F = e\,\frac{1+i}{1+i^*}$$

*Introduced:* [4.5](lessons/04-05-interest-parity-and-the-carry-trade.md)

### Uncovered interest parity

The claim that the high-interest currency is expected to fall by the interest gap,
$i - i^* \approx$ expected depreciation. Rejected by the data on average.

*Introduced:* [4.5](lessons/04-05-interest-parity-and-the-carry-trade.md)

### Forward-premium puzzle

In regressions high-interest currencies tend to *rise*. The average slope over 75
estimates was $-0.88$, against 1 in theory.

*Introduced:* [4.5](lessons/04-05-interest-parity-and-the-carry-trade.md)

### Carry trade

Borrow in a low-interest currency, lend in a high-interest one. Many small gains, a few
large losses.

*Introduced:* [4.5](lessons/04-05-interest-parity-and-the-carry-trade.md)

### Cross-currency basis

The dollar rate paid directly, less the rate paid by borrowing another currency and
swapping it. Usually negative since 2008: the world pays extra for dollars.

*Introduced:* [4.5](lessons/04-05-interest-parity-and-the-carry-trade.md)

### Monetary neutrality

In the long run a rise in money raises all prices and the price of foreign currency in
proportion, and changes nothing real.

*Introduced:* [4.6](lessons/04-06-overshooting.md)

### Overshooting

After a monetary change the exchange rate jumps past its long-run value and comes back,
because goods prices cannot jump.

*Introduced:* [4.6](lessons/04-06-overshooting.md)

### Marshall-Lerner condition

From balanced trade, a depreciation improves the balance if $\eta_X + \eta_M > 1$.

*Introduced:* [5.1](lessons/05-01-does-a-weaker-currency-help.md)

### J-curve

The balance first falls (the import bill rises at once) and then rises (volumes respond
slowly).

*Introduced:* [5.1](lessons/05-01-does-a-weaker-currency-help.md)

### Exchange-rate pass-through

Percent rise in import prices, in home currency, for a 1 percent depreciation. High in
most countries, low in the United States.

*Introduced:* [5.1](lessons/05-01-does-a-weaker-currency-help.md)

### Dominant-currency pricing

Much trade is priced in dollars, even between other countries. A depreciation against the
dollar then cuts imports at once and raises exports little.

*Introduced:* [5.1](lessons/05-01-does-a-weaker-currency-help.md)

### Shadow exchange rate

Where the currency would float if reserves were zero, $\tilde e = (D + h\mu)/N$. The peg is
attacked when it reaches the pegged rate.

*Introduced:* [5.2](lessons/05-02-the-crisis-you-can-date.md)

### First-generation crisis

A peg undone by a deficit paid for with money. It ends on a date that can be computed,
with reserves still in hand.

*Introduced:* [5.2](lessons/05-02-the-crisis-you-can-date.md)

### Second-generation crisis

A peg the government *could* keep and gives up because doubt makes keeping it too painful.

*Introduced:* [5.3](lessons/05-03-the-crisis-that-causes-itself.md)

### Multiple equilibria

Two outcomes, each making itself true. For a peg: $\sqrt C - s < x < \sqrt C$.

*Introduced:* [5.3](lessons/05-03-the-crisis-that-causes-itself.md)

### Coordination game

A game in which each wants to do what the others do. Unlike the prisoner's dilemma, there
is no single best action.

*Introduced:* [5.3](lessons/05-03-the-crisis-that-causes-itself.md)

### Sudden stop

Foreign lending ends or reverses, so that the current account must rise at once.

*Introduced:* [5.4](lessons/05-04-sudden-stops-reserves-and-capital-controls.md)

### Currency mismatch

Owing foreign currency and earning home currency. A depreciation then raises debts.

*Introduced:* [5.4](lessons/05-04-sudden-stops-reserves-and-capital-controls.md)

### Greenspan-Guidotti rule

Hold reserves at least equal to foreign debt falling due within a year.

*Introduced:* [5.4](lessons/05-04-sudden-stops-reserves-and-capital-controls.md)

### Swap lines

Credit in dollars from the Federal Reserve to other central banks. About 580 billion
dollars in December 2008, 449 billion in May 2020.

*Introduced:* [5.4](lessons/05-04-sudden-stops-reserves-and-capital-controls.md)

### Optimum currency area

A group for which the gains from one currency exceed the cost of losing separate monetary
policies.

*Introduced:* [5.5](lessons/05-05-currency-unions.md)

### Asymmetric shocks

Shocks that hit members differently. Only these make a shared currency costly.

*Introduced:* [5.5](lessons/05-05-currency-unions.md)

### Internal devaluation

Becoming cheaper through lower wages and prices, when the exchange rate is fixed. Slow,
and it raises the weight of debts.

*Introduced:* [5.5](lessons/05-05-currency-unions.md)

### Option value of waiting

What it is worth to see how things turn out before making an investment that cannot be
undone.

*Introduced:* [5.6](lessons/05-06-reading-an-episode-the-us-tariffs-since-2025.md)

## Formulas and rules

### Which model for which question

| Question | Model | Lesson |
|---|---|---|
| Who exports what? | Compare opportunity costs; with many goods, cut the chain at the relative wage | [1.1](lessons/01-01-comparative-advantage.md), [1.2](lessons/01-02-wages-many-goods-and-trade-costs.md) |
| Who gains and loses *now*? | Specific factors: the stuck factor follows its industry | [1.4](lessons/01-04-specific-factors-the-short-run.md) |
| Who gains and loses *in the end*? | Stolper–Samuelson: abundant factor gains, scarce factor loses | [1.5](lessons/01-05-stolper-samuelson-the-long-run.md) |
| Why do similar countries trade similar goods? | Scale and variety | [2.1](lessons/02-01-scale-and-variety.md) |
| What happens to firms? | Productivity cutoffs | [2.2](lessons/02-02-which-firms-export.md) |
| How much do two countries trade? | Gravity | [2.3](lessons/02-03-gravity.md) |
| How much is all trade worth? | $\lambda^{-1/\varepsilon}$ | [2.4](lessons/02-04-how-big-are-the-gains.md) |
| What does a tariff cost? | Two triangles; for a large country, less the terms-of-trade gain | [3.1](lessons/03-01-tariffs-and-quotas-in-a-small-country.md), [3.2](lessons/03-02-the-optimal-tariff-and-who-pays.md) |
| Is a trade deal good? | Creation less diversion | [3.4](lessons/03-04-preferential-deals-creation-and-diversion.md) |
| Is protection justified? | Name the failure, then target it | [3.5](lessons/03-05-industrial-policy.md) |
| Is a deficit too large? | What is it for; what keeps $w$ constant | [4.2](lessons/04-02-borrowing-from-the-world.md), [4.3](lessons/04-03-external-wealth-and-the-dollars-privilege.md) |
| Where is the currency going? | Years: PPP. Today: the sum of future interest gaps. Next month: nobody knows | [4.4](lessons/04-04-price-levels-and-the-real-exchange-rate.md), [4.6](lessons/04-06-overshooting.md) |
| Will the peg hold? | Is the central bank financing a deficit (first generation)? Is keeping it painful (second)? Are debts in dollars (sudden stop)? | [5.2](lessons/05-02-the-crisis-you-can-date.md), [5.3](lessons/05-03-the-crisis-that-causes-itself.md), [5.4](lessons/05-04-sudden-stops-reserves-and-capital-controls.md) |

### Comparative advantage and wages

| Rule | Formula |
|---|---|
| World price lies between opportunity costs | $\dfrac{a_{LM}}{a_{LS}} \le p \le \dfrac{a^*_{LM}}{a^*_{LS}}$ |
| Home makes good $j$ if | $A_j = \dfrac{a^*_{Lj}}{a_{Lj}} > \dfrac{w}{w^*}$ |
| Relative wage, equal spending on $N$ goods, Home makes $k$ | $\dfrac{w}{w^*} = \dfrac{k}{N-k}\cdot\dfrac{L^*}{L}$ |
| With trade costs, Home exports if; imports if | $A_j > \tau\dfrac{w}{w^*}$; $\quad A_j < \dfrac1\tau\dfrac{w}{w^*}$ |
| Price with equal spending on two goods | $p = Q_S/Q_M$ |
| Value of a small terms-of-trade change | $s_X \times \%\Delta(\text{terms of trade})$ |

*From* [1.1](lessons/01-01-comparative-advantage.md), [1.2](lessons/01-02-wages-many-goods-and-trade-costs.md), [1.3](lessons/01-03-the-terms-of-trade.md)

### Who gains and who loses

If the price of good 1 rises and good 2's does not:

| | Loses | In between | Gains most |
|---|---|---|---|
| **Short run** (1.4) | factor stuck in 2: $\%\Delta r_T < 0$ | mobile labor: $0 < \%\Delta w < \%\Delta P_1$ | factor stuck in 1: $> \%\Delta P_1$ |
| **Long run** (1.5) | factor used intensively in 2: $< 0$ | nobody | factor used intensively in 1: $> \%\Delta P_1$ |

- Hiring: $w = P_1 MPL_1 = P_2 MPL_2$.
- Two price changes, two unknowns: $\%\Delta P_j = \theta_{Lj}\%\Delta w + \theta_{Kj}\%\Delta r_K$.
- Factor content of trade: net exports of factor $f$ equal $V_f - s\,V_f^{\text{world}}$.

*From* [1.4](lessons/01-04-specific-factors-the-short-run.md), [1.5](lessons/01-05-stolper-samuelson-the-long-run.md), [1.6](lessons/01-06-heckscher-ohlin-and-the-evidence.md)

### Scale, firms and multinationals

| | Formula |
|---|---|
| Average cost with $n$ firms in a market of size $S$ | $AC = c + nF/S$ |
| Price with $n$ rivals ($b$ = sales sensitivity) | $P = c + 1/(bn)$ |
| Number of firms | $n = \sqrt{S/(bF)}$ |
| Worth of variety (satisfaction per dollar) | $n^{1/(\sigma-1)}/P$ |
| Profit at home; from exporting; from a foreign plant | $B\varphi^{\sigma-1} - f$; $\ dB\varphi^{\sigma-1} - f_x$; $\ B\varphi^{\sigma-1} - f_I$ |
| Cutoff to open a plant, not export | $\varphi_I^{\,\sigma-1} = \dfrac{f_I - f_x}{(1-d)B}$ |

*From* [2.1](lessons/02-01-scale-and-variety.md), [2.2](lessons/02-02-which-firms-export.md), [2.5](lessons/02-05-value-chains-and-multinationals.md)

### Gravity and the gains

| | Formula |
|---|---|
| Share of $n$'s spending on $i$ | $\lambda_{ni} = S_i\tau_{ni}^{-\varepsilon}\big/\sum_k S_k\tau_{nk}^{-\varepsilon}$ |
| A dummy with coefficient $\beta$: effect on trade | $e^\beta - 1$ |
| Its tariff equivalent | $e^{\beta/\varepsilon} - 1$ |
| Gains from trade, against autarky | $\lambda^{-1/\varepsilon} - 1$ |
| Effect of a change in the home share (before tariff revenue) | $(\lambda'/\lambda)^{-1/\varepsilon} - 1$ |

*From* [2.3](lessons/02-03-gravity.md), [2.4](lessons/02-04-how-big-are-the-gains.md)

### Tariffs

Home price $P^* + T$, imports fall by $\Delta M$ to $M_1$.

| | Small country | Large country |
|---|---|---|
| Who pays | home buyers, all of it | home share $\approx \omega/(\omega + m)$ |
| Buyers | minus price rise × average bought | same |
| Producers | plus price rise × average made | same |
| Revenue | $T M_1$ | $T M_1$ |
| Net | $-\frac12 T\,\Delta M$ | (fall in $P^*$) × $M_1$, minus $\frac12$ × (rise in $P$) × $\Delta M$ |
| Best rate | 0 | $1/\omega$ |

- Quota: same prices as the tariff that gives the same $M_1$. Revenue becomes rent. If foreigners hold the licenses, subtract it.
- Production subsidy at the same rate: same output, buyers unaffected, only the production triangle is lost.
- With linear curves, doubling a tariff multiplies the triangles by four.
- Effective protection: $(t - a\,t_m)/(1 - a)$.

*From* [3.1](lessons/03-01-tariffs-and-quotas-in-a-small-country.md), [3.2](lessons/03-02-the-optimal-tariff-and-who-pays.md), [2.5](lessons/02-05-value-chains-and-multinationals.md)

### Trade agreements and preferences

- Payoff to Home: $g(T_H) - \ell(T_F)$. Own tariff is a gain on imports, theirs a loss on exports.
- Cooperation holds in a repeated game if the one-time gain from cheating is at most $\frac{\delta}{1-\delta}$ times the yearly loss from punishment.
- Preferential deal with a partner at $P_R$, where $P^* < P_R < P^* + T$:

$$\Delta W = \underbrace{\tfrac12(P^* + T - P_R)(M_1 - M_0)}_{\text{creation}} - \underbrace{(P_R - P^*)M_0}_{\text{diversion}}$$

where $M_0$ and $M_1$ are imports before and after the deal.

- If $P_R > P^* + T$ nothing changes. If $P_R \le P^*$ there is only creation.

*From* [3.3](lessons/03-03-trade-wars-and-what-agreements-are-for.md), [3.4](lessons/03-04-preferential-deals-creation-and-diversion.md)

### Industrial policy

- Infant industry: protect only if $\sum_{t\le N}\frac{c_t - P^*}{(1+r)^t} < \sum_{t>N}\frac{P^* - c_t}{(1+r)^t}$, *and* there is a reason private lenders would not pay.
- A yearly gain $G$ forever, starting after year $N$, is worth $\dfrac{G/r}{(1+r)^N}$ today.
- Cournot with subsidy $s$ to firm 1, and demand less cost of $A - q_1 - q_2$: $q_1 = \frac{A + 2s}{3}$, $q_2 = \frac{A - s}{3}$.
- Ranking for a production spillover: production subsidy, then tariff. For a research spillover: research subsidy, then production subsidy, then tariff.

*From* [3.5](lessons/03-05-industrial-policy.md)

### Adjustment

- Share of a jobs gap still open after $t$ years: $(1 - m)^t$. Half-life: $\ln 0.5/\ln(1 - m)$. At 10 percent a year, 6.6 years; at 25 percent, 2.4.
- A regional estimate $\beta$ times average exposure equals the national effect only if trade has no effect common to all regions.

*From* [3.6](lessons/03-06-import-shocks-and-adjustment.md)

### External accounts

| | Identity |
|---|---|
| Current account | $CA = TB + \text{primary income} + \text{secondary income}$ |
| Two sides of one entry | $CA = FA$ |
| Saving and investment | $CA = S - I = (S_p - I) + (\mathcal T - G)$ |
| External wealth | $W_t = W_{t-1} + CA_t + VAL_t$ |
| Deficit that keeps $w$ constant | $ca = \dfrac{g}{1+g}\,w$ |
| Where a constant $ca$ leads | $w \to ca\,\dfrac{1+g}{g}$ |
| Trade balance needed, one interest rate $r$ | $tb = -\dfrac{r-g}{1+g}\,w$ |

**Bookkeeping.** Imports, income paid and transfers sent are minus in the current account.
A foreigner who ends up with more claims on you is a minus in the financial account. A swap
of one asset for another leaves the current account alone.

*From* [4.1](lessons/04-01-the-balance-of-payments.md), [4.3](lessons/04-03-external-wealth-and-the-dollars-privilege.md)

### Borrowing over time

- Spending: $C_1 = \frac{1}{1+\beta}\Big(Y_1 - I + \frac{Y_2 + F(I)}{1+r}\Big)$, $C_2 = \beta(1+r)C_1$.
- Current account: $CA_1 = Y_1 - C_1 - I$.
- Investment: $F'(I) = 1 + r$, whatever saving is.
- Temporary fall in income: borrow. Permanent fall: do not. Good news about later: borrow.
- Permanent tariff: no effect on the balance. Tariff announced for later: deficit now.

*From* [4.2](lessons/04-02-borrowing-from-the-world.md)

### Exchange rates and parity

| | Formula |
|---|---|
| Real exchange rate | $q = eP^*/P$ |
| Market income from PPP income | multiply by the price level, $P/(eP^*)$ |
| Catch-up and the price level | $-\frac{\Delta q}{q} \approx \gamma[(g_T - g_N) - (g_T^* - g_N^*)]$ |
| Forward | $F = e\,\frac{1+i}{1+i^*}$ |
| Regression test of UIP | $\Delta e/e = \alpha + b(i - i^*)$; theory $b = 1$, data $\approx -0.9$ |
| Expected carry return per point of interest gap | $1 - b$ |
| Fair pricing with crash risk $\pi$, money worth $k$ times as much in a crash | $(1-\pi)\,\text{gain} = \pi k\,\text{loss}$ |

*From* [4.4](lessons/04-04-price-levels-and-the-real-exchange-rate.md), [4.5](lessons/04-05-interest-parity-and-the-carry-trade.md)

### Overshooting formulas

All in percent above the old level, money up by $m$ for good:

- Interest rate at once: $i - i^* = -m/h$.
- Jump: $e_0 = m\left(1 + \frac1{h\theta}\right)$. Long run: $\bar e = \bar p = m$.
- Path: $e = m + (e_0 - m)x$ and $p = m(1 - x)$, with $x = \exp(-\theta t)$.
- For any path of interest rates: $e_0 - \bar e = -\sum(i - i^*)$ over all future years.

*From* [4.6](lessons/04-06-overshooting.md)

### Depreciation and the trade balance

- In home currency: $\Delta TB \approx [X\eta_X + M\eta_M - M]\,\Delta e/e$.
- In foreign currency: $\Delta TB^* \approx [X(\eta_X - 1) + M\eta_M]\,\Delta e/e$.
- From balance both reduce to $\eta_X + \eta_M > 1$. From a deficit they can differ in sign.

*This assumes exports are priced in home currency and imports in foreign.* With dollar
prices on both sides, exports in dollars do not move at first, and imports fall by $\eta_M$.

*From* [5.1](lessons/05-01-does-a-weaker-currency-help.md)

### Crises compared

| | First generation | Second generation | Sudden stop |
|---|---|---|---|
| What is wrong | money-financed deficit, now or expected | the peg hurts, and doubt makes it hurt more | dependence on foreign lending, dollar debts |
| Key formula | $T = \dfrac{R_0}{\mu} - h$; last $h\mu$ goes in a day | $\sqrt C - s < x < \sqrt C$ | $\lvert\Delta K\rvert - R_u = \kappa\delta + m\lvert\Delta Y\rvert$ |
| Do extra reserves help? | delay only | yes, and may never be used | yes, one for one |
| After a float | inflation continues | relief | debts jump, slump deepens |
| Case | textbook; parts of Thailand | Britain, 1992 | Asia, 1997–98 |

- Interest needed to defend a peg against a chance $\pi$ of a devaluation of $d$ in a week: about $52\,\pi d$ a year.
- Speculators' break-even belief: cost of a failed attack over (that cost plus the net gain).
- Reserves are worth holding if (chance of a crisis) $\times$ (loss avoided) exceeds their yearly cost.
- With reserves kept back at $R_{\min}$: $T = (R_0 - R_{\min})/\mu - h$.

*From* [5.2](lessons/05-02-the-crisis-you-can-date.md), [5.3](lessons/05-03-the-crisis-that-causes-itself.md), [5.4](lessons/05-04-sudden-stops-reserves-and-capital-controls.md)

### Currency unions formulas

- Leftover variance, two equal members: $\frac12\sigma_s^2(1 - \rho)$. For a member of weight $\omega$: $(1-\omega)^2\,2\sigma_s^2(1-\rho)$.
- Years for an internal devaluation of $x$ percent: about $x/(\pi^* - \pi)$.
- What lowers the cost: similar shocks, flexible wages, mobile workers, a common budget, a banking union.

*From* [5.5](lessons/05-05-currency-unions.md)

### Waiting to invest

A plant costs $K$ and is worth $V_H$ if the policy stays (probability $p$) or $V_L$ if it goes. Build now: $pV_H + (1-p)V_L - K$. Wait a year: $\dfrac{p(V_H - K)}{1+r}$. Build now only if the first
is larger.

*From* [5.6](lessons/05-06-reading-an-episode-the-us-tariffs-since-2025.md)

### Numbers worth having

Checked in December 2026. Recent ones will be revised.

| | |
|---|---|
| World exports as a share of GDP | 19 percent in 1990, 31 in 2008, about 30 in 2025 |
| US gains from trade, by the formula; range of richer models | about 1.5 percent; 2 to 8 percent of GDP |
| Trade elasticity: first year; long run; typical in gravity studies | 0.76; about 2; about 5 |
| Distance elasticity of trade | about $-0.9$ |
| US current account, third quarter of 2026 | $-4.4$ percent of GDP |
| US net external position, September 2026 | $-23$ trillion dollars, about $-70$ percent of GDP |
| Average US statutory tariff | about 2.5 percent before 2025, 16.8 in November 2025, 11.1 in July 2026 |
| Pass-through of the 2025 tariffs to import prices | 92 percent |
| Price level of India, China, Germany, Switzerland (US = 1, 2025) | 0.23, 0.47, 0.80, 1.12 |
| Members of the euro area, 2026 | 21 |

*From* [2.3](lessons/02-03-gravity.md), [2.4](lessons/02-04-how-big-are-the-gains.md), [3.2](lessons/03-02-the-optimal-tariff-and-who-pays.md), [4.1](lessons/04-01-the-balance-of-payments.md), [4.3](lessons/04-03-external-wealth-and-the-dollars-privilege.md), [4.4](lessons/04-04-price-levels-and-the-real-exchange-rate.md), [5.5](lessons/05-05-currency-unions.md), [5.6](lessons/05-06-reading-an-episode-the-us-tariffs-since-2025.md)

## Assumed, not taught here

Used without derivation. Each row says where to look it up.

| Fact | Where it's taught |
|---|---|
| Consumer and producer surplus, and deadweight loss as a triangle | [`micro-refresher` 4.1](../micro-refresher/lessons/04-01-competition-welfare.md) |
| The deadweight loss of a tax grows with the square of the rate; tax incidence | [`public-economics` 2.3](../public-economics/lessons/02-03-excess-burden-and-the-harberger-triangle.md), [`public-economics` 2.1](../public-economics/lessons/02-01-partial-equilibrium-incidence.md) |
| Constrained choice, tangency and demand | [`micro-refresher` 1.2](../micro-refresher/lessons/01-02-utility-maximization-marshallian-demand.md) |
| Constant returns, isoquants and cost minimization | [`micro-refresher` 3.1](../micro-refresher/lessons/03-01-technology-production.md), [`micro-refresher` 3.2](../micro-refresher/lessons/03-02-cost-minimization.md) |
| Markup pricing and marginal revenue | [`micro-refresher` 4.2](../micro-refresher/lessons/04-02-monopoly-price-discrimination.md) |
| Oligopoly best replies (for strategic trade) | [`micro-refresher` 4.3](../micro-refresher/lessons/04-03-oligopoly.md) |
| Pareto efficiency and the welfare theorems | [`micro-refresher` 5.1](../micro-refresher/lessons/05-01-general-equilibrium-welfare-theorems.md) |
| Externalities and corrective taxes | [`micro-refresher` 5.2](../micro-refresher/lessons/05-02-externalities-public-goods.md) |
| Risk aversion: money is worth more when you are poor | [`micro-refresher` 2.2](../micro-refresher/lessons/02-02-risk-aversion.md) |
| Dominant strategies and the prisoner's dilemma; Nash equilibrium | [`game-theory-refresher` 1.1](../game-theory-refresher/lessons/01-01-normal-form-dominance.md), [`game-theory-refresher` 1.2](../game-theory-refresher/lessons/01-02-nash-equilibrium.md) |
| Backward induction; repeated games and patience | [`game-theory-refresher` 2.1](../game-theory-refresher/lessons/02-01-extensive-form-backward-induction.md), [`game-theory-refresher` 2.3](../game-theory-refresher/lessons/02-03-repeated-games-folk-theorem.md) |
| Wages equal marginal products in a competitive economy | [`macro-refresher` 2.1](../macro-refresher/lessons/02-01-production-and-who-gets-what.md) |
| The two-period saving problem and present value | [`macro-refresher` 2.2](../macro-refresher/lessons/02-02-consumption-and-saving-in-two-periods.md) |
| Net exports equal saving minus investment | [`macro-refresher` 2.3](../macro-refresher/lessons/02-03-saving-investment-and-the-real-interest-rate.md) |
| Money demand, and money and prices in the long run | [`macro-refresher` 4.4](../macro-refresher/lessons/04-04-is-lm-and-the-policy-rate.md), [`macro-refresher` 3.2](../macro-refresher/lessons/03-02-the-quantity-theory-and-inflation.md) |
| The Phillips curve | [`macro-refresher` 4.5](../macro-refresher/lessons/04-05-the-phillips-curve.md) |
| Government debt dynamics and Ricardian equivalence | [`macro-refresher` 5.2](../macro-refresher/lessons/05-02-fiscal-policy-and-the-debt.md) |
| Nominal and real exchange rates; first-pass PPP and interest parity | [`macro-refresher` 5.3](../macro-refresher/lessons/05-03-exchange-rates-and-parity.md) |
| Mundell–Fleming and the trilemma | [`macro-refresher` 5.4](../macro-refresher/lessons/05-04-open-economy-policy-and-the-trilemma.md) |
| Regression, dummy variables and omitted-variable bias | [`econometrics`](../econometrics/syllabus.md) |
| Percent changes from logs and elasticities | [`calc-refresher`](../calc-refresher/reference.md#derivatives-of-the-standard-functions); [`macro-refresher` 1.2](../macro-refresher/lessons/01-02-real-nominal-and-growth-rates.md) |
| Lagrange multipliers | [`calc-refresher`](../calc-refresher/reference.md#lagrange-multiplier) |

## Pitfalls

### Comparative advantage

- "A country that is worse at everything has nothing to sell." It sells what it is *least* worse at. *([1.1](lessons/01-01-comparative-advantage.md), [1.2](lessons/01-02-wages-many-goods-and-trade-costs.md))*
- "Low foreign wages will price us out of everything." The wage is low because productivity is, and it adjusts. *([1.2](lessons/01-02-wages-many-goods-and-trade-costs.md))*
- "Equal productivity in a good means equal competition." What counts is the edge relative to the wage. *([1.2](lessons/01-02-wages-many-goods-and-trade-costs.md))*
- "A better terms of trade means a trade surplus." One is a price, the other a gap between values. *([1.3](lessons/01-03-the-terms-of-trade.md))*
- "A falling export price is always bad." Not if productivity rose by more. *([1.3](lessons/01-03-the-terms-of-trade.md))*

### Who gains and loses

- "The country gains, so everyone gains." Someone inside loses in every model with more than one factor. *([1.1](lessons/01-01-comparative-advantage.md), [1.4](lessons/01-04-specific-factors-the-short-run.md), [1.5](lessons/01-05-stolper-samuelson-the-long-run.md))*
- "The wage rose." In terms of what? *([1.4](lessons/01-04-specific-factors-the-short-run.md))*
- "The dividing line runs between industries." In the short run, yes, for what is stuck. In the long run it runs between factors. *([1.4](lessons/01-04-specific-factors-the-short-run.md), [1.5](lessons/01-05-stolper-samuelson-the-long-run.md))*
- "Factor intensity means many workers." It means many workers *per machine*. "Abundant" is relative too. *([1.5](lessons/01-05-stolper-samuelson-the-long-run.md), [1.6](lessons/01-06-heckscher-ohlin-and-the-evidence.md))*
- "It *could* be compensated" is not "it was compensated". *([1.4](lessons/01-04-specific-factors-the-short-run.md), [3.6](lessons/03-06-import-shocks-and-adjustment.md))*
- "Regional job losses add up to the national loss." They measure differences between places. *([3.6](lessons/03-06-import-shocks-and-adjustment.md))*

### Firms and distance

- "Trade closed firms, so there is less choice." Fewer firms in the world, more that reach you. *([2.1](lessons/02-01-scale-and-variety.md))*
- "Exporting makes firms good." Mostly good firms export. *([2.2](lessons/02-02-which-firms-export.md))*
- "Distance is freight." Most of it is information, time and networks. *([2.3](lessons/02-03-gravity.md))*
- "Compare country pairs with and without an agreement." Countries choose whom to sign with, and the bias can run either way. *([2.3](lessons/02-03-gravity.md))*
- "The gains formula gives the cost of a tariff." It compares with no trade at all. *([2.4](lessons/02-04-how-big-are-the-gains.md))*
- "The deficit with the country that assembles it." Follow the value added. *([2.5](lessons/02-05-value-chains-and-multinationals.md), [4.1](lessons/04-01-the-balance-of-payments.md))*

### Tariffs and deals

- "Foreigners pay the tariff." Only if the price *before* tax falls. Who writes the check is irrelevant. *([3.1](lessons/03-01-tariffs-and-quotas-in-a-small-country.md), [3.2](lessons/03-02-the-optimal-tariff-and-who-pays.md))*
- "Prices in shops rose by less than the tariff, so foreigners paid the rest." Shop prices include rent and wages that carry no tariff. *([3.2](lessons/03-02-the-optimal-tariff-and-who-pays.md))*
- "A tariff and its equal quota are the same." Only until something changes. *([3.1](lessons/03-01-tariffs-and-quotas-in-a-small-country.md))*
- "The triangles are small, so tariffs do not matter." The transfers are large, and the triangles grow with the square. *([3.1](lessons/03-01-tariffs-and-quotas-in-a-small-country.md), [5.6](lessons/05-06-reading-an-episode-the-us-tariffs-since-2025.md))*
- "The optimal tariff is good policy." It assumes no retaliation, and harms the world. *([3.2](lessons/03-02-the-optimal-tariff-and-who-pays.md), [3.3](lessons/03-03-trade-wars-and-what-agreements-are-for.md))*
- "The WTO exists for free trade." It exists to stop countries from shifting costs onto each other. *([3.3](lessons/03-03-trade-wars-and-what-agreements-are-for.md))*
- "More trade with the partner proves the deal worked." Diversion does that too. *([3.4](lessons/03-04-preferential-deals-creation-and-diversion.md))*
- "The industry succeeded, so protection worked." Compare with industries that had none, and count the cost. *([3.5](lessons/03-05-industrial-policy.md))*

### Deficits and external wealth

- "Imports lower GDP." They were already counted in $C$, $I$ or $G$. *([4.1](lessons/04-01-the-balance-of-payments.md))*
- "$CA = S - I$ proves that saving causes the deficit." It is an identity. *([4.1](lessons/04-01-the-balance-of-payments.md))*
- "A tariff must shrink the deficit," or "a tariff can't." Ask what it does to saving and investment, and when. *([4.1](lessons/04-01-the-balance-of-payments.md), [4.2](lessons/04-02-borrowing-from-the-world.md))*
- "A deficit is bad." Ask what it pays for. *([4.2](lessons/04-02-borrowing-from-the-world.md))*
- "Deficits drive external wealth." Valuation is often larger. *([4.3](lessons/04-03-external-wealth-and-the-dollars-privilege.md))*
- "Sustainable" depends on the interest rate, which depends on whether lenders think it is sustainable. *([4.3](lessons/04-03-external-wealth-and-the-dollars-privilege.md), [5.3](lessons/05-03-the-crisis-that-causes-itself.md))*

### Exchange rates

- **Direction.** Here $e$ up means the home currency is *weaker*. Newspapers often quote it the other way.
- "Poor countries are cheap, so their currencies are undervalued." Compare with countries of equal income. *([4.4](lessons/04-04-price-levels-and-the-real-exchange-rate.md))*
- "The forward rate is a forecast." It is today's price plus an interest gap. *([4.5](lessons/04-05-interest-parity-and-the-carry-trade.md))*
- "Higher rates make a currency climb." They make it jump, and in theory it then falls. *([4.6](lessons/04-06-overshooting.md))*
- "Volatile currencies prove that traders are irrational." Sticky goods prices are enough. *([4.6](lessons/04-06-overshooting.md))*
- "A weaker currency helps exports." Later, if elasticities allow, and less if prices are in dollars. *([5.1](lessons/05-01-does-a-weaker-currency-help.md))*
- "A depreciation is a policy." Something caused it, and that matters too. *([5.1](lessons/05-01-does-a-weaker-currency-help.md))*

### Crises and unions

- "Speculators killed the peg." Check the budget first. *([5.2](lessons/05-02-the-crisis-you-can-date.md), [5.3](lessons/05-03-the-crisis-that-causes-itself.md))*
- "Borrowed reserves save the peg." Against belief, yes. Against a deficit, they delay. *([5.2](lessons/05-02-the-crisis-you-can-date.md), [5.3](lessons/05-03-the-crisis-that-causes-itself.md))*
- "Self-fulfilling means without cause." Vulnerability has causes; timing may not. *([5.3](lessons/05-03-the-crisis-that-causes-itself.md))*
- "Letting the currency go always helps." Not with debts in foreign money. *([4.3](lessons/04-03-external-wealth-and-the-dollars-privilege.md), [5.4](lessons/05-04-sudden-stops-reserves-and-capital-controls.md))*
- "The euro crisis was about government budgets." In Greece. In Spain and Ireland it was private borrowing. *([5.5](lessons/05-05-currency-unions.md))*
- "Only the deficit country must adjust." Higher inflation in surplus countries does the same job. *([5.5](lessons/05-05-currency-unions.md))*
- "The deficit did not fall, so the tariff failed." Test a policy against the aim that was stated beforehand. *([5.6](lessons/05-06-reading-an-episode-the-us-tariffs-since-2025.md))*
