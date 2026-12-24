# International Economics · Lesson 5.3: The crisis that causes itself

> ⏱ ~15 min · Module 5: Regimes and crises · Builds on: [5.2 The crisis you can date](05-02-the-crisis-you-can-date.md), [`game-theory-refresher` 1.2](../../game-theory-refresher/lessons/01-02-nash-equilibrium.md) · Unlocks: [5.4 Sudden stops, reserves, and capital controls](05-04-sudden-stops-reserves-and-capital-controls.md), [5.5 Currency unions](05-05-currency-unions.md)

## Why this matters

In September 1992 Britain had 10 percent interest rates, plenty of reserves, no printing press financing its budget, and a government determined to keep its currency peg. [5.2](05-02-the-crisis-you-can-date.md)'s model says nothing will happen. It lasted until the evening of the 16th. A different kind of crisis is possible, in which the peg falls *because people think it will*. The hard question is when that explanation is true and when it is an excuse.

## The idea

A government can nearly always hold a peg. It raises interest rates until holding the currency pays. So the question is never "can it?" but "is it worth it?".

Now suppose investors start to suspect a devaluation of 10 percent within a week. To hold the currency for that week they want about 10 percent, times the chance. Per *year*, that is an interest rate in the hundreds. A country with a deep recession and mortgages on floating rates cannot live with this for long. It gives in. The investors were right.

Suppose instead they had never suspected it. Interest rates stay normal, the peg is cheap to keep, and the government keeps it. The investors were right again.

Same country, same numbers, two outcomes, each making itself true. This does not happen to every country. If the economy is strong, the government would sit out any attack, and knowing that, nobody attacks. If it is weak enough, the government would leave anyway. In between lies the dangerous ground.

## The formal version

Let $x\ge0$ measure how much the peg already hurts: unemployment above normal, say. If people trust the peg, the government's yearly loss from keeping it is $x^2$. If they expect it to be dropped, interest rates must rise to compensate them, which adds $s$ to the pain: the loss is $(x+s)^2$. Leaving costs a fixed amount $C$: broken promises, higher inflation, a finance minister's job. The government keeps the peg if keeping is cheaper.

- If $x > \sqrt C$, it leaves even when trusted.
- If $x < \sqrt C - s$, it stays even when doubted.
- In between,

$$\boxed{\ \sqrt C - s \;<\; x \;<\; \sqrt C\ }$$

