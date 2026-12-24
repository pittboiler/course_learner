# Economic History · Lesson 1.4: How do we know?

> ⏱ ~15 min · Module 1: Measuring the past · Builds on: [1.2 What a wage could buy](01-02-what-a-wage-could-buy.md), [1.3 Short lives and short people](01-03-short-lives-and-short-people.md) · Unlocks: [2.2 The Black Death](02-02-the-black-death.md), [7.7 Do Roman roads still matter?](07-07-do-roman-roads-still-matter.md)

## Why this matters

We have said that English incomes in 1300 were about $1{,}159$ dollars a head. No government recorded that. It was put together from harvest accounts of manors, wool customs, tax lists and a great deal of arithmetic. How far should you trust it?

"It's only an estimate" is a lazy answer, and so is "experts say". This lesson gives you better ones: three kinds of source, one clever trick for reading a dishonest register, and a rule for how errors add up. You need them for every later lesson, because every claim in this course rests on numbers like these.

## The idea

The past left three kinds of numbers.

**Records of doing.** A monastery wrote down what it paid the thatcher. A priest wrote down each burial. These are precise but narrow. They tell about one monastery, and about people who were paid by the day.

**Records of counting.** A king wanted taxes or soldiers, so someone made a list. These cover many people, but the people had reasons to hide.

**Estimates.** Later scholars filled the holes with ratios: so many people to a hearth, so much grain to an acre. Useful, and only as good as the ratios.

Sometimes a flaw is itself evidence. Ask a crowd for their ages. People who know their year of birth give all kinds of answers. People who do not will say "about forty". So in a register full of forties and fifties you can count how many did not know. This is called **age heaping**. A bad census of ages turns out to be a rough test of who could handle numbers, long before there were school records. (Critics answer that it shows who had a reason to know their age, and not who could count.)

## The formal version

