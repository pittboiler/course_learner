# Accounting & Corporate Finance · Lesson 5.6: Who runs the firm?

> ⏱ ~15 min · Module 5: Paying for it · Builds on: [2.6 When the numbers lie](02-06-when-the-numbers-lie.md), [5.4 Going public](05-04-going-public.md), [5.5 Giving money back](05-05-giving-money-back.md) · Unlocks: [6.3 Buying a company](06-03-buying-a-company.md), [6.4 Buying with borrowed money](06-04-buying-with-borrowed-money.md)

## Why this matters

In 2021 a small fund called Engine No. 1 owned $0.02$ percent of ExxonMobil. It thought that the board of the oil giant understood too little about energy, and it put up its own candidates. Three of them won seats. The managers of one of the largest firms in the world had been beaten by a fund that nobody had heard of. It was news *because* it almost never happens. Most of the time the owners of a large firm are millions of people who will never read its report. So who makes sure that those in charge work for them?

## The idea

You own a tiny piece of a firm. The person who runs it can buy a jet with your money. Will that person do it?

Look at the arithmetic of the manager. The jet costs the firm 10 million and is worth 1 million to the manager. If the manager owned everything, there would be no jet. But a manager who holds 2 percent of the shares bears only 2 percent of the cost.

You could watch the manager. That takes work, and if you succeed, all owners gain and you get your tiny share of it. So you leave it to others, and they leave it to you.

This is the **agency problem**. There is no perfect cure. There are four partial ones: pay that rises and falls with the firm, a board that can say no, large owners for whom watching is worth the trouble, and the threat that somebody buys the whole firm and throws the managers out ([6.3](06-03-buying-a-company.md)). Each has a way of going wrong.

## The formal version

A manager with a share $\alpha$ of the firm spends 1 dollar of its money on something worth $b$ to the manager. The manager does it if

$$\boxed{\ b > \alpha\ }$$