*In words:* in the middle zone it stays if trusted and leaves if doubted. Both beliefs are correct once held. These are [**multiple equilibria**](../reference.md#multiple-equilibria), and the model is the [**second-generation model**](../reference.md#second-generation-crisis), due mainly to Maurice Obstfeld (1986, 1996).

The width of the zone is $s$, the extra pain caused by doubt. Anything that makes high short-term interest rates more painful (short-term debt, floating-rate mortgages, weak banks) makes the zone wider.

**The arithmetic of $s$.** If a devaluation of size $d$ is expected with probability $\pi$ in the next week, holders need $\pi d$ for that week, or about $52\,\pi d$ a year on top of the foreign rate.

**Which outcome?** The model does not say. Something outside it coordinates people: a speech, a vote, a neighbor's collapse. Stephen Morris and Hyun Song Shin showed that if each investor sees the fundamentals with a little private error, the ambiguity can vanish and a single threshold for $x$ appears ([`economics-of-debt` 3.2](../../economics-of-debt/lessons/03-02-stopping-runs.md) derives this for bank runs). On that view beliefs still do the work, but fundamentals decide where they tip.

## Picture

![Loss from keeping the peg when trusted, x squared, and when doubted, (x+2) squared, against a cost of leaving of 16. Between x = 2 and x = 4 the peg survives only if trusted.](assets/05-03-fig1.svg)

## Worked examples

**Example 1.** Let $C = 16$ and $s = 2$. The zones are: safe below $x = 2$, doomed above 4, and either way between.

At $x = 3$: trusted, the loss is $9 < 16$, so stay. Doubted, it is $25 > 16$, so leave.

*The traders' side.* Two funds decide whether to sell. Selling costs 1 (interest and fees). The central bank can absorb one seller. If both sell, the peg breaks and each earns 2.5 before the cost.

| Fund 1, Fund 2 | Hold | Sell |
|---|---|---|
| **Hold** | $0,\ 0$ | $0,\ -1$ |
| **Sell** | $-1,\ 0$ | $1.5,\ 1.5$ |

Both holding is an equilibrium, and so is both selling. A fund sells if it thinks the other will with probability above $1/2.5 = 0.4$. This is a [**coordination game**](../reference.md#coordination-game), the opposite of [3.3](03-03-trade-wars-and-what-agreements-are-for.md)'s dilemma, where each had one best action whatever the other did.

*Compare the losses.* A failed attack costs a fund 1. A successful one earns 1.5. Speculating against a peg is nearly a one-way bet, because the currency will not *rise* if the attack fails. That is a permanent weakness of fixed exchange rates.

**Example 2 (why you'd care): 16 September 1992.** The pound was fixed within a band to the German mark. Germany had high interest rates to restrain its post-unification boom. Britain was in a recession, and most British mortgages had floating rates, so that $x$ was high and $s$ was large.

That morning the government raised its interest rate from 10 to 12 percent, and in the afternoon announced 15 for the next day. The selling increased. Investors read the rises as a sign of how much pain it now took, and guessed correctly that 15 would not be borne for long. In the evening Britain left. The pound had been worth 1.87 dollars on the day before, and was at 1.51 by the end of the year. The Treasury later put the cost of the defense at 3.3 billion pounds.

*Sweden* raised its overnight rate to 500 percent in the same week, held, and gave up in November. *France* had better fundamentals than either, low inflation and a current account near balance, and was attacked again and again. It held, with heavy support from the Bundesbank, until in August 1993 the bands were widened so far that there was little left to attack.

Which model fits? The countries that were attacked first had real problems, so it was not pure whim. But nothing about Britain's budget or reserves told you the date, and after leaving it recovered quickly. In [5.2](05-02-the-crisis-you-can-date.md)'s crisis leaving brings inflation, since the cause is still there. In this one leaving brings relief, since the peg was the pain.

## Watch out

- **You might think** "self-fulfilling" means "without cause". The zone exists only when $x$ is already uncomfortable. Being vulnerable is a fact about fundamentals. Being hit is where belief comes in.
- **You might think** a stronger commitment is always better. Raising $C$ moves both edges of the zone up, and makes the crisis worse for a country that ends up leaving anyway.
- **You might think** governments can tell which crisis they are in. They nearly always say speculators did it. Test it: is the central bank financing the budget? Would the problem remain after a float? If both are yes, it is [5.2](05-02-the-crisis-you-can-date.md).

## One-liner

> A peg can be kept as long as keeping it is worth the pain, doubt adds to the pain, and so a middling economy can lose its peg simply because enough people expect it to.

## Problems

**P1 (🟢)** With $C = 25$ and $s = 3$, find the three zones. A country has $x = 4$. What is its loss if the peg is trusted and if it is doubted, and what does it do in each case?

**P2 (🟡)** Start from Example 1. Find the new zones if (a) the government gets households to fix their mortgage rates for years, so that $s$ falls to 1; (b) it signs a treaty that raises $C$ to 36. For a country at $x = 3.5$, which one removes the danger? For a country at $x = 5$?

**P3 (🔴, optional)** In the traders' game a foreign central bank offers a credit line, so that the peg survives even if both sell (each then loses its cost of 1). (a) What are the equilibria now? (b) How much of the line is used? (c) Compare with the loan in [5.2](05-02-the-crisis-you-can-date.md)'s P2. Why does the same policy work here and fail there?

<details>
<summary>Solutions</summary>

**P1.** Safe below 2, doomed above 5, either way between. At $x = 4$: trusted, $16 < 25$, stay. Doubted, $49 > 25$, leave.

**P2.** (a) The middle zone is $3 < x < 4$. (b) $\sqrt{36} = 6$: the middle zone is $4 < x < 6$. At $x = 3.5$: (a) leaves it in the zone, (b) makes it safe. At $x = 5$: under (a) it is doomed, as it was before. Under (b) it moves from certain exit into the zone where belief decides, and if it does leave it pays 36 in place of 16.

**P3.** (a) Selling now loses 1 whatever the other does, so holding is the only equilibrium. (b) None. The line works by existing. (c) Here the problem was one of beliefs, and the line removes the belief that others will succeed. In [5.2](05-02-the-crisis-you-can-date.md) the problem is a drain that continues whatever people believe, so more reserves only take longer to drain. Lending against a belief costs nothing, and lending against a deficit costs the loan. This is the argument about solvency and liquidity that every rescue has to settle.

</details>

## Flashback

**From [4.5](04-05-interest-parity-and-the-carry-trade.md) (Interest parity and the carry trade):** Home is Mexico: a dollar costs 18 pesos, the peso rate is 8 percent and the dollar rate 4. (a) Find the one-year forward price of a dollar. (b) A US investor holds pesos for a year unhedged, and a dollar then costs 19. What is the return in dollars?

<details>
<summary>Solution</summary>

(a) $18\times1.08/1.04 = 18.69$ pesos. (b) One dollar becomes 18 pesos, then $19.44$, then $19.44/19 = 1.023$: 2.3 percent, less than the 4 earned at home, because the peso fell by more than the forward implied.

</details>

## Connections

- **Backward:** [5.2](05-02-the-crisis-you-can-date.md) took the government's policy as given and derived the date. This lesson takes the government as a player.
- **Forward:** [5.4](05-04-sudden-stops-reserves-and-capital-controls.md) adds foreign-currency debt, which makes *leaving* the peg painful as well.
- **Sideways:** The structure is the same as in [bank runs](../../economics-of-debt/lessons/03-01-diamond-dybvig.md) and in [debt rollover crises](../../economics-of-debt/lessons/06-05-self-fulfilling-debt-crises.md), where high interest rates cause the default they are charged for. [`macro-refresher` 5.4](../../macro-refresher/lessons/05-04-open-economy-policy-and-the-trilemma.md) told 1992 from the trilemma's side.
