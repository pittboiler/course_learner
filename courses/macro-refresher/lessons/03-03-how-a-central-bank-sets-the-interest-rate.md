# Macroeconomics · Lesson 3.3: How a central bank sets the interest rate

> ⏱ ~15 min · Module 3: Money and interest rates · Builds on: [3.1 Money and the banks that make it](03-01-money-and-the-banks-that-make-it.md), [`micro-refresher` 4.1](../../micro-refresher/lessons/04-01-competition-welfare.md) (supply and demand) · Unlocks: [3.4 From the policy rate to the rates that matter](03-04-from-the-policy-rate-to-the-rates-that-matter.md), [4.4 IS–LM and the policy rate](04-04-is-lm-and-the-policy-rate.md)

## Why this matters

On 9 December 2026 the Federal Reserve announced that its policy rate would be 4.00 to 4.25 percent, and the next day it was. No law makes banks lend to each other at that price. How does an announcement become a market rate? The textbook answer, that the Fed adds or drains reserves, was right until 2008 and is now mostly wrong for the United States. This lesson gives both systems and the one diagram that contains them.

## The idea

Banks keep accounts at the central bank and settle with each other through them. At the end of a day some have more in the account than they want and some less, so they lend overnight. The rate on those loans is the one the central bank steers.

There are two ways to steer it. Imagine a town with one well.

*Scarce water.* The well-keeper lets out a little more or less, and the price of a bucket moves. This takes daily attention to quantity.

*Plenty of water.* The well-keeper fills everyone's tanks, and offers to buy back any amount at 4 a bucket. Nobody will sell for less than 4, and since tanks are full nobody will pay much more. The keeper sets the price by naming it, and can change the amount of water without disturbing the price.

The Fed ran the first system before 2008. It runs the second now. The water is reserves, and the buy-back price is the interest it pays on them.

## The formal version

