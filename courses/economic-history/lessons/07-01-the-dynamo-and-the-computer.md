# Economic History · Lesson 7.1: The dynamo and the computer

> ⏱ ~15 min · Module 7: The long twentieth century · Builds on: [4.1 How big was it?](04-01-how-big-was-it.md), [4.4 Steam's long road](04-04-steams-long-road.md) · Unlocks: [7.6 The golden age and after](07-06-the-golden-age-and-after.md)

## Why this matters

In 1987 the economist Robert Solow remarked that computers could be seen everywhere, except in the productivity statistics. Firms had been buying them for twenty years, and output per hour was growing more slowly than before.

Paul David, an economic historian, answered with an old story. In 1900 an observer could have said the same about electric motors. The first power stations had opened in the early 1880s. The motor was plainly better than steam. And twenty years later American factories had hardly become more productive.

Today people ask it about artificial intelligence. The history is the best guide we have to what the question means.

## The idea

Picture a factory in 1890. In the cellar stands one large steam engine. It turns an iron shaft that runs the length of the ceiling. Belts come down from it to every machine. So the machines must stand near the shaft, and the building is tall and narrow, with floor above floor. When one machine runs, the whole system turns.

Along comes the electric motor. What does the owner do? The obvious thing: take out the steam engine and put one large motor in its place. Shaft, belts and building stay. This saves some coal. Not much happens.

It took decades to see that the *shaft* was the thing to get rid of. Give each machine its own small motor. Then the machines can stand in the order of the work. The building can be on one floor, with light from above. A machine that is not needed stands still. A material moves from one worker to the next, and you are close to an assembly line.

But for that you need a new building. Nobody tears down a good factory. And someone has to learn how to plan the new kind. So the gain came when the old factories wore out and a generation of engineers had grown up with the idea: in the 1920s.

An invention that changes many industries, gets better for decades and calls for further inventions is called a **general-purpose technology**. Steam, electricity and the computer are the usual three.

## The formal version

Let $s_t$ be the share of factories that have been rebuilt for the new technology. A rebuilt one is more productive by $\gamma$. Rebuilding costs output while it lasts, $\kappa$ for each share rebuilt. Then productivity is

$$\boxed{\ A_t = 1 + \gamma\,s_t - \kappa\,(s_{t+1} - s_t)\ }$$

*In words:* the gain follows the share [already changed](../reference.md#productivity-delay), and the cost follows the share being changed *now*. So the cost comes first.

## Picture

![The share of factory horsepower supplied by electric motors in the United States: under 5 percent in 1899, 25 in 1909, 53 in 1919 and 78 in 1929, with the fast growth of factory productivity in the 1920s marked.](assets/07-01-fig1.svg)

## Worked examples

**Example 1: worse before better.** The true shares of electric power in American factories were about 5 percent in 1899, 25 in 1909, 53 in 1919 and 78 in 1929. Start from 0 in 1889 and go to 90 by 1939. Suppose that $\gamma = 0.3$ and $\kappa = 0.4$. (These two are invented, to show how the mechanism works. And we let electric *power* stand in for *rebuilt* factories, which came later still.)

| | 1889 | 1899 | 1909 | 1919 | 1929 |
|---|---|---|---|---|---|
| Gain $0.3\,s_t$ | 0 | 0.015 | 0.075 | 0.159 | 0.234 |
| Cost $0.4\,\Delta s$ | 0.020 | 0.080 | 0.112 | 0.100 | 0.048 |
| $A_t$ | 0.980 | 0.935 | 0.963 | 1.059 | 1.186 |

In the first decade productivity *falls* by about 5 percent. In the second it only makes up part of the loss. The large gains, 10 and 12 percent, come in the 1910s and 1920s. The motor was the same all along.

The model agrees with the record in its shape. In truth productivity in American factories grew by more than 5 percent a year between 1919 and 1929, faster than ever before. Only then did output per worker show what everyone had been buying since 1900.

**Example 2 (why you'd care): the computer.** Look at output per hour in American business.

| | Growth a year |
|---|---|
| 1973–1995 | 1.6 percent |
| 1995–2004 | 3.2 percent |
| 2004–2015 | 1.3 percent |

David seems to have been right. The jump came eight years after Solow's joke, and much of it in trades that *used* computers, such as shops and wholesalers that rebuilt their whole supply chain around the bar code.

But the boom was over after nine years. It raised the level of output per hour by some 15 percent over what the old pace would have given ($e^{9\times0.016} = 1.155$). The electric age lasted for decades. The computer may have been a smaller thing than the motor. Or we rebuilt our offices less than our factories. Economists disagree.

What about artificial intelligence? American output per hour rose by $2.3$ percent in 2025. One good year proves nothing. The history suggests better questions. How large is the share of firms that have *rebuilt the work*, and not just put a new motor on the old shaft? Are they still paying for the change? And which building has to wear out first?

## Watch out

- **You might think** a delay proves that the great gain is coming. Some inventions are late, and others are just small. In the early years the two look alike.
- **You might think** managers were stupid. With a sound building and cheap coal, keeping the shaft was often the right decision for that firm in that year.
- **You might think** the statistics miss everything new. They do miss some of it, as they always have. Studies of the slowdown after 2004 find that this explains only a small part.

## One-liner

> A new motor on an old shaft saves some coal, and the revolution comes when someone redraws the building.

## Problems

**P1 (🟢)** The share of rebuilt firms goes 0, 0.2, 0.7, 0.9, 0.9 in steps of ten years. Take $\gamma = 0.2$ and $\kappa = 0.3$. (a) Find $A_t$ for the first four dates. (b) In which decade is growth fastest? (c) A journalist writes after the first decade that the technology is a failure. What do you reply?

**P2 (🟡)** In a factory power is 3 percent of costs and labor 40 percent. (a) An electric motor in place of the steam engine saves 10 percent of the power bill. By how much do total costs fall? (b) A new building with a motor for each machine raises output per worker by 30 percent, at the same wage. By how much do labor costs per unit fall, and total costs? (c) Compare. Where was the value of electricity?

**P3 (🔴, optional)** A hospital buys a program that writes reports for its doctors. Each saves an hour a day. After a year the number of patients treated has not changed. (a) Give two explanations in the spirit of this lesson. (b) What would "taking out the shaft" mean here? (c) Which evidence would convince you that the gain is simply small, and not just late?

<details>
<summary>Solutions</summary>

**P1.** (a) $1 - 0.06 = 0.94$; $1.04 - 0.15 = 0.89$; $1.14 - 0.06 = 1.08$; $1.18 - 0 = 1.18$. (b) In the second decade, from $0.89$ to $1.08$, by 21 percent. (c) A fifth of firms have changed, and another half of all firms are being rebuilt just now. The figures show the cost of that and little of the gain. This does not prove success, but it does not prove failure either.

**P2.** (a) By $0.3$ percent. (b) Labor per unit falls to $1/1.3 = 0.77$, by 23 percent. Total costs fall by $0.40\times23 = 9.2$ percent. (c) Thirty times as much. The value was not in cheaper power but in a freer arrangement of work.

**P3.** (a) The hour is used for something that is not counted (better care, less overtime). Or another step limits the flow, such as beds or operating rooms. (b) To redesign the day: who sees the patient first, what a doctor must do in person, how appointments are set. (c) Other hospitals that *have* redesigned the work and still treat no more patients at no better quality.

</details>

## Flashback

**From [6.4](06-04-what-ended-it.md):** Money grows 8 points faster than normal and the surplus rises by 2 points of output. With $\beta_m = 0.8$ and $\beta_s = -0.3$, how much extra growth follows?

<details>
<summary>Solution</summary>

$6.4 - 0.6 = 5.8$ points.

</details>

## Connections

- **Backward:** Steam, too, needed sixty years to draw level with water ([4.4](04-04-steams-long-road.md)).
- **Forward:** [7.6](07-06-the-golden-age-and-after.md) asks whether such inventions are becoming rarer.
- **Sideways:** What the unexplained part of growth means is the subject of [`macro-refresher` 2.5](../../macro-refresher/lessons/02-05-growth-accounting-and-why-countries-differ.md).
