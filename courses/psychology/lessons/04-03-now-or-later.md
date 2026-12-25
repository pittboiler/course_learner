# Psychology · Lesson 4.3: Now or later

> ⏱ ~15 min · Module 4: Judging and deciding · Builds on: [4.2 Losses loom larger](04-02-losses-loom-larger.md) · Unlocks: [7.5 When wanting takes over](07-05-when-wanting-takes-over.md)

## Why this matters

On Sunday evening you set the alarm for six, to go running. On Monday at six you push the button and turn over. On Monday evening you are sorry and set the alarm for six.

Who is the real you, the one on Sunday or the one on Monday? Neither lied. You wanted to run *then*, and *now* you want to sleep. This flip is so regular that it can be written as a formula, and once you know the formula you can set traps for your Monday self.

## The idea

Nearly everyone would rather have a good thing now than later. That alone is no problem. If you gave up the same percentage of value for every day of waiting, you would be impatient but *consistent*. What you chose on Sunday you would still choose on Monday.

People and pigeons do it differently. The wait from today to tomorrow feels long. The wait from day 30 to day 31 feels like nothing. The value of a reward falls steeply at first and then ever more slowly.

This has an odd effect. Take a small reward soon and a large one a little later. From far away both are on the flat part of the curve. The extra wait hardly matters, and the large one wins. As the small one comes close, its value shoots up. For a short while it towers over the large one. Then it is past, and you are sorry.

You see it in a study of snacks. Workers chose on one day what they would like to be brought in a week. Many chose fruit. When the tray arrived and they were allowed to choose again, far more took chocolate.

Willpower, then, is only half of the story. If you know when the flip will come, you can act *before* it. Odysseus did not trust himself to resist the Sirens. He had himself tied to the mast.

## The formal version

A reward of size $A$ that comes after a delay $D$ is worth now

$$\boxed{\ V = \frac{A}{1 + kD}\ }$$