Take everyone aged 23 to 62. If ages are known, one in five ends in 0 or 5. The [**Whipple index**](../reference.md#whipple-index) is

$$W = \frac{\text{number of ages ending in 0 or 5}}{\tfrac15 \times \text{all}}\times 100,$$

$$\text{share who know their age} = 1 - \frac{W-100}{400}.$$

*In words:* $W = 100$ means no heaping and $W = 500$ means that everybody rounds.

For errors, suppose a figure is a product or a ratio of parts, each with its own relative error $\varepsilon_i$. If the errors have nothing to do with each other, then

$$\boxed{\ \varepsilon_{\text{total}} \approx \sqrt{\varepsilon_1^2 + \varepsilon_2^2 + \dots}\ }$$

*In words:* [independent errors partly cancel](../reference.md#error-propagation), and the largest one dominates. If the errors move together, they simply add up, or cancel entirely in a ratio.

## Picture

![Ages in an invented tax register of 1430. Tall bars stand at 25, 30, 35 and every other multiple of five, and low bars in between.](assets/01-04-fig1.svg)

## Worked examples

**Example 1: reading the register.** In the picture 400 people are aged 23 to 62, and 128 gave an age ending in 0 or 5.

$$W = \frac{128}{80}\times100 = 160, \qquad 1 - \frac{60}{400} = 0.85.$$

About 85 percent knew their age, and 15 percent rounded. Check it: 15 percent of 400 is 60 roundings, and of the other 340 one in five, 68, are really at a multiple of five. Together that is 128.

Studies that did this for many countries find that much of western Europe already counted well by 1600, long before mass schooling.

**Example 2 (why you'd care): two series that disagree.** From the 1340s to the 1440s the daily wage in England, after prices, rose by a factor of $2.18$. Output per person, estimated from harvests, wool and cloth, rose by a factor of only $1.36$. Which is right?

Perhaps both. A daily wage is not a yearly income. Suppose for a moment that income came from wages alone:

$$\text{income} = \text{daily wage} \times \text{days worked} \quad\Rightarrow\quad \frac{\text{days, 1440s}}{\text{days, 1340s}} = \frac{1.36}{2.18} = 0.62.$$

If people worked 250 days before the plague, 156 would make the two series agree. That is not absurd. When a day's pay buys twice as much, a worker may well take some of the gain as rest, and preachers of the time did complain of idle laborers.

But notice what just happened. We found a hole, and filled it with the only number that nobody measured. Other answers are possible. Day laborers may have earned more per day exactly because their work was irregular. Workers hired by the year, who ate at the master's table, gained later and less. When two good series disagree, the gap between them is a finding, and the next thing to study.

## Watch out

- **You might think** a number with four digits is known to four digits. The $1{,}159$ is printed so that others can repeat the calculation. Read "somewhere between 900 and 1,400".
- **You might think** more sources mean less error. Ten estimates that all use the same guess about people per hearth are one estimate. Ask what they share.
- **You might think** surviving records are a fair sample. The accounts of great abbeys survived because great abbeys did. Small farms left nothing.

## One-liner

> Ask of every old number who wrote it down and why, what it leaves out, and which guess it hangs on.

## Problems

**P1 (🟢)** A town register lists 600 people aged 23 to 62. Of these, 210 gave an age ending in 0 or 5. (a) Find the Whipple index. (b) What share knew their age? (c) Tax officers asked only heads of household. How might that bend the result?

**P2 (🟡)** A historian estimates a region's grain output as area times yield. The area is known within 10 percent and the yield within 15. Dividing by population, known within 5 percent, gives grain per person. (a) If the errors are independent, how good is the final figure? (b) Which source should be improved first? (c) The historian now compares the same region in 1400 and 1500, using the same doubtful yield for both. How large is the error in the *ratio* of grain per person that comes from the yield?

**P3 (🔴, optional)** You read: "Real wages in town X were 30 percent higher than in town Y in 1500." Each town's real wage carries an independent error of 20 percent. (a) What is the relative error of the ratio? (b) How convinced are you? (c) The same author finds a gap of 30 percent in each of nine separate pairs of towns, and always in the direction the theory predicts. Does that change your mind? What could still be wrong?

<details>
<summary>Solutions</summary>

**P1.** (a) $\frac{210}{120}\times100 = 175$. (b) $1 - \frac{75}{400} = 0.81$. (c) Heads of household are mostly men, older, and better off than servants and lodgers. If such people counted better, the town as a whole knew less than 81 percent. A wife's age may also have been reported by the husband, which adds heaping. The two effects pull in opposite directions.

**P2.** (a) $\sqrt{0.10^2+0.15^2+0.05^2} = 0.187$, about 19 percent. (b) The yield. Even with a perfect population count the error stays at 18 percent. (c) None. The same factor stands above and below the line and cancels. That is why trends are often safer than levels, as long as the mistake stays the same over time.

**P3.** (a) $\sqrt{0.2^2+0.2^2} = 0.28$. (b) Not very. The gap is about as large as the error. (c) Yes. If the errors are independent, a chance result would go the wrong way in about half of the pairs. Nine out of nine by luck has a probability of $1/512$. But all nine could share one mistake, for example the same doubtful basket for all towns of type Y. A shared error does not average out, however many pairs you collect.

</details>

## Flashback

**From [1.2](01-02-what-a-wage-could-buy.md):** A laborer earns 8 grams of silver a day, and the bare-bones basket costs 200 grams a year. Find the welfare ratio with 250 days of work, and with 156.

<details>
<summary>Solution</summary>

$\frac{8\times250}{200\times3.15} = 3.2$, and $\frac{8\times156}{630} = 2.0$. The guess about days moves the result as much as a very large difference in wages would.

</details>

## Connections

- **Backward:** The 250 days in [1.2](01-02-what-a-wage-could-buy.md) and the volunteers in [1.3](01-03-short-lives-and-short-people.md) are both cases of asking what a number leaves out.
- **Forward:** [2.2](02-02-the-black-death.md) returns to the wages after the plague. [7.7](07-07-do-roman-roads-still-matter.md) puts a famous claim through all of these questions.
- **Sideways:** The square-root rule is the variance of a sum in [`prob-stat-refresher` 3.2](../../prob-stat-refresher/lessons/03-02-sums-and-law-of-large-numbers.md).