[**Reserves**](../reference.md#reserves) are banks' deposits at the central bank. (From here on we ignore the cash in their vaults.) Banks cannot change the total among themselves: when one lends to a customer or pays another bank, reserves move between accounts. The total changes when the central bank buys or sells assets ([**open-market operations**](../reference.md#open-market-operations)) or lends, and when its other liabilities move, such as currency or the Treasury's own account (P1).

**Banks' demand for reserves** as a function of the overnight rate $i$ has three parts:

- *Ceiling* $i_{\text{ceil}}$: the rate at which the central bank lends to banks. No bank pays more in the market than it would pay there.
- *Slope:* between ceiling and floor, reserves are useful for settling payments and costly to hold, so banks want more as $i$ falls.
- *Floor* $i_{\text{floor}}$: the [**interest rate on reserves**](../reference.md#interest-on-reserves). No bank lends for less than it earns by doing nothing, so demand goes flat.

**Supply** is a vertical line, wherever the central bank puts it. The overnight rate is where the two cross:

$$i \approx \begin{cases} \text{set by quantity} & \text{reserves scarce (sloping part)}\\ i_{\text{floor}} & \text{reserves ample (flat part)}\end{cases}$$

*In words:* with scarce reserves, control the amount and the price follows. With [ample reserves](../reference.md#ample-reserves), name the price and the amount hardly matters.

**[Quantitative easing](../reference.md#quantitative-easing)** (QE) is buying long-term bonds with newly created reserves. It is possible without losing control of the overnight rate only in the second system. Its purpose is to push down *long* rates, by taking long bonds off the market and by signalling low policy rates to come.

## Picture

![Banks' demand for reserves is flat at a ceiling, slopes down, then is flat at a floor. A scarce supply crosses the sloping part. An ample supply crosses the flat part at the interest rate on reserves.](assets/03-03-fig1.svg)

## Worked examples

**Example 1 (an open-market purchase, both ways).** The central bank buys bonds worth 100 billion from banks.

| Central bank assets | Central bank liabilities | Banks' assets |
|---|---|---|
| bonds $+100$ | reserves $+100$ | bonds $-100$, reserves $+100$ |

*Scarce:* supply shifts right along the slope, some bank finds itself with more than it wants, and the overnight rate falls. This is a rate cut. *Ample:* supply shifts right along the flat part and the rate stays put. This is not a rate cut at all. The same accounting is a different policy, depending on where you start.

**Example 2 (why you'd care): the Fed in December 2026.** After the 9 December meeting:

| Lever | Rate |
|---|---|
| Lending rate to banks (primary credit) | 4.25% |
| **Target range for the federal funds rate** | **4.00–4.25%** |
| Interest on reserve balances | 4.15% |
| Overnight reverse repo rate, for money-market funds | 4.00% |

Suppose a lender offers overnight money at 4.05. A bank borrows it, leaves it at the Fed at 4.15, and earns 0.10 for nothing. Banks compete for that gift until the market rate is close to 4.15. Lenders without an account that earns interest, such as the Federal Home Loan Banks, cannot collect 4.15 themselves, so they accept slightly less, which is why the market rate can sit a little *under* the interest rate on reserves. The reverse repo rate gives money funds the same kind of option at 4.00 and holds up the bottom of the range.

The balance sheet behind this, on 16 December, in billions: assets 6,750 (mostly bonds); liabilities of 2,527 in currency, 2,920 in reserves, 924 in the Treasury's own account, 340 in reverse repos and about 39 of other items. Interest on reserves runs at $2{,}920\times 0.0415 \approx 121$ billion a year, paid to banks. That is the cost of the floor system, and in high-rate years it has meant losses for the Fed (P3).

## Watch out

- **You might think** the Fed sets mortgage rates. It sets one overnight rate. How that reaches a thirty-year loan is [3.4](03-04-from-the-policy-rate-to-the-rates-that-matter.md).
- **You might think** QE is giving money away. It is an asset swap: the seller gives up a bond and receives a deposit of equal value.
- **You might think** paying interest on reserves stops banks from lending. It sets the opportunity cost of lending, as any policy rate does. A bank lends if the loan beats that rate after risk.

## One-liner

> With scarce reserves the central bank moves the quantity to set the price; with ample reserves it names the price by paying it.

## Problems

**P1 (🟢)** The Treasury spends 300 billion from its account at the Fed, paying contractors who bank commercially. What happens to total reserves? What happens to the overnight rate if reserves are (a) scarce, (b) ample?

**P2 (🟡)** Interest on reserves is 4.15 percent and a Federal Home Loan Bank lends 10 billion overnight at 4.10. How much does a borrowing bank earn in one night (use a 360-day year)? If this is free money, why does the rate not rise all the way to 4.15? Suggest one cost the calculation leaves out.

**P3 (🔴, optional)** A central bank buys 1,000 billion of long bonds yielding 3.0 percent, paid for with reserves on which it pays 0.1 percent. Find its yearly net income on this. Inflation then arrives and it raises the rate on reserves to 5.4 percent. Find net income now. Is the central bank in trouble? Who bears the loss?

<details>
<summary>Solutions</summary>

**P1.** The Treasury's account falls by 300 and the contractors' banks are credited with 300: total reserves **rise** by 300 billion. The Fed's balance sheet is the same size, with one liability swapped for another.

(a) Scarce: supply shifts right along the slope, so the rate falls, unless the Fed drains the reserves with an offsetting sale. Before 2008 forecasting these flows was a daily job.

(b) Ample: no change. Not having to care is a main attraction of the system.

**P2.** Spread $4.15 - 4.10 = 0.05$ percent. One night: $10\ \text{billion}\times 0.0005/360 = 13{,}889$ dollars.

It is not quite free. Borrowing makes the bank's balance sheet bigger, and rules that limit total assets relative to equity ([3.1](03-01-money-and-the-banks-that-make-it.md)) put a price on size, as do deposit-insurance fees charged on assets. Lenders like these also have few alternatives. Together these leave a small gap.

**P3.** Income $30$ billion, cost $1$ billion: $+29$ billion a year. After: $30 - 54 = -24$ billion.

It can always pay, since it issues what it owes, so this is not insolvency in the usual sense. The loss lands on the public: in good years the central bank sends its profits to the Treasury, and those payments stop. In substance the purchase swapped the government's long fixed-rate debt for overnight floating-rate debt, just before rates rose. Whether QE was worth it depends on what it did for output and interest costs when it was bought, not on this line alone.

</details>

## Flashback

**From [Lesson 3.1](03-01-money-and-the-banks-that-make-it.md) (Money and the banks that make it):** The public holds 0.3 of currency per unit of deposits and banks hold 0.1 of reserves. The base is 400. Find the multiplier, money, deposits, currency and reserves. By how much does money fall if banks raise the reserve ratio to 0.2?

<details>
<summary>Solution</summary>

$m = 1.3/0.4 = 3.25$, so $M = 1{,}300$. Deposits $1{,}300/1.3 = 1{,}000$, currency 300, reserves 100; $300 + 100 = 400$ ✓.

With $\rho = 0.2$: $m = 1.3/0.5 = 2.6$ and $M = 1{,}040$, a fall of 260, or 20 percent, with the base unchanged.

</details>

## Connections

- **Backward:** the demand curve for reserves is ordinary demand analysis, with the twist that the supplier also posts a price floor and a ceiling.
- **Forward:** [4.4](04-04-is-lm-and-the-policy-rate.md) puts "the central bank picks the rate" next to the older "the central bank picks the money supply". [5.1](05-01-monetary-policy-rules-credibility-and-the-lower-bound.md) asks how it should choose the rate, and what happens when the floor cannot go much below zero.
- **Sideways:** [`political-institutions` 6.2](../../political-institutions/lessons/06-02-delegation-and-oversight.md) asks why such decisions are delegated to an independent body at all.
