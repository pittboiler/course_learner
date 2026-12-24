# Accounting & Corporate Finance · Reference Card

> Open book. This card is meant to be open while you work, including during
> quizzes. Nothing here is something you're expected to recall cold.

Tools for reading a company and for putting a price on one. If you don't know where to start, use
[Which tool for which question](#which-tool-for-which-question). The course explains how prices are built. It
does not tell anyone what to buy.

## Notation

Letters are reused. The table lists the main second meanings. Percentages in formulas are fractions: 5 percent is $0.05$.

| Symbol | Means | First used |
|---|---|---|
| $\Delta$ | change over the period | [1.3](lessons/01-03-profit-is-not-cash.md) |
| $C$, $S$, $n$ | cost, scrap value and life of a machine. Elsewhere $C$ is a regular payment (3.1 to 3.3) or cash paid out (5.5), $S$ sales (2.4), a sale price (5.3) or a synergy (6.3), $n$ a number of periods or of shares | [1.4](lessons/01-04-things-that-wear-out.md) |
| $E$, $D$, $V$ | value of the shares, of the debt, and of both together (in 2.1 book values, from 4.3 on market values). In 3.3, $D$ is duration; in 3.4, $D_1$ is next year's dividend and $E_1$ next year's earnings per share | [2.1](lessons/02-01-return-on-capital.md) |
| $r_D$, $r_E$, $r_A$ | return on debt, on equity, on the business itself. In 2.1, $r_D$ is after tax | [2.1](lessons/02-01-return-on-capital.md), [5.1](lessons/05-01-debt-or-shares.md) |
| ROE, ROIC | return on equity; return on invested capital | [2.1](lessons/02-01-return-on-capital.md) |
| $p$, $v$, $F$, $q$ | price, variable cost per unit, fixed cost, quantity. In 3.3, $F$ is a bond's final payment and $q$ the chance of default; in 6.5, $q$ is the risk-neutral probability; in 6.6, $F$ is free cash flow | [2.2](lessons/02-02-fixed-costs-and-the-break-even-point.md) |
| $w$ | working capital as a share of sales (2.4). In 4.1, the weight of an asset | [2.4](lessons/02-04-cash-tied-up.md) |
| $r$, $g$ | yearly rate of return; yearly growth | [3.1](lessons/03-01-money-later.md) |
| $i$, $R$ | rate per period; quoted yearly rate. In 3.3, $R$ is the share got back after a default; in 4.2 to 4.5, a return | [3.2](lessons/03-02-the-same-payment-every-month.md) |
| $L$ | amount borrowed | [3.2](lessons/03-02-the-same-payment-every-month.md) |
| $y$ | yield of a bond | [3.3](lessons/03-03-bonds.md) |
| $b$ | share of earnings kept (3.4). In 5.6, what a dollar of waste is worth to the manager | [3.4](lessons/03-04-shares.md) |
| $P$ | price of a bond, a share or a firm | [3.3](lessons/03-03-bonds.md), [3.4](lessons/03-04-shares.md) |
| $\tau$ | tax rate | [3.6](lessons/03-06-the-cash-that-a-project-adds.md) |
| $\pi$ | inflation | [3.6](lessons/03-06-the-cash-that-a-project-adds.md) |
| $\sigma$, $\rho$ | standard deviation; correlation | [4.1](lessons/04-01-spreading-it-out.md) |
| $\beta$, $r_f$, $R_M$ | market risk; safe rate; return of the market. $\beta_A$, $\beta_E$: of the business, of the shares | [4.2](lessons/04-02-the-price-of-risk.md), [5.1](lessons/05-01-debt-or-shares.md) |
| $AR$, $t$ | abnormal return; how many ordinary days it is worth. Elsewhere $t$ counts years | [4.4](lessons/04-04-do-prices-know.md) |
| $c_P$, $c_A$ | yearly cost of passive and of active owning | [4.5](lessons/04-05-owning-the-whole-market.md) |
| $I$, $\alpha$ | sum invested; share of the firm. In 4.5, alpha is a manager's extra return | [5.3](lessons/05-03-start-up-money.md) |
| NOPAT | operating profit after tax | [6.1](lessons/06-01-forecast-and-discount.md) |
| $M_0$, $B_0$, $D_0$ | multiple, EBITDA and debt at purchase. With a 1: at the sale | [6.4](lessons/06-04-buying-with-borrowed-money.md) |
| $u$, $d$, $K$, $\delta$ | up factor, down factor, cost of building, share of value earned during the year. In 5.6, $K$ is the price at which an option lets you buy | [6.5](lessons/06-05-the-option-to-wait.md) |

## Accounts

### Asset
Something the firm controls and expects to gain from: cash, stock, machines, money that customers owe.
*Introduced:* [1.1](lessons/01-01-what-a-firm-owns-and-owes.md)

### Liability
Something the firm owes: a loan, an unpaid bill, a service that has been paid for and not yet delivered.
*Introduced:* [1.1](lessons/01-01-what-a-firm-owns-and-owes.md)

### Equity
What is left for the owners: assets minus liabilities. A claim, not a pile of cash.
*Introduced:* [1.1](lessons/01-01-what-a-firm-owns-and-owes.md)

### Balance sheet
What a firm has and who has a claim on it, at one moment.
$$\text{assets} = \text{liabilities} + \text{equity}$$
*Introduced:* [1.1](lessons/01-01-what-a-firm-owns-and-owes.md)

### Double entry
Every event moves at least two numbers, so that the two sides stay equal. It catches slips and not lies.
*Introduced:* [1.1](lessons/01-01-what-a-firm-owns-and-owes.md), [1.5](lessons/01-05-three-statements-one-story.md)

### Accrual accounting
Record work when it is done and costs when things are used up, whenever the money moves.
*Introduced:* [1.2](lessons/01-02-profit.md)

### Revenue recognition
Revenue counts when the firm has delivered. The seller of a thing shows the whole price, an agent only its fee.
*Introduced:* [1.2](lessons/01-02-profit.md)

### Matching
A cost counts in the period in which the thing is used up to earn revenue.
*Introduced:* [1.2](lessons/01-02-profit.md)

### Income statement
What a period earned and used up. Revenue, less the cost of goods, is gross profit. Less running costs and wear: operating profit (EBIT). Less interest and tax: net profit.
*Introduced:* [1.2](lessons/01-02-profit.md)

### Cash flow statement
Where cash came from and went: operations, investing, financing.
$$\begin{aligned}\text{operations} = {}&\text{net profit} + \text{depreciation}\\ &- \Delta\text{customers owe} - \Delta\text{stock, prepaid}\\ &+ \Delta\text{we owe suppliers and customers}\end{aligned}$$
*Introduced:* [1.3](lessons/01-03-profit-is-not-cash.md)

### Free cash flow
Cash from operations minus capital expenditure. What is left, after interest, for paying down loans and for the owners without shrinking the business. Before interest it is the [free cash flow to the firm](#free-cash-flow-to-the-firm).
*Introduced:* [1.3](lessons/01-03-profit-is-not-cash.md)

### Depreciation
A machine's cost spread over its life: $\frac{C - S}{n}$ a year. No cash moves. If the estimate changes, spread the *remaining* value over the *remaining* years.
*Introduced:* [1.4](lessons/01-04-things-that-wear-out.md)

### Book value
What the books say after wear: cost minus the depreciation so far. Not a market price.
*Introduced:* [1.4](lessons/01-04-things-that-wear-out.md)

### Capitalize or expense
Expense it: it hits profit now. Capitalize it: it becomes an asset and hits profit later. The cash is the same, but it moves from "operations" to "investing".
*Introduced:* [1.4](lessons/01-04-things-that-wear-out.md)

### Impairment
A write-down: an asset is worth less than the books say, and the difference is taken off at once.
*Introduced:* [1.4](lessons/01-04-things-that-wear-out.md), [6.3](lessons/06-03-buying-a-company.md)

### Articulation
How the statements hang together.
$$\Delta\text{equity} = \text{profit} - \text{dividends} + \text{new shares}$$
$$\Delta\text{cash} = \text{operations} + \text{investing} + \text{financing}$$
$$\Delta\text{machines} = \text{capex} - \text{depreciation}$$
*Introduced:* [1.5](lessons/01-05-three-statements-one-story.md)

### Percent-of-sales forecast
Let costs, stock, unpaid bills and machines grow with sales. Work out what is kept. The loan that makes the balance sheet balance is the money you will need.
*Introduced:* [1.5](lessons/01-05-three-statements-one-story.md)

## Reading a company

### DuPont
$$\frac{\text{profit}}{\text{equity}} = \frac{\text{profit}}{\text{sales}}\times\frac{\text{sales}}{\text{assets}}\times\frac{\text{assets}}{\text{equity}}$$
Margin, turnover, leverage. The first two are about the business, the third about how it is paid for.
*Introduced:* [2.1](lessons/02-01-return-on-capital.md)

### Return on invested capital
Operating profit after tax, divided by equity plus debt. Often spare cash is taken out of the bottom.
$$\text{ROE} = \text{ROIC} + (\text{ROIC} - r_D)\frac DE\qquad(r_D\text{ after tax})$$
*Introduced:* [2.1](lessons/02-01-return-on-capital.md)

### Contribution margin
Price minus variable cost: what one more sale leaves toward the fixed costs.
*Introduced:* [2.2](lessons/02-02-fixed-costs-and-the-break-even-point.md)

### Break-even
The quantity at which profit is zero: $q^{*} = \frac{F}{p - v}$.
*Introduced:* [2.2](lessons/02-02-fixed-costs-and-the-break-even-point.md)

### Operating leverage
How many percent profit moves when sales move by 1 percent: contribution divided by profit. Largest just above break-even.
*Introduced:* [2.2](lessons/02-02-fixed-costs-and-the-break-even-point.md)

### Avoidable cost
A cost that disappears if the product goes. Keep a product if revenue minus avoidable cost is above zero and the space has no better use.
*Introduced:* [2.3](lessons/02-03-sharing-out-the-overhead.md)

### Overhead allocation
Sharing out a common cost by some base such as sales or hours. A convention, not a fact.
*Introduced:* [2.3](lessons/02-03-sharing-out-the-overhead.md)

### Activity-based costing
Ask what each block of overhead is for, and charge by the count of that activity (set-ups, orders, admissions).
*Introduced:* [2.3](lessons/02-03-sharing-out-the-overhead.md)

### Death spiral
Dropping products that "lose money" after overhead moves the overhead onto the others, which then seem to lose money too.
*Introduced:* [2.3](lessons/02-03-sharing-out-the-overhead.md)

### Working capital
Stock plus what customers owe, minus what the firm owes suppliers.
*Introduced:* [2.4](lessons/02-04-cash-tied-up.md)

### Cash conversion cycle
Days between paying for goods and being paid for them.
$$\frac{\text{stock}}{\text{cost of goods}}365 + \frac{\text{customers owe}}{\text{sales}}365 - \frac{\text{we owe}}{\text{cost of goods}}365$$
*Introduced:* [2.4](lessons/02-04-cash-tied-up.md)

### Capitalizing research
Treat past research as an asset. Add this year's spending to profit, subtract the wear of past research, and add the unworn part to assets and equity. With steady spending profit does not change and the return falls.
*Introduced:* [2.5](lessons/02-05-what-the-books-leave-out.md)

### Adjusted earnings
Profit after the firm has left out costs of its own choice. Ask whether the cost could stop tomorrow without harm to next year's sales.
*Introduced:* [2.5](lessons/02-05-what-the-books-leave-out.md), [6.2](lessons/06-02-by-comparison.md)

### Leases
A lease of more than a year is an asset and a liability, at about the present value of the payments.
*Introduced:* [2.5](lessons/02-05-what-the-books-leave-out.md)

### Share-based pay
A wage paid in shares. It takes no cash, and the other owners pay it with a smaller part of the firm.
$$\text{true cost of staff} = \text{cash wages} + \text{value of shares handed out}$$
*Introduced:* [2.5](lessons/02-05-what-the-books-leave-out.md)

### Accruals
Net profit minus cash from operations: the profit that exists only as a judgment. Normally below zero for a firm with many machines, because wear lowers profit and not cash. Watch the change.
*Introduced:* [2.6](lessons/02-06-when-the-numbers-lie.md)

### Red flags
Profit up and cash not. Customer days or stock days climbing. "One-off" costs every year. Changed lives or rates. Deals with insiders' firms. An auditor or finance chief who leaves suddenly.
*Introduced:* [2.6](lessons/02-06-when-the-numbers-lie.md)

## Money and time

### Present value
What a later payment is worth today: $\frac{C}{(1 + r)^t}$.
*Introduced:* [3.1](lessons/03-01-money-later.md)

### Perpetuity
A payment for ever, starting in one period: $\frac Cr$. Growing at $g < r$: $\frac{C}{r - g}$.
*Introduced:* [3.1](lessons/03-01-money-later.md)

### Annuity
The same payment for $n$ periods.
$$PV = C\,\frac{1 - (1 + i)^{-n}}{i},\qquad C = \frac{L\,i}{1 - (1 + i)^{-n}}$$
*Introduced:* [3.2](lessons/03-02-the-same-payment-every-month.md)

### Amortization
How a loan is paid off. Interest is $i$ times what is still owed, and the rest of the payment reduces the debt. (For patents and software the word means depreciation.)
*Introduced:* [3.2](lessons/03-02-the-same-payment-every-month.md), [1.4](lessons/01-04-things-that-wear-out.md)

### Effective annual rate
What a monthly rate comes to in a year: $(1 + i)^{12} - 1$.
*Introduced:* [3.2](lessons/03-02-the-same-payment-every-month.md)

### Yield to maturity
The rate at which a bond's *promised* payments are worth its price.
$$P = C\,\frac{1 - (1 + y)^{-n}}{y} + \frac{F}{(1 + y)^n}$$
*Introduced:* [3.3](lessons/03-03-bonds.md)

### Duration
The average time you wait for a bond's money, weighted by present value.
$$\frac{\Delta P}{P}\approx-\frac{D}{1 + y}\,\Delta y$$
*Introduced:* [3.3](lessons/03-03-bonds.md)

### Credit spread
A risky bond's yield minus a safe one's. Part of it covers expected losses. Expected return for one year: $(1 + y)(1 - q + qR) - 1$, with $q$ the chance of default and $R$ the share got back.
*Introduced:* [3.3](lessons/03-03-bonds.md)

### Dividend growth model
$$P = \frac{D_1}{r - g},\qquad r = \frac{D_1}{P} + g,\qquad g = b\times\text{ROE}$$
*Introduced:* [3.4](lessons/03-04-shares.md)

### Price-earnings ratio
Price of a share divided by its yearly earnings. High with low risk or with growth that earns more than it costs.
*Introduced:* [3.4](lessons/03-04-shares.md), [6.2](lessons/06-02-by-comparison.md)

### Value of growth
$P = \frac{E_1}{r} + \text{PVGO}$: the price if the firm never grew, plus the present value of growth opportunities. It is zero if new money earns exactly what owners require, and negative if it earns less.
*Introduced:* [3.4](lessons/03-04-shares.md)

### Net present value
Present value of all cash flows, the outlay included. Accept if above zero. Between rivals take the largest.
*Introduced:* [3.5](lessons/03-05-should-we-do-it.md)

### Internal rate of return
The rate at which NPV is zero. Misleads when projects differ in size or timing, when cash flows change sign twice, and for loans.
*Introduced:* [3.5](lessons/03-05-should-we-do-it.md)

### Payback
Years until the outlay is back. Ignores the rate and everything afterward.
*Introduced:* [3.5](lessons/03-05-should-we-do-it.md)

### Profitability index
NPV per dollar put in. For ranking when money is short and projects can be split.
*Introduced:* [3.5](lessons/03-05-should-we-do-it.md)

### Incremental cash flow
The world with the project minus the world without it.
$$\begin{aligned}&(\text{sales} - \text{cash costs})(1 - \tau) + \tau\times\text{depreciation}\\ &- \text{capex} - \Delta\text{working capital}\end{aligned}$$
*Introduced:* [3.6](lessons/03-06-the-cash-that-a-project-adds.md)

### Depreciation tax shield
Depreciation is not cash, but it saves tax: $\tau\times\text{depreciation}$ a year.
*Introduced:* [3.6](lessons/03-06-the-cash-that-a-project-adds.md)

### Sunk cost
Money that no decision can bring back. It never enters the sum.
*Introduced:* [3.6](lessons/03-06-the-cash-that-a-project-adds.md)

### Real and nominal
$1 + r_{\text{real}} = \frac{1 + r}{1 + \pi}$. Cash with rising prices goes with a nominal rate, cash in today's prices with a real one.
*Introduced:* [3.6](lessons/03-06-the-cash-that-a-project-adds.md)

## Risk

### Correlation
How closely two returns move together, from $-1$ to 1. Mixing helps whenever it is below 1.
*Introduced:* [4.1](lessons/04-01-spreading-it-out.md)

### Diversification
Private risks cancel in a crowd, the common one stays.
$$\sigma_P^2 = \frac{\sigma^2}{n} + \Big(1 - \frac1n\Big)\rho\,\sigma^2\ \longrightarrow\ \rho\,\sigma^2$$
*Introduced:* [4.1](lessons/04-01-spreading-it-out.md)

### Beta
How much a share moves when the market moves by 1: $\frac{\operatorname{Cov}(R_i, R_M)}{\operatorname{Var}(R_M)}$. The beta of a mix is the average of the betas.
*Introduced:* [4.2](lessons/04-02-the-price-of-risk.md)

### Capital asset pricing model
The return that well-spread owners require.
$$r_i = r_f + \beta_i\,(\mathbb E[R_M] - r_f)$$
In the data the line is flatter: low betas have earned more than this, high ones less.
*Introduced:* [4.2](lessons/04-02-the-price-of-risk.md)

### Equity premium
What shares are expected to earn above safe bonds or bills. American average 1927–2025: $8.9$ points a year above bills, with a standard error of 2. Implied by prices in November 2026: about $4.4$ above ten-year bonds.
*Introduced:* [4.2](lessons/04-02-the-price-of-risk.md)

### Standard error
How uncertain an average is: $\sigma$ divided by the square root of the number of years.
*Introduced:* [4.2](lessons/04-02-the-price-of-risk.md)

### Weighted average cost of capital
What each dollar in the firm must earn.
$$\text{WACC} = \frac EV r_E + \frac DV r_D(1 - \tau)$$
Market values, today's yields, and the risk of the *project*.
*Introduced:* [4.3](lessons/04-03-what-capital-costs.md)

### Efficient market hypothesis
Prices contain what is known. Weak: past prices. Semi-strong: all public news. Strong: secrets too, which is false.
*Introduced:* [4.4](lessons/04-04-do-prices-know.md)

### Event study
Measures what a piece of news was worth: the return on the day minus what the market explains.
*Introduced:* [4.4](lessons/04-04-do-prices-know.md)

### Abnormal return
$AR = R - \beta R_M$, and $t = \frac{AR}{\sigma}$ with $\sigma$ the share's private daily noise.
*Introduced:* [4.4](lessons/04-04-do-prices-know.md)

### Joint hypothesis
Every test of efficiency also tests your idea of a normal return.
*Introduced:* [4.4](lessons/04-04-do-prices-know.md)

### Limits to arbitrage
What stops people from correcting a wrong price: shares that cannot be borrowed, costs, and losses on the way.
*Introduced:* [4.4](lessons/04-04-do-prices-know.md)

### Arithmetic of active management
Before costs the active owners together earn the market's return. So after costs they earn less than passive ones.
*Introduced:* [4.5](lessons/04-05-owning-the-whole-market.md)

### Index fund
A fund that holds every share in proportion to its market value.
*Introduced:* [4.5](lessons/04-05-owning-the-whole-market.md)

### Alpha
Return above what the CAPM requires for the risk taken.
*Introduced:* [4.5](lessons/04-05-owning-the-whole-market.md)

### Grossman-Stiglitz paradox
If prices contained everything, nobody would be paid to find anything out, and then they would contain nothing. So some mistakes must remain.
*Introduced:* [4.5](lessons/04-05-owning-the-whole-market.md)

## Paying for it

### Modigliani-Miller
Without tax and trouble the mix of debt and shares does not change what a firm is worth.
$$r_E = r_A + (r_A - r_D)\frac DE$$
*Introduced:* [5.1](lessons/05-01-debt-or-shares.md)

### Levered beta
$\beta_E = \beta_A\big(1 + \frac DE\big)$ if the debt is nearly riskless. Divide to unlever, multiply to relever.
*Introduced:* [5.1](lessons/05-01-debt-or-shares.md)

### Interest tax shield
Interest is a cost for tax. A debt $D$ kept for ever adds $\tau D$.
*Introduced:* [5.2](lessons/05-02-how-much-debt.md)

### Trade-off theory
$V = V_{\text{no debt}} + \tau D - \text{expected cost of distress}$. The expected cost is the chance of trouble times the value lost in it.
*Introduced:* [5.2](lessons/05-02-how-much-debt.md)

### Interest coverage
Operating profit divided by interest.
*Introduced:* [5.2](lessons/05-02-how-much-debt.md), [6.4](lessons/06-04-buying-with-borrowed-money.md)

### Pecking order
Own profits first, then debt, new shares last, because outsiders suspect that shares are sold when they are dear.
*Introduced:* [5.2](lessons/05-02-how-much-debt.md)

### Dilution
New owners with a share $s$ multiply everyone else's share by $1 - s$. Share of a round: new money over post-money value.
*Introduced:* [5.3](lessons/05-03-start-up-money.md)

### Liquidation preference
A right to get money back before ordinary shares get anything. One times, not participating:
$$\max\big(\min(S, I),\ \alpha S\big)$$
Investors convert above $S = \frac I\alpha$.
*Introduced:* [5.3](lessons/05-03-start-up-money.md)

### Initial public offering
The first sale of a firm's shares to the public.
*Introduced:* [5.4](lessons/05-04-going-public.md)

### Underpricing
First-day return: $\frac{P_{\text{close}} - P_{\text{offer}}}{P_{\text{offer}}}$. Money left on the table: the difference times the shares sold. American average 1980–2026: 19 percent.
*Introduced:* [5.4](lessons/05-04-going-public.md)

### Payout irrelevance
At a fair price, dividends and buybacks change the form of the owners' wealth and not the amount.
*Introduced:* [5.5](lessons/05-05-giving-money-back.md)

### Earnings per share
Profit divided by shares. A buyback raises it without making anyone richer.
*Introduced:* [5.5](lessons/05-05-giving-money-back.md)

### Buyback
The firm buys its own shares. Below true value those who stay gain from those who sell, above it the other way round.
*Introduced:* [5.5](lessons/05-05-giving-money-back.md)

### Agency cost
Value lost because those who decide do not own. A manager with a share $\alpha$ wastes a dollar if it is worth more than $\alpha$ to the manager.
*Introduced:* [5.6](lessons/05-06-who-runs-the-firm.md)

### Option pay
Pays $\max(P - K, 0)$: some of the gain and none of the loss. It rewards risk even when the average outcome gets worse.
*Introduced:* [5.6](lessons/05-06-who-runs-the-firm.md)

### Dual-class shares
Some shares have ten votes. A founder with a share $x$ of the firm, all in such shares, has $\frac{10x}{10x + 1 - x}$ of the votes. More than half from $x = 9.1$ percent.
*Introduced:* [5.6](lessons/05-06-who-runs-the-firm.md)

## What is it worth?

### Free cash flow to the firm
For lenders and owners together: $\text{NOPAT}\times\big(1 - \frac{g}{\text{ROIC}}\big)$. Growth has to be paid for.
*Introduced:* [6.1](lessons/06-01-forecast-and-discount.md)

### Discounted cash flow
$$V = \sum_{t=1}^n\frac{\text{FCF}_t}{(1 + \text{WACC})^t} + \frac{1}{(1 + \text{WACC})^n}\cdot\frac{\text{FCF}_{n+1}}{\text{WACC} - g}$$
Subtract debt and add spare cash to get the shares.
*Introduced:* [6.1](lessons/06-01-forecast-and-discount.md)

### Terminal value
The value of everything after the forecast, $\frac{\text{FCF}_{n+1}}{\text{WACC} - g}$ at the end of year $n$. Usually most of the total.
*Introduced:* [6.1](lessons/06-01-forecast-and-discount.md)

### Enterprise value
The price of the whole business: shares plus debt minus spare cash.
*Introduced:* [6.2](lessons/06-02-by-comparison.md)

### EBITDA
Operating profit before depreciation and amortization. Not cash: machines wear out.
*Introduced:* [6.2](lessons/06-02-by-comparison.md)

### Valuation multiple
A price divided by a profit. Match them: EV with EBIT or EBITDA, the shares with net profit.
$$\frac{\text{EV}}{\text{next year's NOPAT}} = \frac{1 - g/\text{ROIC}}{\text{WACC} - g}$$
*Introduced:* [6.2](lessons/06-02-by-comparison.md)

### Synergy
What two firms are worth together above what they are worth apart.
*Introduced:* [6.3](lessons/06-03-buying-a-company.md)

### Takeover premium
Price paid minus the target's value alone. NPV to the buyer is synergy minus premium. The seller gets the premium.
*Introduced:* [6.3](lessons/06-03-buying-a-company.md)

### Goodwill
What a buyer paid above the fair value of the target's net assets.
*Introduced:* [6.3](lessons/06-03-buying-a-company.md)

### Leveraged buyout
A purchase of a firm mostly with debt that the firm itself then owes. The gain:
$$M_0(B_1 - B_0) + (M_1 - M_0)B_1 + (D_0 - D_1)$$
Profit growth, higher multiple, debt paid down.
*Introduced:* [6.4](lessons/06-04-buying-with-borrowed-money.md)

### Real option
The right, without the duty, to start, stop, expand or switch later. Worth more when the future is less certain.
*Introduced:* [6.5](lessons/06-05-the-option-to-wait.md)

### Risk-neutral probability
The weight that prices the project itself correctly: $q = \frac{(1 + r) - d}{u - d}$. Not the true chance.
*Introduced:* [6.5](lessons/06-05-the-option-to-wait.md)

### Reverse DCF
Put in today's price and solve for the growth that would make it fair.
*Introduced:* [6.6](lessons/06-06-one-company-from-start-to-finish.md)

## Formulas and rules

### Which tool for which question

| Question | Tool | Lesson |
|---|---|---|
| Can this firm pay its bills? | [cash from operations](#cash-flow-statement), [cash cycle](#cash-conversion-cycle), [coverage](#interest-coverage) | [1.3](lessons/01-03-profit-is-not-cash.md), [2.4](lessons/02-04-cash-tied-up.md), [5.2](lessons/05-02-how-much-debt.md) |
| Is it a good business? | [DuPont](#dupont), [ROIC](#return-on-invested-capital) | [2.1](lessons/02-01-return-on-capital.md) |
| What if sales fall by a tenth? | [operating leverage](#operating-leverage) | [2.2](lessons/02-02-fixed-costs-and-the-break-even-point.md) |
| Should we drop this product? | [avoidable cost](#avoidable-cost) | [2.3](lessons/02-03-sharing-out-the-overhead.md) |
| Do I believe this profit? | [accruals](#accruals), [red flags](#red-flags) | [2.6](lessons/02-06-when-the-numbers-lie.md) |
| What is my monthly payment? | [annuity](#annuity) | [3.2](lessons/03-02-the-same-payment-every-month.md) |
| What if interest rates rise? | [duration](#duration) | [3.3](lessons/03-03-bonds.md) |
| Should we build it? | [NPV](#net-present-value) of the [cash that it adds](#incremental-cash-flow) | [3.5](lessons/03-05-should-we-do-it.md), [3.6](lessons/03-06-the-cash-that-a-project-adds.md) |
| Should we build it *now*? | [real option](#real-option) | [6.5](lessons/06-05-the-option-to-wait.md) |
| Which discount rate? | [CAPM](#capital-asset-pricing-model), [WACC](#weighted-average-cost-of-capital) | [4.2](lessons/04-02-the-price-of-risk.md), [4.3](lessons/04-03-what-capital-costs.md) |
| What did this news cost? | [event study](#event-study) | [4.4](lessons/04-04-do-prices-know.md) |
| How much should we borrow? | [trade-off](#trade-off-theory) | [5.2](lessons/05-02-how-much-debt.md) |
| Who gets what when the firm is sold? | [preference](#liquidation-preference) | [5.3](lessons/05-03-start-up-money.md) |
| What is the firm worth? | [DCF](#discounted-cash-flow), checked by [multiples](#valuation-multiple) | [6.1](lessons/06-01-forecast-and-discount.md), [6.2](lessons/06-02-by-comparison.md) |
| What does this price assume? | [reverse DCF](#reverse-dcf) | [3.4](lessons/03-04-shares.md), [6.6](lessons/06-06-one-company-from-start-to-finish.md) |
| Is this takeover a good idea? | [synergy](#synergy) minus [premium](#takeover-premium) | [6.3](lessons/06-03-buying-a-company.md) |

### Discount factors
Value today of 1, at the end of year $n$, and of 1 a year for $n$ years.

| Years | 5%: once | 5%: yearly | 8%: once | 8%: yearly | 10%: once | 10%: yearly |
|---|---|---|---|---|---|---|
| 1 | 0.952 | 0.952 | 0.926 | 0.926 | 0.909 | 0.909 |
| 2 | 0.907 | 1.859 | 0.857 | 1.783 | 0.826 | 1.736 |
| 3 | 0.864 | 2.723 | 0.794 | 2.577 | 0.751 | 2.487 |
| 4 | 0.823 | 3.546 | 0.735 | 3.312 | 0.683 | 3.170 |
| 5 | 0.784 | 4.329 | 0.681 | 3.993 | 0.621 | 3.791 |
| 10 | 0.614 | 7.722 | 0.463 | 6.710 | 0.386 | 6.145 |
| 20 | 0.377 | 12.462 | 0.215 | 9.818 | 0.149 | 8.514 |
| for ever | | 20 | | 12.5 | | 10 |

Money doubles in about $\frac{72}{\text{percent}}$ years.
*From* [3.1](lessons/03-01-money-later.md), [3.2](lessons/03-02-the-same-payment-every-month.md)

### Where a number belongs

| Event | Profit | Cash from operations | Balance sheet |
|---|---|---|---|
| Sale on credit | up now | later | customers owe more |
| Deposit from a customer | later | up now | a liability |
| Machine bought | slowly, as wear | none (it is investing) | a new asset |
| Stock bought | when sold | down when paid | stock up |
| Loan taken or repaid | none | none (it is financing) | cash and debt move together |
| Interest | down | down | |
| Dividend or buyback | none | none (it is financing) | cash and equity down |
| Pay in shares | down | none | shares are created |

*From* [1.1](lessons/01-01-what-a-firm-owns-and-owes.md), [1.2](lessons/01-02-profit.md), [1.3](lessons/01-03-profit-is-not-cash.md), [2.5](lessons/02-05-what-the-books-leave-out.md)

### Real numbers used in the course
They were right when the course was written, in December 2026. Look them up again before you use them.

| What | Number |
|---|---|
| Ten-year American government bond, safe rate used here | 5 percent |
| Market premium used here (implied by prices, November 2026) | $4.4$ points |
| Betas, 60 months to October 2026 | food $0.29$, utilities $0.53$, restaurants $0.79$, retail $1.05$, chips $1.43$, cars $1.72$ |
| Costco, year to August 2026 (billion dollars) | sales $303.2$, operating profit $11.7$, net profit $9.2$, cash from operations $15.8$, capex $6.4$, assets $89.0$, equity $35.8$, debt $6.2$, cash and short-term investments $21.3$ |
| Costco, December 2026 | share $1{,}047$ dollars, 444 million shares, beta $0.82$, special dividend of 30 dollars a share (13 billion) paid on December 4 |

*From* [2.1](lessons/02-01-return-on-capital.md), [4.2](lessons/04-02-the-price-of-risk.md), [4.3](lessons/04-03-what-capital-costs.md), [6.6](lessons/06-06-one-company-from-start-to-finish.md)

## Assumed, not taught here

| Fact | Where it's taught |
|---|---|
| Averages, variance, covariance and correlation | [`prob-stat-refresher` 2.1](../prob-stat-refresher/lessons/02-01-expectation-variance-moments.md), [`prob-stat-refresher` 3.1](../prob-stat-refresher/lessons/03-01-joint-distributions-covariance.md) |
| Variance of a sum | [`prob-stat-refresher` 3.2](../prob-stat-refresher/lessons/03-02-sums-and-law-of-large-numbers.md) |
| Standard errors and confidence intervals | [`prob-stat-refresher` 4.2](../prob-stat-refresher/lessons/04-02-confidence-intervals.md) |
| Bayes' rule (2.6, 4.5) | [`prob-stat-refresher` 1.2](../prob-stat-refresher/lessons/01-02-conditional-probability-bayes.md) |
| Regression slopes (beta) | [`econometrics` 1.3](../econometrics/lessons/01-03-ols-algebra-geometry-projection.md) |
| Expected value and risk aversion | [`micro-refresher` 2.1](../micro-refresher/lessons/02-01-expected-utility.md), [`micro-refresher` 2.2](../micro-refresher/lessons/02-02-risk-aversion.md) |
| Fixed, variable and marginal cost | [`micro-refresher` 3.2](../micro-refresher/lessons/03-02-cost-minimization.md), [`micro-refresher` 3.3](../micro-refresher/lessons/03-03-profit-maximization-supply.md) |
| Geometric sums (3.1, 3.2) | [`precalculus` 3.3](../precalculus/lessons/03-03-series-and-infinite-geometric-sum.md) |
| Powers, logs and $e^{-x}$ | [log laws](../precalculus/reference.md#exponent-and-logarithm-algebra) |
| How a central bank moves interest rates | [`macro-refresher` 3.3](../macro-refresher/lessons/03-03-how-a-central-bank-sets-the-interest-rate.md), [`macro-refresher` 3.4](../macro-refresher/lessons/03-04-from-the-policy-rate-to-the-rates-that-matter.md) |
| Proof that the financing mix does not matter | [`economics-of-debt` 2.1](../economics-of-debt/lessons/02-01-modigliani-miller.md) |
| Derivation of the CAPM, and replication in general | [`mathematical-finance` 3.2](../mathematical-finance/lessons/03-02-capm.md), [`mathematical-finance` 1.2](../mathematical-finance/lessons/01-02-replication-complete-markets.md) |

## Pitfalls

### Accounts
- Big assets say nothing about safety. The thickness of equity does. *([1.1](lessons/01-01-what-a-firm-owns-and-owes.md))*
- A deposit is a debt until you have delivered. *([1.1](lessons/01-01-what-a-firm-owns-and-owes.md), [1.2](lessons/01-02-profit.md))*
- Retained earnings are not a pile of cash. *([1.5](lessons/01-05-three-statements-one-story.md))*
- Depreciation does not bring in cash. Adding it back undoes a cost that took none. *([1.3](lessons/01-03-profit-is-not-cash.md))*
- A stretched life or a cost turned into an asset raises profit now and lowers it later. *([1.4](lessons/01-04-things-that-wear-out.md))*
- A balance sheet that balances can still be false. *([1.5](lessons/01-05-three-statements-one-story.md))*

### Judging a firm
- A high return on equity may be nothing but debt, or equity shrunk by buybacks. *([2.1](lessons/02-01-return-on-capital.md), [5.5](lessons/05-05-giving-money-back.md))*
- Average cost is no guide for the next sale. *([2.2](lessons/02-02-fixed-costs-and-the-break-even-point.md))*
- Do not drop a product because of its *share* of the overhead. *([2.3](lessons/02-03-sharing-out-the-overhead.md))*
- A cash cycle also gets shorter when a firm in trouble stops paying. *([2.4](lessons/02-04-cash-tied-up.md))*
- Free cash flow leaves out pay in shares. Subtract it. *([2.5](lessons/02-05-what-the-books-leave-out.md))*
- One red flag is not a verdict: most flagged firms are honest. *([2.6](lessons/02-06-when-the-numbers-lie.md))*

### Discounting
- Never add dollars of different years. *([3.1](lessons/03-01-money-later.md), [3.2](lessons/03-02-the-same-payment-every-month.md))*
- In $\frac{C}{r - g}$ the payment is *next* year's, and $g$ must be a rate that can last for ever. *([3.1](lessons/03-01-money-later.md), [3.4](lessons/03-04-shares.md))*
- A yield is what you get if all goes well, not what you should expect. *([3.3](lessons/03-03-bonds.md))*
- A higher IRR on a smaller project can mean less money. *([3.5](lessons/03-05-should-we-do-it.md))*
- Past spending is out. Lost sales, space that could be let, and working capital are in. *([3.6](lessons/03-06-the-cash-that-a-project-adds.md))*
- Do not mix a nominal rate with cash in today's prices. *([3.6](lessons/03-06-the-cash-that-a-project-adds.md))*
- Interest does not belong in a project's cash flows. The rate covers it. *([3.6](lessons/03-06-the-cash-that-a-project-adds.md))*

### Risk
- Many shares are not diversification if they move together. *([4.1](lessons/04-01-spreading-it-out.md))*
- Risk that others can shed is not paid for. Put it in the forecast and not in the rate. *([4.2](lessons/04-02-the-price-of-risk.md))*
- The discount rate belongs to the project and not to the firm. *([4.3](lessons/04-03-what-capital-costs.md))*
- Use market weights and today's borrowing rate. *([4.3](lessons/04-03-what-capital-costs.md))*
- If a price looks wrong, ask what stops others from fixing it. *([4.4](lessons/04-04-do-prices-know.md))*
- One percent a year is about a third of the final sum after 40 years. *([4.5](lessons/04-05-owning-the-whole-market.md))*

### Paying and controlling
- "Debt is cheaper than equity" is no argument. Debt makes equity dearer. *([4.3](lessons/04-03-what-capital-costs.md), [5.1](lessons/05-01-debt-or-shares.md))*
- Your percentage is what you get only in a good sale. *([5.3](lessons/05-03-start-up-money.md))*
- Post-money value counts ordinary shares at the price of preferred ones. *([5.3](lessons/05-03-start-up-money.md))*
- The average first-day gain is not what an ordinary buyer gets. *([5.4](lessons/05-04-going-public.md))*
- Higher earnings per share after a buyback or a share deal can be pure arithmetic. *([5.5](lessons/05-05-giving-money-back.md), [6.3](lessons/06-03-buying-a-company.md))*
- Options make a manager like risk even when it lowers the average. *([5.6](lessons/05-06-who-runs-the-firm.md))*

### Valuing
- Growth without investment is a fairy tale. *([6.1](lessons/06-01-forecast-and-discount.md))*
- Do not raise the discount rate until the answer "feels right". *([4.2](lessons/04-02-the-price-of-risk.md), [6.1](lessons/06-01-forecast-and-discount.md))*
- Compare whole businesses with whole profits. A low P/E may just be debt. *([6.2](lessons/06-02-by-comparison.md))*
- Synergy has to beat the premium, not zero. *([6.3](lessons/06-03-buying-a-company.md))*
- Compare a buyout's return with shares bought with the same debt. *([6.4](lessons/06-04-buying-with-borrowed-money.md))*
- A project with a positive NPV may still be better done later. *([6.5](lessons/06-05-the-option-to-wait.md))*
- A good firm and a good price are two questions. *([6.6](lessons/06-06-one-company-from-start-to-finish.md))*
