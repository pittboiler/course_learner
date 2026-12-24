# Macroeconomics · Lesson 3.1: Money and the banks that make it

> ⏱ ~15 min · Module 3: Money and interest rates · Builds on: [2.3 Saving, investment, and the real interest rate](02-03-saving-investment-and-the-real-interest-rate.md) · Unlocks: [3.2 The quantity theory](03-02-the-quantity-theory-and-inflation.md), [3.3 How a central bank sets the interest rate](03-03-how-a-central-bank-sets-the-interest-rate.md)

## Why this matters

Ask where money comes from and most people say "the government prints it". In the United States and most rich countries, nearly all the money people spend was created by ordinary banks, by typing numbers into accounts when they made loans. Once you see this on a balance sheet, bank runs, credit crunches, and the puzzle of the years after 2008, when the Fed multiplied its own money several times over and prices barely moved, all become readable.

## The idea

You borrow 100 from a bank. It does not go to a vault and fetch someone's savings. It writes two entries: you owe the bank 100, and the bank owes you 100, the balance in your account. Your balance is money, because shops accept it. A moment ago it did not exist.

Repay the loan and the two entries vanish, and the money with them.

So what stops banks from creating without limit? Three things. A loan has to be worth making. Borrowers *spend* the money, and it moves to other banks, which want to be paid in something every bank accepts: central-bank money. And if loans go bad, the loss lands on the bank's owners, who must have enough of their own money at stake to absorb it.

There are two layers, then: money the central bank makes, which banks use among themselves and we carry as cash, and money the banks make, which is most of what we spend.

## The formal version