while for all owners together it is a waste whenever $b < 1$. *In words:* the smaller the stake, the cheaper waste looks. The lost value, plus the cost of preventing it, is the [**agency cost**](../reference.md#agency-cost).

**Tools:**

- *Shares* as pay move with the firm in both directions.
- *Options* pay $\max(P - K, 0)$: a part of the gain above $K$ and none of the loss. That invites risk ([option pay](../reference.md#option-pay)).
- *Votes* normally go one to a share. With [**dual-class shares**](../reference.md#dual-class-shares) some have ten. If a founder holds a share $x$ of the firm, all in ten-vote shares, the founder's votes are

$$\frac{10x}{10x + (1 - x)} .$$

*In words:* with a tenth of the money one can have more than half of the say.

## Picture

![What a manager gains at different firm values. One percent of the shares rises and falls in a straight line. Options on 1 percent with a strike of 100 pay nothing up to 100 and then rise, so a plan that ends at 60 or at 130 can only win.](assets/05-06-fig1.svg)

## Worked examples

**Example 1: the jet.** It costs 10 million and is worth 1 million to the chief, so $b = 0.1$.

- With 2 percent of the shares, the chief pays $0.2$ million for something worth 1. Buy.
- With 10 percent it is a tie. Above that, no jet.

Would it help to forbid jets? Then it will be a grand new head office, or a football team with the firm's name on its shirt. The better idea is to leave less spare cash lying around. This is one argument for debt ([5.2](05-02-how-much-debt.md)) and for payouts ([5.5](05-05-giving-money-back.md)). A firm that must pay interest cannot afford a palace.

**Example 2 (why you'd care): the option that likes to gamble.** A firm is worth 100 million. Its chief holds options on 1 percent at a strike of 100. There are two plans.

- *Steady:* the value stays at 100 for sure.
- *Bold:* 60 or 130, equally likely. On average 95.

Owners prefer Steady. The chief's options pay nothing under Steady. Under Bold they pay $0.01\times(130 - 100) = 0.3$ million half of the time: $0.15$ on average.

Bold it is. The owners lose 5 million on average, for the sake of $0.15$ million for the chief. Nobody lied or stole.

Would shares help? One percent of the shares is worth 1 million under Steady and $0.95$ under Bold. The chief chooses Steady. But shares have the opposite fault. The chief has a job, a reputation and a fortune in this one firm, and may turn down good risks that well-spread owners would love ([4.2](04-02-the-price-of-risk.md)).

There is no pay without side effects. Whoever sets it chooses which ones to live with.

**Who sets it?** The board. In 2018 Tesla's owners approved an award of options for Elon Musk that could be worth 56 billion dollars. In January 2024 a judge in Delaware struck it down: the directors had been too close to Musk, and the owners had not been told so. In December 2025 the state's highest court restored it. It did not say that the award was fair. It said that cancelling it was the wrong remedy, since six years of work would have gone unpaid. In between, owners had approved a new one worth up to a trillion. Is that a price for a rare talent, or proof that a founder cannot be refused? Notice what the first court asked before it looked at the amount: who had bargained, for whom, and what the owners had been told.

## Watch out

- **You might think** the law forces managers to push up the share price every day. Courts give them wide room to use their judgment, as long as they are informed and not serving themselves.
- **You might think** owners vote with their feet and that is enough. If many sell, the price falls. That hurts the chief only if someone uses it: a buyer, a new board, a bonus.
- **You might think** founders with extra votes are always bad, or always good. They can think in decades and ignore the next quarter. Nobody can stop them when they are wrong, either. The evidence suggests that the benefit fades with the age of the firm.

## One-liner

> People treat other people's money according to how much of it is theirs, so look at what the decision maker gains and loses, and not at what the decision maker says.

## Problems

**P1 (🟢)** In 2026 Mark Zuckerberg held about $13.5$ percent of Meta, nearly all of it in shares with ten votes. (a) Find his share of the votes. (b) Down to what stake could he sell and still have half of the votes?

**P2 (🟡)** A firm is worth 50 billion. A fund owns $0.5$ percent. It believes that a campaign costing 20 million would raise the value of the firm by 3 percent. (a) What do all owners gain? What does the fund gain, after its costs? (b) How large would its stake have to be for the campaign to pay? (c) Index funds own 20 percent of the firm. Why might they still not lead the campaign?

**P3 (🔴, optional)** A chief gets a bonus of 1 million if this year's profit is at least 100, and nothing otherwise. (a) In November profit is heading for 96. The chief can move 5 of profit from next year to this one, at a cost of 1 in discounts and overtime. What happens? (b) In another year it is heading for 80. What does the chief do now, and why might profit come out at 70? (c) Suggest a rule that does not reward either.

<details>
<summary>Solutions</summary>

**P1.** (a) $\frac{1.35}{1.35 + 0.865} = 61$ percent, which is what the firm's own papers say. (b) $10x = 1 - x$, so $x = \frac1{11} = 9.1$ percent.

**P2.** (a) $1{,}500$ million for all. The fund gets $7.5$ million and pays 20. A loss. (b) $\frac{20}{1{,}500} = 1.3$ percent. (c) They would gain 300 million before costs, so it seems worth it. But an index fund competes on low fees. A rival index fund holds the same shares, gains just as much and pays nothing. And they own thousands of firms and have small teams. They do matter as *voters*: Engine No. 1 won because the largest index funds voted for some of its candidates.

**P3.** (a) Profit becomes $96 + 5 = 101$, less the cost of 1 is 100. The bonus is paid, and the firm is 1 poorer. (b) The bonus is lost anyway. So the chief takes every cost that can be found *now*: write-downs, repairs, early payments. Next year will look better. This is called a big bath. (c) A bonus that rises in a straight line, without a jump or a cap, measured over several years and partly held back. Then moving profit from one year to the next gains nothing.

</details>

## Flashback

**From [5.5](05-05-giving-money-back.md):** A firm worth 600 with 60 shares spends 60 on buying back shares at 12 each, although they are worth 10. What is each remaining share worth?

<details>
<summary>Solution</summary>

It gets 5 shares. $\frac{540}{55} = 9.82$. Those who stayed lose $0.18$ each, 10 in all, which went to those who sold.

</details>

## Connections

- **Backward:** The people who should have caught the frauds of [2.6](02-06-when-the-numbers-lie.md) sat on boards like these.
- **Forward:** In [6.3](06-03-buying-a-company.md) the outsider who threatens to buy the firm appears, and in [6.4](06-04-buying-with-borrowed-money.md) one who does.
- **Sideways:** The model behind pay and effort is in [`grad-micro` 5.4](../../grad-micro/lessons/05-04-moral-hazard-principal-agent.md). Whether a firm should serve only its owners is a question for ethics too: see [`catholic-social-teaching` 4.4](../../catholic-social-teaching/lessons/04-04-enterprise-consumption-and-the-economy-of-gift.md).