*In words:* [hyperbolic discounting](../reference.md#hyperbolic-discounting). The number $k$ says how impatient someone is. After a wait of $1/k$ the reward has lost half its value.

Compare a small reward $A_1$ after $D$ with a large one $A_2$ that comes $g$ later. They are worth the same when $A_1/(1 + kD) = A_2/(1 + k(D+g))$, that is, at

$$D^* = \frac{A_1(1 + kg) - A_2}{k\,(A_2 - A_1)}.$$

*In words:* the [moment of the flip](../reference.md#preference-reversal). Further away than $D^*$ you prefer the large one, and nearer you prefer the small one.

If instead each day of waiting took away the same share, so that $V = A\,\delta^D$ with some $\delta$ below 1, there would never be a flip. Both values shrink by the same factor each day, so their order stays.

## Picture

![Value of two rewards as time passes toward them. A reward of 100 on day 30 is worth more than a reward of 60 on day 20 until day 15. Then the curve of the small reward rises above that of the large one, until it is there on day 20.](assets/04-03-fig1.svg)

## Worked examples

**Example 1: 60 soon or 100 later.** Let $k = 0.1$ per day. The large reward comes 10 days after the small one.

- When the small one is 20 days off: $60/(1 + 2) = 20$ against $100/(1 + 3) = 25$. You choose the large one.
- When it is there: $60/1 = 60$ against $100/2 = 50$. You take the small one.
- The flip: $D^* = \frac{60 \times 2 - 100}{0.1 \times 40} = \frac{20}{4} = 5$ days before.

So a promise that you can still take back is worthless during the last 5 days. One that binds you must be made earlier.

**Example 2 (why you'd care): saving, starting tomorrow.** Workers of an American company were advised to save more of their pay. Nearly three quarters did not follow the advice, since that meant less money *now*. So Richard Thaler and Shlomo Benartzi made them another offer. You save nothing more today. But you agree now that, with each future pay rise, a part of it will go into savings. You can leave at any time.

Of those to whom it was offered, 78 percent joined. Their savings rate went from $3.5$ percent of pay to $13.6$ in 40 months.

Look at how it is built. The cost lies in the *future*, on the flat part of the curve. It is taken from a raise, so the pay slip never shrinks, and nobody feels a loss ([4.2](04-02-losses-loom-larger.md)). And once people are in, doing nothing means saving more. The weaknesses that made them fail now work for them.

There was no coin toss here, and those who joined chose to. So part of the rise may be due to who they were. But plans like this, and automatic enrollment, have since been tested in many companies, and the direction holds.

**Will people tie their own hands?** Some will. Smokers in the Philippines were offered an account: put money in, take a urine test after six months, and lose it if you have smoked. Eleven percent signed. Counted over *everyone* who was offered it, three more in a hundred had stopped, and it lasted for a year at least. That is worth having, and it is no miracle. Most people did not want the mast.

## Watch out

- **You might think** the child who waits for the second marshmallow will succeed in life. That was the story for decades. In a study of more than 900 children the link with later school results was much weaker, and with family background and early ability taken into account little was left. When the same children were 26, the test told next to nothing about them.
- **You might think** people set themselves the best deadlines if you let them. A famous study claimed that they do so, though badly. In 2026 a careful repetition did not find the effect, and the journal retracted the old study because of doubts about its data.
- **You might think** impatience is always folly. If promises are often broken where you live, taking the marshmallow now is sound judgment.
- **You might think** the formula gives your $k$ once and for all. It differs between money, food and health, and it is higher for small sums than for large ones.

## One-liner

> Decide while it is still far away, and make the decision hard to undo.

## Problems

**P1 (🟢)** Let $k = 0.2$ per day. You can have 50 on some day or 100 ten days later. (a) Which do you prefer when the 50 is there today? (b) And when it is 20 days off? (c) Find the flip.

**P2 (🟡)** With $k = 0.1$: (a) By what percentage does a reward of 100 lose value over the first 10 days? (b) And between day 100 and day 110? (c) Someone says: "I would never pay a lender 50 percent for 10 days." When are they right about themselves, and when not?

**P3 (🔴, optional)** You want to stop looking at your phone in bed. (a) Say what the small, soon reward is and what the large, late one is. (b) Give one trap for yourself that uses distance, and one that makes the small reward more costly. (c) A friend proposes: "Whenever I feel like it, I'll remind myself of my goal." Why is that the weakest plan?

<details>
<summary>Solutions</summary>

**P1.** (a) $50$ against $100/3 = 33$: the 50. (b) $50/5 = 10$ against $100/7 = 14.3$: the 100. (c) $D^* = (50 \times 3 - 100)/(0.2 \times 50) = 5$ days. Check: $50/2 = 25$ and $100/4 = 25$.

**P2.** (a) From 100 to 50, by 50 percent. (b) From $100/11 = 9.09$ to $100/12 = 8.33$, by 8 percent. (c) They are right as long as the loan lies in the distant future. If they need the money *today*, their own curve says that a wait of 10 days halves its value.

**P3.** (a) Soon: a bit of amusement at 11 at night. Late: being rested tomorrow. (b) Distance: at supper, when the evening is still far off, put the charger in the kitchen. Cost: a lock that needs a long code, or a bet with someone who will ask. (c) It asks the later self to decide at the very moment when the small reward stands highest. The plan works only if nothing needs to be decided then.

</details>

## Flashback

**From [4.2](04-02-losses-loom-larger.md):** With $\lambda = 2$: (a) Does a person accept a coin toss of $+250$ against $-130$? (b) What is the largest loss that they would accept?

<details>
<summary>Solution</summary>

(a) $125 - 130 = -5$. No, just barely. (b) $125$.

</details>

## Connections

- **Backward:** That the raise is not felt as a loss uses the reference point of [4.2](04-02-losses-loom-larger.md). That habits win over plans is [3.2](03-02-rewards-and-habits.md).
- **Forward:** Addictive drugs give a large reward within seconds and send the bill much later: [7.5](07-05-when-wanting-takes-over.md).
- **Sideways:** Economists use a simpler form with two numbers, and ask which self the state should help: [`philosophy-of-economics` 2.2](../../philosophy-of-economics/lessons/02-02-the-behavioural-challenge.md). Discounting at a constant rate is the rule in finance, [`accounting-and-finance` 3.1](../../accounting-and-finance/lessons/03-01-money-later.md).