The [**monetary base**](../reference.md#monetary-base) is what the central bank issues, currency held by the public plus **reserves**, which are banks' own accounts at the central bank (and cash in their vaults):

$$B = \text{Cu} + \text{Res}.$$

[**Money**](../reference.md#money-supply) in the everyday sense is currency plus deposits, $M = \text{Cu} + D$. The usual US measures are **M1**, which counts currency and the most liquid deposits, and **M2**, which adds small time deposits and retail money-market funds.

*In words:* the base is the central bank's IOU, and deposits are banks' IOUs.

**The money multiplier.** Suppose the public holds currency in a ratio $c = \text{Cu}/D$ to deposits and banks hold reserves in a ratio $\rho = \text{Res}/D$. Then $M = (c+1)D$ and $B = (c+\rho)D$, so

$$\boxed{\,M = m\,B, \qquad m = \frac{1+c}{c+\rho}\,}$$

*In words:* each unit of base supports $m$ units of money. More reserves per deposit, or more cash held outside banks, means less.

This is arithmetic, true by definition. It becomes a *theory* only if $c$ and $\rho$ stay put when $B$ changes. They do not: $\rho$ is chosen by banks, and since March 2020 the US reserve requirement has been zero.

**Capital.** A bank's [**equity**](../reference.md#bank-capital) is assets minus what it owes. The **capital ratio** is equity over assets. *In words:* it is the share of the assets that can go bad before depositors are at risk. Regulators set minimums, so equity caps the size of the balance sheet, and with it the loans and the deposits they create.

## Picture

![Balance sheets before and after a loan of 100. The bank's loans rise from 1,800 to 1,900 and its deposits from 2,000 to 2,100, with reserves unchanged at 300 and equity at 100. The borrower gains a deposit of 100 and a debt of 100.](assets/03-01-fig1.svg)

## Worked examples

**Example 1 (the multiplier, and a panic).** The base is $B = 800$, with $c = 0.25$ and $\rho = 0.15$. Then

$$m = \frac{1.25}{0.40} = 3.125, \qquad M = 2{,}500.$$

Deposits are $2{,}500/1.25 = 2{,}000$, currency $500$ and reserves $300$. Check: $500 + 300 = 800$ ✓. This is the banking system in the picture.

Now a panic. Depositors want cash ($c = 0.60$) and frightened banks hold more reserves per deposit ($\rho = 0.20$). The central bank does nothing, so $B$ is still 800:

$$m = \frac{1.60}{0.80} = 2.0, \qquad M = 1{,}600.$$

Deposits halve, from 2,000 to 1,000, while the public's cash rises from 500 to 600. Money falls 36 percent, though not one note was destroyed. Something like this happened in the United States between 1929 and 1933, and Milton Friedman and Anna Schwartz blamed the Fed for not raising $B$ to offset it.

**Example 2 (why you'd care): 2026 on two layers.** In mid-December 2026 US currency in circulation was about 2,527 billion dollars and reserves 2,920, so the base was 5,446. M2 in November was 23,623. The ratio is $23{,}623/5{,}446 = 4.3$.

Does the Fed control M2 by choosing the base? If it did, the ratio would be steady. After 2008 the Fed expanded reserves enormously and $\rho$ rose almost as fast, so the multiplier collapsed (P2). The better description runs the other way: the Fed sets an *interest rate* ([3.3](03-03-how-a-central-bank-sets-the-interest-rate.md)), banks lend whatever is profitable at that rate, and deposits follow. The Bank of England explained this in a much-cited 2014 article: most money is created by banks making loans, and lending is not a matter of passing on deposits or multiplying up reserves.

## Watch out

- **You might think** banks lend out your deposits. A loan creates a new deposit. Existing deposits matter as cheap, stable funding once borrowers spend the money and it moves to other banks.
- **You might think** banks "lend out reserves". Reserves can only be held at the central bank by institutions with accounts there. Lending changes which bank holds them, not how many there are.
- **You might think** equity is a pile of cash set aside. It is a claim, the difference between assets and debts. "Hold more capital" means "fund more of your loans with owners' money".

## One-liner

> Banks create most money by lending, and the limits are good borrowers, funding and capital, not a stack of cash.

## Problems

**P1 (🟢)** What does each do to the monetary base and to money ($M = \text{Cu} + D$)?

(a) You deposit 100 of cash in your bank.

(b) A bank lends a baker 500.

(c) A household pays 200 off its bank loan from its account.

(d) The central bank buys a bond for 1,000 from a pension fund, which banks with a commercial bank.

**P2 (🟡)** An economy has $c = 0.2$, $\rho = 0.2$ and $B = 300$. The central bank doubles the base to 600, and banks, seeing few good loans, let $\rho$ rise to $0.6$. Find $M$ before and after, and explain what happened to all the new base money.

**P3 (🔴, optional)** A bank has assets of 100, deposits of 92 and equity of 8. Loans worth 4 go bad. What is its capital ratio now? If it must return to 8 percent, how much must it shrink by selling or calling in loans? How much new equity would do the same job? Why does the choice matter to everyone else?

<details>
<summary>Solutions</summary>

**P1.** (a) Currency with the public falls 100 and bank reserves (vault cash) rise 100: base unchanged. Deposits rise 100 as currency falls 100: $M$ unchanged.

(b) Loans and deposits both rise 500: $M$ up 500, base unchanged.

(c) The deposit and the loan are both extinguished: $M$ down 200, base unchanged.

(d) The central bank pays by crediting the commercial bank's reserves with 1,000, and that bank credits the pension fund: base up 1,000 *and* $M$ up 1,000. Buying from a non-bank creates both layers at once.

**P2.** Before: $m = 1.2/0.4 = 3$, $M = 900$. After: $m = 1.2/0.8 = 1.5$, $M = 900$. Money did not change. Deposits are $900/1.2 = 750$ in both cases, currency 150 in both, and reserves went from 150 to 450: every new unit sits in banks' accounts at the central bank. This is a cartoon of 2008 and after. Reserves do not force lending when loans look bad or when holding reserves pays well.

**P3.** Assets 96, equity 4: ratio $4/96 = 4.2$ percent.

*Shrinking:* with equity 4, assets can be at most $4/0.08 = 50$, so it must shed 46 of its 96 in assets. A loss of 4 leads to a cut of 46.

*New equity:* raising $x$ in cash gives $(4+x)/(96+x) = 0.08$, so $0.92x = 3.68$ and $x = 4$. Replacing the loss is enough.

If many banks shrink at once, healthy borrowers lose their credit, deposits are destroyed and asset prices fall, which causes more losses. New equity avoids all of it, but owners resist, since much of the benefit goes to the bank's creditors. That is why governments forced or supplied capital in 2008 and why capital requirements are set in advance.

</details>

## Flashback

**From [Lesson 2.4](02-04-the-solow-model.md) (The Solow model):** An economy has $f(k) = k^{1/2}$, $s = 0.30$ and $n+\delta = 0.06$. Find steady-state $k$, $y$ and $c$. Would saving more raise steady-state consumption?

<details>
<summary>Solution</summary>

$k^* = (0.30/0.06)^2 = 25$, $y^* = 5$, $c^* = 0.7\times5 = 3.5$.

The golden rule needs $s = \alpha = 0.5$, and $0.30 < 0.5$, so yes. At $s = 0.5$: $k = (0.5/0.06)^2 = 69.4$, $y = 8.33$, $c = 4.17$. Consumption would fall first, from 3.5 to $0.5\times 5 = 2.5$, before rising.

</details>

## Connections

- **Backward:** [2.3](02-03-saving-investment-and-the-real-interest-rate.md) described saving meeting investment in real terms. Banks are one of the places it happens, and here lending can expand before anyone has decided to save.
- **Forward:** [3.2](03-02-the-quantity-theory-and-inflation.md) asks what $M$ does to prices, [3.3](03-03-how-a-central-bank-sets-the-interest-rate.md) how the central bank steers lending, and [5.5](05-05-reading-two-episodes-2008-and-2021-23.md) returns to P3's shrinking banks in 2008.
- **Sideways:** money as a chain of IOUs is the starting point of [`economics-of-debt`](../../economics-of-debt/syllabus.md) and its historical companion [`history-of-debt`](../../history-of-debt/syllabus.md). How a rush for cash destroyed more than a quarter of American money in 1929–33 is [`economic-history` 6.2](../../economic-history/lessons/06-02-from-crash-to-depression.md).
